import{a as Hs}from"./chunk-23EYEEWD.js";import{A as Cs,Aa as si,Ab as Ko,B as hn,Ba as Gr,C as r2,Ca as Ot,D as ai,Db as w2,E as Po,Ea as Ur,Eb as E2,F as ot,Fa as je,G as So,Ga as ri,H as Ho,Ha as d2,I as te,Ia as Wo,J as Zt,Ja as f0,Ka as Da,Kb as A2,M as Ct,Ma as Dr,N as zs,Na as vn,Nb as M2,Oa as We,Ob as T2,P as ao,Pa as h2,Q as Ie,Qb as Bs,T as ea,U as Lr,V as ht,Va as q0,W as Nr,X as oe,Z as Me,ab as m2,bb as ta,ca as mo,cb as ks,d as t2,da as Se,db as oa,e as it,ea as so,fa as ro,g as ho,ga as Mt,h as kr,ha as i2,hb as x2,i as Br,ia as c2,ib as na,j as _r,ja as l2,ka as mn,la as l0,m as Ga,n as oi,na as dt,nb as v2,o as ni,oa as f2,ob as g2,p as Ro,pa as V0,pb as b2,q as Ua,qa as He,r as Fr,ra as Nt,rb as ii,s as Ir,ta as u2,tb as y2,u as dn,ua as xn,w as o2,x as n2,y as a2,ya as p2,z as s2,za as Or}from"./chunk-2NRH37TZ.js";import{a as Ss}from"./chunk-MHSLWENX.js";var u0=(e,o)=>Math.round(e[o]*2)*1e6+Math.round(e[o+1]*2);function x3(e,o=!1,t){let n=new Map,s=new Uint8Array(e.length),a=[];for(let r=0;r<e.length;r++){let i=e[r].pts;if(!(i.length<4))for(let u of[0,i.length-2]){let c=u0(i,u),f=n.get(c);t?.has(c)?n.set(c,null):f===void 0?n.set(c,r):typeof f=="number"&&f!==r&&e[f].w===e[r].w&&(!o||u0(e[f].pts,0)===c!=(u===0))?n.set(c,[f,r]):n.set(c,null)}}for(let r=0;r<e.length;r++){let u=function(p){let m=[],h=r,v=u0(i.pts,p?0:i.pts.length-2);for(;Array.isArray(n.get(v));){let d=n.get(v),g=d[0]===h?d[1]:d[0];if(s[g])break;let x=e[g].pts,b=u0(x,0)===v?2:-2;for(let w=b>0?2:x.length-4;w>=0&&w<x.length;w+=b)m.push(x[w],x[w+1]);v=u0(x,b>0?x.length-2:0),h=g,s[g]=1}return m};if(s[r]||e[r].pts.length<4)continue;let i=e[r];s[r]=1;let c=u(!1),f=u(!0);if(!f.length&&!c.length){a.push(i);continue}let l=new Float32Array(f.length+i.pts.length+c.length);for(let p=0;p<f.length;p+=2)l[f.length-2-p]=f[p],l[f.length-1-p]=f[p+1];l.set(i.pts,f.length),l.set(c,f.length+i.pts.length),a.push({pts:l,w:i.w})}return a}function ci(e,o){let t=new Map,n=new Map,s=[];for(let a of e){let r=a.pts;for(let i of[0,r.length-2]){let u=i?i-2:2,c=r[i],f=r[i+1],l=c-r[u],p=f-r[u+1],m=Math.hypot(l,p),h=u0(r,i);t.set(h,m&&!t.has(h)?{x:c,y:f,u:l/m,v:p/m,row:a,h:a.high?.[i/2]??0}:null)}}for(let a of t.values()){if(!a)continue;let r=Math.floor(a.x/o),i=Math.floor(a.y/o);for(let c=r-1;c<=r+1;c++)for(let f=i-1;f<=i+1;f++)for(let l of n.get(c*1e5+f)??[]){if(a.row===l.row||Math.abs(a.h-l.h)>.45)continue;let p=l.x-a.x,m=l.y-a.y,h=Math.hypot(p,m);!h||h>o||p*a.u+m*a.v<.95*h||p*l.u+m*l.v>-.95*h||Math.abs(p*a.v-m*a.u)>2||Math.abs(p*l.v-m*l.u)>2||((!a.to||h<a.d)&&(a.to=l,a.d=h),(!l.to||h<l.d)&&(l.to=a,l.d=h))}let u=r*1e5+i;n.has(u)||n.set(u,[]),n.get(u).push(a)}for(let a of t.values()){let r=a?.to;!r||r.to!==a||(r.to=null,s.push({pts:[a.x,a.y,r.x,r.y],w:Math.min(a.row.w,r.row.w),high:[a.h,r.h]}))}return s}function Up(e){let o=x3([...e,...ci(e,28)]),t=new Map,n=[];for(let{pts:s}of o){for(let a of[0,s.length-2])t.set(u0(s,a),(t.get(u0(s,a))??0)+1);for(let a=2;a<s.length;a+=2){let r=s[a-2],i=s[a-1],u=s[a]-r,c=s[a+1]-i,f=Math.hypot(u,c);f&&n.push({p:s,x:r,y:i,len:f,u:u/f,v:c/f})}}return o.map(({pts:s,w:a})=>{let r=Array.from(s);for(let i of[0,s.length-2]){if(t.get(u0(s,i))!==1)continue;let u=i?i-2:2,c=s[i],f=s[i+1],l=c-s[u],p=f-s[u+1],m=Math.hypot(l,p);if(!m)continue;let h=l/m,v=p/m,d=48,g;for(let x of n){if(x.p===s||Math.abs(h*x.u+v*x.v)<.94)continue;let b=h*x.v-v*x.u;if(Math.abs(b)<.025)continue;let w=((x.x-c)*x.v-(x.y-f)*x.u)/b;if(w<=0||w>=d)continue;let y=c+w*h,A=f+w*v,T=(y-x.x)*x.u+(A-x.y)*x.v;T<0||T>x.len||(g=[y,A],d=w)}g&&(i?r.push(...g):r.unshift(...g))}return{pts:r,w:a}})}function v3(e,o,t,n){let s=o.x-e.x,a=o.y-e.y,r=(s*o.v-a*o.u)/t,i=(s*e.v-a*e.u)/t,u=(o.r+e.r*n)/Math.abs(t),c=(e.r+o.r*n)/Math.abs(t);if(r<-u||r>e.len+u||i<-c||i>o.len+c)return;let f=(p,m)=>p.h+p.slope*ot.clamp(m,0,p.len);if(Math.abs(f(e,r)-f(o,i))>2)return;function l(p,m,h){var g;let v=p.start+ot.clamp(m,0,p.len),d=Math.min(h,p.r*2.5)+.6;((g=p.row).gaps??(g.gaps=[])).push([v-d,v+d])}l(e,r,u),l(o,i,c)}function R2(e){let o=new Map;for(let t of e){let n=t.pts,s=t.w/2,a=0;for(let r=2;r<n.length;r+=2){let i=n[r-2],u=n[r-1],c=n[r]-i,f=n[r+1]-u,l=Math.hypot(c,f);if(!l)continue;let p=t.high?.[r/2-1]??0,m={row:t,x:i,y:u,r:s,len:l,start:a,u:c/l,v:f/l,h:p,slope:((t.high?.[r/2]??0)-p)/l};a+=l;let h=Math.floor((Math.min(i,n[r])-s)/64),v=Math.floor((Math.max(i,n[r])+s)/64),d=Math.floor((Math.min(u,n[r+1])-s)/64),g=Math.floor((Math.max(u,n[r+1])+s)/64);for(let x=h;x<=v;x++)for(let b=d;b<=g;b++){let w=x*1e4+b,y=o.get(w);y||o.set(w,y=[]);for(let A of y){if(A.seen===m||A.row===t)continue;A.seen=m;let T=m.u*A.v-m.v*A.u;Math.abs(T)<.2||v3(m,A,T,Math.abs(m.u*A.u+m.v*A.v))}y.push(m)}}}for(let t of e){if(!t.gaps)continue;let n=[];for(let s of t.gaps.sort((a,r)=>a[0]-r[0])){let a=n.at(-1);a&&s[0]<a[1]+2?a[1]=Math.max(a[1],s[1]):n.push(s)}t.gaps=n}}function Dp(e,o=900){let t=[];for(let n of e){let s=n.pts,a=0,r=0,i=0;for(let u=2;u<s.length;u+=2){let c=Math.hypot(s[u]-s[u-2],s[u+1]-s[u-1]);i-r>=o&&c>0&&u<s.length-2&&u0(s,0)!==u0(s,s.length-2)&&(t.push({...n,pts:s.slice(a,u+2),offset:r,cutStart:a>0,cutEnd:!0}),a=u-2,r=i),i+=c}t.push(a?{...n,pts:s.slice(a),offset:r,cutStart:!0}:n)}return t}function Wr({pts:e,offset:o=0,cutStart:t,cutEnd:n},s,a,r){let i=[],u=o;for(let p=0;p<e.length;p+=2){let m=e[p],h=e[p+1],v=i.at(-1);if(v){let d=Math.hypot(m-v.x,h-v.y);if(d<.01)continue;v.len=d,v.u=(m-v.x)/d,v.v=(h-v.y)/d,u+=d}i.push({x:m,y:h,dist:u})}if(i.length<2)return;let c=i[0],f=i.at(-1),l=f.x===c.x&&f.y===c.y&&i.length>3;l&&Object.assign(f,{u:c.u,v:c.v,len:c.len});for(let p=0;p<i.length;p++){let m=i[p],h=p===0?l?i.at(-2):null:i[p-1],{x:v,y:d,dist:g}=m;if(!h||!m.len){let{u:B,v:F}=h||m,U=h?1:-1;if(h?n:t){let q=-U*(h||m).len/2;r(g+q,v+B*q,d+F*q,-F*s,B*s);continue}let ee=a==="rail"?0:s*.7;h&&r(g,v,d,-F*s,B*s),ee&&r(g+U*ee,v+U*B*ee,d+U*F*ee,-F*s*.7,B*s*.7),h||r(g,v,d,-F*s,B*s);continue}let x=Math.atan2(h.u*m.v-h.v*m.u,h.u*m.u+h.v*m.v),b=Math.abs(x),w=Math.tan(b/2),y=.47*Math.min(h.len,m.len),A=l&&(m===c||m===f);if(b<(a==="minor"?.52:.2)&&w*s<=y){let B=s/(1+Math.cos(x));r(g,v,d,-(h.v+m.v)*B,(h.u+m.u)*B);continue}let T=Math.min(y,s*(a==="river"?3:1.8)*w),P=T/w,S=Math.sign(x),E=v-h.u*T-h.v*S*P,M=d-h.v*T+h.u*S*P,R=Math.max(0,P-s),H=P+s,C=(R+H)/2,_=(H-R)/2,k=Math.ceil(b/(a==="minor"?.48:.25));A&&(k+=k%2);for(let B=0;B<=k;B++){let F=B/k;if(l&&(m===c&&F<.5||m===f&&F>.5))continue;let U=Math.cos(x*F),ee=Math.sin(x*F),q=-h.v*U-h.u*ee,G=h.u*U-h.v*ee;r(g+T*(2*F-1),E-q*S*C,M-G*S*C,q*_,G*_)}}}var aa=34;function P2(e,o){let t=[];for(let n of e){let s=n.w/2,a;Wr(n,s,"major",(r,i,u,c,f)=>{if(a&&r>a.t){let l=Math.ceil(a.t/aa-.5);for(let p=l;(p+.5)*aa<r;p++){let m=((p+.5)*aa-a.t)/(r-a.t),h=(p%2?-1:1)*(s-1)/s,v=a.x+(i-a.x)*m+h*(a.nx+(c-a.nx)*m),d=a.y+(u-a.y)*m+h*(a.ny+(f-a.ny)*m);if(o){if(!n.gaps?.some(([g,x])=>(p+.5)*aa>=g&&(p+.5)*aa<=x)){let g=Math.sign(h)*1.4/s;o(v,d,g*(a.nx+(c-a.nx)*m),g*(a.ny+(f-a.ny)*m))}}else t.push(v,7,-d)}}a={t:r,x:i,y:u,nx:c,ny:f}})}return t}function Wp(e,o,t){let n=[],s=[],a=[],r=[],i=t==="major",u=typeof o=="function",c=i?.1:t==="river"?.035:0,f=t==="rail"&&e.every(h=>h.w===4.2),l=f?[-1,-.88/2.1,-.56/2.1,0,.56/2.1,.88/2.1,1]:c?[-1,0,1]:[-1,1];for(let h of e){let x=function(y,A,T,P,S,E){let M=n.length/3;for(let R of l){let H=A+R*P,C=T+R*S,_=u?o(H,C):o;n.push(H,_+(f&&R&&Math.abs(R)<1?.105:R===0?c:0),-C),t!=="minor"&&s.push(y,R*v,v),i&&r.push(E)}if(d)for(let R=M;R<M+l.length-1;R++){let H=R-l.length;a.push(H,R,R+1,H,R+1,H+1)}},v=h.w/2,d,g=0,b=h.gaps?.flatMap(([y,A])=>[y-.25,y,A,A+.25])??[],w=y=>y%4===0||y%4===1?255:0;Wr(h,v,t,(y,A,T,P,S)=>{for(;g<b.length&&b[g]<=y;){let E=b[g];if(d&&E>d.t&&E<y){let M=(E-d.t)/(y-d.t),R=(H,C)=>H+(C-H)*M;x(E,R(d.x,A),R(d.y,T),R(d.nx,P),R(d.ny,S),w(g+1))}g++}x(y,A,T,P,S,w(g)),d={t:y,x:A,y:T,nx:P,ny:S}})}let p=new Me;p.userData.home=ta(n),p.setAttribute("position",new oe(n,3)),t!=="minor"&&p.setAttribute("aRd",new oe(s,3)),i&&p.setAttribute("aPaint",new Nr(r,1,!0));let m=new Int8Array(n.length);for(let h=1;h<m.length;h+=3)m[h]=127;return p.setAttribute("normal",new ht(m,3,!0)),p.setIndex(a),p}function jp(e){let o={uWallPBR:{},uTilePBR:{}},t=(i,u)=>{let c=new so(i,u,u,dn);return c.wrapS=c.wrapT=Ga,c.colorSpace=Cs,c.generateMipmaps=!0,c.minFilter=Ua,c.magFilter=Ro,c.anisotropy=Math.min(16,e.capabilities.getMaxAnisotropy()),c.needsUpdate=!0,c},n=(i,u)=>{let c=new Uint8Array(i*i*4);for(let f=0;f<i;f++)for(let l=0;l<i;l++){let[p,m,h,v]=u(l/i,f/i,l,f,i),d=(f*i+l)*4;c[d]=Math.max(0,Math.min(255,Math.round(p*255))),c[d+1]=Math.max(0,Math.min(255,Math.round(m*255))),c[d+2]=Math.max(0,Math.min(255,Math.round(h*255))),c[d+3]=Math.max(0,Math.min(255,Math.round(v*255)))}return t(c,i)},s=(i,u,c)=>{let f=(i%c+c)%c,l=(u%c+c)%c,p=Math.sin(f*127.1+l*311.7)*43758.5453;return p-Math.floor(p)},a=(i,u,c)=>{let f=i*c,l=u*c,p=Math.floor(f),m=Math.floor(l),h=f-p,v=l-m,d=h*h*(3-2*h),g=v*v*(3-2*v),x=s(p,m,c),b=s(p+1,m,c),w=s(p,m+1,c),y=s(p+1,m+1,c);return x+(b-x)*d+(w-x)*g+(x-b-w+y)*d*g},r=(i,u,c)=>a(i,u,c)*.5+a(i,u,c*2)*.28+a(i,u,c*4)*.14+a(i,u,c*8)*.08;return o.uWallPBR.value=n(512,(i,u)=>{let c=r(i,u,6),f=r(i*2+.3,u*2+.7,14),l=a(i,u,56)*.62+a(i,u,112)*.38,p=Math.min(Math.abs(u*4%1-.5),.5),m=Math.min(Math.abs((i*2+Math.floor(u*4)*.5)%1-.5),.5),h=p>.486||m>.492?1:0,v=i*4%1-.5,d=u*4%1-.5,g=Math.hypot(v,d)<.048?1:0,x=a(i,u*.25,24),b=Math.max(0,c*.52+f*.48-h*.28-g*.34),w=l*.74+f*.26,y=Math.max(.45,.84+.16*c-h*.2-g*.26-Math.max(0,.38-l)*.18-(1-x)*.06),A=Math.min(.98,.56+.34*(1-c)+.22*(l-.5)+h*.14+(1-x)*.08);return[b,w,y,A]}),o.uTilePBR.value=n(256,(i,u)=>{let c=Math.floor(i*10),f=Math.floor(u*8),l=i*10%1,p=u*8%1,m=.5+.5*Math.sin((l-.15)*Math.PI*2),h=Math.pow(p,.65),v=p<.09?1-p/.09:0,d=l<.07||l>.93?1:0,g=a(i,u,32),x=s(c,f,10)*.16,b=Math.max(0,(m*.48+h*.52)*(1-v*.55)*(1-d*.25)),w=a(i,u,64)*.6+g*.4,y=(.72+.28*h)*(1-v*.38)*(.88+.12*m)*(.9+x),A=.52+.34*(1-m*.5)+(g-.5)*.2+v*.2;return[b,w,y,A]}),o}var Kr=`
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
`,C0=`
float hash11(float p){ p = fract(p*0.1031); p *= p+33.33; p *= p+p; return fract(p); }
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash12(i),hash12(i+vec2(1,0)),u.x), mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*vnoise(p); p*=2.03; a*=0.5; } return s; }
float h21(vec2 p){return hash12(p);}
vec3 srgb(vec3 c){return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878);}
`;function _s(e,o,t,n){let s=oa(new Mt(o,t,n));s.instanceMatrix.setUsage(Po),s.count=0,e.add(s);let a=new Ct,r=new te,i=new Ie;return{mesh:s,draw(u,c,f,l,p,m,h,v){s.count>=n||(a.makeRotationY(l).scale(r.set(p,m,h)).setPosition(u,c,f),s.setMatrixAt(s.count,a),s.setColorAt(s.count++,i.setHex(v)))},reset(){s.count=0},commit(){Bs(s)}}}function S2(e,o){let t=_s(e,new Nt(.5,1,10),new We({side:it}),o),n=_s(e,new He(.5,.5,1,5),new We,o),s=[15774766,3311277,14701394,2573417,5155464];return{reset(){t.reset(),n.reset()},draw(a,r,i,u,c,f){let l=Math.sin(u),p=Math.cos(u);a+=.13*p+.16*l,i+=.16*p-.13*l,t.draw(a,r+2.03*c,i,u,1.24,.36,1.24,s[f%5]),n.draw(a,r+1.64*c,i,0,.024,c,.024,3358022)},commit(){t.commit(),n.commit()}}}var H2=[["Kampung Melayu",3480,4770,860],["Kelapa Gading",7830,-3e3,1130],["Pluit",-5130,-7060,970],["Tanah Abang",-3153.5,939.25,480]];function Zp(e,o,t){if(!t)return 0;let n=0;for(let[,s,a,r]of H2)Math.abs(e-s)>r||Math.abs(o-a)>r||(n=Math.max(n,1-ot.smoothstep(Math.hypot(e-s,o-a),r*.32,r)));return .36*t*n}var C2=H2.map(([,e,o,t])=>"depth=max(depth,1.-smoothstep("+(t*.32).toFixed(2)+","+t.toFixed(2)+",distance(position.xz+vHome.xy,vec2("+e.toFixed(2)+","+o.toFixed(2)+"))));").join(`
`);function Jp(e,o,t){return ot.clamp(e+t*(o?1/12:-1/25),0,1)}function Qp(e){let o=_s(e,new Ur(.5),new mo({transparent:!0,opacity:.63,depthWrite:!1}),1400),t=_s(e,new je().rotateX(-Math.PI/2),new mo({blending:ho,transparent:!0,opacity:.27,depthWrite:!1}),900);function n(s,a,r,i,u,c,f,l,p,m){let h=Math.cos(i),v=Math.sin(i),d=u?.1:.79;for(let g of[-1,1]){if(p)for(let x=0;x<4;x++){let b=(f*3+c%97*.013+x*.25)%1,w=-(u?.65:1.46)-1.32*b,y=g*(d+b*(.38+l)),A=b*(1-b)*(.61+l*4);o.draw(s+h*w+v*y,a+l+A,r-v*w+h*y,i,.22,.065,.085,12445421)}if(m>.08){let x=g*(u?1.5:3.1);for(let b=0;b<5;b++){let w=x+g*b*.39,y=d*.8*Math.sin(c%10+b*5)*.24;t.draw(s+h*w+v*y,a+l+.015,r-v*w+h*y,i,.32,.75-b*.1,1,g>0?16768921:16393493)}}}}return{draw:n,begin(){o.reset(),t.reset()},end(){o.commit(),t.commit()}}}function g3(){let o=new Float32Array(262144),t=319;for(let a=8,r=1;a<=256;a*=2,r*=.56){let i=new Float32Array(a*a);for(let c=0;c<i.length;c++)t=Math.imul(t,1664525)+1013904223>>>0,i[c]=t/4294967296-.5;let u=a-1;for(let c=0;c<512;c++){let f=c*a/512,l=Math.floor(f),p=l*a,m=(l+1&u)*a,h=f-l,v=h*h*(3-2*h);for(let d=0;d<512;d++){let g=d*a/512,x=Math.floor(g),b=x+1&u,w=g-x,y=w*w*(3-2*w),A=i[p+x]*(1-y)+i[p+b]*y,T=i[m+x]*(1-y)+i[m+b]*y;o[c*512+d]+=r*(A*(1-v)+T*v)}}}let n=new Uint8Array(o.length);for(let a=0;a<o.length;a++)n[a]=Math.max(0,Math.min(255,128+o[a]*147));let s=new so(n,512,512,o2);return s.wrapS=s.wrapT=Ga,s.magFilter=Ro,s.minFilter=Ua,s.generateMipmaps=!0,s.needsUpdate=!0,s}var li=`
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
`;function td(e){let o={...e,uCover:{value:0},uDrift:{value:0},uStorm:{value:0},uCloudMap:{value:g3()},uOpacity:{value:0}},t=new Dr({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:`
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
      ${li}
      void main(){
        vec4 cloud=cloudAt(vCloudUV,1.);
        // Keep the point of interest readable under a cloud bank.
        float radius=length(vClip.xy/vClip.w);
        cloud.a*=uOpacity*mix(.06,1.,smoothstep(.22,1.,radius));
        gl_FragColor=cloud;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),n=new Se(new je(1,1).rotateX(-Math.PI/2),t);return n.frustumCulled=!1,n.visible=!1,{layer:n,uniforms:o,update(s,a,r,i,u){o.uCover.value=r,o.uStorm.value=Number(i),o.uDrift.value+=u*e.uWind.value*.003;let c=ot.smoothstep(s.position.y,800,1550)*(1-ot.smoothstep(a,8e3,32e3));n.visible=r>0&&c>0,n.visible&&(o.uOpacity.value=c*(.23+.4*r),n.position.set(s.position.x,620,s.position.z),n.scale.setScalar(s.far*2))}}}var p0={rice:1,field:2,forest:3,garden:4,tea:5,pond:6,salt:7,mangrove:8,sand:9},sa=32,e0=512,jr=sa*e0,Fs=3,d0=Fs*e0,t0={x:0,n:0,kinds:null},b3={version:0};function ad(e,o){let t=Math.floor((e-t0.x)/sa),n=Math.floor((o-t0.n)/sa);return t0.kinds&&t>=0&&n>=0&&t<d0&&n<d0?t0.kinds[n*d0+t]:0}var sd=([e,o,t,n])=>!!t0.kinds&&e>=t0.x&&o>=t0.n&&t<=t0.x+d0*sa&&n<=t0.n+d0*sa;function y3(e){if(e.length!==e0*e0)throw Error("Ukuran data tutupan lahan salah");let o=Uint8Array.from(e);for(let t=e0;t<o.length;t++)o[t]^=o[t-e0];return o}function w3(e=new Date){let o=new Date(e.getTime()+252e5);return o.getUTCMonth()+(o.getUTCDate()-1)/31}var fi=(e,o,t,n,s)=>{let a=new so(e,o,t,n,s);return a.unpackAlignment=1,a.needsUpdate=!0,a},z2=(e,o,t)=>{let n=fi(e,o,t,n2,Fr);return n.internalFormat="R8UI",n},Y0={uKinds:{value:z2(new Uint8Array(1),1,1)},uKindsAt:{value:new Zt},uShares:{value:fi(new Uint8Array(4),1,1,dn,Fr)},uSharesXf:{value:new Zt(0,0,1,1)},uMonth:{value:w3()}};async function E3(e){let o=await fetch(e);if(!o.ok)throw Error("Data tutupan lahan belum tersedia");return new Uint8Array(await new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function rd(e,o=E3){let t=null,n=!1,s=0,a=null,r=new Map;async function i(){let l=await o(na("data/cover.bin.gz")),p=4+new DataView(l.buffer,l.byteOffset).getUint32(0,!0),m=JSON.parse(new TextDecoder().decode(l.subarray(4,p))),{width:h,height:v,cell:d,west:g,south:x}=m,b=h*v,w=new Uint8Array(b*4);for(let A=0;A<4;A++)for(let T=0;T<b;T++)w[T*4+A]=l[p+A*b+T];let y=fi(w,h,v,dn,Fr);y.magFilter=Ro,y.minFilter=Ua,y.generateMipmaps=!0,y.onUpdate=()=>{y.onUpdate=null,y.image.data=null},Y0.uShares.value.dispose(),Y0.uShares.value=y,Y0.uSharesXf.value.set(g,x,h*d,v*d),t=new Set(m.squares.map(A=>A.join("_"))),e()}async function u(l,p){let m=[];for(let d=0;d<Fs;d++)for(let g=0;g<Fs;g++)m.push(l+g+"_"+(p+d));let h=await Promise.all(m.map(async d=>{if(!t.has(d))return null;let g=r.get(d)??y3(await o(na("assets/cover/"+d+".bin.gz")));return r.delete(d),r.set(d,g),g}));for(let d of r.keys()){if(r.size<=9)break;r.delete(d)}let v=new Uint8Array(d0*d0);h.forEach((d,g)=>{if(d)for(let x=0;x<e0;x++)v.set(d.subarray(x*e0,x*e0+e0),((g/Fs|0)*e0+x)*d0+g%Fs*e0)}),Object.assign(t0,{x:l*jr,n:p*jr,kinds:v}),Y0.uKinds.value.dispose(),Y0.uKinds.value=z2(v,d0,d0),Y0.uKindsAt.value.set(t0.x,t0.n,d0,1),a=[l,p],b3.version++,e()}let c=(l,p)=>{n=!0,l.catch(m=>{console.warn(m),s=p+15e3}).then(()=>{n=!1})};function f({x:l,z:p},m,h=performance.now()){if(n||h<s)return;if(!t){(m>9e3||Math.hypot(l+884,p+640)>7e3)&&c(i(),h);return}if(m>4e4)return;let v=l/jr,d=-p/jr;a&&Math.abs(v-a[0]-1.5)<.8&&Math.abs(d-a[1]-1.5)<.8||c(u(Math.floor(v)-1,Math.floor(d)-1),h)}return f.busy=()=>n,f}var k2=`
uniform highp usampler2D uKinds; uniform vec4 uKindsAt;
uint kindOf(vec2 P){
  vec2 at=(vec2(P.x,-P.y)+(vec2(vHome.x,-vHome.y)-uKindsAt.xy))/${sa}.;
  at+=vec2(vnoise(P*.047),vnoise(P*.047+9.))*1.3-.65;
  return at.x>=0.&&at.y>=0.&&at.x<uKindsAt.z&&at.y<uKindsAt.z ? texelFetch(uKinds,ivec2(at),0).r : 0u;
}
`,B2=k2+`
bool drained(vec2 P){uint k=kindOf(P);return k==${p0.pond}u||k==${p0.salt}u;}
`,_2=k2+`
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
  if(kind==${p0.rice}u){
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
  }else if(kind==${p0.field}u){
    vec3 p=plots(P+90.,330.,vec2(38.,24.));
    float dry=smoothstep(3.6,6.,uMonth)*(1.-smoothstep(9.6,11.2,uMonth));
    vec3 corn=mix(vec3(.085,.165,.035),vec3(.29,.22,.075),dry),soil=vec3(.21,.135,.075);
    c=mix(corn,soil,step(.62+.1*vnoise(P*.002),p.y))*(.8+.4*fract(p.y*7.));
    c=mix(vec3(.150,.150,.055),c,fine)*mix(1.,grain,fine);
    float rows=abs(fract(dot(P,vec2(.7,.71))/2.2)-.5)*2.;
    c*=mix(1.,.8+.4*rows,1.-smoothstep(.25,.9,fwP));
    c=mix(c,vec3(.075,.13,.035),edge(p.x,1.1,fwP)*.8);
  }else if(kind==${p0.tea}u){
    // Rows of three to six metres along the contour.
    float line=vRise.y>.04?vRise.x/(4.4*.04*exp2(floor(log2(vRise.y/.04)))):dot(P,vec2(.8,.6))/4.4;
    line=abs(fract(line+vnoise(P*.03)*1.5)-.5)*2.;
    c=vec3(.040,.086,.018)*(.75+.5*vnoise(P*.011));
    c*=mix(1.,.36+.95*smoothstep(.12,.45,line),1.-smoothstep(.9,2.6,fwP));
    c=mix(c,vec3(.24,.17,.10),edge(plots(P,210.,vec2(105.,70.)).x,1.3,fwP));
  }else if(kind==${p0.pond}u||kind==${p0.salt}u){
    bool salt=kind==${p0.salt}u;
    vec3 p=salt?plots(P,520.,vec2(58.,26.)):plots(P,700.,vec2(120.,52.));
    float full=salt?step(.55,p.y):1.;
    c=salt?mix(vec3(.62,.62,.58),vec3(.20,.24,.24),full):mix(vec3(.012,.036,.038),vec3(.034,.050,.036),p.y);
    c=mix(c,water(c),full*.9);
    coverRough=mix(.8,.36,full);
    float wall=max(edge(p.x,salt?1.2:2.6,fwP),edge(p.z,5.,fwP));
    c=mix(c,mix(vec3(.19,.15,.095),vec3(.08,.115,.04),salt?0.:vnoise(P*.05)),wall);
  }else if(kind==${p0.sand}u){
    c=vec3(.50,.40,.25)*(.86+.2*vnoise(P*.05))*mix(1.,grain,fine*.5);
  }else if(kind==${p0.garden}u){
    c=canopy(P,vec3(.046,.108,.028),9.,fwP);
  }else if(kind==${p0.mangrove}u){
    c=canopy(P,vec3(.034,.080,.030),6.,fwP);
  }else c=canopy(P,vec3(.022,.066,.020),11.,fwP);
  return vec4(c,1.);
}
// Cells are clear up close, and shares of the land from far.
vec4 coverAt(vec2 P,float fwP){
  float far=smoothstep(9.,20.,fwP);
  vec2 q=abs((vec2(P.x,-P.y)+(vec2(vHome.x,-vHome.y)-uKindsAt.xy))/${sa}./max(uKindsAt.z,1.)-.5);
  far=max(far,uKindsAt.z>1.?smoothstep(.46,.495,max(q.x,q.y)):1.);
  vec4 a=far<1.?coverNear(P,fwP):vec4(0.),b=far>0.?coverFar(P):vec4(0.);
  vec3 c=mix(a.rgb*a.a,b.rgb*b.a,far)/max(mix(a.a,b.a,far),.001);
#ifndef STANDARD
  // The simpler light on phones is stronger.
  c=mix(c,vec3(dot(c,vec3(.33))),.16)*.92;
#endif
  return vec4(c,mix(a.a,b.a,far));
}
`;var gn={x:-1100,z:1500,radius:950},pi=5,F2=.6,I2=44,L2=1.6,A3=75,Vr=pi+8,ui=.66,N2=.4,Wa={value:new Zt},O2=e=>(e??0)%A3;function cd(e){e?Wa.value.set(gn.x,gn.z,gn.radius,O2(e.elapsed)):Wa.value.set(0,0,0,0)}function M3(e,o){let t=e-gn.x,n=o-gn.z,s=Math.atan2(n,t);if(Math.hypot(t,n)>gn.radius*(1+.08*Math.sin(3*s)+.05*Math.sin(5*s+1)))return null;t/=gn.radius,n/=gn.radius;let a=0,r=t*t+n*n;for(let i=0;i<6;i++){let u=i*Math.PI/3+N2,c=(t-ui*Math.cos(u))**2+(n-ui*Math.sin(u))**2;c<r&&(r=c,a=i+1)}return a}var G2=e=>[pi+e*F2,I2+(e*3+6)%7*L2];function ld(e,o){let{z:t,w:n}=Wa.value;if(!t)return!0;let s=M3(e,o);if(s===null)return!0;let[a,r]=G2(s);return n<a||n>=r}var ra=e=>e.toFixed(4),Is=`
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
    float b=float(i)*${ra(Math.PI/3)}+${ra(N2)};
    vec2 q=d-${ra(ui)}*vec2(cos(b),sin(b));
    if(dot(q,q)<best){best=dot(q,q);k=float(i+1);}
  }
  float off=uOutage.w-${ra(pi)}-k*${ra(F2)};
  float on=uOutage.w-${ra(I2)}-mod(k*3.+6.,7.)*${ra(L2)};
  // The light dips before it fails and blinks once when it returns.
  if(off<0.)return off>-.5&&off<-.3?.3:1.;
  return on<0.?0.:on>.16&&on<.4?.12:1.;
}
`;function U2(e,o=!1){return e.customProgramCacheKey=()=>o?"grid-lamp":"grid-sign",e.onBeforeCompile=t=>{t.uniforms.uOutage=Wa,t.uniforms.uNight=di,t.vertexShader=Is+`varying float vPower;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      vec4 gridPoint=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      gridPoint=instanceMatrix*gridPoint;
      #endif
      vPower=power((modelMatrix*gridPoint).xz);`),t.fragmentShader=`uniform float uNight; varying float vPower;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=`+(o?"vPower;":"mix(1.,.05+.95*vPower,uNight);"))},e}var di={value:0};function fd(e){let[o,t]=G2(0),n;return()=>{let s=O2(e.elapsed),a=n;if(n=s,a===void 0||s<a||s-a>1)return;let r=i=>a<i&&s>=i;if(r(o))return"off";if(r(t+.4))return"on";if(s>Vr&&s<t&&Math.floor(s/1.8)!==Math.floor(a/1.8))return"run"}}var D2=`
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
`,W2=`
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
`;var ct={uFlood:{value:0},uHour:{value:7.68},uWet:{value:0},uWind:{value:1},uTime:{value:0},uNight:di,uOutage:Wa,uHScale:{value:1},uShift:m2,uHorizon:{value:new Ie("#d4ecfa")},uZenith:{value:new Ie("#6aaee6")},uSunDir:{value:new te(.5,.6,-.4).normalize()},uSunCol:{value:new Ie(1,1,1)},uSunAmt:{value:1},uFlash:{value:0},uHaze:{value:0}},hi=`flat varying vec4 vHome; uniform vec2 uShift; uniform float uFlood; uniform float uHour; uniform float uWet; uniform float uWind; uniform float uTime; uniform float uNight; uniform float uHScale; uniform vec3 uHorizon; uniform vec3 uZenith;
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uSunAmt;
${Is}`,T3=`
vec3 eye(){return cameraPosition+vec3(vHome.z,0.,vHome.w);}
vec3 skyReflect(vec3 N, out float fres){
  vec3 V = normalize(vWPos - eye());
  vec3 R = reflect(V, N);
  fres = pow(1.0 - clamp(dot(-V, N), 0.0, 1.0), 4.0);
  vec3 sky = mix(uHorizon, uZenith, clamp(R.y * 1.5 + 0.1, 0.0, 1.0));
  float glint = pow(max(dot(R, uSunDir), 0.0), 160.0) * uSunAmt;
  return sky + uSunCol * glint * 5.0;
}
`,mi=`
float paint(vec3 p){
  float px = max(fwidth(p.x) + fwidth(p.z), fwidth(p.y));
  float coat = vnoise(vec2(p.x + p.z * .7, p.y * 1.3 + p.z * .4) * .16);
  float brush = mix(vnoise(vec2((p.x - p.z) * .9, p.y * 5.5 + p.x)), .5, smoothstep(.1, .6, px));
  float dust = mix(.80, 1., smoothstep(-.5, 5., p.y));
  return (.89 + .17 * coat + .09 * brush) * dust;
}
`;function bn(e,{vHead:o="",vBegin:t="",vBody:n="",fHead:s="",color:a="",emissive:r="",surface:i="",uniforms:u={}}){e.onBeforeCompile=l=>{Object.assign(l.uniforms,ct,u),l.vertexShader=`varying vec3 vWPos;
`+hi+x2+o+`
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vHome = homeOf(modelMatrix[3].xyz);
`+t).replace("#include <project_vertex>",`#include <project_vertex>
vec4 wp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
wp = instanceMatrix * wp;
#endif
vWPos = (modelMatrix * wp).xyz + vec3(vHome.z,0.,vHome.w);
`+n),l.fragmentShader=`varying vec3 vWPos;
`+hi+C0+T3+s+`
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+a).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+i).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+r)};let c=o+t+n+s+a+r+i,f=0;for(let l=0;l<c.length;l++)f=Math.imul(f,31)+c.charCodeAt(l)|0;return e.customProgramCacheKey=()=>"p"+f,e}var R3=`
uniform sampler2D uWallPBR, uTilePBR;
`+Kr+`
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
  if (supply < .5 && storeys > 40. && hash11(seed*3.7) > .45 && uOutage.w > ${Vr.toFixed(1)} + 5.*hash11(seed*1.9)) {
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
`;function xi(e,o,t,n,s=""){return bn(new vn({roughness:.78}),{vHead:e,vBody:o,vBegin:s,fHead:t+R3,color:n,emissive:"totalEmissiveRadiance += illumination(normalize(vFacadeN));",surface:"roughnessFactor = clamp(mix(rough,.28,winMask),.16,1.); metalnessFactor = clamp(metal + zinc*.15,0.,1.);"})}function wd(){let e=`flat varying vec4 vInfo; varying float vU; varying vec3 vFacadeN;
`;return xi("attribute vec4 aInfo; attribute float aU; "+e,"vInfo = aInfo; vU = aU; vFacadeN = normal;",e,`
    float id = 1. + vInfo.w * .197;
    float H = vInfo.z * 1.5;
    float roof = abs(vFacadeN.y) < .3 ? 0. : abs(vFacadeN.y) > .97 ? 1. : 2.;
    float style = vInfo.y;
    if (style >= 4.5) style = style < 5.5 ? 6. : style < 6.5 ? 6.1 + .08 * floor(hash11(id)*3.) : style < 7.5 ? 6.33 : 6.4;
    else if (style < .5) style = roofType(hash11(id)) + (hash11(id*7.)>.88 ? 1. : 0.);
    else if (style == 1.) style = 5.;
    diffuseColor.rgb = facade(id,H,vInfo.y,vec2(vU,vWPos.y/uHScale),vFacadeN,roof,style);`)}function Ed(){let e=`varying vec3 vFacadeN; flat varying vec4 vParcel; varying float vU;
`;return xi("attribute vec4 aParcel; attribute float aU; "+e,"vFacadeN=normal; vParcel=aParcel; vU=aU/32.;",e,`
      float style=vParcel.y/25.;
      float h=vParcel.w/128.;
      float roof=vParcel.z;
      diffuseColor.rgb=facade(vParcel.x+.1,h,0.,vec2(vU,vWPos.y/uHScale-1.17),vFacadeN,roof,style);
    `)}function Ad(){let e=`varying vec3 vFacadeN; varying vec2 vWall; flat varying vec2 vBlock;
`;return xi(e,`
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
    }`)}function Md(e,{amt:o=.12,scale:t=.08,big:n=.06,layer:s=0,grass:a=!1,plaza:r=!1}={}){let i=new We({color:e,polygonOffset:s>0,polygonOffsetFactor:-s,polygonOffsetUnits:-s*2});return bn(i,{color:`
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
`})}function Td(e,o="#2a5d6e",t=1,n=1){let s=new We({color:o,polygonOffset:!0,polygonOffsetFactor:-e,polygonOffsetUnits:-e*2}),a=n===0;return bn(s,{vBegin:a?"transformed.y+=.37*uFlood+.05*uWet;":"",vHead:a?"attribute vec3 aRd; varying vec3 vRd;":"",vBody:a?"vRd = aRd;":"",fHead:a?"varying vec3 vRd;":e===0?"":B2,uniforms:Y0,color:e===0?"":`${a?"":"if(drained(vWPos.xz))discard;"}
      float _wType = ${n.toFixed(1)};
      vec3 vWRoad = ${a?"vec3(2.*vRd.z,0.,0.)":"vec3(0.)"};
      vec2 vWRoad2 = ${a?"vec2(0.,1.)":"vec2(0.)"};
      vec2 vWUv = ${a?"vec2(vRd.x, .5 + vRd.y/(2.*vRd.z))":"vWPos.xz"};
      ${W2}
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
`})}function K2(e,o,t){let n=new We({color:e,polygonOffset:!0,polygonOffsetFactor:-t,polygonOffsetUnits:-t*2});o==="rail"&&(n.defines={...n.defines,RELIEF_RAIL:""});let s={minor:"diffuseColor.rgb *= 0.9 + 0.2 * fbm(vWPos.xz * 0.5);",flyover:`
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
    if(uFlood>0.){ ${C2} }
    vDepth=depth*.36*uFlood;
    transformed.y+=vDepth;`:"",c=r?"varying float vDepth;":"";if(o==="minor")return bn(n,{vHead:c,vBegin:u,fHead:c,color:s,emissive:i});let f=a||o==="flyover",l="varying vec3 vRd;"+(f?"varying float vPaint;":"");return bn(n,{vBegin:u,vHead:c+"attribute vec3 aRd;"+(f?"attribute float aPaint;":"")+l,vBody:"vRd = aRd;"+(f?"vPaint = aPaint;":""),fHead:c+l,color:s,emissive:a?`
      // Alternate kerbs every half period. Modulate the painted asphalt so
      // markings catch more light than tar, and fade unresolved pools at scale.
      const float spacing = ${aa.toFixed(1)};
      vec2 along = mod(vRd.x + vec2(.5, -.5)*spacing, 2.*spacing) - spacing;
      float across = vRd.z - 1.;
      vec2 side = vRd.y + vec2(-across, across);
      vec2 pools = exp2(-.008 * (along*along + side*side));
      float pool = mix(pools.x + pools.y, .34, smoothstep(5., 20., fwidth(vRd.x)));
      float supply = power(vWPos.xz+vHome.xy);
      totalEmissiveRadiance += uNight * supply * diffuseColor.rgb * vec3(.88,.63,.4) * pool;
      totalEmissiveRadiance+=uNight*supply*uWet*vec3(.69,.4,.14)*dot(exp2(-.065*along*along-.24*side*side),vec2(1.));
      ${i}
    `:""})}function Rd(e){let o=new Dr({uniforms:e,side:t2,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:`varying vec3 vDir;
void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:hi+li+`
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
}`}),t=new Se(new Wo(1,32,16),o);return t.renderOrder=-10,t.frustumCulled=!1,t}var P3={uSurf:{value:null},uSurfXf:{value:new Zt(0,0,1,1)},uSurfOn:{value:0},uMetro:{value:null},uMetroXf:{value:new Zt(0,0,1,1)}},j2=`
uniform sampler2D uSurf; uniform vec4 uSurfXf; uniform float uSurfOn;
uniform sampler2D uMetro; uniform vec4 uMetroXf;
vec3 cityGlow=vec3(0.);
float groundRoughness = .82;
`,S3=j2+`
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
`;function Pd(e,o){let t=e.onBeforeCompile;return e.onBeforeCompile=n=>{t(n),Object.assign(n.uniforms,o)},e}function Sd(e,o,t,n=0){let s=e?vn:We,a=new s({color:o,polygonOffset:n>0,polygonOffsetFactor:-n,polygonOffsetUnits:-n*2}),r=e?"float tuft; vec3 sLawn = lawnCol(P, tuft);":"vec3 sLawn=mix(vec3(.034,.078,.021),vec3(.092,.164,.041),vnoise(P*.095))*(.84+.28*vnoise(P*.38));",i=t==="land"?`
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
  }`;return a.defines={...a.defines,LAND_COVER:""},bn(a,{fHead:(e?D2+S3:j2)+_2,color:i,emissive:"totalEmissiveRadiance+=cityGlow;",surface:"roughnessFactor=clamp(coverRough<0.?groundRoughness-.32*uWet:coverRough,.16,.98);",uniforms:{...e,...P3,...Y0}})}var H3={value:0};function Hd(e){let o=bn(new vn({vertexColors:!0,side:it,map:e,alphaTest:.35,roughness:1}),{vHead:"attribute vec3 aWind; varying float leafU;",vBody:"leafU = uv.x;",fHead:"varying float leafU; uniform float uBare;",uniforms:{uBare:H3},vBegin:`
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
if (leafU >= 0. && uBare > 0. && distance(vWPos,eye()) < uBare*(.8+.4*leafNoise)) discard;`)},o}function Cd(){return bn(new vn({vertexColors:!0,side:it,roughness:.7}),{vHead:"attribute float aRole; varying float vRole;",vBody:"vRole = aRole;",fHead:`varying float vRole;
`+mi+Kr.slice(0,Kr.indexOf("void bldMacroBands")),color:`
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
          *(supply<.5 && uOutage.w>${Vr.toFixed(1)}+2. ? .8*step(.6,hash12(floor(uv/vec2(2.55,3.7))+7.3)) : supply);
      }
      if (role == 3.) totalEmissiveRadiance += vec3(.55,.32,.022)*(.36+uNight*supply);
      if (role == 4.) totalEmissiveRadiance += diffuseColor.rgb * .37 * uNight * supply;
    `})}var zd={uniforms:{tDiffuse:{value:null},tDepth:{value:null},uRes:{value:new So(1,1)},uRange:{value:new So(1,2)},uOrtho:{value:0},uFocus:{value:1},uView:{value:1},uNight:{value:0},uAmt:{value:1},uBlur:{value:1}},vertexShader:`varying vec2 vUv;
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
}`};var vi={"Plaza Bintaro Jaya":["arcade",15980206,10962992,"BINTARO PLAZA",45],"Pondok Indah Mall 1":["arcade",14860703,9524039,"PONDOK INDAH 1",-85],"Pondok Indah Mall 2":["barrel",14014679,2521484,"PONDOK INDAH 2",87],"Pondok Indah Mall 3":["ribbons",15065818,8941642,"PONDOK INDAH 3",42],"Gandaria City":["fins",13219752,9189422,"GANDARIA CITY",80],"PIK Avenue":["fins",13947852,7757892,"PIK AVENUE",-68],QBig:["sheds",4475219,12855873,"QBIG BSD CITY",-110],"Supermall Karawaci":["barrel",15126197,5720197,"SUPERMAL KARAWACI",148],"Bintaro Xchange Mall 1":["garden",14932939,3566433,"BINTARO XCHANGE",45],"Bintaro Xchange Mall 2":["fins",13351330,7292723,"BXCHANGE 2",-40],"Trans Studio Mall Cibubur":["studio",15458251,9712956,"TRANS STUDIO",-164],"Botani Square":["barrel",13161149,3827532,"BOTANI SQUARE",-75],"Cibinong City Mall 1":["ribbons",15194299,8931376,"CIBINONG CITY",-178],"Cibinong City Mall 2":["fins",13945794,3168612,"CCM 2",-154],"Pullman Ciawi Vimala Hills Resort":["villa",14271912,6309429,"PULLMAN CIAWI",50],"Sheraton Jakarta Soekarno-Hatta Airport":["terrace",15918545,6574919,"SHERATON",-44]},z0=16118505,Ls=4552843,C3=new He(.5,.5,1,20,1,!1,-Math.PI/2,Math.PI).rotateX(-Math.PI/2),z3=new Nt(.707,1,4).rotateY(Math.PI/4),V2=new Wo(.5,24,10,0,Math.PI*2,0,Math.PI/2),k3=new Ot(.5,0);function q2(e,o,t,n,s,a,r){let[i,,u,c]=o,{a:f,b:l,angle:p,length:m}=t,h=e.frame(f,l,p),v=e.frame(0,0,p),d=Math.min(48,m*.88),g=Math.min(34,s*.84),x=i==="studio"?10:4,b=n+x/2;if(i==="arcade"||i==="villa"){if(e.shape(z3,u,0,n+3.8,0,g*1.85,8,g*.95,p),a)for(let y=-3;y<=3;y++)h(z0,d*y/7,n*.44,1.9,1,n*.88,2.2),h(u,d*y/7,n*.86,2.2,d/7,1.3,4)}else if(i==="garden"){if(v(7837259,0,n+.45,0,g*1.56,.9,g*1.24),v(13285016,0,n+1,0,g*1.6,.2,4),v(13285016,0,n+1.04,0,3,.2,g*1.24),a)for(let y of[-1,1])for(let A=-3;A<=3;A++){let T=A*g*.21,P=y*g*.48;v(8476475,T,n+2,P,.4,3,.4),e.shape(k3,A%2?3695422:5277010,T*Math.cos(p)+P*Math.sin(p),n+4,P*Math.cos(p)-T*Math.sin(p),4,4,4)}}else if(i==="sheds")for(let y=-2;y<=2;y++)v(z0,0,n+.65,g*y*.27,g*1.4,1.1,g*.22),v(Ls,0,n+1.28,g*y*.27,g*1.32,.2,g*.105),h(y%2?u:z0,d*y/5,n*.59,1.5,d*.18,n*.78,2.8);else if(i==="barrel"){if(e.shape(C3,Ls,0,n,0,g,10,g*1.45,p),a)for(let y=-4;y<=4;y++)v(z0,0,n+3.1,g*y*.16,g*.8,.35,.42)}else if(i==="studio"){v(6697779,0,b,0,g*1.6,x,g*1.1),e.shape(V2,13742444,0,n+x,0,g*.78,15,g*.78);for(let y of[-.65,.65])v(u,g*y,n+7,0,4,14,4)}else if(i==="fins"){if(e.shape(V2,Ls,0,n,0,g*1.53,13,g*1.22,p),a)for(let y=-8;y<=8;y++)h(y%3?u:z0,y*d/17,n*.6,2,.7,n*.79,2.4)}else{let y=i==="terrace"?2:4;for(let A=0;A<y;A++){let T=g*(1.52-A*.18);v(A%2?z0:Ls,0,n+.52+A,0,T,1.1,T*.68)}for(let A=0;A<3;A++)h(A===1?u:z0,0,n*(.45+.18*A),1.3,d+2,.84,3+A)}if(!a)return;for(let y of[-1,1]){let A=g*y*.88;v(7765888,0,n+.34,A,g*1.2,.6,g*.24);for(let T=-2;T<=2;T++)v(13817294,T*g*.21,n+1,A,g*.18,1.3,g*.18),v(6252905,T*g*.21,n+1.69,A,g*.13,.1,g*.12)}let w=Math.min(9,d*.25);h(Ls,0,n*.42,1,d,n*.78,1.9);for(let y=-6;y<=6;y++)h(z0,d*y/12,n*.42,2.05,.22,n*.79,.19);h(z0,0,5.2,w/2+2,d*1.1,.68,w),h(u,0,5.2,w+2,d*1.1,.54,.17);for(let y of[-.44,.44])h(z0,d*y,2.65,w,.54,5.3,.54);if(h(u,0,n-.6,2.5,d,4,2.1),typeof document<"u"){let y=r(c,"#"+u.toString(16).padStart(6,"0"),Math.min(26,d*.96),3.55);y.position.set(f+Math.sin(p)*3.61,n-.6,l+Math.cos(p)*3.61),y.rotation.y=p,e.group.add(y)}}var Ns={mini:["Minimarket","#266466",2516070,16774886,15310151],indomaret:["Indomaret","#174884",13972274,15973677,1595288],indomaretpoint:["Indomaret Point","#184578",13972274,15973677,1595288],alfamart:["Alfamart","#b82028",13972274,15973677,1595288],alfamidi:["Alfamidi","#b4262f",1595288,15973677,13972274],familymart:["FamilyMart","#066eaa",37972,16774886,1152461],lawson:["LAWSON","#0061ab",1595288,16774886,1595288],kimia:["Kimia Farma","#154f93",1595288,16023845,16774886],k24:["Apotek K-24","#177f3b",37972,13972274,15973677]};function gi(e,o,t,n){for(let s of[-1,1])e(2569540,o,1.43,t+.61*s,.18,.56,.56);e(n,o,1.77,t,.48,.45,1.45),e(2569540,o,2.01,t-.15,.44,.13,.88),e(n,o,2.11,t+.57,.55,.52,.31),e(16774886,o,2.19,t+.74,.35,.16,.04),e(2569540,o,2.3,t+.51,.78,.08,.09)}function Y2({box:e,light:o,text:t,detail:n},s){let[a,r,...i]=Ns[s]??Ns.mini,u=s==="kimia"||s==="k24",c=s==="indomaretpoint"||s==="familymart"||s==="lawson";if(e(11183002,0,.79,0,14,.7,12),n){e(16774886,0,3.6,-2.86,13,5,5.78);for(let f of[-1,1])e(16774886,f*3.6,3.6,.87,5.8,5,1.76),e(3695736,f*3.35,3.12,1.78,5.3,3.78,.16);e(2569540,0,2.89,.07,1.4,3.52,.06),e(16774886,0,5.4,.87,1.4,1.4,1.76)}else e(16774886,0,3.6,-2,13,5,7.5),e(3695736,0,3.12,1.78,12,3.78,.16);e(6581361,0,6.11,-2,13.2,.22,7.65),e(16774886,0,5.08,2.56,13.6,.27,2);for(let f=0;f<3;f++)o(i[f],0,6.12-f*.34,3.49,13.58,.34,.21);if(e(2569540,5.5,4.04,5.16,.18,6,.18),o(i[0],5.5,6.4,5.16,2.6,1.15,.31),!!n){t(a,r,0,5.8,3.69,6.35,1.27),t(a,r,5.5,6.4,5.34,2.57,.85);for(let f of[-1,1]){e(16774886,f*6.36,3,3.32,.21,4.1,.21),o(16771517,f*3,4.86,2.85,4,.1,.26),e(12376797,f*.69,3,1.9,.075,3.5,.12);for(let l=0;l<4;l++){let p=f*(1.35+l*1.02);e(16774886,p,3.18,1.92,.072,3.67,.12);for(let m=0;m<3;m++){e(16774886,p+.5*f,1.66+m*.64,1.96,.96,.1,.27);for(let h=0;h<3;h++)e([13972274,15973677,37972,15196110,1595288][(h+l+2*m)%5],p+f*(.22+h*.27),1.93+m*.64,1.94,.21,.4,.14)}}}u?(o(37972,-5.25,5.83,3.65,1.23,.43,.18),o(37972,-5.25,5.83,3.65,.43,1.23,.18)):(e(1595288,-5.35,2.37,2.48,1.26,2.47,1.06),o(8504528,-5.35,2.59,3.04,.82,.63,.07),t("ATM","#104d87",-5.35,3.36,3.05,1.08,.39));for(let f=0;f<(c?2:4);f++)gi(e,1.57+f*1.02,4.51,[13972274,2569540,16774886,1595288][f]);if(c)for(let f of[-3,-1]){e(11036730,f,2,4.36,1.15,.13,.83),e(2569540,f,1.56,4.36,.11,.86,.11);for(let l of[-1,1])e(i[0],f,1.4,4.36+l*.71,.5,.58,.5)}}}var B3={starbucks:["STARBUCKS COFFEE","#17553f","#ffffff",3947061,1529151,"coffee"],kfc:["KFC","#c4161c","#ffffff",16315368,12850716,"stripes"],mcd:["McDonald's","#3a3a38","#ffc629",5788492,16762409,"drive"],pizzahut:["Pizza Hut","#c8202b","#ffffff",15721158,13115435,"hat"],burgerking:["BURGER KING","#d4261d","#ffdf9e",7030320,15237414,"drive"],hokben:["HokBen","#e9b51c","#c21f26",16315368,13903914,"japan"],solaria:["SOLARIA","#f3efe2","#d3322a",16315368,13840938,"drive"],mixue:["MIXUE","#e0202b","#ffffff",16315368,14688299,"drive"],dunkin:["DUNKIN'","#ffffff","#e2147c",16315368,16089632,"drive"],richeese:["RICHEESE FACTORY","#e0322a","#ffd23c",16041008,14692906,"drive"],aw:["A&W","#d9551e","#ffffff",8012838,15234090,"drive"],dominos:["Domino's Pizza","#1b5f9e","#ffffff",15330542,13904698,"drive"],gacoan:["MIE GACOAN","#1d1d22","#ffffff",3649732,15022477,"steel"],jco:["J.CO DONUTS","#ef7f1a","#3a1d10",4860956,15695642,"coffee"],yoshinoya:["YOSHINOYA","#ea6a12","#ffffff",16315368,15362578,"japan"],cfc:["CFC","#d5252b","#fff2b8",16315368,2643875,"stripes"],dbesto:["D'BESTO","#e2231a","#ffe04a",16109368,14820122,"drive"],wendys:["Wendy's","#d3222f","#ffffff",15721158,13836847,"drive"],texas:["TEXAS CHICKEN","#d4582a","#ffffff",16315368,13916202,"drive"],popeyes:["POPEYES","#f1702a","#ffffff",14938346,15822890,"drive"],subway:["SUBWAY","#1b7a3f","#ffd32c",16315368,1800767,"drive"],marugame:["MARUGAME UDON","#1f1d1b","#ffffff",14270874,2039067,"japan"],wingstop:["WINGSTOP","#0f4b34","#ffffff",3033663,1002292,"steel"],sushitei:["SUSHI TEI","#201c1b","#ffffff",4667437,11740973,"japan"],holland:["HOLLAND BAKERY","#e4681e","#ffffff",16315368,14968862,"windmill"],breadtalk:["BreadTalk","#f2f0ea","#db4c1f",16315368,14371871,"coffee"],roti:["ROTI'O","#f0c419","#56301a",15778841,5648410,"drive"],kenangan:["KOPI KENANGAN","#a8202b","#ffffff",16315368,11018283,"coffee"],janjijiwa:["KOPI JANJI JIWA","#1c1c1c","#ffffff",15197406,1842204,"coffee"],tuku:["TOKO KOPI TUKU","#f2efe6","#1f1f1f",16315368,5914672,"coffee"],tomoro:["TOMORO COFFEE","#f07a1a","#ffffff",16315368,15759898,"coffee"],fore:["FORE COFFEE","#17604a","#ffffff",16315368,1531978,"coffee"],nako:["KOPI NAKO","#24211f","#ffffff",13223098,4151880,"steel"],pointcoffee:["POINT COFFEE","#1d4f91","#ffffff",16315368,15971371,"coffee"],excelso:["EXCELSO","#6b1f2a","#f7e6c4",15721158,7020330,"coffee"],maxx:["MAXX COFFEE","#2a2320","#f3c84b",5916214,15976523,"coffee"],chatime:["Chatime","#6b2f8a","#ffffff",16315368,7024522,"coffee"],beanspot:["BEAN SPOT","#c4161c","#ffffff",16315368,1907999,"coffee"],bakmigm:["BAKMI GM","#c8242c","#ffe08a",16315368,13116460,"chinese"],senayan:["SATE KHAS SENAYAN","#5b2c1c","#f7dba0",15721158,8011302,"joglo"],kaleyo:["BEBEK KALEYO","#e6a51c","#5b1f14",15721158,11809823,"joglo"],abuba:["STEAK ABUBA","#a51f24","#ffffff",15721158,10821412,"joglo"],dcost:["D'COST SEAFOOD","#1a66ad","#ffe14a",16315368,1730221,"drive"],sederhana:["RESTORAN SEDERHANA","#b8202a","#ffe98a",16315368,12066858,"gonjong"],simpangraya:["RM SIMPANG RAYA","#1f7a45","#ffeaa0",15721158,2062917,"gonjong"],pagisore:["RM PAGI SORE","#8e1f24","#ffe3a0",15721158,9314084,"gonjong"],kharisma:["WARTEG KHARISMA BAHARI","#1c8a4a","#ffe43c",9425056,1870410,"warung"]},_3={warteg:["Warteg","#1c7f58","#ffffff",10276784,1867608,"warung"],padang:["Rumah Makan Padang","#b5302a","#ffe9a6",15721158,11874346,"gonjong"],lele:["Pecel Lele","#f0e9d4","#b5301f",15721158,3108782,"tent"],angkringan:["Angkringan","#6e4527","#ffe6b0",15721158,14256683,"tent"],warkop:["Warkop","#284c77","#ffffff",13621725,2641015,"warung"],kopi:["Kedai Kopi","#4d3527","#f8ead2",14998733,6834487,"coffee"]},F3={hik:["Angkringan","#f3e6cb","#7a2f1c",15721158,14714668,"hik"],wartegal:["Warung Tegal","#1c7f58","#ffe95c",12574916,1867608,"wartegal"],limasan:["Masakan Jawa","#4a3020","#f6dca0",15721158,6044194,"limasan"],pendopo:["Masakan Jawa Timur","#7d2a20","#ffe3a0",15721158,9254182,"pendopo"],saung:["Masakan Sunda","#4f6b2e","#fff0c0",15721158,6126133,"saung"],madura:["Sate Madura","#f3e6cb","#b8232a",15721158,13185068,"madura"]},I3={sushi:["Restoran Jepang","#27211f","#ffffff",13481100,8006184,"japan"],korea:["Restoran Korea","#1f3f6d","#ffffff",15130576,12071482,"chinese"],chinese:["Bakmi dan bakso","#b42a26","#ffe38c",15721158,11807270,"chinese"],sate:["Sate dan soto","#7b3420","#ffe7b0",15721158,9322279,"warung"],seafood:["Seafood","#175f8c","#ffffff",14674410,1531788,"saung"],pizza:["Restoran Italia","#2d6b43","#ffffff",15721158,11876655,"coffee"],steak:["Steak dan grill","#2b2624","#ffb765",7031352,11879466,"steel"],ayam:["Ayam dan bebek","#c4481d","#fff0c0",15721158,12863517,"joglo"],sunda:["Masakan Nusantara","#5b3d24","#f8e2b0",15721158,8213554,"joglo"],teh:["Teh dan es krim","#d0567f","#ffffff",16315368,13653631,"coffee"],bakery:["Toko roti","#a8622c","#fff4dc",15721158,11035180,"coffee"],bar:["Bar","#1d1b26","#ff9ad0",3420732,9064388,"steel"],foodcourt:["Pujasera","#d1662a","#ffffff",15721158,3113559,"saung"],cepatsaji:["Cepat saji","#c73a28","#fff2b8",16315368,13056552,"drive"],resto:["Restoran","#3b5560","#ffffff",15721158,7101e3,"house"]},L3={...B3,..._3,...F3,...I3},X2=Object.fromEntries(["warteg","padang","lele","angkringan","warkop","kopi","sederhana","kharisma","kfc","mcd","pizzahut","burgerking","hokben","richeese","aw","gacoan","solaria","mixue","bakmigm","kaleyo","starbucks","kenangan","tuku","holland","sushi","seafood"].map(e=>[e,L3[e]]));var jo=16248537,Z2=3232104,Co=3159101,Vo=13056552,h0=1538136,k0=2389669,qr=15971647,wn=9723709,yi=new Ot(.5,1),N3=new He(.5,.5,1,10).rotateZ(Math.PI/2),O3=new He(.5,.5,1,12),J2={police:["Kantor Polisi",5458238],polsek:["Polsek",5458238],pospol:["Pos Polisi",5458238],fire_station:["Pemadam Kebakaran",Vo],hospital:["Rumah Sakit",888196],puskesmas:["Puskesmas",h0],clinic:["Klinik",1472393],sd:["Sekolah SD",Vo],smp:["Sekolah SMP",k0],sma:["Sekolah SMA",7508654],lurah:["Kantor Kelurahan",9062189],camat:["Kantor Kecamatan",8606012],bank:["Bank",k0],atm:["ATM Center",k0],bus_stop:["Halte Angkot",h0],ojek:["Pangkalan Ojek",h0],tps:["TPS \xB7 Truk sampah",4093541]},Os={jne:["JNE",k0],jnt:["J&T Express",Vo],sicepat:["SiCepat",12002872]},Nd=[["Minimarket dan apotek",Ns],["Kuliner",X2],["Fasilitas umum",J2],["Ekspedisi",Os],["Aktivitas warga",{market:["Pasar pagi dan pasar malam"]}]];function wi(e,o,t,n=7){e.box(9870492,o,1+n/2,t,.09,n,.09);for(let s=0;s<5;s++)for(let a of[0,1])e.box(a?jo:Vo,o+.23+s*.43,n+.69-a*.62-.04*s,t+.14*Math.sin(s*1.5),.45,.63,.12)}function yn(e,o,t,n,s=Co,a=1,r=!1){let{box:i,shape:u}=e;for(let c of[-1,1])i(s,o+c*.115*a,1.1+.38*a,t+c*.06,.17*a,.79*a,.2*a),i(n,o+c*.24*a,1.1+1.11*a,t,.14*a,.54*a,.18*a);i(n,o,1.1+1.1*a,t,.43*a,.72*a,.3*a),u(yi,12353621,o,1.1+1.63*a,t,.41*a,.47*a,.41*a),u(yi,Co,o,1.1+1.77*a,t-.02,.44*a,.25*a,.43*a),r&&i(s,o+.21,1.1+a,t+.1,.33*a,.37*a,.31*a)}function G3(e,o,t){e.box(wn,o,1.99,t,1.85,.13,.8);for(let n of[-1,1])e.box(Co,o+n*.69,1.56,t,.14,.86,.48),e.box(wn,o,1.38,t+.82*n,1.64,.48,.35),e.shape(O3,jo,o+n*.48,2.09,t,.35,.08,.35)}function $2(e,o,t,n,s){let{box:a,shape:r,text:i}=e;a(s,o,1.99,t,2.06,.84,.92),a(11654355,o,2.76,t,1.94,.76,.88);for(let u of[-1,1])r(N3,Co,o+u*1.04,1.49,t,.75,.13,.75),a(wn,o+u*.9,2.79,t+.46,.09,1,.12);a(s,o,3.24,t,2.34,.19,1.32),a(wn,o,2.56,t+.51,1.95,.08,.1),i(n,o,2.05,t+.48,1.81),yn(e,o-.4,t-.87,jo)}function U3(e){let{box:o,shape:t,actor:n}=e;o(12102805,0,.75,0,42,.7,30);for(let s of[-1,1])for(let a=-3;a<=3;a++){let r=a*5.6,i=s*8.4,u=[Vo,k0,qr,h0][(a+3)%4];o(wn,r,1.64,i,4.7,1.18,1.4);for(let c of[-1,1])o(Co,r+2.2*c,2.94,i,.1,3.8,.1);o(u,r,4.84,i,5.52,.24,5.1);for(let c=-2;c<=2;c++)o(wn,r+c*.87,2.28,i,.78,.22,1.21),t(yi,[h0,qr,Vo][(a+c+6)%3],r+c*.87,2.52,i,.74,.52,1.13);yn(e,r,i+1.1*s,u)}if(e.detail){for(let[s,a]of["BAKSO","MI AYAM","SATE","NASI GORENG"].entries())$2(e,s*10-15,12,a,s%2?Vo:k0);n(s=>{for(let a=-8;a<=8;a++){let r=a*2.3;yn(s,r,-5+(a+8)%4*.78,jo,k0,.94,!0),s.box(wn,r,1.4,-2,.98,.66,.75)}},(s,a,r)=>{s.visible=r>=4&&r<12}),n(s=>{for(let a=-8;a<=8;a++){let r=a*2.28;s.light(a%2?16759619:15024948,r,5.86-Math.cos(a*.8)*.4,5.69,.51,.63,.53),s.light(16759619,r,4.51,-5.74,.74,.18,.34),yn(s,r,4-(a+8)%3,a%2?Vo:h0,Co,.95,!0)}for(let a of[-12,0,12])G3(s,a,2);for(let a of[-19,19])s.box(Co,a,3.7,5.69,.16,5.4,.16);s.box(Co,0,6.35,5.69,38,.09,.09)},(s,a,r)=>{s.visible=r>=17||r<1}),n(s=>$2(s,0,0,"BAKSO",h0),(s,a)=>s.position.x=16*Math.sin(a*.069))}}function bi(e,o,t,n,s){let{box:a,light:r}=e,i=n==="fire_station"||n==="tps",u=i?7:4.6,c=["police","polsek","fire_station","hospital","puskesmas"].includes(n),f=n==="tps"?15169834:n==="fire_station"?Vo:jo;a(Co,o,1.55,t,u,.45,1.86),a(f,o,2.16,t,u,.88,1.99),a(Z2,o+u/2-.86,2.94,t,1.73,.76,1.91),a(f,o+u/2-.86,3.38,t,1.84,.15,2),a(f,o-.9,3,t,u-1.85,i?1.85:1.18,1.97),a(s,o,2.24,t,u+.02,.29,2.03);for(let l of[-1,1])for(let p of[-1,1])a(Co,o+l*(u/2-.92),1.56,t+p*.9,.88,.82,.34);if(c&&r(n.startsWith("pol")?k0:Vo,o+u/2-.84,3.58,t,1,.25,1.4),n==="fire_station")for(let l of[-1,1])a(jo,o-.8,4.1,t+l*.42,5.3,.18,.12);Os[n]&&e.text(Os[n][0],o-.91,3,t+1.01,2.54,0,n==="jne"?"#11569a":"#bc293c")}function D3(e,o,t,n){let[s,a]=J2[o]??Os[o],{box:r,light:i,building:u,text:c,detail:f}=e,l=["sd","smp","sma"].includes(o),p=["hospital","puskesmas","clinic"].includes(o),m=o==="fire_station",h=!!Os[o],v=o==="hospital"?21:l?10:m?9:t<8?5:8;if(r(11578016,0,.75,0,t*2,.72,n*2),o==="tps"||o==="ojek"||o==="bus_stop"){r(a,0,4.5,-1,t*1.93,.36,n),r(jo,0,2.8,-n*.64,t*1.87,3.35,.24);for(let x of[-1,1])r(Co,x*t*.91,2.8,-.4,.16,3.5,.16);if(c(s.split(" \xB7")[0],0,4.19,n*.5-.87,t*1.54),o==="tps"){for(let x=-2;x<=2;x++)r(x%2?h0:qr,x*2,2,-1,1.8,1.83,2.2);bi(e,1,3.73,"tps",h0)}else{r(wn,0,1.53,-1,6,.93,.66);for(let x=-1;x<=1;x++)o==="ojek"&&gi(r,x*1.91,.96,h0),o==="ojek"&&yn(e,x*1.91+.61,.03,h0)}return}let d=p||m||h||o==="bank"||o==="atm";if(h){r(jo,0,3.42,-2.28,12.81,4.86,6),r(8423305,0,5.96,-2.28,13.2,.31,6.45);for(let x=-5;x<=5;x++)r(a,x*1.18,6.17,-2.28,.14,.14,6.34);r(Co,-2.6,2.87,.79,5.9,3.8,.24),r(Z2,3.33,2.94,.82,5.33,3.75,.27);for(let x of[-1,1])for(let b=0;b<3;b++){r(qr,-2.64+x*1.36,1.75+b*.82,.94,2.52,.15,.63);for(let w=0;w<3;w++)r(12884582,-3.44+x*1.36+w*.81,2.09+b*.82,.97,.69,.57,.46)}}else u(0,-n*.41,t*1.81,n*.95,v,jo,d?null:10241843,0,1);let g=n*.065+.76;if(r(a,0,v+.4,g,t*1.86,1.95,.54),c(s.toUpperCase(),0,v+.42,g+.31,Math.min(t*1.68,12),0,"#24465a"),r(a,0,4.6,g+1.17,t*1.5,.34,2.74),p)for(let[x,b]of[[3,1],[1,3]])i(Vo,0,v+3.1,g,x,b,.42);if(f){if(o==="lurah"||o==="camat"){for(let x of[-1,1])r(Co,t*.62+x*2,2.7,n*.87,.13,3.3,.15);r(jo,t*.62,3.48,n*.87,4.6,2.33,.13),r(Vo,t*.62,4.38,n*.87+.09,4.61,.45,.1),c("AYO GOTONG ROYONG",t*.62,3.5,n*.87+.12,4.42)}if((l||o==="lurah"||o==="camat")&&wi(e,-t*.67,n*.73,8),l){r(5866356,0,1.16,9,21,.1,10);for(let x of[-1,1])r(jo,0,1.24,9+x*4.65,20,.08,.14);for(let x=0;x<9;x++)yn(e,(x%3-1)*1.54,6+Math.floor(x/3)*2,jo,a,o==="sd"?.72:.9,!0);yn(e,6,7,12884848)}else if(o==="bank"||o==="atm")for(let x=-1;x<=1;x++)r(k0,x*1.76,2.31,g+.6,1.32,2.43,1.05),i(7391163,x*1.76,2.55,g+1.15,.88,.51,.12),c("ATM",x*1.76,3.24,g+1.16,1);else if((m||p||o==="polsek"||o==="police"||h)&&(bi(e,-t*.29,n*.68,o,p?Vo:a),m&&bi(e,5,n*.68,o,a),h))for(let x=0;x<5;x++)r(12355919,2+x%3,1.49+.73*Math.floor(x/3),3.75,.89,.72,.86);if(!l&&o!=="atm"&&o!=="bank")for(let x=0;x<2;x++)yn(e,t*.6-x*.91,n*.52,x?jo:k0,Co,.96,!0)}}function Od(e,o,t,n){Ns[o]?Y2({...e,text:(s,a,r,i,u,c)=>e.text(s,r,i,u,c,0,a)},o):o==="market"?U3(e):D3(e,o,t,n)}var W3=new He(.83,.83,1.77,10),Jt=16248534,xo=3422525,Xr=3363690,X0=12273195,Ka=16758576,Ei=new Ot(.5,1),K3=new He(.31,.31,.16,10).rotateZ(Math.PI/2),Yr=new Nt(.5,1,8);function $r(e,o,t,n,s=1.14){let a=[Jt,3424588,10434343,8951195,1727876];e(8619137,o,s-.26,t,n*2.8,.52,5.4);for(let r=0;r<n;r++){let i=o+(r-(n-1)/2)*2.8;if(e(Jt,i-1.34,s+.03,t,.09,.06,5),r%6===3)continue;let u=a[r%5];e(xo,i,s+.29,t,1.86,.45,3.64),e(u,i,s+.65,t,1.84,.63,4.28),e(Xr,i,s+1.14,t-.22,1.68,.57,2.78),e(u,i,s+1.46,t-.22,1.64,.15,2.47);for(let c of[-1,1])e(Jt,i+c*.61,s+.74,t+2.15,.42,.22,.08)}}function Q2(e,o,t,n,s=!1){e.box(xo,o,1.52,t,.37,.81,.28),e.box(n,o,2.17,t,.54,.68,.34),e.shape(Ei,s?1279300:11893584,o,2.72,t,.44,.45,.44),s&&e.box(xo,o,2.73,t+.17,.35,.15,.1)}function j3(e,o,t){let{box:n,shape:s}=e;for(let a=0;a<3;a++){let r=o+a*1.6;for(let i of[-.62,.62])s(K3,xo,r,1.46,t+i,1,1,1);n(a===1?X0:xo,r,1.76,t,.48,.41,1.54),n(2267479,r,2,t+.56,.5,.53,.22),n(Jt,r,2.1,t+.69,.3,.16,.05),Q2(e,r+.52,t-.34,1343562,!0)}for(let a of[0,1]){let r=o-3-a*3.5,i=a?X0:1279875;n(i,r,1.94,t,1.8,.81,.89),n(12180955,r,2.53,t,1.53,.57,.77),n(Ka,r,2.9,t,1.97,.14,1.1),n(xo,r,3.18,t,.07,1.48,.07),s(Yr,i,r,4,t,3.14,1.07,3.14);for(let u of[-1,1])s(Ei,xo,r,1.49,t+u*.48,.73,.73,.16);Q2(e,r+.9,t-.83,Jt),e.detail&&e.text(a?"SATE":"BAKSO",r,2,t+.46,1.38)}}var V3=[[[-9451,5631,4.648],[-9521,5869,1.429],[-9531,7220,3.937]],[[-13828,12424,-3.044],[-14294,12165,3.12],[-14943,12279,.829]],[[-4242,22797,5.814],[-4105,23778,3.165],[-3421,22868,6.178]],[[-1917,42719,1.157],[-1503,42196,2.972],[-2667,41641,2.147]],[[26545,12365,-1.9],[26841,10181,1.316],[27123,10447,-2.005]],[[2182,31308,5.663],[2109,30382,6.099],[3341,29927,.723]]],q3=[["cluster","Kompleks perumahan \xB7 Gerbang keamanan",34,28,Y3],["kampung","Kampung \xB7 Gang dan musala",27,22,X3],["ruko","Ruko \xB7 Warung, bengkel dan minimarket",23,11,$3]],Dd=V3.flatMap((e,o)=>e.map((t,n)=>{let[s,a,r,i,u]=q3[n],c=s==="kampung"&&o===4?"Masjid lingkungan \xB7 Kampung Bekasi":o===n?a:"";return[s+o,c,...t,r,i,19,u,"landmark"]}));function Y3(e){let{box:o,building:t,tree:n,text:s}=e;o(10794360,0,.55,0,68,.7,56),o(7698811,0,1,0,8,.25,56);for(let a of[-1,1]){o(Jt,19.5*a,1.65,26,28,1.8,.42),o(7627350,a*5,3.2,24,1.4,5.4,2);for(let r=-2;r<=2;r++){let i=r*9.7-2;t(a*15,i,8,12,5,Jt,8540227,-a*Math.PI/2),t(a*28,i,8,10,4,14856569,5461081,-a*Math.PI/2),o(14341054,6.4*a,1,i,5,.25,4),n(a*7,i+3.4,5)}}o(8160897,0,1,-2,4,.26,1),o(4674899,0,5.8,24,12,1.4,3.8),s("TAMAN ASRI",0,5.8,25.94,7),t(.1,21,2.5,3.8,3,Jt,X0);for(let a=0;a<6;a++)o(a%2?Jt:X0,-1.7-a*.51,2,23,.51,.17,.15)}function X3(e,o){let t=Number(o.at(-1))%2===0,{box:n,building:s,tree:a,shape:r}=e;n(12364170,0,.66,0,54,.85,44);for(let i of[-1,1])n(Jt,i*2,3.38,21,.74,4.62,.9),n(X0,i*2,5.77,21,1.16,.46,1.24),n(xo,i*1.89,1.13,0,.41,.08,39),e.detail&&wi(e,i*3,20,5.4);n(X0,0,5.37,21,4.4,.96,.82),e.text("SELAMAT DATANG",0,5.37,21.45,4.1);for(let i of[-1,1]){n(13945005,i*13,1.1,0,25,.12,2.8);for(let u of[i,2*i])for(let c of[-2,-1,1,2]){if(c>0&&u===2)continue;let f=c*11.6-Math.sign(c)*4.6,l=u*10-Math.sign(u)*3.55,p=3.4+.44*((c*u+5)%4);if(s(f,l,9.4,7.8,p,c%2?Jt:15252881,[9983032,9455400,13003075][(c+u+5)%3],0,1),e.detail){if(c*u%2===0){for(let m of[-1,1])n(xo,f+1.5+m*.61,p+2,l,.14,2.93,.14);r(W3,14446893,f+1.5,p+4,l,1,1,1)}else{n(xo,f,p+3.1,l,.09,4.6,.09);for(let m=-2;m<=2;m++)n(xo,f,p+5.36,l+m*.24,1.42,.06,.07);n(xo,f,p+5.36,l,.07,.07,1.34)}if(n(Jt,f-2,p,l-Math.sign(u)*4.16,1.38,.69,.44),n(xo,f-2,p,l-Math.sign(u)*4.41,.86,.41,.06),u===-1){e.beam(xo,[f-3,3.04,-1.72],[f+3,3.04,-1.72],.035);for(let m of[-1,1])n(8406824,f+m*3,2,-1.72,.08,2.3,.09);for(let m=0;m<5;m++)n([X0,Jt,Xr,Ka,4293966][m],f-2+m,2.59,-1.72,.74,.95,.09)}}e.detail&&n(4817015,f,3.5,l-Math.sign(u)*4.33,5,.17,1.25)}a(i*24,-2,7)}if(s(13,16,15,9,t?8:5,Jt,null),t){r(Yr,2385491,13,10,16,16,4,11),r(Yr,3377262,13,12,16,10,4,8),n(Ka,13,14,16,.23,2,.23);for(let i=-2;i<=2;i++)n(Jt,13+i*3,4.6,21,.35,8,.35)}else r(Ei,2330997,13,6,16,8,7,8),n(Ka,13,10,16,.23,2,.23);n(Jt,23,6,16,1.8,12,1.8),r(Yr,2330997,23,13,16,3,3,3),e.text(t?"MASJID":"MUSALA",13,t?7:4.9,21.3,6)}function $3(e){let{box:o,building:t,text:n}=e;o(12892321,0,.64,0,46,1,22);let s=["WARUNG NASI","BENGKEL","TOKO CAT","MINIMARKET","APOTEK","KOPI"];for(let a=0;a<6;a++){let r=(a-2.5)*7.42,i=4*[2,2,3,4,3,2][a],u=[X0,Xr,Ka,2448812,3506796,9720888][a];if(t(r,-3.4,7.35,13,i,a%2?Jt:15910272,null,0,1),o(u,r,5,3.53,7.35,1.5,.65),o(u,r,4.1,4.45,7.36,.2,2.7),n(s[a],r,5,3.89,6.85),a===1)for(let c=0;c<3;c++)o(xo,r+2,1.36+.44*c,4,1,.4,1);if(a===3)for(let c=0;c<3;c++)o([X0,Ka,Xr][c],r,6+c*.23,3.5,7.3,.23,.41)}j3(e,-10,8),$r(o,12,7.8,6)}var Xd={margoCity:[-18,21210,265,-78,36,10],paradiseWalk:[-15553,18482,202,68,35,6],dreamland:[-15395,18648,115,23,47,2],aeonBsd:[-21200,13644,327,-138,38,12]},el=new We({vertexColors:!0,side:it});el.onBeforeCompile=e=>{e.uniforms.uNight=ct.uNight,e.uniforms.uOutage=ct.uOutage,e.vertexShader=`attribute vec3 facade; varying vec3 vFacade, vSolid;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFacade=facade;vSolid=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`uniform float uNight; varying vec3 vFacade, vSolid;
`+Is+C0+mi+e.fragmentShader.replace("#include <color_fragment>",`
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
  `)};var tl=new dt,vo=new He(.5,.5,1,32),Gs=new Nt(.5,1,12),ol=new Ot(.5,0),$0=15327182,ia=5398890,Us=3236987,Qt=16184553,Ai=new Map;function Ds(e,o,t,n){let s=o+"|"+e;if(!Ai.has(s)){let a=document.createElement("canvas");a.width=384,a.height=72;let r=a.getContext("2d");r.scale(.5,.5),r.fillStyle=o,r.fillRect(0,0,768,144),r.fillStyle="#fff",r.font="bold 92px sans-serif",r.textAlign="center",r.fillText(e,384,104,710);let i=new l0(a);i.colorSpace=hn,i.anisotropy=4,Ai.set(s,U2(new mo({map:i})))}return new Se(new je(t,n),Ai.get(s))}function m0(e,o){let t=new ao,n=[],s=[],a=[],r=[];t.position.set(e,0,o);let i=new te,u=new Ie,c=new Ct;function f(h,v,d,g=0,x=0,b=0){n.push(h,v,d),s.push(u.r,u.g,u.b),a.push(g,x,b)}function l(h,v,d,g,x,b,w,y,A=0,T=!1,P=!1){let S=n.length/3;c.makeRotationY(A).scale(i.set(b,w,y)).setPosition(d,g,x),u.setHex(v);let E=h.attributes.position;for(let M=0;M<E.count;M++)i.fromBufferAttribute(E,M).applyMatrix4(c),T?f(i.x,i.y,i.z,i.x,i.z,4):f(i.x,i.y,i.z,0,0,P===!0?5:+P);if(h.index)for(let M of h.index.array)r.push(M+S);else for(let M=0;M<E.count;M++)r.push(S+M)}function p(h,v,d,g=!1){let x=Math.cos(d),b=Math.sin(d);return(w,y,A,T,P,S,E)=>l(tl,w,h+x*y+b*T,A,v-b*y+x*T,P,S,E,d,!1,g)}function m(){let h=new Me;for(let[d,g]of[["position",n],["color",s],["facade",a]])h.setAttribute(d,new oe(g,3));h.setIndex(r),h.computeVertexNormals();let v=new Se(h,el);return v.receiveShadow=v.castShadow=!0,t.add(v),t}return{get next(){return n.length/3},group:t,shape:l,frame:p,vertex:f,indices:r,c:u,finish:m}}function Z3(e,o,t,n){let{a:s,b:a,angle:r,length:i}=t,u=e.frame(s,a,r),c=o==="aeon",f=o==="walk",l=c||f||o==="mall",p=Math.min(i*.9,c?42:l?23:14),m=c?11412326:f?11566403:l?9720643:8413246,h=Math.min(n,c?21:l?12:7);u(Us,0,h/2,.35,p,h,.65);for(let v=-5;v<=5;v++)u(Qt,v*p/10,h/2,.81,.21,h,.26);for(let v=1;v<h/3;v++)u(ia,0,v*3,.81,p,.18,.29);u(13222580,0,.76,3,p+2,.55,6),u(Qt,0,5,3,p+2,.5,6.3),u(m,0,5,6.2,p+2,.45,.14);for(let v of[-1,1])u($0,v*p*.44,2.6,5.3,.52,4.8,.52),u(m,v*p*.52,h*.53,1.1,p*.07,h*1.06,2.3);if((c||f)&&(u(Qt,0,h+.4,1,p*1.15,1.3,2.5),typeof document<"u")){let v=Ds(c?"AEON MALL":"PARADISE WALK",c?"#a41564":"#684828",p*.88,p*.16);v.position.set(s+Math.sin(r)*1.15,h-p*.09,a+Math.cos(r)*1.15),v.rotation.y=r,e.group.add(v)}}function J3(e,o,t){let[,n,,s,a,[r,i,u],c]=e,f=m0(r,i),l=a.map(E=>{let M=[];for(let R=0;R<E.length;R+=2)M.push(new So(E[R]-r,E[R+1]-i));return M}),p=si.triangulateShape(l[0],l.slice(1)),m=Math.abs(Math.round(r+i))%3,h=n==="culture"?[9986892,7106670,10773319]:[11909303,9673115,11249310];f.c.setHex(h[m]);for(let E of l)for(let M of E)f.vertex(M.x,s,M.y);for(let[E,M,R]of p)f.indices.push(R,M,E);let v=n==="hotel",d=n==="culture",g=n==="aeon",x=n==="walk",b=t==="Margo City",w=v?1:d?3:2,y=Math.max(1,Math.round(s/(v?3.5:5))),A=vi[t],T=A?A[1]:g?15394528:x?15983300:v?[12963016,15522240,14015713][m]:$0,P;for(let E of l){si.isClockWise(E)===(E===l[0])&&E.reverse();for(let M=0;M<E.length;M++){let R=E[M],H=E[(M+1)%E.length],C=R.distanceTo(H);if(C<.01)continue;let _=Math.atan2(H.y-R.y,R.x-H.x),k=(R.x+H.x)/2,B=(R.y+H.y)/2,F=Math.max(1,Math.round(C/(v?3.6:4.5))),U=f.next;if(f.c.setHex(T),f.vertex(R.x,0,R.y,0,0,w),f.vertex(H.x,0,H.y,F,0,w),f.vertex(H.x,s,H.y,F,y,w),f.vertex(R.x,s,R.y,0,y,w),f.indices.push(U,U+2,U+1,U,U+3,U+2),A&&E===l[0]){let G=Math.min(C,48)*(1+.7*Math.cos(_-A[4]*Math.PI/180));(!P||G>P.score)&&(P={a:k,b:B,angle:_,length:C,score:G})}if(!o||C<2)continue;let ee=f.frame(k,B,_);if(ee(Qt,0,s+.32,0,C+.12,.72,.5),C<6||E!==l[0])continue;if(ee(v?ia:Qt,0,s/y,.24,C,.5,.72),v&&y>=4){for(let G=3;G<y;G+=3)ee(Qt,0,s*G/y,.15,C,.32,.64);for(let G of[-1,1])ee(ia,G*(C/2-.32),s/2,.12,.56,s,.64)}if(n==="mall"&&C>12){ee(A?.[2]??[9653556,3896698,8610379][m],0,s-.9,.22,C,1.15,.66);for(let G=1;G<F;G+=2)ee(Qt,(G/F-.5)*C,s/2,.25,.75,s,.76)}if(d&&ee(7886398,0,s-.24,.25,C+.45,.48,1.25),g||x){ee(g?11674481:11368773,0,s-1.25,.23,C,.73,.5);for(let G=0;G<F;G++)ee(G%4===0?ia:Qt,((G+.5)/F-.5)*C,s*.63,.36,.39,s*.68,.71)}let q=g?-Math.hypot(k+r+21166,B+i-13596):x?-Math.hypot(k+r+15531,B+i-18443):C;!A&&(!P||q>P.score)&&(P={a:k,b:B,angle:_,length:C,score:q})}}if(A&&P&&q2(f,A,P,s,u,o,Ds),t==="Plaza Bintaro Jaya"){let E=f.frame(-10350-r,10047-i,-.71);$r(E,0,-6.2,18)}else if(n==="mall"&&P&&P.length>58&&(o||A)){let E=f.frame(P.a,P.b,P.angle),M=Math.min(12,Math.floor((P.length-52)/5.6));for(let R of[-1,1])$r(E,R*(26+M*1.4),4.9,M)}if(o&&P&&!A){b?Q3(f,P,s):P.length>9&&(!g||s===24)&&Z3(f,n,P,s);let E=Math.min(u,26),M=P.angle,R=f.frame(0,0,M);if(E>3){R($0,0,s+1,0,E,2,E*.57),R(ia,0,s+2.1,0,E+.3,.25,E*.6);for(let H=-1;H<=1;H++)R(Qt,H*E*.3,s+2.55,0,E*.25,.87,E*.39),R(5661290,H*E*.3,s+3,0,E*.19,.1,E*.28);if(E>10)for(let H of[-1,1])for(let C=-2;C<=2;C++)R(4614015,C*E*.26,s+.32,H*E*.53,E*.24,.55,E*.24)}}o&&(x||c)&&e5(f,x,r,i);let S=f.finish();return S.name=t||n,S}function Q3(e,{a:o,b:t,angle:n},s){let a=e.frame(o,t,n),r=o+Math.sin(n)*6,i=t+Math.cos(n)*6,u=13737560;a(13023658,0,.66,11,91,.56,22),a(5853263,0,10,2,75,20,5),a(Us,0,9,5,67,17,2);for(let c=-32;c<=32;c+=4)a($0,c,9,6.2,.48,18,.47);for(let c of[-1,1]){a(u,c*31,13,7,10,25,5);for(let f=-4;f<=4;f++)a(7820089,c*31+f,13,9.6,.32,25,.4);a(8541498,c*66,10,1,48,14,2.8);for(let f=-6;f<=6;f++)a($0,c*66+f*3.6,10,2.6,1,14,.7)}e.shape(vo,Us,r,10,i,31,20,31),e.shape(vo,Qt,r,20,i,34,1,34);for(let c=0;c<8;c++){let f=17-c*1.95;e.shape(Gs,3704728,r,30.5+c*1.24,i,f*2,21-c*2.48,f*2),e.shape(vo,Qt,r,20.4+c*2.48,i,f*2+.2,.42,f*2+.2)}if(e.shape(vo,u,r,41,i,.64,7,.64),a(Qt,0,6,16,48,.6,11),a(3682099,0,s,21.6,28,5,1.8),typeof document<"u"){let c=Ds("MARGO CITY","#372e32",27,4.7);c.rotation.y=n,c.position.set(o+Math.sin(n)*22.6,s,t+Math.cos(n)*22.6),e.group.add(c)}}function e5(e,o,t,n){let s=(o?-15531:-21166)-t,a=(o?18443:13596)-n,r=e.frame(s,a,0);if(o){let c=[[5,-9],[-5,9],[-17,31],[-22,51],[-24,73],[-20,88],[-9,103],[-8,126]];for(let f=1;f<c.length;f++){let[l,p]=c[f-1],[m,h]=c[f],v=e.frame(s+(l+m)/2,a+(p+h)/2,Math.atan2(p-h,m-l));v(13549478,0,.54,0,Math.hypot(l-m,p-h)+3,.31,18),v(9799801,0,.71,-5,Math.hypot(l-m,p-h),.08,1.1),f>1&&ja(e,s+m+5,a+h,2.7)}for(let f=0;f<5;f++){let l=-8-f*1.8,p=27+f*10;e.shape(vo,14730107,s+l,2,a+p,.26,3,.26),e.shape(Gs,f%2?13787958:15249972,s+l,4,a+p,5,2,5),r(8870711,l+1,1.17,p,1.3,1,3.6)}return}let i=e.frame(s-11,a+4,-2.18);i(Qt,0,5.55,0,34,.66,12);for(let c=-3;c<=3;c++)i(6986668,c*4.6,5.99,0,4.15,.3,11);for(let c of[-1,1])i(ia,c*15,3,5,.7,5.5,.7);e.shape(vo,14536637,s-3,.5,a-35,39,.54,40);for(let c=0;c<4;c++){let f=s-4+(c%2?7:-7),l=a-35+(c<2?7:-7);e.shape(vo,5804619,f,.91,l,12,.42,12);for(let p=0;p<22;p++){let m=p*2.4,h=Math.sqrt(p)*1.06;e.shape(ol,p%3===0?16771804:15431082,f+Math.cos(m)*h,1.43,l+Math.sin(m)*h,2,.98,2)}}for(let c=0;c<6;c++)ja(e,s-41,a-50+6*c,3.1);ja(e,s-3,a-35,3);let u=e.frame(s+49,a-47,.19);u(12037026,0,26,0,52,4,31),u(Qt,0,28.1,0,53,.4,32);for(let c=0;c<5;c++)u(7770533,0,28.4,c*5-10,44,.5,3.3)}function ja(e,o,t,n){e.shape(vo,8363081,o,.78,t,n*2,.44,n*2),e.shape(vo,7754806,o,2.2,t,.45,3.2,.45);for(let[s,a,r,i]of[[.8,0,4,4751938],[-.85,.4,4.6,5869636],[0,-.6,5.5,8957264]])e.shape(ol,i,o+s,r,t+a,3.6,3.8,3.6)}function t5(e){let o=m0(-15399,18645),t=o.frame(0,0,0);t(14074266,8,.32,10,50,.56,80),t(14074266,5,.32,-31,44,.56,10),t(15128248,-3,.36,27,41,.64,33);for(let[n,s,a,r]of[[5,19,43,42],[8,-10,41,35]])o.shape(vo,Qt,n,.68,s,a,.32,r),o.shape(vo,1484730,n,.83,s,a-1.6,.21,r-1.6),o.shape(vo,4575195,n,.95,s,a-4,.08,r-4,0,!0);t(Qt,6,.74,-17,33,.32,27),o.shape(tl,3391705,6,.98,-17,31,.13,25,0,!0),t($0,30,2.65,3,7,5,42),t(10703675,30,5.3,3,8,.6,43),t($0,-4,2.2,46,34,4.3,7),t(9519918,-4,4.6,46,35,.65,8);for(let n=0;n<8;n++)t(Us,-18+n*4,2.4,49.53,3.2,2.86,.17);if(o.shape(vo,16048048,4,1.24,18,9,.55,9),o.shape(Gs,2328935,4,6.2,18,12,3,12),e){for(let n=0;n<8;n++){let s=n*Math.PI/4;o.shape(vo,$0,4+3.8*Math.cos(s),3.1,18+3.8*Math.sin(s),.41,3.6,.41)}for(let n=0;n<15;n++){let s=1.45+Math.sin(Math.PI*n/14)*1.3;t(7450435,4,s,22+n*1.26,3,.23,1.28);for(let a of[2.5,5.5])t(3309898,a,s+.54,22+n*1.26,.18,1.15,1.28)}for(let n=-2;n<=2;n++)t(Qt,6+n*5.1,1.06,-17,.15,.04,24.9);for(let n=0;n<6;n++){let s=-24+n*8;t(Us,26.4,2.6,-14+n*6.7,.24,2.7,5.7),o.shape(vo,$0,-14,2.35,s,.18,3,.18),o.shape(Gs,n%2?16545852:16437830,-14,4,s,5,1.45,5)}for(let n of[15,20])for(let s of[0,6])t(ia,n,4.35,s,.39,7,.39);t(16173653,17.5,8,3,7,.6,8),o.shape(Gs,15225138,17.5,12,3,9,4,9);for(let n of[-1,1]){let s=new xn([[17+n,8,6],[16+n*3,7,9],[14+n*4,5,12],[14+n*4,3,16],[15+n*3,1.5,21]].map(r=>new te(...r))),a=new Da(s,24,.97,10,!1);o.shape(a,n===1?16757782:15225911,0,0,0,1,1,1),a.dispose()}for(let n=0;n<7;n++)ja(o,-12+n*6,-34+n%2,2.6);for(let n=0;n<6;n++)ja(o,-20,13+n*5,2.5);for(let n=0;n<7;n++)ja(o,31,29+n*3,2)}return o.finish()}function $d(e,o,t,n,s=[]){let{id:a,venues:r=[]}=o.entry,i=c=>o.tier===1&&!c.eco&&c.height<2400?2:1;if(a==="13047-8481"){e.places??(e.places=[]),e.places.push(["Paradise Dreamland",-15399,18645,"culture",1,15]);let c=new ea(new te(-15425,0,18606),new te(-15362,16,18696));t.add(n,c,f=>t5(f===2),{scaled:!0,level:i,pick:{name:"Paradise Dreamland",kind:"culture",x:-15393.5,z:18651,w:31,d:45,h:16}})}if(!r.length)return;let u=new Set;for(let c of r){let[f,l,p,m,[h],,v=[]]=c,d=e.places[f];if(s.some(w=>w.upgrade&&w.contains(c[5][0],c[5][1]))){p>=0&&u.add(p);continue}let g=vi[d[0]]?20:0;l==="aeon"&&(d[0]="AEON Mall BSD City"),d[5]=Math.max(d[5],d[0]==="Margo City"?46:m+6+g),p>=0&&u.add(p);for(let w of v)u.add(w);let x=new ea,b=new te;for(let w=0;w<h.length;w+=2)x.expandByPoint(b.set(h[w],0,h[w+1]));x.max.y=d[0]==="Margo City"?46:m+5+g,t.add(n,x.expandByScalar(l==="walk"||d[0]==="Margo City"?24:10),w=>J3(c,w===2,d[0]),{scaled:!0,level:i,pick:{name:d[0],kind:d[3],ring:h,h:m}})}e.blocks=e.blocks.filter((c,f)=>!u.has(Math.floor(f/6))),e.count=e.blocks.length/6}function al(e,o=!1){let t=e[0].index!==null,n=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),a={},r={},i=e[0].morphTargetsRelative,u=new Me;u.morphTargetsRelative=i;let c=0;for(let f=0;f<e.length;++f){let l=e[f],p=0,m=0;if(t!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in l.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;a[h]===void 0&&(a[h]=[]),a[h].push(l.attributes[h]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(i!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in l.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(l.morphAttributes[h].length!==e[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(l.morphAttributes[h]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(o){let h;if(t)h=l.index.count;else if(l.attributes.position!==void 0)h=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;u.addGroup(c,h,f),c+=h}}if(t){let f=0,l=[];for(let p=0;p<e.length;++p){let m=e[p].index;for(let h=0;h<m.count;++h)l.push(m.getX(h)+f);f+=e[p].attributes.position.count}u.setIndex(l)}for(let f in a){let l=nl(a[f]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;u.setAttribute(f,l)}for(let f in r){let l=r[f][0].length;if(l!==0){u.morphAttributes=u.morphAttributes||{},u.morphAttributes[f]=[];for(let p=0;p<l;++p){let m=[];for(let v=0;v<r[f].length;++v)m.push(r[f][v][p]);let h=nl(m);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;u.morphAttributes[f].push(h)}}}return u}function nl(e){let o,t,n,s=-1,a=0;for(let c=0;c<e.length;++c){let f=e[c];if(o===void 0&&(o=f.array.constructor),o!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=f.count*t}let r=new o(a),i=new ht(r,t,n),u=0;for(let c=0;c<e.length;++c){let f=e[c];if(f.isInterleavedBufferAttribute){let l=u/t;for(let p=0,m=f.count;p<m;p++)for(let h=0;h<t;h++){let v=f.getComponent(p,h);i.setComponent(p+l,h,v)}}else r.set(f.array,u);u+=f.count*t}return s!==void 0&&(i.gpuType=s),i}function sl(e,o=Math.PI/3){let t=e.index?e.toNonIndexed():e,n=t.attributes.position,s=n.count,a;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)a=n.array;else{a=new Float64Array(s*3);for(let w=0;w<s;w++)a[3*w+0]=n.getX(w),a[3*w+1]=n.getY(w),a[3*w+2]=n.getZ(w)}let r=Math.cos(o),i=(1+1e-10)*100,u=s/3,c=new Float64Array(u*3);for(let w=0;w<u;w++){let y=9*w,A=a[y+0],T=a[y+1],P=a[y+2],S=a[y+3],E=a[y+4],M=a[y+5],R=a[y+6],H=a[y+7],C=a[y+8],_=R-S,k=H-E,B=C-M,F=A-S,U=T-E,ee=P-M,q=k*ee-B*U,G=B*F-_*ee,me=_*U-k*F,W=1/(Math.sqrt(q*q+G*G+me*me)||1);c[3*w+0]=q*W,c[3*w+1]=G*W,c[3*w+2]=me*W}let f=new Int32Array(s),l=new Float64Array(s*3),p=1;for(;p<s*2;)p<<=1;let m=p-1,h=new Int32Array(p),v=0;for(let w=0;w<s;w++){let y=3*w,A=Math.trunc(a[y+0]*i),T=Math.trunc(a[y+1]*i),P=Math.trunc(a[y+2]*i),S=(Math.imul(A,73856093)^Math.imul(T,19349663)^Math.imul(P,83492791))&m;for(;;){let E=h[S];if(E===0){let R=3*v;l[R+0]=A,l[R+1]=T,l[R+2]=P,h[S]=v+1,f[w]=v++;break}let M=3*(E-1);if(l[M+0]===A&&l[M+1]===T&&l[M+2]===P){f[w]=E-1;break}S=S+1&m}}let d=new Int32Array(v+1);for(let w=0;w<s;w++)d[f[w]+1]++;for(let w=0;w<v;w++)d[w+1]+=d[w];let g=new Int32Array(s),x=d.slice(0,v);for(let w=0;w<u;w++){let y=3*w;g[x[f[y+0]]++]=w,g[x[f[y+1]]++]=w,g[x[f[y+2]]++]=w}let b=new Float32Array(s*3);for(let w=0;w<u;w++){let y=3*w,A=c[y+0],T=c[y+1],P=c[y+2];for(let S=0;S<3;S++){let E=y+S,M=f[E],R=0,H=0,C=0;for(let k=d[M],B=d[M+1];k<B;k++){let F=3*g[k],U=c[F+0],ee=c[F+1],q=c[F+2];A*U+T*ee+P*q>r&&(R+=U,H+=ee,C+=q)}let _=1/(Math.sqrt(R*R+H*H+C*C)||1);b[3*E+0]=R*_,b[3*E+1]=H*_,b[3*E+2]=C*_}}return t.setAttribute("normal",new ht(b,3,!1)),t}function rl(e){let o=Math.floor((e%86400+86400)%86400/60);return String(Math.floor(o/60)).padStart(2,"0")+":"+String(o%60).padStart(2,"0")}function o5(e,o){let t=new Date(e+252e5),n=t.toISOString().slice(0,10).replaceAll("-","");return{weekday:t.getUTCDay(),holiday:o.includes(n)}}function sh({weekday:e,holiday:o},t){return e===0&&t>=330&&t<600?"cfd":o||e===0||e===6?"weekend":e===5?"friday":"work"}function rh(e,o,t,n=Date.now()){return!o&&e!=="today"?e==="cfd"?["weekend","weekend"]:["weekday","weekday"]:[0,1].map(s=>{let{weekday:a,holiday:r}=o5(n-s*86400*1e3,t);return a%6===0||r?"weekend":"weekday"})}function n5(e){let o=[];for(let t=1;t<e.length;t+=3){let n=e[0]+e[t+1];o.push([e[t],n,n+e[t+2]])}return o}function ih(e,o,t){let n=[];for(let[s,a,r,i]of o.trips){let h=function(v){let d={route:e,path:o,id:s,day:a,calls:c,dir:p,direction:m,shift:v,service:i,start:f.arrive+v,end:l.depart+v,from:f.name,to:l.name};n.push(d)},u=o.relative?n5(r):r,c=u.map(([v,d,g],x)=>{let[b,w]=o.calls[v],y=d;return x&&x<u.length-1&&d===g&&(d-=Math.min(18,(d-u[x-1][2])*.1)),{index:v,at:w,name:t[b].name,scheduledArrival:y,arrive:d,depart:g}}),f=c[0],l=c.at(-1),p=l.at>f.at?1:-1,m=e.mode==="tj"||e.mode==="bus"?e.paths.indexOf(o):+(p<0);if(o.frequencies)for(let[v,d,g]of o.frequencies)for(let x=v;x<d;x+=g)h(x-f.depart);else h(0)}return n}function ch(e){for(let o of e){if(!o.service||o.service.startsWith("CL ")||!o.to.startsWith("Surabaya"))continue;let t=3600;for(let n of e){if(n.service!==o.service||n.from!==o.to||n.to===o.from)continue;let s=((n.start-o.end)%86400+86400)%86400;s<t&&(t=s,o.next=n)}}for(let{end:o,next:t}of e)t&&(t.start-=((t.start-o)%86400+86400)%86400)}function lh(e){let o=Array.from({length:96},()=>[]);for(let t of e)for(let n of t.runs)for(let s=Math.floor(n.start/900);s<=Math.floor(n.end/900);s++)o[(s+96)%96].push({run:n,offset:Math.floor(s/96)*86400});return(t,n,s)=>{for(let{run:a,offset:r}of o[Math.floor(t/900)]){if(a.day!=="daily"&&a.day!==n[r>0?1:0])continue;let i=t+r;i>=a.start&&i<=a.end&&s(a,i)}}}function fh(e,o,t={}){let n=o-e.shift,s=e.calls;for(let a=0;a<s.length;a++){let r=s[a];if(!(n>r.depart&&a<s.length-1)){if(t.call=r,!a||n>=r.arrive)t.distance=r.at,t.speed=0,t.stopped=!0;else{let i=s[a-1],u=r.arrive-i.depart,c=(n-i.depart)/u,f=Math.min(.15,20/u),l=c<f?c*c/(2*f):c>1-f?1-f-(1-c)**2/(2*f):c-f/2,p=r.at-i.at;t.distance=i.at+p*l/(1-f),t.speed=3.6*Math.abs(p)/u/(1-f)*Math.min(1,c/f,(1-c)/f),t.stopped=!1}return t}}}function Zr(e){switch(e.route.mode){case"bus":return e.route.name;case"tj":return"TJ "+e.route.routeId;case"krl":return"KRL "+e.id.slice(4);case"mrt":return"MRT";case"whoosh":return"Whoosh "+e.id;case"kai":return(e.service||"KA")+" "+e.id;case"lrt":return e.route.id==="lrt:jakarta"?"LRT Jakarta":"LRT Jabodebek"}}var il={office:["Perkantoran","#8dd8ff"],station:["Stasiun","#ffd478"],busway:["Halte bus","#76def5"],mall:["Mal","#ffadcb"],food:["Restoran dan kafe","#ff9f6b"],fuel:["SPBU dan SPBG","#ff6b6b"],apartments:["Apartemen dan rusun","#cfb7ff"],market:["Pasar","#ffbc83"],hotel:["Hotel","#a3eeee"],park:["Taman","#a3ed98"],culture:["Wisata dan budaya","#f8e6a1"],health:["Rumah sakit","#ff8d87"],campus:["Kampus","#aabbff"],transit:["Terminal dan dermaga","#ffc166"],landmark:["Kawasan dan ikon","#d6ef57"]};async function xh(){let e=await fetch(na("data/places.bin.gz"));if(!e.ok)throw Error("Gagal memuat lokasi Jabodetabek");return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).json()}function Ws(e){let o=new Map;for(let t of e){let n=Math.floor(t.x/600)+","+Math.floor(t.z/600);o.has(n)||o.set(n,{box:new ea,items:[]});let s=o.get(n);s.items.push(t),s.box.expandByPoint(t)}return[...o.values()]}var a5={"PGN Pusat":"office","Gedung DPR/MPR":"office","Stasiun Gambir":"station","Pasar Tanah Abang":"market","Pasar Senen":"market","Lapangan Banteng":"park","Taman Suropati \xB7 Menteng":"park","Gelora Bung Karno":"culture","Taman Mini":"culture",Ragunan:"culture",Monas:"culture"},s5=new Set(["Masjid Istiqlal","Katedral Jakarta","Bundaran HI"]),r5=new Set(["Jakarta","Kota Bogor","Kota Tangerang","Serpong","Depok","Kota Bekasi","Cibinong","Cikarang","Rangkasbitung","Pulau Pramuka","Pulau Sebira"]);function i5(e,o,t){let n=[],s=new te,a=document.getElementById("releaseCamera");a.onclick=()=>o.track(null);let r=i=>i.replace(/ (Bank Syariah Indonesia|Bank Jakarta|Summarecon Mall|Headquarters|Indomaret|Mastercard|BCA|TUKU|VISA)$/,"");return(i,u,c)=>{let f=Hs.w,l=Hs.h,{mode:p,tracked:m}=o.state,h=[],v=[];if(u&&i.height<(p?6500:1700))for(let d of o.markers){if(!p&&c&&c!==(d.cars?"station":"busway"))continue;s.set(d.x,d.y,d.z).applyMatrix4(i.previous);let g=Math.round((1+s.x)*f/2),x=Math.round((1-s.y)*l/2);if(Math.abs(s.z)>1||g<12||g>f-12||x<92||x>l-(f<=980?142:96))continue;let b=Math.min(f-16,302),w=Math.max(8,Math.min(f-8-b,g-b/2));x<(p?173:134)&&(w<320||w+b>f-180)||h.push({run:d,x:g,y:x,left:w,width:b,score:d===m?-1:s.x**2+s.y**2})}h.sort((d,g)=>d.score-g.score);for(let d of h){if(v.some(C=>C.left<d.left+d.width+8&&d.left<C.left+C.width+8&&Math.abs(C.y-d.y)<72))continue;let{run:g,x,y:b,left:w,width:y}=d,A=v.length;if(v.push(d),!n[A]){let C=document.createElement("div");C.className="vehicle-label",C.innerHTML='<div><b></b><span></span></div><div><time></time><span></span><strong></strong></div><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5"/></svg><span></span></button>',C.lastChild.onclick=()=>{C.run===o.state.tracked?o.track(null):o.follow(C.run)},e.append(C),n.push(C)}let T=n.findIndex((C,_)=>_>=A&&C.run===g);T>A&&([n[A],n[T]]=[n[T],n[A]]);let P=n[A],[S,E,M]=P.children;P.hidden=!1,P.style.width=y+"px",P.style.transform="translate("+w+"px,"+(b-66)+"px)",P.style.setProperty("--pin",x-w+"px");let R=g===m;(P.run!==g||P.following!==R)&&(P.following=R,P.classList.toggle("following",R),M.lastChild.textContent=R?"Lepas":"Ikuti",M.setAttribute("aria-label",M.lastChild.textContent+" "+Zr(g)+" ke "+g.to),P.run=g,P.dataset.tripId=g.id,P.dataset.routeId=g.route.id,P.style.setProperty("--route",g.route.color),S.firstChild.textContent=Zr(g),S.lastChild.textContent=r(g.from)+" \u2192 "+r(g.to));let H=Math.round(g.speed)+" km/jam";if(E.lastChild.textContent!==H&&(E.lastChild.textContent=H),P.call!==g.call||P.stopped!==g.stopped){P.call=g.call,P.stopped=g.stopped;let C=g.stopped?g.call.depart:g.call.scheduledArrival;E.firstChild.textContent=(g.cars?"":"\u2248 ")+rl(C+g.shift),E.children[1].textContent=(g.stopped?"Di ":"\u2192 ")+r(g.call.name)}if(v.length>=(p?12:5))break}for(let d=v.length;d<n.length;d++)n[d].hidden=!0;a.hidden=!m||v.some(d=>d.run===m),!a.hidden&&a.run!==m&&(a.run=m,a.firstElementChild.textContent=Zr(m)||"KA jarak jauh");for(let[d,g]of t)g.hidden=v.some(x=>Math.abs(x.left+x.width/2-d.left)<(x.width+d.width)/2+5&&d.top>x.y-71&&d.top<x.y+24)}}function vh(e,o,t,n,s,a){for(let[g,[x]]of Object.entries(il))n.add(new Option(x,g));let r=e.filter(([g])=>g!=="Stasiun Gambir").map(([g,x,b])=>({name:g,x:x.x,y:x.y,z:x.z,d:b,kind:a5[g]||"landmark",rank:0}));r.push(...a.labels);let i=new Set(Ws(r));function u(g){let x=Ws(g.filter(([b,,,w])=>w!=="station"||b==="Stasiun Jakarta Gudang").map(([b,w,y,A,T,P])=>({name:b,x:w,y:P,z:y,kind:A,rank:T})));for(let b of x)i.add(b);return()=>{for(let b of x)i.delete(b)}}u(o);let c=g=>{for(let x of Ws(g))i.add(x)},f=document.createElement("canvas").getContext("2d");f.font="600 11px system-ui";let l=new Map,p=i5(t,a,l),m=new te,h=null;function v(g,x,b,w){let y=n.value,A=Hs.w,T=Hs.h,P=a.state.mode||a.state.route,S=w?[...w.active].filter(k=>k.kind==="laga"||k.kind==="konser"):[],E=[b,y,A,T,a.state.revision,S.map(k=>k.id)].join("/");if(!x&&E===h)return p(g,b,y);h=E;let M=[],R=g.height*Math.min(1,780/T),H=R<420?4:R<1250?3:R<2400?2:R<5500?1:0;if(b){for(let k of i)if(!(!g.tall.intersectsBox(k.box)&&!g.world.intersectsBox(k.box)))for(let B of k.items){if(!B.stop&&S.some(q=>Math.hypot(B.x-q.x,B.z-q.z)<150))continue;if(P){if(!B.stop||!B.stop.routes.some(a.active))continue}else if(!y&&B.stop&&g.height<60||(y?B.kind!==y:B.rank>H)||!y&&g.height>4e4&&!r5.has(B.name)||g.height<=4e4&&B.name==="Jakarta")continue;if(m.set(B.x,B.y*(B.stop?1:g.scale)+y2(B.x,B.z),B.z).applyMatrix4(g.previous),Math.abs(m.z)>1||Math.abs(m.x)>1||Math.abs(m.y)>1)continue;let F=(m.x+1)*A/2,U=(1-m.y)*T/2;B.width??(B.width=Math.min(202,Math.ceil(f.measureText(B.name).width)+30));let ee=B.width/2+5;F<ee||F>A-ee||U<28||U>T-15||U<(P?128:88)&&(F-ee<315||F+ee>A-195)||U>T-(A<=980?165:113)&&Math.abs(F-A/2)<ee+(A<=980?205:395)||U>T-(A<=980?295:205)&&(F-ee<180||F+ee>A-78)||(B.left=F,B.top=U,B.score=B.rank*3+m.x**2+m.y**2,M.push(B))}}M.sort((k,B)=>k.score-B.score);let C=[],_=Math.min(36,Math.max(8,Math.floor(A*T/39e3)));for(let k of M){if(C.some(F=>Math.abs(F.left-k.left)<(F.width+k.width)/2+9&&Math.abs(F.top-k.top)<31))continue;C.push(k);let B=l.get(k);if(!B){B=document.createElement("button"),B.className="tag",k.stop&&(B.dataset.stopId=k.stop.id);let F=document.createElement("span");F.textContent=k.name,B.append(F);let[U,ee]=il[k.kind];B.title=U+" \xB7 "+k.name,B.style.setProperty("--dot",k.stop?.routes[0].color||ee),B.onclick=()=>s(k),l.set(k,B),t.append(B)}if(B.style.transform="translate(-50%,-100%) translate("+Math.round(k.left)+"px,"+Math.round(k.top)+"px)",C.length>=_)break}for(let[k,B]of l)C.includes(k)||(B.remove(),l.delete(k));p(g,b,y)}function d(g,x,b,w,y=!1){let A=null,T=1/0;for(let P of i){let{min:S,max:E}=P.box;if(!(x<S.x-400||x>E.x+400||b<S.z-400||b>E.z+400))for(let M of P.items){if(!y&&M.d&&!M.stop&&M.kind==="landmark"&&!s5.has(M.name))continue;let R=Math.hypot(M.x-x,M.z-b),H=g(M.x,M.z)?M.rank-1e3+R/1e3:R<w?R:1/0;H<T&&(T=H,A=M)}}return A}return Object.assign(v,{addPlaces:u,addStops:c,at:d})}var Ae=0,et=1,fe=2,Ze=3,ue=4,Mn=5,Ge=6,Gt=7,Bi=8,g0=9,Ee=10,lt=11,zo=12,x0=13,fa=14,Xa=15,dl=16,An=17,ua=18,$a=19,hl=20,Ja=21,v0=22,bh=Object.freeze(["pelvis","spine","chest","neck","head","clavicle_L","upperArm_L","forearm_L","hand_L","clavicle_R","upperArm_R","forearm_R","hand_R","thigh_L","shin_L","foot_L","toe_L","thigh_R","shin_R","foot_R","toe_R","backpack"]),c5=new Int8Array([-1,0,1,2,3,2,5,6,7,2,9,10,11,0,13,14,15,0,17,18,19,2]),go=new Float32Array([0,.92,0,0,1.07,0,0,1.27,0,0,1.46,0,.004,1.56,0,0,1.415,-.075,0,1.405,-.195,0,1.15,-.21,0,.9,-.21,0,1.415,.075,0,1.405,.195,0,1.15,.21,0,.9,.21,0,.9,-.095,0,.48,-.095,0,.085,-.095,.115,.024,-.095,0,.9,.095,0,.48,.095,0,.085,.095,.115,.024,.095,-.145,1.22,0]),e1=0,qo=1,io=2,Mi=3,cl=4,l5=5,js=6,Ti=7,f5=8,Ri=9,t1=10,ml=11,bo=12,yh=Object.freeze(["idle","walk","jog","sprint","turn_L","turn_R","stair_up","stair_dn","sit","stumble","duck_cover","fall_prone"]);var bt=1,_i=2,pe=3,ze=4,u5=5,qs=6,ke=7,Ve=8,o1=8,p5=bo+o1,Rn=0,Va=1,ll=2,B0=3,Pn=4,fl=5,Pi=6,Za=7,ul=8,ko=9,Si=10,yo=11,Jr=12,nt=13,Tt=14,Qa=15,J0=16,es=17,pl=Object.freeze([{id:0,key:"office",label:"Office Worker",baseArch:1,scaleX:1,scaleY:1.01,scaleZ:.98,speedMul:1.02,prop:"briefcase",colors:["#f3f4f6","#dbeafe","#e2e8f0","#7c4a2d","#1e3a5f","#4b5563"]},{id:1,key:"executive",label:"Executive",baseArch:1,scaleX:1.04,scaleY:1.05,scaleZ:1.04,speedMul:1,prop:"briefcase",colors:["#182234","#262b33","#1f2937","#2c2520"]},{id:2,key:"ojol",label:"Ojol Driver",baseArch:7,scaleX:1.02,scaleY:1,scaleZ:1.02,speedMul:1.14,prop:"gofood_bag",colors:["#00aa13","#009e3d","#0b7a2c"]},{id:3,key:"pkl",label:"PKL Vendor",baseArch:7,scaleX:1.02,scaleY:.98,scaleZ:1.04,speedMul:.92,prop:"tray",colors:["#b91c1c","#d97706","#1d4ed8","#374151","#0f766e"]},{id:4,key:"satpam",label:"Satpam Security",baseArch:8,scaleX:1.06,scaleY:1.04,scaleZ:1.06,speedMul:.95,prop:"none",colors:["#f1efe6","#e6dfc8","#d7e3f4"]},{id:5,key:"courier",label:"Courier",baseArch:7,scaleX:1,scaleY:1,scaleZ:1,speedMul:1.16,prop:"parcel",colors:["#ea580c","#dc2626","#1d4ed8","#f59e0b"]},{id:6,key:"waiter",label:"Waiter / Barista",baseArch:8,scaleX:.96,scaleY:.99,scaleZ:.95,speedMul:1.06,prop:"tray",colors:["#b91c1c","#14532d","#1f2937","#f8fafc"]},{id:7,key:"student",label:"Student",baseArch:2,scaleX:.91,scaleY:.93,scaleZ:.9,speedMul:1.08,prop:"none",colors:["#f8fafc","#f1f5f9"]},{id:8,key:"cleaner",label:"Cleaning Service",baseArch:8,scaleX:.98,scaleY:.97,scaleZ:.98,speedMul:.92,prop:"broom",colors:["#0284c7","#0d9488","#2563eb"]},{id:9,key:"construction",label:"Construction Worker",baseArch:8,scaleX:1.06,scaleY:1.02,scaleZ:1.06,speedMul:.96,prop:"parcel",colors:["#facc15","#f97316","#84cc16"]},{id:10,key:"parking",label:"Parking Attendant",baseArch:8,scaleX:1.02,scaleY:.99,scaleZ:1.02,speedMul:.94,prop:"none",colors:["#f97316","#eab308","#22c55e"]},{id:11,key:"jogger",label:"Jogger",baseArch:5,scaleX:.96,scaleY:1.02,scaleZ:.95,speedMul:1.45,prop:"none",colors:["#ef4444","#2563eb","#10b981","#f59e0b","#06b6d4","#ec4899"]},{id:12,key:"cyclist",label:"Cyclist",baseArch:5,scaleX:.98,scaleY:1.02,scaleZ:.97,speedMul:1.25,prop:"none",colors:["#eab308","#ef4444","#0ea5e9","#10b981"]},{id:13,key:"resident",label:"Resident",baseArch:4,scaleX:1,scaleY:.99,scaleZ:1.01,speedMul:.96,prop:"shopping",colors:["#9f1239","#0f766e","#b45309","#4338ca","#e5e7eb","#d97706"]},{id:14,key:"child",label:"Child / Youth",baseArch:4,scaleX:.78,scaleY:.74,scaleZ:.78,speedMul:1.08,prop:"none",colors:["#f43f5e","#38bdf8","#fbbf24","#34d399","#a78bfa"]},{id:15,key:"elder",label:"Senior Resident",baseArch:4,scaleX:.95,scaleY:.91,scaleZ:.97,speedMul:.74,prop:"none",colors:["#e7e5e4","#d6cfc2","#78350f","#475569","#57534e"]},{id:16,key:"tourist",label:"Tourist / Guest",baseArch:3,scaleX:1.03,scaleY:1.05,scaleZ:1.01,speedMul:.92,prop:"suitcase",colors:["#f97316","#06b6d4","#f43f5e","#facc15","#ffffff"]},{id:17,key:"musician",label:"Street Musician",baseArch:6,scaleX:.98,scaleY:1,scaleZ:.98,speedMul:.9,prop:"guitar",colors:["#334155","#7f1d1d","#1e293b","#713f12"]}]);var ca=256,Ks=128,Tn=32,xl=24,zi=120,Z0=new Float32Array([0,1.36,1.92,2.6,.5,.5,.96,.96,0,.8,0,0]),wh=new Float32Array([3.2,1.05,.74,.58,.76,.76,.96,.92,4,.82,1.45,.8]),d5=new Uint8Array([1,1,1,1,1,1,1,1,1,1,1,0]),Eh=new Float32Array([1,2.8,3,.92,2.2,1.15,3.2,2.4,2]),En=new Float32Array([1,.5,.36,.28,.5,.5,.5,.5,1,.48,1,1]);var Qr=Math.PI*2,la=.42,qa=.395,pa=.085;function Sn(e,o,t){return e<o?o:e>t?t:e}function Vs(e,o,t){let n=Sn((e-o)/(t-o||1e-6),0,1);return n*n*(3-2*n)}function z(e,o=0){let t=Math.imul((e*10007|0)^(o|0),668265261)>>>0;return t^=t>>>15,t=Math.imul(t,2246822507)>>>0,t^=t>>>13,(t>>>0)/4294967296}function h5(e,o,t){let n=e[0],s=e[1],a=e[2],r=e[3],i=o[0],u=o[1],c=o[2],f=o[3];return t[0]=r*i+n*f+s*c-a*u,t[1]=r*u-n*c+s*f+a*i,t[2]=r*c+n*u-s*i+a*f,t[3]=r*f-n*i-s*u-a*c,t}function vl(e,o,t,n){let s=Math.cos(e*.5),a=Math.sin(e*.5),r=Math.cos(o*.5),i=Math.sin(o*.5),u=Math.cos(t*.5),c=Math.sin(t*.5),f=a*r*u+s*i*c,l=s*i*u-a*r*c,p=s*r*c-a*i*u,m=s*r*u+a*i*c,h=1/(Math.hypot(f,l,p,m)||1);return n[0]=f*h,n[1]=l*h,n[2]=p*h,n[3]=m*h,n}function ki(e,o,t,n,s){let a=e[0],r=e[1],i=e[2],u=e[3],c=2*(r*n-i*t),f=2*(i*o-a*n),l=2*(a*t-r*o);return s[0]=o+u*c+(r*l-i*f),s[1]=t+u*f+(i*c-a*l),s[2]=n+u*l+(a*f-r*c),s}function m5(e,o,t,n,s,a){let r=1/(Math.hypot(e[0],e[1],e[2],e[3])||1),i=e[0]*r,u=e[1]*r,c=e[2]*r,f=e[3]*r;s[0]=i,s[1]=u,s[2]=c,s[3]=f,a[0]=.5*(o*f+t*c-n*u),a[1]=.5*(-o*c+t*f+n*i),a[2]=.5*(o*u-t*i+n*f),a[3]=.5*(-o*i-t*u-n*c)}function Ya(e,o,t,n,s){let a=t-e,r=n-o,i=la+qa-.002,u=Sn(Math.hypot(a,r),.14,i),c=Math.atan2(a,-r),f=Sn((la*la+u*u-qa*qa)/(2*la*u),-1,1),l=Sn((la*la+qa*qa-u*u)/(2*la*qa),-1,1),p=Math.acos(f),m=Math.acos(l);return s[0]=c+p,s[1]=-(Math.PI-m),s}function Fi(e=!1){let o=[],t=[],n=[],s=[],a=[],r=[],i=[],u=[.64,.46,.34],c=[1,1,1],f=[.15,.15,.18],l=[.09,.07,.06],p=[.16,.2,.27];function m(x,b,w,y,A,T,P,S,E,M,R,H){let C=o.length/3,_=Math.hypot(y,A,T)||1;o.push(x,b,w),t.push(y/_,A/_,T/_),n.push(P[0],P[1],P[2]);let k=M+R||1;return s.push(S,E),a.push(M/k,R/k),r.push(H),C}function h(x,b,w=!0,y=!0){e&&(x=x.filter(Boolean),b=x[0].pCode===9?8:b>=10?6:4);let A=[];for(let P=0;P<x.length;P++){let S=x[P],E=o.length/3;A.push(E);for(let M=0;M<b;M++){let R=M/b*Qr,H=Math.cos(R),C=Math.sin(R),_=S.cx+S.rx*H,k=S.cz+S.rz*C,B=S.y+(S.hairline||0)*Math.max(0,H+.15),F=H/Math.max(.02,S.rx),U=C/Math.max(.02,S.rz),ee=S.b0,q=S.b1,G=S.w0,me=S.w1;S.toe&&_>.09?(q=S.toe,me=Math.min(1,(_-.09)/.07),G=1-me):S.shoulderClav&&(q=C>=0?g0:Mn,me=Math.abs(C)*.36,G=1-me);let W=(S.ny||0)*Math.hypot(F,U);m(_,B,k,F,W,U,S.rgb,ee,q,G,me,S.pCode)}}for(let P=0;P<x.length-1;P++){let S=A[P],E=A[P+1],M=x[P+1].y>=x[P].y;for(let R=0;R<b;R++){let H=(R+1)%b,C=S+R,_=S+H,k=E+H,B=E+R;M?i.push(C,B,_,_,B,k):i.push(C,_,B,_,k,B)}}let T=x[x.length-1].y>=x[0].y;if(w){let P=x[0],S=T?-1:1,E=m(P.cx,P.y,P.cz,0,S,0,P.rgb,P.b0,P.b1,P.w0,P.w1,P.pCode),M=A[0];for(let R=0;R<b;R++){let H=(R+1)%b;T?i.push(E,M+R,M+H):i.push(E,M+H,M+R)}}if(y){let P=x.length-1,S=x[P],E=T?1:-1,M=m(S.cx,S.y,S.cz,0,E,0,S.rgb,S.b0,S.b1,S.w0,S.w1,S.pCode),R=A[P];for(let H=0;H<b;H++){let C=(H+1)%b;T?i.push(M,R+C,R+H):i.push(M,R+H,R+C)}}}function v(x,b,w,y,A,T=0,P=0,S=0,E=y,M=0){let R=A===0?u:A===3?l:c;return{y:x,rx:b,rz:w,b0:y,pCode:A,cx:T,cz:P,ny:S,b1:E,w1:M,w0:1-M,rgb:R}}h([v(.805,.09,.137,Ae,2,-.012,0,-.65),v(.888,.12,.166,Ae,2,-.009),v(.97,.103,.144,Ae,2,0,0,.3,et,.26)],12),h([v(.904,.132,.181,Ae,1,0,0,-.15,et,.16),!e&&v(1.06,.111,.148,et,1),v(1.26,.125,.177,fe,1,.005,0,-.08,et,.12),{...v(1.385,.108,.203,fe,1,0,0,.24),shoulderClav:!0},{...v(1.44,.085,.166,fe,1,0,0,.94),shoulderClav:!0},v(1.475,.068,.078,fe,1,0,0,1.6,Ze,.45)],12),h([v(1.44,.064,.067,Ze,0,0,0,.35,fe,.45),v(1.56,.057,.057,Ze,0,.004,0,0,ue,.42)],8);let d=(x,b,w,y,A)=>v(x,b,w,ue,0,y,0,A);h([d(1.522,.047,.043,.033,-1.4),d(1.558,.083,.076,.016,-.55),d(1.616,.103,.091,.006,-.12),d(1.68,.101,.092,.004,.12),d(1.722,.074,.071,.002,.86)],16),e||h([d(1.592,.009,.01,.102,-.8),d(1.603,.014,.014,.109,-.1),d(1.632,.006,.006,.104,.5)],6),h([{...v(1.564,.095,.091,ue,3,-.009,0,-.45),hairline:.104},{...v(1.635,.113,.102,ue,3,-.004),hairline:.056},v(1.711,.101,.093,ue,3,-.003,0,.6),v(1.753,.061,.061,ue,3,-.009,0,1.5),v(1.764,.022,.024,ue,3,-.014,0,3)],16,!1);for(let[x,b,w,y,A,T,P,S]of[[-1,Ge,Gt,Bi,x0,fa,Xa,dl],[1,Ee,lt,zo,An,ua,$a,hl]]){e||h([v(1.582,.013,.01,ue,0,.003,x*.089,-.7),v(1.608,.02,.015,ue,0,.003,x*.09),v(1.628,.013,.01,ue,0,.002,x*.089,.7)],6);let E=x*.213;h([v(.895,.035,.031,w,1.25,0,E,0,y,.4),!e&&v(1.068,.049,.044,w,1.25,0,E),!e&&v(1.112,.046,.044,w,1.25,0,E,0,b,.1),v(1.15,.046,.046,w,1.25,0,E,0,b,.5),!e&&v(1.194,.051,.048,b,1.25,0,x*.208,0,w,.1),!e&&v(1.243,.056,.052,b,1.25,0,x*.206),v(1.367,.069,.065,b,1.25,0,x*.194,.05),v(1.42,.057,.057,b,1.25,0,x*.183,.68,fe,.26),v(1.445,.032,.035,b,1.25,0,x*.164,1.6,fe,.55)],8),h([v(.763,.023,.016,y,0,.005,E,-1),v(.835,.043,.029,y,0,.003,E),v(.917,.031,.027,y,0,0,E,0,w,.6)],8),e||h([v(.812,.01,.011,y,0,.043,E*.95,-.8),v(.853,.017,.016,y,0,.034,E*.95,.3),v(.88,.01,.01,y,0,.018,E*.97,.7)],6);let M=x*.095;h([v(.073,.05,.046,T,2,0,M,0,P,.24),!e&&v(.305,.065,.056,T,2,-.01,M),!e&&v(.428,.059,.055,T,2,-.002,M,0,A,.09),v(.48,.061,.058,T,2,0,M,0,A,.5),!e&&v(.535,.065,.061,A,2,.001,M,0,T,.1),!e&&v(.625,.074,.069,A,2,.002,M),v(.802,.095,.08,A,2,-.006,x*.087,0,Ae,.08),v(.918,.081,.069,A,2,-.005,x*.072,.45,Ae,.84)],8);let R=(H,C,_,k,B)=>({...v(H,C,_,P,0,k,M,B),rgb:f,toe:S});h([R(0,.134,.057,.065,-.2),R(.039,.136,.06,.065,.1),!e&&R(.067,.119,.057,.054,.75),R(.112,.066,.052,.001,.45)],12)}h([{y:1.035,cx:-.16,cz:0,rx:.072,rz:.118,rgb:p,b0:Ja,b1:fe,w0:.9,w1:.1,pCode:4,ny:-.35},{y:1.205,cx:-.175,cz:0,rx:.084,rz:.13,rgb:p,b0:Ja,b1:fe,w0:.92,w1:.08,pCode:4},{y:1.385,cx:-.15,cz:0,rx:.068,rz:.112,rgb:p,b0:Ja,b1:fe,w0:.88,w1:.12,pCode:4,ny:.35}],6,!0,!0),h([{y:1.355,cx:-.105,cz:0,rx:.044,rz:.078,rgb:l,b0:fe,b1:Ze,w0:.55,w1:.45,pCode:5,ny:-.45},{y:1.48,cx:-.095,cz:0,rx:.064,rz:.098,rgb:l,b0:Ze,b1:ue,w0:.5,w1:.5,pCode:5},{y:1.61,cx:-.072,cz:0,rx:.074,rz:.102,rgb:l,b0:ue,b1:Ze,w0:.92,w1:.08,pCode:5,ny:.25}],6,!0,!0),h([{y:1.285,cx:.008,cz:0,rx:.144,rz:.212,rgb:c,b0:fe,b1:Ze,w0:.86,w1:.14,pCode:6,ny:-.3,shoulderClav:!0},{y:1.415,cx:.004,cz:0,rx:.131,rz:.193,rgb:c,b0:Ze,b1:fe,w0:.52,w1:.48,pCode:6},{y:1.528,cx:-.008,cz:0,rx:.094,rz:.104,rgb:c,b0:ue,b1:Ze,w0:.72,w1:.28,pCode:6},{y:1.615,cx:-.016,cz:0,rx:.098,rz:.102,rgb:c,b0:ue,b1:Ze,w0:.96,w1:.04,pCode:6,ny:.25}],12,!0,!0),h([{y:1.678,cx:.08,cz:0,rx:.072,rz:.084,rgb:c,b0:ue,b1:ue,w0:1,w1:0,pCode:7,ny:-.75},{y:1.696,cx:.076,cz:0,rx:.074,rz:.086,rgb:c,b0:ue,b1:ue,w0:1,w1:0,pCode:7,ny:.8}],6,!0,!0),h([{y:1.385,cx:-.082,cz:0,rx:.088,rz:.148,rgb:c,b0:fe,b1:Ze,w0:.82,w1:.18,pCode:8,ny:-.35},{y:1.465,cx:-.068,cz:0,rx:.096,rz:.146,rgb:c,b0:fe,b1:Ze,w0:.6,w1:.4,pCode:8,ny:.15},{y:1.525,cx:-.048,cz:0,rx:.082,rz:.112,rgb:c,b0:Ze,b1:fe,w0:.65,w1:.35,pCode:8,ny:.65}],8,!0,!0),h([v(.22,.153,.213,Ae,9),!e&&v(.415,.144,.21,Ae,9),v(.48,.141,.208,Ae,9),!e&&v(.555,.141,.205,Ae,9),v(.775,.146,.203,Ae,9),v(.875,.143,.194,Ae,9,-.006),v(.963,.109,.146,Ae,9)],12,!1,!1);let g=new Me;return g.setAttribute("position",new ht(new Float32Array(o),3)),g.setAttribute("normal",new ht(new Float32Array(t),3)),g.setAttribute("color",new ht(new Float32Array(n),3)),g.setAttribute("aSkinIdx",new ht(new Float32Array(s),2)),g.setAttribute("aSkinWgt",new ht(new Float32Array(a),2)),g.setAttribute("aPaint",new ht(new Float32Array(r),1)),g.setIndex(new ht(new Uint16Array(i),1)),g.computeBoundingSphere(),g}function n1(){return Fi(!0)}function gl(e,o=null){let t=new je(1,1);t.rotateX(-Math.PI*.5);let n=64,s=new Uint8Array(n*n*4);for(let u=0;u<n;u++)for(let c=0;c<n;c++){let f=(c+.5)/n*2-1,l=(u+.5)/n*2-1,p=f*f+l*l,m=p>=1?0:Math.pow(1-p,1.85),h=(u*n+c)*4;s[h]=10,s[h+1]=14,s[h+2]=22,s[h+3]=Math.round(m*175)}let a=new so(s,n,n,dn);a.minFilter=Ro,a.magFilter=Ro,a.generateMipmaps=!1,a.flipY=!1,a.colorSpace=Cs,a.needsUpdate=!0;let r=new mo({map:a,transparent:!0,opacity:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,clippingPlanes:o}),i=new Mt(t,r,e);return i.name="pedContactShadows",i.instanceMatrix.setUsage(Po),i.castShadow=!1,i.receiveShadow=!1,i.frustumCulled=!1,i.renderOrder=2,i.layers.set(1),i.count=0,{mesh:i,mat:r,geo:t,tex:a,dispose(){t.dispose(),r.dispose(),a.dispose()}}}function x5(e){let o=e>>>0^2654435769;return o=Math.imul(o^o>>>16,2246822507)>>>0,o=Math.imul(o^o>>>13,3266489909)>>>0,(o^o>>>16)>>>0&16777215}function bl(e=.45,o=.5,t=0){let n=Sn(Math.round(e*15),0,15),s=Sn(Math.round(o*15),0,15);return(n<<4|s)+Sn(t,0,1)*.99}function v5({styleId:e=0,patternId:o=0,headgearId:t=0,bottomStyle:n=0,sleeveHem:s=0,accMask:a=0,ageBand:r=2,mesoAutoPhase:i=!1}={}){return e&31|(o&7)<<5|(t&7)<<8|(n&7)<<11|(s&7)<<14|(a&7)<<17|(r&3)<<20|(i?1:0)<<22}function Hi(e,o,t,n){e=(e%1+1)%1;let s=t<.5?t*(1+o):t+o-t*o,a=2*t-s,r=i=>{let u=i<0?i+1:i>1?i-1:i;return u<1/6?a+(s-a)*6*u:u<1/2?s:u<2/3?a+(s-a)*(2/3-u)*6:a};return n[0]=r(e+1/3),n[1]=r(e),n[2]=r(e-1/3),n}function Ys(e,o=0,t=0,n=.4,s=!1,a=!1){let r=x5(e),i=(r&255)/255,u=(r>>>8&255)/255,c=(r>>>16&255)/255,f=z(e,31337),l=z(e,54121),p=t===ll||t===Pn||t===Pi||t===Za||t===ko||t===Si||t===ul,m=2;t===Tt?m=0:t===Qa?m=3:t===Za||i<.2?m=1:i>.88&&!p&&(m=3);let h=m===0?.06+u*.14:m===1?.22+u*.16:m===3?.76+u*.24:.36+u*.4,v=Sn(.18+(c+f)*.42+(m===3?.08:0),.05,.96),d=m===0?.7+f*.15:m===1?.89+f*.12:m===3?.88+f*.1:.91+f*.19,g=(.87+v*.28)*(m===0?.88:1),x=m===0?.82+l*.16:m===3?.7+l*.18:m===1?1.02+l*.18:.92+l*.22,b=0;t===Va?b=l<.72?4:5:t===Rn?b=s?l<.56?1:5:l<.34?5:l<.52?4:l<.66?2:l<.78?1:l<.88?7:0:t===Pi||t===B0||t===ko||t===Si?b=6:t===yo||t===Jr?b=0:p||(b=s&&l<.34||l<.16?1:l<.36?7:l<.54?2:l<.68?3:l<.8?4:0);let w=u<.48?0:1;t===ll||t===Jr?w=5:t===ko?w=6:t===Pn||t===Pi||t===fl||t===Si?w=4:t===yo?w=c<.35?4:c<.5?1:0:m===3&&c<.56?w=f<.55?7:3:c<.32?w=2:s&&c<.48||c<.38?w=3:c>.82&&(w=4);let y=f<.32?0:f<.64?1:2;t===Za?y=7:t===yo||t===Jr?y=6:t===J0||m===0&&l<.55?y=3:!p&&w===2?y=l<.52?5:l<.78?4:0:!p&&w===1&&f>.62&&t!==Va&&(y=l<.55?4:5);let A=0;w===2||t===Va||t===Pn||b===7||b===2?A=0:t===yo||t===Jr||t===J0?A=2:A=l<.36?0:l<.64?1:2;let T=t===Za||t===Rn||t===fl||t!==yo&&f>.64?1:0,P=z(e,301)<(m===3?.32:.13)?2:0,S=t===Rn||t===Va||t===ul?4:0,E=T|P|S,M=[.7,.7,.7];if(p){let R=pl[t]||pl[0];new Ie(R.colors[r%R.colors.length]).toArray(M)}else if(s&&b===1){let R=i<.35?.06+u*.06:i<.6?.58+u*.08:i<.8?.96+u*.06:.38+u*.1;Hi(R,.36+c*.34,.26+f*.28,M)}else if(t===Rn||t===Va){let R=i<.45?.56+u*.08:i<.75?.08+u*.12:u,H=c<.45?.04+f*.14:.18+f*.28,C=t===Va?.14+l*.2:.46+l*.44;Hi(R,H,C,M)}else{let R=.22+c*(.52-n*.14),H=.26+f*.56;Hi(i,R,H,M)}return{seed24:r,ageBand:m,ageNorm:h,buildNorm:v,scaleX:g,scaleY:d,scaleZ:g*(.95+l*.1),speedMul:x,rgb:M,traitWord:v5({styleId:t,patternId:b,headgearId:w,bottomStyle:y,sleeveHem:A,accMask:E,ageBand:m,mesoAutoPhase:a})}}var g5=(()=>{let e=new Float32Array(o1*v0),o=(t,n,s)=>{e[t*v0+n]=s};o(0,et,.15),o(0,fe,.28),o(0,Ze,.85),o(0,ue,.95),o(0,Mn,.25),o(0,Ge,.38),o(0,Gt,.55),o(0,Bi,.6),o(0,g0,.88),o(0,Ee,1),o(0,lt,1),o(0,zo,1),o(1,et,.1),o(1,fe,.2),o(1,Ze,.22),o(1,ue,.22),o(1,g0,.9),o(1,Ee,1),o(1,lt,1),o(1,zo,1),o(2,et,.18),o(2,fe,.32),o(2,Ze,.65),o(2,ue,.72),o(2,g0,.95),o(2,Ee,1),o(2,lt,1),o(2,zo,1),o(3,et,.25),o(3,fe,.42),o(3,Ze,.8),o(3,ue,.88);for(let t=Mn;t<=zo;t++)o(3,t,.95);o(4,et,.22),o(4,fe,.36),o(4,Ze,.55),o(4,ue,.65),o(4,g0,.92),o(4,Ee,1),o(4,lt,1),o(4,zo,1),o(5,et,.28),o(5,fe,.45),o(5,Ze,.78),o(5,ue,.85);for(let t=Mn;t<=zo;t++)o(5,t,.96);o(6,et,.16),o(6,fe,.3),o(6,Ze,.35),o(6,ue,.35);for(let t=Mn;t<=zo;t++)o(6,t,.98);o(7,et,.24),o(7,fe,.42),o(7,Ze,.7),o(7,ue,.75);for(let t=Mn;t<=zo;t++)o(7,t,.96);return e})();function b5(e,o,t,n,s,a){let r=.5*o*t;if(e<=t){let i=e/t,u=r-o*e,c=Math.max(0,1-i*4.5)*.2,f=Math.max(0,(i-.72)/.28),l=pa+s*(1-i)+f*f*.035,p=c-f*.34,m=f*.34;a[0]=u,a[1]=l,a[2]=p,a[3]=m}else{let i=(e-t)/(1-t),u=i*i*i*(10+i*(-15+6*i)),c=Math.sin(i*Math.PI),f=Math.max(0,.5-t)*1.35*c*c,l=-r+2*r*u-f,p=1-Vs(i,0,.42),m=pa+.035*p+n*(c*c*.65+c*.35)+s*u,h=-.34*(1-i)-f+.2*Vs(i,.55,.98),v=.34*p;a[0]=l,a[1]=m,a[2]=h,a[3]=v}return a}function y5(e,o,t,n,s,a){t.fill(0),n[0]=0,n[1]=0,n[2]=0;let r=(o%1+1)%1,i=r*Qr,u=(c,f,l,p,m,h)=>{let v=t[Ae*3+0],d=t[Ae*3+1],g=t[Ae*3+2],x=[0,0,0,1],b=[0,0,0];vl(v,d,g,x);let w=go[Ae*3+1];for(let y=0;y<2;y++){let A=(r+y*.5)%1;b5(A,c,f,l,p,a);let T=y===0?x0:An,P=y===0?fa:ua,S=y===0?Xa:$a,E=y===0?dl:hl,M=y===0?-1:1,R=go[T*3+0]-go[Ae*3+0],H=go[T*3+1]-w,C=go[T*3+2]-go[Ae*3+2];ki(x,R,H,C,b);let _=n[0]+b[0]+m,k=w+n[1]+b[1];Ya(_,k,a[0],a[1],s),t[T*3+0]=-v+h*M,t[T*3+1]=-d,t[T*3+2]=s[0]-g,t[P*3+2]=s[1],t[S*3+2]=a[2]-(s[0]+s[1]),t[E*3+2]=a[3]}};if(e===e1){let c=Math.sin(i),f=Math.sin(i*2);n[1]=-.014+f*.004,n[2]=c*.018,t[Ae*3+0]=c*.025,t[et*3+0]=-c*.022,t[et*3+2]=-.02+f*.012,t[fe*3+2]=-.015+f*.014,t[Ze*3+1]=Math.sin(i)*.08,t[ue*3+1]=Math.sin(i+.4)*.14,t[ue*3+2]=-.02+Math.sin(i*2)*.02,t[Ge*3+0]=.08,t[Ge*3+2]=.04+Math.sin(i)*.03,t[Gt*3+2]=.18+f*.03,t[Ee*3+0]=-.08,t[Ee*3+2]=.04-Math.sin(i)*.03,t[lt*3+2]=.2-f*.03;let l=go[x0*3+1]+n[1];Ya(0,l,.015,pa,s),t[x0*3+2]=s[0],t[fa*3+2]=s[1],t[Xa*3+2]=-(s[0]+s[1]),Ya(0,l,-.015,pa,s),t[An*3+2]=s[0],t[ua*3+2]=s[1],t[$a*3+2]=-(s[0]+s[1])}else if(e===qo){let c=Math.sin(i*2);n[1]=-.076+.055*(.5-.5*Math.cos(i*2)),n[2]=Math.sin(i)*.022;let f=Math.cos(i)*.085;t[Ae*3+0]=Math.sin(i)*.04,t[Ae*3+1]=f,t[Ae*3+2]=-.04,t[et*3+1]=-f*.85,t[fe*3+1]=-f*.85,t[fe*3+2]=-.035,t[Ze*3+1]=f*.65,t[ue*3+2]=.045;let l=Math.cos(i);t[Mn*3+1]=-l*.06,t[Ge*3+0]=.06,t[Ge*3+2]=-.33*l-.06,t[Gt*3+2]=.2+Math.max(0,-l)*.21,t[g0*3+1]=l*.06,t[Ee*3+0]=-.06,t[Ee*3+2]=.33*l-.06,t[lt*3+2]=.2+Math.max(0,l)*.21,t[Ja*3+2]=c*.035,u(Z0[qo],En[qo],.095,0,0,.01)}else if(e===io){let c=Math.sin(Qr*(r*2-En[io]));n[1]=-.075+.056*(.5+.5*c),n[2]=Math.sin(i)*.018;let f=Math.cos(i)*.11;t[Ae*3+1]=f,t[Ae*3+2]=-.1,t[et*3+1]=-f*.9,t[fe*3+1]=-f*.9,t[fe*3+2]=-.08,t[ue*3+2]=.14;let l=Math.cos(i+.36);t[Ge*3+0]=.1,t[Ge*3+2]=-.63*l-.32,t[Gt*3+2]=1.28+Math.max(0,-l)*.25,t[Ee*3+0]=-.1,t[Ee*3+2]=.63*l-.32,t[lt*3+2]=1.28+Math.max(0,l)*.25,t[Ja*3+2]=c*.06,u(Z0[io],En[io],.2,0,0,.015)}else if(e===Mi){let c=-Math.cos((r*2-.14)*Qr);n[1]=-.088+.055*(.5+.5*c);let f=Math.cos(i)*.15;t[Ae*3+1]=f,t[Ae*3+2]=-.18,t[et*3+1]=-f,t[fe*3+1]=-f,t[fe*3+2]=-.14,t[ue*3+2]=.24;let l=Math.cos(i);t[Ge*3+0]=.14,t[Ge*3+2]=-1.05*l,t[Gt*3+2]=1.48,t[Ee*3+0]=-.14,t[Ee*3+2]=1.05*l,t[lt*3+2]=1.48,t[Ja*3+2]=c*.09,u(Z0[Mi],En[Mi],.29,0,0,.02)}else if(e===cl||e===l5){let c=e===cl?1:-1;n[1]=-.042+.018*Math.abs(Math.sin(i)),t[Ae*3+0]=-c*.07,t[Ae*3+1]=c*.08*Math.sin(i),t[et*3+1]=c*.14,t[fe*3+1]=c*.18,t[Ze*3+1]=c*.16,t[ue*3+1]=c*.22;let f=Math.cos(i);t[Ge*3+0]=.12,t[Ge*3+2]=-.22*f,t[Gt*3+2]=.34,t[Ee*3+0]=-.12,t[Ee*3+2]=.22*f,t[lt*3+2]=.34,u(Z0[e],En[e],.075,0,0,.03)}else if(e===js){n[1]=-.085+.032*(.5-.5*Math.cos(i*2)),t[Ae*3+1]=Math.cos(i)*.09,t[Ae*3+2]=-.14,t[et*3+2]=-.1,t[fe*3+2]=-.08,t[fe*3+1]=-Math.cos(i)*.1,t[ue*3+2]=.22;let c=Math.cos(i);t[Ge*3+0]=.08,t[Ge*3+2]=-.48*c+.12,t[Gt*3+2]=.65+Math.max(0,-c)*.35,t[Ee*3+0]=-.08,t[Ee*3+2]=.48*c+.12,t[lt*3+2]=.65+Math.max(0,c)*.35,u(Z0[js],En[js],.24,.03,0,.015)}else if(e===Ti){n[1]=-.095+.025*(.5-.5*Math.cos(i*2)),t[Ae*3+1]=Math.cos(i)*.07,t[Ae*3+2]=.05,t[et*3+2]=.04,t[fe*3+2]=-.02,t[ue*3+2]=-.18;let c=Math.cos(i);t[Ge*3+0]=.14,t[Ge*3+2]=-.26*c,t[Gt*3+2]=.42,t[Ee*3+0]=-.14,t[Ee*3+2]=.26*c,t[lt*3+2]=.42,u(Z0[Ti],En[Ti],.13,0,-.02,.015)}else if(e===f5){let c=Math.sin(i);n[0]=-.06,n[1]=-.365+c*.004,t[Ae*3+2]=.06,t[et*3+2]=-.08+c*.012,t[fe*3+2]=-.04,t[ue*3+1]=Math.sin(i)*.18;let f=n[0],l=go[x0*3+1]+n[1];Ya(f,l,.34,pa,s);for(let[p,m,h]of[[x0,fa,Xa],[An,ua,$a]])t[p*3+2]=s[0]-t[Ae*3+2],t[m*3+2]=s[1],t[h*3+2]=-(s[0]+s[1]);t[Ge*3+0]=.06,t[Ge*3+2]=.34,t[Gt*3+2]=.96+c*.03,t[Ee*3+0]=-.06,t[Ee*3+2]=.34,t[lt*3+2]=.96-c*.03}else if(e===Ri){let c=Math.sin(i),f=Math.cos(i*2);n[1]=-.11+.035*Math.abs(c),n[2]=c*.095,t[Ae*3+0]=c*.18,t[Ae*3+2]=.16+f*.12,t[et*3+0]=c*.14,t[et*3+2]=-.22+c*.12,t[fe*3+1]=c*.24,t[ue*3+2]=-.18,t[Ge*3+0]=.75+c*.25,t[Ge*3+2]=.55+f*.35,t[Gt*3+2]=.55,t[Ee*3+0]=-.75+c*.25,t[Ee*3+2]=.45-f*.35,t[lt*3+2]=.6,u(Z0[Ri],En[Ri],.14,0,-.04,.09)}else if(e===t1){let c=Math.sin(i*3)*.022;n[0]=-.05,n[1]=-.45+c*.35,t[Ae*3+2]=-.22,t[et*3+2]=-.34,t[fe*3+2]=-.3,t[Ze*3+2]=-.24,t[ue*3+2]=-.22+c,t[Mn*3+0]=-.25,t[Ge*3+0]=.52,t[Ge*3+2]=2.15+c,t[Gt*3+0]=-.45,t[Gt*3+2]=1.65,t[g0*3+0]=.25,t[Ee*3+0]=-.52,t[Ee*3+2]=2.15-c,t[lt*3+0]=.45,t[lt*3+2]=1.65;let f=go[x0*3+1]+n[1];Ya(-.08,f,.14,pa,s),t[x0*3+2]=s[0]-t[Ae*3+2],t[fa*3+2]=s[1],t[Xa*3+2]=-(s[0]+s[1]),Ya(-.08,f,-.06,pa,s),t[An*3+2]=s[0]-t[Ae*3+2],t[ua*3+2]=s[1],t[$a*3+2]=-(s[0]+s[1])}else if(e===ml){let c=Vs(o,0,.88),f=Math.sin(Vs(o,.72,1)*Math.PI)*.025;n[0]=.24*c,n[1]=-.785*c+f,t[Ae*3+2]=-1.53*c,t[Ae*3+0]=.14*c,t[et*3+2]=.04*c,t[fe*3+2]=.03*c,t[ue*3+1]=.55*c,t[ue*3+2]=.14*c,t[Ge*3+0]=.48*c,t[Ge*3+2]=1.85*c,t[Gt*3+2]=.52*c,t[Ee*3+0]=-.62*c,t[Ee*3+2]=1.25*c,t[lt*3+2]=.78*c,t[x0*3+0]=.08*c,t[x0*3+2]=.08*c,t[fa*3+2]=-.22*c,t[Xa*3+2]=-.45*c,t[An*3+0]=-.12*c,t[An*3+2]=-.05*c,t[ua*3+2]=-.14*c,t[$a*3+2]=-.42*c}else if(e===bo+bt-1){let c=Math.sin(i*2)*.04;t[et*3+2]=-.04,t[fe*3+2]=-.04,t[Ze*3+2]=-.2,t[ue*3+2]=-.26+c*.4,t[g0*3+1]=.12,t[Ee*3+0]=.22,t[Ee*3+2]=.52,t[lt*3+0]=.18,t[lt*3+2]=1.45+c,t[zo*3+2]=.18,t[Ge*3+0]=-.14,t[Ge*3+2]=.32,t[Gt*3+2]=1.08}else if(e===bo+_i-1){let c=Math.sin(i)*.025;t[fe*3+2]=-.04,t[ue*3+2]=-.05,t[g0*3+0]=-.08,t[Ee*3+0]=-.06,t[Ee*3+2]=.88+c,t[lt*3+2]=1.65-c,t[zo*3+2]=-.25}else if(e===bo+pe-1){let c=Math.sin(i*2);t[fe*3+1]=-.1,t[Ze*3+1]=-.15,t[ue*3+1]=-.2+c*.05,t[ue*3+2]=.08,t[g0*3+0]=-.18,t[Ee*3+0]=.22+c*.24,t[Ee*3+2]=2.55+c*.14,t[lt*3+0]=c*.2,t[lt*3+2]=.34+c*.14}else if(e===bo+ze-1){let c=Math.sin(i*2),f=Math.cos(i*2+.7);t[fe*3+1]=c*.08,t[Ze*3+2]=f*.07,t[ue*3+1]=c*.16,t[ue*3+2]=f*.1,t[Ge*3+0]=.14+c*.08,t[Ge*3+2]=.34+c*.22,t[Gt*3+2]=.96+f*.3,t[Ee*3+0]=-.14+f*.08,t[Ee*3+2]=.38-c*.22,t[lt*3+2]=1.02-f*.3}else if(e===bo+u5-1){let c=Math.sin(Vs(r,.08,.92)*Math.PI);t[et*3+2]=-.09*c,t[fe*3+1]=-.12*c,t[fe*3+2]=-.08*c,t[ue*3+2]=-.22*c,t[g0*3+1]=.14*c,t[Ee*3+0]=-.06,t[Ee*3+2]=.95*c+.08,t[lt*3+2]=.42*c+.22,t[zo*3+2]=-.28*c}else if(e===bo+qs-1){let c=Math.max(0,Math.sin(i)),f=c*c,l=Math.sin(i*2+.6);t[et*3+2]=-.09-f*.05,t[fe*3+2]=-.07,t[Ze*3+1]=l*.1,t[ue*3+1]=l*.14,t[ue*3+2]=-.14+f*.1,t[Ge*3+0]=-.1,t[Ge*3+2]=.48+l*.06,t[Gt*3+2]=.92+l*.08,t[Ee*3+0]=.14,t[Ee*3+2]=.54+f*.44,t[lt*3+2]=1.05+f*.72,t[zo*3+2]=-.18+f*.24}else if(e===bo+ke-1){let c=Math.sin(i*2)*.03;t[et*3+2]=.03,t[fe*3+2]=.02,t[ue*3+2]=-.04,t[Ge*3+0]=.1,t[Ge*3+2]=.4+c,t[Gt*3+2]=1.34-c,t[Bi*3+2]=-.18,t[Ee*3+0]=-.1,t[Ee*3+2]=.4-c,t[lt*3+2]=1.34+c,t[zo*3+2]=-.18}else if(e===bo+Ve-1){let c=Math.sin(i*2),f=Math.cos(i);t[fe*3+1]=f*.14,t[Ze*3+1]=f*.18,t[ue*3+1]=f*.22,t[Ge*3+0]=.12,t[Ge*3+2]=.28+c*.18,t[Gt*3+2]=.76+c*.24,t[Ee*3+0]=-.18+c*.12,t[Ee*3+2]=1.25+c*.36,t[lt*3+2]=.65-c*.22}}function w5(e={}){let o=new Uint16Array(ca*Ks*4),t=e.keepFloatCopy?new Float32Array(ca*Ks*4):null,n=Lr.toHalfFloat,s=n(0),a=n(1);for(let b=0;b<Ks;b++)for(let w=0;w<ca;w++){let y=(b*ca+w)*4,A=(w&1)===0&&b<zi;o[y]=s,o[y+1]=s,o[y+2]=s,o[y+3]=A?a:s,t&&(t[y+3]=A?1:0)}let r=new Float32Array(v0*3),i=new Float32Array(3),u=new Float32Array(2),c=new Float32Array(4),f=Array.from({length:v0},()=>new Float32Array(4)),l=new Float32Array(v0*3),p=Array.from({length:v0},()=>new Float32Array(4)),m=new Float32Array(4),h=new Float32Array(3),v=new Float32Array(4),d=new Float32Array(4),g=(b,w,y,A,T,P)=>{let S=(w*ca+b)*4;o[S]=n(y),o[S+1]=n(A),o[S+2]=n(T),o[S+3]=n(P),t&&(t[S]=y,t[S+1]=A,t[S+2]=T,t[S+3]=P)};for(let b=0;b<p5;b++){let w=b&3,y=b>>2,A=b<bo&&d5[b]===0;for(let T=0;T<Tn;T++){let P=A?T/(Tn-1):T/Tn;y5(b,P,r,i,u,c);for(let S=0;S<v0;S++){vl(r[S*3],r[S*3+1],r[S*3+2],m);let E=c5[S],M=go[S*3],R=go[S*3+1],H=go[S*3+2];if(E<0)f[S].set(m),l[S*3]=M+i[0],l[S*3+1]=R+i[1],l[S*3+2]=H+i[2];else{h5(f[E],m,f[S]);let U=M-go[E*3],ee=R-go[E*3+1],q=H-go[E*3+2];ki(f[E],U,ee,q,h),l[S*3]=l[E*3]+h[0],l[S*3+1]=l[E*3+1]+h[1],l[S*3+2]=l[E*3+2]+h[2]}ki(f[S],M,R,H,h);let C=l[S*3]-h[0],_=l[S*3+1]-h[1],k=l[S*3+2]-h[2];if(m5(f[S],C,_,k,v,d),T===0)v[3]<0&&(v[0]=-v[0],v[1]=-v[1],v[2]=-v[2],v[3]=-v[3],d[0]=-d[0],d[1]=-d[1],d[2]=-d[2],d[3]=-d[3]);else{let U=p[S];U[0]*v[0]+U[1]*v[1]+U[2]*v[2]+U[3]*v[3]<0&&(v[0]=-v[0],v[1]=-v[1],v[2]=-v[2],v[3]=-v[3],d[0]=-d[0],d[1]=-d[1],d[2]=-d[2],d[3]=-d[3])}p[S].set(v);let B=w*64+T*2,F=y*xl+S;g(B,F,v[0],v[1],v[2],v[3]),g(B+1,F,d[0],d[1],d[2],d[3])}}}for(let b=0;b<o1;b++){let w=zi+b;for(let y=0;y<v0;y++){let A=g5[b*v0+y];g(y,w,A,A>0?1:0,0,1)}}let x=new so(o,ca,Ks,dn,Ir);return x.minFilter=ni,x.magFilter=ni,x.wrapS=oi,x.wrapT=oi,x.generateMipmaps=!1,x.flipY=!1,x.colorSpace=Cs,x.needsUpdate=!0,{texture:x,halfData:o,floatData:t,width:ca,height:Ks,byteLength:o.byteLength}}var Ci=`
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
  int y = rowBand * ${xl} + boneIdx;
  int f0, f1;
  float frac;
  if (clipId == ${ml}) {
    float fp = clamp(phase01, 0.0, 1.0) * ${Tn-1}.0;
    f0 = int(floor(fp));
    f1 = min(${Tn-1}, f0 + 1);
    frac = fp - float(f0);
  } else {
    float p = fract(phase01);
    float fp = p * ${Tn}.0;
    f0 = int(floor(fp)) & ${Tn-1};
    f1 = (f0 + 1) & ${Tn-1};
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
  int cA = clamp(int(floor(aAnim0.x + 0.5)), 0, ${bo-1});
  int cB = clamp(int(floor(aAnim0.z + 0.5)), 0, ${bo-1});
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
    float maskW = texelFetch(uPedBat, ivec2(boneIdx, ${zi} + uTrack - 1), 0).r * uW;
    if (maskW > 0.005) {
      vec4 rU, dU;
      _pedFetchClipBone(${bo} + uTrack - 1, uPh, boneIdx, rU, dU);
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
  int b0 = clamp(int(floor(aSkinIdx.x + 0.5)), 0, ${v0-1});
  int b1 = clamp(int(floor(aSkinIdx.y + 0.5)), 0, ${v0-1});
  float w0 = aSkinWgt.x;
  float w1 = aSkinWgt.y;
  // GPU-driven Meso phase when mesoAutoPhase bit (bit 22) is set -> 0 CPU phase uploads/frame!
  float basePh = ((tr & 0x400000u) != 0u) ? fract(aAnim0.y + uTime * max(0.35, aMeta.w)) : aAnim0.y;
  // Conditional 3D wardrobe sub-mesh visibility (zero extra draw calls; inactive zones collapse cleanly to bone pivot!)
  int cA = clamp(int(floor(aAnim0.x + 0.5)), 0, ${bo-1});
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
    b0 = position.y < 0.48 ? ${fa} : ${x0};
    b1 = position.y < 0.48 ? ${ua} : ${An};
    w0 = w1 = 0.5;
  }

  int uTrack = clamp(int(floor(aAnim1.x + 0.5)), 0, ${o1});
  float uW = clamp(aAnim1.y, 0.0, 1.0);
  float uPh = 0.0;
  vec3 chestDelta = vec3(0.0);
  if (uTrack > 0 && uW > 0.005) {
    float uFreq = max(0.5, aMeta.w);
    float uDur = (uTrack == 3) ? 0.92 : (uTrack == 5 ? 1.15 : (uTrack == 6 ? 3.20 : (uTrack == 7 ? 2.40 : (uTrack == 8 ? 2.00 : 2.60))));
    // Lossless [0..1) phase offset from s24 (fixes IEEE-754 uTime precision collapse!)
    uPh = fract((uTime * uFreq) / uDur + _pedHash24(s24, 7u));
    // Hoist BONE_CHEST anchor fetch ONCE per vertex instead of repeating per bone (cuts 8-16 texelFetches!)
    int cB = clamp(int(floor(aAnim0.z + 0.5)), 0, ${bo-1});
    float bl = clamp(aAnim0.w, 0.0, 1.0);
    vec4 rCh, dCh;
    _pedFetchClipBone(cA, basePh, ${fe}, rCh, dCh);
    if (bl > 0.005 && cB != cA) {
      vec4 rChB, dChB;
      _pedFetchClipBone(cB, basePh, ${fe}, rChB, dChB);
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
`,E5=`#include <beginnormal_vertex>
  vec4 _pedDqR, _pedDqD;
  float _pedZoomK, _pedBagVis;
  vec3 _pedDrape;
  _pedEvalSkin(_pedDqR, _pedDqD, _pedZoomK, _pedBagVis, _pedDrape);
  float _pedProne = step(10.5, aAnim0.x) * (1.0 - aAnim0.w) + step(10.5, aAnim0.z) * aAnim0.w;
  objectNormal = normalize(_pedQRot(_pedDqR, objectNormal));
  if (_pedProne < 0.5) {
    float _nUpper = smoothstep(0.85, 1.45, position.y);
    objectNormal = normalize(objectNormal + vec3(aAnim1.w * 0.28, 0.0, aAnim1.z * 0.32) * _nUpper);
  }`,A5=`#include <begin_vertex>
  vPedLPos = position;
  vPedPaint = aPaint;
  vPedSeed = aMeta.x;
  vPedTraits = aMeta.z;
  vPedRain = (aMeta.y >= 0.0 && aMeta.y <= 1.0) ? clamp(aMeta.y, 0.0, 1.0) : clamp(fract(aMeta.y) / 0.99, 0.0, 1.0);
  transformed = _pedMorphBindPose(transformed);
  transformed = _pedDqPoint(_pedDqR, _pedDqD, transformed) + _pedDrape;
  transformed = _pedApplyPosture(transformed, clamp(aAnim1.z, -0.35, 0.35), clamp(aAnim1.w, -0.35, 0.35), clamp(_pedProne, 0.0, 1.0));
  vPedY = transformed.y;
  transformed *= _pedZoomK * _pedBagVis;`,M5=`#include <begin_vertex>
  vec4 _pedDqR, _pedDqD;
  float _pedZoomK, _pedBagVis;
  vec3 _pedDrape;
  _pedEvalSkin(_pedDqR, _pedDqD, _pedZoomK, _pedBagVis, _pedDrape);
  float _pedProne = step(10.5, aAnim0.x) * (1.0 - aAnim0.w) + step(10.5, aAnim0.z) * aAnim0.w;
  transformed = _pedMorphBindPose(transformed);
  transformed = _pedDqPoint(_pedDqR, _pedDqD, transformed) + _pedDrape;
  transformed = _pedApplyPosture(transformed, clamp(aAnim1.z, -0.35, 0.35), clamp(aAnim1.w, -0.35, 0.35), clamp(_pedProne, 0.0, 1.0));
  transformed *= _pedZoomK * _pedBagVis;`,T5=`vColor = vec4(color, 1.0);
  #ifdef USE_INSTANCING_COLOR
  vPedInstCol = instanceColor.xyz;
  #else
  vPedInstCol = vec3(0.75, 0.78, 0.82);
  #endif`,R5=`#include <color_fragment>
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
  }`,P5=`#include <roughnessmap_fragment>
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
  }`;var S5=`#include <aomap_fragment>
  {
    float _footAO = mix(0.58, 1.0, smoothstep(0.0, 0.38, vPedY));
    reflectedLight.indirectDiffuse *= _footAO;
    float _litP = smoothstep(0.02, 0.22, dot(reflectedLight.directDiffuse, vec3(0.2126, 0.7152, 0.0722)));
    vec3 _Vp = normalize(vViewPosition), _Np = normalize(normal);
    float _clothRim = pow(1.0 - clamp(dot(_Np, _Vp), 0.0, 1.0), 2.2) * smoothstep(0.75, 1.55, vPedY);
    reflectedLight.directDiffuse += diffuseColor.rgb * uSunCol * _clothRim * _litP * 0.58 * (1.0 - uNight * 0.9) * (1.0 - uCel);
  }`;function yl(e,o={},t={}){let n=t.bat||w5(t),s={value:n.texture},a=t.clippingPlanes||null,r=t.rep||((l,p,m)=>l.replace(p,m)),i=`varying float vPedY;
varying vec3 vPedLPos;
flat varying vec3 vPedInstCol;
varying float vPedPaint;
flat varying float vPedSeed;
flat varying float vPedTraits;
flat varying float vPedRain;`,u=e(new vn({vertexColors:!0,roughness:.82,clippingPlanes:a,clipShadows:!0}),"ped3",l=>{l.uniforms.uPedBat=s,l.vertexShader.includes("/*__JK_VLIB__*/")?l.vertexShader=r(l.vertexShader,"/*__JK_VLIB__*/",`/*__JK_VLIB__*/
${Ci}
${i}`):l.vertexShader=r(l.vertexShader,"#include <common>",`#include <common>
uniform float uTime;
uniform float uZoom;
${Ci}
${i}`),l.vertexShader=r(l.vertexShader,"#include <beginnormal_vertex>",E5),l.vertexShader=r(l.vertexShader,"#include <begin_vertex>",A5),l.vertexShader=r(l.vertexShader,"#include <color_vertex>",T5),l.fragmentShader=r(l.fragmentShader,"#include <common>",`#include <common>
${i}`),l.fragmentShader=r(l.fragmentShader,"#include <color_fragment>",R5),l.fragmentShader=r(l.fragmentShader,"#include <roughnessmap_fragment>",P5),l.fragmentShader=r(l.fragmentShader,"#include <aomap_fragment>",S5)}),c=e(new vn({vertexColors:!0,roughness:.34,metalness:.06,side:it,clippingPlanes:a,clipShadows:!0}),"pedUmb",l=>{l.vertexShader=r(l.vertexShader,"#include <begin_vertex>",`#include <begin_vertex>
transformed *= smoothstep(0.88, 1.36, uZoom);`)}),f=new h2({depthPacking:s2,clippingPlanes:a});return f.userData.dynCast=!0,f.onBeforeCompile=l=>{l.uniforms.uPedBat=s,l.uniforms.uTime=o.uTime||{value:0},l.uniforms.uZoom=o.uZoom||{value:1.5},l.vertexShader=r(l.vertexShader,"#include <common>",`#include <common>
uniform float uTime;
uniform float uZoom;
${Ci}`),l.vertexShader=r(l.vertexShader,"#include <begin_vertex>",M5)},f.customProgramCacheKey=()=>"pedDepth",{pedMat:u,pedDepthMat:f,umbMat:c,bat:n,uPedBat:s,dispose(){u.dispose(),f.dispose(),c.dispose(),n.texture.dispose()}}}var wl=-3601.47,El=4134.28,Ml=.0379,a1=Math.cos(Ml),s1=Math.sin(Ml),Xs=42.2;function Al(e,o,t,n,s){let a=e.getLength(),r=new So,i=new So;return{id:s,kind:"gbk",x:wl,z:El,y:o+1,base:o,count:t,speed:n,length:a,sample(u,c){let f=u/a%1;e.getPointAt(f,r),e.getPointAt((f+.4/a)%1,i),i.sub(r).normalize(),c.x=wl+a1*r.x-s1*r.y,c.z=El+s1*r.x+a1*r.y,c.dx=a1*i.x-s1*i.y,c.dz=s1*i.x+a1*i.y}}}function Tl(){let e=[];for(let o=0;o<5;o++){let t=140.6+o*1.9,n=168.3+o*2.3,s=new u2(0,0,t,n,0,2*Math.PI,!0);e.push(Al(s,1.53125,84-o*5,2.35+o*.31,9e4+o))}for(let o=0;o<4;o++){let t=36.5+(2*o+.5)*1.22,n=new p2;n.moveTo(t,Xs),n.lineTo(t,-Xs),n.absarc(0,-Xs,t,0,-Math.PI,!0),n.lineTo(-t,Xs),n.absarc(0,Xs,t,Math.PI,0,!0),e.push(Al(n,1.65625,13,3.05+o*.28,90010+o))}return e}var Ii=720,Rl=380;function H5(e,o,t){let n=(r,i)=>Math.max(0,1-Math.abs(o-r)/i),s=o>=5&&o<22,a=t==="cfd"||t==="weekend";switch(e){case"gbk":return s?.2+.8*Math.max(n(7,3.5),n(17.5,3.2),t==="cfd"?n(8,4):0):.015;case"office":return a?.09:.04+.96*Math.max(n(8,3),n(12.5,2)*.82,n(17,3));case"station":return(s?.38:.09)+.62*Math.max(n(7.5,3),n(17.5,3));case"market":return .08+.92*Math.max(n(7,5),n(13,6)*.6);case"mall":return .2+.8*Math.max(n(13,5)*.82,n(19,4));case"hotel":return .34+.6*Math.max(n(9,5),n(15,4),n(19,4)*.7);case"campus":return a?.08:.04+.83*n(12,7);default:return s?.4+.6*Math.max(n(7,4),n(16,4),t==="cfd"?n(9,6):0):.06}}function C5(){let e=[["mall",-1455,1447,-1433,1447,1.42],["mall",-1395,1458,-1379,1450,1.44],["mall",-1379,1450,-1368,1426,1.44],["market",-338,568,-294,568,.06],["market",-338,573,-292,573,.06],["market",-295,577,-291,595,.06],["market",-293,552,-290,569,.06],["hotel",30,-1044,81,-1069,.06],["hotel",30,-1040,57,-1052,.06],["hotel",34,-1020,55,-1032,.06]];for(let s of[-1,1])for(let a of[51,57,65]){let r=a*s;e.push(["monas",-947,-640+r,-821,-640+r,1.46],["monas",-884+r,-687,-884+r,-593,1.46])}let o=Math.cos(.091),t=Math.sin(.091),n=(s,a)=>[-2222.5+o*s+t*a,-2372+o*a-t*s];for(let[s,a,r,i]of[[-63,27,20,27],[-54,39,43,39],[20,-15,20,37],[24,-12,24,31],[26,-12,54,-12]])e.push(["office",...n(s,a),...n(r,i),1.26]);return e}function z5(){let{pedMat:e}=yl((o,t,n)=>(o.onBeforeCompile=s=>{n(s),Object.assign(s.uniforms,{uTime:ct.uTime,uZoom:{value:1.5},uNight:ct.uNight,uSunCol:ct.uSunCol}),s.fragmentShader=`uniform vec3 uSunCol; uniform float uNight; const float uCel=0.;
`+s.fragmentShader},o.customProgramCacheKey=()=>t,o));return e}var Pl;function k5(e,o=Ii,t=n1()){Pl??(Pl=z5());let n=["aAnim0","aAnim1","aMeta"].map(r=>{let i=new ro(new Float32Array(o*4),4);return t.setAttribute(r,i.setUsage(Po)),i}),s=oa(new Mt(t,Pl,o));s.name="Pejalan kaki",s.receiveShadow=!0,s.instanceMatrix.setUsage(Po);let{mesh:a}=gl(o);return oa(a).layers.set(0),e.add(s,a),{people:s,shadows:a,attrs:n}}function Sl(e,o){if(e.kind==="gbk"){let i=z(e.id,99);return Array.from({length:e.count},(u,c)=>{let f=e.id*3571+c,l=Ys(f,0,yo,.5,o);return{...l,clip:io,scale:l.scaleY,speed:e.speed,upper:0,offset:(i+(c+z(f,12)*.72)/e.count)%1,phase:z(f,21),threshold:z(f,7)}})}let t=e.kind==="monas",n=Math.ceil(e.length/(t?2.7:e.base?2.1:4)),s=e.id*3571+1,a=()=>z(s++),r=a();return Array.from({length:n},(i,u)=>{let c=u%7<2&&u-u%7+1<n&&n>=5,f=!c&&(t||e.kind==="park")&&a()<.24,l=f?yo:e.kind==="office"?Rn:e.kind==="campus"?Za:t?J0:nt,p=Ys(s++,0,l,.5,o),m=c?e1:f?io:qo,h=p.scaleY,v=(f?2.65:1.04+a()*.53)*p.speedMul,d=c?(Math.floor(u/7)*7+2.5)/n:a();return{...p,clip:m,scale:h,speed:v,idle:c,offset:Math.min(.96,d),pair:u%7===0?-1:1,lane:(t?.65:.29)+a()*(t?1.32:.25),phase:a(),upper:c?ze:a()<.11?bt:0,threshold:((c?u-u%7:u)+r)/n}})}function kh(e,o){let t=new Set;function n(b){let w=Ws(b.map(([y,A,T,P,S,E=0],M)=>{let R=Math.hypot(P-A,S-T);return{id:M,kind:y,x:A,z:T,y:E+1,base:E,length:R,dx:(P-A)/R,dz:(S-T)/R}}));for(let y of w)y.box.expandByScalar(132),t.add(y);return()=>{for(let y of w)t.delete(y)}}n([...C5(),...o]);let s=Tl(),a={},r=new Ct,i=new te,u=new Ie,c=new Set,f=[],l,p,m,h,v=0,d,g=!1;function x(b,w,y,A,T,P,S,E){v+=y,f.length=0;let M=S>0&&b.height<(b.eco?420*(b.range??1):1150);if(!M&&!g)return;if(w||M!==g||T!==d){for(let G of c)G.visible=!1;if(M&&(!b.eco||b.phone)&&b.visible(s[0].x,3,s[0].z,182,!1))for(let G of s)(!G.people||d!==T)&&(G.people=Sl(G,T==="friday")),G.visible=!0,c.add(G);if(M){for(let G of t)if(b.world.intersectsBox(G.box)&&!(b.eye&&G.box.distanceToPoint(b.eye)>Rl+200))for(let me of G.items){let W=me.length/2;b.visible(me.x+me.dx*W,me.base*b.scale+1,me.z+me.dz*W,W+3,!1)&&((!me.people||d!==T)&&(me.people=Sl(me,T==="friday")),me.visible=!0,c.add(me))}}for(let G of c)G.visible||(G.people=null,c.delete(G));d=T,g=M}if(!l&&!c.size)return;l??(l=k5(e));let R=P==="rain"||P==="storm";R&&(h??(h=S2(e,Ii))),h?.reset();let{people:H,shadows:C,attrs:_}=l,[k,B,F]=_;m??(m=H.geometry);let U=b.height<(b.eco?45:90);if(U&&!p){p=Fi();for(let G of["aAnim0","aAnim1","aMeta"])p.setAttribute(G,m.getAttribute(G))}H.geometry=U?p:m;let ee=S*(P==="storm"?.16:P==="rain"?.47:1)*(b.eco?.5:1),q=0;e:for(let G of c){let me=H5(G.kind,A,T)*ee,W=G.base*b.scale+.035;for(let K of G.people){if(q>=(b.eco?170:Ii))break e;if(K.threshold>=me)continue;let re=K.wave>0;re&&(K.wave-=y,K.held=(K.held??0)+y);let V=(v-(K.held??0))*K.speed;if(G.sample)G.sample(K.offset*G.length+V,a);else{let Y=(K.offset*2+V/G.length)%2,we=K.idle?-K.pair:Y<1?1:-1,ie=K.idle?K.offset*G.length+K.pair*.59:(1-Math.abs(1-Y))*G.length,Ce=K.idle?G.kind==="monas"?2.2:.82:we*K.lane*Math.min(1,ie,G.length-ie);a.x=G.x+ie*G.dx-Ce*G.dz,a.z=G.z+ie*G.dz+Ce*G.dx,a.dx=we*G.dx,a.dz=we*G.dz}let{x:N,z:O}=a;if(b.eye&&b.beyond(N,O,Rl)||!b.visible(N,W+1,O,1.3,!1)||E?.occupied(N,O))continue;let $=Math.atan2(-a.dz,a.dx),J=R&&K.clip!==io&&K.seed24%4!==0;J&&h.draw(N,W,O,$,K.scale,K.seed24),K.x=N,K.z=O,f.push(K),r.makeRotationY($),r.scale(i.set(K.scaleX,K.scale,K.scaleZ)).setPosition(N,W,O),H.setMatrixAt(q,r),H.setColorAt(q,u.fromArray(K.rgb));let Ke=K.phase+(K.idle?v*.4:V/(Z0[K.clip]*K.scale));k.setXYZW(q,re?e1:K.clip,(re?K.phase+v*.4:Ke)%1,0,0),B.setXYZW(q,re?pe:J?_i:K.upper,re||J?1:K.upper?.85:0,0,0),F.setXYZW(q,K.seed24,bl(K.ageNorm,K.buildNorm,R?1:0),K.traitWord,K.speed*.8),C.setMatrixAt(q,r.makeScale(1.6,1,1.05).setPosition(N,W+.015,O)),q++}}H.count=C.count=q,h?.commit(),Bs(H),Bs(C);for(let G of _)q&&(G.clearUpdateRanges(),G.addUpdateRange(0,q*4),G.needsUpdate=!0)}return Object.assign(x,{addWalks:n,seen:f})}var Yo=7964555,r1=3687498,B5=12170921,_5=new dt,F5=new We,I5=new i2({color:3489861});function i1(){let e=[],o=[],t=[],n=new Ct,s=new te,a=new te(0,1,0),r=new te,i=new Ho;function u(p,m,h,v,d,g,x,b=0){n.makeRotationY(b).scale(s.set(d,g,x)).setPosition(m,v,-h),e.push(n.clone()),o.push(p)}function c(p,m,h,v,d,g,x,b){r.set(d-m,x-v,h-g);let w=r.length();i.setFromUnitVectors(a,r.normalize()),n.makeRotationFromQuaternion(i).scale(s.set(b,w,b)).setPosition((m+d)/2,(v+x)/2,-(h+g)/2),e.push(n.clone()),o.push(p)}function f(p,m,h,v,d,g){t.push(p,h,-m,v,g,-d)}function l(){let p=new ao;if(e.length){let m=oa(new Mt(_5,F5,e.length)),h=new Ie;e.forEach((v,d)=>{m.setMatrixAt(d,v),m.setColorAt(d,h.set(o[d]))}),m.castShadow=m.receiveShadow=!0,p.add(m)}if(t.length){let m=new Me,h=ta(t);m.setAttribute("position",new oe(t,3)),p.add(ks(new c2(m,I5),h))}return p}return{box:u,beam:c,wire:f,finish:l}}function Nh(e){let{box:o,beam:t,wire:n,finish:s}=i1();P2(e,(a,r,i,u)=>{o(Yo,a+i,r+u,3.85,.21,6.4,.21),t(Yo,a+i,r+u,6.6,a,r,7,.16),o(16771250,a,r,7,.76,.19,.38,Math.atan2(u,i))});for(let a of e){let r=a.w/2,i;Wr(a,r,"major",(u,c,f)=>{if(i&&u>i.t){let l=c-i.x,p=f-i.n,m=Math.atan2(p,l),h=Math.hypot(l,p),v=(g,x)=>{let b=((g+x)/2-i.t)/(u-i.t),w=(x-g)*h/(u-i.t);if(w<.3)return;let y=i.x+b*l,A=i.n+b*p;if(a.w>=16&&o(10395286,y,A,1.47,w+.08,.69,.53,m),a.w<=16)for(let T of[-1,1]){let P=T*(r+.76);o(B5,y-P*Math.sin(m),A+P*Math.cos(m),1.01,w+.18,.58,1.65,m);let S=T*(r+.16);w>5&&o(r1,y-S*Math.sin(m),A+S*Math.cos(m),1.32,w,.05,.26,m)}if(a.w<=12&&w>=28){let T=Math.ceil(w/43),P=Math.sin(m),S=Math.cos(m),E=y-(w/2-2)*S-(r+1.23)*P,M=A-(w/2-2)*P+(r+1.23)*S,R=(w-4)/T;for(let H=0;H<=T;H++){let C=E+H*R*S,_=M+H*R*P;if(o(Yo,C,_,5.23,.24,8.12,.24),o(r1,C,_,8.76,.16,.19,1.8,m),!!H)for(let k of[-.7,0,.7])for(let B=0;B<5;B++){let F=C-k*P-R*S*B/5,U=_+k*S-R*P*B/5;n(F,U,8.93-.12*B*(5-B),F-R*S/5,U-R*P/5,8.93-.12*(B+1)*(4-B))}}o(2125911,E+2*S,M+2*P,1.87,.74,1.1,.65,m),o(16760628,E+2*S,M+2*P,2.46,.84,.16,.75,m)}},d=i.t;for(let[g,x]of a.gaps??[])if(!(x<=d)){if(g>=u)break;v(d,g),d=x}v(d,u)}i={t:u,x:c,n:f}})}return s()}function Hl(e){let{box:o,beam:t,finish:n}=i1();for(let{sections:s}of e){let a=23;for(let r=1;r<s.length;r++){let[i,u,c,f,l]=s[r-1],[p,m,h,v,d]=s[r],g=Math.hypot(p-i,m-u);if(c||h||!g){a=23;continue}for(t(12105129,i-f,u-l,1.56,p-v,m-d,1.56,.69);a<g;a+=46){let x=a/g,b=i+(p-i)*x,w=u+(m-u)*x,y=f+(v-f)*x,A=l+(d-l)*x;o(Yo,b+y,w+A,5.2,.23,8.45,.23),t(Yo,b+y,w+A,9.18,b+y*.57,w+A*.57,9.8,.19),o(16771250,b+y*.57,w+A*.57,9.8,.88,.22,.49,Math.atan2(A,y))}a-=g}}return n()}function Oh(e,o,t){let{box:n,wire:s,beam:a,finish:r}=i1();for(let{pts:i,cutStart:u,cutEnd:c,offset:f=0}of e){let l=f;for(let p=2;p<i.length;p+=2){let m=i[p-2],h=i[p-1],v=i[p]-m,d=i[p+1]-h,g=Math.hypot(v,d);if(!g)continue;let x=Math.atan2(d,v),b=-d/g,w=v/g,y=u&&p===2?g/2:0,A=c&&p===i.length-2?g/2:g,T=y;for(let P=Math.ceil((l+y-19)/42);;P++){let S=Math.min(A,P*42+19-l),E=m+S*v/g,M=h+S*d/g,R=o(E,M),H=m+T*v/g,C=h+T*d/g,_=o(H,C);for(let k of[-2.05,2.05])s(H+b*k,C+w*k,_+5.5,E+b*k,M+w*k,R+5.5),s(H+b*k,C+w*k,_+6.3,E+b*k,M+w*k,R+6.3);if(S===A)break;if(!t.some(k=>(E-k.x)**2+(M-k.n)**2<(k.radius??100)**2)){n(Yo,E,M,R+7,.28,.34,10.6,x);for(let k of[-1,1]){let B=k*4.8;n(Yo,E+b*B,M+w*B,R+3.1,.28,8,.28,x),a(Yo,E+b*B,M+w*B,R+5.3,E+b*B*.7,M+w*B*.7,R+7,.14),n(r1,E+b*k*2.05,M+w*k*2.05,R+6.25,.15,1.5,.15)}}T=S}l+=g}}return r()}var L5=9;function N5([e,o,t],[n,s,a],r=g2){let i=t+r(e,-o),u=a+r(n,-s),c=[[e,o,t]];for(let f=1;f<8;f++){let l=f/8,p=e+(n-e)*l,m=o+(s-o)*l;c.push([p,m,Math.max(L5,i+(u-i)*l-30*l*(1-l)-r(p,-m))])}return c.push([n,s,a]),c}function Gh(e,o,t,n){let s=new Map,a=[];for(let[i,u,c,f,l]of t){let p=[];for(let[m,h]of[[i,u],[c,f]]){let v=m+","+h;if(!s.has(v)){let d={x:m,n:h,h:l?52:34,angle:Math.atan2(f-u,c-i)};s.set(v,d),a.push({pts:[m,h],tower:d})}p.push(s.get(v))}a.push({pts:[i,u,c,f],ends:p})}function r({x:i,n:u,h:c,angle:f},l,p){let m=l*(p===1?.18:.145)*c;return[i-m*Math.sin(f),u+m*Math.cos(f),c*(.62+p*.15)]}o.batch(e,a,i=>T2(i.pts,56,12),(i,u)=>{let c=u%4,{box:f,beam:l,wire:p,finish:m}=i1();for(let{tower:h,ends:v}of i)if(h){let{x:d,n:g,h:x,angle:b}=h;if(n?.("tower",[d,g]))continue;let w=(y,A,T)=>[d+y*(x-T)*.09,g+A*(x-T)*.09,T];for(let y of[-1,1])for(let A of[-1,1])if(l(Yo,...w(y,A,0),d,g,x,.43),c===2)for(let T=0;T<6;T++){let P=T*x/7,S=P+x/7;l(Yo,...w(y,A,P),...w(-y,A,S),.16),l(Yo,...w(y,A,P),...w(y,-A,S),.16)}for(let y=0;y<3;y++)for(let A of[-1,1]){let[T,P,S]=r(h,A,y);l(Yo,d,g,S+1.3,T,P,S+1.3,.36),l(Yo,d,g,S+3.4,T,P,S+1.3,.22),f(r1,T,P,S+.65,.39,1.38,.39,b)}}else for(let d=0;d<3;d++)for(let g of[-1,1]){let[x,b,w]=r(v[0],g,d),y=Math.cos(v[0].angle-v[1].angle)<0,[A,T,P]=r(v[1],y?-g:g,d);N5([x,b,w],[A,T,P]).reduce((S,E)=>(p(...S,...E),E))}return m()},{level:i=>i.height>(i.eco?950:2600)?0:(i.height<750?2:1)+v2.version*4},1400)}var c1=1.2;function Cl(e,o){return e<0?c1+e:c1+e*o+c1*(o-1)*Math.min(1,e/2)}function O5(e,[o,t,n,s]){let a=Math.abs(o),r=(a*3.5+(a===1?1.5:1))/2,i=[],u=0,c=2;for(let l=2;l<e.length;l+=2){let p=e[l-2],m=e[l-1],h=e[l]-p,v=e[l+1]-m,d=Math.hypot(h,v);if(!d)continue;let g=u+d,x=u;for(;x<g;){for(;c<n.length-2&&n[c]<=x+.005;)c+=2;let b=ot.clamp((x-n[c-2])/(n[c]-n[c-2]),0,1),w=(x-u)/d,y=p+h*w,A=m+v*w,T=w2(y,A,!0),P=T||ot.lerp(n[c-1],n[c+1],b);i.push([y,A,P]);let S=c<n.length-2?Math.min(g,n[c]):g,E=T||E2(y,A)?5:P||n[c+1]?9:80;x=S-x>E?x+(S-x)/Math.ceil((S-x)/E):S,g-x<.01&&(x=g)}u=g}i.push([e.at(-2),e.at(-1),n.at(-1)]);let f=(l,p)=>{let m=p[0]-l[0],h=p[1]-l[1],v=Math.hypot(m,h);return[-h/v,m/v]};for(let l=0;l<i.length;l++){let p=i[l],m=l?f(i[l-1],p):f(p,i[1]),h=l+1<i.length?f(p,i[l+1]):m,v=r/Math.max(.85,1+m[0]*h[0]+m[1]*h[1]);p.push((m[0]+h[0])*v,(m[1]+h[1])*v)}return{sections:i,lanes:t?0:a,twoWay:o<0,regional:!0,outer:!0,blocked:s}}function G5(e){for(let o of e)if(o.cm){let t=[0,0,0,0,0],n=o.cm;o.sections=[];for(let s=0;s<n.length;s+=5)o.sections.push(t.map((a,r)=>(t[r]=a+n[s+r])/100));delete o.cm}return e}async function Yh(){let e=await fetch(na("data/flyovers.bin.gz"));if(!e.ok)throw Error("Gagal memuat jalan layang");return G5(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).json())}var Li=[[-1,0],[1,0],[1,0],[.84,-1],[.84,-1],[-.84,-1],[-.84,-1],[-1,0]],U5=[...Li,[.96,0],[.96,.68],[.96,.68],[1,.68],[1,.68],[1,0],[-1,0],[-1,.68],[-1,.68],[-.96,.68],[-.96,.68],[-.96,0]],D5=Li.slice(0,2);function Xh(e,o=[]){e=e.map(r=>({...r,sections:r.sections.map(i=>i.slice())}));let t=new Map,n=e.map(({sections:r})=>{for(let i of[r[0],r.at(-1)]){let u=i[0]+","+i[1];t.has(u)||t.set(u,[]),t.get(u).push(i)}return{pts:r.flatMap(i=>[i[0],i[1]]),high:r.map(i=>i[2]),w:2*Math.hypot(r[0][3],r[0][4])}}),s=n.concat(o);for(let{pts:r,w:i,high:u}of ci(s,10)){let c=Math.hypot(r[2]-r[0],r[3]-r[1]),f=O5(r,[Math.max(1,Math.round((i-1)/3.5)),0,[0,u[0],c,u[1]]]);e.push(f),n.push({pts:r,w:i,high:u});for(let l of[f.sections[0],f.sections.at(-1)])t.get(l[0]+","+l[1])?.push(l)}R2(n.concat(o));let a=new Set;for(let r of t.values()){if(r.length>2&&a.add(r[0]),r.length!==2)continue;let[i,u]=r;if(Math.abs(i[2]-u[2])>.1)continue;let c=Math.hypot(i[3],i[4]),f=Math.hypot(u[3],u[4]),l=(i[3]*u[3]+i[4]*u[4])/(c*f),p=Math.sign(l);if(Math.abs(l)<.5){a.add(i);continue}for(let m of[3,4])i[m]=(i[m]/c+p*u[m]/f)*(c+f)/2/(1+Math.abs(l)),u[m]=p*i[m]}return e.map((r,i)=>{let u=[r.sections[0],r.sections.at(-1)].filter(v=>a.has(v));u.length&&(r.joints=u);let c=n[i].gaps;if(!c)return r;let f=c.flatMap(([v,d])=>[v-.3,v,d,d+.3]),l=[],p,m=0,h=0;for(let v of r.sections){let d=p?Math.hypot(v[0]-p[0],v[1]-p[1]):0;for(;h<f.length&&f[h]<=m+d;){let g=f[h++];g>m&&g<m+d&&l.push([...v.map((x,b)=>p[b]+(x-p[b])*(g-m)/d),h%4<2?1:0])}l.push([...v,h%4<2?1:0]),m+=d,p=v}return{...r,sections:l}})}function W5(e,o=1,t=!0){let n=[],s=[],a=[],r=[];function i(c,f,l){let p=n.length/3;for(let[m,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(c+m,0,-f+h,c+m,l-.5,-f+h),s.push(0,0,0,0,0,0),r.push(0,0);for(let m=0;m<8;m+=2){let h=p+m,v=p+(m+2)%8;a.push(h,h+1,v,v,h+1,v+1)}}for(let{sections:c,lanes:f,regional:l,outer:p,blocked:m=[],joints:h=[]}of e){for(let[A,T,P,S,E]of h){let M=n.length/3,R=Math.hypot(S,E),H=Cl(P,o);for(let C=0;C<12;C++){let _=C*Math.PI/6;n.push(A+R*Math.cos(_),H,-T-R*Math.sin(_)),s.push(0,0,1),r.push(0),C>1&&a.push(M,M+C-1,M+C)}}let v=0,d,g=20,x,b=0,w=p&&c.every(A=>A[2]===0),y=!t||w?D5:l?U5:Li;for(let A of c){let[T,P,S,E,M]=A,R=Cl(S,o);d&&(v+=Math.hypot(T-d[0],P-d[1]));let H=n.length/3;for(let C=0;C<y.length;C++){let[_,k]=y[C];if(p&&S<=0&&C>=2&&(_=C<=4?1:C<=7?-1:_,k=C===3||C===6?c1-R:0),C>=8&&A[5]===0&&(k=0,_=Math.sign(_)),n.push(T+_*E,R+k,-P-_*M),r.push(A[5]??1),s.push(v,_,C<2?Math.max(1,f):0),d&&C%2===0){if(p&&C>=2&&S<=0&&d[2]<=0&&(C!==2&&C!==6||!S&&!d[2]))continue;a.push(x+C,H+C,H+C+1,x+C,H+C+1,x+C+1)}}for(;b<m.length&&v>m[b+1];)b+=2;t&&l&&S>3&&v>=g&&(b===m.length||v<m[b])&&(i(T,P,R),g=v+36),x=H,d=A}}let u=new Me;return u.userData.home=ta(n),u.setAttribute("position",new oe(n,3)),u.setAttribute("aPaint",new Nr(r,1)),u.setAttribute("aRd",new oe(s,3)),u.setIndex(a),u.computeVertexNormals(),u}function $h(e){let o=new Map,t=(n,s)=>Math.floor(n/32)*1e4+Math.floor(s/32);for(let{sections:n,busOnly:s}of e)for(let a=1;a<n.length;a++){let[r,i,,u,c]=n[a-1],[f,l,,p,m]=n[a],h=Math.hypot(f-r,l-i);if(!h)continue;let v=Math.max(Math.hypot(u,c),Math.hypot(p,m)),d={x:r,n:i,r:v,len:h,dx:(f-r)/h,dn:(l-i)/h,busOnly:s};for(let g=Math.min(r,f)-v-5;g<=Math.max(r,f)+v+37;g+=32)for(let x=Math.min(i,l)-v-5;x<=Math.max(i,l)+v+37;x+=32){let b=t(g,x);o.has(b)||o.set(b,[]),o.get(b).push(d)}}return(n,s,a,r)=>{let i=o.get(t(n,s));if(!i)return!1;let u=a===void 0;for(let c of i){let f=n-c.x,l=s-c.n,p=f*c.dx+l*c.dn;if(!(p<-1||p>c.len+1||Math.abs(f*c.dn-l*c.dx)>c.r+(u?4:0))&&(u||!c.busOnly&&Math.abs(a*c.dx+r*c.dn)>.9))return!0}return!1}}var zl=new mo({colorWrite:!1,depthWrite:!1,depthTest:!1,stencilWrite:!0,stencilRef:1,stencilZPass:r2});function Zh(e){return e.stencilWrite=!0,e.stencilRef=1,e.stencilFunc=ai,e}var kl=zl.clone();Object.assign(kl,{stencilRef:2,stencilWriteMask:2});function Jh(e){return e.stencilWrite=!0,e.stencilRef=2,e.stencilFuncMask=2,e.stencilFunc=ai,e}function Qh(e,o){let t=new Se(new je(e,o).rotateX(-Math.PI/2),kl);return t.renderOrder=-10,t}function K5(e){let o=[],t=[];for(let{sections:s}of e)for(let a=1;a<s.length;a++){let r=s[a-1],i=s[a];if(r[2]>=0&&i[2]>=0)continue;let u=o.length/3;for(let[c,f,,l,p]of[r,i])o.push(c-l,0,-f+p,c+l,0,-f-p);t.push(u,u+2,u+3,u,u+3,u+1)}if(!t.length)return null;let n=new Me;return n.userData.home=ta(o),n.setAttribute("position",new oe(o,3)),n.setIndex(t),n}var j5=K2("#484b50","flyover",2);function e6(e,o,t){let n=t[0]?.outer?15001:12e3,s=({sections:r})=>{let i=new ea,u=new te;for(let[c,f,l,p,m]of r)i.expandByPoint(u.set(c+p,l,-f-m)),i.expandByPoint(u.set(c-p,l,-f+m));return i.min.y=Math.min(0,i.min.y),i.expandByScalar(3)},a=t.filter(r=>r.outer&&!r.twoWay&&r.lanes>=3);a.length&&o.batch(e,a,r=>s(r).expandByScalar(9),Hl,{level:r=>r.height<(r.eco?430:1050)?1:0},780),o.batch(e,t,s,(r,i)=>{let u=W5(r,Math.abs(i),i>0),c=ks(new Se(u,j5),u.userData.home);c.castShadow=c.receiveShadow=!0;let f=K5(r);if(f){let l=ks(new Se(f,zl),f.userData.home);l.renderOrder=-10,l.position.sub(c.position),c.add(l)}return c},{scaled:!0,level:r=>r.height>=n?0:r.height>3400?-r.scale:r.scale},800)}var ts=15854555,Zs=11949364,Oi=4608608,l1=3499904,$s=13801538,ha=new He(.5,.5,1,28),da=new Wo(.5,24,16),V5=new Wo(.5,24,10,0,Math.PI*2,0,Math.PI/2),Bl=new Nt(.7071,1,4).rotateY(Math.PI/4),Ni=new Nt(.5,1,8),q5=new Ot(.5,0),Y5=new f0(.5,.018,5,56),Hn=Math.PI*2;function _l(e,o){let t=e.frame(0,0,0),n=(f,l,p,m,h,v,d,g,x=0)=>e.shape(f,l,p,m,h,v,d,g,x);function s(f,l,p,m){let h=new te(...l),v=new te(...p),d=v.clone().sub(h),g=d.length(),x=h.add(v).multiplyScalar(.5),b=new Ho().setFromUnitVectors(new te(0,1,0),d.normalize()),w=new He(m,m,g,o?7:4).applyQuaternion(b);n(w,f,x.x,x.y,x.z,1,1,1),w.dispose()}function a(f,l,p,m,h,v=0,d="#24475c"){if(!o||typeof document>"u")return;let g=Ds(f,d,h,h*.16);g.position.set(l,p,m),g.rotation.y=v,e.group.add(g)}function r(f,l,p,m,h,v=ts,d=Zs,g=0,x=.4){let b=e.frame(f,l,g);b(v,0,x+h/2,0,p,h,m),d?n(Bl,d,f,x+h+Math.min(h*.3,4),l,p+2,Math.min(h*.6,8),m+2,g):b(Oi,0,x+h,0,p+.6,.55,m+.6);let w=Math.max(1,Math.round(h/4));for(let y of[-1,1]){if(!o){b(l1,0,x+h*.5,y*m/2,p*.9,h*.58,.24);continue}for(let T=0;T<w;T++)b(l1,0,x+h*(T+.53)/w,y*m/2,p*.94,h*.63/w,.21),d||b(v,0,x+h*(T+.2)/w,y*(m/2+.3),p,.3,.9);let A=Math.max(1,Math.floor(p/4));for(let T=0;T<=A;T++)b(v,(T/A-.5)*p*.95,x+h/2,y*(m/2+.1),d?1.1:.44,h,.45)}}function i(f,l,p=9){t(6899769,f,p*.34,l,.55,p*.68,.55),n(q5,Math.sin(f)>0?3830337:6460744,f,p*.8,l,p*.68,p*.8,p*.66)}function u(f,l,p,m){n(ha,11844244,f,.65,l,p+3,.8,m+3),e.shape(ha,3378587,f,1,l,p,.3,m,0,!0)}function c(f,l){var v;let p=m0(0,0);f(_l(p,o));let m=p.finish();e.group.add(m);let h=(d,g=8)=>l(m,d,g);((v=e.group.userData).ticks??(v.ticks=[])).push(h),h(0)}return{m:e,box:t,light:e.frame(0,0,0,!0),beam:s,shape:n,building:r,tree:i,lake:u,text:a,detail:o,frame:e.frame,actor:c}}function a6(e,o,t,n){let{shape:s,beam:a,box:r,detail:i}=e,u=n+5;for(let f of[-1,1]){s(Y5,ts,o,u,t+f*1.7,2*n,2*n,20);for(let l of[-1,1])a(12798001,[o+l*n*.49,1,t+f*5],[o,u,t+f*2],.78)}let c=i?24:12;for(let f=0;f<c;f++){let l=Hn*f/c,p=o+Math.cos(l)*n,m=u+Math.sin(l)*n;a(ts,[o,u,t],[p,m,t],.17),r([13846578,14920245,2525355][f%3],p,m-1,t,2.7,2.4,4.3),r(3691874,p,m-.8,t,2.82,1,4.35)}s(da,$s,o,u,t,6,6,5)}function s6(e,o){let{box:t,shape:n,beam:s,tree:a,building:r,lake:i,detail:u,text:c}=e;if(o==="keong"){n(ha,14008212,0,3,0,76,6,45);for(let f=0;f<9;f++){let l=47-4*f;n(V5,f%2?16168736:15048994,-14+5.8*f,5,0,l*.71,l*1.4,l)}for(let f=0;f<4;f++)n(da,f%2?15185977:12284183,-14,13,19+f*.65,24-5*f,24-5*f,8);t(l1,13,4,19,28,6,4),c("KEONG EMAS",14,5,21.2,18)}else if(o==="pagoda"){let f=function(l,p,m){let h=[Math.sin(l),Math.cos(l)];t($s,h[0]*p/2,m+1.7,h[1]*p/2,.5,3.4,.5),u&&n(da,$s,h[0]*(p+6)/2,m+3,h[1]*(p+6)/2,.85,1.2,.85)};n(ha,14603969,0,1.4,0,33,2.8,33);for(let l=0;l<8;l++){let p=17-l*1.12,m=3+l*4.6;n(ha,11677985,0,m+2,0,p,4.2,p),n(Ni,3296848,0,m+5,0,p+6,4.5,p+6);for(let h=0;h<8;h++){let v=Hn*h/8;f(v,p,m)}}n(Ni,$s,0,43,0,2,9,2)}else if(o==="devoyage"){i(0,0,72,24);for(let f=-4;f<=4;f++)r(f*8,-18,7.7,10,8+2*Math.cos(f),[15055976,8627883,13730920][(f+6)%3],Zs);for(let f of[-1,1])for(let l of[-1,1])s(Oi,[f*7,0,22+l*7],[0,33,22],.72);for(let f=0;f<3;f++)t(Oi,0,9+f*10,22,12-f*4,.92,12-f*4);r(-30,18,10,10,13);for(let f of[-1,1])s(ts,[-30-f*7,6,24],[-30+f*7,20,24],.65)}else{for(let f=0;f<(u?40:20);f++){let l=Hn*f/(u?40:20);a((65+4*Math.cos(f*5))*Math.cos(l),(45+4*Math.sin(f*7))*Math.sin(l),7+4*Math.sin(f*2)**2)}for(let f=0;f<32;f++){let l=Hn*f/32;s(13156001,[57*Math.cos(l),.6,39*Math.sin(l)],[57*Math.cos(l+Hn/32),.6,39*Math.sin(l+Hn/32)],1.5)}if(o==="elephants"){i(-28,0,39,27);for(let f=-2;f<=2;f++){let l=f*19;n(ha,14797475,l,3.5,-28,13,7,13),n(Ni,8545606,l,9,-28,18,6,18);for(let p=0;p<6;p++)t(5719865,l+6.5*Math.sin(p*Hn/6),4,-28+6.5*Math.cos(p*Hn/6),.68,7,.68)}for(let[f,l]of[[16,-8],[34,3],[13,9]]){n(da,8880509,f,3,l,4,4.3,6),n(da,8880509,f,3.7,l+2.7,3.2,3,3);for(let m of[-1,1]){n(da,8880509,f+m*1.7,4,l+2.4,2,2.8,1.2);for(let h of[-1,1])n(ha,8880509,f+m,1.5,l+h*1.35,.9,2.5,.9)}s(8880509,[f,4,l+3],[f,1.5,l+4.8],.44)}}else{i(0,1,73,33);for(let f=-3;f<=3;f++)for(let l=0;l<3;l++)a(f*11,26+l*7,7);for(let f=0;f<6;f++)t(12160604,0,2+f*3,-28,32-f*4,3.2,22-f*2);t(7062221,0,9,-16,5,17,1);for(let f=0;f<3;f++)n(da,[Zs,$s,6588726][f],24+7*f,5,-22,8,9,8)}}}function r6(e,o){let{box:t,shape:n,building:s,text:a}=e;if(o==="rector"){s(0,0,39,39,29,11627599,null);for(let r=0;r<3;r++)n(Bl,6569526,0,33+6*r,0,48-r*13,11,48-r*13);for(let r of[-1,1])for(let i=-2;i<=2;i++)t(12547924,i*8,15,r*20,1.9,30,1.5);a("UNIVERSITAS INDONESIA",0,24,21,21)}else{for(let r of[-1,1])s(r*35,0,19,103,19,14199685,null),s(0,r*46,53,13,17,15255718,null);for(let r=-20;r<=20;r++)t(11827286,2*r,12,54,.9,22,2);t(11827286,0,23,54,83,1.2,3),a("UIII",0,17,55.3,15)}}function i6(e,o){let{building:t,box:n,lake:s,tree:a,text:r}=e;if(o==="aston"){for(let l of[-1,1])t(l*32,0,20,64,24,14599572,Zs);t(0,-23,46,18,18,ts,Zs),s(0,10,24,39);for(let l=-2;l<=2;l++)a(-17,9+l*9,7);r("ASTON BOGOR",0,14,-13.6,16);return}let i=o==="hilton",u=i?63:68,c=i?1:22,f=47;t(0,0,f,17,u,i?9663576:ts,null,0,c);for(let l=-2;l<=2;l++)n(i?5521207:4810881,l*f/5,u/2+c,9.2,1.8,u,1);n(l1,0,u+c,0,f+1,5,18.5),r(i?"DoubleTree":"NOVOTEL",0,u+c,9.4,18)}function c6(e,o){let t=m0(e.x,e.z),n=_l(t,o),s=b2(e.id),a=s?.heights?s:null,r=a&&(e.base??ii(a,e.x,e.z)),i=Math.cos(e.angle??0),u=Math.sin(e.angle??0);n.ground=a?(f,l)=>ii(a,e.x+f*i+l*u,e.z-f*u+l*i)-r:()=>0,e.draw(n,e.id);let c=t.finish();return c.name=e.name,c.rotation.y=e.angle,a?M2(c,a,r):A2(c)}var Su={};Ss(Su,{GOAL:()=>of,KICK:()=>co,LOOP:()=>wa,TUNNEL:()=>xa,WHISTLE:()=>Je,ballAt:()=>b1,boardText:()=>ql,cues:()=>va,draw:()=>wu,flares:()=>v1,goals:()=>No,live:()=>Au,manAt:()=>Yl,match:()=>ji,minuteAt:()=>Vl,mood:()=>nf,place:()=>ga,roundTime:()=>ss,scoreAt:()=>jl,seats:()=>$l,sounds:()=>Pu,station:()=>ef,tiers:()=>_0,traffic:()=>Tu});var X5=new Intl.DateTimeFormat("en-u-ca-islamic-civil-nu-latn",{month:"numeric",day:"numeric",timeZone:"Asia/Jakarta"}),Gi=864e5;function $5(e){for(let o=0;o<=7;o++){let t=Object.fromEntries(X5.formatToParts(e+o*Gi).map(n=>[n.type,n.value]));if(t.month==="10"&&t.day==="1")return o}return null}var Z5=["2026-02-17","2027-02-06","2028-01-26","2029-02-13","2030-02-03","2031-01-23","2032-02-11","2033-01-31","2034-02-19","2035-02-08"];function J5(e){let o=Math.floor((e+252e5)/Gi);return Z5.map(t=>o-Date.parse(t)/Gi).find(t=>t>=0&&t<15)??null}function f6(e){return{imlek:J5(e),date:new Date(e+7*36e5).toISOString().slice(5,10),year:new Date(e+7*36e5).getUTCFullYear(),lebaran:$5(e)}}var u6={newyear:(e,o)=>e.date==="12-31"&&o>=18||e.date==="01-01"&&o<1,natal:(e,o)=>e.date==="12-24"&&o>=17||e.date==="12-25"&&o<22,imlek:(e,o)=>e.imlek!==null&&e.imlek<3&&o>=9&&o<22,capgomeh:(e,o)=>e.imlek===14&&o>=15&&o<21,lomba:(e,o)=>e.date==="08-17"&&o>=7&&o<17,mudik:e=>e.lebaran!==null&&e.lebaran>=1,takbiran:(e,o)=>e.lebaran===1&&o>=18.5||e.lebaran===0&&o<1},f1=0,Fl=1,Q5=2,Ll=3,Il={from:[21433,-9474],to:[23865,-10330]};function p6(e){let o=e.axis??e.p,t=o.length-2,n=(o[0]+o[t])/2,s=(o[1]+o[t+1])/2,a=Math.hypot(n,s);if(e.cls>0)return{flow:Math.hypot(n,s+4e3)<15e3?Q5:f1,flip:!1};let r=e.baseDir??e.dir,i=(o[t]-o[0])*r,u=(o[t+1]-o[1])*r,c=(n*i+s*u)/(a*Math.hypot(i,u)||1);if(a>6e3&&c>.35)return{flow:Fl,flip:!1};let[f,l]=Il.from,[p,m]=Il.to,h=Math.hypot(p-f,m-l),v=((n-f)*(p-f)+(s-l)*(m-l))/h,d=((n-f)*(m-l)-(s-l)*(p-f))/h,g=!(e.heights?.[0]>10)&&c<-.35&&e.tracks===3&&e.track===2&&v>0&&v<h&&Math.abs(d)<70;return{flow:g?Fl:f1,flip:g}}var eu=[15921902,2303788,12172993,10104618,3493998,15198436,6975605];function d6(e,o){for(let t=0;t<21;t++){if(t===10||t===11)continue;let n=-30+t*3;e.vehicle(["mpv","car","suv","hatch","mpv"][t%5],n,0,23.4,Math.PI/2,eu[t*3%7]),t%2&&e.box(n,1.93,23.7,Math.PI/2,1.5,.42,1.05,[3829413,12937772,5208645][t%3])}for(let t of[0,1])e.vehicle("busCoach",-14-t*13.5,0,31,0,t?11811119:3107760);for(let t=0;t<5;t++){let n=4+(t-Math.min(1,o%9/2.2))*6.2;e.vehicle("mpv",n,0,28.6,Math.PI,14277333,o%9>1.8)}}var ga=[-3601.47,4134.28,1.66,-2.1715,150,180,60,20,35,"Stadion Utama Gelora Bung Karno",{reach:560,far:4200,detail:1700,view:[-3606,4122,140,32,40,10],portrait:[-3600,4126,150,24,43,8],start:19.5}],_t=Math.PI,lo=2*_t,{sin:kt,cos:eo,min:en,max:Lo,abs:ns,floor:tn,hypot:Fo,exp:tu}=Math,Io=(e,o=0,t=1)=>en(t,Lo(o,e)),Ut=(e,o,t)=>e+(o-e)*t,w1=(e,o)=>(e%o+o)%o,zt=(e,o,t)=>{let n=Io((e-o)/(t-o));return n*n*(3-2*n)},Q0=(e,o,t,n=2,s=2)=>zt(e,o,o+n)*(1-zt(e,t,t+s)),ya=ga[2],Wl=1.83,Qs=.15,wa=180,co=18,Je=127,xa=[-60.6,0],ba=0,Nl=1,Kl=[[18,0,9,0,0],[19.3,0,6,3,-9],[21.4,0,3,9,-27],[23.8,0,4,27,-15],[26,0,7,17,3],[28.4,0,10,28,20],[31,0,10,29,38],[33.4,0,9,2,43],[34.3,"goal",0,-2.2,1.5],[47,1,9,0,0],[48.4,1,6,-3,10],[50.6,1,1,-19,19],[53,1,8,-25,0],[55.6,1,8,-27,-19],[57.6,0,2,-13,-35],[59.8,0,5,-16,-17],[62.2,0,8,-25,6],[64.6,0,8,-24,25],[66.6,0,6,-7,31],[67.8,1,0,2.6,49.6],[71,1,3,14,31],[73.2,1,7,13,13],[75.4,1,10,25,-9],[78,1,10,23,-29],[80,1,9,3,-41],[80.9,"goal",1,2.5,.9],[92,0,9,0,0],[93.2,0,7,6,-9],[95.2,0,2,-9,-25],[97.4,0,1,-26,-12],[99.6,0,5,-16,5],[101.6,0,8,-27,20],[103.8,0,8,-26,34],[105.4,0,6,-10,31],[107,0,10,17,36],[108.6,0,9,3,43],[109.4,"goal",0,2.4,1.9],[121,1,9,0,0],[122.4,1,6,3,8],[124.4,1,5,-14,14],[126.4,1,7,8,10]],No=Kl.filter(e=>e[1]==="goal").map(([e,,o])=>({t:e,team:o})),x1=[18,47,92,121],ss=e=>w1(e,wa);function jl(e){let o=0,t=0;if(e<174)for(let n of No)e>=n.t&&(n.team===ba?o++:t++);return[o,t]}var Vl=e=>e<co||e>=174?0:en(90,tn((e-co)/(Je-co)*90)+1);function ql(e){for(let o of No)if(e>=o.t&&e<o.t+7)return o.team===ba?"GOOOL!":"GOL TAMU";return e<co||e>=160?"SELAMAT DATANG":e<Je?Vl(e)+"'":e<132?"PELUIT AKHIR":"TERIMA KASIH"}var Ol=[[0,-49.5],[-24,-22],[-8,-27],[8,-27],[24,-22],[-14,-6],[0,-11],[14,-6],[-24,13],[0,17],[24,13]],o0=.1,Bo=wa/o0,Kt=25,_o=5,Ui=e=>e<22?[(e<11?-1:1)*(3.3+1.25*(e%11)),3]:[(e-23)*1.25,3],ou=e=>e===0?[-27,46]:e===1?[26,-46]:[-28,45],Di;function ji(){if(Di)return Di;let e=new Float32Array((Bo+1)*Kt*_o),o=new Float32Array((Bo+1)*3),t=Array.from({length:Kt},(m,h)=>Ui(h)),n=t.map(()=>[0,0]),s=[0,0],a=Kl.map(m=>m[1]==="goal"?{t:m[0],goal:!0,x:m[3],y:m[4],z:m[2]===ba?54:-54}:{t:m[0],man:m[1]*11+m[2],x:m[3],z:m[4]}),r=[];for(let m=0;m<=Bo;m++){let h=m*o0,v=a.findLastIndex(A=>A.t<=h),d=a[Lo(0,v)],g=a[en(a.length-1,Lo(0,v)+1)],x=x1.some(A=>h>=A&&h<(No.find(T=>T.t>A)?.t??Je)),b=d===g||h<d.t?0:zt(h,d.t,g.t),w=x?Ut(d.x,g.x,b):0,y=x?Ut(d.z,g.z,b):0;r.push([w,y])}let i=m=>r[Io(Math.round(m/o0),0,Bo)],u=(m,h)=>{let v=tn(m/11),d=m%11,g=v===ba?1:-1;if(h<11.5||h>=160)return h>=160&&h<161+.42*d+(m>21?.2:0)?xa:Ui(m);if(m>=22){if(h>=Je+7)return xa;let[_,k]=i(h+.4);if(m===22)return h<co||h>=Je?[4,6]:[_*.7+7,k*.75-g*4];let B=m===23?1:-1;return[B*35.1,B>0?Io(k,0,48):Io(k,-48,0)]}if(h>=Je)return v===Nl?h<Je+3?[t[m][0],t[m][1]]:xa:h<143?[-19+d*3.2,-59]:xa;let x=No.findLast(_=>h>=_.t),b=x?h-x.t:99,w=No.indexOf(x),y=x1.find(_=>_>h);if(x&&b<6.2&&y!==void 0){if(v===x.team&&d){let[_,k]=ou(w),B=Fo(_-t[m][0],k-t[m][1]);if(d===9)return[_,k];if(d>4||B<46)return[_+2.1*eo(d*.7),k+2.1*kt(d*.7)]}return[t[m][0]*.995,t[m][1]*.995]}let[A,T]=i(h+.5),[P,S]=Ol[d];if(y!==void 0&&(x?b<99&&h>=x.t:h<co))return a.find(k=>k.t===y)?.man===m?[-.3,-g*.5]:[P*.9,d?g*en(S*.9-2,d===9?-11:-3):-g*48];let M=a.findLast(_=>_.t<=h+.5&&!_.goal)?.man<11?ba:Nl,R=M===v?6:-3;if(!d)return[Io(A*.13,-3,3),-g*(49.6-Lo(0,T*g)*.17)];let H=Io(P*(M===v?1:.78)+A*.3+1.4*kt(h*.5+m*2.1),-32,32),C=Io(g*(S+R)+T*.52+1.4*eo(h*.43+m*1.7),-47,47);return[H,C]},c=-1;for(let m=0;m<=Bo;m++){let h=m*o0,[v,d]=i(h),g=x1.some(y=>h>=y&&h<(No.find(A=>A.t>y)?.t??Je)),x=a.findLast(y=>y.t<=h+.6&&!y.goal)?.man??0,b=x<11?11:0,w=1e9;if(c=-1,g)for(let y=b+1;y<b+11;y++){let A=Fo(t[y][0]-v,t[y][1]-d);A<w&&(w=A,c=y)}for(let y=0;y<Kt;y++){let A=t[y],T=n[y];if([s[0],s[1]]=u(y,h),y===c){let k=b?1:-1;s[0]=v*.94+1.2,s[1]=Io(d+k*2.6,-49,49)}if(g||h<co&&h>co-3)for(let k of a){if(k.man!==y)continue;let B=a[a.indexOf(k)+1]?.t??k.t+1,F=Fo(k.x-Ol[y%11][0],k.z)>22?8.5:4.6,U=a[a.indexOf(k)-1],ee=U?.man===y?U.t:k.t-F,q=zt(h,ee,Ut(ee,k.t,.6))*(1-zt(h,B-.4,B+1.6));s[0]=Ut(s[0],k.x,q),s[1]=Ut(s[1],k.z,q)}let P=s[0]-A[0],S=s[1]-A[1],E=Fo(P,S),M=h<co?4.6:h>=Je?5.4:7.6,R=en(M,E*1.7),H=E?P/E*R-T[0]:-T[0],C=E?S/E*R-T[1]:-T[1],_=en(1,9*o0/(Fo(H,C)||1));T[0]+=H*_,T[1]+=C*_}for(let y=0;y<Kt;y++)for(let A=y+1;A<Kt;A++){let T=t[y][0]-t[A][0],P=t[y][1]-t[A][1],S=Fo(T,P)||.01;if(S>1.15||t[y][0]<-56)continue;let E=(1.15-S)/S*.35;t[y][0]+=T*E,t[y][1]+=P*E,t[A][0]-=T*E,t[A][1]-=P*E}for(let y=0;y<Kt;y++){let A=t[y],T=n[y],P=(m*Kt+y)*_o;m&&(A[0]+=T[0]*o0,A[1]+=T[1]*o0);let S=Ui(y),E=zt(h,wa-2,wa-.2);e[P]=Ut(A[0],S[0],E),e[P+1]=Ut(A[1],S[1],E)}}for(let m=0;m<Kt;m++){let h=-_t/2,v=0;for(let g=0;g<=Bo;g++){let x=(g*Kt+m)*_o,b=Lo(0,g-2)*Kt*_o+m*_o,w=en(Bo,g+2)*Kt*_o+m*_o,y=g*o0,A=e[w]-e[b],T=e[w+1]-e[b+1],P=Fo(A,T)/(4*o0),[S,E]=i(y),M=y<11||y>174?-_t/2:y>=Je&&y<143&&m<11?_t/2:Math.atan2(-(E-e[x+1]),S-e[x]);P>.9&&(M=Math.atan2(-T,A));let R=w1(M-h+_t,lo)-_t;g&&(h+=Io(R*.35,-.6,.6)),g&&(v+=Fo(e[x]-e[x-Kt*_o],e[x+1]-e[x-Kt*_o+1])),e[x+2]=h,e[x+3]=v,e[x+4]=P}let d=(Bo*Kt+m)*_o;for(let g=Bo-15;g<=Bo;g++){let x=(g*Kt+m)*_o,b=Math.round((e[d+2]+_t/2)/lo)*lo-_t/2;e[x+2]=Ut(e[x+2],b,(g-Bo+15)/15)}}let f=(m,h,v)=>{let d=Io(Math.round(h/o0),0,Bo),g=(d*Kt+m)*_o;return v[0]=e[g]+.75*eo(e[g+2]),v[1]=e[g+1]-.75*kt(e[g+2]),v},l=[0,0],p=[0,0];for(let m=0;m<=Bo;m++){let h=m*o0,v=m*3,d=a.findLastIndex(A=>A.t<=h),g=a[d],x=a[d+1],b=0,w=.3,y=0;if(g?.goal){let A=h-g.t,T=zt(A,7,10.6);b=Ut(g.x,0,T),y=Ut(g.z+Math.sign(g.z)*.35*zt(A,0,.2),0,T),w=.3+Lo(0,g.y-4.9*A*A)*(A<.8)+5*kt(T*_t)}else if(g){if(f(g.man,h,l),b=l[0],y=l[1],x&&x.man!==g.man){let A=x.goal?[x.x,x.z]:f(x.man,x.t,p),T=Fo(A[0]-g.x,A[1]-g.z),P=Lo(g.t+.25,x.t-Lo(.45,T/(x.goal?24:16)));if(h>P){f(g.man,P,l);let S=(h-P)/(x.t-P);b=Ut(l[0],A[0],S),y=Ut(l[1],A[1],S),w=.3+(x.goal?(x.y-.3)*S:0)+(T>20&&!x.goal?T*.13:.25)*kt(S*_t)}}else if(!x){let A=zt(h,Je,Je+3);b=Ut(b,0,A),y=Ut(y,0,A)}!x&&h>Je&&(b=Ut(8,0,zt(h,Je,Je+3)),y=Ut(10,0,zt(h,Je,Je+3)))}o[v]=b,o[v+1]=w,o[v+2]=y}return Di={men:e,ball:o,plan:a}}var zn=(e,o,t,n)=>{let s=ss(n)/o0,a=en(Bo-1,tn(s)),r=s-a,i=a*o+t;return e[i]+(e[i+o]-e[i])*r};function b1(e,o=new te){let{ball:t}=ji();return o.set(zn(t,3,0,e),zn(t,3,1,e),zn(t,3,2,e))}function Yl(e,o,t={}){let{men:n}=ji(),s=Kt*_o,a=e*_o;return t.x=zn(n,s,a,o),t.z=zn(n,s,a+1,o),t.heading=zn(n,s,a+2,o),t.distance=zn(n,s,a+3,o),t.speed=zn(n,s,a+4,o),t}var _0=[[64,2.38],[66,3.22],[68,4.06],[70,4.92],[72,5.77],[74,6.63],[76,7.47],[78,8.31],[80,9.17],[82,9.77],[84,10.83],[86,11.89],[88,12.94],[90,14],[92,15.06],[94,16.11],[96,17.17],[98,17.77],[99.875,19.06],[101.75,20.38],[103.625,21.67],[105.5,22.97],[107.375,24.27],[109.25,25.56]],E1=28,y1=[5.02,5.3],Xl=e=>{let o=Io(_0.findLastIndex(r=>r[0]<=e),0,_0.length-2),[t,n]=_0[o],[s,a]=_0[o+1];return Ut(n,a,Io((e-t)/(s-t)))};function $l(){let e=[];for(let[o,[t,n]]of _0.entries())for(let s of[0,1]){let a=t+(s?1.45:.55),r=a+E1,i=1440,u=[0];for(let l=1;l<=i;l++){let p=(l-.5)/i*lo;u.push(u[l-1]+Fo(a*kt(p),r*eo(p))*lo/i)}let c=u[i],f=tn(c/.84);for(let l=0,p=0;l<f;l++){let m=o*4096+s*2048+l,h=(l+.3*z(m,1))*c/f;for(;u[p+1]<h;)p++;let v=(p+(h-u[p])/(u[p+1]-u[p]))/i*lo;ns(w1(v/lo*40+.5,1)-.5)*c/40<.8||o<4&&ns(v-_t)<.05||z(m,2)<.03||e.push([a*eo(v),n+.05-ya,r*kt(v),v,(o*2+s)/(_0.length*2-1),z(m,3),z(m,4)])}}return e}var ma={uT:{value:0},uScale:{value:1},uNight:ct.uNight,uSun:ct.uSunCol,uExpose:{value:1},uPixels:{value:400},uFill:{value:1},uJump:{value:0},uArms:{value:0},uWave:{value:0},uWaveOn:{value:0},uTifo:{value:0},uClap:{value:0},uAway:{value:0},uTorch:{value:0},uFlash:{value:.3},uGoal:{value:99},uParty:{value:99},uFlag:{value:0},uSad:{value:0},uOut:{value:-99},uIn:{value:-99},uBall:{value:new te},uPulse:{value:0},uFar:{value:0}},Gl=`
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
`,w0=(e,o,t={})=>Ko({uniforms:{...ma,...t.uniforms},vertexShader:Gl+e,fragmentShader:Gl+o.replace("//END",nu),...Object.fromEntries(Object.entries(t).filter(([n])=>n!=="uniforms"))}),Vi=`
varying vec2 vP;varying vec3 vShirt,vSkin,vHair,vLight;varying float vArm,vItem,vCard;varying vec3 vCardColor;
`,Zl=`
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
`,Jl=Vi+`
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
}`,A1=()=>{let e=new q0;return e.setAttribute("position",new oe([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),e.setIndex([0,1,2,0,2,3]),e},tr=(e,o,t)=>{for(let[n,s,a]of o)e.setAttribute(n,new ro(new Float32Array(a),s));return e.instanceCount=t,e},F0=(e,o,t,n=0)=>{let s=new Se(e,o);return s.name=t,s.frustumCulled=!1,s.renderOrder=n,s};function au(){if(typeof window>"u"){let n=new so(new Uint8Array([200,20,30,255]),1,1);return n.needsUpdate=!0,n}let e=document.createElement("canvas");e.width=512,e.height=64;let o=e.getContext("2d");o.fillStyle="#c80010",o.fillRect(0,0,512,64),o.fillStyle="#fff",o.font="900 58px Arial,Helvetica,sans-serif",o.textAlign="center",o.textBaseline="middle",o.setTransform(1.42,0,0,1,0,0),o.fillText("INDONESIA",256/1.42,33,330);let t=new l0(e);return t.wrapS=Ga,t.generateMipmaps=!1,t.minFilter=Ro,t}function su(){let e=$l(),o=e.map((l,p)=>p).sort((l,p)=>e[l][6]-e[p][6]),t=[],n=[];for(let l of o){let[p,m,h,v,d,g]=e[l];t.push(p,m,h,v),n.push(d,g,z(l,7),v>y1[0]&&v<y1[1]?1:0)}let s=w0(`
attribute vec4 aSeat,aLook;uniform sampler2D uCards;
`+Vi+Zl+`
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
}`,Jl,{uniforms:{uCards:{value:au()}},side:it}),a=o.length,r=F0(tr(A1(),[["aSeat",4,t],["aLook",4,n]],a),s,"Penonton"),i=[],u=[];for(let l=0;l<4200;l++){let p=tn(z(l,31)*e.length),m=e[p];i.push(m[0],m[1],m[2]),u.push(m[3],z(l,32),z(l,33))}let c=new Me;c.setAttribute("position",new oe(i,3)),c.setAttribute("aKind",new oe(u,3));let f=new mn(c,w0(`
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
}`,{transparent:!0,depthWrite:!1,blending:ho}));return f.name="Lampu ponsel",f.frustumCulled=!1,f.renderOrder=4,{m:r,points:f,count:a}}function ru(){let e=[],o=[],t=[],s=[.42,.035,.035],a=[.55,.5,.46],r=[.12,.1,.1],i=(f,l,p)=>{let m=e.length/3;for(let h=0;h<=180;h++){let v=h/180*lo;e.push(f*eo(v),l+.05-ya,(f+E1)*kt(v)),o.push(...p)}return m},u=(f,l)=>{for(let p=0;p<180;p++)t.push(f+p,l+p,f+p+1,f+p+1,l+p,l+p+1)};for(let[f,[l,p]]of _0.entries()){let m=f?_0[f-1][1]:Wl,h=_0[f+1]?.[0]??111,v=f===9||f===17?a:s;u(i(l-.03,m,r),i(l-.03,p,v)),u(i(l-.03,p,v),i(h-.03,p,v))}let c=new Me;return c.setAttribute("position",new oe(e,3)),c.setAttribute("aTone",new oe(o,3)),c.setIndex(t),F0(c,w0(`attribute vec3 aTone;varying vec3 vTone;varying float vU;
void main(){vU=atan(position.z/(length(position.xz)+1.),position.x/(length(position.xz)+1.));vTone=aTone*lit(1.-.012*position.y);
gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,lift(position.y),position.z,1.);}`,`varying vec3 vTone;varying float vU;void main(){gl_FragColor=vec4(vTone*uExpose,1.);
//END
}`,{side:it}),"Tribun")}function iu(){let e=new V0(1,72).rotateX(-_t/2).scale(63.4,1,91.4),o=w0(`varying vec2 vXZ;void main(){vXZ=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,lift(${(Wl-ya).toFixed(3)}),position.z,1.);}`,`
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
}`,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return F0(e,o,"Lapangan",1)}var Cn=e=>28.06+3.41*eo(e)**2,u1=e=>32.19+3.79*eo(e)**2,y0=[];function cu(){let e=[],o=[],t=[],n=(i,u,c,f)=>{let l=e.length/3;for(let p=0;p<=u;p++){let m=p/u*lo;for(let[h,[v,d,g]]of[[0,c(m)],[1,f(m)]])e.push(v*eo(m),g-ya,d*kt(m)),o.push(m,h,i);if(p<u){let h=l+p*2;t.push(h,h+1,h+2,h+2,h+1,h+3)}}};n(1,240,i=>[66.2,96.2,Cn(i)-.2],i=>[66.2,96.2,Cn(i)+1.5]),n(2,240,i=>[66.1,96.1,Cn(i)+2],i=>[66.1,96.1,Cn(i)+3.4]),n(2,240,i=>[67.4,97.4,u1(i)+.25],i=>[69.6,99.6,u1(i)+.3]),n(2,240,i=>[136.4,164.4,Cn(i)+4.1],i=>[136.4,164.4,Cn(i)+5.2]),n(3,120,i=>[135.6,163.6,1.7],i=>[135.6,163.6,Cn(i)+3.4]),n(4,96,i=>[67,97,u1(i)],i=>[92,124,u1(i)+58]),n(5,96,i=>[27,42,2.4],i=>[65.5,95.5,Cn(i)]),n(6,120,i=>[137,165,1.62],i=>[151,179,1.62]);let s=(i,u,c,f)=>{let l=e.length/3;for(let[p,m]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(i+p*c,1.6-ya,u+m*c),o.push(p,m,f);t.push(l,l+2,l+1,l,l+3,l+2)};for(let i=1;i<y0.length;i++){let[u,c]=y0[i-1],[f,l]=y0[i],p=Math.round(Fo(f-u,l-c)/17);for(let m=0;m<p;m++)s(Ut(u,f,(m+.5)/p),Ut(c,l,(m+.5)/p),11,7)}let a=new Me;a.setAttribute("position",new oe(e,3)),a.setAttribute("aKind",new oe(o,3)),a.setIndex(t);let r=w0("attribute vec3 aKind;varying vec3 vK;void main(){vK=aKind;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,lift(position.y),position.z,1.);}",`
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
}`,{transparent:!0,depthWrite:!1,blending:ho,side:it,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return F0(a,r,"Cahaya stadion",3)}var Ql=[[4.36,.17],[3.34,.2],[1.05,.2]];function lu(){let e=new je(1,1,7,2).toNonIndexed(),o=new je(.03,1),t=[],n=[];for(let c=0;c<e.attributes.position.count;c+=3){let f=e.attributes.position,l=f.getY(c)+f.getY(c+1)+f.getY(c+2)>0?1:0;for(let p=0;p<3;p++)t.push(f.getX(c+p)+.5,f.getY(c+p)+.5,0),n.push(l)}let s=o.toNonIndexed().attributes.position;for(let c=0;c<s.count;c++)t.push(s.getX(c),s.getY(c)+.5,0),n.push(2);let a=new q0;a.setAttribute("position",new oe(t,3)),a.setAttribute("aPart",new oe(n,1));let r=[],i=[],u=360;for(let c=0;c<u;c++){let f=z(c,41)*lo,l=65+31*z(c,42)**1.4;f>y1[0]-.04&&f<y1[1]+.04||Ql.some(([p,m])=>ns(f-p)<m+.03)||(r.push(l*eo(f),Xl(l)-ya,(l+E1)*kt(f),f),i.push(z(c,43),z(c,44)))}return tr(a,[["aSeat",4,r],["aKind",2,i]],i.length/2),F0(a,w0(`attribute float aPart;attribute vec4 aSeat;attribute vec2 aKind;varying vec3 vColor;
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
}`,{side:it}),"Bendera")}function fu(){let e=[],o=[],t=[];for(let[r,i]of Ql)for(let f of[0,1]){let l=e.length/3;for(let p=0;p<=18/2;p++)for(let m=0;m<=36;m++){let h=(f+p/9)/2;e.push(r+(m/36*2-1)*i,65.2+(86-65.2)*h,h),o.push(f,m/36)}for(let p=0;p<18/2;p++)for(let m=0;m<36;m++){let h=l+p*37+m;t.push(h,h+1,h+36+1,h+1,h+36+2,h+36+1)}}let a=new Me;return a.setAttribute("position",new oe(e,3)),a.setAttribute("aKind",new oe(o,2)),a.setIndex(t),F0(a,w0(`attribute vec2 aKind;varying vec3 vColor;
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
}`,{side:it}),"Bendera raksasa")}var v1=[3.6,3.72,3.84,3.96,4.08,4.2,3.66,4.02];function uu(){let e=[],o=[];for(let n=0;n<420;n++){let s=n%v1.length,a=v1[s]+.1*(z(n,52)-.5),r=67+8*z(s,53);e.push(r*eo(a),Xl(r)-ya+1.6,(r+E1)*kt(a)),o.push(z(n,54),z(n,55),n<v1.length*3?1:0)}return F0(tr(A1(),[["aFrom",3,e],["aKind",3,o]],420),w0(`attribute vec3 aFrom,aKind;varying vec2 vP;varying vec4 vColor;varying float vSeed;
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
}`,{transparent:!0,depthWrite:!1,side:it,blending:kr,blendSrc:Br,blendDst:_r}),"Asap suar",6)}function pu(){let e=[],o=[];for(let n=0;n<2600;n++){let s=z(n,61)*lo,a=Math.sqrt(z(n,62));e.push(60*a*eo(s),20+12*z(n,63),88*a*kt(s)),o.push(z(n,64),z(n,65))}return F0(tr(A1(),[["aFrom",3,e],["aKind",2,o]],2600),w0(`attribute vec3 aFrom;attribute vec2 aKind;varying vec3 vColor;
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
}`,{side:it}),"Konfeti")}var ef=[-3208,4663],du=[[-3507,4256],[-3490,4280],[-3329,4499],[-3307,4504],[-3303,4526],[-3308,4532],ef];{let e=ga[3]*_t/180,o=eo(e),t=kt(e);for(let[n,s]of du){let a=n-ga[0],r=s-ga[1];y0.push([a*o-r*t,a*t+r*o])}}var b0=22;function hu(){let e=Math.atan2(y0[0][1]/174,y0[0][0]/146),o=[];for(let t of[-1,1]){let n=[];for(let a=0;a<b0-y0.length;a++){let r=e+t*(1-a/(b0-y0.length))*2.7;n.push([146*eo(r),174*kt(r)])}n.push(...y0);let s=0;for(let[a,r]of n.entries())a&&(s+=Fo(r[0]-n[a-1][0],r[1]-n[a-1][1])),o.push(new te(r[0],r[1],s))}return o}function mu(){let e=hu(),o=3200,t=[],n=[],s=[e[b0-1].z,e[2*b0-1].z],a=b0-y0.length;for(let r=0;r<o;r++){let i=r%2,u=r%5===0?1:0,c=e[i*b0+a].z,f=z(r,71);t.push(r%4<2?f*c:c+f*(s[i]-c),i,u,z(r,72)-.5),n.push(z(r,73),z(r,74))}return F0(tr(A1(),[["aAt",4,t],["aKind",2,n]],o),w0(`attribute vec4 aAt;attribute vec2 aKind;
uniform vec3 uRoute[${2*b0}];
`+Vi+Zl+`
void main(){
  int first=aAt.y>.5?${b0}:0;
  float whole=uRoute[first+${b0-1}].z,h=aKind.x,g=aKind.y,back=aAt.z;
  // The front of the stream comes along faster than a single person walks.
  float t=back>.5?uIn:uOut,front=t*34.,speed=1.35+.5*g;
  float start=aAt.x,s=back>.5?start-t*speed:start+t*speed;
  float reach=back>.5?(whole-start)*.6:max(0.,start-uRoute[first+${b0-y0.length}].z)+60.*h;
  float here=t<-50.?0.:smoothstep(0.,14.,front-reach)*(1.-smoothstep(0.,14.,front-reach-34.*(back>.5?11.5:18.+3.*h)));
  here*=smoothstep(0.,4.,s)*smoothstep(0.,6.,whole-s);
  s=clamp(s,0.,whole-.01);
  vec2 a=uRoute[first].xy,b=a;float from=0.,to=1.;
  for(int i=1;i<${b0};i++){vec3 q=uRoute[first+i-1],r=uRoute[first+i];if(s>=q.z&&s<=r.z){a=q.xy;b=r.xy;from=q.z;to=r.z;}}
  vec2 way=normalize(b-a),across=vec2(-way.y,way.x),xz=mix(a,b,(s-from)/(to-from))+across*(aAt.w*8.+(back>.5?1.3:0.));
  vShirt=shirt(h,1.);look(h,g);
  vArm=step(.9,g)*(.6+.4*sin(uT*5.+h*30.));vItem=step(.95,g);vCard=0.;vCardColor=vec3(0.);
  vLight=mix(uSun*.75+.2,vec3(.95,.72,.5)*(.42+.25*h),uNight);
  vec2 p=vec2(position.x*1.06,position.y*2.2);vP=p;
  // Steps show as a sway from foot to foot.
  float step1=s*4.2+h*20.;p.x+=.05*sin(step1)*position.y;
  body(modelViewMatrix*vec4(xz.x,lift(-.13)+.05*abs(sin(step1)),xz.y,1.),p,(1.05+.15*h)*here);
  if(here<=0.)gl_Position=vec4(2.,2.,2.,1.);
}`,Jl,{uniforms:{uRoute:{value:e}},side:it}),"Penonton pulang")}function xu(e){let o=F0(new Me,null,"Papan skor"),t=512,n=208,s=32,a=[],r=[],i=[],u=[],c=(g,x,b,w,y,A,T,P,S)=>{let E=a.length/3;a.push(g[0],b,g[1],x[0],b,x[1],x[0],w,x[1],g[0],w,g[1]),r.push(y,T,A,T,A,P,y,P),i.push(S,S,S,S),u.push(E,E+1,E+2,E,E+2,E+3)},f=s/(n+s);for(let g of[-1,1])c([g*13,g*92.6],[-g*13,g*92.6],17.4,27.6,0,1,f,1,0);for(let g of[-1,1])c([g*37.4,-g*-50],[g*37.4,-g*50],.1,1.35,0,2.6,0,f,1),c([g*30,g*57],[-g*30,g*57],.1,1.35,0,1.6,0,f,1);let l=o.geometry;l.setAttribute("position",new oe(a,3)),l.setAttribute("uv",new oe(r,2)),l.setAttribute("aScroll",new oe(i,1)),l.setIndex(u);let p=typeof window<"u",m=p?document.createElement("canvas"):null,h=new so(new Uint8Array([90,8,16,255]),1,1),v;p&&(m.width=t,m.height=n+s,v=m.getContext("2d"),h=new l0(m),h.colorSpace=hn,h.generateMipmaps=!1,h.minFilter=Ro),h.needsUpdate=!0,o.material=w0(`attribute float aScroll;varying vec2 vUv;varying float vMove;
void main(){vUv=uv;vMove=aScroll;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,mix(lift(position.y),position.y,aScroll),position.z,1.);}`,`uniform sampler2D uMap;varying vec2 vUv;varying float vMove;
void main(){
  // The back of an advertising board carries the same text.
  vec2 q=vUv;if(vMove>.5)q.x=fract((gl_FrontFacing?q.x:-q.x)+uT*.06);
  vec3 c=texture2D(uMap,q).rgb*(gl_FrontFacing||vMove>.5?1.:.0);
  if(vMove>.5)c*=1.+.8*fall(0.,7.,uGoal)*sin(uT*18.);
  gl_FragColor=vec4(c*mix(.8,1.12,uNight)*uExpose,1.);
  //END
}`,{uniforms:{uMap:{value:h}},side:it}),e.add(o);let d="";return g=>{if(!v)return;let[x,b]=jl(g),w=ql(g),y=w[0]==="G"&&tn(g*3)%2,A=x+w+b+(y?"!":"");A!==d&&(d=A,v.fillStyle=y?"#c8101e":"#0b0f1c",v.fillRect(0,0,t,n),v.fillStyle="#c8101e",v.fillRect(0,0,t/2,10),v.fillStyle="#f4f4f0",v.fillRect(t/2,0,t/2,10),v.textAlign="center",v.textBaseline="middle",v.fillStyle="#fff",v.font="800 34px Arial,sans-serif",v.fillText("INDONESIA",118,42,220),v.fillText("TAMU",396,42,200),v.fillStyle="#ffd45e",v.font="900 100px Arial,sans-serif",v.fillText(x,118,108),v.fillText(b,396,108),v.fillText("-",257,100),v.fillStyle="#7dffb0",v.font="800 44px Arial,sans-serif",v.fillText(w,256,180,480),d.length&&!v.led&&(v.led=!0,v.fillStyle="#b80d1b",v.fillRect(0,n,t,s),v.fillStyle="#fff",v.fillRect(0,n+s-5,t,5),v.font="800 23px Arial,sans-serif",v.fillText("AYO INDONESIA  \u2605  SATU SUARA  \u2605",256,n+s/2-1,500)),h.needsUpdate=!0)}}var Wi=new He(.5,.5,1,8),vu=new Ot(.5,2),as=16053488,g1=9279647,er=1910064,p1=13111326,gu=1855428,bu=e=>({box:(o,t,n,s,a,r,i,u=0)=>e.m.shape(tf,o,t,n,s,a,r,i,u,!1,8),shape:(o,t,n,s,a,r,i,u,c=0)=>e.m.shape(o,t,n,s,a,r,i,u,c,!1,8)}),tf=new dt,of=[3.66,2.44,52.5];function Ul(e,o){let[t,n,s]=of,a=Qs;for(let r of[-t,t])e.shape(Wi,as,r,a+n/2,o*s,.2,n,.2),e.box(as,r,a+.05,o*(s+1.1),.07,.07,2.2),e.box(g1,r,a+n/2,o*(s+2.2),.07,n,.07);e.box(as,0,a+n,o*s,2*t+.2,.2,.2),e.box(g1,0,a+.05,o*(s+2.2),2*t,.07,.07),e.box(g1,0,a+n-.05,o*(s+2.2),2*t,.05,.05);for(let r=1;r<12;r++){let i=-t+r*t/6;e.box(14212316,i,a+n/2,o*(s+2.2),.03,n,.03),e.box(14212316,i,a+n-.03,o*(s+1.1),.03,.03,2.2)}for(let r=1;r<5;r++)e.box(14212316,0,a+r*n/5,o*(s+2.2),2*t,.03,.03);for(let r of[-t,t]){for(let i=1;i<5;i++)e.box(14212316,r,a+i*n/5,o*(s+1.1),.03,.03,2.2);for(let i=1;i<4;i++)e.box(14212316,r,a+n/2,o*(s+i*.55),.03,n,.03)}}function yu(e){for(let o=9100+e*53;;o++){let t=Ys(o,0,yo,.5,!1);if(t.ageBand===2&&(t.seed24>>>16&255)>130&&t.scaleY>.98)return t}}function wu(e,o,t){let n=bu(e),s=()=>ss(t.elapsed??0);Ul(n,1),Ul(n,-1);for(let i of[-34,34])for(let u of[-52.5,52.5])n.shape(Wi,as,i,Qs+.75,u,.06,1.5,.06),n.box(p1,i+.24,Qs+1.32,u,.46,.32,.03);for(let i of[-13,13]){n.box(er,-42.2,.28,i,2.4,.24,9),n.box(i<0?p1:gu,-43.2,1.15,i,.14,1.9,9),n.box(12570840,-42.4,2.12,i,1.9,.08,9);for(let u of[-4.5,4.5])n.box(12570840,-42.4,1.15,i+u,1.8,1.9,.08);for(let u=0;u<8;u++)n.box(as,-42.6,.62,i-3.7+u*1.05,.55,.5,.6)}n.box(p1,-61.4,2.9,0,3.6,.3,6);for(let i of[-2.9,2.9])n.box(as,-61.4,1.4,i,3.6,2.8,.25);n.box(er,-63,1.4,0,.3,2.7,5.6),n.box(p1,-51,.08,0,17,.05,2.6);for(let[i,u]of[[40.5,0],[-39.6,-34],[39.6,40],[-12,-60],[12,60]])n.box(er,i,.45,u,1.8,.7,1.8),n.shape(Wi,er,i,1.5,u,.09,1.5,.09),n.box(3752525,i,2.35,u,.4,.4,.95,i*i>u*u?_t/2:0);let a={};for(let i=0;i<Kt;i++){let u=tn(i/11),c=i%11===0&&i<22,f=o(0,0,-_t/2,0,l=>{let p=s();Yl(i,p,a),l.x=a.x,l.z=a.z,l.heading=a.heading;let m=Fo(a.x-xa[0],a.z-xa[1]);l.size=1.55*(p>Je?Io((m-.9)/2,.001,1):1),l.distance=a.speed>.35?1+a.distance/1.55:0,l.clip=a.speed>2?io:qo;let h=No.findLast(g=>p>=g.t),v=h?p-h.t:99,d=i<22&&(v<6.4&&h.team===u||u===ba&&p>=Je&&p<145);l.gesture=d||i===22&&p<co&&p>co-1.5?pe:0,l.weight=d?.7+.3*kt(p*6+i):1,l.y=Qs+(d&&a.speed<1.6?.42*ns(kt(p*6.2+(p>Je?0:i*.9))):0),l.lean=Io(a.speed*.018,0,.14)},!1,yo);f.look=yu(i),f.scale=f.look.scaleY,f.tint=i>21?15258138:c?u?15763992:2404426:u?3106536:14684703}for(let i of[0,1])for(let u=0;u<9;u++){let c=u===8,f=(i?13:-13)-3.7+u*1.05,l=o(c?-39.4:-41.2,c?i?8:-8:f,0,c?ze:0,p=>{let m=s(),h=No.findLast(d=>m>=d.t),v=h&&h.team===i&&m-h.t<9||!i&&m>=Je&&m<142;p.gesture=v?pe:c?ze:u%4===0?Ve:0,p.y=.12+(c?0:.28)+(v?.4*ns(kt(m*6+u)):0),c&&(p.z=(i?8:-8)+2.6*kt(m*lo/30+i),p.distance=20+m,p.heading=eo(m*lo/30+i)>0?-_t/2:_t/2)},!1,c?Rn:yo);l.tint=c?2765116:i?2574479:11541030}for(let i=0;i<26;i++){let u=(i+.5)/26*lo;ns(u-_t)<.1||(o(60.6*eo(u),88.4*kt(u),Math.atan2(-kt(u),eo(u)),Ve,null).tint=15900702)}for(let i=0;i<14;i++){let u=i%2?1:-1,c=(i-6.5)*2.4+(i<7?-5:5);o(c,u*58.6,u*_t/2,bt,null).tint=6272928}for(let i=0;i<6;i++){let u=i%2?1:-1,c=(tn(i/2)-1)*30;o(u*36.2,c,u>0?_t:0,0,null,!1,Tt).tint=16777215}let r=new te;e.actor(i=>{i.m.shape(vu,16777215,0,0,0,.62,.62,.62,0,!1,7)},i=>{b1(s(),r),i.position.set(r.x,r.y+Qs,r.z),i.rotation.set(r.z*1.6,0,-r.x*1.6)})}var Ki=[133,135.2,137.2,138.9,140.3,141.4,142.2,142.9,143.5],Eu=[[20.5,33],[57,77],[94,106]];function nf(e,o=ma){let[t,n,s]=No,a=e>=s.t?e-s.t:e>=t.t?e-t.t:99,r=e>=n.t?e-n.t:99,i=f=>f<0?0:zt(f,0,.35)*(1-zt(f,6,11.5));o.uT.value=e,o.uGoal.value=e>=Je&&e<150?e-Je+.01:a,o.uParty.value=e>=Je?e-Je:e>=s.t?e-s.t:99,o.uJump.value=Lo(i(a),.75*Q0(e,Je,131,.4,1.5),.1*Q0(e,co,126)),o.uAway.value=Lo(i(r),.12),o.uSad.value=Q0(e,n.t,87,.4,4),o.uTifo.value=e<20?1-zt(e,11,14.5):zt(e,170.5,176),o.uArms.value=Q0(e,14,125,3,2)*(1-o.uSad.value);let u=0;for(let f of Ki)e>=f&&(u=tu(-(e-f)*3.4));let c=Ki.find(f=>f>e);c&&e>132&&(u=Lo(u,zt(e,c-.7,c))),o.uClap.value=u,o.uWaveOn.value=0;for(let[f,l]of Eu)o.uWaveOn.value+=Q0(e,f,l,2,2);return o.uWave.value=w1(3.1+e*lo/9,lo),o.uFill.value=e<100?1:1-.95*zt(e,139,161)+.95*zt(e,161,175.5),o.uTorch.value=Lo(Q0(e,143,152,3,6),.35*(e<20?1-zt(e,10,14):zt(e,172,178))),o.uFlash.value=.35+.9*Lo(o.uJump.value*1.2,o.uTifo.value)+.5*Q0(e,co-1,co+3,.5,3),o.uFlag.value=Lo(Q0(e,17,40,3,3),Q0(e,88,125,3,3)),o.uOut.value=e>=138&&e<176?e-138:-99,o.uIn.value=e>=158?e-158:e<8?e+wa-158:-99,o.uPulse.value=a<8||e>=Je&&e<135?kt(e*15):0,o}function Au(e){let o=new ao,t=su(),n=cu(),s=uu(),a=pu(),r=lu(),i=fu(),u=mu(),c=m0(0,0),f=(g,x,b,w,y,A,T)=>c.shape(tf,g,x,b,w,y,A,T,0,!1,8);for(let g of[-1,1]){f(er,0,22.5,g*93.2,27.4,11.4,1);for(let x of[-10,10])f(g1,x,29.6,g*93.6,.35,4,.35);for(let x of[-14.4,14.4])f(2765632,x,22.4,g*93.3,1.6,8,1.4)}let l=c.finish();o.add(ru(),t.m,t.points,iu(),n,r,i,s,a,u,l);let p=xu(o),m=new So,h=t.count,v=Ru(e);t.m.onBeforeRender=g=>{let x=g.getRenderTarget();ma.uPixels.value=(x?x.height:g.getDrawingBufferSize(m).y)/2,ma.uExpose.value=en(1,1.26/g.toneMappingExposure)};let d=()=>{let g=ss(e.elapsed??0),x=nf(g);b1(g,x.uBall.value),s.visible=x.uGoal.value<19,a.visible=x.uParty.value<24,i.visible=x.uFlag.value>.01,u.visible=x.uOut.value>-50||x.uIn.value>-50,p(g)};return d(),{group:o,cue:v,hear:1900,update(){b1(ss(e.elapsed??0),ma.uBall.value)},stage(g,{scale:x,eco:b,height:w}){ma.uScale.value=x,ma.uFar.value=zt(w,380,1300),l.scale.y=x,t.m.geometry.instanceCount=b?tn(h*.6):h,u.geometry.instanceCount=b?1700:3200,d()},glow:g=>1+6*g}}var Mu={flow:Ll,flip:!1},Dl={flow:f1,flip:!1};function Tu(e){if(e.cls>2)return Dl;let o=e.axis??e.p,t=o.length-2,n=(o[0]+o[t])/2,s=(o[1]+o[t+1])/2;return Fo(n-ga[0],s+ga[1])<1500?Mu:Dl}var va=[];{let e=(o,t)=>va.push([o,t]);for(let o=.4;o<wa;o+=3)e(o,o>150&&o<166?"sepi":"riuh");for(let o=2;o<co-3;o+=2.4)e(o,"yel");for(let[o,t]of[[20,33],[49,66],[70,79],[93,107],[122.4,126]])for(let n=o;n<t;n+=2.4)e(n,"tambur");for(let o of x1)e(o-.25,"peluit");for(let o of No)e(o.t+.05,o.team===ba?"gol":"kecewa");e(67.7,"nyaris"),e(No[0].t+3.4,"yel"),e(No[2].t+3.4,"yel"),e(No[2].t+5.8,"yel"),e(Je,"usai"),e(Je+1,"gol");for(let o of Ki)e(o,"tepuk");va.sort((o,t)=>o[0]-t[0])}function Ru(e){let o=0,t=0;return()=>{let n=ss(e.elapsed??0);if((n<o||n-o>1.5)&&(t=va.findIndex(s=>s[0]>=n-(n<o&&n<1?n:0))),o=n,!(t<0||t>=va.length||va[t][0]>n))return va[t++][1]}}function os({ctx:e,bus:o,noise:t,random:n},s,{attack:a=.5,length:r=3.6,bend:i=1,bands:u=[[430,.9,.5],[850,1.2,.32],[1700,1.1,.12]]}={}){let c=e.currentTime+.02;for(let[f,l,p]of u){let m=e.createBufferSource(),h=e.createBiquadFilter(),v=e.createGain();m.buffer=t,m.loop=!0,h.type="bandpass",h.Q.value=l,h.frequency.setValueAtTime(f,c),h.frequency.linearRampToValueAtTime(f*i,c+r),v.gain.setValueAtTime(0,c),v.gain.linearRampToValueAtTime(p*s,c+a),v.gain.setTargetAtTime(0,c+r*.55,r*.16),m.connect(h).connect(v).connect(o),m.start(c,n(0,3)),m.stop(c+r*1.5)}}function d1({note:e,bus:o,random:t},n,s,a=92){e(o,"sine",n,.34,[a*1.4,a,a*.72],.34*s,t(-.3,.3),0,.02),e(o,"sine",n,.05,[420,210],.06*s,0,0,.02)}function Js({ctx:e,bus:o,noise:t,random:n},s,a,r,i){for(let u=0;u<r;u++){let c=e.createBufferSource(),f=e.createBiquadFilter(),l=e.createGain(),p=s+n(0,i);c.buffer=t,f.type="bandpass",f.frequency.value=n(1e3,1900),f.Q.value=1.1,l.gain.setValueAtTime(.16*a,p),l.gain.exponentialRampToValueAtTime(8e-4,p+.11),c.connect(f).connect(l).connect(o),c.start(p,n(0,3.5)),c.stop(p+.12)}}function h1({ctx:e,bus:o,horn:t,note:n,random:s},a,r,i){for(let u=0;u<7;u++){let c=(u%3===2?290:152)*s(.96,1.05),f=s(0,.05),l=s(-.8,.8);for(let[p,m,h]of r)n(o,t,a+p+f,m,[c*h*.95,c*h*1.03,c*h*.95],.02*i,l,l,.2)}}var m1=({ctx:e,bus:o,note:t},n,s,a)=>{for(let[r,i]of[[2820,.05],[2905,.04]]){let u=[];for(let c=0;c<=s*26;c++)u.push(r*(c%2?1.035:.985));t(o,"sine",n,s,u,i*a,0,0,.04)}},Pu={riuh:(e,o)=>os(e,.17*o,{attack:1.1,length:4.4}),sepi:(e,o)=>os(e,.07*o,{attack:1.1,length:4.4,bands:[[380,1,.5],[760,1.2,.25]]}),tambur:(e,o)=>{let t=e.ctx.currentTime+.03;for(let[n,s]of[[0,1],[.3,.7],[.6,1],[.9,.6],[1.05,.6],[1.2,1],[1.8,.9],[2.1,.6]])d1(e,t+n,s*o);Js(e,t+1.8,.6*o,10,.05),Js(e,t+2.1,.6*o,10,.05)},yel:(e,o)=>{let t=e.ctx.currentTime+.03;h1(e,t,[[0,.24,1],[.27,.24,1],[.54,.26,1.19],[.82,.42,1]],1.5*o),os(e,.13*o,{attack:.1,length:1.2});for(let n of[1.3,1.55,1.8,1.95,2.1])d1(e,t+n,.9*o,104),Js(e,t+n,.55*o,8,.04)},gol:(e,o)=>{let t=e.ctx.currentTime+.02;os(e,.85*o,{attack:.22,length:6.5,bend:1.18}),h1(e,t,[[0,1.9,1.35],[1.9,1.4,1.2]],1.7*o);for(let n=0;n<10;n++)d1(e,t+.5+n*.3,.8*o,86+n%2*14);Js(e,t+.8,.5*o,34,3.6);for(let n of[.7,1.5,2.6])for(let s of[466,587])e.note(e.bus,e.horn,t+n,.55,[s*.98,s,s*.99],.03*o,-.5,.4)},kecewa:(e,o)=>{os(e,.4*o,{attack:.3,length:3.2,bend:.6}),h1(e,e.ctx.currentTime+.05,[[0,1.3,.98]],.9*o)},nyaris:(e,o)=>os(e,.5*o,{attack:.35,length:2.8,bend:.72}),peluit:(e,o)=>m1(e,e.ctx.currentTime+.02,.62,o),usai:(e,o)=>{let t=e.ctx.currentTime+.02;m1(e,t,.3,o),m1(e,t+.42,.3,o),m1(e,t+.85,1.1,o)},tepuk:(e,o)=>{let t=e.ctx.currentTime+.02;Js(e,t,1.1*o,44,.07),d1(e,t,1.2*o,74),h1(e,t+.12,[[0,.32,1]],1.3*o)}};var a4={};Ss(a4,{ROPE:()=>fc,ROUND:()=>O0,VESSELS:()=>ir,boatAt:()=>is,depth:()=>vf,draw:()=>Ku,elevation:()=>L0,ground:()=>cc,houses:()=>ur,level:()=>H1,live:()=>t4,mud:()=>mf,pieceAt:()=>Ef,place:()=>_u,rescues:()=>us,sounds:()=>n4,surface:()=>Pa,trips:()=>N0,vesselAt:()=>uc});var nr=[1,1,1],cf=[.045,.065,.09],Oo=[.075,.078,.088],qi=[.04,.042,.048],Ea=[.72,.74,.78],Hu=[.95,.94,.9],Yi=[.72,.035,.03],af=[.92,.92,.9];var sf=[.08,.3,.95],rf=[.9,.06,.07],Cu=[.018,.075,.26],on={mpv:{wx:[1.36,-1.34],r:.31,side:.865,bigGrille:!0,nose:[2.17,.77],tail:[-2.16,.97],st:[[-2.17,.79,.88,.76,.65,"b"],[-2.12,1,1.07,.84,.75,"rg"],[-2.02,1.04,1.61,.86,.72,"q"],[-1.84,1.04,1.67,.865,.72,"g"],[-1.27,1.01,1.7,.865,.72,"p"],[-1.19,1,1.7,.865,.72,"g"],[-.38,.98,1.7,.865,.72,"p"],[-.28,.98,1.7,.865,.72,"g"],[.62,.94,1.64,.865,.69,"ws"],[1.35,.92,1.02,.85,.74,"b"],[1.91,.86,.96,.84,.72,"b"],[2.13,.81,.87,.8,.68,"b"],[2.2,.64,.69,.73,.58]]},car:{wx:[1.36,-1.3],r:.32,side:.88,rail:[-1.5,.3,1.71],nose:[2.16,.7],tail:[-2.14,.86],st:[[-2.16,.72,.8,.7,.56,"b"],[-2.1,.9,.96,.83,.7,"b"],[-2.02,.98,1.08,.87,.72,"rg"],[-1.74,1.01,1.6,.88,.66,"q"],[-1.54,1.01,1.65,.88,.67,"g"],[-.64,.99,1.68,.88,.67,"p"],[-.54,.99,1.68,.88,.67,"g"],[.3,.97,1.67,.88,.66,"p"],[.38,.97,1.66,.88,.66,"g"],[.6,.97,1.62,.88,.65,"ws"],[1.3,.96,1.05,.87,.74,"b"],[1.78,.9,.99,.85,.72,"b"],[2.08,.8,.87,.8,.66,"b"],[2.2,.62,.68,.68,.55]]},hatch:{wx:[1.16,-1.16],r:.29,side:.83,nose:[1.82,.66],tail:[-1.8,.86],st:[[-1.83,.7,.78,.68,.54,"b"],[-1.78,.9,.97,.78,.66,"rg"],[-1.36,.99,1.44,.82,.6,"q"],[-1.16,.97,1.5,.83,.62,"g"],[-.36,.94,1.54,.83,.62,"p"],[-.28,.94,1.54,.83,.62,"g"],[.34,.92,1.5,.83,.61,"ws"],[1.02,.9,.99,.82,.7,"b"],[1.46,.84,.92,.8,.68,"b"],[1.74,.74,.81,.75,.62,"b"],[1.86,.58,.64,.64,.52]]},suv:{wx:[1.46,-1.36],r:.38,side:.94,lift:.1,clad:!0,rail:[-1.6,.3,1.87],nose:[2.34,.86],tail:[-2.3,1.02],st:[[-2.32,.84,.92,.78,.6,"b"],[-2.26,1.06,1.12,.9,.76,"rg"],[-1.92,1.16,1.74,.93,.7,"q"],[-1.66,1.14,1.81,.94,.72,"g"],[-.72,1.11,1.84,.94,.72,"p"],[-.6,1.11,1.84,.94,.72,"g"],[.28,1.08,1.82,.94,.71,"p"],[.38,1.08,1.8,.94,.71,"g"],[.58,1.08,1.77,.94,.7,"ws"],[1.24,1.07,1.17,.93,.82,"b"],[1.86,1.03,1.12,.92,.8,"b"],[2.24,.94,1.02,.87,.74,"b"],[2.38,.72,.8,.76,.62]]},mpvLux:{wx:[1.52,-1.5],r:.34,side:.92,bigGrille:!0,nose:[2.44,.74],tail:[-2.42,1.06],st:[[-2.44,.8,.9,.8,.64,"b"],[-2.4,1.02,1.1,.88,.74,"rg"],[-2.16,1.06,1.8,.91,.72,"q"],[-1.9,1.06,1.88,.92,.75,"g"],[-.76,1.04,1.91,.92,.75,"p"],[-.66,1.04,1.91,.92,.75,"g"],[.5,1.02,1.89,.92,.74,"p"],[.6,1.02,1.88,.92,.74,"g"],[.98,1.02,1.8,.92,.72,"ws"],[1.72,1,1.1,.91,.8,"b"],[2.18,.95,1.03,.89,.76,"b"],[2.4,.84,.92,.84,.7,"b"],[2.48,.6,.68,.76,.62]]},sedan:{wx:[1.44,-1.4],r:.32,side:.91,nose:[2.36,.66],tail:[-2.36,.86],st:[[-2.38,.7,.78,.74,.58,"b"],[-2.32,.88,.95,.84,.7,"b"],[-1.78,.93,1.03,.89,.72,"rg"],[-1.06,.93,1.39,.91,.62,"g"],[-.5,.92,1.45,.91,.64,"p"],[-.4,.92,1.46,.91,.64,"g"],[.22,.9,1.42,.91,.63,"ws"],[1.06,.88,.97,.9,.74,"b"],[1.72,.82,.91,.88,.72,"b"],[2.22,.72,.79,.82,.66,"b"],[2.4,.56,.62,.68,.54]]},evMicro:{wx:[.98,-.98],r:.27,side:.75,blackRoof:!0,nose:[1.46,.78],tail:[-1.46,.92],st:[[-1.48,.72,.8,.62,.5,"b"],[-1.44,.96,1.04,.7,.58,"rg"],[-1.2,1,1.5,.74,.55,"q"],[-.96,.98,1.59,.75,.57,"g"],[.02,.95,1.63,.75,.58,"p"],[.1,.95,1.63,.75,.58,"g"],[.42,.95,1.57,.75,.56,"ws"],[1.08,.94,1.04,.74,.62,"b"],[1.36,.84,.93,.7,.58,"b"],[1.48,.62,.7,.62,.5]]},pickup:{wx:[1.5,-1.36],r:.37,side:.9,lift:.1,clad:!0,nose:[2.4,.86],tail:[-2.46,.86],st:[[-2.48,.96,1,.86,.8,"bed"],[-2.4,1.04,1.08,.9,.84,"bed"],[-.92,1.04,1.08,.9,.84,"b"],[-.84,1.04,1.1,.9,.78,"rg"],[-.66,1.04,1.66,.9,.67,"g"],[-.02,1.04,1.74,.9,.69,"p"],[.08,1.04,1.74,.9,.69,"g"],[.62,1.04,1.7,.9,.68,"ws"],[1.22,1.03,1.12,.89,.78,"b"],[1.9,1,1.08,.88,.76,"b"],[2.3,.92,.99,.84,.7,"b"],[2.44,.72,.78,.74,.6]]},vanCommuter:{wx:[1.56,-1.5],r:.35,side:.94,nose:[2.56,.7],tail:[-2.54,.98],st:[[-2.56,1.1,2.06,.86,.74,"q"],[-2.48,1.14,2.16,.93,.8,"q"],[-2.22,1.14,2.22,.94,.82,"g"],[-1.02,1.13,2.25,.94,.83,"p"],[-.92,1.13,2.25,.94,.83,"g"],[.5,1.12,2.24,.94,.82,"p"],[.62,1.12,2.23,.94,.82,"g"],[1.24,1.12,2.12,.94,.79,"ws"],[2.02,1.1,1.22,.93,.8,"b"],[2.46,.92,1.02,.89,.74,"b"],[2.6,.6,.68,.78,.64]]}};on.taxi={...on.car,rail:null,crown:1.68};on.patwal={...on.sedan,livery:"police",bar:1.46,strobe:4};on.ambulance={...on.vanCommuter,livery:"ambulance",bar:2.18,barX:.95,strobe:5,st:on.vanCommuter.st.map((e,o)=>o===2||o===4?[...e.slice(0,5),"q"]:o===3?[...e.slice(0,5),"q"]:e)};function Xi(e,o,t,n,s){let a=e.index?e.toNonIndexed():e,r=a.attributes.position.count,i=new Float32Array(r*3);a.deleteAttribute("uv");for(let u=0;u<r;u++)i.set(o,u*3);a.setAttribute("color",new ht(i,3));for(let[u,c]of[["aLight",t],["aPaint",n],["aMatId",s]])a.setAttribute(u,new ht(new Float32Array(r).fill(c),1));return a}var zu=(e,[o,t,n,s,a])=>{let r=e.lift||0,i=n-t>.3;return[[o,.2+r,s*.93],[o,.36+r,s*.985],[o,.36+r+(t-.36-r)*.5,s],[o,t,s*.97],i?[o,n-.1,s*.97+(a-s*.97)*.84]:[o,t+(n-t)*.5,(s*.97+a)/2],[o,n-.015,a],[o,n+.035,0]]};function ku(e,o){let t=e.livery?[.9,.91,.91]:nr,n=e.livery?0:1,s=[],a=[],r=[],i=[],u=[],c=(b,w,y,A,[T,P,S])=>{for(let E of A?[[b,w,y],[b,y,A]]:[[b,w,y]])for(let M of E)s.push(...M),a.push(...T),r.push(0),i.push(P),u.push(S)},f=[t,n,0],l=[cf,0,1],p=[Oo,0,4],m=[Cu,0,0],h=e.blackRoof?p:f,v=o?e.st.filter((b,w,y)=>w===0||b[5]!=="g"||y[w-1][5]!=="p"):e.st,d=v.map(b=>zu(e,b)),g=(b,w,y)=>b===0?p:b===1?e.clad&&w!=="x"?e.livery?m:f:e.livery==="police"?m:f:b===2?e.livery==="police"&&y>1.2?m:f:b===3?w==="g"||w==="ws"?l:w==="p"?p:f:b===4?h:w==="ws"||w==="rg"?l:w==="bed"?p:w==="b"?f:h;for(let b=0;b+1<d.length;b++){let w=o&&v[b][5]==="p"?"g":v[b][5],y=v[b][0];for(let A=0;A<6;A++){let T=d[b][A],P=d[b+1][A],S=d[b+1][A+1],E=d[b][A+1],M=g(A,w,y);c(T,P,S,E,M);let R=H=>[H[0],H[1],-H[2]];c(R(T),R(E),R(S),R(P),M)}}for(let[b,w]of[[d[0],-1],[d[d.length-1],1]])for(let y=0;y<6;y++){let A=E=>[E[0],E[1],-E[2]],T=b[y],P=b[y+1],S=y===0?p:f;w>0?c(T,A(T),A(P),P,S):c(T,P,A(P),A(T),S)}let x=new Me;x.setAttribute("position",new oe(s,3)),x.computeVertexNormals(),x=sl(x,.62),x.setAttribute("color",new oe(a,3));for(let[b,w]of[["aLight",r],["aPaint",i],["aMatId",u]])x.setAttribute(b,new oe(w,1));return x}function or(e,o){let t=e.st;for(let n=0;n+1<t.length;n++)if(o<=t[n+1][0]){let s=Math.max(0,(o-t[n][0])/(t[n+1][0]-t[n][0]));return t[n][3]+(t[n+1][3]-t[n][3])*s}return t[t.length-1][3]}function ar(e,o=!0,t=!1){let n=on[e],s=[ku(n,t)],a=n.livery?0:1,{r,wx:i,nose:u,tail:c,side:f}=n,l=n.lift||0,p=(b,w,y,A,T,P,S,E=0,M=0,R=4,H=0)=>{let C=new dt(b,w,y);H&&C.rotateZ(H),s.push(Xi(C.translate(A,T,P),S,E,M,R))},m=u[0]-c[0],h=(u[0]+c[0])/2;p(m*.94,.16,f*1.7,h,.24+l,0,Oo);for(let b of i)for(let w of[-1,1]){let y=or(n,b),A=y+.004,T=o?16:t?6:8,P=E=>w<0?E.rotateY(Math.PI):E,S=(E,M,R,H)=>s.push(Xi(P(E).translate(b,r,w*(A+M)),R,0,0,H));if(!t)S(new V0(r+.075,T,0,Math.PI),.004,Oo,4);else{S(new V0(r,T),.03,qi,2);continue}if(s.push(Xi(new He(r,r,.24,T,1,!0).rotateX(Math.PI/2).translate(b,r,w*(A-.085)),qi,0,0,2)),S(new ri(r*.62,r,T,1),.036,qi,2),o){S(new V0(r*.64,12),.016,Oo,4),S(new ri(r*.56,r*.66,T,1),.04,Ea,3);for(let E=0;E<5;E++){let M=E/5*Math.PI*2;S(new je(r*.58,r*.13).translate(r*.3,0,0).rotateZ(M),.032,Ea,3)}}else S(new V0(r*.64,T),.034,[.5,.52,.55],4)}let v=or(n,u[0]-.1),d=or(n,c[0]+.08),g=e==="vanCommuter"||e==="ambulance";if(e==="mpv"){p(.21,.055,1.44,-2.02,1.65,0,nr,0,1,0);for(let b of[-1,1])p(.12,.46,.12,-2.1,1.16,b*.74,Yi,2,0,0,-.16)}for(let b of[-1,1]){p(.22,.12,.34,u[0]-.08,u[1]+.08,b*(v-.21),Hu,1,0,0,-.18),g?p(.08,.5,.16,c[0]-.02,c[1]+.12,b*(d-.13),Yi,2,0,0):p(.12,.15,.34,c[0]+.04,c[1],b*(d-.2),Yi,2,0,0,.12);let w=n.st.find(S=>S[5]==="ws"),y=w[1]+.1;if(p(.14,.12,.2,w[0]+.34,y,b*(w[3]+.06),n.livery?Oo:nr,0,a,0),!o)continue;let A=n.st.filter(S=>S[5]==="g"||S[5]==="p"),T=[A[0][0],...n.st.filter(S=>S[5]==="p").map(S=>S[0]+.04),w[0]+.45],P=.42+l;e==="mpv"&&T.shift();for(let S of T){let E=n.st.find(M=>M[0]>=S);p(.014,E[1]-P,.008,S,(E[1]+P)/2,b*(or(n,S)-.006),Oo)}for(let S of T.slice(1))p(.17,.035,.035,S-.24,w[1]-.1,b*(or(n,S)-.002),Ea,0,0,3);p(T[T.length-1]-T[0],.02,.012,(T[0]+T[T.length-1])/2,w[1]+.012,b*(f*.97),Ea,0,0,3),n.rail&&p(n.rail[1]-n.rail[0],.045,.045,(n.rail[0]+n.rail[1])/2,n.rail[2]-.01,b*(f*.7),Ea,0,0,3),g||p(.1,.08,.2,u[0]-.02,.4+l,b*(v-.2),[.9,.9,.84],1,0,0)}let x=n.bigGrille?.42:.17;if(p(.06,x,v*1.02,u[0]+.02,u[1]-x/2+.09,0,Oo),p(.06,.12,v*1.2,u[0]+.01,.34+l,0,Oo),o){if(p(.03,.03,v*1.06,u[0]+.05,u[1]+.1,0,Ea,0,0,3),n.bigGrille)for(let b=0;b<4;b++)p(.03,.022,v*.94,u[0]+.05,u[1]-.02-b*.09,0,Ea,0,0,3);p(.03,.11,.42,u[0]+.06,.42+l,0,af,0,0,0)}if(p(.03,.12,.44,c[0]-.035,Math.max(.6+l,c[1]-.16),0,af,0,0,0),p(.08,.14,d*1.6,c[0],.36+l,0,Oo),g&&(p(.02,.62,d*1.35,c[0]-.035,1.66,0,cf,0,0,1),o&&p(.02,1.5,.02,c[0]-.045,1.2,0,Oo)),e==="pickup"){for(let b of[-1,1])p(1.56,.06,.1,-1.66,1.12,b*.8,nr,0,1,0);p(.1,.06,1.6,-2.4,1.12,0,nr,0,1,0)}if(o&&!g&&!n.bar&&e!=="pickup"&&p(.18,.08,.04,n.st.find(b=>b[5]==="g")[0]+.1,n.st.find(b=>b[5]==="g")[2]+.06,0,Oo,0,0,4,-.25),n.crown&&(p(.3,.06,.62,-.18,n.crown+.03,0,Oo),p(.24,.17,.56,-.18,n.crown+.13,0,[1,.92,.7],3,0,0)),n.bar){let b=n.barX??-.2,w=n.bar,y=n.strobe===4?sf:rf;p(.3,.07,1.22,b,w+.06,0,Oo);for(let A of[-1,1])p(.24,.14,.46,b,w+.16,A*.36,y,n.strobe,0,0);if(p(.24,.12,.24,b,w+.15,0,[.9,.92,.94],0,0,0),n.livery==="ambulance")for(let A of[-1,1])p(.16,.12,.34,-2.3,2.26,A*.52,y,5,0,0),p(3.3,.5,.012,-.5,1.64,A*.89,[.5,.58,.62],0,0,1),p(4.4,.13,.012,-.2,.98,A*.946,rf,0,0,0);if(n.livery==="police"){for(let A of[-1,1])p(.06,.07,.2,u[0]+.04,.6,A*.2,sf,4,0,0);p(.02,.6,.02,-1.5,1.35,.3,Oo)}}return al(s)}var Bu=Object.keys(on);function w6(){let e={};for(let o of Bu)e[o]=ar(o,!0),e[`_${o}Box`]=ar(o,!1),e[`_${o}Far`]=ar(o,!1,!0);return e}var Te=3290,Re=4660,_u=[Te,Re,0,0,170,138,60,40,37,"Kampung Pulo, Kampung Melayu",{road:!0,reach:330,far:4200,detail:1500,closure:[170,117],view:[3340,4746,82,36,40,2],portrait:[3334,4742,98,30,42,2],start:15.75,weather:"rain"}],{sin:X,cos:Be,min:Go,max:Vt,hypot:Ra,floor:oo,abs:fs,PI:jt}=Math,Ue=ot.smoothstep,Bn=ot.clamp,_e=ot.lerp,Xo=(e,o)=>(e%o+o)%o,Ma=2107963,E0=16052710,kn=15886875,M1=2701642,Aa=5858412,ic=9069113,hf=2845872,R1=13120043,$i=15774761,O0=150,Ta=-.45,lr=.8;function H1(e){let o=Xo(e,O0),t=.025*X(e*.5);return _e(_e(.2,lr,Ue(o,0,28)),Ta,Ue(o,86,122))+.65*Ue(o,138,O0)+t*Ue(o,20,34)*(1-Ue(o,80,92))}var mf=e=>{let o=Xo(e,O0);return Ue(o,84,92)*(1-Ue(o,136,147))},Fu=[[3173,4800,3163,4825,3184,4867,3144,4868,3138,4814,3144,4788,3160,4778,3198,4772,3283,4775,3299,4768,3328,4721,3325,4684,3314,4649,3278,4618,3232,4571,3197,4520,3170,4492,3148,4462,3124,4417,3099,4400,3110,4380,3128,4380,3160,4428,3257,4549,3322,4619,3345,4648,3363,4685,3366,4701,3365,4737,3357,4759,3350,4770,3334,4787,3311,4795,3269,4802],[3270,5080,3248,5027,3144,4868,3184,4867,3195,4888,3205,4897,3234,4954,3292,5043,3300,5080]],ur=[[3186.5,4725.5,14.75,9.5,1.571,5],[3134.5,4753,15.5,6.5,4.623,5],[3158,4720.5,12,7,-.05,5],[3142.5,4729,17.75,5.5,-1.671,5],[3148,4736.5,16.25,5.25,-1.608,5],[3136,4726,14.75,6,1.571,5],[3128.5,4780,9.75,9.75,1.324,5],[3155,4652,11.75,8.25,1.5,5],[3157,4670.5,14.75,7,1.571,5],[3134.5,4669,16.5,14.75,1.571,5],[3140,4701.5,19.5,6.5,1.571,5],[3164,4702,18.25,5.25,-1.636,5],[3175.5,4697,11.25,7.75,1.571,5],[3186,4710.5,10,8.25,1.571,5],[3192,4669,19.5,12.5,1.601,5],[3167,4668.5,14.75,11.25,-1.518,5],[3177,4649.5,11.5,8.25,.052,5],[3192.5,4653,10.5,8.25,1.63,5],[3167.5,4635,14,10.75,.253,5],[3163,4619,16.5,9,-2.924,5],[3133.5,4625,12.75,7.25,-1.381,5],[3147,4620,13.75,6.5,1.658,5],[3155,4574,14.75,13.75,-1.158,5],[3131.5,4599.5,20,11.25,1.919,5],[3147.5,4552.5,22.75,12.75,-1.163,5],[3200,4603,13.25,8.5,2.001,5],[3164,4553.5,11,9.25,.509,5],[3128.5,4556,12,11.25,.49,5],[3426,4560,25,16.5,.094,5],[3341,4574.5,62,22.5,2.596,5],[3209.5,4567,14.25,11.25,.49,5],[3216.5,4577.5,16,8.75,.461,5],[3199.5,4588,12,7.5,-1.104,5],[3223,4585.5,16.75,9.75,.445,5],[3229,4593.5,17,8.75,.477,5],[3241,4608.5,13.25,11.5,-2.519,5],[3253,4639,13.25,7.25,-1.291,5],[3228.5,4634,15.5,6,-2.87,5],[3221,4620.5,17.75,15.5,-1.194,5],[3220.5,4675.5,13,8.25,1.571,5],[3233.5,4674.5,11.25,7.75,1.571,5],[3205,4675,16,7.75,-1.534,5],[3215,4701,21.25,7.75,-1.599,5],[3204.5,4694.5,13.25,6.75,-1.707,5],[3200,4717.5,11,9.5,-.11,5],[3226.5,4702,22.75,10.75,-1.597,5],[3248.5,4673,18.5,15.25,-3.071,5],[3250,4707.5,26.75,6.5,1.548,5],[3238,4703,23.75,9,1.505,5],[3270,4708,25.5,10,-1.618,5],[3258.5,4707.5,26,6.5,1.571,5],[3263,4659.5,11.5,11.5,.206,5],[3277.5,4658,14.75,6,.282,5],[3293,4653,14.25,7,.083,5],[3297,4669.5,24.75,12,-1.449,5],[3286,4672,13,7.25,-1.434,5],[3296,4703.5,19.5,7.75,1.571,5],[3306.5,4702.5,14.25,7,1.571,5],[3356.5,4616.5,63,23.5,2.581,5],[3423.5,4601.5,18.25,7.75,.132,5],[3410,4573,16.25,9,-1.423,5],[3421,4593.5,21.5,7.25,.137,5],[3418.5,4735.5,62,13.5,-1.299,5],[3393.5,4698,13,6.75,1.851,5],[3395.5,4673.5,26,13,.324,5],[3406.5,4693,23.25,17.75,-1.28,5],[3390,4665,32.25,5,-2.845,5],[3391.5,4733.5,16.75,6.75,-2.855,5],[3414,4777.5,14,8.75,-1.261,5],[3428,4769,17,5.5,.286,5],[3394,4740.5,15,6.75,-2.86,5],[3407.5,4742.5,54,8.75,-1.292,5],[3298,4724,13.75,6,0,5],[3302,4732.5,14.25,6.5,3.1,5],[3288.5,4745,12.5,7,1.571,5],[3276.5,4735.5,17.5,8.25,-1.467,5],[3248,4744,25.5,9.5,1.633,5],[3235.5,4725.5,13,7.75,1.571,5],[3218,4727,24,5.25,3.018,5],[3222,4719.5,18.25,6.5,-.132,5],[3224.5,4736.5,14.5,8.25,-.123,5],[3200.5,4729,10.5,8.25,1.571,5],[3209.5,4751.5,14.75,7.5,-1.857,5],[3200.5,4750,10,8.5,1.384,5],[3235.5,4747.5,18.25,6.5,1.571,5],[3220.5,4753,12,10.75,-.05,5],[3154,4756.5,26,12,2.981,6],[3283,4708,24.25,13,1.546,6],[3356.5,4558,14.75,11,-2.073,9],[3316.5,4553.5,17.75,7.5,3.41,9],[3294,4547.5,19.75,12.25,-1.104,9],[3387,4651.5,23.5,20.75,3.402,21]],Iu=[[3125.6,4420,3156.8,4420,3118,4396,3144,4389,3110,4368,3132,4359,3096,4319,3121,4315,3081,4297,3107,4284,3061,4281,3076,4261,3036,4273,3043,4252,3002,4269,3001,4249,2967,4276,2958,4266,2946,4298,2925,4298,2938,4322,2909,4325,2939,4341,2907,4338,2964,4385,2938,4385,2968,4401,2943,4405,2966,4426,2941,4422,2960,4444,2936,4435,2935,4476,2926,4447],[3230.3,5e3,3264,5e3,3248,5027,3282,5028,3258,5045,3293,5045,3267,5062,3297,5071,3268,5100,3298,5100,3269,5168,3300,5168,3270,5235,3302,5241,3259,5265,3284,5276,3217,5319,3236,5333,3174,5356,3194,5378,3133,5418,3155,5426,3118,5448,3137,5452,3109,5485,3128,5486,3117,5511,3138,5513,3143,5546,3166,5546,3209,5587,3235,5583]],to=1.5,nn=3096,an=4420,fo=246,I0=390,rs=6;function Lu(e,o){let t=1e9,n=!1;for(let s of Fu)for(let a=0,r=s.length-2;a<s.length;r=a,a+=2){let i=s[r],u=s[r+1],c=s[a]-i,f=s[a+1]-u,l=Bn(((e-i)*c+(o-u)*f)/(c*c+f*f),0,1);t=Go(t,(e-i-c*l)**2+(o-u-f*l)**2),s[a+1]>o!=u>o&&e<(i-s[a])*(o-s[a+1])/(u-s[a+1])+s[a]&&(n=!n)}return(n?-1:1)*Math.sqrt(t)}function lf(e,o){let t=oo(e),n=oo(o),s=e-t,a=o-n,r=s*s*(3-2*s),i=a*a*(3-2*a),u=(c,f)=>z(c*157+f*3571,7);return _e(_e(u(t,n),u(t+1,n),r),_e(u(t,n+1),u(t+1,n+1),r),i)}var Zi=(e,o,t,n,s,a,r,i)=>1-Ue(Ra((e-t)/s,(o-n)/a),r,i),fr=e=>Ue(e,4432,4505)*(1-Ue(e,4784,4824));function Nu(e,o,t){if(t<2.5)return-.55+Vt(t,-12)*.12+.55*Ue(t,0,2.5);let n=lf(e*.11,o*.11)*.7+lf(e*.31+40,o*.31)*.3-.5,s=Go(2,(o>4785&&e>3165?.25:.062)*(t-2.5))+.34*n;return s=_e(s,.07+.16*n,Zi(e,o,3243,4700,90,80,.8,1.14)),s=_e(s,.17+.42*Ue(e,3350,3432)+.25*n,Zi(e,o,3390,4648,47,46,.75,1.15)),s+1.7*Zi(e,o,3394,4774,40,33,.8,1.12)}var Ji;function cc(){if(Ji)return Ji;let e=[],o=Math.ceil(fo*to/rs)+2,t=Math.ceil(I0*to/rs)+2;for(let a=0;a<t;a++)for(let r=0;r<o;r++)e.push(Lu(nn+r*rs,an+a*rs));let n=new Float32Array(fo*I0),s=new Float32Array(fo*I0).fill(6);for(let a=0;a<I0;a++)for(let r=0;r<fo;r++){let i=r*to/rs,u=a*to/rs,c=oo(i),f=oo(u),l=f*o+c,p=_e(_e(e[l],e[l+1],i-c),_e(e[l+o],e[l+o+1],i-c),u-f);n[a*fo+r]=Nu(nn+r*to,an+a*to,p)}for(let[a,r,i,u,c]of ur){let f=Ra(i,u)/2+6,l=Be(c),p=X(c);for(let m=Vt(0,oo((r-f-an)/to));m<Go(I0,(r+f-an)/to);m++)for(let h=Vt(0,oo((a-f-nn)/to));h<Go(fo,(a+f-nn)/to);h++){let v=nn+h*to-a,d=an+m*to-r,g=fs(v*l-d*p)-i/2,x=fs(v*p+d*l)-u/2,b=Ra(Vt(g,0),Vt(x,0))+Go(Vt(g,x),0);s[m*fo+h]=Go(s[m*fo+h],b)}}return Ji={height:n,wall:s}}function L0(e,o){let{height:t}=cc(),n=Bn((e-nn)/to,0,fo-1.001),s=Bn((o-an)/to,0,I0-1.001),a=oo(n),r=oo(s),i=r*fo+a;return _e(_e(t[i],t[i+1],n-a),_e(t[i+fo],t[i+fo+1],n-a),s-r)}var lc=1.32,xf=()=>lc+.36*ct.uFlood.value,vf=(e,o,t)=>_e(Ta,H1(t),fr(o))-L0(e,o);function Pa(e,o,t){let n=_e(Ta,H1(t),fr(o)),s=L0(e,o);return xf()+Vt(n-Vt(0,s)*(1-Ue(n-s,.15,.6)),Go(s,0))}function $o(e,o=.5,t=!1){let n=new xn(e.map(([i,u,c=0])=>new te(i,c,u)),t,"catmullrom",o),s=n.getLength(),a=Math.ceil(s*1.5),r=n.getSpacedPoints(a);return{length:s,at(i,u){let c=Bn(i/s,0,1)*a,f=Go(a-1,oo(c)),l=c-f,p=t?y=>r[Xo(y,a)]:y=>r[Bn(y,0,a)],m=r[f],h=r[f+1],v=p(f-2),d=p(f+3);u.x=_e(m.x,h.x,l),u.z=_e(m.z,h.z,l),u.y=_e(m.y,h.y,l);let g=p(f-1),x=p(f+2),b=_e(h.x-v.x+m.x-g.x,d.x-m.x+x.x-h.x,l),w=_e(h.z-v.z+m.z-g.z,d.z-m.z+x.z-h.z,l);return u.heading=Math.atan2(-w,b),u}}}var Ou=$o([[3352.8,4756.4],[3345,4745.5],[3332,4739.5],[3320,4738],[3314.4,4730.6]]),Gu=$o([[3352.8,4756.4],[3345,4745.5],[3337,4726],[3325,4709.5],[3315.6,4702.5]]),Uu=$o([[3342.6,4768.4],[3330,4750],[3324,4727],[3319,4704],[3313,4690.5],[3301,4685.2],[3280,4685],[3249,4684.8]]),ff=$o([[3347,4672],[3337,4654],[3318,4630],[3288,4600],[3262,4572]]),N0=[[[4,17,33,46,Ou],[66,79,92,105,Gu]],[[9,34,52,75,Uu]],[[4,34,39,69,ff],[77,107,112,142,ff]]],P1=3.4;function is(e,o,t={}){let n=Xo(o,O0),s=N0[e],a=s.findLastIndex(h=>n>=h[0]-P1),r=a<0;r&&(a=0);let[i,u,c,f,l]=s[a],p=n<c?Ue(n,i,u):1-Ue(n,c,f);l.at(l.length*p,t);let m=r?0:Ue(n,i-P1,i)+Ue(n,c-P1,c);return t.heading+=jt*(1+m),t.going=n<c?n>i&&n<u?1:0:n<f?1:0,t.speed=t.going?l.length*6/(n<c?u-i:f-c)*(p*(1-p)):0,t.y=Pa(t.x,t.z,o)+.05*X(o*1.7+e*2),t}var gf=[[3345.5,4697,8.5,9,-.19,0],null,[3309.5,4777,8,5,.12,1],[3331,4776.5,6.5,4,-.14,4]],ir=N0.length+gf.length,fc=[[3311.6,4719],[3365.6,4719]],ls=4;function uc(e,o,t={}){if(e<N0.length)return is(e,o,t);if(e===ls){let n=Xo(o,O0),s=(r,i)=>Ue(n,r,i),a=s(28,42)-s(46,60)+.55*(s(106,120)-s(124,138));t.x=_e(3360,3318.6,a),t.z=fc[0][1]+.25*X(o*.7),t.heading=.04*X(o*.5),t.speed=n>28&&n<42||n>46&&n<60||n>106&&n<120||n>124&&n<138?1.4:0}else{let[n,s,a,r,i,u]=gf[e-N0.length],c=o*i+u;t.x=n+a*Be(c),t.z=s+r*X(c),t.heading=Math.atan2(-r*Be(c)*i,-a*X(c)*i),t.speed=fs(i)*Ra(a*X(c),r*Be(c))}return t.going=t.speed>.1?1:0,t.y=Pa(t.x,t.z,o)+.04*X(o*1.5+e*2),t}var nc=1.25,sr=1.18,Qi=[[.75,.42],[.75,-.42],[-.35,.45],[-.35,-.45],[-1.1,-.35]];function rr(e,o,t,n){n.x=e.x+(Be(e.heading)*o+X(e.heading)*t)*nc-Te,n.z=e.z+(Be(e.heading)*t-X(e.heading)*o)*nc-Re,n.y=Vt(0,e.y-.02)}var us=[{house:[3302,4732.5],boat:0,trip:0,ladder:[3309.3,4732.2],count:4,end:[3379,4763]},{house:[3306.5,4702.5],boat:0,trip:1,ladder:[3310.4,4702.5],count:3,end:[3386,4764.5]},{house:[3248.5,4673],boat:1,trip:0,ladder:[3249.2,4680.9],count:5,end:[3377,4768]}],cr=[[3356.2,4757,3364.6,4758.2],[3346.4,4769.4,3358,4771.4]],Du=us.map(({boat:e,end:o},t)=>{let[,,n,s]=cr[e];return $o([[cr[e][0],cr[e][1],2.5],[n-1,s,2.5],[n+1.6,s+.3,1.2],[n+7.6,s+.8,1.2],[n+10.5,s+1,.06],[...o,.06]],.2)}),bf=[{way:$o([[3325,4617],[3336,4631],[3353,4657],[3369,4681],[3375.6,4704],[3374.4,4724],[3371.6,4744],[3373.5,4752],[3378,4757],[3381,4761.5]]),y:1.2,slots:16,speed:.62,side:1.1},{way:$o([[3315.5,4746],[3312.5,4754.5],[3301,4759.6],[3289,4766],[3274,4769.4],[3230,4768.8],[3166,4767.6],[3151,4776],[3135,4791]]),y:1.2,slots:16,speed:.55,side:-1.2},{way:$o([[3236,4685],[3208,4685.2],[3170,4686],[3128,4687.2]]),y:.92,slots:4,speed:.5,side:.8}],Ye={};function ac(e,o,t,n){let s=e.way.length,a=Xo(o*s/e.slots+1.5*z(o,e.slots)+t*e.speed,s);e.way.at(a,n),n.size=Bn(Go(a,s-a)/3,.001,1);let r=e.side*(o%2?1:-.6)+.5*X(t*.2+o);return n.x+=X(n.heading)*r,n.z+=Be(n.heading)*r,n}var uf=(e,o,t,n,s=.92)=>Vt(n+.24*(1-Ue(L0(e,o),.72,1)),Pa(e,o,t)-s),yf=(e,o)=>o%4===1?"cart":o%4===3?"tube":"walk";function ec(e,o,t,n,s,a,r,i=0,u=0){let c=ar(o,!1,!1),f=c.attributes.position,l=c.attributes.color,p=c.attributes.aPaint,m=new Ct().makeRotationFromEuler(new zs(u,a,i,"YZX")),h=new te,v=new Ie(r),{m:d}=e,g=d.next;for(let x=0;x<f.count;x++)h.fromBufferAttribute(f,x).applyMatrix4(m),d.c.fromBufferAttribute(l,x),p.getX(x)===1&&d.c.multiply(v),d.vertex(h.x+t-Te,h.y+n,h.z+s-Re);if(c.index)for(let x of c.index.array)d.indices.push(g+x);else for(let x=0;x<f.count;x++)d.indices.push(g+x);c.dispose()}var sn=new Ot(.5,1),Ft=new He(.5,.5,1,14),cs=new He(.5,.5,1,14).rotateX(jt/2),pf=new Ot(.5,0),wf=new Me().setAttribute("position",new oe([-.5,0,.5,.5,0,.5,.5,1,0,-.5,0,.5,.5,1,0,-.5,1,0,.5,0,-.5,-.5,0,-.5,-.5,1,0,.5,0,-.5,-.5,1,0,.5,1,0,-.5,0,-.5,-.5,0,.5,-.5,1,0,.5,0,.5,.5,0,-.5,.5,1,0],3));function Wu(e,o,t){for(let n of[-.62,.62])o(cs,1382170,n,.3,0,.6,.6,.12);e(t,.05,.62,0,.95,.26,.26),e(Ma,-.35,.84,0,.72,.12,.27),e(t,.52,.72,0,.2,.5,.3),e(Aa,.62,1.05,0,.08,.1,.66),e(t,-.68,.72,0,.3,.14,.22)}function tc(e,o,t,n,s,a,r,i){let u=e.frame(o-Te,t-Re,n),c=(f,l,p,m,h,v,d)=>e.shape(wf,f,o-Te+Be(n)*l+X(n)*m,p,t-Re-X(n)*l+Be(n)*m,h,v,d,n);u(10133658,0,.06,0,s+.4,.1,a+.4),c(r,0,1.75,0,s+.5,1.25,a+.7);for(let f of[-1,1]){u(r,0,.95,f*a/2,s,1.7,.08),u(i,0,1.72,f*(a/2+.33),s+.5,.16,.05);for(let l of[-.25,.25])u(14675698,l*s,1.15,f*(a/2+.05),s*.17,.62,.04)}u(r,-s/2,.95,0,.08,1.7,a),u(2764595,s/2-.5,.95,0,.06,1.7,a*.94);for(let f of[-1,1])u(r,s/2,.95,f*a*.36,.08,1.7,a*.28);e.light(16768926,o-Te+Be(n)*(s/2-.4),1.95,t-Re-X(n)*(s/2-.4),.35,.2,.35)}function Ku(e,o,t){let{box:n,shape:s,light:a}=e,r=()=>t.elapsed??0,i=(E,M,R)=>e.frame(E-Te,M-Re,R),u=(E,M,R,H,C,_,k,B,F=0)=>s(E,M,R-Te,H,C-Re,_,k,B,F),c=(E,M,R,H)=>e.beam(E,[M[0]-Te,M[1],M[2]-Re],[R[0]-Te,R[1],R[2]-Re],H),f=(E,M,R,H,C,_,k)=>e.text(E,M-Te,R,H-Re,C,_,k);for(let[E,M,R,H,C,_,k]of[["mpv",3288,4771.6,.35,14210767,.02,.05],["hatch",3252,4771.6,.12,11875628,-.05,.02],["car",3206,4766.2,3.2,3104662,.03,-.04],["suv",3309.4,4751,1.1,2304045,.04,.03],["mpv",3222,4683.2,.06,9278618,-.03,.04],["hatch",3168,4688,3.05,14725178,0,.02],["car",3346,4641.5,-.95,15329247,.03,.03],["mpv",3372.4,4692,-1.25,8072490,-.03,.02],["sedan",3413,4637,-1.85,13620182,0,0],["mpv",3417.5,4651,-1.83,3820124,0,0],["pickup",3412.5,4660.5,-1.95,14209728,.02,0]])ec(e,E,M,M>3400?1.2:1.16,R,H,C,_,k);for(let E=0;E<11;E++){let[M,R,H]=E<6?[3190+E*2.3,4682.9,1.2]:[3297-(E-6)*2.1,4762.6+(E-6)*1.15,.9],C=H+.5*(z(E,3)-.5),_=i(M,R,C),k=E%4===2;Wu((B,F,U,ee,q,G,me)=>_(B,F,(k?.55:1)*U+1.05,ee+(k?U*.7:0),q,G,me),(B,F,U,ee,q,G,me,W)=>u(B,F,M+Be(C)*U+X(C)*q,(k?.55:1)*ee+1.05,R-X(C)*U+Be(C)*q,G,me*(k?.6:1),W,C),[R1,2051983,2369580,E0][E%4])}for(let[E,M,R,H]of cr){let C=Math.atan2(-(H-M),R-E),_=Ra(R-E,H-M),k=i((E+R)/2,(M+H)/2,C);k(10976332,0,2.42,0,_,.12,1.9);for(let B=0;B<_;B+=.8)k(8215093,B-_/2+.4,2.5,0,.08,.05,1.9);for(let B=0;B<=_;B+=_/3)for(let F of[-1,1])u(Ft,hf,E+Be(C)*B+X(C)*F*.62,1.9,M-X(C)*B+Be(C)*F*.62,.58,.88,.58),k(ic,B-_/2,1.8,F*1,.1,3.2,.1);for(let B of[-1,1])k(kn,0,3.4,B,_,.06,.06);for(let B=0;B<4;B++)k(9069113,_/2+.25+B*.35,2.25-B*.29,0,.36,.12,1.7)}let l=$o([[3372.5,4741.5],[3366,4742.4],[3362.4,4747],[3361.6,4756],[3357.4,4770],[3352.4,4784],[3347.5,4794]],.3);for(let E=0;E<l.length/.78;E++)for(let M=0;M<4;M++){if(l.at((E+.5*(M%2))*.78,Ye),M>1&&cr.some(([,,H,C])=>Ra(Ye.x-H+2,Ye.z-C+.3)<1.5))continue;let R=M<2?[.45,-.35][M]:0;u(sn,[13616290,12563086,14208946][(E+M)%3],Ye.x+X(Ye.heading)*R,1+M*.3+(M>0?.05:0),Ye.z+Be(Ye.heading)*R,.92,.42,.6,Ye.heading+.2*(z(E,M)-.5))}let p=(E,M,R,H)=>{for(let C=1;C<E.length;C++){let[_,k]=[E[C-1],E[C]],B=8,F=U=>[_e(_[0],k[0],U),_e(_[1],k[1],U)-M*4*U*(1-U),_e(_[2],k[2],U)];for(let U=0;U<B;U++)if(c(R,F(U/B),F((U+1)/B),H),M>.3&&U){let[ee,q,G]=F(U/B);u(sn,U%2?kn:E0,ee,q-.22,G,.34,.5,.34)}}for(let[C,_,k]of E)u(Ft,10187846,C,_/2+.3,k,.24,_+.6,.24),u(Ft,kn,C,_-.5,k,.3,.5,.3)};p(fc.map(([E,M])=>[E,5.9,M]),.7,15326382,.1),p([[3368.3,2.95,4689],[3370.6,2.95,4700],[3370.9,2.95,4712],[3369.8,2.95,4726]],.14,15777866,.09),tc(e,3383,4756,-.32,7.6,5.2,kn,E0),tc(e,3394.5,4756.5,-jt/2-.1,8.6,5.4,4159656,E0),tc(e,3398.5,4770.5,jt-.3,8,5.4,15328468,13120043),f("POSKO PENGUNGSIAN",3381.4,3.2,4761.1,6.4,.2,"#c84a12");for(let E of[-1,1]){let[M,R]=[3381.4+E*3.3*Be(.2),4761-E*3.3*X(.2)];u(Ft,Aa,M,1.9,R,.1,3.8,.1)}let m=[3386,4776.5],h=.22,v=i(...m,h),d=(E,M)=>[m[0]+Be(h)*E+X(h)*M,m[1]-X(h)*E+Be(h)*M];v(9278348,0,.06,0,10.4,.1,6.2),u(wf,2981227,d(0,-1.5)[0],2.8,d(0,-1.5)[1],10.6,.9,3.6,h);for(let E of[-5,0,5])for(let M of[-3.1,.1]){let[R,H]=d(E,M);u(Ft,E0,R,1.4,H,.1,2.8,.1)}v(12159575,0,.9,-1.9,9,.1,1),v(14272416,-1,.86,1.9,7.4,.1,.9);for(let E=0;E<4;E++){let[M,R]=d(-3.2+E*2.1,.95);u(Ft,3882820,M,.35,R,.8,.6,.8),u(Ft,12107458,M,.95,R,1.1,.7,1.1),u(Ft,[15920346,13205807,15920346,10111522][E],M,1.29,R,.96,.04,.96),a(5941503,M-Te,.63,R-Re,.72,.06,.72)}for(let E=0;E<9;E++){let[M,R]=d(-4+E,-1.9);u(E%3?sn:Ft,[14209725,12999208,7246912][E%3],M,1.1,R,.5,.34,.5)}for(let E=0;E<7;E++){let[M,R]=d(-4+E*.95,1.9);u(Ft,E0,M,.98,R,.4,.14,.4)}for(let E=0;E<4;E++){let[M,R]=d(4.5,-1.6+E*.6);u(Ft,4889422,M,.42,R,.42,.72,.42)}f("DAPUR UMUM",d(0,.34)[0],2.75,d(0,.34)[1],5.6,h,"#1f6b5b");for(let E of[-2.6,2.6]){let[M,R]=d(E,0);a(16769702,M-Te,2.7,R-Re,.9,.1,.16)}u(Ft,kn,3376.4,1.15,4783.6,2,2.1,2),u(Ft,14277074,3376.4,2.25,4783.6,.7,.2,.7);for(let E=0;E<16;E++)i(3393.6+E%4*.95,4783+oo(E/8)*.95,.1*(E%3-1))(E%5===2?E0:[12159575,10975562][E%2],0,.42+oo(E/4)%2*.68,0,.86,.66,.86);for(let[E,M,R]of[[3375.4,4773.5,3833e3],[3375.6,4778.2,12077115],[3391.2,4766.2,5081685]])i(E,M,.3)(R,0,.07,0,3.4,.06,2.4),i(E+1,M-.6,.5)(12937772,0,.3,0,.7,.42,.45);for(let[E,M]of[[3388.4,4764.8],[3378.4,4772],[3391.6,4779.6],[3367.4,4764.8],[3359.4,4786]]){let R=E<3372?1.1:0;u(Ft,Aa,E,R+2.4,M,.12,4.8,.12),i(E,M,.6)(Ma,0,R+4.85,0,1.5,.16,.4);for(let H of[-1,1])a(16773320,E-Te+H*.45,R+4.74,M-Re-H*.3,.5,.1,.36)}ec(e,"ambulance",3363.8,1.2,4775.4,1.88,16777215),ec(e,"patwal",3355.8,1.2,4792.4,1.7,16777215);let g=i(3368.4,4748.6,1.38);g(R1,2.5,2.25,0,1.8,1.9,2.2),g(1318954,3.35,2.6,0,.14,.8,1.9),g(1318954,2.6,2.65,0,.9,.6,2.24),g(Ma,0,1.55,0,6.4,.3,1.9),g(R1,-.9,2,0,4.6,.8,2.2),g(E0,-.9,2.02,0,4.64,.16,2.24),g(Aa,-1.7,2.9,0,2.2,1,1.5),g($i,.3,2.85,0,1.2,.9,1.3);for(let E of[2.3,-1.9])for(let M of[-.95,.95]){let[R,H]=[3368.4+Be(1.38)*E+X(1.38)*M,4748.6-X(1.38)*E+Be(1.38)*M];u(cs,1382170,R,1.66,H,.92,.92,.34,1.38),u(cs,10134440,R,1.66,H,.42,.42,.4,1.38)}let x=[[[3367.2,2.9,4746],[3367.6,2.2,4742],[3368.8,1.5,4738.6],[3368,1.35,4732]],[[3368.3,2.9,4746.6],[3370.2,2.1,4742],[3371.4,1.5,4737],[3372,1.35,4730]]];for(let E of x)for(let M=1;M<E.length;M++)c(3112900,E[M-1],E[M],.17);c(Aa,[3367.4,3.3,4749.6],[3365.2,4,4748.4],.14),c(kn,[3365.2,4,4748.4],[3364.3,4.25,4747.9],.2);let b=(E,M,R,H,C,_=4.6)=>{let k=i(E,M,R);for(let B of[-1,1])k(Aa,B*_*.42,2.2,0,.12,2.4,.12);k(+("0x"+C.slice(1)),0,3.1,0,_,_*.24,.12),f(H,E+X(R)*.08,3.1,M+Be(R)*.08,_*.96,R,C);for(let B=-2;B<=2;B++)k(B%2?E0:kn,B*1.1,1.72,.5,1.1,.3,.14),B%2&&k(Ma,B*1.1,1.4,.5,.1,.7,.5)};b(3355.5,4785.5,.62,"BANJIR","#c8322b",5),b(3446.6,4767.4,.35,"BANJIR","#c8322b",5),b(3437,4765.4,.35,"JALAN DITUTUP","#1d3f6e",5),b(3150.5,4771,.9,"BANJIR","#c8322b",5);let w=$o([[3447,4738],[3434.6,4693],[3424.6,4656],[3419,4636],[3411.4,4633.4],[3408.6,4641],[3414.6,4662],[3424.6,4699],[3436,4740],[3443,4746]],.5,!0),y=(E,M)=>w.at(Xo(E*3.1+30,w.length),M);e.actor(E=>{E.box(5530429,2.5,1.75,0,1.7,1.7,2.3),E.box(1318954,3.32,2.1,0,.12,.7,1.9),E.box(1318954,2.6,2.1,0,.8,.56,2.34),E.box(5530429,3.55,1.2,0,.5,.7,2.2),E.box(Ma,-.1,.95,0,7,.26,1.9),E.box(5530429,-1.2,1.3,0,5.2,.4,2.4);for(let R of[-1,1]){E.box(5530429,-1.2,1.95,R*1.18,5.2,.12,.08),E.box(5530429,-1.2,1.65,R*1.18,5.2,.12,.08);for(let H=0;H<5;H++)E.box(5530429,-3.7+H*1.25,1.75,R*1.18,.1,.9,.1);E.light(16773828,3.82,1.25,R*.8,.06,.24,.34),E.text("EVAKUASI",-1.2,1.3,R*1.22,3,R>0?0:jt,"#54633d")}for(let R of[2.4,-1.5,-2.8])for(let H of[-1,1])E.shape(cs,1382170,R,.52,H*.98,1.04,1.04,.36),E.shape(cs,8226693,R,.52,H*1.12,.5,.5,.2)},E=>{y(r(),Ye),E.position.set(Ye.x-Te,1.2,Ye.z-Re),E.rotation.y=Ye.heading});let A=(E,M,R,H,C,_=nt,k)=>{let B=o(E-Te,M-Re,R,H,C,!1,_);return k&&(B.tint=k),B},T=16738842,P={};for(let E=0;E<6;E++){let M=-3+E%4*1.1,R=E<4?.62:-.62;A(3440,4720,0,E%3?0:pe,H=>{y(r(),P),H.x=P.x+Be(P.heading)*M+X(P.heading)*R-Te,H.z=P.z-X(P.heading)*M+Be(P.heading)*R-Re,H.y=2.72,H.heading=P.heading+(R>0?-1.2:1.2),H.weight=.6},E===0?Pn:nt,E===0?5530429:void 0)}for(let E=0;E<N0.length;E++)for(let[M,R]of[[1.6,0],[-1.75,.25]])A(3350,4750,0,M>0?Ve:ke,H=>{let C=is(E,r(),P);rr(C,M,R,H),H.heading=C.heading,H.lean=M>0?.1*X(r()*1.3+E):.12,H.weight=M>0?.35+.35*X(r()*.9+E):.7,H.size=sr},ko,T);for(let E of[2,3])A(3350,4700,0,E%2?ze:0,M=>{let R=is(2,r(),P);rr(R,...Qi[E],M),M.heading=R.heading+.3,M.size=sr},nt);for(let E=N0.length;E<ir;E++)for(let[M,[R,H]]of(E===3?[[1.6,0],[-1.75,.25],[.5,.42],[-.4,-.42]]:[[-1.35,.35],[.95,-.5],[1.3,.55]]).entries()){let C=M===0||E===3&&M===1,_=E>ls&&M===2;A(3340,4720,0,C?Ve:M%2?pe:ke,k=>{let B=r(),F=uc(E,B,P);rr(F,R,H,k),k.y+=E===3?0:.3,k.size=sr,k.heading=F.heading+(C?0:.8*(M-1.5)),k.weight=.5+.4*X(B*1.2+E*2+M),k.lean=C?.1+.1*X(B*1.6+E):.03*X(B+M)},_?Tt:C?ko:nt,C||E===ls?T:void 0)}for(let[E,M]of us.entries()){let[R,H]=M.house,C=ur.find(W=>W[0]===R&&W[1]===H),[,,_,,k,B]=C,[F,U]=M.ladder,[,ee,q,G]=N0[M.boat][M.trip],me=Du[E];for(let W=0;W<M.count;W++){let K=(W-(M.count-1)/2)*Go(1.3,_*.5/M.count),re=R+Be(k)*K,V=H-X(k)*K,N=ee+.6+W*(q-ee-P1-3.2)/M.count,O=G+.8+W*1.7,$=W===M.count-1;A(re,V,0,pe,J=>{let Ke=r(),Y=Xo(Ke,O0),we=M.scale??1,ie=B*1.34*we-.06;if(J.size=Go(1-Ue(Y,134+W*.4,137+W*.4)+Ue(Y,141+W*.5,145+W*.5),1),J.distance=0,J.clip=void 0,J.weight=1,J.lean=0,Y<N||Y>=139)J.x=re-Te,J.z=V-Re,J.y=ie,J.heading=-.7+.5*X(Ke*.6+W*2),J.lean=.12*X(Ke*2.2+W),J.weight=.55+.45*X(Ke*1.3+W*1.7);else if(Y<O){let Ce=is(M.boat,Ke,P);rr(Ce,...Qi[W],J);let Fe=Ue(Y,N,N+1.6),vt=Ue(Y,N+1.6,N+3);if(vt<1){let gt=_e(re,F,Fe)-Te,ge=_e(V,U,Fe)-Re,De=_e(ie,B*we+.1,Fe);J.heading=Math.atan2(-(J.z-ge),J.x-gt),J.x=_e(gt,J.x,vt),J.z=_e(ge,J.z,vt),J.y=_e(De,J.y,vt),J.distance=.1+4*(Fe+vt)}else J.heading=Ce.heading+.7+.4*(W%2?1:-1);J.weight=Y<q?.4:0,J.size=_e(1,sr,vt)}else{let Ce=Go((Y-O)*1.25,me.length-W*1.05),Fe=Ue(Y,O,O+1);me.at(Vt(0,Ce),Ye);let vt=is(M.boat,Ke,P);rr(vt,...Qi[W],J),J.x=_e(J.x,Ye.x-Te,Fe),J.z=_e(J.z,Ye.z-Re,Fe),J.y=_e(J.y,Ye.y,Fe),J.size=_e(sr,1,Fe);let gt=Ce>=me.length-W*1.05;J.heading=gt?-jt/2+1.2*X(W*2):Ye.heading,J.distance=gt?0:.1+Ce,J.weight=gt?.6:0}},$?Tt:nt)}}for(let E=0;E<3;E++)A(3283.05,4705+E*2.6,E-.6,[bt,pe,ze][E],M=>{M.y=6*1.34*(us[0].scale??1)-.06,M.weight=.6+.4*X(r()*.8+E)});for(let[E,M]of bf.entries())for(let R=0;R<M.slots;R++){let H=yf(E,R),C=(_,k,B,F,U)=>{let ee=A(3300,4700,0,B,q=>{let G=r();ac(M,R,G,Ye),q.heading=Ye.heading,q.size=Ye.size,q.distance=5+G*M.speed,q.lean=H==="walk"?.05:.16;let me=Ye.x+Be(Ye.heading)*_+X(Ye.heading)*k,W=Ye.z-X(Ye.heading)*_+Be(Ye.heading)*k;q.x=me-Te,q.z=W-Re,q.y=uf(me,W,G,E===0&&me>3375.5&&W>4752?.06+1.14*Ue(me,3378,3375.5):M.y,F===Tt?.6:.92),U&&(q.y=Vt(q.y,sc(me,W,G,M)+.12))},F);return ee.wade=!U,ee};if(H==="walk"){let _=(R/2+E)%3>=1;C(0,0,_?pe:ke,nt).load=_?"head":"arms",R%8===0&&C(-.5,.75,0,Tt)}else H==="cart"?(C(-1.75,.2,ke,nt),C(1.6,.1,ke,B0)):(C(-1,0,ke,nt),C(0,0,ze,Tt,!0))}for(let E=0;E<8;E++){let M=1.3+1.7*z(E,21),R=3371.5+(E%4-1.5)*1.5,H=4734.4+oo(E/4)*2.6,C=(E%2?1:-1)*(.62+.3*z(E,22)),_=A(R,H,0,E%3?pe:0,k=>{let B=r(),F=B*C+E,U=Vt(0,X(B*4.2+E*1.9));k.x=R+M*Be(F)-Te,k.z=H+.75*M*X(F)-Re,k.heading=Math.atan2(-.75*M*Be(F)*C,-M*X(F)*C),k.distance=3+B*M*fs(C),k.clip=io,k.weight=.5+.5*U,k.y=uf(k.x+Te,k.z+Re,B,1.2,.42)+.16*U},Tt);_.wade=!0}for(let E=0;E<8;E++){let[M,R]=d(4.6-E*1.05,4.2+.25*X(E*2));A(M,R,h+(E<2?jt/2:0),E===0?ke:E%4===2?bt:E%4===3?ze:0,H=>{H.lean=.04*X(r()+E)})}for(let E=0;E<4;E++){let[M,R]=d(-3.2+E*2.1,-.15);A(M,R,h-jt/2,Ve,H=>{H.lean=.1+.06*X(r()*2.6+E)},B0,E%2?15921126:2981227)}for(let E=0;E<3;E++){let[M,R]=d(-3+E*2.6,2.75);A(M,R,h-jt/2,ke,null,B0,15921126)}for(let[E,[M,R]]of[[3374.6,4773],[3376.2,4774.2],[3375.8,4772.6],[3374.8,4778],[3376.4,4778.6],[3391.8,4766.8]].entries())A(M,R,E*2.1,E%3?ze:qs,H=>{H.lean=.05*X(r()*.9+E)},E%3===2?Tt:nt);let S=$o([[3372,4764],[3380,4766.4],[3389,4769],[3393,4778.6],[3391,4781.4],[3379,4782],[3374.6,4776],[3371.6,4768]],.5,!0);for(let E=0;E<5;E++)A(3380,4768,0,E%2?ke:ze,M=>{let R=E*S.length/5+r()*1.05;S.at(Xo(R,S.length),Ye),M.x=Ye.x-Te,M.z=Ye.z-Re,M.heading=Ye.heading,M.distance=9+R,M.y=1.14*(1-Ue(Ye.x,3371.4,3374.6))+.06},nt,E%2?T:void 0);for(let[E,M,R,H,C]of[[3365.6,4757.6,2.8,pe,T],[3359.4,4772.6,2.9,Ve,T],[3366,4760.4,3.1,ze,16053486],[3361.8,4777.8,1.2,ze,16053486],[3357,4783,-.9,Ve,M1],[3358.6,4788.4,-1.2,bt,M1],[3366.6,4744.4,2.5,Ve,$i],[3370.8,4751.4,.6,ze,$i],[3444,4771,-1,Ve,M1],[3152.6,4774.2,-.5,Ve,M1]])A(E,M,R,H,_=>{_.weight=.6+.4*X(r()*.8+E),_.y=1.2},Pn,C);for(let E=0;E<5;E++)A(3363.6-E*1.5,4762.5+E*3.8,jt-.4,[bt,pe,ze,0][E%4],M=>{M.y=1.2,M.lean=.05*X(r()*1.1+E)});for(let E=0;E<8;E++){let[M,R,H]=E<5?[3303-E*9,4684+E%2*2,E%2?0:jt]:E<7?[3270-(E-5)*15,4768+E%3,E%2?jt:0]:[3317,4706,jt/2];A(M,R,H,ke,C=>{let _=r(),k=Xo(_,O0),B=X(_*1.5+E),F=.9*X(_*.23+E*2);C.size=Vt(.001,Ue(k,109+E*.35,113+E*.35)*(1-Ue(k,137,141))),C.x=M+Be(H)*(F+.18*B)-Te,C.z=R-X(H)*(F+.18*B)-Re,C.y=1.2,C.lean=.2+.14*B,C.weight=1},ko)}}var sc=(e,o,t,n)=>Vt(1.2,Pa(e,o,t)-.12);function rc(e){let o=m0(0,0),t=o.shape;e({box:o.frame(0,0,0),light:o.frame(0,0,0,!0),shape:t,part:o});let n=o.finish().children[0];return[n.geometry,n.material]}function ju({box:e,light:o,shape:t}){let n=(s,a,r)=>{let i=new te(...s),u=new te(...a).sub(i),c=new f2(r,u.length(),3,9);c.applyQuaternion(new Ho().setFromUnitVectors(new te(0,1,0),u.clone().normalize())),t(c,kn,i.x+u.x/2,i.y+u.y/2,i.z+u.z/2,1,1,1),c.dispose()};for(let s of[-1,1]){n([-2.4,.26,s*.92],[1.5,.26,s*.92],.31),n([1.5,.28,s*.92],[2.55,.46,s*.28],.29),e(E0,-.4,.34,s*1.22,2.1,.2,.04),e(2764595,-.3,.56,s*.92,3.4,.05,.1);for(let a=0;a<4;a++)e(Ma,-2+a*1.1,.42,s*1.2,.1,.14,.1)}n([2.55,.46,-.28],[2.55,.46,.28],.28),e(3883592,-.2,.12,0,4.6,.1,1.5),e(6121068,-2.35,.42,0,.16,.6,1.5);for(let s of[-1.3,.5])e(5068380,s,.42,0,.34,.1,1.5);e(1382427,-2.72,.82,0,.55,.55,.42),e(R1,-2.72,1.12,0,.5,.06,.38),e(1382427,-2.7,.3,0,.16,.9,.16),e(1382427,-2.2,.95,.16,.7,.07,.07),o(16774092,2.72,.72,0,.16,.16,.3)}function Vu({box:e,shape:o}){for(let t of[-1,1])for(let n=0;n<4;n++){let s=Ft.clone().rotateX(jt/2);o(s,n%2?hf:3112847,-1.65+n*1.1,.1,t*.62,.62,.62,1),s.dispose()}for(let t=0;t<9;t++)e(t%2?12755036:11109957,0,.44,-1+t*.25,4.7,.1,.2);for(let t of[-1.9,0,1.9])e(ic,t,.36,0,.14,.1,2.2);e(14264224,.1,.62,.55,1.5,.22,.8),e(6979496,-.1,.95,.5,.8,.45,.6),o(sn,13120043,-.45,.78,-.55,.7,.6,.6),o(sn,14725178,.15,.74,-.6,.6,.5,.5),o(Ft,6270543,-.95,.8,-.75,.36,.6,.36),e(12159575,2,.75,.1,.5,.5,.6)}function qu({box:e,shape:o}){o(sn,16777215,0,.24,0,.92,.52,.7),o(sn,15328474,.05,.48,0,.3,.26,.24),e(14472906,0,.22,0,.12,.5,.72)}function Yu({box:e,shape:o}){e(3108767,0,.62,0,2.2,.5,1.2),e(2381179,0,.9,0,2.3,.07,1.3);for(let t of[-1,1])o(cs,1513756,-.2,.34,t*.72,.72,.72,.1),e(ic,-1.5,.95,t*.42,1.1,.07,.07);e(14264224,-.1,1.02,0,1.9,.2,1.1),e(6979496,-.45,1.38,0,.9,.55,.7),e(1382427,.45,1.4,-.2,.16,.6,.8),o(Ft,6270543,.85,1.3,.3,.4,.6,.4),o(sn,13120043,.1,1.35,.4,.6,.5,.5),o(sn,14725178,-.5,1.8,.05,.7,.45,.55)}function Xu(){return[["Kasur dan papan",({box:e})=>{e(16777215,0,0,0,1.9,.2,1.1),e(14672874,0,.02,0,1.92,.05,1.12)},26],["Galon hanyut",({shape:e})=>{e(Ft,10475263,0,0,0,.34,.5,.34),e(Ft,10475263,0,.3,0,.14,.14,.14),e(Ft,3963064,0,.37,0,.16,.07,.16)},26],["Sampah hanyut",({box:e,shape:o})=>{o(pf,16777215,0,0,0,.6,.22,.42),o(pf,13619151,.35,0,.2,.3,.2,.34),e(15263976,-.35,.02,-.12,.34,.06,.22)},76]]}var S1=$o([[3159,4794],[3172,4787.6],[3230,4786],[3285,4785],[3318,4776],[3336,4762],[3346,4734],[3347,4702],[3336,4664],[3318,4640],[3276,4596],[3228,4544],[3178,4478],[3150,4438]]),df=[[3275,4685],[3228,4766],[3262,4753],[3283,4728],[3318,4712],[3212,4690],[3180,4678],[3345,4655],[3366,4715],[3300,4640],[3268,4722],[3195,4742],[3380,4715],[3400,4642],[3312.5,4742],[3362,4709],[3360.5,4738],[3308,4715]];function Ef(e,o,t){if(e%5<3){let n=S1.length,s=oo(z(e,31)*9),a=Xo((s/9+.03*(z(e,36)-.5))*n+o*(1.6+.3*z(s,32)),n);S1.at(a,t);let r=(z(s,33)-.5)*17+4.4*(z(e,33)-.5)+.5*X(o*.16+e);t.x+=X(t.heading)*r,t.z+=Be(t.heading)*r,t.size=Bn(Go(a,n-a)/12,.001,1)}else{let[n,s]=df[e%df.length],a=o*.045+e*2.4,r=.9+1.5*z(e,34);t.x=n+r*Be(a)*1.2,t.z=s+r*.6*X(a*1.3),t.size=1}return t.y=Pa(t.x,t.z,o),t.heading=e*1.7+.35*o*(z(e,35)-.5)*2+.4*X(o*.4+e),t}function $u(){let e=new ao;e.name="Tiang duga";let[o,t]=rc(({box:s})=>{for(let a of[-1,1])s(Aa,a*.82,2.2,-.1,.14,6,.14);s(E0,0,2.35,-.05,1.7,5,.08),s(Ma,0,5.05,-.05,1.9,.14,.2)}),n=new Se(o,t);if(n.castShadow=!0,e.add(n),typeof window<"u"){let s=document.createElement("canvas");s.width=168,s.height=512;let a=s.getContext("2d"),r=f=>512*(1210-f)/480,i=[[1210,950,"#d3322b"],[950,900,"#ee7d1c"],[900,830,"#f3c531"],[830,730,"#3f9a57"]];a.fillStyle="#fbfaf4",a.fillRect(0,0,168,512);for(let[f,l,p]of i)a.fillStyle=p,a.fillRect(0,r(f),44,r(l)-r(f));a.fillStyle="#16202a",a.textAlign="right",a.textBaseline="middle",a.font="800 46px sans-serif";for(let f=740;f<=1200;f+=10){let l=f%50===0;a.fillRect(44,r(f)-(l?2.5:1),l?30:16,l?5:2.4),l&&f<1200&&a.fillText(String(f),164,r(f)+2)}let u=new l0(s);u.colorSpace=hn,u.anisotropy=8;let c=new Se(new je(1.66,4.8),new We({map:u,emissive:16777215,emissiveMap:u,emissiveIntensity:.12}));c.position.set(0,2.42,0),e.add(c)}return e.position.set(3359.6-Te,0,4731-Re),e.rotation.y=.72,e}function Zu(){let{height:e,wall:o}=cc(),t=new Uint16Array(fo*I0*2),n=Lr.toHalfFloat;for(let y=0;y<e.length;y++)t[y*2]=n(e[y]),t[y*2+1]=n(o[y]);let s=new so(t,fo,I0,a2,Ir);s.minFilter=s.magFilter=Ro,s.needsUpdate=!0;let a=4,r=oo((fo-1)*to/a),i=oo((I0-1)*to/a),u=[],c=[],f=[],l=[],p=new Map,m=[];for(let y=0;y<=S1.length;y+=9){let A=S1.at(y,{});m.push([A.x,A.z,Be(A.heading),-X(A.heading)])}let h=(y,A)=>{let T=A*(r+1)+y;if(p.has(T))return p.get(T);let P=nn+y*a,S=an+A*a,E=1e9,M;for(let H of m){let C=(P-H[0])**2+(S-H[1])**2;C<E&&(E=C,M=H)}let R=_e(.22,1,1-Ue(Math.sqrt(E),13,34));return p.set(T,u.length/3),u.push(P-Te,0,S-Re),c.push(M[2]*R,M[3]*R,fr(S),1),f.push(-9),u.length/3-1};for(let y=0;y<i;y++)for(let A=0;A<r;A++){let T=nn+A*a,P=an+y*a;if(Go(L0(T,P),L0(T+a,P),L0(T,P+a),L0(T+a,P+a),L0(T+a/2,P+a/2))>_e(Ta,lr+.06,fr(P+a/2))+.04)continue;let E=h(A,y),M=h(A+1,y),R=h(A,y+1),H=h(A+1,y+1);l.push(E,R,M,M,R,H)}for(let[y,A]of Iu.entries()){let T=H=>{let C=[];for(let _=0;_<A.length;_+=4)C.push([A[_+H],A[_+H+1]]);return $o(C,.4)},P=T(0),S=T(2),E=90,M={},R={};for(let H=0;H<=E;H++){let C=H/E;P.at(P.length*C,M),S.at(S.length*C,R);let _=R.x-M.x,k=R.z-M.z,B=Ra(_,k),F=y?-.7:.7;for(let[U,ee]of[[-3/B,.1],[0,-.55],[.45,-1.9],[.55,-1.9],[1,-.55],[1+3/B,.1]]){u.push(M.x+_*U-Te,0,M.z+k*U-Re),f.push(ee),c.push(Be(M.heading)*F,-X(M.heading)*F,0,1-Ue(C,0,1));let q=u.length/3-1;H&&U<1.0001&&l.push(...y?[q-6,q,q-5,q,q+1,q-5]:[q-6,q-5,q,q,q-5,q+1])}}}let v=new Me;v.setAttribute("position",new oe(u,3)),v.setAttribute("aBed",new oe(f,1)),v.setAttribute("normal",new oe(u.map((y,A)=>A%3===1?1:0),3)),v.setAttribute("aFlow",new oe(c,4)),v.setIndex(l);let d={uField:{value:s},uLevel:{value:.2},uMud:{value:0},uBase:{value:lc},uLift:{value:0},uClock:{value:0},uLamps:{value:Array.from({length:8},()=>new Zt)}},g=new We({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8});g.onBeforeCompile=y=>{Object.assign(y.uniforms,d,{uOnlyDepth:{value:0},uNight:ct.uNight,uWet:ct.uWet,uHorizon:ct.uHorizon,uZenith:ct.uZenith,uSunDir:ct.uSunDir,uSunCol:ct.uSunCol,uSunAmt:ct.uSunAmt});let A=`uniform sampler2D uField;uniform float uLevel,uBase,uLift;varying vec3 vAt;varying vec4 vFlow;varying float vBed;
      vec2 fieldAt(vec2 p){return texture2D(uField,((p-vec2(${nn}.,${an}.))/${to.toFixed(2)}+.5)/vec2(${fo}.,${I0}.)).rg;}
`;y.vertexShader=`attribute vec4 aFlow;attribute float aBed;
`+A+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec2 here=(modelMatrix*vec4(position,1.)).xz;
      float g=aBed>-5.?aBed:fieldAt(here).r,up=mix(${Ta.toFixed(2)},uLevel,aFlow.z);
      transformed.y+=uBase+uLift+max(up-max(0.,g)*(1.-smoothstep(.15,.6,up-g)),min(g,0.));
      vAt=vec3(here.x,transformed.y,here.y);vFlow=aFlow;vBed=aBed;`),y.fragmentShader=A+`uniform float uMud,uClock,uNight,uWet,uSunAmt;uniform vec3 uHorizon,uZenith,uSunDir,uSunCol;uniform vec4 uLamps[8];
      ${C0}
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
      float up=mix(${Ta.toFixed(2)},uLevel,vFlow.z);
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
      float high=mix(${Ta.toFixed(2)},${lr.toFixed(2)},vFlow.z)-f.r+ragged;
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
      }`)},g.customProgramCacheKey=()=>"banjir-air";let x=new Se(v,g);x.name="Air banjir",x.receiveShadow=!0,x.renderOrder=2,x.frustumCulled=!1;let b=g.clone();b.colorWrite=!1,b.depthWrite=!0,b.onBeforeCompile=y=>{g.onBeforeCompile(y),y.uniforms.uOnlyDepth={value:1}},b.customProgramCacheKey=g.customProgramCacheKey;let w=new Se(v,b);return w.name="Kedalaman air",w.renderOrder=2.5,w.frustumCulled=!1,x.add(w),{mesh:x,own:d}}function Ju(){let e=ur.filter(([r,i,u,c])=>L0(r,i)<lr*fr(i)-.1),o=new We({color:6964518,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),t={uMud:{value:0}};o.onBeforeCompile=r=>{r.uniforms.uMud=t.uMud,r.vertexShader=`varying vec3 vAt;
`+r.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vAt=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;`),r.fragmentShader=`uniform float uMud;varying vec3 vAt;
`+C0+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float edge=${(lc+lr).toFixed(2)}-.12+.22*vnoise(vec2((vAt.x+vAt.z)*.9,3.));
      diffuseColor.a*=uMud*(1.-smoothstep(edge-.12,edge,vAt.y))*(.45+.45*vnoise(vec2((vAt.x+vAt.z)*1.7,vAt.y*2.5)));
      diffuseColor.rgb*=.8+.5*vnoise(vec2((vAt.x-vAt.z)*2.,vAt.y*4.));`)};let n=new Mt(new dt(1,2.5,1).translate(0,1.25,0),o,e.length),s=new Ct,a=new te;for(let[r,[i,u,c,f,l]]of e.entries())n.setMatrixAt(r,s.makeRotationY(l).scale(a.set(c+.08,1,f+.08)).setPosition(i-Te,0,u-Re));return n.name="Bekas air",n.renderOrder=1,n.frustumCulled=!1,{mesh:n,own:t}}function Qu(e){let o=new je(1,1).rotateX(-jt/2),t=new ro(new Float32Array(e*2),2);o.setAttribute("aKind",t);let n=new We({color:14275268,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-12}),s={uClock:{value:0}};n.onBeforeCompile=r=>{r.uniforms.uClock=s.uClock,r.vertexShader=`attribute vec2 aKind;varying vec2 vUvw,vKind;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vUvw=uv*2.-1.;vKind=aKind;`),r.fragmentShader=`uniform float uClock;varying vec2 vUvw,vKind;
`+C0+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      diffuseColor.a*=a;if(diffuseColor.a<.01)discard;`)};let a=new Mt(o,n,e);return a.name="Riak",a.renderOrder=3,a.frustumCulled=!1,{mesh:a,own:s,kind:t}}function e4(){let a=new Float32Array(702),r=new Float32Array(702),i=new Float32Array(936),u=[3364.2-Te,4.3,4747.8-Re],c=[3346-Te,1.9,4739-Re],f=1.35;for(let v=0;v<234;v++){let d=A=>z(v,A)-.5,g,x,b,w,y;if(v<130)g=u,x=[(c[0]-g[0])/f+d(1)*.9,(c[1]-g[1])/f+4.9*f+d(2)*.7,(c[2]-g[2])/f+d(3)*.9],b=f,w=.17+.3*z(v,4),y=0;else if(v<176)g=[c[0]+d(1)*2,c[1],c[2]+d(2)*2],x=[d(3)*3.4-1,2.2+2*z(v,5),d(4)*3.4],b=.75,w=.5+.5*z(v,6),y=0;else if(v<212)g=[3371.6-Te+d(1)*7,1.65,4735.6-Re+d(2)*6],x=[d(3)*2,2.4+z(v,5),d(4)*2],b=.62,w=.13+.1*z(v,6),y=1;else{let A=-3.2+v%4*2.1,T=.22;g=[3386+Be(T)*A+X(T)*.95-Te+d(1)*.5,1.4,4776.5-X(T)*A+Be(T)*.95-Re+d(2)*.5],x=[.35,.62+.3*z(v,5),-.2],b=3.6,w=.7+.4*z(v,6),y=2}a.set(g,v*3),r.set(x,v*3),i.set([y,z(v,7),b,w],v*4)}let l=new q0().copy(new je(1,1));l.instanceCount=234,l.setAttribute("aFrom",new ro(a,3)),l.setAttribute("aSpeed",new ro(r,3)),l.setAttribute("aMeta",new ro(i,4));let p={uClock:{value:0},uPump:{value:1},uPlay:{value:1},uNight:ct.uNight,uSunAmt:ct.uSunAmt},m=Ko({transparent:!0,depthWrite:!1,uniforms:p,vertexShader:`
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
    }`}),h=new Se(l,m);return h.name="Semburan",h.renderOrder=4,h.frustumCulled=!1,{mesh:h,own:p}}function t4(e,o,t){let n=new ao,s=new Ct,a=new Ho,r=new zs(0,0,0,"YXZ"),i=new te,u=new te,c=new Ie,f={},l=(W,K,re,V=!0)=>{let N=new Mt(...rc(K),re);return N.name=W,N.frustumCulled=!1,N.castShadow=V,N.receiveShadow=!0,n.add(N),N},p=(W,K,re,V,N,O,$=1,J=0,Ke=0,Y=$)=>W.setMatrixAt(K,s.compose(i.set(re-Te,V,N-Re),a.setFromEuler(r.set(Ke,O,J)),u.set($,$,Y))),m=Zu(),h=Ju();n.add(m.mesh,h.mesh);let v=l("Perahu karet",ju,N0.length+1),d=l("Rakit",Vu,ir-ls),g=bf.flatMap((W,K)=>Array.from({length:W.slots},(re,V)=>[W,V,yf(K,V)])),x=g.filter(W=>W[2]==="cart"),b=g.filter(W=>W[2]==="tube"),w=l("Gerobak",Yu,x.length),y=l("Ban",({shape:W})=>{let K=new f0(.62,.23,7,16).rotateX(jt/2);W(K,1777185,0,.12,0,1,1,1),K.dispose()},b.length),A=Xu().map(([W,K,re],V)=>{let N=l(W,K,re,V<1),O=[[15195339,9415113,14260884,10976332,11962970,15921900],[16777215,15135487],[15197402,3108784,13120043,6261311,4551727,7162411,14725178]][V];for(let $=0;$<re;$++)N.setColorAt($,c.setHex(O[oo(z($,41+V)*O.length)]));return N}),T=new Se(...rc(({box:W,shape:K,part:re})=>{for(let{house:V,ladder:[N,O],count:$}of us){let[J,Ke,Y,,we,ie]=ur.find(ge=>ge[0]===V[0]&&ge[1]===V[1]),Ce=Math.atan2(N-J,O-Ke),Fe=fs(N-J)>fs(O-Ke)?[Math.sign(N-J),0]:[0,Math.sign(O-Ke)],vt=re.frame(N-Te,O-Re,Math.atan2(Fe[0],Fe[1]));for(let ge=0;ge<10;ge++){let De=ge/9;vt(13214047,0,.9+De*(ie-.4),.95*(1-De),.62,.07,.07);for(let c0 of[-1,1])vt(12160332,c0*.31,.9+De*(ie-.4),.95*(1-De),.07,.52,.09)}let gt=re.frame(J-Te,Ke-Re,we);for(let ge=0;ge<4;ge++)gt([3829413,12937772,14209725,8011658][ge],(ge-1.5)*1.1+$*.1,ie*1.34-.32,ge%2?.75:-.7,.62,.5,.5)}}));T.name="Atap",T.castShadow=!0,n.add(T,$u());let P=t.filter(W=>W.wade),S=Qu(P.length+ir),E=t.filter(W=>W.load),M=l("Bungkusan",qu,E.length);E.forEach((W,K)=>M.setColorAt(K,c.setHex([13120043,3108784,15253834,15328988,4165482,12937772][K%6])));let R=e4();n.add(S.mesh,R.mesh),P.forEach((W,K)=>S.kind.setXY(K,0,z(K,51)));let H=new V0(1,28).rotateX(-jt/2),C=[];for(let W=0;W<H.attributes.position.count;W++){let K=W?0:1;C.push(K,K*.72,K*.4)}H.setAttribute("color",new oe(C,3));let _=[[3381,4766,13],[3390,4779,12],[3368,4757,12],[3359,4776,11],[3356,4789,9]],k=new Mt(H,new mo({vertexColors:!0,transparent:!0,depthWrite:!1,blending:ho,polygonOffset:!0,polygonOffsetFactor:-12,polygonOffsetUnits:-30}),_.length+N0.length+1);k.name="Cahaya lampu",k.renderOrder=5,k.frustumCulled=!1,_.forEach(([W,K,re],V)=>k.setMatrixAt(V,s.makeScale(re,1,re).setPosition(W-Te,W<3372?1.36:.2,K-Re)));let B=[[3363.3,3.75,4777,2],[3363.9,3.75,4777.2,2],[3355.4,3,4792.2,1],[3356.4,3,4792.3,0],[3368.5,4.5,4746,0],[3369.4,4.5,4746.2,0]],F=new Mt(new dt(.42,.24,.42),new mo,B.length);B.forEach(([W,K,re],V)=>{F.setMatrixAt(V,s.makeTranslation(W-Te,K,re-Re)),F.setColorAt(V,c.setHex(16777215))}),F.name="Lampu sirene",F.frustumCulled=!1,n.add(k,F);let U=m.own.uLamps.value;[[3367,6,4763],[3358,6,4786],[3378,5,4771],[3388,5,4762]].forEach(([W,K,re],V)=>U[V].set(W,K,re,V<2?1:.55));let ee=()=>e.elapsed??0,q=[v,d,M,w,y,...A,S.mesh,R.mesh,T,F];function G(W,K=!1){let re=ee();for(let N=0;N<ir;N++){let O=uc(N,re,f),$=N>=ls,J=Be(O.heading),Ke=X(O.heading),Y=P.length+N,we=.02*X(re*2.1+N)+($?0:.045*O.speed/6);p($?d:v,$?N-ls:N,O.x,O.y-.1,O.z,O.heading,nc,we,.03*X(re*1.6+N*2)),S.kind.setXY(Y,1,Bn(O.speed/($?3.4:3),0,1));let ie=$?9:17,Ce=$?5:8;S.mesh.setMatrixAt(Y,s.makeRotationY(O.heading).scale(u.set(ie,1,Ce)).setPosition(O.x-J*ie*.21-Te,O.y+.05,O.z+Ke*ie*.21-Re)),!$&&(k.setMatrixAt(_.length+N,s.makeRotationY(O.heading).scale(u.set(7,1,3)).setPosition(O.x+J*7.8-Te,O.y+.12,O.z-Ke*7.8-Re)),U[4+N].set(O.x+J*3.2,O.y+1.1,O.z-Ke*3.2,.7))}for(let[N,O]of E.entries()){let $=O.load==="head",J=$?0:.34;s.compose(i.set(O.x+Be(O.heading)*J,O.y+($?1.68:.98)*O.scale*O.size,O.z-X(O.heading)*J),a.setFromEuler(r.set(.05*X(re*1.7+N),O.heading+($?jt/2:0),0)),u.setScalar(O.size*($?1:.72))),M.setMatrixAt(N,s)}d.instanceMatrix.needsUpdate=M.instanceMatrix.needsUpdate=!0,x.forEach(([N,O],$)=>{ac(N,O,re,f),p(w,$,f.x,sc(f.x,f.z,re,N)-.38,f.z,f.heading,f.size,.03*X(re*2+$),.03*X(re*1.3+$))}),b.forEach(([N,O],$)=>{ac(N,O,re,f),p(y,$,f.x,sc(f.x,f.z,re,N)+.08,f.z,f.heading,f.size,.06*X(re*1.9+$),.06*X(re*1.4+$))});let V=0;for(let[N,O]of A.entries()){for(let $=0;$<O.count;$++,V++)Ef(V,re,f),p(O,$,f.x,f.y+(N===1?.06:.05),f.z,f.heading,f.size*(N===2?.8+.9*z($,61):N===0&&$%3===2?.62:1),N===1?1.35:.06*X(re*1.3+$),N===1?.2*X(re+$):.05*X(re*1.7+$),f.size*(N===0&&$%3===1?.35:N===2?1.1:1));O.instanceMatrix.needsUpdate=!0}for(let[N,O]of P.entries()){let $=Pa(O.x+Te,O.z+Re,re),J=Ue($-O.y,.12,.4)*O.size;S.mesh.setMatrixAt(N,s.makeScale(Vt(.001,2.5*J),1,Vt(.001,2.5*J)).setPosition(O.x,$+.035,O.z))}v.instanceMatrix.needsUpdate=w.instanceMatrix.needsUpdate=y.instanceMatrix.needsUpdate=S.mesh.instanceMatrix.needsUpdate=S.kind.needsUpdate=k.instanceMatrix.needsUpdate=!0;for(let N=0;N<B.length;N++){let O=(re*2.3+N*.5)%1<.42;F.setColorAt(N,c.setHex(O?[16722460,3112447,N%2?16722460:3112447][B[N][3]]:2757912))}F.instanceColor.needsUpdate=!0}function me(W,{height:K,scale:re,night:V}){let N=ee(),O=m.own,$=Xo(N,O0);O.uClock.value=S.own.uClock.value=R.own.uClock.value=N,O.uLevel.value=H1(N),O.uMud.value=h.own.uMud.value=mf(N),O.uBase.value=xf(),O.uLift.value=Vt(0,K-420)*6e-4,h.mesh.visible=O.uMud.value>.01&&K<900,R.own.uPump.value=Ue($,16,18)*(1-Ue($,128,131)),R.own.uPlay.value=Ue(vf(3371.6,4734,N),.03,.2);for(let J of q)J.visible=K<1300;T.scale.y=re;for(let J of us)J.scale=re;k.visible=V>.02&&K<1300,k.material.color.setScalar(.2*V)}return me(0,{height:200,scale:1,night:0}),G(0),{group:n,update:G,stage:me,cue:o4(e),hear:950,glow:W=>1+1.5*W}}var oc=[["air",2.6,0],["perahu",2.1,1.3],["toa",19,5],["sirene",31,14],["riuh",11,8.5]];function o4(e){let o=oc.map(()=>-1);return()=>{let t=e.elapsed??0;for(let n=0;n<oc.length;n++){let[s,a,r]=oc[n],i=oo((t-r)/a);if(i===o[n]||i<0){i<0&&(o[n]=-1);continue}o[n]=i;let u=Xo(t,O0);if(!(s!=="air"&&u>108&&u<146&&s!=="riuh"))return s}}}function T1({ctx:e,bus:o,noise:t,random:n},s,a,r,i,u,c,f){let l=e.currentTime+.02,p=e.createBufferSource(),m=e.createBiquadFilter(),h=e.createGain(),v=e.createStereoPanner();p.buffer=t,m.type=s,m.Q.value=i,m.frequency.setValueAtTime(a,l),m.frequency.linearRampToValueAtTime(r,l+c),h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(u,l+c*.35),h.gain.linearRampToValueAtTime(0,l+c),v.pan.value=f,p.loop=!0,p.connect(m).connect(h).connect(v).connect(o),p.start(l,n(0,2)),p.stop(l+c+.02)}var n4={air(e,o){T1(e,"lowpass",210,330,.7,.34*o,4.2,0),T1(e,"bandpass",620,430,.8,.075*o,3.4,e.random(-.6,.6)),T1(e,"bandpass",1500,900,1.6,.028*o,1.1,e.random(-.8,.8))},perahu({ctx:e,bus:o,horn:t,note:n},s){let a=e.currentTime+.02,r=.5*X(a*.4);for(let[i,u]of[[78,.05],[79.7,.045],[156,.02]])n(o,t,a,2.5,[i*.96,i*1.04,i,i*1.02],u*s,r,r*.6,.18)},toa({ctx:e,bus:o,horn:t,note:n,random:s},a){let r=e.currentTime+.02;n(o,"sine",r,.4,[660,660],.05*a,.2,.2,.05),n(o,"sine",r+.32,.6,[523,523],.05*a,.2,.2,.05);for(let i=0;i<11;i++){let u=s(170,215)*(i%4===3?.88:1);i!==5&&n(o,t,r+1.1+i*.2,.17,[u,u*1.08,u*.95],.04*a,.2,.2,.2)}},sirene({ctx:e,bus:o,note:t},n){let s=e.currentTime+.02;t(o,"sine",s,6.2,[520,930,520,930,520,930,480],.05*n,-.4,.3,.08),t(o,"sine",s,6.2,[1040,1860,1040,1860,1040,1860,960],.012*n,-.4,.3,.08)},riuh(e,o){let{ctx:t,bus:n,note:s,random:a}=e,r=t.currentTime+.02;for(let i=0;i<5;i++){let u=a(520,820);s(n,"sine",r+a(0,1.6),a(.18,.4),[u,u*1.3,u*1.1],.014*o,a(-.6,.6),0,.2)}T1(e,"bandpass",2200,900,1.1,.06*o,.5,a(-.5,.5))}};var A4={};Ss(A4,{CHAIN:()=>Ln,LAP:()=>In,LEAD:()=>Pf,blaze:()=>hc,clock:()=>xc,draw:()=>y4,drive:()=>bc,fires:()=>G0,flame:()=>vc,ground:()=>Uo,houses:()=>_n,jets:()=>I1,live:()=>w4,place:()=>s4,shacks:()=>xs,sounds:()=>E4,vehicles:()=>f4});var s4=[-2648,-3130,0,70,59,53,125,-6,41,"Krukut, Taman Sari",{road:!0,reach:190,far:2600,detail:1100,closure:[62,34],view:[-2647,-3130,100,62,40,8],portrait:[-2654,-3132,150,66,42,13],start:17.6}],at=Math.PI,{sin:ft,cos:a0,min:M0,max:rn,abs:F1,hypot:O1,floor:n0}=Math,On=ot.clamp,wo=ot.smoothstep,In=170,Pf=12,xc=e=>((e+Pf)%In+In)%In,_n=[[-11.54,-11.23,10.75,10.5,-1.51],[-8.76,-2.13,12.25,7,.056],[.51,-10.3,13,8.75,.025],[-11.07,-23.11,11.75,8.75,-1.526],[-2.78,-26.66,10,8.75,-1.523],[-10.85,8.21,12.5,10,-1.527],[-2.6,8.93,15.5,7.5,-1.53],[4.53,9.52,16.5,7,-1.553],[-31.23,-2.47,11.5,7.5,.09],[-31.79,-11.31,11.75,10.5,.064],[-32.34,-20.15,11.75,8,.041],[22.98,-9.96,17.5,10.25,-.066],[22.3,-.13,10,9.75,-.085],[22.3,11.57,13.5,10.5,1.518],[21.4,-21.62,14,7.5,-.002],[-1.46,-42.03,13.75,8,.039],[-15.43,-43.87,13.75,6.25,.039]].map(([e,o,t,n,s])=>({x:e,z:o,w:t,d:n,a:s,h:5,rise:M0(1.8,n*.22),ridge:.26})),xs=[[-23.1,-32.6,5.4,4.2,1.55,3.1],[-23.2,-26,5.6,4.4,1.6,3.4],[-23.1,-19.4,5.2,4.3,1.56,2.9],[-23.2,-13,5.6,4.2,1.6,3.3],[-23.1,-6.6,5.2,4.4,1.55,3],[-16.4,-34.6,5.2,4.6,.06,3.2],[-10.4,-34.2,5.4,4.4,0,2.9],[-4.4,-35,5,4.4,.05,3.3],[4.5,-28.6,4.6,3.6,1.5,3],[1.6,-35.4,4.6,4,0,2.8]].map(([e,o,t,n,s,a])=>({x:e,z:o,w:t,d:n,a:s,h:a+.6,rise:.95,ridge:.5})),r4=[[_n[0],0,15,126,1],[_n[1],20,14,112,1],[_n[2],30,14,117,1],[_n[3],25,14,124,1],[_n[4],42,12,118,1],[_n[5],54,10,90,.42],[xs[3],35,9,104,1],[xs[2],46,9,110,1],[xs[6],56,9,108,1]],G0=r4.map(([e,o,t,n,s])=>({house:e,from:o,rise:t,out:n,most:s})),vc=(e,o)=>e.most*wo(o,e.from,e.from+e.rise)*(1-wo(o,e.out-24,e.out)),hc=e=>G0.reduce((o,t)=>o+vc(t,e),0)/7.4,i4=(e,o,t,n)=>{let s=n[0]-t[0],a=n[1]-t[1],r=On(((e-t[0])*s+(o-t[1])*a)/(s*s+a*a),0,1);return O1(e-t[0]-s*r,o-t[1]-a*r)},c4=[[4.5,1.12,[[-61.4,21.3],[15.1,21.1],[100.3,35.9]]],[3,.92,[[15.1,21.1],[11.6,-14.9],[-1.5,-112.3]]],[3,.92,[[11.6,-14.9],[55.8,-19.2]]],[3,.92,[[-45.2,-33.6],[-39,21.6]]],[3,.92,[[-57.1,50.6],[-15.8,47.3],[20.3,50.1],[52,55.5]]]],Sf=[[-25.8,8.6,-21.5,1.6],[-25.8,6,-38,-21.5],[-36.6,-15.6,1.6,16.8]];function Uo(e,o){let t=0;for(let[n,s,a,r]of Sf)t=rn(t,.6*On(1+2*M0(e-n,s-e,o-a,r-o),0,1));for(let[n,s,a]of c4)for(let r=1;r<a.length;r++)t=rn(t,s*On((n+.5-i4(e,o,a[r-1],a[r]))*2,0,1));return t}function Nn(e){let o=[0];for(let n=1;n<e.length;n++)o.push(o[n-1]+O1(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));let t=o.at(-1);return{pts:e,length:t,put(n,s){n=On(n,0,t);let a=1;for(;a<e.length-1&&o[a]<n;)a++;let r=(n-o[a-1])/(o[a]-o[a-1]||1);return s.x=e[a-1][0]+(e[a][0]-e[a-1][0])*r,s.z=e[a-1][1]+(e[a][1]-e[a-1][1])*r,s}}}var pc={x:0,z:0},dc={x:0,z:0};function gc(e,o,t){return e.put(o-t,pc),e.put(o+t,dc),Math.atan2(pc.z-dc.z,dc.x-pc.x)}var Af=(e,o,t)=>{let n=(o-e)%(2*at);return n>at&&(n-=2*at),n<-at&&(n+=2*at),e+n*t},C1=Nn([[-57.5,23.35],[-41,23.35],[-30,20.4],[-23,19.35],[3,19.3],[9,19.15],[19,19.75],[57.5,26.4]]),z1=Nn([[57.5,30.5],[15.1,23.2],[-24,23],[-57.5,23.35]]),l4=Nn([[-57.5,23.4],[-27,24.1],[-13,22.7],[10,21.8],[21,20.1],[57.5,26.4]]),A0=[{type:"fire",path:C1,name:"01",keys:[[20,0],[33,66,1],[36,66],[41,60.6],[152,60.6],[163,C1.length,-1]]},{type:"fire",path:C1,name:"02",keys:[[31,0],[42,50.6,1],[154,50.6],[166,C1.length,-1]]},{type:"fire",path:z1,name:"03",keys:[[38,0],[47,31,1],[153,31],[165,z1.length,-1]]},{type:"medic",path:z1,name:"",keys:[[46,0],[54,20,1],[155,20],[167,z1.length,-1]]},{type:"police",path:l4,name:"",keys:[[11,0],[19,30.5,1],[141,30.5],[149,0,-1]]}],f4=A0,u4={fire:[2.7,3.1],medic:[.9,2.6],police:[-.2,1.75]};function bc(e,o,t){let{keys:n,path:s}=e,a=n[0][1];for(let r=1;r<n.length;r++){let[i,u]=n[r-1],[c,f,l]=n[r];if(o<=i)break;let p=M0(1,(o-i)/(c-i));a=u+(f-u)*(l===1?1-(1-p)**2:l===-1?p*p:p*p*(3-2*p))}return s.put(a,t),t.angle=gc(s,a,2.6),t.size=On(M0(a,s.length-a)/5,.001,1),t}var I1=[[-9.2,5.1,19.3,-9.4,6.6,-1.6,-12.6,7,-9.5,6.5,60,114],[3,2.35,-2.7,-.6,6.4,-9.6,-7.6,6.9,-10.6,2.6,59,120],[1.9,2.35,-18,-9,6.6,-22,-3,6.6,-25.4,2.6,64,134],[-19.3,2.35,4.4,-10,6.4,-3,-11.8,7,-12,3.6,57,138],[29,5.1,25.7,2.4,6.5,-9,-1.5,6.4,-24,10,63,112],[-1.2,2,-3.7,-4.2,4.6,-4.6,-3.6,5.6,-6.4,.7,13,55]];var Hf=[[[6.8,18.2],[9.6,18],[12.4,16.6],[12,8],[10.4,0],[8.6,-2.4],[3.2,-2.75]],[[7.2,19],[10.6,18.8],[13.2,16],[12.8,6],[10.8,-8],[8.6,-16.4],[2.2,-18]],[[-10.6,18.2],[-15.2,17.8],[-18.2,15],[-17.6,9],[-19,4.4]],[[26,26.6],[25.4,27.4],[25.2,28.6]]],Cf=[[43,55,140,149],[45,60,140,149],[46,55,140,148],[50,53,140,144]],mr=12850716,xr=15986662,U0=1909030,L1=2243658,vr=16171546,B1=9147803,zf=10133664,p4=9853242,d4=8083e3,h4=15754783,m4=new dt,k1=e=>({...e,box:(o,t,n,s,a,r,i)=>e.m.shape(m4,o,t,n,s,a,r,i,0,!1,8),shape:(o,t,n,s,a,r,i,u,c=0)=>e.m.shape(o,t,n,s,a,r,i,u,c,!1,8)}),Fn=new He(.5,.5,1,12),Gn=Fn.clone().rotateX(at/2),kf=new f0(.5,.13,6,12);function x4(e,o){let{box:t,shape:n,light:s}=e;for(let a of[2.55,-1.55,-2.75])for(let r of[-1,1])n(Gn,1382427,a,.5,r*.98,1,1,.32),n(Gn,12107457,a,.5,r*1.13,.5,.5,.08);t(U0,-.1,.66,0,7.7,.3,1.9),t(mr,2.75,1.72,0,2.1,1.95,2.3),t(L1,3.05,2.12,0,1.56,.72,2.34),t(L1,3.79,2.1,0,.06,.78,2),t(xr,2.75,1.2,0,2.14,.2,2.34),t(xr,3.9,.72,0,.2,.34,2.3),t(mr,-1.2,1.86,0,5.4,2.05,2.36),t(xr,-1.2,1.42,0,5.44,.22,2.4),t(vr,-1.2,1.14,0,5.44,.1,2.4);for(let a of[-1,1]){for(let r of[-3.1,-.05])t(zf,r,2.15,a*1.19,1.25,1.1,.05);for(let r=0;r<4;r++)t(8160647,-3.1,1.78+r*.25,a*1.22,1.25,.03,.03);n(kf,14201146,.72,1.95,a*1.2,.7,.7,.5),s(16773314,3.98,1.12,a*.82,.08,.24,.36),s(16726818,-3.94,1.1,a*.95,.06,.24,.26),t(B1,-1.4,3.14,a*.38,5.2,.1,.09),e.text("PEMADAM",-1.55,2.62,a*1.22,2.5,a>0?0:at,"#a51118")}for(let a=0;a<11;a++)t(B1,-3.9+a*.5,3.14,0,.07,.07,.76);t(U0,2.7,2.78,0,.44,.14,1.6),s(16722466,2.7,2.93,-.45,.36,.18,.6),s(2784767,2.7,2.93,.45,.36,.18,.6),n(Fn,B1,1.1,3.2,0,.46,.6,.46),e.beam(14264108,[1.1,3.5,0],[.7,4,0],.1),e.text(o,2.75,1.7,1.18,.9,0,"#a51118")}function v4(e){let{box:o,shape:t,light:n}=e;for(let s of[1.6,-1.5])for(let a of[-1,1])t(Gn,1382427,s,.38,a*.86,.76,.76,.26),t(Gn,12107457,s,.38,a*.98,.38,.38,.07);o(xr,-.45,1.42,0,4.1,1.75,1.95),o(xr,2,1.02,0,1.2,.95,1.9),o(L1,1.72,1.72,0,.8,.66,1.86),o(mr,-.45,1.22,0,4.12,.26,1.98),o(3112266,-.45,.94,0,4.12,.1,1.98);for(let s of[-1,1])o(mr,-1,1.84,s*.985,.6,.18,.02),o(mr,-1,1.84,s*.985,.18,.6,.02),n(16773314,2.61,1,s*.7,.05,.22,.32);o(U0,.9,2.36,0,.36,.12,1.3),n(16722466,.9,2.48,-.36,.3,.15,.5),n(2784767,.9,2.48,.36,.3,.15,.5)}function g4(e){let{box:o,shape:t,light:n}=e;for(let s of[1.4,-1.35])for(let a of[-1,1])t(Gn,1382427,s,.34,a*.78,.68,.68,.24),t(Gn,12107457,s,.34,a*.9,.34,.34,.06);o(3487807,0,.72,0,4.4,.58,1.74),o(3487807,-.25,1.24,0,2.2,.5,1.56),o(L1,-.25,1.25,0,2.24,.36,1.6),o(vr,0,.68,0,4.42,.12,1.77);for(let s of[-1,1])n(16773314,2.21,.78,s*.62,.04,.16,.3);o(U0,-.2,1.54,0,.3,.1,1.1),n(2784767,-.2,1.64,0,.26,.14,1)}function Mf({x:e,z:o,w:t,d:n,a:s,h:a,rise:r,ridge:i},u,c){let f=a0(s),l=ft(s),p=t/2+u,m=n/2+u,h=t*i+(i===.5?u:0),v=a+u*.8,d=v+r,g=(T,P,S)=>[e+f*T+l*S,P,o-l*T+f*S,T,S],x=[g(-p,v,-m),g(-p,v,m),g(p,v,m),g(p,v,-m)],b=g(-h,d,0),w=g(h,d,0),y=T=>[T[0],0,T[2],T[3],T[4]],A=(T,...P)=>c(T,...P);for(let T=0;T<4;T++){let P=x[T],S=x[(T+1)%4];A(0,P,y(P),y(S)),A(0,P,y(S),S)}A(1,x[1],x[2],w),A(1,x[1],w,b),A(1,x[3],x[0],b),A(1,x[3],b,w),A(2,x[0],x[1],b),A(2,x[2],x[3],w)}function Tf({w:e,d:o,h:t,rise:n,ridge:s},a,r){return t+n*On(M0(1-2*F1(r)/o,(.5-F1(a)/e)/rn(.001,.5-s)),0,1)}var ms=({x:e,z:o,a:t},n,s)=>[e+a0(t)*n+ft(t)*s,o-ft(t)*n+a0(t)*s];function b4(e,o,t){let{x:n,z:s,w:a,d:r,a:i,h:u,rise:c}=o,f=e.frame(n,s,i),l=[12166538,8362893,12826272,10254938,9085099][t%5],p=.55,m=e.m;f(l,0,(u+p)/2,0,a,u-p,r);for(let A=0;A<4;A++)f(7166536,0,p+.35+A*(u-p-.3)/4,0,a+.03,.05,r+.03);let h=z(t,3)<.5?1:-1;f(5913898,-a*.2,p+.95,h*r/2,.85,1.9,.09),f(2831418,a*.22,p+1.35,h*r/2,.9,.7,.07),f([3108782,11881010,4030560][t%3],0,u-.35,h*(r/2+.5),a*.8,.05,1.05);let v=9,d=a0(i),g=ft(i),x=a/2+.25,b=r/2+.3,w=u-c*.6/r,y=(A,T,P)=>m.vertex(n+d*A+g*P,T,s-g*A+d*P);for(let A=0;A<v;A++){let T=-x+2*x*A/v,P=T+2*x/v,S=.03*(A%2),E=z(t*17+A,5);m.c.setHex(E<.3?p4:E<.42&&t%3===1?3831984:A%2?zf:8818062);for(let M of[1,-1]){let R=m.next;y(T,w+S,M*b),y(P,w+S,M*b),y(P,u+c+S+.03,0),y(T,u+c+S+.03,0),m.indices.push(...M>0?[R,R+1,R+2,R,R+2,R+3]:[R,R+2,R+1,R,R+3,R+2])}}for(let A=0;A<3;A++){let[T,P]=ms(o,(A-1)*a*.3,(A%2?1:-1)*r*.22);e.shape(kf,1513755,T,u+c*.6+.08,P,.5,.9,.5,A)}}function ps(e,o,t,{gesture:n=0,busy:s=n,fade:a=!1,profile:r,still:i,turn:u=0}={}){for(let p of t)p.path=Nn(p.pts),p.end=p.at+p.path.length/p.speed;let[c,f]=t[0].pts[0],l=e(c,f,u,n,(p,m)=>{let h=o(),v=null,d=u;for(let x of t){if(h<x.at)break;v=x}p.distance=0,p.clip=qo,p.gesture=n,p.weight=1,p.lean=0;let g=a?.001:1;if(!v)p.x=c,p.z=f;else{let x=M0(v.path.length,(h-v.at)*v.speed);v.path.put(x,p);let b=t[t.indexOf(v)-1]?.turn??u,w=v.turn??0;d=v.path.length<.05?w:Af(b,Af(gc(v.path,x,.5),w,wo(x,v.path.length-.9,v.path.length)),wo(h,v.at-.01,v.at+.45)),h<v.end&&(p.distance=.02+x,p.gesture=s,p.clip=v.speed>2?io:qo),a&&(g=On(v===t[0]?x/1.6:v===t.at(-1)?(v.path.length-x)/1.6:1,.001,1))}p.heading=d,p.size=g,p.carry=h,p.distance||i?.(p,m,h),p.y=Uo(p.x,p.z)},!1,r);return l.y=Uo(c,f),l}var Sa=Nn([[15.4,24.7],[15.6,17.4],[14.4,8],[12.8,-1],[9.4,-3.6],[3,-4],[-.4,-3.8]]),gr=24,_1=Sa.length/(gr-1),Ln=[13,56],mc=e=>wo(e,Ln[0]-1,Ln[0]+2)*(1-wo(e,Ln[1]-1,Ln[1]+1)),N1=1.15;function y4(e,o,t){let n=()=>xc(t.elapsed),{box:s,shape:a,beam:r}=e;for(let[x,[b,w,y,A]]of Sf.entries())s([10327172,9800829,10721929][x],(b+w)/2,.25,(y+A)/2,w-b,.7,A-y);for(let x=0;x<34;x++){let b=-35+z(x,41)*18,w=2.6+z(x,42)*13.4;x<16&&s([9274742,11577238][x%2],b,.603+.0015*x,w,1.6+z(x,43)*2.4,.012,1.2+z(x,44)*2)}e.actor(x=>{for(let[b,w]of xs.entries())b4(x,w,b)},x=>{x.scale.y=t.tall??1});let i=[11.35,16.35],u=16.4,c=.95;{let{box:x}=k1(e);for(let b of i)x(15262159,b,c+1.75,u,.42,3.6,.42),x(3112266,b,c+.5,u,.5,1.1,.5),x(3112266,b,c+3.6,u,.56,.14,.56);x(3112266,13.85,c+3.95,u,5.7,.8,.24),x(vr,13.85,c+4.4,u,5.9,.1,.32);for(let b of[-1,1])e.text("GANG MELATI",13.85,c+3.95,u+b*.13,4.6,b>0?0:at,"#1f6a3b")}for(let x=0;x<9;x++)s(x%2?U0:vr,11.85+x*.5,c+2.35,u+.02,.5,.18,.14);e.text("MAKS 2,1 M",13.85,c+2.75,u+.08,1.7,0,"#b3261e");let f=[[9.3,3.4],[7.5,-20.6],[-17,-29.8],[-16.7,1.2],[-35.4,14.6]];for(let[x,b]of f){let w=Uo(x,b);a(Fn,9080202,x,w+3.7,b,.2,7.4,.2),s(7172206,x,w+6.9,b,.9,.09,.09),s(5001812,x+.18,w+4.6,b,.3,.5,.26)}for(let x=1;x<f.length;x++)for(let b=0;b<3;b++){let[w,y]=f[x-1],[A,T]=f[x],P=Uo(w,y)+6.95-b*.14,S=Uo(A,T)+6.95-b*.14;for(let E=0;E<6;E++){let M=E/6,R=(E+1)/6,H=(b-1)*.35,C=_=>P+(S-P)*_-(1.1+.3*b)*4*_*(1-_);r(U0,[w+(A-w)*M+H,C(M),y+(T-y)*M],[w+(A-w)*R+H,C(R),y+(T-y)*R],.018)}}for(let[x,[b,w]]of[[-18,-31.4],[-25,-29.4],[6.6,-23],[-34.6,2.8],[8.2,1.2]].entries()){let y=Uo(b,w),A=[15759905,2979e3,15759905,2979e3,15328472][x];for(let T of[-.5,.5])for(let P of[-.5,.5])s(B1,b+T,y+.8,w+P,.08,1.6,.08);a(Fn,A,b,y+2.25,w,1.25,1.3,1.25),a(Fn,A,b,y+2.96,w,.6,.14,.6)}for(let[x,[b,w]]of[[8.9,-6.2],[8.3,-7],[-19.6,-23],[-17,-6.4],[-26.4,5],[8.8,7.4]].entries())a(Fn,[2979e3,3752266,11879727][x%3],b,Uo(b,w)+.45,w,.6,.9,.6);for(let[x,b,w,y]of[[-19.8,-21,-19.8,-14.6],[1.4,-.6,7.4,-.4],[-34.8,6,-34.8,11]]){let A=Uo(x,b);for(let[T,P]of[[x,b],[w,y]])s(d4,T,A+1,P,.09,2,.09);r(14275784,[x,A+1.95,b],[w,A+1.95,y],.015);for(let T=0;T<6;T++){let P=(T+.6)/6.2,S=F1(w-x)>F1(y-b);s([15262421,13189423,3897525,15053370,5345630,11889312][T],x+(w-x)*P,A+1.95-.4,b+(y-b)*P,S?.62:.04,.75,S?.04:.62)}}for(let x=0;x<9;x++){let[b,w]=x<4?[17.6+x*.72,19.1+x*.1]:[-34.6+(x-4)*.75,15.4],y=Uo(b,w),A=at/2+.12*ft(x*3),T=[11739178,2764339,3108782,15197146][x%4],P=e.frame(b,w,A);for(let S of[.62,-.6])a(Gn,1382427,b+a0(A)*S,y+.3,w-ft(A)*S,.6,.6,.12,A);P(T,.05,y+.52,0,.7,.3,.24),P(U0,-.38,y+.76,0,.8,.12,.26),P(T,.5,y+.74,0,.18,.5,.22),P(U0,.48,y+1.02,0,.08,.06,.62)}{s(3108782,20.6,1.1+.8,22.4-3.4,1.9,.9,.9),s(14674414,20.6,1.1+1.6,22.4-3.4,1.7,.7,.8),s(15053370,20.6,1.1+2.15,22.4-3.4,2.3,.1,1.4);for(let y of[-1,1])a(Gn,1382427,20.6+y*.6,1.1+.3,22.4-2.95,.6,.6,.1);e.text("BAKSO",20.6,1.1+.85,22.4-2.93,1.6,0,"#1f5a90")}let l={};for(let x of A0)e.actor(b=>x.type==="fire"?x4(k1(b),x.name):x.type==="medic"?v4(k1(b)):g4(k1(b)),b=>{bc(x,n(),l),b.visible=l.size>.01,b.position.set(l.x,1.14,l.z),b.rotation.y=l.angle,b.scale.setScalar(l.size)});e.actor(x=>{for(let[b,w,y,A]of[[-33.6,16.4,-33.6,25.2],[44.6,22.4,43,30.2]]){let P=O1(y-b,A-w),S=Math.atan2(b-y,A-w)*-1,E=x.frame((b+y)/2,(w+A)/2,S);for(let M=0;M<=3;M++){let R=b+(y-b)*M/3,H=w+(A-w)*M/3;x.shape(Fn,h4,R,.5,H,.12,1,.12),x.shape(Fn,U0,R,.04,H,.5,.08,.5)}for(let M=0;M<18;M++)E(M%2?U0:vr,0,.86,(M-8.5)*P/18,.03,.16,P/18)}},x=>{let b=n(),w=wo(b,57,59)*(1-wo(b,140,142));x.visible=w>.02,x.position.y=1.14,x.scale.y=rn(.02,w)});let p=(x,b)=>{x.lean=.05*ft(b*1.3+x.phase*7)},m=[[-18.6,-29],[-18.2,-22],[-18.4,-15],[-18.3,-9],[-18.4,-3.5],[5.4,-19.4],[3.4,-17],[6.4,-1.2],[4.6,-.6],[3.8,-24.6]];for(let x=0;x<34;x++){let b=x%2,w=b?x%5:5+x%5,[y,A]=m[w],T=[y+1.1*(z(x,11)-.5),A+2*(z(x,12)-.5)],P=2.3+z(x,13)*.7,S=b?1+n0(x/2)*2.5*(.8+.4*z(x,14)):1+n0(x/2)*1.55*(.8+.4*z(x,14)),E;if(b){let k=n0(x/2),B=-34.4+k%5*2.6+2*z(x,15),F=3.6+n0(k/5)*3.1+2.2*z(x,16);E=[T,[-18.2+.6*z(x,17),-1],[-18.6,4.6],[-20.4,F],[B,F]]}else{let k=n0(x/2),B=9-k*1.75,F=13.1+z(x,18)*1.6;E=[T,...A<-10?[[8.4,-17],[10.2,-9]]:[[9.6,-1.5]],[12.4,6],[F,17],[F-1.4,22.6],[B+2,24.75],[B,24.9+.3*z(x,19)]]}let M=x%3?1+x%7:0,R=b?.6+.9*z(x,20):at/2+.8*(z(x,20)-.5),H={at:S,pts:E,speed:P,turn:R},C={at:b?139+z(x,21)*7:132.5+z(x,21)*2.4,pts:[...E].reverse(),speed:b?2.1:2.7,turn:-R},_=ps(o,n,[H,C],{gesture:M?ke:0,turn:-R,profile:[nt,nt,Qa,Tt][x%7<4?0:x%7-3],still(k,B,F){let U=F>H.end&&F<C.at;k.gesture=U?F>126&&F<134?pe:[ze,pe,bt,0][x%4]:k.gesture,k.weight=k.gesture===pe?.5+.5*ft(B*3+x):1,k.lean=.05*ft(B*1.3+x)}});M&&(_.load={kind:M,go:H,back:C,turn:R})}let h={x:0,z:0};for(let x=0;x<gr;x++){Sa.put(x*_1,h);let b=gc(Sa,x*_1,.6),w=b+at/2*(x%2?1:-1),y=[h.x-.44*a0(w),h.z+.44*ft(w)],A=[y[0]+(z(x,31)-.5)*2.2,y[1]+(x<4?-3-z(x,32)*2:(z(x,32)-.5)*3)];x>15&&(A[1]=M0(rn(A[1],-4.9),.2));let T=3+x*.72,P=[y];for(let E=x*_1-1.6;E>T;E-=1.6)Sa.put(E,h),P.push([h.x,h.z]);Sa.put(T,h),h.z>16?P.push([15.6,19.6],[22.6+x*.75,20.7+.5*(x%2)]):P.push([h.x+.75,h.z]);let S=x%3?1.9:at/2;ps(o,n,[{at:7.4+z(x,33)*2,pts:[A,y],speed:1.5,turn:w},{at:Ln[1]+.4+(gr-x)*.06,pts:P,speed:1.7,turn:S},{at:139.5+z(x,34)*3.5,pts:[...P].reverse().slice(0,-1).concat([A]),speed:1.6,turn:S}],{turn:S,still(E,M,R){let H=mc(R);R>Ln[0]-2&&R<Ln[1]+.4?(E.gesture=ke,E.weight=H,E.heading=w-(x%2?1:-1)*.85*H*a0(at*(R/N1-x)),E.lean=.12*H*ft(at*(R/N1-x))):(E.gesture=R>126&&R<134||x%3===0?pe:x%3===1?ze:0,E.weight=.5+.5*ft(M*4+x))}})}let v=[[0,0,[8.3,19.3]],[1,0,[8.5,20.2]],[2,1,[-12,18.7]]];for(let[x,b,w]of v)for(let y=0;y<3;y++){let[A,T]=Cf[x],P=Nn(Hf[x]),S=[w],E=P.length-y*1.35-(y?.3:.15);for(let B=3;B<E-1;B+=2)P.put(B,h),S.push([h.x+.35*(y-1),h.z]);P.put(E,h),S.push([h.x,h.z]);let M=Nn(S).length,R=I1[[1,2,3][x]],H=B=>Math.atan2(-(Rf(R,B,5)-_),Rf(R,B,3)-C),C=S.at(-1)[0],_=S.at(-1)[1],k=ps(o,n,[{at:A+y*.5,pts:S,speed:M/(T-A-1),turn:H(T)},{at:138.3+y*.4,pts:[...S].reverse(),speed:M/10.5,turn:0}],{gesture:Ve,fade:!0,profile:ko,still(B,F,U){B.size>.5&&U<138.3&&(B.heading=H(U),B.lean=.1+.03*ft(F*9+y))}});k.tint=x===1?14247455:2437706,k.helmet=!0}let d=(x,b,w,y,A,T,P,S,E,M=145,R=1.7)=>{let H=ps(o,n,[{at:x,pts:[[y,A],[b,w]],speed:R,turn:T},{at:M,pts:[[b,w],[y,A]],speed:R,turn:T}],{gesture:0,fade:!0,turn:T,profile:Pn,still(C,_,k){C.gesture=k>126&&k<133?pe:P,C.weight=P===pe?.6+.4*ft(_*4+b):1,C.lean=.03*ft(_*1.1+b)}});H.tint=S,H.helmet=E};d(44,-.6,21.5,-2.6,20.9,at/2,Ve,2437706,!0),d(45,-10.6,21.5,-8.6,20.9,at/2,Ve,2437706,!0),d(50,25,28.4,26.6,26.9,-at/2,Ve,14247455,!0),d(43,9.6,21.6,5,21.1,.9,pe,15262418,!0),d(50,28.2,22.9,27.6,23.6,at/2,Ve,14247455,!0),d(47,-14.8,18.4,-11.6,18,2,pe,2437706,!0),d(57,33.2,27.2,34.7,26.9,2.4,ze,15331305,!1),d(57.5,33.4,25.7,34.7,25.8,-2.4,ze,15331305,!1),d(58,36.4,24.3,35.4,25,1.6,bt,15331305,!1),d(20,-31.3,25,-29.8,24.9,at,pe,4866616,!1,136),d(19.1,-32.6,17.6,-29.9,22.6,at,Ve,4866616,!1,136,2.8),d(22.6,41.2,23.9,38.6,21.4,-.2,pe,4866616,!1),d(23,42.6,22.4,38.6,21.4,0,Ve,4866616,!1);let g=x=>(x<-15.8?47.3+(-15.8-x)*.08:47.3+(x+15.8)*.0776)-1.7;for(let x=0;x<78;x++){let b,w,y,A;if(x<20){let R=-39.9+x%4*1.15+.5*z(x,51),H=5+n0(x/4)*3+1.6*z(x,52);b=[R,H],w=[-44.2,-24],y=[[-42.6,-10],[-40.4,2]],A=.55+.3*z(x,53)}else if(x<44){let R=x-20,H=46.4+R%6*1.75+.7*z(x,51),C=21.1+(H-15.1)*.1737;b=[H,C-4.2-n0(R/6)*1.02-.25*z(x,52)],w=[58.2,b[1]+1.2],y=[],A=at-.35+.3*z(x,53)}else{let R=x-44,H=-36+R*1.62+.8*z(x,51);b=[H,g(H)+(R%3===2?1.3:0)+.3*z(x,52)];let C=H<-8?-1:1;w=[C*57,g(0)+(C<0?4.6:5.2)],y=[[C*(C<0?46:36),g(0)+(C<0?3.6:4.4)]],A=at/2+Math.atan2(H+8,60)*1.1+.2*(z(x,53)-.5)}let T=1.25+.5*z(x,55),P=x%5!==0&&x%5!==3,S=z(x,54)<.5,E=(R,H,C)=>{R.gesture=C>126.5&&C<134&&x%4?pe:P?bt:x%5?ze:pe,R.weight=R.gesture===pe?.5+.5*ft(H*(C>126&&C<134?7:2.4)+x):1,R.lean=.04*ft(H*1.2+x)},M=S?ps(o,n,[{at:0,pts:[b,[b[0]+.01,b[1]]],speed:9,turn:A}],{turn:A,still:E,profile:x%6?nt:Tt}):ps(o,n,[{at:9+z(x,56)*30,pts:[w,...y,b],speed:T+.9,turn:A},{at:138+z(x,57)*5,pts:[b,...[...y].reverse(),w],speed:rn(T+.9,Nn([w,...y,b]).length/23),turn:A}],{fade:!0,turn:A,still:E});M.phone=P,M.watch=A}}function Rf(e,o,t){let n=.5+.5*ft(o*.42+e[0]);return e[t]+(e[t+3]-e[t])*n}var pr=`
float hash(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return .55*vnoise(p)+.28*vnoise(p*2.1+7.3)+.17*vnoise(p*4.3+3.1);}
`,dr=`
uniform float uT,uTime,uScale,uNight,uFar;
float fire(vec4 l,float t){return l.w*smoothstep(l.x,l.x+l.y,t)*(1.-smoothstep(l.z-24.,l.z,t));}
`,ds=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,hr=[1,-.28];function w4(e,o,t){let n=()=>xc(e.elapsed),s=new ao;s.name="Api kampung";let a={uT:{value:0},uTime:{value:0},uScale:{value:1},uNight:{value:0},uFar:{value:1}},r={value:G0.map(L=>new Zt(L.house.x,L.house.h+.8,L.house.z,0))},i=new je(1,1);function u(L,I,D,ce,xe){let ae=new q0;ae.index=i.index,ae.setAttribute("position",i.attributes.position),ae.setAttribute("uv",i.attributes.uv);let ne=0;for(let[ye,be]of D){let rt=ne;ae.setAttribute(ye,new ro(Float32Array.from(I.flatMap(Lt=>Lt.slice(rt,rt+be))),be)),ne+=be}ae.instanceCount=I.length;let de=new Se(ae,ce);return de.name=L,de.frustumCulled=!1,de.renderOrder=xe,s.add(de),de}let c={transparent:!0,depthWrite:!1,blending:kr,blendSrc:Br,blendDst:_r},f=[],l=[],p=[];for(let[L,I]of G0.entries()){let D=I.house,ce=D.ridge<.5,xe=D.w*D.d,ae=Math.round(ce?26*I.most+4:11);for(let ye=0;ye<ae;ye++){let be=L*97+ye,rt=ye%5===4&&I.most===1,Lt=(z(be,61)-.5)*D.w*.86,Oa=(z(be,62)-.5)*D.d*.86;I.most<1&&(Lt=(-.46+.16*z(be,61))*D.w),rt&&(ye%2?Lt=D.w*.51*(ye%4<2?1:-1):Oa=D.d*.52);let Ps=rt?D.h*.62:Tf(D,Lt,Oa)-.25,[zr,ti]=ms(D,Lt,Oa),e2=O1(Lt,Oa)/D.w*12*z(be,63),m3=(ce?3.7:2.5)*(.6+.8*z(be,64))*(rt?.66:1);f.push([zr,Ps,ti,z(be,65),m3,.65+.7*z(be,66),0,I.from+e2,I.rise*.7,I.out-e2*.8,M0(1,I.most*1.8)])}ce&&I.most===1&&f.push([D.x,D.h+2.2,D.z,z(L,67),19,0,1,I.from,I.rise,I.out,.8]);let ne=Math.round(ce?(L?54:100)*(I.most<1?.35:1):24);for(let ye=0;ye<ne;ye++){let be=L*131+ye,[rt,Lt]=ms(D,(z(be,71)-.5)*D.w*.6,(z(be,72)-.5)*D.d*.6);l.push([rt,D.h+1.6,Lt,(ye+z(be,73)*.8)/ne,ce?1:.72,0,z(be,74),I.from-3,I.rise+4,I.out+8,M0(1,I.most*1.5)])}let de=ce?13:6;for(let ye=0;ye<de;ye++){let be=L*151+ye,[rt,Lt]=ms(D,(z(be,75)-.5)*D.w*.8,(z(be,76)-.5)*D.d*.8);l.push([rt,D.h+.6,Lt,(ye+z(be,77)*.8)/de,ce?1:.7,1,z(be,78),rn(60,I.from+22),9,I.out+46,1])}for(let ye=0;ye<(ce?20:9);ye++){let be=L*171+ye,[rt,Lt]=ms(D,(z(be,81)-.5)*D.w*.8,(z(be,82)-.5)*D.d*.8);p.push([rt,D.h+1.4,Lt,z(be,83),z(be,84),z(be,85),I.from,I.rise,I.out,I.most])}}let m=(L,I)=>z(L.key,111)-z(I.key,111);l.forEach((L,I)=>{L.key=I}),l.sort(m);let h={...a};u("Lidah api",f,[["aPos",3],["aSeed",4],["aLife",4]],Ko({...c,uniforms:h,vertexShader:dr+`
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
  p.x+=${hr[0].toFixed(2)}*h*h*s*.62+.25*sin(uTime*5.+aSeed.x*40.)*h;p.z+=${hr[1].toFixed(2)}*h*h*s*.62;
  vec4 w=modelMatrix*vec4(p,1.);
  w.xyz+=right*position.x*s*(.95+.5*fract(aSeed.x*7.))+normalize(vec3(0.,1.,0.)+up*.35)*h*s*(1.05+.85*fract(aSeed.x*13.));
  gl_Position=projectionMatrix*viewMatrix*w;
}`,fragmentShader:pr+`uniform float uTime,uNight;varying vec2 vUv;varying vec3 vHeat;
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
  }`+ds+"}"}),7);let v=[["aPos",3],["aSeed",4],["aLife",4]],d=Ko({...c,uniforms:h,vertexShader:dr+`
attribute vec3 aPos;attribute vec4 aSeed,aLife;varying vec2 vUv;varying vec4 vPuff;varying vec3 vTone;varying vec3 vEye;varying vec4 vSheet;varying vec2 vProj;
void main(){
  bool steam=aSeed.z>.5;
  float life=steam?8.:24.,k=uTime/life+aSeed.x,u=fract(k),age=u*life,turn=floor(k);
  float r=fract(sin(turn*12.7+aSeed.w*91.7)*4375.5),born=mod(uT-age,${In}.);
  float e=fire(aLife,born);
  vUv=uv;
  if(e<.02){gl_Position=vec4(2.,2.,2.,1.);return;}
  float big=aSeed.y*(.55+.45*e);
  vec3 p=aPos;p.y*=uScale;
  float up=steam?17.*(1.-exp(-age/5.)):128.*(1.-exp(-age/15.))*(.82+.3*r);
  p.y+=up*big;
  float drift=(steam?.42:.47)*pow(age,1.5)*(.86+.28*r);
  p.x+=${hr[0].toFixed(2)}*drift+(r-.5)*age*.36+sin(age*.8+r*20.)*.09*age;
  p.z+=${hr[1].toFixed(2)}*drift+(fract(r*7.)-.5)*age*.34;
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
}`,fragmentShader:pr+`varying vec2 vUv;varying vec4 vPuff;varying vec3 vTone,vEye;varying vec4 vSheet;varying vec2 vProj;uniform float uNight;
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
  gl_FragColor=vec4(col*a,a);`+ds+"}"}),g=u("Asap",l,v,d,5),x=d.clone();Object.assign(x,{uniforms:h,defines:{CORE:1},colorWrite:!1,depthWrite:!0});let b=new Se(g.geometry,x);b.name="Inti asap",b.frustumCulled=!1,b.renderOrder=11,s.add(b);let w=u("Bara",p,[["aPos",3],["aSeed",3],["aLife",4]],Ko({...c,uniforms:h,vertexShader:dr+`
attribute vec3 aPos,aSeed;attribute vec4 aLife;varying vec2 vUv;varying float vHot;
void main(){
  float life=3.+3.*aSeed.y,k=uTime/life+aSeed.x,u=fract(k),age=u*life;
  float r=fract(sin(floor(k)*7.1+aSeed.z*77.)*4375.5),e=fire(aLife,mod(uT-age,${In}.));
  vUv=uv;vHot=e*(1.-u*u)*(.6+.4*sin(uTime*13.+aSeed.z*50.));
  if(e<.05){gl_Position=vec4(2.,2.,2.,1.);return;}
  vec3 p=aPos;p.y=p.y*uScale+age*(2.8+2.4*r);
  p.x+=${hr[0].toFixed(2)}*age*age*.34+sin(age*2.3+r*30.)*(.5+.3*age);p.z+=(r-.5)*age*2.4+cos(age*1.9+aSeed.z*20.)*.6;
  vec4 c=viewMatrix*modelMatrix*vec4(p,1.);
  // Never thinner than a pixel or so, or they vanish from afar.
  float size=max(.17,-c.z*.0011/projectionMatrix[1][1]*2.4);
  c.xy+=position.xy*size;
  gl_Position=projectionMatrix*c;
}`,fragmentShader:"varying vec2 vUv;varying float vHot;void main(){float a=1.-smoothstep(.4,1.,length(vUv-.5)*2.);gl_FragColor=vec4(vec3(2.6,.95,.18)*a*vHot,a*vHot*.4);"+ds+"}"}),8),y={pos:[],nrm:[],aLife:[],aFace:[]},A=[],T=[],P=new te,S=new te,E=new te,M=(L,I,D)=>P.set(I[0]-L[0],I[1]-L[1],I[2]-L[2]).cross(S.set(D[0]-L[0],D[1]-L[1],D[2]-L[2])).normalize(),R=new dt().toNonIndexed(),H=new Ct,C=new zs;for(let[L,I]of G0.entries()){let{house:D}=I;if(Mf(D,.09,(ce,...xe)=>{let ae=M(...xe);for(let ne of xe)y.pos.push(ne[0],ne[1],ne[2]),y.nrm.push(ae.x,ae.y,ae.z),y.aLife.push(I.from,I.rise,I.out,I.most),y.aFace.push(ne[3],ne[4],ce,L*7.3+(I.most<1?100:0))}),I.most===1)for(let ce=0;ce<(D.ridge<.5?8:4);ce++){let xe=L*37+ce,ae=(z(xe,91)-.5)*D.w*.72,ne=(z(xe,92)-.5)*D.d*.62,[de,ye]=ms(D,ae,ne),be=Tf(D,ae,ne)+.32;H.makeRotationFromEuler(C.set((z(xe,93)-.5)*1.5,D.a+ce%2*at/2,(z(xe,94)-.5)*1.1));for(let rt=0;rt<R.attributes.position.count;rt++)P.fromBufferAttribute(R.attributes.position,rt).multiply(E.set(2.3+z(xe,95)*1.6,.17,.17)).applyMatrix4(H),S.fromBufferAttribute(R.attributes.normal,rt).transformDirection(H),y.pos.push(de+P.x,be+P.y,ye+P.z),y.nrm.push(S.x,S.y,S.z),y.aLife.push(I.from,I.rise,I.out,I.most),y.aFace.push(ce,0,3,L*7.3)}}let _=new Me;for(let[L,I,D]of[["position",y.pos,3],["normal",y.nrm,3],["aLife",y.aLife,4],["aFace",y.aFace,4]])_.setAttribute(L,new oe(I,D));let k=new We({color:16777215,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});k.onBeforeCompile=L=>{Object.assign(L.uniforms,a),L.vertexShader=`attribute vec4 aLife,aFace;varying vec4 vFace;varying vec3 vBurn,vAt;
`+dr+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vFace=aFace;vAt=position;
      float lost=1.-smoothstep(${In-17}.,${In-5}.,uT);
      vBurn=vec3(smoothstep(aLife.x+3.,aLife.x+aLife.y+13.,uT)*lost,fire(aLife,uT),lost);`),L.fragmentShader=`varying vec4 vFace;varying vec3 vBurn,vAt;uniform float uTime;
`+pr+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      totalEmissiveRadiance+=(vec3(1.1,.16,.008)*(rim*.95+vein*.4)+vec3(1.25,.24,.012)*hot)*vBurn.y*(.8+.2*sin(uTime*7.+vFace.w+n*9.));`)};let B=new Se(_,k);B.name="Atap hangus",B.receiveShadow=!0,B.frustumCulled=!1;let F=(L,I,D,ce)=>{for(let xe of[L,I,D])A.push(xe[0],xe[1],xe[2]),T.push(ce.x,ce.y,ce.z)};for(let L of[..._n,...xs])Mf(L,.06,(I,...D)=>F(...D,M(...D)));let U=56,ee=56,q=-47,G=-40,me=1.5,W=1.5,K=(L,I)=>{let D=q+L*me,ce=G+I*W;return[D,ce>26.4&&ce<44?.78:Uo(D,ce)+.07,ce]},re=new te(0,2,0),V=new te(0,1,0);for(let L=0;L<U;L++)for(let I=0;I<ee;I++){let D=K(L,I),ce=K(L+1,I),xe=K(L,I+1),ae=K(L+1,I+1),ne=G+(I+.5)*W,de=ne>26.4&&ne<44?re:V;F(D,xe,ae,de),F(D,ae,ce,de)}let N=new Me().setAttribute("position",new oe(A,3)).setAttribute("normal",new oe(T,3)),O=Ko({transparent:!0,depthWrite:!1,blending:ho,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:{...a,uFire:r},vertexShader:"varying vec3 vP,vN;void main(){vP=position;vN=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:pr+`uniform vec4 uFire[${G0.length}];uniform float uNight,uTime;varying vec3 vP,vN;
void main(){
  bool water=vN.y>1.5;float sum=0.;vec3 n=normalize(vN);
  float ripple=water?smoothstep(.35,.75,vnoise(vec2(vP.x*.9+sin(uTime*.7+vP.z)*.5,vP.z*2.6-uTime*1.3))):0.;
  for(int i=0;i<${G0.length};i++){
    vec4 f=uFire[i];if(f.w<.01)continue;
    vec3 l=f.xyz-vP;float d=dot(l,l);
    if(water)sum+=f.w*ripple*exp(-l.x*l.x*.016)*.42*exp((26.-vP.z)*.06);
    else sum+=f.w*(max(0.,dot(n,l)/sqrt(d))*.85+.15)*22./(26.+d);
  }
  float g=sum*(.1+.44*uNight);if(g<.004)discard;
  gl_FragColor=vec4(vec3(1.,.29,.035)*g,1.);`+ds+"}"}),$=new Se(N,O);$.name="Cahaya api",$.renderOrder=2,$.frustumCulled=!1;let J=new ao;J.add(B,$),s.add(J);let Ke={pos:[],nrm:[],aRun:[]};for(let[L,I]of Hf.entries()){let D=new xn(I.map(([de,ye],be)=>new te(de,L===3?be?be===1?1.05:.5:1.7:Uo(de,ye)+.08,ye)),!1,"centripetal"),ce=L===3?10:70,xe=new Da(D,ce,L===3?.13:.085,5),ae=xe.attributes.position,ne=xe.attributes.uv;for(let de=0;de<ae.count;de++){let ye=ne.getX(de);if(L<3){let be=D.getPointAt(ye);ae.setY(de,ae.getY(de)-be.y+Uo(be.x,be.z)+.09+1.1*wo(ye,.955,1))}}xe.computeVertexNormals();for(let de of xe.index.array)Ke.pos.push(ae.getX(de),ae.getY(de),ae.getZ(de)),Ke.nrm.push(xe.attributes.normal.getX(de),xe.attributes.normal.getY(de),xe.attributes.normal.getZ(de)),Ke.aRun.push(ne.getX(de),L)}let Y=new Me().setAttribute("position",new oe(Ke.pos,3)).setAttribute("normal",new oe(Ke.nrm,3)).setAttribute("aRun",new oe(Ke.aRun,2)),we={value:new Zt},ie=new We({color:14202202});ie.onBeforeCompile=L=>{L.uniforms.uRoll=we,L.vertexShader=`attribute vec2 aRun;varying vec2 vRun;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRun=aRun;`),L.fragmentShader=`varying vec2 vRun;uniform vec4 uRoll;
`+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      int i=int(vRun.y+.5);if(vRun.x>uRoll[i]-.0005)discard;
      if(i==3)diffuseColor.rgb=vec3(.03);else if(i==1)diffuseColor.rgb=vec3(.55,.06,.04);`)};let Ce=new Se(Y,ie);Ce.name="Selang",Ce.receiveShadow=!0,Ce.frustumCulled=!1,s.add(Ce);let Fe=[];for(let[L,I]of I1.entries()){let D=L===5,ce=D?26:90;if(!D)for(let xe=0;xe<14;xe++)Fe.push([xe/14,1/14,L,0,...I.slice(0,3),I[9],...I.slice(3,6),I[10],...I.slice(6,9),I[11]]);for(let xe=0;xe<ce;xe++)Fe.push([z(L*300+xe,101),z(L*300+xe,102),L,D?2:1,...I.slice(0,3),I[9],...I.slice(3,6),I[10],...I.slice(6,9),I[11]])}let vt=u("Semprotan air",Fe,[["aDrop",4],["aFrom",4],["aAim",4],["aNext",4]],Ko({...c,uniforms:h,vertexShader:dr+`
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
    float k=bucket?uT/${(N1*2).toFixed(2)}:uTime/(fly*1.25)+aDrop.x,u=fract(k),q=bucket?u*2.2-aDrop.x*.35:u*1.25;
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
}`,fragmentShader:pr+`uniform float uTime,uNight;varying vec2 vUv;varying vec4 vLook;
void main(){
  float a=vLook.x;
  if(vLook.z<.5){float e=1.-abs(vUv.x*2.-1.);a*=smoothstep(0.,.5,e)*(.62+.6*vnoise(vec2(vUv.x*3.,vLook.y*26.-uTime*17.)));}
  else a*=1.-smoothstep(.25,1.,length(vUv-.5)*2.);
  a=min(a,1.);if(a<.01)discard;
  vec3 c=mix(vec3(.8,.93,1.),vec3(.4,.5,.6),uNight)+vec3(.5,.22,.06)*uNight*smoothstep(.45,1.,vLook.y);
  gl_FragColor=vec4(c*a,a*.8);`+ds+"}"}),6),gt=Ko({transparent:!0,depthWrite:!1,blending:ho,vertexShader:"varying vec2 vUv;varying vec3 vC;void main(){vUv=uv;vC=instanceColor;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);c.xy+=position.xy*length(instanceMatrix[0].xyz);c.z+=.5;gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 vUv;varying vec3 vC;void main(){float d=max(0.,1.-length(vUv-.5)*2.);gl_FragColor=vec4(vC*(d*d*.8+pow(d,9.)*2.),1.);"+ds+"}"}),ge=t.filter(L=>L.phone),De=new Mt(i,gt,A0.length*2+ge.length);De.name="Lampu rotator",De.frustumCulled=!1,De.renderOrder=9;let c0=new Ie,$t=new Ct,St={x:0,z:0},Jn=[new Ie(1,.05,.03),new Ie(.06,.22,1),new Ie(.3,.42,.5)];for(let L=0;L<De.count;L++)De.setColorAt(L,Jn[L<A0.length*2?A0[L>>1].type==="police"?1:L%2:2]);s.add(De);let fn=(L,I,D)=>{let ce=new Mt(I,new We,D.length);return ce.name=L,ce.frustumCulled=!1,ce.castShadow=ce.receiveShadow=!0,D.forEach((xe,ae)=>{ce.setColorAt(ae,c0.setHex(xe)),ce.setMatrixAt(ae,$t.makeScale(0,0,0))}),s.add(ce),ce},Rs=t.filter(L=>L.helmet),La=fn("Helm",new Wo(.17,10,6,0,2*at,0,at*.56),Rs.map((L,I)=>I%4===3?15920608:15909656)),Hr=n0(gr/2),H0=fn("Ember",new He(.25,.18,.4,10,1),Array.from({length:Hr},(L,I)=>[13777710,2847428,3119959,15909404][I%4])),Z=[null,[1.7,.26,.85,14272432],[.95,.6,.16,2237995],[.6,.5,.45,11879727],[.7,.45,.5,3897525],[.5,1.15,.5,15328472],[.75,.55,.55,11831882],[.36,.62,.36,6266954]],se=t.filter(L=>L.load),Oe=fn("Barang",new dt,se.map(L=>Z[L.load.kind][3]));for(let L of[La,H0,Oe,De])L.instanceMatrix.setUsage(Po);let Ht=new te,Qe={x:0,z:0};function At(){let L=n();a.uT.value=L,a.uTime.value=e.elapsed%7200;for(let I=0;I<G0.length;I++)r.value[I].w=vc(G0[I],L)*(G0[I].house.ridge<.5?1:.5)*(.84+.1*ft(e.elapsed*8.3+I*2.1)+.08*ft(e.elapsed*13.7+I*4.7));for(let I=0;I<4;I++){let D=Cf[I];we.value.setComponent(I,wo(L,D[0],D[1])*(1-wo(L,D[2],D[3])))}Ce.visible=L>43&&L<149}function Qn(L,I){At();let D=n();for(let ae=0;ae<A0.length;ae++){bc(A0[ae],D,St);let ne=u4[A0[ae].type],de=D>A0[ae].keys[0][0]&&D<A0[ae].keys.at(-1)[0];for(let ye=0;ye<2;ye++){let be=e.elapsed*7.5+ae*1.7+ye*at,rt=de?St.size*rn(0,ft(be))*(2.3+2.6*a.uNight.value):0,Lt=(ye?1:-1)*.5;$t.makeScale(rt,rt,rt).setPosition(St.x+a0(St.angle)*ne[0]+ft(St.angle)*Lt,1.14+ne[1],St.z-ft(St.angle)*ne[0]+a0(St.angle)*Lt),De.setMatrixAt(ae*2+ye,$t)}}for(let ae=0;ae<ge.length;ae++){let ne=ge[ae],de=ne.gesture===bt&&!ne.distance?ne.size*.75*a.uNight.value:0;$t.makeScale(de,de,de).setPosition(ne.x+a0(ne.heading)*.3,ne.y+1.45*ne.scale,ne.z-ft(ne.heading)*.3),De.setMatrixAt(A0.length*2+ae,$t)}De.instanceMatrix.needsUpdate=!0;for(let ae=0;ae<Rs.length;ae++){let ne=Rs[ae],de=ne.size*1.06;$t.makeRotationY(ne.heading).scale(Ht.set(de,de,de)).setPosition(ne.x+a0(ne.heading)*(.03+ne.lean*.6),ne.y+1.62*ne.scale*ne.size,ne.z-ft(ne.heading)*(.03+ne.lean*.6)),La.setMatrixAt(ae,$t)}La.instanceMatrix.needsUpdate=!0;let ce=mc(D),xe=D/N1;for(let ae=0;ae<Hr;ae++){let ne=xe+ae*2,de=n0(ne),ye=wo(ne-de,.3,.95),be=(de%gr+ye)*_1;Sa.put(be,Qe);let rt=ce*On(M0(be,Sa.length+.3-be)*2.5,0,1);$t.makeScale(rt,rt,rt).setPosition(Qe.x,Uo(Qe.x,Qe.z)+.98-.16*ft(at*ye),Qe.z),H0.setMatrixAt(ae,$t)}H0.instanceMatrix.needsUpdate=!0,H0.visible=ce>0;for(let ae=0;ae<se.length;ae++){let ne=se[ae],{kind:de,go:ye,back:be}=ne.load,[rt,Lt,Oa]=Z[de],Ps=wo(D,ye.end,ye.end+.7)*(1-wo(D,be.at-.8,be.at)),zr=.46+.2*Ps,ti=ne.y+.98*ne.scale*(1-Ps)+Lt/2*Ps;$t.makeRotationY(ne.heading+at/2).scale(Ht.set(rt,Lt,Oa)).setPosition(ne.x+a0(ne.heading)*zr,ti,ne.z-ft(ne.heading)*zr),Oe.setMatrixAt(ae,$t)}Oe.instanceMatrix.needsUpdate=!0}let un;function pn(L,{night:I,height:D,scale:ce,eco:xe}){At(),a.uNight.value=I,a.uFar.value=1+1.9*wo(D,150,950),a.uScale.value=ce,e.tall=ce,J.scale.y=ce;let ae=D<750;un??(un=[...o.children.filter(ne=>ne.isInstancedMesh),La,H0,Oe]);for(let ne of un)ne.visible=ae;H0.visible=ae&&mc(n())>0,w.visible=!xe||ae,vt.visible=D<1400,g.geometry.instanceCount=xe?n0(l.length*.55):l.length,b.visible=!xe||D>300}let Qo={};function j0(L,I,D){let ce=n0(D/I);if(Qo[L]===ce)return!1;let xe=Qo[L]===void 0;return Qo[L]=ce,!xe}let Na;function Cr(){let L=e.elapsed,I=n(),D=Na;if(Na=I,D===void 0||I<D||I-D>1)return;if(D<126.6&&I>=126.6)return"cheer";if(D<34&&I>=34||D<43&&I>=43)return"horn";let ce=j0("siren",2.4,L),xe=j0("spray",1.6,L+.7),ae=j0("shout",4.3,L+.4),ne=j0("crackle",.42,L+.2);if(ce&&I>8&&I<56)return"siren";if(xe&&I1.some((de,ye)=>ye<5&&I>de[10]&&I<de[11]))return"spray";if(ae&&I<60)return"shout";if(ne&&hc(I)>.06)return I>64&&z(n0(L*7),7)<.3?"hiss":"crackle"}return At(),{group:s,update:Qn,stage:pn,cue:Cr,hear:1300,glow:L=>1+L*(.7+1.1*M0(1,hc(n())*1.4))}}function hs({ctx:e,bus:o,noise:t,random:n},s,a,r,i,u,c,f=.004){let l=e.currentTime+.02+u,p=e.createBufferSource(),m=e.createBiquadFilter(),h=e.createGain(),v=e.createStereoPanner();p.buffer=t,m.type=s,m.frequency.value=a,m.Q.value=r,h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(rn(2e-4,i),l+f),h.gain.exponentialRampToValueAtTime(1e-4,l+c),v.pan.value=n(-.6,.6),p.connect(m).connect(h).connect(v).connect(o),p.start(l,n(0,1.5)),p.stop(l+c+.02)}var E4={siren({ctx:e,bus:o,note:t},n){let s=e.currentTime+.02,a=.05*n;t(o,"sine",s,2.35,[520,980,980,520],a,-.5,.4,.06),t(o,"sine",s+.04,2.3,[528,995,990,524],a*.55,-.5,.4,.06)},horn({ctx:e,bus:o,horn:t,note:n},s){let a=e.currentTime+.02;for(let[r,i]of[[0,.38],[.5,.75]])for(let[u,c]of[[262,.075],[330,.055]])n(o,t,a+r,i,[u*.98,u,u*.985],c*s,-.1,.1,.06)},crackle(e,o){hs(e,"lowpass",190,.8,.2*o,0,.7,.2);for(let t=0;t<4;t++)hs(e,"bandpass",e.random(1400,4200),1.6,e.random(.05,.2)*o,e.random(0,.4),e.random(.02,.06))},hiss(e,o){hs(e,"highpass",3600,.5,.05*o,0,.6,.18)},spray(e,o){hs(e,"bandpass",1900,.45,.11*o,0,1.95,.35),hs(e,"highpass",4200,.4,.03*o,0,1.9,.4)},shout({ctx:e,bus:o,horn:t,note:n,random:s},a){let r=e.currentTime+.02;for(let i=0;i<2;i++){let u=s(210,330),c=s(-.6,.6),f=r+i*s(.3,.7);n(o,t,f,.2,[u,u*1.12],.028*a,c,c,.2),n(o,t,f+.22,.34,[u*1.35,u*1.5,u*1.15],.034*a,c,c,.14)}},cheer(e,o){let{ctx:t,bus:n,horn:s,note:a,random:r}=e,i=t.currentTime+.02;for(let u=0;u<13;u++){let c=u%3?r(220,360):r(130,190),f=i+r(0,.6),l=r(-.8,.8);a(n,s,f,r(.7,1.4),[c*.9,c*1.3,c*1.35,c],.02*o,l,l,.2)}for(let u=0;u<34;u++)hs(e,"bandpass",r(1100,1900),1.4,.09*o,.5+r(0,3),.07)}};var tp={};Ss(tp,{BAR:()=>s0,DOWN:()=>Ba,LAPS:()=>r0,LIFT:()=>k4,PULL:()=>ys,REACH:()=>D0,ROUND:()=>Kn,anniversary:()=>Lf,climber:()=>Wf,clocks:()=>yt,clog:()=>pt,clogRun:()=>zc,cracker:()=>ut,draw:()=>X4,egg:()=>st,eggRun:()=>kc,gateway:()=>V1,live:()=>$4,place:()=>M4,plank:()=>Nf,pole:()=>Xe,pull:()=>_c,sack:()=>$e,sackRun:()=>Hc,score:()=>Yf,sounds:()=>ep,tries:()=>Y1,tug:()=>Pe,winnerOf:()=>Cc});var M4=[-1588.05,6838.55,1.58,77,30,27,40,30,38,"Lapangan kampung Kuningan Barat",{road:!0,reach:46,far:1600,detail:900,view:[-1582,6839,46,84,39,1],portrait:[-1584,6838,64,98,46,0],start:8.6}],Q=Math.PI,{sin:j,cos:qe,abs:Dt,floor:qt,min:ws,max:Bt}=Math,Le=13836334,tt=16513006,Rt=16037166,Bf=9067059,Zo=13215580,To=2763825,Wn=3116884,cn=2385837,Ac=15695147,le=ot.smoothstep,Mo=ot.clamp,Ao=ot.lerp,If=new dt,za=new He(.5,.5,1,12),W0=new Wo(.5,10,7),Mc=new Nt(.5,1,10),K1=new f0(.5,.045,5,18),T4=new Ur(.5),Tc=new Nt(.7071,1,4).rotateY(Q/4),Lf=(e=Date.now())=>new Date(e+7*36e5).getUTCFullYear()-1945,R4=[[-31.8,32],[-33.2,25.6],[-37.2,6.8],[-38.6,-4],[-36.8,-20],[-34.2,-35],[-25.5,-32.6],[-17,-31.3],[-9.8,-32.4],[-8,-28.4],[.5,-28.2],[7,-29.6],[15,-31.3],[21,-31.7],[37,-31],[39,-28.3],[38,-14.5],[37.8,-8.7],[39.9,2.9],[32.8,9.6],[36.4,26.4],[35,28],[26,29.6],[19.8,31.6],[14.5,30.2],[3.6,31.6],[-3.4,33.2],[-6.2,29.9],[-12.5,31.2],[-14,28.8],[-26.8,31.6]],Kn=150,r0=50,ys=75,Ha=(e,o,t)=>((e+o)%t+t)%t,It={sack:0,clog:32,egg:17,cracker:14,tug:10,pole:9},yt={sack:e=>Ha(e,It.sack,r0),clog:e=>Ha(e,It.clog,r0),egg:e=>Ha(e,It.egg,r0),cracker:e=>Ha(e,It.cracker,r0),tug:e=>Ha(e,It.tug,ys),pole:e=>Ha(e,It.pole,Kn)},T0=(e,o)=>qt((e+It[o])/(o==="tug"?ys:r0)),G1=(e,o,t)=>le(e,o,o+.4)*(1-le(e,t-1,t)),$e={x:-20,z:14.4,gap:1.45,count:5,hop:1.3,hops:26};function Hc(e,o,t){let n=yt.sack(o),s=T0(o,"sack"),a=1.62+.26*z(s*11+e,5),r=qt(z(s,7)*5),i=7+qt(6*z(s,8)),u=Bt(0,(n-1)*a),c=0,f=-1;if(e===r){let d=1+i/a;n>d&&(f=(n-d)/2.8,u=f<1?i:(n-1-2.8)*a),c=f<0||f>1?0:le(f,0,.13)-le(f,.7,1)}u=ws(u,$e.hops);let l=u-qt(u),p=le(l,.2,.8),m=u>=$e.hops,h=Mo((n-25)/21,0,1),v=$e.hop*$e.hops;return t.x=$e.x+(n>25?v*(1-h):$e.hop*(qt(u)+p)),t.y=m?0:.34*j(Q*Mo((l-.2)/.6,0,1)),t.fall=c,t.done=m&&n<25,t.walk=n>25&&n<46?v*h:0,t.up=m?0:Dt(l-.5)<.3?1:0,t.heading=Q*(le(n,24.2,25)-le(n,46,47)),t.off=le(n,23.2,24)-le(n,47.2,48.4),t.time=$e.hops/a+1+(e===r?2.8:0),t}var yc={};function Cc(e,o){let t={sack:[$e.count,Hc],clog:[pt.count,zc],egg:[st.count,kc]}[e],n=0,s=1/0;for(let a=0;a<t[0];a++)t[1](a,o,yc),yc.time<s&&(s=yc.time,n=a);return{best:n,time:s}}var pt={x:-19.6,z:6.7,gap:2.15,count:3,cycles:17},Eo=1.36;function zc(e,o,t){let n=yt.clog(o),s=T0(o,"clog"),a=1.42+.22*z(s*7+e,15),r=qt(z(s,17)*3),i=(5+qt(5*z(s,18)))*Eo,u=pt.cycles*Eo,c=Bt(0,(n-1)*a),f=0;if(e===r){let p=1+i/a;if(n>p){let m=n-p;c=m<4.2?i:(n-1-4.2)*a,f=m<4.2?m:0}}t.d=ws(c,u),t.fall=f,t.done=c>=u&&n<27;let l=Mo((n-27)/18,0,1);return t.x=pt.x+(n>27?u*(1-l):t.d),t.walk=n>27&&n<45?u*l:0,t.heading=Q*(le(n,26.2,27)-le(n,45,46)),t.off=le(n,25,26)-le(n,46,47.4),t.time=1+u/a+(e===r?4.2:0),t}var P4=e=>e*e*e*(10+e*(6*e-15));function Nf(e,o){let t=e/Eo-o*.5,n=qt(t),s=t-n;return Eo*(n+(s>.5?P4((s-.5)*2):0)+.25+o*.5)}var S4=(e,o)=>{let t=e/Eo-o*.5,n=t-qt(t);return n>.5?.1*j((n-.5)*2*Q):0},st={x:-22,z:-.4,gap:1.15,count:5,length:18};function kc(e,o,t){let n=yt.egg(o),s=T0(o,"egg"),a=1.2+.24*z(s*13+e,25),r=e===qt(z(s,27)*5)||e===qt(z(s,28)*5),i=1+(4+7*z(s+e,29))/a,u=Bt(0,(n-1)*a),c=0;r&&n>i&&(c=n-i,u=c<3?(i-1)*a:(n-4)*a),t.v=c<3?c:0,u=ws(u,st.length);let f=Mo((n-24)/17,0,1);return t.done=u>=st.length&&n<24,t.d=u,t.x=st.x+(n>24?st.length*(1-f):u),t.walk=n>24&&n<41?st.length*f:0,t.heading=Q*(le(n,23.2,24)-le(n,41,42)),t.time=1+st.length/a+(r?3:0),t}var ut={x:12.4,z:-9.4,gap:1.42,count:6},Bc=(e,o)=>16+7*z(o*17+e,35);function H4(e,o){let t=yt.cracker(o),n=T0(o,"cracker");return t>34?le(t,35.5+e*1.35,36.3+e*1.35):Bt(0,1-qt(Mo((t-1)/Bc(e,n),0,1)*7)/7)}var Pe={x:-14.6,z:-10,team:7,gap:1.02,first:1.5,hold:1.29};function _c(e){let o=yt.tug(e),t=T0(e,"tug")%2?1:-1;return le(o,3,6)*(1-le(o,30,34))*(.62*j(o*.83+t)+.3*j(o*2.3))+t*2.5*le(o,30,34.4)*(1-le(o,46,55))}var Xe={x:2.6,z:-10.4,top:8.5,ring:7.75},C4=1.41,Of=[[0,0],[1,0],[2,0],[0,1],[1,1],[0,2],[1,2],[0,3],[0,4]],Gf=[1.2,3.35,5.4],Y1=[{at:-3,slip:27,top:7},{at:36,slip:59,top:8},{at:68,slip:0,top:8}],D0=96,Ba=109,Dn=0,Er=1,ka=2,j1=3,Uf=4,Rc=5;function Df(e,o,t){let n=0;for(;n<e.length-2&&e[n+1][0]<=o;)n++;let s=e[n],a=e[n+1]??s,r=Mo((o-s[0])/Bt(.01,a[0]-s[0]),0,1),i=s[4],u=le(r,0,1),c=i===j1,f=a[3]-s[3];return t.angle=Ao(s[1],a[1],u),t.radius=Ao(s[2],a[2],c?r*r:u),t.y=Bt(0,c?s[3]+f*r*r:s[3]+f*Mo(r+.045*j(r*Q*2*Bt(1,Math.round(Dt(f)/.8))),0,1)),t.mode=i===ka&&f>0?Er:i,t.u=r,t.climbing=i===Er&&f>0,t.moving=a[1]!==s[1]&&i!==j1&&i!==ka,t.now=o,t.slide=c,t}var z4=Of.map(([e,o],t)=>{let n=Gf[e],s=n+(e?o-1:o-2)*.52,a=2.6+.3*(t%2),r=[[-20,s,a,0,Dn]],i={},u=(...f)=>r.push(f),c=o*C4+(o===4?.52:0);for(let{at:f,slip:l,top:p}of Y1){let m=t<=p,h=f+[0,.3,.6,3,4.4,7.6,9.2,12.6,17.6][t],v=o*1.35+(o===4?1.4:0);if(m)if(u(h,s,a,0,Dn),u(h+1.7,n,o?.98:.43,0,o?Er:ka),o&&(u(h+1.7+v,n,.9,c,Er),u(h+2.2+v,n,.43,c,ka)),l){let d=l+(p===8?.12*(4-o):.12*(3-o)),g=1.05+.36*o+.2*e;for(Df(r,d,i);r.at(-1)[0]>d-.05;)r.pop();u(d,i.angle,i.radius,i.y,j1),u(d+.5+.3*o,n+(e?o-1:o-2)*.46,g,0,Uf),u(d+3.4+.2*t,n+(e?o-1:o-2)*.46,g,0,Dn),u(d+6.6+.12*t,s,a,0,Dn)}else{let d=Ba+.45*(4-o);u(d,n,o?.5:.43,c,o?j1:ka),u(d+.6+.42*o,n,1,0,Rc),u(d+3,s,2.2,0,Rc),u(131+t*.3,s,2.2,0,Dn),u(133+t*.3,s,a,0,Dn)}}return u(200,s,a,0,Dn),r});function Wf(e,o,t){let n=yt.pole(o);return Df(z4[e],n>Kn-6?n-Kn:n,t)}var k4={reach:D0,down:Ba},Un={sack:0,clog:0,egg:0,cracker:0,tug:0,pole:0,at:NaN},uo={};function Ca(e){if(Un.at===e)return Un;Un.at=e;for(let r of["sack","clog","egg"]){let i=T0(e,r),u=uo[r]??(uo[r]={n:NaN,time:0,best:0});if(u.n!==i){let f=Cc(r,e);u.n=i,u.time=f.time,u.best=f.best}let c=yt[r](e);Un[r]=Bt(.55*le(c,1,2)*(1-le(c,20,23)),G1(c,u.time,u.time+6))}let o=T0(e,"cracker"),t=uo.cracker??(uo.cracker={n:NaN,time:0,best:0});if(t.n!==o){t.n=o,t.time=99;for(let r=0;r<ut.count;r++){let i=1+Bc(r,o);i<t.time&&(t.time=i,t.best=r)}}let n=yt.cracker(e);Un.cracker=Bt(.5*le(n,1,2)*(1-le(n,22,25)),G1(n,t.time,t.time+6));let s=yt.tug(e);Un.tug=Bt(.65*le(s,2,4)*(1-le(s,40,43)),G1(s,33.5,42));let a=yt.pole(e);return Un.pole=Bt(.6*(1-le(a,126,130)),G1(a,D0,124)),Un}function B4(){let e=[],o=[],t=[],n=[],s=new Ie,a=(r,i,u,c,f)=>{e.push(...r),s.setHex(i),o.push(s.r,s.g,s.b),t.push(...u),n.push(c,f)};return{sheet(r,i,u,c,f,l,p,m,h,v=(d,g)=>[d,g]){let d=(g,x)=>{let[b,w]=v(g,x);return[0,1,2].map(y=>r[y]+i[y]*b+u[y]*w)};for(let g=0;g<c;g++)for(let x=0;x<f;x++){let b=l((g+.5)/c,(x+.5)/f);for(let[w,y]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let A=(g+w)/c,T=(x+y)/f;a(d(A,T),b,h,p(A,T),m(A,T))}}},triangle(r,i,u,c,f,l){a(r,c,f,0,l),a(i,c,f,0,l),a(u,c,f,.13,l)},blob(r,i,u,c,f,l,p){let m=r.index?r.toNonIndexed():r,h=m.attributes.position;for(let v=0;v<h.count;v++)a([u[0]+h.getX(v)*c,u[1]+h.getY(v)*f,u[2]+h.getZ(v)*c],i,l,.16,p)},count:()=>e.length/9,finish(){let r=new Me;for(let[c,f,l]of[["position",e,3],["color",o,3],["aDir",t,3],["aWave",n,2]])r.setAttribute(c,new oe(f,l));r.computeVertexNormals();let i=new We({vertexColors:!0,side:it,emissive:16777215,emissiveIntensity:0});i.customProgramCacheKey=()=>"lomba-cloth",i.onBeforeCompile=c=>{c.uniforms.uTime=ct.uTime,c.uniforms.uNight=ct.uNight,c.vertexShader=`attribute vec3 aDir;attribute vec2 aWave;uniform float uTime;varying float vFold;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          float fold=uTime*3.4+aWave.y;
          transformed+=aDir*aWave.x*(sin(fold)+.35*sin(fold*1.7+1.));
          vFold=cos(fold)*min(1.,aWave.x*5.);`),c.fragmentShader=`uniform float uNight;varying float vFold;
`+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          diffuseColor.rgb*=1.+.17*vFold;
          totalEmissiveRadiance+=diffuseColor.rgb*(.05+.42*uNight);`)};let u=new Se(r,i);return u.name="Kain dan bendera",u}}}var _4=(e,o)=>o<.5?Le:tt,Fc=(e,o,t,n,s,a,r,i,u=10)=>{let c=qe(r),f=j(r);e.sheet([o,t,n],[s*c,0,-s*f],[0,-a,0],u,2,_4,l=>.15*s*l,l=>i-l*5.4,[f,0,c])},Kf=["DIRGAHAYU REPUBLIK INDONESIA","HUT RI KE-","PANITIA & HADIAH","ES CAMPUR","START","FINISH","BALON","MERDEKA!"];function F4(e){let o=[],t=[],n=[];return{add(s,a,r,i,u,c,f=0){let l=o.length/3,p=qe(f)*u/2,m=j(f)*u/2,[h,v,d]=e[s];o.push(a-p,r-c/2,i+m,a+p,r-c/2,i-m,a+p,r+c/2,i-m,a-p,r+c/2,i+m),t.push(0,v,d,v,d,h,0,h),n.push(l,l+1,l+2,l,l+2,l+3)},finish(s){let a=new Me;a.setAttribute("position",new oe(o,3)),a.setAttribute("uv",new oe(t,2)),a.setIndex(n),a.computeVertexNormals();let r=new Se(a,new We({map:s,emissive:16777215,emissiveMap:s,emissiveIntensity:.12}));return r.name="Spanduk",r}}}var Ar=512,bs=Ar/8;function I4(){if(typeof document>"u")return null;let e=document.createElement("canvas");if(!e.getContext)return null;e.width=e.height=Ar;let o=e.getContext("2d"),t=["#c5202e","#c5202e","#1f5c9c","#1c8a63","#1f5c9c","#c5202e","#d9862a","#c5202e"];o.textAlign="center",o.textBaseline="middle",Kf.forEach((s,a)=>{o.fillStyle=t[a],o.fillRect(0,a*bs,Ar,bs),o.fillStyle="#fff8ea",o.font="800 "+(a?46:31)+'px "Segoe UI",system-ui,sans-serif',o.fillText(a===1?s+Lf():s,256,a*bs+bs/2+2,488)});let n=new l0(e);return n.colorSpace=hn,n.anisotropy=4,n}var L4=Kf.map((e,o)=>[1-(o*bs+1.5)/Ar,1-((o+1)*bs-1.5)/Ar,1]);function N4(){let e=new Or(R4.map(([a,r])=>new So(a,-r))),o=new Gr(e,{depth:1.7,bevelEnabled:!1}).rotateX(-Q/2).translate(0,-1.7,0);o.deleteAttribute("uv");let t=new We,n=a=>"("+a.toFixed(3)+")";t.customProgramCacheKey=()=>"lomba-ground",t.onBeforeCompile=a=>{a.vertexShader=`varying vec3 vSoil;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSoil=position;`),a.fragmentShader=`varying vec3 vSoil;
`+C0+`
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
      float worn=max(strip(p,vec2(${n(Xe.x)},${n(Xe.z)}),vec2(${n(Xe.x)},${n(Xe.z+.1)}),6.5),strip(p,vec2(-23.,${n(Pe.z)}),vec2(-6.,${n(Pe.z)}),3.));
      worn=max(worn,max(strip(p,vec2(-21.,17.3),vec2(16.,17.3),4.8),strip(p,vec2(-21.,9.),vec2(6.,9.),4.2)));
      worn=max(worn,max(strip(p,vec2(-20.,-30.),vec2(-24.,-13.),3.),strip(p,vec2(-22.,1.9),vec2(-3.,1.9),3.4)));
      worn=max(worn,strip(p,vec2(6.,-17.5),vec2(24.,-6.),3.4)*.85);
      float earth=smoothstep(.34,.66,worn*.62+n*.55);
      vec3 grass=mix(vec3(.16,.225,.08),vec3(.30,.35,.14),n)*(.86+.26*fine);
      vec3 soil=mix(vec3(.42,.27,.15),vec3(.60,.43,.27),n)*(.93+.12*fine);
      vec3 tone=mix(grass,soil,earth);
      float aa=max(fwidth(p.x),fwidth(p.y))+.02,chalk=.9*smoothstep(.12,.4,n+.15);
      float mark=lanes(p,${n($e.x-.45)},${n($e.x+$e.hop*($e.hops-1))},${n($e.z-$e.gap/2)},${n($e.gap)},5.,aa);
      mark=max(mark,lanes(p,${n(pt.x-.5)},${n(pt.x+(pt.cycles-.6)*Eo)},${n(pt.z-pt.gap/2)},${n(pt.gap)},3.,aa));
      mark=max(mark,lanes(p,${n(st.x-.35)},${n(st.x+st.length-.3)},${n(st.z-st.gap/2)},${n(st.gap)},5.,aa));
      float ringAt=length(p-vec2(${n(Xe.x)},${n(Xe.z)}));
      mark=max(mark,line(ringAt,4.1,aa));
      mark=max(mark,line(p.x,${n(Pe.x)},aa)*step(abs(p.y-${n(Pe.z)}),1.5));
      tone=mix(tone,vec3(.95,.93,.88),mark*chalk);
      if(vSoil.y<-.03)tone=vec3(.36,.24,.15);
      diffuseColor.rgb=tone;`)};let s=new Se(o,t);return s.name="Tanah lapang",s.receiveShadow=!0,s}function Pc(e,o,t,n,s){for(let r of[-.52,.52])e.shape(K1,To,o+r,t,n,.66,.66,.66);let a=(r,i,u=.026,c=s)=>e.beam(c,[o+r[0],t+r[1],n],[o+i[0],t+i[1],n],u);a([-.52,0],[-.08,-.02]),a([-.08,-.02],[.36,.44]),a([-.2,.42],[.36,.44]),a([-.08,-.02],[-.22,.5]),a([-.52,0],[-.2,.42]),a([.52,0],[.34,.58]),e.beam(To,[o+.34,t+.58,n-.25],[o+.34,t+.58,n+.25],.026),e.box(To,o-.23,t+.55,n,.26,.07,.13)}function jf(e,o,t,n,s,a=1){e.shape(new He(.5,.36,1,10),s,o,t,n,.42*a,.4*a,.42*a),e.shape(za,tt,o,t+.2*a,n,.45*a,.03,.45*a)}var wr=(e,o,t,n,s,a,r,i)=>{e.box(i,o,t,n,s,a,r),e.box(Rt,o,t,n,s*1.02,a*1.02,.07),e.box(Rt,o,t,n,.07,a*1.02,r*1.02)};function O4(e,o,t){e.box(8212784,10.6,.45,-22,11,.9,4.8),e.box(12092501,10.6,.93,-22,11.1,.08,4.9),e.box(9377826,10.6,.45,-22+2.44,10.8,.8,.04);for(let a=0;a<11;a++)o.triangle([10.6-5.4+a*.98,.86,-22+2.5],[10.6-4.42+a*.98,.86,-22+2.5],[10.6-4.91+a*.98,.3,-22+2.52],a%2?Le:tt,[0,0,1],a);for(let a=0;a<3;a++)e.box(10250815,10.6+6.1-a*.32,.18+.27*(2-a),-22+1.2,.34,.12,1.6);for(let a of[-1,1])for(let r of[-1,1])e.box(Zo,10.6+a*5.35,2.75,-22+r*2.25,.15,5.5,.15);e.shape(new He(.5,.5,1,3,1).rotateZ(Q/2).rotateX(-Q/2),15327954,10.6,5.72,-22,11.4,.9,5.9),e.box(7606297,10.6,3,-22-2.3,10.9,4.2,.1);for(let a=0;a<9;a++)e.box(a%2?13181744:15328214,10.6-4.9+a*1.225,3,-22-2.22,.62,4.1,.05);e.box(11999783,10.6,3.25,-22-2.17,8.2,2.5,.06),e.box(Rt,10.6,3.25,-22-2.19,8.4,2.7,.04),t.add(7,10.6,3.1,-22-2.12,7.2,1.2),e.box(9377826,10.6,5.08,-22+2.4,11,1.12,.08),t.add(0,10.6,5.08,-22+2.46,10.7,1),t.add(0,10.6,5.08,-22-2.4,10.7,1,Q),e.box(Rt,10.6,6.32,-22+2.38,6.3,1.42,.08),e.box(11999783,10.6,6.32,-22+2.42,6.1,1.24,.06),t.add(1,10.6,6.32,-22+2.47,5.9,1.1);for(let a of[-1,1]){for(let r=0;r<2;r++)e.box(To,10.6+a*4.75,1.45+r*.98,-22+1.7,.95,.94,.75),e.shape(W0,5659491,10.6+a*4.75,1.45+r*.98,-22+2.08,.68,.68,.16);e.shape(Mc.clone().rotateX(-Q/2),14212317,10.6+a*5.35,6.35,-22+2.5,.62,.62,.8),e.shape(W0,To,10.6+a*5.35,6.35,-22+2.88,.44,.44,.08),e.beam(To,[10.6+a*5.35,5.4,-22+2.25],[10.6+a*5.35,6.4,-22+2.25],.04);for(let r=0;r<11;r++)o.blob(Vf,[Le,tt,Rt][r%3],[10.6+a*(5.75+.22*(r%2)),1+r*.44,-22+2.7],.52,.56,[1,0,0],r)}e.beam(To,[10.6-1.2,.97,-22+1.2],[10.6-1.2,2.1,-22+1.2],.025),e.shape(W0,To,10.6-1.2,2.15,-22+1.2,.12,.14,.12)}var Vf=new Ot(.5,1);function G4(e,o){e.box(15196111,3.2,.2,-21.6,2.2,.4,2.2),e.box(Le,3.2,.45,-21.6,1.5,.14,1.5),e.shape(za,16052714,3.2,5.6,-21.6,.13,10.2,.13),e.shape(W0,Rt,3.2,10.8,-21.6,.28,.28,.28),Fc(o,3.2+.08,10.5,-21.6,2.7,1.8,.12,0,16)}var V1=[-20,-26];function U4(e,o,t){let[n,s]=V1;for(let a of[-1,1]){let r=n+a*3.1;e.box(14274490,r,.25,s,1.35,.5,1.35);for(let i=0;i<6;i++)e.box(i%2?tt:Le,r,.85+i*.72,s,.95,.74,.95);e.shape(Tc,Rt,r,5.35,s,1.5,.9,1.5),e.shape(W0,Le,r,5.95,s,.34,.34,.34),Fc(o,r+a*.5,4.7,s+.3,1.5,1,a>0?-.5:Q+.5,a,8)}e.box(11999783,n,4.35,s,5.3,1.15,.5),e.box(Rt,n,4.98,s,5.5,.12,.6),e.box(Rt,n,3.75,s,5.5,.12,.6),e.shape(Tc,Le,n,5.5,s,4.4,.95,1.1),t.add(0,n,4.37,s+.27,5.1,.95),t.add(0,n,4.37,s-.27,5.1,.95,Q)}function D4(e){let{x:o,z:t,top:n,ring:s}=Xe;e.shape(new He(.42,.5,1,14),7291682,o,n/2,t,.27,n,.27);for(let a=0;a<5;a++)e.beam(13082732,[o+.125*qe(a*1.3),1+a*.8,t+.125*j(a*1.3)],[o+.12*qe(a*1.3),3.4+a*.9,t+.12*j(a*1.3)],.012);e.shape(K1.clone().rotateX(Q/2),Zo,o,s,t,2.3,2.3,2.3),e.shape(K1.clone().rotateX(Q/2),Le,o,s+.06,t,2.36,1.4,2.36);for(let a=0;a<4;a++){let r=.35+a*Q/2;e.beam(Zo,[o,s+.35,t],[o+1.15*qe(r),s,t+1.15*j(r)],.028)}for(let a=0;a<11;a++){let r=2.05+a*.41,i=o+1.17*qe(r),u=t+1.17*j(r),c=.4+.13*(a%3);e.beam(To,[i,s,u],[i,s-c,u],.012);let f=s-c-.16;a%4===0?wr(e,i,f,u,.36,.3,.3,[cn,Wn,9060256][a%3]):a%4===1?e.box([Ac,2071699,14044036][a%3],i,f-.12,u,.3,.55,.05):a%4===2?(e.shape(za,12831181,i,f,u,.38,.2,.38),e.shape(W0,12831181,i,f+.1,u,.3,.2,.3)):e.shape(W0,[tt,Rt][a%2],i,f,u,.36,.36,.36)}for(let a=0;a<12;a++)e.shape(W0,a%2?13677178:12558182,o+.66*qe(a*Q/6),.1,t+.66*j(a*Q/6),.42,.24,.3,-a*Q/6)}function W4(e,o,t){for(let l of[-1,1])for(let p of[-1,1])e.box(Zo,25.6+l*2.6,1.35,-8.6+p*1.5,.09,2.7,.09);e.shape(Tc,cn,25.6,3.15,-8.6,5.9,.95,3.7),e.box(tt,25.6,2.62,-8.6+1.78,5.6,.4,.05),t.add(2,25.6,2.62,-8.6+1.82,3.6,.4),e.box(15525074,25.6,.42,-8.6+.95,5,.84,.95),e.box(Le,25.6,.72,-8.6+1.44,5,.26,.03);for(let l=0;l<5;l++)wr(e,25.6-2.05+l*.72,1.06,-8.6+.95,.52,.42+.12*(l%2),.5,[Le,cn,Wn,14044036,8079528][l]);for(let l=0;l<3;l++){let p=27.150000000000002+l*.36,m=[.4,.55,.32][l];e.box(To,p,.89,-8.6+1.1,.17,.1,.17),e.shape(Mc.clone().rotateX(Q),Rt,p,.94+m/2,-8.6+1.1,.27,m,.27)}wr(e,25.6-1.8,.4,-8.6-.75,1,.8,.8,Ac),wr(e,25.6-.55,.3,-8.6-.85,.8,.6,.7,cn),wr(e,25.6-1.7,1.02,-8.6-.75,.7,.44,.6,Wn);for(let l of[.6,1.1,1.6])jf(e,25.6+l,.22,-8.6-.8,[Le,cn,Rt][Math.round((l-.6)*2)]);Pc(e,25.6-1.2,.4,-8.6+2.4,Wn);for(let l=0;l<5;l++)Pc(e,-9.6+l*1.5,.4,-19.2-.25*(l%2),[cn,Le,To,Wn,Ac][l]);let a=24.6,r=1.4;e.box(2067043,a,.86,r,2.1,.78,1.05),e.box(tt,a,1.29,r,2.2,.08,1.15),e.box(tt,a,.86,r-.54,1.8,.5,.03),t.add(3,a,.86,r+.545,1.7,.4),t.add(3,a,.86,r-.56,1.7,.4,Q);for(let l of[-1,1])e.shape(K1,To,a-.55,.38,r+l*.52,.76,.76,.9);e.beam(To,[a+.95,.5,r+.4],[a+.95,0,r+.4],.04),e.beam(To,[a+.95,.5,r-.4],[a+.95,0,r-.4],.04),e.box(12575726,a-.55,1.62,r,.85,.56,.8);for(let l=0;l<4;l++)e.shape(za,[15222106,5485418,15967517,16248802][l],a+.2+.22*l,1.5,r+.2,.18,.36,.18);for(let l=0;l<4;l++)e.shape(za,tt,a+.2+.22*l,1.39,r-.28,.17,.12,.17);e.beam(tt,[a+.05,1.3,r],[a+.05,2.9,r],.035);for(let l=0;l<8;l++){let p=new Nt(1.5,.6,2,1,!0,l*Q/4,Q/4);e.shape(p,l%2?tt:Le,a+.05,2.95,r,1,1,1)}let i=24.4,u=14.6;e.beam(Bf,[i,0,u],[i,2.5,u],.035),e.box(Bf,i,.5,u-.35,.9,1,.55);for(let l=0;l<19;l++){let p=l*2.4,m=.18+.24*Math.sqrt(l),h=3.35+.23*(l%5)-.05*m+.1*z(l,3),v=[i+m*qe(p),h,u+m*j(p)];o.blob(Vf,[Le,tt,Rt,4168414,5813096,15690408][l%6],v,.55,.66,[qe(p),0,j(p)],l*.35),e.beam(tt,[v[0],h-.32,v[2]],[i,2.4,u],.008)}let c=14.6,f=3.9;e.box(12734524,c-2,.03,f,3.9,.06,4.6),e.box(4164205,c+2,.03,f,3.9,.06,4.6);for(let l of[-1,1])for(let p=-1;p<=1;p++)e.box(l<0?15319146:15130815,c+l*2+p*1.1,.065,f,.2,.012,4.5);e.shape(za,4160826,c,.12,f,2.1,.08,2.1),e.shape(new Nt(.5,1,18),16172591,c,.72,f,.92,1.15,.92),e.shape(Mc,4950588,c,1.28,f,.2,.22,.2);for(let l=0;l<14;l++){let p=l*Q/7;e.shape(W0,[12077098,7314234,tt,14256939,9058850][l%5],c+.78*qe(p),.22,f+.78*j(p),.3,.17,.3)}for(let l=0;l<6;l++){let p=.5+l*Q/3;e.shape(za,tt,c+1.65*qe(p),.1,f+1.65*j(p),.36,.05,.36),e.shape(W0,15915405,c+1.65*qe(p),.14,f+1.65*j(p),.24,.1,.24)}for(let l of[-1,1])for(let p of[-1,1])e.beam(Zo,[c+l*4,0,f+p*2.7],[c+l*4,3+.25*p,f+p*2.7],.06)}function K4(e){let{x:o,z:t,gap:n,count:s}=ut,a=o-.95,r=o+(s-1)*n+.95;for(let i of[a,r])e.beam(Zo,[i,0,t-.7],[i,2.95,t+.42],.055),e.beam(Zo,[i,0,t+1.4],[i,2.95,t+.42],.055);e.beam(Zo,[a-.3,2.86,t+.42],[r+.3,2.86,t+.42],.06)}function j4(e,o){let t=[[-28.6,-25.4],[-29.4,-13],[-29.4,-1],[-29.4,12],[-28.4,25.8],[28,25.8],[29.2,17],[29.2,5],[29.2,-6.5],[20.2,-22.6],[-13.6,-26.6]],n=6.7,s=[Le,tt,Le,tt,Rt,tt,Le,tt,3120731,tt];for(let[l,p]of t)e.beam(Zo,[l,0,p],[l,n+.15,p],.055);let a=(l,p,m,h=!1)=>{let v=Math.hypot(p[0]-l[0],p[2]-l[2]),d=Math.round(v/.62),g=b=>[Ao(l[0],p[0],b),Ao(l[1],p[1],b)-m*j(b*Q),Ao(l[2],p[2],b)],x=[-(p[2]-l[2])/v,0,(p[0]-l[0])/v];for(let b=0;b<8;b++)e.beam(15196368,g(b/8),g((b+1)/8),.012);for(let b=0;b<d;b++){let w=g((b+.1)/d),y=g((b+.9)/d);o.triangle(w,y,[(w[0]+y[0])/2,(w[1]+y[1])/2-.62,(w[2]+y[2])/2],s[(b+qt(v))%s.length],x,b*.9),h&&b%3===1&&e.m.shape(T4,b%2?16768922:16760938,w[0],w[1]-.1,w[2],.15,.2,.15,0,!1,!0)}},r=([l,p])=>[l,n,p];for(let[l,p]of[[0,1],[1,2],[2,3],[3,4],[5,6],[6,7],[7,8]])a(r(t[l]),r(t[p]),.85,l%2===0);let i=[5.25,5.9,-20],u=[15.95,5.9,-20];a(i,r(t[1]),1.1,!0),a(u,r(t[8]),.9,!0),a(u,r(t[9]),.2),a(r(t[2]),r(t[7]),1.5,!0),a(r(t[3]),r(t[6]),1.6,!0);let c=[[Le,tt],[15909424,Le],[Le,tt],[3120731,Rt],[Le,tt],[3110080,tt]],f=(l,p,m,h)=>{let v=qe(m),d=j(m),[g,x]=c[h%6],b=[l,0,p];for(let y=1;y<=7;y++){let A=y/7,T=1.15*A**4,P=[l+T*v,7.6*A-.5*A**6,p-T*d];e.beam(Zo,b,P,.05-.03*A),b=P}let w=y=>1.15*y**4;o.sheet([l+.05*v,0,p-.05*d],[v,0,-d],[0,1,0],3,14,(y,A)=>qt(A*7)%2?x:g,(y,A)=>.2*y*(1-.4*A),(y,A)=>h*1.3+A*5-y*2,[d,0,v],(y,A)=>{let T=.24+.72*A,P=7.6*T-.5*T**6;return[w(T)+y*(.98-.5*A),P]})};[[-27.4,-26.4],[-24.7,-26.4],[-14.6,-26.4],[-12.2,-26],[17.4,-24.4],[19.2,-23.2]].forEach(([l,p],m)=>f(l,p,0,m)),[-19.6,-7,6,18.6].forEach((l,p)=>f(-29.2,l,.25,p+1)),[-10.6,-1.4,8,20.6].forEach((l,p)=>f(28.2,l,.35,p+3))}var vs=(e,o,t,n)=>{let s=new Mt(e,o,t);return s.name=n,s.frustumCulled=!1,s.instanceMatrix.setUsage(Po),s},_f=e=>new We({color:e});function gs(e){let o=[],t=[],n=[],s=new Ie;for(let[r,i]of e){let u=o.length/3,c=r.attributes.position;s.setHex(i);for(let f=0;f<c.count;f++)o.push(c.getX(f),c.getY(f),c.getZ(f)),t.push(s.r,s.g,s.b);if(r.index)for(let f of r.index.array)n.push(u+f);else for(let f=0;f<c.count;f++)n.push(u+f)}let a=new Me;return a.setAttribute("position",new oe(o,3)),a.setAttribute("color",new oe(t,3)),a.setIndex(n),a.computeVertexNormals(),a}var wc=6;function V4(){let o=wc*110,t=[],n=[],s=[],a=[],r=new Ie,i=[];for(let p=0;p<o;p++){r.setHex([Le,tt,Rt,Le,tt,4168414,5813096][p%7]);for(let[m,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(m*.09,h*.06,0),n.push(z(p,41),z(p,42),z(p,43)),s.push(qt(p/110)),a.push(r.r,r.g,r.b);i.push(p*4,p*4+1,p*4+2,p*4,p*4+2,p*4+3)}let u=new Me;for(let[p,m,h]of[["position",t,3],["aSeed",n,3],["aBurst",s,1],["color",a,3]])u.setAttribute(p,new oe(m,h));u.setIndex(i);let c={value:Array.from({length:wc},()=>new Zt(0,0,0,-1))},f=new mo({vertexColors:!0,side:it});f.customProgramCacheKey=()=>"lomba-confetti",f.onBeforeCompile=p=>{p.uniforms.uBurst=c,p.uniforms.uNight=ct.uNight,p.vertexShader=`uniform vec4 uBurst[${wc}];attribute vec3 aSeed;attribute float aBurst;
`+p.vertexShader.replace("#include <begin_vertex>",`
      vec4 b=uBurst[int(aBurst+.5)];
      float age=b.w-aSeed.z*.9,on=step(0.,age)*step(age,5.);
      float spin=age*(5.+6.*aSeed.x)+aSeed.y*6.;
      vec3 q=position*on;
      q=vec3(q.x*cos(spin),q.y,q.x*sin(spin));q=vec3(q.x,q.y*cos(spin*.7)-q.z*sin(spin*.7),q.y*sin(spin*.7)+q.z*cos(spin*.7));
      float a=aSeed.x*6.2832,r=(.6+2.3*aSeed.y)*(1.-exp(-1.7*max(age,0.)));
      float rise=(2.2+2.6*aSeed.z)*(1.-exp(-2.6*max(age,0.)))-.95*max(age,0.);
      vec3 transformed=b.xyz+vec3(r*cos(a)+.25*sin(spin*.5),max(rise,.05-b.y),r*sin(a))+q*smoothstep(5.,4.2,age);`),p.fragmentShader=`uniform float uNight;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=1.-.5*uNight;`)};let l=new Se(u,f);return l.name="Konfeti",l.frustumCulled=!1,{mesh:l,uBurst:c}}var q1=40;function q4(){let e=new Me,o=new ht(new Float32Array(q1*3),3),t=new ht(new Float32Array(q1*2),2);e.setAttribute("position",o),e.setAttribute("aLook",t);let n=new l2({color:13480074,size:1,transparent:!0,depthWrite:!1});n.customProgramCacheKey=()=>"lomba-dust",n.onBeforeCompile=a=>{a.uniforms.uNight=ct.uNight,a.vertexShader=`attribute vec2 aLook;varying float vFade;
`+a.vertexShader.replace("gl_PointSize = size;","gl_PointSize = aLook.x*projectionMatrix[1][1];vFade=aLook.y;"),a.fragmentShader=`uniform float uNight;varying float vFade;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float rim=length(gl_PointCoord-.5)*2.;diffuseColor.a=vFade*(1.-smoothstep(.1,1.,rim));diffuseColor.rgb*=1.-.7*uNight;`)};let s=new mn(e,n);return s.name="Debu",s.frustumCulled=!1,s.renderOrder=3,{mesh:s,pos:o,look:t}}function Y4(){let e=new je(58,53,40,40).rotateX(-Q/2),o=e.attributes.position,t=[],n=new Ie,s=[[10.6,-17.5,8,1],[Xe.x,Xe.z,7,.95],[Pe.x,Pe.z,8,.6],[17,-8,6,.6],[14.6,3.9,5,.7],[-10,2,9,.55],[-8,9,10,.6],[-2,17,13,.65],[24.6,2,4,.8],[-20,-23,5,.7],[25.6,-7,4,.8]];for(let r=0;r<o.count;r++){let i=o.getX(r),u=o.getZ(r),c=.12;for(let[l,p,m,h]of s)c+=h*Math.exp(-((i-l)**2+(u-p)**2)/(m*m)*1.5);let f=Bt(0,1-(i/29)**6)*Bt(0,1-(u/26.5)**6);n.setHex(16760692).multiplyScalar(.36*ws(1.2,c)*f),t.push(n.r,n.g,n.b)}e.setAttribute("color",new oe(t,3));let a=new Se(e,new mo({vertexColors:!0,transparent:!0,depthWrite:!1,blending:ho}));return a.name="Cahaya lampu",a.position.y=.05,a}var qf=new WeakMap,br=(e,o)=>Math.atan2(-o,e),yr=e=>(e.look.traitWord&=~(1<<17),e.scale=1,e.look.scaleX=e.look.scaleZ=1,e.phase=0,e);function X4(e,o,t){e={...e,box:(d,g,x,b,w,y,A)=>e.m.shape(If,d,g,x,b,w,y,A,0,!1,8),shape:(d,g,x,b,w,y,A,T,P=0)=>e.m.shape(d,g,x,b,w,y,A,T,P,!1,8)};let n=()=>t.elapsed??0,s={sack:[],clog:[],egg:[],cracker:[],tug:[],pole:[],posed:[]};qf.set(t,s);let a=B4(),r=F4(L4);O4(e,a,r),G4(e,a),U4(e,a,r),D4(e),W4(e,a,r),K4(e),j4(e,a);let i=(d,g,x)=>{for(let b of[-1,1])e.beam(Zo,[g+b*.85,0,x],[g+b*.85,1.5,x],.04);e.box(To,g,1.25,x,1.75,.56,.05),r.add(d,g,1.25,x+.035,1.7,.5),r.add(d,g,1.25,x-.035,1.7,.5,Q)};i(4,$e.x-1.4,12.95),i(5,$e.x+$e.hop*25+.6,12.95),i(5,pt.x+pt.cycles*Eo+.6,5.1);let u=(d,g)=>(s[g].push(d),d),c=d=>(d.tilt=0,d.toward=0,d.pose=-1,d.phi=0,s.posed.push(d),d),f=[Le,15921126,cn,Rt,Wn],l={};for(let d=0;d<$e.count;d++){let g=$e.z+d*$e.gap,x=yr(c(u(o($e.x,g,0,ke,(b,w)=>{let y=n();Hc(d,y,l),Ca(y);let A=uo.sack.best===d&&l.done;b.x=l.x,b.y=l.y+(A?.3*Dt(j(y*6.5)):0),b.heading=l.heading,b.tilt=-1.42*l.fall-.13*l.up,b.off=l.off,b.fallen=l.fall,b.distance=l.walk?100*Eo+l.walk:0,b.gesture=A?pe:ke,b.weight=1,l.fall&&(b.y+=.16*l.fall)},!1,d%2?yo:nt),"sack")));x.tint=f[d]}for(let d=0;d<pt.count;d++)for(let g=0;g<3;g++){let x=pt.z+d*pt.gap,b=yr(c(u(o(pt.x,x,0,ke,w=>{let y=n();zc(d,y,l),Ca(y);let A=uo.clog.best===d&&l.done,T=l.walk>0||l.off>.5;w.team=d,w.run=l.d,w.off=l.off,w.x=l.x+(1-g)*.74,w.z=x+(g-1)*.42*l.off,w.heading=l.heading,w.clip=qo,w.distance=T?100*Eo+l.walk:l.d>0&&!l.done?100*Eo+l.d:0;let P=l.fall?le(l.fall,.12*g,.12*g+.45)-le(l.fall,3,3.8):0;w.tilt=-1.4*P,w.toward=[0,1.5,-1.35][g]*(d%2?1:-1),w.z+=P*[0,-.25,.25][g],w.x+=P*[.3,0,-.2][g],w.y=.075*(1-l.off)+.1*P+(A?.26*Dt(j(y*6+g)):0),w.gesture=A?pe:ke,w.weight=P>.1?.2:1,w.lean=l.d>0&&!l.done&&!T?.07*j(l.d/Eo*2*Q):0},!1,nt),"clog")));b.tint=[14826042,3112912,15774254][d]}for(let d=0;d<st.count;d++){let g=st.z+d*st.gap,x=c(u(o(st.x,g,0,0,b=>{let w=n();kc(d,w,l),Ca(w);let y=uo.egg.best===d&&l.done;b.x=l.x,b.heading=l.heading,b.drop=l.v,b.run=l.d,b.carry=!l.walk&&yt.egg(w)<23.5||yt.egg(w)>43,b.y=y?.24*Dt(j(w*7)):0,b.distance=l.walk?100+l.walk:l.d&&!l.done?100+l.d:0,b.pose=l.v>.55&&l.v<2.5?t1:-1,b.phi=.2,b.gesture=y?pe:b.pose>=0?ke:0,b.weight=1,b.lean=l.d&&!l.done?.06*j(w*3+d):0},!1,Tt),"egg"));x.tint=[Le,16052454,Rt,4168414,Wn][d],x.phase=0}for(let d=0;d<ut.count;d++){let g=ut.x+d*ut.gap,x=yr(c(u(o(g,ut.z,-Q/2,0,b=>{let w=n(),y=yt.cracker(w),A=T0(w,"cracker");Ca(w);let T=H4(d,w),P=y>1&&y<27&&T>0,S=uo.cracker.best===d&&y>uo.cracker.time&&y<30;b.sway=.3*j(w*2.1+d*1.9)+.12*j(w*3.7+d),b.lean=P?.3*j(w*2.1+d*1.9-.5):.04*j(w+d),b.tilt=P?-.09-.07*j(w*4.3+d*2):0,b.y=S?.28*Dt(j(w*6.5)):P?.09*Bt(0,j(w*4.3+d*2)):0,b.gesture=S?pe:y>27&&y<33?ze:0,b.weight=1,b.left=T,b.size=1},!1,d%3===1?Tt:nt),"cracker")));x.tint=[Le,Rt,3120731,16052454,4161488,14707356][d]}o(ut.x-1.6,ut.z-.75,0,Ve,d=>{let g=yt.cracker(n()),x=Mo((g-35)/8.4,0,1),b=Mo((g-46)/4+0,0,1)+Mo(g/3,0,1)*(g<4?1:0),w=ut.x-1.6,y=ut.x+ut.count*ut.gap;d.x=g>34?Ao(w,y,x):y+(w-y)*Mo((g-1)/8,0,1),d.heading=g<34&&g<9.5?Q:g<34?-Q/2:0,d.distance=g>35&&g<43.4||g>1&&g<9?100+(g>34?x:Mo((g-1)/8,0,1))*(y-w):0,d.gesture=g>34&&g<44?pe:Ve,d.weight=.8}).tint=cn;for(let d of[-1,1])for(let g=0;g<Pe.team;g++){let x=yr(c(u(o(Pe.x+d*3,Pe.z,d<0?0:Q,ke,b=>{let w=n(),y=yt.tug(w),A=_c(w),T=(T0(w,"tug")%2?1:-1)===d,P=le(y,1.5,3)*(1-le(y,34.4,35)),S=Pe.x+d*(Pe.first+g*Pe.gap),E=j(w*3.3+(d>0?.9:0)+g*.12);b.x=S+A,b.z=Pe.z+.2*(g%2?1:-1)*(1+.8*le(y,36,39)*(1-le(y,54,58))),b.heading=d<0?0:Q;let M=le(y,34.1,34.6)*(1-le(y,36.6+.25*g,37.8+.25*g));b.tilt=P*(.44+.1*E)+(T?.95*M:-1.75*M),b.y=M>.02?(T?.2:.15)*M:0,T&&y>39&&y<45&&(b.y=.26*Dt(j(w*6+g))),b.gesture=T&&y>38.8&&y<45?pe:!T&&y>36&&y<46?ze:ke,b.weight=P>.05||b.gesture!==ke?1:.25;let R=y>45.5&&y<55.5;b.distance=P>.05&&M<.02?100*Eo+(d<0?1:-1)*A+.04*E+g*Eo*.5:R?100*Eo+Dt(2.5-Dt(A)):0,R&&Dt(A)>.01&&(b.heading=A*d>0?d<0?0:Q:d<0?Q:0)},!1,g%3?nt:yo),"tug")));x.tint=d<0?14430006:15986660}for(let d=0;d<Of.length;d++){let g=yr(c(u(o(Xe.x,Xe.z+2,0,0,x=>{let b=n();Wf(d,b,l);let w=qe(l.angle),y=j(l.angle),A=l.mode===ka?.018*j(b*15+d*2):0,T=l.mode===Rc;x.x=Xe.x+w*l.radius+A,x.z=Xe.z+y*l.radius,x.y=l.y+(T?.32*Dt(j(b*6.2+d)):0),x.heading=br(-w,-y),x.tilt=0,x.clip=l.climbing||l.slide?js:qo,x.distance=l.climbing?50+l.y*1.5:l.moving?100+l.angle*2:0,x.pose=-1;let P=d===8&&l.now>=D0&&l.now<Ba;if(x.gesture=P||T||l.climbing&&l.y>.4?pe:l.mode===ka||l.slide||l.mode===Er?ke:l.now>27&&l.now<67?ze:Ve,x.weight=l.climbing?.55+.45*j(b*5):1,l.slide&&(x.tilt=.35*l.u),l.mode===Uf){let S=1-le(l.u,.68,1);x.tilt=1.42*S,x.y=.15*S,x.gesture=ze,x.weight=.6}else l.mode===Dn&&l.now>0?x.lean=.05*j(b*2+d):x.lean=0;x.high=l.y},!1,nt),"pole")));g.look.traitWord=g.look.traitWord&-16129|6144,g.tint=[14825535,16052454,14825535,16052454,14825535,14825535,16052454,16052454,14825535][d]}let p=o(9.4,-20.55,-Q/2,Ve,(d,g)=>{d.lean=.08*j(g*1.9),d.heading=-Q/2+.5*j(g*.4)},!1,es);p.y=.97,p.tint=12918830;for(let[d,g]of[11.4,13,14.4].entries()){let x=o(g,-21.1-.4*(d%2),-Q/2,pe,(b,w)=>{let y=w*1.85*Q;b.lean=.24*j(y),b.y=.97+.14*Dt(j(y)),b.heading=-Q/2+.7*j(y/4),b.weight=.6+.4*j(y/2)},!1,Tt);x.tint=[Rt,Le,3120731][d]}for(let[d,g,x,b]of[[24.2,-8.6,-Q/2,ze],[25.8,-8.7,-Q/2,bt],[27.4,-8.5,-Q/2,ke]])o(d,g,x,b).tint=16052454;for(let[d,g,x,b]of[[$e.x-1.2,21.6,.5,"sack"],[pt.x-1.4,4.9,-.6,"clog"],[st.x+st.length+1.7,1.9,Q,"egg"],[Pe.x,Pe.z+2.3,Q/2,"tug"],[Xe.x-3.2,Xe.z+4.2,.9,"pole"]])o(d,g,x,Ve,w=>{let y=Ca(n())[b];w.gesture=y>.8?pe:Ve},!1,nt).tint=2385837;o(24.8,.2,-Q/2,ke,null,!1,B0),o(25.1,14,-2.8,pe,d=>{d.weight=.45},!1,B0);for(let[d,g,x,b]of[[23.6,2.9,Q/2,1],[24.7,3.1,Q/2,1],[25.7,3,1.9,0],[23.1,15.4,.4,1],[23.6,13.4,-.5,1],[22.6,14.4,0,0]])o(d,g,x,ke,(w,y)=>{w.lean=.05*j(y*1.6+d)},!1,b?Tt:nt);for(let d=0;d<10;d++){let g=.3+d*Q/5,x=d%2?2.55:2.2,b=c(o(14.6+x*1.2*qe(g),3.9+x*.86*j(g),br(-qe(g),-j(g)),d%3?qs:ze,null,!1,d%5===4?Qa:nt));b.pose=t1,b.phi=.13*d,b.weight=1,b.tint=[14242426,3116931,14918970,8017576,12927023][d%5]}for(let d=0;d<6;d++){let g=o(0,24.6,0,d%2?pe:0,x=>{let b=n(),w=b*.27-d*.24+.04*j(b*.9+d*2),y=11.5,A=.95,T=-6;x.x=T+y*qe(w),x.z=25.5+A*j(w),x.heading=br(-y*j(w),A*qe(w)),x.clip=io,x.distance=200+w*8.2},!1,Tt);g.tint=[Le,tt,Rt,4168414,Le,Wn][d]}for(let d=0;d<8;d++){let g=d%2?1:-1;o(-20,-20,0,d%3?0:ze,x=>{let b=n(),w=14.5,y=Ha(b*.92,d*w/4,w)/w,A=g>0?1-y:y;x.x=Ao(-25.4,V1[0],le(A,0,.7))+.55*g,x.z=Ao(-13,-26.4,A);let T=A<.7?6*(A/.7)*(1-A/.7)/.7*(V1[0]+25.4):0;x.heading=br(-g*T,g*13.4),x.distance=100+b*.92,x.size=Mo(ws(y,1-y)*14,.001,1)},!1,d%4===2?Tt:nt)}let m=[],h=(d,g,x,b,w,y)=>{let A=y&&w%3===0,T=o(d,g,x+.5*(z(w,77)-.5)*!A,A?ke:ze,P=>{let S=n(),E=Ca(S)[b],M=z(w,62),R=E>.7,H=E>.35+.3*M;A||(P.gesture=H?w%5===4&&!R?bt:pe:w%4===1?bt:ze),P.weight=A?1:H?.55+.45*j(S*3+w):.8,P.lean=.05*j(S*1.6+w*1.3)+(H?.07*j(S*4.4+w):0),P.y=R&&!A&&w%3?.2*E*Bt(0,j(S*5.6+M*6)):0},!1,y?Tt:w%11===3?Qa:nt);T.name=b,A&&m.push([d,g,x,T.scale])},v=0;for(let d=0;d<19;d++){let g=-18.6+d*1.72+.5*(z(d,51)-.5);Dt(g-12.4)>1.2&&h(g,12.3+.3*z(d,52),d%2?-Q/2:Q/2,d%2?"sack":g<5?"clog":"sack",v++,d%3!==1)}for(let d=0;d<20;d++){let g=-19+d*1.75+.6*(z(d,53)-.5);h(g,22.4+.7*z(d,54),Q/2,"sack",v++,d%4===2)}for(let d=0;d<7;d++)h(15.6+.7*z(d,55),14.2+d*1.15,Q,"sack",v++,d%2===0);for(let d=0;d<5;d++)h(6.4+.7*z(d,56),6.6+d*1.1,Q,"clog",v++,d%2===1);for(let d=0;d<9;d++)h(-20.4+d*1.75+.5*z(d,57),-1.9-.5*z(d,58),-Q/2,"egg",v++,d%2===0);for(let d=0;d<10;d++){let g=-22.8+d*1.75;Dt(g-Pe.x)>1&&h(g+.4*z(d,59),-6.4+.5*z(d,60),Q/2,"tug",v++,d%3===0)}for(let d=0;d<9;d++)h(-23+d*1.85+.4*z(d,63),-13.6-.8*z(d,64),-Q/2,"tug",v++,d%4===0);for(let d=0;d<27;d++){let g=-1.05+d*.232+.06*z(d,65),x=5+.75*(d%2)+.3*z(d,66),b=Xe.x+x*qe(g),w=Xe.z+x*j(g);b>10.6&&Dt(w-ut.z)<1.9||w<-17.6||h(b,w,br(-qe(g),-j(g)),"pole",v++,d%3===0)}for(let d=0;d<8;d++)h(11.9+d*1.05+.3*z(d,67),-5.2+.5*z(d,68),Q/2,"cracker",v++,d%2===0);for(let d=0;d<8;d++)h(5+d*1.45+.4*z(d,71),-15.6-.35*(d%3)-.4*z(d,72),d%3?Q/2:-Q/2,"pole",v++,d%3!==1);for(let d=0;d<11;d++)h(-19.6+d*1.75+.5*z(d,73),23.7+.3*z(d,74),Q/2,"sack",v++,d%3===0);for(let d=0;d<5;d++)h(17.2+.5*z(d,75),13.8+d*1.4,Q,"sack",v++,d%3===0);for(let d=0;d<5;d++)h(-25+.6*z(d,76),-13+d*1.4,0,"tug",v++,d%2===0);for(let[d,[g,x,b,w]]of m.entries()){let y=g+.42*w*qe(b)+.19*w*j(b),A=x-.42*w*j(b)+.19*w*qe(b),T=1.12*w;e.beam(Zo,[y,T-.12,A],[y,T+.72,A],.014),Fc(a,y,T+.7,A,.46,.3,b+.8+d%3*.3,d*1.1,4)}s.cloth=a.finish(),s.sign=r,s.watching=v}function $4(e,o,t){let n=qf.get(e),s=new ao,a=()=>e.elapsed??0;for(let Y of n.posed)Y.index=t.indexOf(Y);let r=o.getObjectByName("Pejalan kaki"),i=o.getObjectByName("pedContactShadows"),u=r.geometry.attributes.aAnim0,c=r.geometry,f=n1();for(let Y of["aAnim0","aAnim1","aMeta"])f.setAttribute(Y,c.attributes[Y]);let l=N4(),p=I4(),m=n.sign.finish(p),h=vs(Z4(),new We({vertexColors:!0,side:it}),$e.count,"Karung"),v=vs(gs([[new dt(2.25,.055,.15).translate(-.05,.028,0),16777215],...[-.78,-.04,.7].map(Y=>[new dt(.13,.05,.17).translate(Y+.03,.1,0),3354926])]),new We({vertexColors:!0}),pt.count*2,"Bakiak"),d=new Ie;for(let Y=0;Y<v.count;Y++)v.setColorAt(Y,d.setHex([14698314,4952022,15776581][Y>>1]));let g=vs(gs([[new f0(.13,.05,5,12),16773336],[new f0(.055,.04,5,8).translate(.02,0,.01),16769988],[new f0(.2,.03,5,14),16767424]]),new We({vertexColors:!0}),ut.count,"Kerupuk"),x=vs(new He(.011,.011,1,4).translate(0,-.5,0),_f(16777215),ut.count,"Tali kerupuk"),b=vs(gs([[new dt(.22,.018,.03).translate(.11,0,0),14673384],[new Wo(.055,8,5).scale(1.2,.45,1).translate(.26,.005,0),14673384]]),new We({vertexColors:!0}),st.count,"Sendok"),w=vs(new Wo(.05,8,6),_f(16777215),st.count,"Kelereng");for(let Y=0;Y<st.count;Y++)w.setColorAt(Y,d.setHex([3112912,Le,3120731,Rt,9060256][Y]));let y=Pe.first+(Pe.team-1)*Pe.gap+.5,A=new xn([[-y-1.7,.05],[-y-1.1,.12],[-y-.4,Pe.hold-.25],[-y+.3,Pe.hold],[-3,Pe.hold],[0,Pe.hold-.03],[3,Pe.hold],[y-.3,Pe.hold],[y+.4,Pe.hold-.25],[y+1.1,.12],[y+1.7,.05]].map(([Y,we])=>new te(Y,we,0)),!1,"catmullrom",.2),T=new Da(A,72,.042,6),P=[[new He(.075,.075,.34,8).rotateZ(Q/2).translate(0,Pe.hold-.03,0),Le],[new je(.2,.55).translate(0,Pe.hold-.3,.02),Le],[new je(.2,.55).rotateY(Q).translate(0,Pe.hold-.3,-.02),Le]],S=new Se(gs([[T,15126426],...P]),new We({vertexColors:!0}));S.name="Tambang";let E=new Se(J4(),new We({vertexColors:!0}));E.name="Hadiah utama";let M=new Se(gs([[new He(.018,.018,1,5).translate(0,.5,0),Zo],[new dt(.72,.24,.015).translate(.37,.85,0),Le],[new dt(.72,.24,.015).translate(.37,.61,0),tt]]),new We({vertexColors:!0}));M.name="Bendera puncak";let R=V4(),H=q4(),C=Y4();s.add(l,n.cloth,m,h,v,g,x,b,w,S,E,M,R.mesh,H.mesh,C),p||(m.visible=!1);let _=[h,v,g,x,b,w,S,E,M],k=new Ct,B=new Ct,F=new Ho,U=new te,ee=new te,q=new te,G=new te,me=new Ho,W=new te(0,1,0);function K(Y){return F.setFromAxisAngle(W,Y.heading),Y.tilt&&(U.set(j(Y.toward),0,qe(Y.toward)),F.multiply(me.setFromAxisAngle(U,Y.tilt))),k.compose(ee.set(Y.x,Y.y,Y.z),F,G.set(1,1,1))}let re=(Y,we,ie,Ce,Fe,vt=1,gt=vt,ge=vt,De=0,c0=0)=>{F.setFromAxisAngle(W,c0),De&&F.multiply(me.setFromAxisAngle(q.set(0,0,1),De)),Y.setMatrixAt(we,k.compose(ee.set(ie,Ce,Fe),F,G.set(vt,gt,ge)))},V=0,N=(Y,we,ie,Ce,Fe)=>{V>=q1||Fe<.02||(H.pos.setXYZ(V,Y,we,ie),H.look.setXY(V,Ce,Fe),V++)},O={};function $(Y,we,ie,Ce,Fe){R.uBurst.value[Y].set(we,ie,Ce,Fe>=0&&Fe<6?Fe:-1)}let J=(Y,we)=>we-uo[Y].time;function Ke(Y,we){let ie=a();Ca(ie),V=0,r.count=i.count=we?t.length-(n.watching>>1):t.length;for(let Z of n.posed){let se=Z.index;if(Z.tilt&&(K(Z).scale(G.set(Z.look.scaleX,Z.scale,Z.look.scaleZ).multiplyScalar(Z.size)),r.setMatrixAt(se,k)),Z.pose>=0&&u.setXYZW(se,Z.pose,(ie*.2+Z.phi)%1,0,0),Z.y>.01||Dt(Z.tilt)>.7){let Oe=Mo(Dt(Z.tilt),0,1.4)/1.4,Ht=.8*Oe*-Math.sign(Z.tilt||1),Qe=Z.heading+Z.toward,At=1/(1+.35*Z.y);i.setMatrixAt(se,k.makeRotationY(Qe).scale(G.set((1.24+.9*Oe)*At,1,.89*At)).setPosition(Z.x+Ht*qe(Qe),.015,Z.z-Ht*j(Qe)))}}for(let Z=0;Z<$e.count;Z++){let se=n.sack[Z],Oe=se.off;K(se),B.makeScale(1-.12*Oe,1-.66*Oe,1-.45*Oe).setPosition(.4*Oe,.86*le(Oe,0,1),0),h.setMatrixAt(Z,k.multiply(B));let Ht=yt.sack(ie);if(se.fallen>.1&&se.fallen<.95)for(let Qe=0;Qe<4;Qe++)N(se.x+.4*Qe,.25,se.z+.3*j(Qe*2.3),.9+se.fallen,.55*j(se.fallen*Q));else Ht>1&&!se.off&&se.y<.05&&!se.fallen&&Ht<20&&N(se.x-.25,.12,se.z+.15,.8,.38)}for(let Z=0;Z<pt.count;Z++){let se=n.clog[Z*3+1],Oe=se.off,Ht=pt.z+Z*pt.gap,Qe=se.heading;for(let At=0;At<2;At++){let Qn=se.run,un=pt.x+Nf(Qn,At),pn=At?.095:-.095;if(Oe<.001)re(v,Z*2+At,un,S4(Qn,At),Ht+pn);else{let Qo=se.x,j0=qe(Qe),Na=j(Qe);re(v,Z*2+At,Ao(un,Qo,le(Oe,0,.8)),.95*le(Oe,0,1),Ht+Ao(pn,(At?.5:-.5)*j0,le(Oe,0,.8)),1,1,1,0,Qe*Oe)}}}for(let Z=0;Z<ut.count;Z++){let se=n.cracker[Z],Oe=2.86,Ht=se.left>0?.05*Bt(0,j(ie*4.3+Z*2)):0,Qe=se.sway*(se.left?.5:1),At=1.13+Ht;re(x,Z,ut.x+Z*ut.gap,Oe,ut.z+.42,1,At,1,Qe),re(g,Z,ut.x+Z*ut.gap+j(Qe)*(At+.2),Oe-qe(Qe)*(At+.2),ut.z+.42,Bt(.001,.45+.55*se.left)*(se.left>0?1:.001),void 0,void 0,Qe+(1-se.left)*2)}for(let Z=0;Z<st.count;Z++){let se=n.egg[Z],Oe=qe(se.heading),Ht=j(se.heading),Qe=se.scale,At=se.x+.1*Oe,Qn=se.z-.1*Ht,un=se.drop>.55&&se.drop<2.5,pn=se.y+(un?1:1.575)*Qe;re(b,Z,At+(un?.12:0),pn,Qn,se.carry?1:.001,void 0,void 0,.06*j(ie*5+Z),se.heading);let Qo=se.drop,j0=.26,Na=Mo(Qo/.45,0,1),Cr=.9*le(Qo,.1,1.2),L=le(Qo,2.3,2.7),I=Qo>0?Ao(Bt(.05,(1-Na*Na)*1.6*Qe+.16*Dt(j(Bt(0,Qo-.45)*7))*Math.exp(-3*Bt(0,Qo-.45))),pn+.06,L):pn+.055+.012*j(ie*9+Z);re(w,Z,At+j0*Oe+Cr*(1-L)*Oe,I,Qn-j0*Ht+.2*Cr*(1-L),se.carry?1:.001)}let Ce=yt.tug(ie),Fe=_c(ie),vt=le(Ce,1.2,2.6)*(1-le(Ce,34.3,34.9));if(S.position.set(Pe.x+Fe,.045*(1-vt),Pe.z),S.scale.y=Bt(.02,vt*(1+.012*j(ie*9))),vt>.9)for(let Z=0;Z<(we?6:12);Z++){let se=(ie*.8+Z*.37)%1,Oe=Z%2?1:-1,Ht=(Z*5+qt(ie*.8+Z*.37)*3)%Pe.team;N(Pe.x+Fe+Oe*(Pe.first+Ht*Pe.gap-.5*se),.12+.35*se,Pe.z+.35*j(Z*3),.7+1.1*se,.42*j(se*Q)*le(Ce,3,5))}if(Ce>34&&Ce<37)for(let Z=0;Z<8;Z++){let se=(Ce-34)/3;N(Pe.x+(Z%2?1:-1)*(1.6+qt(Z/2)*1.6)+Fe,.2+.7*se,Pe.z+.5*j(Z*2),1.3+1.6*se,.6*(1-se))}let gt=yt.pole(ie),ge=le(gt,D0+3,Ba-3)-le(gt,134,147),De=Gf[0]+Q-.3,c0=1.17+1.05*le(ge,.55,1),$t=Ao(Xe.ring-1.45,.4,ge);E.position.set(Xe.x+c0*qe(De),$t+.02*j(ie*2)*(1-ge),Xe.z+c0*j(De)),E.rotation.set(0,.5+.25*j(ie*.8)*(1-ge),.05*j(ie*1.7)*(1-ge));let St=n.pole[8],Jn=le(gt,D0-.4,D0)-le(gt,131,138),fn=St.heading,Rs=St.x+.2*qe(fn)+.27*j(fn),La=St.y+1.84,Hr=St.z-.2*j(fn)+.27*qe(fn);M.position.set(Ao(Xe.x,Rs,Jn),Ao(Xe.top-.05,La,Jn),Ao(Xe.z,Hr,Jn)),M.rotation.set(0,.5+.25*j(ie*3.1),Jn*.32*j(ie*6.5)),M.scale.setScalar(1+.35*(1-Jn));for(let{slip:Z}of Y1)if(Z){let se=gt-Z-.7;if(se>0&&se<2.6)for(let Oe=0;Oe<14;Oe++){let Ht=Oe*2.4,Qe=1+se*(.7+.35*(Oe%3));N(Xe.x+Qe*qe(Ht),.25+.5*se*(.4+.3*(Oe%2)),Xe.z+Qe*j(Ht),1.4+1.3*se,.62*(1-se/2.6))}}for(let Z=V;Z<q1;Z++)H.look.setXY(Z,0,0);H.pos.needsUpdate=H.look.needsUpdate=!0,$(0,Xe.x,Xe.ring+.9,Xe.z,gt-D0),$(5,Xe.x,1.6,Xe.z+1.5,gt-Ba-3),$(1,$e.x+$e.hop*$e.hops,1.8,$e.z+uo.sack.best*$e.gap,J("sack",yt.sack(ie))),$(2,pt.x+pt.cycles*Eo,1.8,pt.z+uo.clog.best*pt.gap,J("clog",yt.clog(ie)));let H0=J("egg",yt.egg(ie));H0>=0&&H0<6?$(3,st.x+st.length,1.3,st.z+uo.egg.best*st.gap,H0):$(3,ut.x+uo.cracker.best*ut.gap,1.9,ut.z,J("cracker",yt.cracker(ie))),$(4,Pe.x+(T0(ie,"tug")%2?1:-1)*6.5,1.9,Pe.z,Ce-34.6);for(let Z of[h,v,g,x,b,w])Z.instanceMatrix.needsUpdate=!0}return{group:s,update:Ke,cue:Q4(e),hear:1e3,stage(Y,{night:we,eco:ie,height:Ce}){r.geometry=ie||Ce>45?f:c,C.visible=we>.02,C.material.color.setScalar(we),m.material.emissiveIntensity=.12+.6*we;for(let Fe of _)Fe.material.color.setScalar(1+2.4*we);H.mesh.visible=!ie||we<.5},glow:Y=>1+2.6*Y}}function Z4(){let o=[[.02,.25,.2],[.05,.36,.24],[.2,.37,.27],[.38,.33,.27],[.55,.31,.27],[.72,.28,.25],[.83,.24,.22],[.88,.28,.26],[.95,.31,.29]],t=[],n=[],s=[],a=new Ie;o.forEach(([i,u,c],f)=>{for(let l=0;l<=22;l++){let p=l/22*2*Q,m=(f>4?.022:.012)*j(p*7+f*.5)+.012*j(p*3+f*1.7),h=Dt(j(p))>.62;if(t.push((u*.84+m)*qe(p),i+(f===8?.025*j(p*5):0),(c*1.06+m)*j(p)),a.setHex(h&&(f===3||f===4)?11032394:f===6?9267772:13082727).multiplyScalar(.93+4*m),n.push(a.r,a.g,a.b),f&&l<22){let v=(f-1)*23+l,d=v+22+1;s.push(v,d,v+1,d,d+1,v+1)}}});let r=new Me;return r.setAttribute("position",new oe(t,3)),r.setAttribute("color",new oe(n,3)),r.setIndex(s),r.computeVertexNormals(),r}function J4(){let e=[],o={shape(t,n,s,a,r,i,u,c,f=0){e.push([t.clone().applyMatrix4(new Ct().makeRotationY(f).scale(new te(i,u,c)).setPosition(s,a,r)),n])}};return o.box=(t,n,s,a,r,i,u)=>o.shape(If,t,n,s,a,r,i,u),o.beam=(t,n,s,a)=>{let r=new te(...n),i=new te(...s).sub(r),u=i.length();e.push([new He(a,a,u,5).applyQuaternion(new Ho().setFromUnitVectors(new te(0,1,0),i.clone().normalize())).translate(r.x+i.x/2,r.y+i.y/2,r.z+i.z/2),t])},Pc(o,0,0,0,Le),jf(o,.1,-.12,.42,cn),o.beam(15196368,[-.2,.45,0],[0,1.2,0],.012),o.beam(15196368,[.34,.55,0],[0,1.2,0],.012),gs(e)}var s0=2.08;function Yf(e,o){let t=[],n=(r,i,u,c)=>{let f=qt((o+i-c)/u),l=f*u+c-i;l>e&&l<=o&&t.push([l,r])};n("peluit",It.sack,r0,1),n("peluit",It.clog,r0,1),n("peluit",It.egg,r0,1),n("peluit",It.cracker,r0,1),n("peluit",It.tug,ys,2.6);for(let r of["sack","clog","egg"])n("sorak",It[r],r0,Cc(r,o).time);let s=T0(o,"cracker"),a=99;for(let r=0;r<ut.count;r++)a=ws(a,1+Bc(r,s));n("sorak",It.cracker,r0,a),n("sorak",It.tug,ys,34.2);for(let r=0;r<8;r++)n("tarik",It.tug,ys,4+r*3.8);for(let{slip:r}of Y1)r&&n("yah",It.pole,Kn,r+.1);n("menang",It.pole,Kn,D0),n("sorak",It.pole,Kn,D0+4.5),n("sorak",It.pole,Kn,Ba+3),n("mars1",-.4,s0*12,0),n("mars2",-.4,s0*12,s0*2),n("mars1",-.4,s0*12,s0*4),n("mars3",-.4,s0*12,s0*6);for(let r=8;r<12;r+=2)n("tambur",-.4,s0*12,s0*r);return t.sort((r,i)=>r[0]-i[0])}function Q4(e){let o=0,t=[];return()=>{let n=e.elapsed??0;if((n<o||n-o>2)&&(t.length=0,o=n<o?0:n-.05),n>o){for(let s of Yf(o,n))t.push(s);o=n}for(;t.length;){let[s,a]=t.shift();if(n-s<1)return a}}}var Ic=({ctx:e,bus:o,noise:t,random:n},s,a,r,i,u,c,f=0)=>{let l=e.createBufferSource(),p=e.createBiquadFilter(),m=e.createGain(),h=e.createStereoPanner();l.buffer=t,p.type=r,p.frequency.value=i,p.Q.value=u,m.gain.setValueAtTime(c,s),m.gain.exponentialRampToValueAtTime(6e-4,s+a),h.pan.value=f,l.connect(p).connect(m).connect(h).connect(o),l.start(s,n(0,3)),l.stop(s+a+.02)};function U1(e,o,t,n,s,a,r,i){let{ctx:u,bus:c,horn:f,note:l,random:p}=e,m=u.createGain();for(let[h,v,d]of[[720,2.4,1],[1180,3.6,.7],[2600,5,.22]]){let g=u.createBiquadFilter(),x=u.createGain();g.type="bandpass",g.frequency.value=h,g.Q.value=v,x.gain.value=d,m.connect(g).connect(x).connect(c)}for(let h=0;h<t;h++){let v=h%3?p(260,430):p(140,200),d=p(n,s),g=p(-.8,.8);l(m,f,o+p(0,i),d,a.map(x=>v*x),r,g,g,.16)}}var Ff=(e,o,t,n,s)=>{for(let a=0;a<t;a++)Ic(e,o+e.random(0,n),.07,"bandpass",e.random(1e3,1900),1.3,s,e.random(-.8,.8))},D1=(e,o,t)=>{Ic(e,o,.12,"highpass",1900,.7,.1*t,.15),e.note(e.bus,"sine",o,.08,[230,150],.09*t,.15,.15,.02)},W1=(e,o,t)=>e.note(e.bus,"sine",o,.32,[112,62,48],.26*t,-.1,-.1,.02),Sc=[0,2,4,5,7,9,11,12,14,16];function Ec(e,o,t,n){let s=e.ctx.currentTime+.03,a=s0/4,r=o*1.3,i=u=>233.08*2**(Sc[u]/12);t.forEach(([u,c,f])=>{e.note(e.bus,e.horn,s+u*a,c*a*.88,[i(f)*.985,i(f),i(f)],.05*r,.2,.2,.09),e.note(e.bus,e.horn,s+u*a,c*a*.8,[i(f)*.75,i(f)*.75],.017*r,-.2,-.2,.1)}),n.forEach((u,c)=>e.note(e.bus,e.horn,s+c*a,a*.6,[i(u)/4,i(u)/4],.09*r,-.15,-.15,.06));for(let u=0;u<8;u++)u%2===0?W1(e,s+u*a,.55*r):D1(e,s+u*a,.7*r)}var ep={peluit(e,o){let t=e.ctx.currentTime+.02,n=o*1.2;for(let[s,a]of[[0,.16],[.24,.62]])for(let r=0;r<a/.045;r++)e.note(e.bus,"sine",t+s+r*.045,.05,[2780+140*(r%2),2920-140*(r%2)],.05*n,.1,.1,.1)},sorak(e,o){let t=e.ctx.currentTime+.02;U1(e,t,15,.8,1.6,[.85,1.22,1.32,1.05],.06*o*1.5,.5),Ff(e,t+.3,30,2.2,.1*o)},yah(e,o){let t=e.ctx.currentTime+.02;U1(e,t,13,.9,1.4,[1.3,1.2,.92,.66],.06*o*1.5,.25),Ic(e,t+.5,.5,"lowpass",300,.8,.4*o)},tarik(e,o){let t=e.ctx.currentTime+.02;for(let n=0;n<3;n++)U1(e,t+n*.95,6,.32,.42,[.95,1.18,.9],.055*o*1.4,.04),W1(e,t+n*.95,o),W1(e,t+n*.95+.24,o*.5)},menang(e,o){let t=e.ctx.currentTime+.02;U1(e,t,20,1.2,2.4,[.8,1.25,1.4,1.3,1],.06*o*1.6,.7),Ff(e,t+.4,46,3.4,.11*o);for(let n=0;n<14;n++)D1(e,t+n*.085,o*(.3+.05*n));[[1.25,.3,4],[1.6,.3,6],[1.95,1.2,7]].forEach(([n,s,a])=>{for(let r of[1,1.26,1.5])e.note(e.bus,e.horn,t+n,s,[233*2**(Sc[a]/12)*r*.99,233*2**(Sc[a]/12)*r],.035*o*1.3,.1,.1,.06)})},tambur(e,o){let t=e.ctx.currentTime+.03,n=s0/8;for(let s=0;s<16;s++)s%4===0&&W1(e,t+s*n,.6*o),"x.xxx.xxx.xxxxxx"[s]==="x"&&D1(e,t+s*n,o*(s%4===0?.8:.45));for(let s=0;s<4;s++)D1(e,t+(14+s*.5)*n,o*.5)},mars1:(e,o)=>Ec(e,o,[[0,.75,4],[.75,.25,2],[1,1,0],[2,.5,2],[2.5,.5,3],[3,1,4],[4,.75,5],[4.75,.25,4],[5,1,3],[6,1.8,1]],[0,4,0,4,3,3,4,4]),mars2:(e,o)=>Ec(e,o,[[0,.75,1],[.75,.25,2],[1,1,3],[2,.5,5],[2.5,.5,4],[3,1,3],[4,.5,2],[4.5,.5,4],[5,1,1],[6,1.8,0]],[4,1,4,1,0,4,0,0]),mars3:(e,o)=>Ec(e,o,[[0,1.5,7],[1.5,.5,6],[2,1,5],[3,1,3],[4,.5,4],[4.5,.5,5],[5,.5,4],[5.5,.5,1],[6,1.8,0]],[3,3,0,0,4,4,0,0])};var Op={};Ss(Op,{ACTS:()=>Ts,BAR:()=>Fa,BEAT:()=>S0,CONFETTI:()=>e3,FLAMES:()=>Jf,HEADS:()=>_a,LASERS:()=>Tr,LOOP:()=>Sr,PUFFS:()=>Qf,SHELLS:()=>Zc,actAt:()=>J1,audience:()=>a3,beam:()=>s3,curve:()=>o3,draw:()=>mp,filled:()=>u3,levels:()=>Q1,live:()=>Ip,onStage:()=>ip,place:()=>op,playBar:()=>d3,singer:()=>$c,sounds:()=>h3});var Xc=1.8,op=[2772.5,-6199.5,Xc,-1.32,200,150,60,20,35,"Jakarta International Stadium",{reach:330,far:4200,detail:760,view:[2774,-6232,128,11,42,11],portrait:[2773,-6231,108,6,47,8],start:20}],he=Math.PI,Zn=2*he,{sin:no,cos:R0,abs:Et,min:Lc,max:po,floor:Wt,hypot:K0,exp:np}=Math,xt=ot.smoothstep,Xn=ot.clamp,Pr=ot.lerp,Nc=(e,o)=>(e%o+o)%o,S0=.5,Fa=2,Sr=144,Ts=[["hitungan",0],["pembukaan",10],["cepat",26],["pelan",58],["menanjak",98],["klimaks",106],["gelap",138]],J1=e=>{let o=Ts.length-1;for(;Ts[o][1]>e;)o--;return o},Xf=(e,o,t)=>Array.from({length:Wt((o-e)/t)+1},(n,s)=>e+s*t),Jf=[10,12,14,18,22,...Xf(26,54,4),...Xf(106,136,2)],Qf=[10,26,42,106,114,122,130],e3=[10,106,122];function Oc(e,o){let t=99;for(let n of e)n<=o&&(t=o-n);return t}var Yt=(e,o,t,n,s)=>xt(e,o,t)*(1-xt(e,n,s)),t3=[[16757575,16726831],[1628415,16723870],[10116095,4587440],[16742954,1493440],[16727972,4156415],[2776304,16754784],[6964720,16748464],[14674431,5211903],[16725288,16761407],[16765018,16732064],[16722731,16777215]].map(e=>e.map(o=>new Ie(o))),ap=e=>e<10?7:e<26?0:e<58?1+Wt((e-26)/8)%4:e<98?5+Wt((e-58)/16)%2:e<106?7:e<138?[8,9,4,10][Wt((e-106)/8)]:7;function Q1(e,o={}){let t=e/S0,n=t%1,s=np(-3.2*n);o.beat=t,o.kick=s,o.act=J1(e),o.jump=po(.9*Yt(e,10,10.6,24,26.5),Yt(e,26,27,56.5,59),.35*Yt(e,99,104,105.3,105.8),1.1*Yt(e,106,106.5,136.5,138.6)),o.sway=Yt(e,59,64,97,100),o.phone=po(.3*(1-xt(e,9.4,10)),.3*xt(e,139,143.5),Yt(e,62,74,97,101)),o.stick=po(.25*(1-xt(e,9.4,10)),.25*xt(e,139,143.5),Yt(e,10,10.4,58,62),.07*Yt(e,60,66,97,99),Yt(e,99,105,105.4,105.9),Yt(e,106,106.2,137,139));let a=po(Yt(e,10,10.15,56.5,59),.34*Yt(e,57,61,98,99),.55*Yt(e,98,99,104.8,105.4),1.1*Yt(e,106,106.15,136.6,138.4));return o.level=a*(o.sway>.5?.92+.08*s:.72+.28*s),o.laser=po(Yt(e,30,30.4,57,58),.6*Yt(e,99,101,104.8,105.3),Yt(e,110,110.3,136,138)),o.spark=Yt(e,106,106.3,136,138),o}var sp=66;function o3(e,o){let t=Et(no(e)),n=Et(R0(e)),s=o*n<=41*t?o/t:41*n+Math.sqrt(o*o-1681*t*t);return[no(e)*s,R0(e)*s]}var Z1=(e,o)=>[no(e)*o,R0(e)*(11+o)],Yc=(e,o)=>{let t=o3(e,50),n=Z1(e,132);return[Pr(t[0],n[0],o),Pr(t[1],n[1],o)]},rp=(e,o,t)=>K0(e,po(0,Et(o)-41))<t,ve=2.5,ln=.12,Pt=-43,Mr=-66,$n=2.2,Ne=[0,-8,6.2],ip=(e,o)=>Et(e)<26&&o>Mr&&o<Pt||Et(e)<$n&&o>=Pt&&o<Ne[1]||K0(e-Ne[0],o-Ne[1])<Ne[2],cp=(e,o)=>o<Pt+5.2||Et(e)<$n+1.5&&o<Ne[1]||K0(e-Ne[0],o-Ne[1])<Ne[2]+1.6||Et(e)<7.4&&o>20.4&&o<32||Et(e)<7&&Et(o-52.5)<4||n3.some(([t,n])=>po(Et(e-t),Et(o-n))<2.4)||Et(Et(e)-19)<.9||Et(o-15.5)<1,n3=[[-27,8],[27,8],[-27,40],[27,40]];function a3(){let e=[],o=0;for(let s=0;s<131;s++)for(let a=0;a<94;a++){o++;let r=-38+s*.94+.5*(z(o,1)-.5),i=(a-46.5)*.94+.5*(z(o,2)-.5);!rp(i,r,44.4)||cp(i,r)||z(o,3)>1.1-.34*xt(r,-10,75)||e.push([i,0,r])}let t=e.length;for(let s=0;s<30;s++)if(!(s===10||s===20))for(let a=z(s,7)*.01;a<Zn;){let r=.25+.5*z(o,4),[i,u]=Yc(a,(s+r)/30),[c,f]=Yc(a+.001,(s+r)/30),l=K0(c-i,f-u)/.001;o++,Wt(a/Zn*128)%8&&Et(a-he)>.24&&z(o,5)<.93&&e.push([i,2+(sp-7)*s/30+1.967*.38*r,u]),a+=(1.18+.3*z(o,6))/l}let n=(s,a)=>e.slice(s,a).map((r,i)=>[z(i+s,8),r]).sort((r,i)=>r[0]-i[0]).map(r=>r[1]);return{floor:n(0,t),stands:n(t)}}function $c(e,o={}){let t=Xn((e-34)/20,0,1)-Xn((e-99)/20,0,1);return o.moving=t>0&&t<1,o.back=e>=99,o.z=-46.2+38.2*t,o.x=2.2*no(e*he/8)*(1-xt(e,30,33.8)+xt(e,119.2,123)),o.walked=(Xn((e-34)/20,0,1)+Xn((e-99)/20,0,1))*38.2,o}var _a=48,Tr=24,Gc={},wt=(e,o,t=0)=>no(Zn*e/o+t);function s3(e,o,t,n,s){if(s.tone=e%2,s.width=.055,e<16){let r=(e-7.5)/7.5,i=1-n.sway;s.x=r*24,s.y=25,s.z=-61,s.length=125,s.dx=r*(.14+.26*wt(o,16))+.2*i*wt(o,4,e*.42)+.12*wt(o,8,e*.8),s.dy=1,s.dz=.72+.14*wt(o,8,e*.3)+.07*i*wt(o,4,e*he);let u=o<10?.4*xt(o*1.7,e,e+1)*(1-xt(o,9.5,9.9)):0;s.level=po(u,n.level*(n.sway>.5?.8:.55+.45*Et(wt(o,4,e*he/4))))}else if(e<26){let r=e-16,i=r%2?1:-1,u=Wt(r/2);s.x=i*(5+5*u),s.y=22.5,s.z=-44.5;let c=i*(6+6.5*u)+9*wt(o,8,r*1.3),f=-14+u*9+15*wt(o,16,r*2.1)+4*wt(o,4,r);s.dx=c-s.x,s.dy=1.4-s.y,s.dz=f-s.z,s.length=K0(s.dx,s.dy,s.dz),s.width=.085,s.level=n.level*(1-.75*n.sway)}else if(e<34){let r=e-26,i=r%2?1:-1,u=Wt(r/2);s.x=i*66,s.y=(70.7-Xc)*t,s.z=-78+u*52,s.length=250,s.width=.04,s.dx=i*(.3+.28*wt(o,16,u*.9))*(1-.8*n.sway),s.dy=1,s.dz=.45*wt(o,12,u*1.3+i*.4)*(1-.7*n.sway)+(u-1.5)*.16,s.level=.85*n.level}else if(e<46){let r=((e-34)/11-.5)*2.15;s.x=9*no(r),s.y=16+9*R0(r),s.z=-67.5,s.length=48,s.width=.05,s.dx=no(r+.1*wt(o,8,e)),s.dy=R0(r)+.12,s.dz=.1,s.level=1.15*n.level*(.5+.5*(n.sway>.5?.8:Et(wt(o,4,Et(e-39.5)*.5))))}else if(e<48)$c(o,Gc),s.x=e===46?-26:26,s.y=21,s.z=-42,s.dx=Gc.x-s.x,s.dy=ve+1-s.y,s.dz=Gc.z-s.z,s.length=1.5*K0(s.dx,s.dy,s.dz),s.width=.03,s.tone=2,s.level=.42*xt(o,10,10.3)*(1-xt(o,137,139));else{let r=e-48,i=r<12?-1:1,u=r%12,c=(u/11-.5)*1.25+.25*i*wt(o,8),f=.2+.17*wt(o,4,i)+.05*wt(o,16,u);s.x=i*25,s.y=21,s.z=-57,s.length=112,s.width=0,s.dx=no(c-i*.16)*R0(f),s.dy=no(f),s.dz=R0(c-i*.16)*R0(f),s.tone=i>0?1:0,s.level=.8*n.laser*(Wt(o/S0/2+u)%3?1:.35)}let a=K0(s.dx,s.dy,s.dz);return s.dx/=a,s.dy/=a,s.dz/=a,s}var Zc=[[10,-60,150,-40],[10.4,60,150,-40],[11,0,175,-60]].map((e,o)=>[...e,30,o]);for(let e=0;e<22;e++)Zc.push([108+e*1.32,(z(e,31)-.5)*190,128+58*z(e,32),-50+(z(e,33)-.5)*90,27+18*z(e,34),e]);var Uc=new He(.5,.5,1,40),Yn=new He(.5,.5,1,12),r3=Yn.clone().rotateX(he/2),N6=new Nt(.5,1,10),i3=new Nt(.7071,1,4).rotateY(he/4),ei=new Ot(.5,1),O6=new dt,Xt=1777188,Do=5857900,Jo=10134701,P0=15921642,X1=15627317,qn=13187634,Dc=1342854,Ms=15773756,lp=12169892,Es=2303534,Rr=(()=>{let e=[];for(let o=0;o<=26;o++){let t=o/26;e.push([9.6*(t<.12?.62+.38*xt(t,0,.12):Math.pow(po(0,1-Math.pow((t-.12)/.88,1.55)),.86)),27*t])}return e})();function c3(e=0){let o=new Or;o.moveTo(-Rr[0][0]-e,-e);for(let[t,n]of Rr)o.lineTo(-t-e*(n<26),n+(n>26?e*1.6:0));for(let[t,n]of[...Rr].reverse())o.lineTo(t+e*(n<26),n+(n>26?e*1.6:0));return o.lineTo(Rr[0][0]+e,-e),o}var Jc=[];for(let e of[-1,1])for(let o=0;o<4;o++)Jc.push([e*(11.8+3.65*o),4.2,3.4,15-2.3*o]);var i0=[34.5,5,-55.5,13,9.6];function jn(e,o,t,n=.55){let s=po(2,Math.round(K0(t[0]-o[0],t[1]-o[1],t[2]-o[2])/2.4)),a=Et(t[1]-o[1])>1,r=(u,c,f)=>a?[u[0]+c*n,u[1],u[2]+f*n]:[u[0],u[1]+c*n,u[2]+f*n];for(let u of[-1,1])for(let c of[-1,1])e.beam(Jo,r(o,u,c),r(t,u,c),.075);let i=u=>[Pr(o[0],t[0],u),Pr(o[1],t[1],u),Pr(o[2],t[2],u)];for(let u=0;u<s;u++)for(let c of[-1,1]){let f=u%2?1:-1;e.beam(Jo,r(i(u/s),f,c),r(i((u+1)/s),-f,c),.045)}}function Wc(e,o,t,n,s,a=0){let r=e.frame(o,t,a);for(let i=0;i<s;i++){let u=i/s;r(Xt,0,n-i*.78,-.9*u*u,2.1,.68,1.2),r(3817544,0,n-i*.78,.61-.9*u*u,1.86,.42,.05)}r(Do,0,n+.62,0,2.3,.2,1.5)}function As(e,o,t,n,s,a,r){let i=e.m.frame(0,0,0,6);for(let u of[-1,1])for(let c of[-1,1])e.box(Jo,o+u*2.1,1.35,t+c*n/2,.1,2.7,.1);e.shape(i3,s,o,3.4,t,5,1.5,n+.8),e.box(P0,o,2.68,t,4.7,.22,n+.5),i(7162419,o+1.5,.55,t,.9,1.1,n-.5),e.light(16769712,o+.3,2.5,t,.25,.12,n-1),e.text(a,o+2.42,2.3,t,n-1,he/2,"#"+new Ie(s).getHexString());for(let u=0;u<8;u++){let c=(u/7-.5)*(n-1.3);r(i,o,t+c,u)}}function fp(e,o,t,n,s){let a=e.frame(o,t,he/2),r=e.m.frame(o,t,he/2,6);for(let i of[-3.9,3.7])for(let u of[-1,1])e.shape(r3.clone().rotateY(he/2),Xt,o+u*1.12,.52,t+i,.34,1.04,1.04);a(n,0,1.02,0,11.8,1.1,2.5),r(2372413,0,2.1,0,11.7,1.1,2.44),a(n,0,2.95,0,11.8,.62,2.5),a(P0,0,3.33,0,9.4,.2,1.9);for(let i=-4;i<=4;i++)a(n,i*1.3,2.1,0,.13,1.1,2.52);for(let i of[-1,1])e.light(16773320,o+i*.85,.95,t-5.93,.4,.24,.05),e.light(16726570,o+i*.95,1,t+5.93,.3,.24,.05);e.light(16762458,o,2.98,t-5.93,1.7,.34,.05),e.text(s,o+1.28,2.96,t,5.4,he/2,"#"+new Ie(n).getHexString())}function up(e,o,t,n){let s=e.frame(o,t,he/2);for(let a of[-1.4,1.4])for(let r of[-1,1])e.shape(r3.clone().rotateY(he/2),Xt,o+r*.8,.34,t+a,.22,.68,.68);s(n,0,.68,0,4.5,.62,1.78),s(2372413,-.1,1.2,0,2.3,.5,1.56),s(n,-.1,1.48,0,2,.12,1.54),e.light(16769146,o,1.64,t,.22,.2,.6);for(let a of[-.6,.6])e.light(16773320,o+a,.72,t-2.26,.32,.18,.04),e.light(16726570,o+a,.74,t+2.26,.3,.16,.04)}function pp(e){let o=e.m.frame(0,0,0,8),t=(a,r,i,u,c,f,l,p,m=0)=>e.m.shape(a,r,i,u,c,f,l,p,m,!1,8);e.box(5594211,0,0,0,91.6,2*ln,82);for(let a of[-1,1])e.shape(Uc,5594211,0,0,a*41,91.6,2*ln,91.6);e.box(Es,0,ve/2,(Pt+Mr)/2,52,ve,Pt-Mr),o(2895930,0,ve+.03,(Pt+Mr)/2,51.4,.06,Pt-Mr-.6),e.box(Es,0,ve/2,(Pt+Ne[1])/2,2*$n,ve,Ne[1]-Pt),o(2895930,0,ve+.03,(Pt+Ne[1])/2,2*$n-.5,.06,Ne[1]-Pt),e.shape(Uc,Es,Ne[0],ve/2,Ne[1],2*Ne[2],ve,2*Ne[2]),t(Uc,3422533,Ne[0],ve+.05,Ne[1],2*Ne[2]-.6,.1,2*Ne[2]-.6);for(let a of[-1,1]){e.box(Es,a*33,1.1,-51,14,2.2,9),o(2895930,a*33,2.22,-51,13.6,.05,8.6);for(let r=0;r<5;r++)e.box(Do,a*(40.6+r*.5),(2-r*.4)/2,-51,.5,2-r*.4,4)}o(3817292,0,ve+.75,-52.6,9.6,1.5,6);for(let a of[-1,1])o(3422533,a*14.5,ve+.35,-53,11,.7,5);dp(e,t);for(let a of[-16.5,-13]){o(Xt,a,ve+1.65,-51.6,2.1,.16,.55),o(P0,a,ve+1.75,-51.45,1.9,.05,.24);for(let r of[-.7,.7])e.beam(Jo,[a+r,ve+.7,-51.9],[a-r,ve+1.6,-51.4],.04)}for(let a of[-2.1,2.1])o(9056034,15.2+a,ve+1.9,-54.4,.2,2.4,.2);o(9056034,15.2,ve+3.1,-54.4,5,.24,.3);for(let[a,r]of[[14.1,1.3],[15.9,1]])e.m.shape(Yn.clone().rotateX(he/2),Ms,a,ve+2.1,-54.4,r,r,.16,0,!1,8),e.m.shape(ei,16765040,a,ve+2.1,-54.28,.3,.3,.2,0,!1,8);o(9056034,15,ve+1.05,-51.6,3,.5,.8);for(let a=0;a<8;a++)o(Ms,13.75+a*.36,ve+1.36,-51.6,.27,.08,.7-.03*a);for(let a of[-1,1])for(let r=0;r<3;r++){let i=a*(19.2+r*1.9);e.beam(Jo,[i,ve,-49.6],[i,ve+1.5,-49.4],.03),t(ei,Xt,i,ve+1.56,-49.36,.16,.16,.22)}for(let a of[-7,-3.5,3.5,7])e.m.frame(a,-44.4,0,8)(Xt,0,ve+.25,0,1,.45,.6);for(let a of[-1,1]){jn(e,[a*27.5,0,-45],[a*27.5,24,-45]),jn(e,[a*27.5,0,-63],[a*27.5,27,-63]),jn(e,[a*27.5,24,-62.4],[a*27.5,24,-45]),Wc(e,a*30.4,-44,21.5,14,a*.16),Wc(e,a*40.5,-49,17,10,a*.5),jn(e,[a*40.5,2.2,-50.5],[a*40.5,18.4,-50.5],.4),jn(e,[a*29.4,16,-56],[a*41.4,16,-56],.35),e.box(Xt,a*i0[0],i0[1]+i0[4]/2,i0[2]-.35,i0[3]+.7,i0[4]+.7,.5);for(let r=0;r<6;r++)for(let i=0;i<2;i++)e.box(Xt,a*(6.4+r*3.4),.7+i*1.2,Pt+.7,2.6,1.1,1.2)}jn(e,[-27.5,24,-45],[27.5,24,-45],.7),jn(e,[-27.5,27,-63],[27.5,27,-63],.6);for(let a of[8,14,20])e.beam(Jo,[-27.5,a,-63.6],[27.5,a,-63.6],.09);for(let a=0;a<16;a++)e.box(Xt,(a-7.5)*3.2,25.6,-61,.8,1,.8);for(let a=0;a<10;a++)e.box(Xt,(a%2?1:-1)*(5+5*Wt(a/2)),22.9,-44.5,.9,.9,.9);let n=new Gr(c3(.55),{depth:.5,bevelEnabled:!1});e.shape(n,Xt,0,ve+1.4,-63.2,1,1,1);for(let[a,r,i,u]of Jc)e.box(Xt,a,r+u/2,-62.5,i+.3,u+.3,.4);for(let[a,[r,i]]of Rr.entries())if(a%2===0&&i<26.5)for(let u of[-1,1])e.light(16766346,u*(r+.3),ve+1.4+i,-62.62,.26,.26,.16);for(let a of l3)e.box(Do,a,ve+.3,Pt-.4,.55,.5,.55);let s=(a,r,i,u)=>{e.box(Jo,a,1.15,r,u?.08:i,.1,u?i:.08),e.box(Do,a,.62,r,u?.05:i,.9,u?i:.05),e.box(Do,a,.16,r+(u?0:-.45),u?1:i,.08,u?i:.9)};for(let a=0;a<9;a++)for(let r of[-1,1])s(r*(6.2+a*4),Pt+4.5,3.9);for(let a=0;a<6;a++)for(let r of[-1,1])s(r*($n+1.3),-36.4+a*4,3.9,!0);for(let a=0;a<16;a++){let r=-he/2+.55+a*(Zn-1.1)/15,i=Ne[2]+1.3;e.m.frame(Ne[0]+i*R0(r),Ne[1]+i*no(r),he/2-r)(Do,0,.62,0,2.4,1,.07)}for(let[a,r]of n3){jn(e,[a,ln,r],[a,15,r],.7),Wc(e,a,r+.2,14.4,7),e.box(Do,a,.4,r,4,.6,4);for(let i of[-1,1])e.box(Do,a+i*2.1,1,r,.08,1,4.2),e.box(Do,a,1,r+i*2.1,4.2,1,.08)}e.box(Es,0,.55,26,13,1,9.6);for(let a of[-1,1])for(let r of[22,30])e.box(Jo,a*6,3,r,.16,5,.16);e.box(3159358,0,5.5,26,13.6,.3,9.4),e.box(4015183,0,5.8,26,11,.3,7);for(let a of[-3.6,0,3.6])o(Xt,a,1.75,23.4,3,.9,1.3),e.light(7325695,a,2.35,23.7,2.3,.08,.5),e.light(9109440,a,2.8,22.9,1.2,.6,.06);e.box(Es,0,1.4,52.5,12,2.7,5),e.box(Jo,0,3.6,50.1,12,.1,.1);for(let a=0;a<7;a++)e.box(Jo,-6+a*2,3.2,50.1,.08,.9,.08);for(let a=0;a<10;a++)e.box(Do,7+a*1,1.35-a*.13,53,1.02,2.6-a*.26,2)}var l3=[-23,-17.8,-12.6,-7.4,-3.4,3.4,7.4,12.6,17.8,23];function dp(e,o){let t=ve+1.5,n=-52;e.m.shape(Yn.clone().rotateX(he/2),qn,0,t+.6,n,1.2,1.2,.7,0,!1,8),e.m.shape(Yn.clone().rotateX(he/2),P0,0,t+.6,n+.36,1.05,1.05,.04,0,!1,8);for(let[s,a,r,i]of[[-1.2,.8,.7,.3],[1.3,.7,.85,.2],[-.5,1.35,.6,.1],[.5,1.35,.62,.1]])o(Yn,qn,s,t+a,n-i,r,.45,r),o(Yn,P0,s,t+a+.23,n-i,r*.94,.03,r*.94);for(let[s,a,r]of[[-1.9,1.7,-.2],[1.95,1.8,-.3],[-1.2,2,-.8],[1.2,2,-.9]])o(Yn,Ms,s,t+a,n+r,1.05,.05,1.05),e.beam(Jo,[s,t,n+r],[s,t+a,n+r],.03)}function hp(e){let o=r=>138*Math.sqrt(po(0,1-(r/149)**2));for(let r=-62;r<104;r+=4){let i=o(Et(r+2)>Et(r)?r:r+4)-1.4,u=r<-14?166:r<70?196:181;e.box(lp,(i+u)/2,-.85,r+2,u-i,1.7,4),r%8===2&&e.box(10853774,(i+u)/2,.01,r+2,u-i,.04,.3);for(let c=0;c<3;c++)e.box(10853774,u+.25+c*.5,-1-c*.22,r+2,.5,1.4-c*.42,4)}let t=e.m.frame(0,0,0,6);for(let r of[-5.6,41.6])e.box(X1,152,4.2,r,1.6,8.4,1.6),e.light(16767392,152.85,4.4,r,.06,6.6,.5);e.box(X1,152,8.4,18,2,2.4,48.6),e.text("GEMA NUSANTARA",153.03,8.4,9,20,he/2,"#8b2147"),e.text("GERBANG TIMUR",153.03,8.4,30.5,16,he/2,"#0f5f68");for(let r=0;r<=8;r++){let i=-1.4+r*4.6;t(Do,152,.55,i,2.4,1.1,.5),e.light(r%2?8257456:8050943,152,1.14,i,1.2,.06,.3);for(let u=156;u<182;u+=3.2)e.box(Jo,u,.5,i,.07,1,.07);e.box(Jo,168.4,1,i,25.6,.06,.06)}for(let r=0;r<4;r++)e.box(3877414,o(18)-.9,3,2+r*11,2.4,6,6),e.m.frame(0,0,0,6)(14721638,o(18)+.36,2.9,2+r*11,.06,5,4.8);let n=(r,i,u,c)=>{r([Xt,qn,P0,Dc,Ms][c%5],i-1.5,1.7,u,.1,.85,.72),c%2&&r([qn,Xt,Dc][c%3],i+1.5,1.2,u,.6,.18,.5)},s=(r,i,u,c)=>{for(let f=0;f<2;f++)e.light(c%2?5628159:16739e3,i+1.3+f*.3,1.4,u,.07,.5,.07);r(Xt,i-1.5,1.6,u,.1,.9,.6)};As(e,147,-14,8,qn,"KAUS TUR",n),As(e,146,-25,8,8011672,"LIGHTSTICK",s),As(e,144.5,-36,8,Dc,"POSTER & TOPI",n);let a=(r,i,u,c)=>{e.shape(Yn,[X1,Ms,6989903][c%3],i+1.5,1.25,u,.4,.3,.4),c%3===0&&r(P0,i-1.5,1.4,u,.5,.8,.7)};As(e,146,54,8,X1,"NASI GORENG",a),As(e,144,65,8,6000444,"ES TEH",a),As(e,141,76,8,11884075,"SATE AYAM",a),e.box(P0,143,1.4,90,7,2.8,7),e.shape(i3,P0,143,3.7,90,8,2,8),e.box(qn,146.56,1.7,90,.08,1.6,.5),e.box(qn,146.56,1.7,90,.08,.5,1.6),e.box(Xt,164,2.1,-13,.4,4.2,13),e.text("GEMA NUSANTARA",164.24,2.3,-13,12.4,he/2,"#8b2147");for(let[r,i]of[[160,-30],[160,-52],[176,-8],[176,46],[190,-10],[190,64],[162,60],[162,82],[176,96]]){e.beam(Do,[r,0,i],[r,8.6,i],.09);for(let u of[-1,1])e.box(Do,r+u*.6,8.6,i,1.1,.1,.24),e.light(16769200,r+u*.85,8.5,i,.7,.1,.3)}for(let r of[52,60,68,76])for(let i of[156,168])e.box(9133628,i,.8,r,1.6,.1,1.2),e.box(Do,i,.4,r,.2,.8,.2);for(let[r,i]of[-6,9,24].entries())fp(e,191.4,i,[2189741,qn,2189741][r],"BUS PENONTON");for(let r=0;r<5;r++)up(e,191.4,36+r*6.2,r%3===1?P0:4168664);for(let r of[52,76,90])for(let i of[172])e.box(Ms,i,.5,r,.1,1,3)}function mp(e,o,t){pp(e),hp(e);let n=()=>t.elapsed%Sr,s={},a=()=>t.show??1,r={},i=o(0,-46.2,-he/2,pe,c=>{let f=n();$c(f,r),c.x=r.x,c.z=r.z,c.y=ve+.08,c.distance=r.moving?r.walked+.01:0,c.heading=r.moving?r.back?he/2:-he/2:-he/2+(f>54&&f<99?Zn*xt(f,60,96):.35*wt(f,8)),c.weight=.55+.45*no(f*he/2),c.lean=.12*wt(f,2),c.size=1.5},!1,es);i.tint=16765803;let u=(c,f,l,p,m,h=.16)=>{let v=o(c,f,-he/2,p,d=>{let g=n();Q1(g,s),d.lean=h*wt(g,s.sway>.5?4:1,c),d.weight=.6+.4*no(g*Zn+c),d.y=ve+l,d.size=1.4},!1,es);return v.tint=m,v};u(0,-53.4,1.5,pe,14964555,.1);for(let c of[-16.5,-13])u(c,-52.4,.7,ke,4833993);u(15,-52.7,.7,ke,14723386),u(18.2,-54.2,.7,pe,14723386),t.players=[u(-8.4,-47.6,.06,ke,12012496,.2),u(8.4,-47.6,.06,ke,4165344,.2)];for(let c=0;c<3;c++)u(-19.2-c*1.9,-50.4,.06,pe,16052194,.14),u(19.2+c*1.9,-50.4,.06,ze,16052194,.14);for(let c=0;c<10;c++){let f=c%2?1:-1,l=Wt(c/2),p=f*(5.2+3.1*l),m=-45.2-1.1*(l%2),h=o(p,m,-he/2,pe,v=>{let d=n(),g=xt(d,56,62)-xt(d,98,104),x=g>0&&g<1;v.x=p+g*f*(26.5-Et(p))+(1-g)*.9*wt(d,4),v.z=m-3.4*no(he*g)-(1-g)*.7*wt(d,8,l),v.size=1.35*po(.001,Lc(1,(1-g)*6))*(a()>.4?1:.001);let b=d/S0%1;v.y=ve+.06+(x||d<10||d>138?0:.42*4*b*(1-b)*(l%2===Wt(d/S0/4)%2?1:.3)),v.distance=x?.01+g*21:0,v.heading=x?(f>0?0:he)+(d>90?he:0):-he/2+.5*wt(d,4,l),v.weight=.5+.5*wt(d,1,c)},!1,es);h.tint=[16734842,16760900][l%2]}for(let c=0;c<14;c++){let f=c%2?1:-1,l=f*(5+Wt(c/2)*5.4),p=o(l,Pt+3,-he/2,Ve,m=>{m.y=ln,m.heading=-he/2+.4*no(t.elapsed*.4+c)},!1,ko);p.tint=15258175}for(let c=0;c<4;c++){let f=c%2?1:-1;o(f*3,-30+Wt(c/2)*12,f>0?0:he,Ve,null,!1,ko).y=ln}for(let c of[-3.6,0,3.6,5])o(c,24.6,he/2,ke).y=1.05;for(let c of[-4,-1.5,1.5,4])o(c,51.6,he/2,pe).y=2.75;for(let c=0;c<2;c++){let f=o(0,0,0,ke,l=>{let p=Nc(t.elapsed/64+c*.5,1),m=p<.5,h=m?p*2:2-2*p;l.x=-42+34*h,l.z=Pt+1.9+c*.5,l.y=ln,l.heading=m?0:he,l.distance=.01+68*p},!1,ko);f.tint=16053492}for(let c=0;c<24;c++){let f=c%8,l=1+f*4.6+.5*(z(c,41)-.5),p=Wt(c/8)*14+6*z(c,42),m=.62+.06*(f%3),h=o(0,l,he,c%5===0?bt:c%4===0?ze:0,v=>{let d=Nc(p+t.elapsed*m,42);v.x=182-d,v.z=l,v.distance=d+.01,v.size=Xn(Lc(d,42-d)/1.2,.001,1)},!1,J0);c%3===0&&(h.tint=[2369068,12071498,2854808][c%9/3|0])}for(let c=0;c<8;c++)o(153.2,-1.4+c*4.6+.9,0,c%2?Ve:ke,null,!1,ko).tint=15764012;for(let[c,[f,l]]of[[147,-14],[146,-25],[144.5,-36],[146,54],[144,65],[141,76]].entries()){o(f+.2,l+1,0,ke,null,!1,B0);for(let p=0;p<3;p++)o(f+3.5+z(c,p)*.8,l-2+p*2,he+.5*(z(c,p+5)-.5),p%2?ze:bt,null,!1,J0)}for(let c=0;c<5;c++)o(166.5+.7*(c%2),-17+c*1.8,he*(c%2?.9:1.1),c%2?pe:bt,null,!1,J0);for(let c=0;c<16;c++){let f=c%2?1:-1,l=[171,174,185,187][c%4],p=1+.4*z(c,51),m=c%4<2?56:70,h=c%4<2?47:-8;o(l,0,0,c%3?0:ze,v=>{let d=Nc(z(c,52)*m+t.elapsed*p,m);v.x=l+.5*no(c),v.z=f>0?h+d:h+m-d,v.heading=f>0?-he/2:he/2,v.distance=d+.01,v.size=Xn(Lc(d,m-d),.001,1)},!1,J0)}}var Ia=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,Qc=`
uniform float uT,uBeat,uNight,uFill,uScale,uJump,uSway,uPhone,uStick,uLevel,uKick,uPixels,uGain;
uniform vec3 uMain,uAccent;
float lift(float h){return (h-${Xc.toFixed(2)})*uScale-.025;}
// Height of the jump and the sideways swing. Sound takes time to reach the back.
vec2 dance(vec3 p,vec2 r){
  float b=uBeat-length(p.xz-vec2(0.,-44.))*.0045-.12*r.x,f=fract(b);
  float keen=smoothstep(.0,.35,uJump-r.y*.75);
  return vec2(keen*(.24+.4*r.x)*4.*f*(1.-f),uSway*.34*sin(.7854*b+p.x*.03));
}`;function $f(e,o){let t=[],n=[],s=[],a=(m,h,v,d)=>(t.push(m,h,v),n.push(d),n.length-1),r=(m,h,v,d)=>Array.from({length:e},(g,x)=>{let b=(x+.5)*Zn/e;return a(R0(b)*h,m,no(b)*v,d)}),i=r(0,.2,.26,0),u=r(1.42,.2,.36,0),c=r(1.62,.2,.2,1),f=a(0,1.38,0,1),l=a(0,1.86,0,1);for(let m=0;m<e;m++){let h=(m+1)%e;s.push(i[m],u[m],i[h],i[h],u[m],u[h],f,c[m],c[h],c[m],l,c[h])}if(o)for(let m of[-1,1]){let h=a(0,1.34,m*.2,2),v=a(.03,1.3,m*.34,2),d=a(.1,2,m*.36,3);s.push(h,v,d)}let p=new q0;return p.setAttribute("position",new oe(t,3)),p.setAttribute("aPart",new oe(n,1)),p.setIndex(s),p}var xp=Qc+`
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
  vec3 at=vec3(aSpot.x,aSpot.y>.5?lift(aSpot.y):${ln},aSpot.z);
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
}`,vp="varying vec3 vColor;void main(){gl_FragColor=vec4(vColor,1.);"+Ia+"}",gp=Qc+`
attribute vec3 aSpot;attribute vec4 aLook;
varying vec3 vColor;varying float vPhone;
void main(){
  gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vColor=vec3(0.);vPhone=0.;
  if(aLook.x>uFill||uNight<.05)return;
  vec2 r=aLook.yz;vec2 d=dance(aSpot,r);
  float a=aLook.w,far=length(aSpot.xz-vec2(0.,-44.)),around=atan(aSpot.x,aSpot.z);
  vec3 at=vec3(aSpot.x,(aSpot.y>.5?lift(aSpot.y):${ln})+2.05+d.x+.12*sin(uBeat*3.14159+r.x*2.)*uJump,aSpot.z);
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
}`,bp=`varying vec3 vColor;varying float vPhone;
void main(){float d=length(gl_PointCoord-.5)*2.,a=1.-smoothstep(.1,1.,d);if(a<.08)discard;gl_FragColor=vec4(vColor*(a+a*a),1.);${Ia}}`,yp=`
attribute vec3 aColor;varying vec3 vColor;varying float vAlong,vEdge;
void main(){
  vec4 w=modelViewMatrix*instanceMatrix*vec4(position,1.);
  vec3 axis=normalize((modelViewMatrix*instanceMatrix*vec4(0.,1.,0.,0.)).xyz);
  vec3 n=normalize((modelViewMatrix*instanceMatrix*vec4(normal.x,0.,normal.z,0.)).xyz),eye=normalize(-w.xyz);
  // Look across the axis, so the cone is brightest in its middle.
  vec3 side=normalize(eye-axis*dot(eye,axis));
  vEdge=max(0.,dot(n,side));vAlong=position.y;vColor=aColor;
  gl_Position=projectionMatrix*w;
}`,wp=`uniform float uGain;varying vec3 vColor;varying float vAlong,vEdge;
void main(){float f=pow(vEdge,1.7)*pow(1.-vAlong,1.35)*(1.+2.2*exp(-vAlong*22.));gl_FragColor=vec4(vColor*f*uGain,1.);${Ia}}`,Ep="attribute vec3 aWall;varying vec3 vWall;varying vec2 vUv;void main(){vWall=aWall;vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Ap=`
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
  gl_FragColor=vec4(col*uLed*mix(1.15,1.2*uGain,uNight),1.);${Ia}
}`,Mp=`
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
}`,Tp=`varying vec3 vColor;void main(){float a=1.-smoothstep(0.,1.,length(gl_PointCoord-.5)*2.);if(a<.03)discard;gl_FragColor=vec4(vColor*a,1.);${Ia}}`,Rp=`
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
}`,Pp=`varying vec4 vColor;varying float vPaper;
void main(){vec2 q=gl_PointCoord-.5;float a=vPaper>.5?1.:1.-smoothstep(0.,1.,length(q)*2.);if(a<.02||(vPaper>.5&&abs(q.x)>.32))discard;gl_FragColor=vec4(vColor.rgb,vColor.a*a);${Ia}}`,Sp=Qc+`
attribute vec4 aGlow; // strength, tone, kind, place along the ring
varying vec4 vGlow;varying float vHigh;
void main(){vGlow=aGlow;vec3 p=position;vHigh=p.y;if(aGlow.z>.5&&aGlow.z<3.5)p.y=lift(p.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,Hp=`uniform float uFar,uBeat,uLevel,uNight,uGain,uKick,uSway,uPhone;uniform vec3 uMain,uAccent;varying vec4 vGlow;varying float vHigh;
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
  gl_FragColor=vec4(col*k*uGain*uNight,1.);${Ia}
}`;function Cp(){if(typeof window>"u")return new so(new Uint8Array(4),1,1);let e=document.createElement("canvas");e.width=e.height=512;let o=e.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,512,512),o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle";let t='"Segoe UI",system-ui,sans-serif';for(let a=0;a<10;a++)o.font="800 "+(a===9?84:122)+"px "+t,o.fillText(String(a+1),51.2+a%5*102.4,68+Wt(a/5)*128,100);let n=(a,r,i,u,c)=>{o.font="800 "+c+"px "+t,o.fillText(a,r,i+34,u)};n("GEMA",128,256,236,66),n("NUSANTARA",384,256,248,62),n("GEMA NUSANTARA",256,320,500,62),n("TERIMA KASIH",256,384,500,62),n("CEK SUARA",256,448,500,62);let s=new l0(e);return s.generateMipmaps=!0,s}function f3(e,o){let t=new Me,n=[],s=Object.fromEntries(o.map(([r])=>[r,[]])),a=0;for(let r of e){for(let[i]of o)for(let u of r.getAttribute(i).array)s[i].push(u);for(let i of r.index.array)n.push(i+a);a+=r.getAttribute("position").count}for(let[r,i]of o)t.setAttribute(r,new oe(s[r],i));return t.setIndex(n)}function zp(){let e=[],o=(t,n,s)=>{let a=t.getAttribute("position"),r=[];for(let i=0;i<a.count;i++){let[u,c]=s(a.getX(i),a.getY(i),a.getZ(i),i);r.push(u,c,n)}t.setAttribute("aWall",new oe(r,3)),t.index||t.setIndex([...Array(a.count).keys()]),e.push(t)};o(new d2(c3(),1).translate(0,ve+1.4,-62.62),0,(t,n)=>[t,n-ve-1.4]);for(let[t,n,s,a]of Jc)o(new je(s,a).translate(t,n+a/2,-62.24),1,(r,i)=>[r,i-4.2]);for(let t of[-1,1])o(new je(i0[3],i0[4]).translate(t*i0[0],i0[1]+i0[4]/2,i0[2]),2,(n,s)=>[n,s]);for(let t of[-1,1])o(new je(26-$n,.7).translate(t*(26+$n)/2,ve-.5,Pt+.06),3,n=>[Et(n),0]),o(new je(Ne[1]-Ne[2]-Pt,.7).rotateY(t*he/2).translate(t*($n+.06),ve-.5,(Ne[1]-Ne[2]+Pt)/2),3,(n,s,a)=>[a-Pt,0]);return o(new He(Ne[2]+.06,Ne[2]+.06,.7,36,1,!0).translate(Ne[0],ve-.5,Ne[1]),3,(t,n,s)=>[30+s-Ne[1],0]),f3(e,[["position",3],["uv",2],["aWall",3]])}function kp(){let e=[],o=(s,a,r,i)=>{let u=s.getAttribute("position"),c=[];for(let f=0;f<u.count;f++){let[l,p=0]=i(u.getX(f),u.getY(f),u.getZ(f),f);c.push(l,r,a,p)}s.setAttribute("aGlow",new oe(c,4)),e.push(s)},t=(s,a,r,i,u,c,f)=>o(new je(i,u,12,12).rotateX(-he/2).translate(s,a,r),0,c,(l,p,m)=>[f*po(0,1-K0((l-s)/i*2,(m-r)/u*2))**1.4]);t(-13,ve+.12,-50,30,18,0,.6),t(13,ve+.12,-50,30,18,1,.6),t(0,ve+.14,-48,20,12,0,.5),t(Ne[0],ve+.16,Ne[1],13,13,1,.7),t(0,ln+.06,-34,92,26,0,.25);let n=(s,a,r,i,u)=>{let c=[],f=[],l=[];for(let m=0;m<a.length;m++)for(let h=0;h<=s;h++){let[v,d]=r(h/s*Zn,a[m][0]);c.push(v,a[m][1],d),l.push([a[m][2],h/s])}for(let m=0;m<a.length-1;m++)for(let h=0;h<s;h++){let v=m*(s+1)+h,d=v+s+1;f.push(v,v+1,d,d,v+1,d+1)}let p=new Me().setAttribute("position",new oe(c,3)).setIndex(f);o(p,i,u,(m,h,v,d)=>l[d])};for(let[s,a,r,i,u]of[[166,18,46,64,.34],[152,-26,30,44,.26],[151,66,30,46,.26],[186,20,24,70,.14],[166,-13,16,20,.2]])o(new je(r,i,10,10).rotateX(-he/2).translate(s,.06+u*.1,a),4,0,(c,f,l)=>[u*po(0,1-K0((c-s)/r*2,(l-a)/i*2))**1.2]);return n(384,[[137.5,5,.15],[137.5,22,.5],[137.5,46,.42],[137.5,63,.1]],Z1,1,0),n(96,[[67,68.9,.4],[69.5,69.3,.12],[78,69.5,0]],Z1,2,0),n(96,[[0,4.4,.08],[.3,22,.06],[.7,45,.02],[.95,60,0]],Yc,2,1),n(96,[[66,69,.13],[58,82,.06],[46,104,0]],Z1,3,1),f3(e,[["position",3],["aGlow",4]])}function Bp(){let e=[],o=[],t=[];l3.forEach((a,r)=>{for(let i=0;i<54;i++)e.push(a,ve+.5,Pt-.4,0),o.push(z(i,r+60),z(i,r+61.5),z(i,r+80),z(i,r+90)),t.push(1,1,1,1+r%2)});for(let[a,[r,i]]of[[-25,-44],[25,-44],[-25,-58],[25,-58],[-4.4,-4],[4.4,-4]].entries())for(let u=0;u<46;u++)e.push(r,ve+.3,i,1),o.push(z(u,a+100),z(u,a+110),z(u,a+120),z(u,a+130)),t.push(1,1,1,0);for(let[a,[r,i,u,c,f,l]]of Zc.entries())for(let p=0;p<46;p++){let m=1-2*(p+.5)/46,h=Math.sqrt(1-m*m),v=p*2.39996+a,d=t3[[0,1,3,8,9,4,2][l%7]][p%5?0:1];for(let g=0;g<3;g++)e.push(i,u,c,2),o.push(R0(v)*h*f,m*f,no(v)*h*f,g/3),t.push(d.r,d.g,d.b,r)}let n=e.length/4,s=new Me;s.setAttribute("position",new ht(new Float32Array(n*3),3));for(let[a,r]of[["aHome",e],["aSeed",o],["aTint",t]])s.setAttribute(a,new oe(r,4));return s}function _p(){let e=[],o=[];[-20.4,-15.2,-10,10,15.2,20.4].forEach((s,a)=>{for(let r=0;r<34;r++)e.push(s,ve+.4,Pt-.5,0),o.push(z(r,a+140),z(r,a+150),z(r,a+160),z(r,a+170))});for(let s=0;s<2100;s++)e.push([-25,0,25][s%3],ve+.6,s%3===1?Ne[1]:-46,1),o.push(z(s,181),z(s,182),z(s,183),z(s,184));let t=e.length/4,n=new Me;return n.setAttribute("position",new ht(new Float32Array(t*3),3)),n.setAttribute("aHome",new oe(e,4)),n.setAttribute("aSeed",new oe(o,4)),n}function Fp(){let e=m0(0,0),o=e.frame(0,0,0,8);return e.shape(ei,11680303,-.18,0,0,.52,.44,.14,0,!1,8),e.shape(ei,11680303,.1,.02,0,.4,.34,.14,0,!1,8),o(3810327,.55,.03,.03,.9,.07,.06),o(Xt,1.05,.03,.03,.2,.13,.05),o(P0,-.02,0,.075,.5,.05,.02),e.finish().children[0]}var u3=(e,o)=>Xn(po(xt(o,.1,.5),.12+.3*xt(e,840,1020)*(1-xt(e,1380,1439))+.6*xt(e,1e3,1090)),0,1);function Ip(e,o,t){let n=new ao;n.name="Konser";let s=Q1(0),a=()=>({value:new Ie}),r=(V=0)=>({value:V}),i={uT:r(),uWalk:r(),uBeat:r(),uNight:r(1),uFill:r(1),uScale:r(1),uJump:r(),uSway:r(),uPhone:r(),uStick:r(),uLevel:r(),uKick:r(),uPixels:r(400),uGain:r(1),uMain:a(),uAccent:a(),uAct:r(),uIn:r(),uLed:r(1),uText:{value:Cp()},uFlame:r(99),uPick:r(),uFar:r(),uSpark:r(),uPuff:r(99),uConfetti:r(99),uSpot:{value:Array.from({length:10},()=>new Zt(0,0,6,0))},uSpotColor:{value:Array.from({length:10},()=>new Ie)}},u=(V,N,O=0)=>(V.name=N,V.frustumCulled=!1,V.renderOrder=O,n.add(V),V),c=(V,N,O={})=>Ko({vertexShader:V,fragmentShader:N,uniforms:i,...O}),f={transparent:!0,depthWrite:!1,blending:ho},{floor:l,stands:p}=a3(),m=[...l,...p],h=m.map((V,N)=>{let O=[z(N,13),z(N,11),z(N,12),Math.atan2(V[2]+45,-V[0])+.3*(z(N,14)-.5)];return N<l.length&&(O[0]=Xn(.55*O[0]+.5*xt(V[2],-38,30),.001,.999)),O}),v=[],d=[];for(let V=0;V<400;V++){let N=V%8,O=Wt(V/8);v.push([O*.6+.35*z(V,43),-1,1.9+N*4.6+(O%2?.62:-.62)-.9+.4*z(V,44)]),d.push([0,z(V,45),z(V,46),he+.4*(z(V,47)-.5)])}let g=c(xp,vp,{side:it}),x=[[$f(4,!0),[...v,...l],[...d,...h.slice(0,l.length)],"Penonton lapangan"],[$f(3,!1),p,h.slice(l.length),"Penonton tribun"]].map(([V,N,O,$])=>(V.setAttribute("aSpot",new ro(new Float32Array(N.flat()),3)),V.setAttribute("aLook",new ro(new Float32Array(O.flat()),4)),[u(new Se(V,g),$),V.instanceCount=N.length])),b=new Me;b.setAttribute("position",new ht(new Float32Array(m.flat()),3)),b.setAttribute("aSpot",b.getAttribute("position")),b.setAttribute("aLook",new ht(new Float32Array(h.flat()),4));let w=u(new mn(b,c(gp,bp,{transparent:!0,blending:ho})),"Lautan lampu",2),y=u(new Se(zp(),c(Ep,Ap,{side:it})),"Layar LED"),A=u(new Se(kp(),c(Sp,Hp,{...f,side:it})),"Cahaya stadion",3),T=new He(1,.02,1,14,1,!0).translate(0,.5,0),P=u(new Mt(T,c(yp,wp,f),_a+Tr),"Lampu sorot",4),S=new ro(new Float32Array((_a+Tr)*3),3).setUsage(Po);T.setAttribute("aColor",S),P.instanceMatrix.setUsage(Po);let E=u(new mn(_p(),c(Rp,Pp,{transparent:!0,depthWrite:!1})),"Kabut dan konfeti",5),M=u(new mn(Bp(),c(Mp,Tp,f)),"Api dan kembang api",6),R=Fp(),H=u(new Mt(R.geometry,R.material,2),"Gitar"),C=new So;x[0][0].onBeforeRender=V=>{let N=V.getRenderTarget();i.uPixels.value=(N?N.height:V.getDrawingBufferSize(C).y)/2,i.uGain.value=Math.pow(1.26/po(1,V.toneMappingExposure),.85)};let _={},k=new Ct,B=new Ho,F=new te(0,1,0),U=new te,ee=new te,q=new te,G=new Ho,me=new te(0,0,1);function W(V,{minutes:N,night:O,height:$,scale:J,eco:Ke}){let Y=e.elapsed%Sr,we=xt(O,.2,.55),ie=we>.5;e.show=we,Q1(Y,s),i.uT.value=Y,i.uWalk.value=e.elapsed,i.uBeat.value=s.beat,i.uNight.value=O,i.uScale.value=J,i.uFill.value=u3(N,O),i.uJump.value=s.jump*we,i.uSway.value=s.sway*we,i.uPhone.value=s.phone*we,i.uStick.value=s.stick*we,i.uLevel.value=s.level*we,i.uKick.value=s.kick;let Ce=t3[ap(Y)];i.uMain.value.copy(Ce[0]),i.uAccent.value.copy(Ce[1]),i.uAct.value=ie?s.act:7,i.uIn.value=Y-Ts[s.act][1],i.uLed.value=ie?1:.75,i.uFlame.value=ie?Oc(Jf,Y):99,i.uPick.value=Y<26||Y>=134||Y<106.5&&Y>=106?0:1+Wt(Y/2)%2,i.uSpark.value=ie?s.spark:0,i.uPuff.value=ie?Oc(Qf,Y):99,i.uConfetti.value=ie?Oc(e3,Y):99,i.uFar.value=xt($,170,420);let Fe=$<950,vt=$>420?Ke?.3:.55:Ke?.5:1;for(let[ge,De]of x)ge.visible=$<1700,ge.geometry.instanceCount=Wt(De*vt);y.visible=H.visible=$<1700,H.visible=Fe;let gt=we>.01;if(w.visible=A.visible=P.visible=gt,w.geometry.setDrawRange(0,$>1500?l.length:1/0),E.visible=ie&&Fe&&(i.uPuff.value<3||i.uConfetti.value<15.6),M.visible=ie&&(i.uFlame.value<1.7||s.spark>.02||Y<16),gt){for(let ge=0;ge<_a+Tr;ge++){s3(ge,Y,J,s,_);let De=ge>=_a,c0=De?.09:_.width*_.length,$t=_.level*we*(De?1.1:ge>=26&&ge<34?.42:.5),St=_.tone===2?null:Ce[_.tone];B.setFromUnitVectors(F,U.set(_.dx,_.dy,_.dz)),P.setMatrixAt(ge,k.compose(ee.set(_.x,_.y,_.z),B,q.set(c0,_.length,c0))),S.setXYZ(ge,(St?St.r:1)*$t,(St?St.g:.94)*$t,(St?St.b:.82)*$t),ge>=16&&ge<26&&(i.uSpot.value[ge-16].set(_.x+_.dx*_.length,_.z+_.dz*_.length,6.5,1.7*_.level*we),i.uSpotColor.value[ge-16].copy(St))}P.instanceMatrix.needsUpdate=S.needsUpdate=!0,P.count=Ke?_a:_a+Tr}if(Fe){for(let[ge,De]of e.players.entries())B.setFromAxisAngle(me,.42+.5*De.lean),H.setMatrixAt(ge,k.compose(ee.set(De.x+.05,De.y+1.5,De.z+.38),B,q.setScalar(1.6)));H.instanceMatrix.needsUpdate=!0}}W(0,{minutes:1200,night:1,height:200,scale:1,eco:!1}),e.show=1;let K=-1;function re(){let V=e.elapsed%Sr,N=Wt(V/Fa);if(N!==K&&(K=N,!(V-N*Fa>.35))){if((e.show??1)>.5)return"bar"+N;if(N%9===2)return"cek"}}return{group:n,stage:W,cue:re,hear:1900,glow:V=>1+3.4*V}}var Lp=146.832,Vn=e=>Lp*Math.pow(2,e/12),$1={cepat:[[0,3,7,10],[-4,0,3,7],[5,8,12,15],[7,10,14,17]],pelan:[[-4,0,3,7],[3,7,10,14],[0,3,7,10],[-2,2,5,9]],klimaks:[[-4,0,3,8],[-2,2,5,10],[0,3,7,12],[3,7,10,15]]},Kc=[0,1,5,7,8,12,13,17,19,20],jc=[[0,3,2,4,3,5,4,2],[5,4,2,3,1,2,0,1],[0,2,4,7,5,4,3,2],[4,5,7,5,4,2,1,0]],Vc=[[0,1,12],[1,2,15],[3,1,14],[4,3,10],[8,1,10],[9,1,12],[10,2,7],[12,1,8],[13,3,5]],Zf=[[0,2,15],[2,1,17],[3,2,19],[5,3,15],[8,2,14],[10,1,17],[11,2,22],[13,3,19]],Np=[[0,3,12],[3,1,10],[4,4,7],[8,2,8],[10,2,10],[12,4,15],[16,3,14],[19,1,12],[20,4,10],[24,2,5],[26,6,7]],qc=new WeakMap;function p3(e,o){let{ctx:t,bus:n,noise:s,note:a}=e;if(!qc.has(t)){let l=p=>t.createPeriodicWave(new Float32Array(p.length),Float32Array.from(p));qc.set(t,{saw:l([0,1,.5,.33,.25,.2,.16,.14,.12,.1,.09,.08]),soft:l([0,1,.28,.12,.05]),hollow:l([0,1,0,.33,0,.2,0,.1])})}let r=qc.get(t),i=o*.62,u=(l,p,m=.7,h=n)=>{let v=t.createBiquadFilter();return v.type=l,v.frequency.value=p,v.Q.value=m,v.connect(h),v},c=(l,p,m,h,v,d=v,g=.002)=>{let x=t.createBufferSource(),b=u(h,v,h==="bandpass"?.8:.7),w=t.createGain();x.buffer=s,x.loop=!0,b.frequency.setValueAtTime(v,l),d!==v&&b.frequency.exponentialRampToValueAtTime(d,l+p),w.gain.setValueAtTime(1e-4,l),w.gain.linearRampToValueAtTime(m*i,l+g),w.gain.exponentialRampToValueAtTime(4e-4,l+p),x.connect(w).connect(b),x.start(l,e.random(0,3)),x.stop(l+p+.02)},f=(l,p,m,h,v,d=0,g=.02,x=n)=>a(x,l,p,m,Array.isArray(h)?h:[h,h],v*i,d,d,g);return{kick:(l,p=1)=>{f("sine",l,.26,[165,62,47,42],.42*p,0,.01),c(l,.02,.09*p,"highpass",3e3)},snare:(l,p=1)=>{c(l,.19,.17*p,"bandpass",1900),f("sine",l,.1,[230,160],.12*p,0,.02)},clap:(l,p=1)=>{for(let m of[0,.013,.027])c(l+m,.11,.09*p,"bandpass",1300)},hat:(l,p=1)=>c(l,.045,.06*p,"highpass",8200),crash:(l,p=1)=>c(l,1.7,.13*p,"highpass",5200),rise:(l,p,m=1)=>c(l,p,.1*m,"bandpass",500,5200,p*.95),boom:(l,p=1)=>{c(l,1.3,.4*p,"lowpass",240,70),f("sine",l,.9,[80,38],.32*p,0,.01)},bass:(l,p,m,h=1)=>{f(r.hollow,l,p,Vn(m-24),.15*h,0,.04),f("sine",l,p,Vn(m-24),.13*h,0,.04)},pad:(l,p,m,h=1,v=1500,d=!0)=>{let g=t.createGain(),x=u("lowpass",v,.8,g);if(g.connect(n),g.gain.setValueAtTime(1,l),d)for(let b=0;b<p/S0;b++)g.gain.setValueAtTime(.25,l+b*S0),g.gain.linearRampToValueAtTime(1,l+b*S0+.32);for(let[b,w]of m.entries())for(let y of[-.0035,.0035])f(r.saw,l,p,Vn(w)*(1+y),.019*h,(b%2?.5:-.5)+y*40,.06,x)},stab:(l,p,m=1)=>{let h=u("lowpass",3200);for(let v of p)f(r.saw,l,.17,Vn(v+12),.024*m,0,.04,h)},lead:(l,p,m,h=1)=>{let v=u("lowpass",2900,1.2);for(let d of[-.004,.004])f(r.saw,l,p*.96,Vn(m+12)*(1+d),.034*h,d*30,.05,v);f(r.hollow,l,p*.96,Vn(m),.03*h,0,.05,v)},voice:(l,p,m,h=1,v=0)=>{let d=u("bandpass",760,.7),g=Vn(m+12),x=[g*.97,g];for(let b=1;b<p*5;b++)x.push(g*(1+(b%2?.007:-.007)));f(r.saw,l,p,x,.075*h,v,.12,d),f(r.soft,l,p,x,.03*h,v,.12)},bronze:(l,p,m=1,h=0)=>{for(let[v,d,g]of[[1,.055,.9],[2.76,.018,.4],[5.4,.007,.16]]){let x=t.createOscillator(),b=t.createGain(),w=t.createStereoPanner();x.frequency.value=Vn(p+12)*v,b.gain.setValueAtTime(d*m*i,l),b.gain.exponentialRampToValueAtTime(2e-4,l+g),w.pan.value=h,x.connect(b).connect(w).connect(n),x.start(l),x.stop(l+g)}},crowd:(l,p,m=1,h=.3)=>{c(l,p,.15*m,"bandpass",900,1150,p*h),c(l,p,.06*m,"bandpass",2300,2700,p*h);for(let v=0;v<5*m;v++){let d=e.random(260,520),g=l+e.random(0,p*.6);f(r.soft,g,e.random(.4,.9),[d,d*1.35,d*1.25,d*.9],.012*m,e.random(-.9,.9),.2)}}}}function d3(e,o,t){let n=p3(e,o),s=e.ctx.currentTime+.03,a=t*Fa,r=Ts[J1(a)][0],i=t-Ts[J1(a)][1]/Fa,u=p=>s+p*S0/2,c=(p,m,h)=>{let v=i%m*8;for(let[d,g,x]of p)d>=v&&d<v+8&&h(u(d-v),g*S0/2,x)},f=(p=!0)=>{for(let m=0;m<4;m++)n.kick(u(m*2)),m%2&&(n.snare(u(m*2)),p&&n.clap(u(m*2),.7)),n.hat(u(m*2+1)),n.hat(u(m*2+.5),.4),n.hat(u(m*2+1.5),.4)},l=(p,m=1)=>{for(let[h,v,d]of[[0,1.4,0],[2,.9,0],[3,.9,12],[5,.9,0],[6,.9,7],[7,.9,12]])n.bass(u(h),v*S0/2,p+d,m)};if(r==="hitungan"){for(let p of[0,4])n.kick(u(p),.8),n.kick(u(p+.8),.4),n.bronze(u(p),i>3?12:7,1.2),i>2&&n.snare(u(p+2),.35);n.crowd(s,2.2,.5+.16*i),n.pad(s,2,[-12,-5],.8+.2*i,420+160*i,!1),i===3&&n.rise(s,4,1.2)}else if(r==="pembukaan"){let p=$1.klimaks[i%4];i===0&&(n.boom(s,1.2),n.crash(s,1.2),n.crowd(s,4,1.6,.05)),(i===1||i===2||i===4||i===6)&&n.boom(s,.35),f(!1),l(p[0]),n.pad(s,2,p,1.1,1900),jc[i%4].forEach((m,h)=>n.bronze(u(h),Kc[m],1.1,h%2?.4:-.4)),i>3&&c(Vc,2,(m,h,v)=>n.lead(m,h,v,.8)),i===7&&(n.rise(s,2),n.crowd(s,2,.8))}else if(r==="cepat"){let p=$1.cepat[i%4],m=i>=8&&i<12;if(i%8===0&&(n.crash(s),n.crowd(s,3,.9,.1)),m)for(let h=0;h<4;h++)n.kick(u(h*2),.8),n.clap(u(h*2+(h%2,0)),h%2?1:.001);else f();l(p[0]),n.pad(s,2,p,.8,m?900:1500);for(let h of[1,3,4.5,6])n.stab(u(h),p,m?.5:1);if(i>=4&&c(m?Zf:Vc,2,(h,v,d)=>m?n.voice(h,v,d-12,1):n.lead(h,v,d,.9)),i%4>1&&jc[(i>>2)%4].forEach((h,v)=>{v%2&&n.bronze(u(v),Kc[h]+12,.7,.5)}),i===15)for(let h=0;h<8;h++)n.snare(u(4+h/2),.3+h*.07)}else if(r==="pelan"){let p=$1.pelan[i%4],m=i>=8;if(i===0&&(n.crash(s,.6),n.crowd(s,4,.8,.2)),n.pad(s,2.1,p,m?1:.7,m?1100:700,!1),n.bass(s,1.9,p[0],m?.8:.5),[0,2,1,3,2,3,1,2].forEach((h,v)=>n.bronze(u(v),p[h],.6+.2*(v===0),v%2?.35:-.35)),m){n.kick(s,.6),n.kick(u(5),.35),n.snare(u(4),.45);for(let h of[2,6])n.hat(u(h),.7)}i>=2&&c(Np,4,(h,v,d)=>{if(n.voice(h,v,d-12,1.1),i>=12)for(let[g,x]of[[.02,-.7],[.05,.7],[.035,0]])n.voice(h+g,v,d-12,.45,x)}),i%4===3&&n.crowd(s,2.4,.45,.5)}else if(r==="menanjak"){let p=[4,8,16,16][i];for(let m=0;m<p;m++)(i<3||m<12)&&n.snare(s+m*Fa/p,.25+.5*(i*2+2*m/p)/8);if(i<3)for(let m=0;m<4;m++)n.kick(u(m*2),.8);i===0&&(n.rise(s,7.4,1.5),n.crowd(s,7.4,1.1,.9)),n.pad(s,i===3?1.5:2,[-4,0,3,7].map(m=>m+i*2),1,900+700*i)}else if(r==="klimaks"){let p=$1.klimaks[i%4];(i===0||i===8)&&(n.boom(s,i?.8:1.2),n.crowd(s,4,1.5,.05)),i%4===0&&n.crash(s),i%3===1&&n.boom(u(3),.3),f(),l(p[0]),n.pad(s,2,[...p,p[1]+12],1.15,2300);for(let m of[1,3,5,7])n.stab(u(m),p,.8);if(c(i%8<4?Vc:Zf,2,(m,h,v)=>{n.lead(m,h,v,1.05),i>=8&&n.voice(m,h,v-12,.8,-.4)}),jc[i%4].forEach((m,h)=>n.bronze(u(h),Kc[m]+(i>=8?12:0),.8,h%2?.6:-.6)),i===15)for(let m=0;m<8;m++)n.snare(u(4+m/2),.4+m*.06)}else{i===0?(n.boom(s,1),n.crash(s,1.4),n.pad(s,3.6,[0,3,7,12,15],1.5,1800,!1),n.bass(s,3,0),n.crowd(s,6,1.7,.08)):n.crowd(s,2.4,1-.25*i,.3);for(let p=0;p<14;p++)n.clap(s+e.random(0,2),.2)}}var h3={cek(e,o){let t=p3(e,o*.6),n=e.ctx.currentTime+.03;for(let s=0;s<4;s++)t.kick(n+s*.6,.8);for(let[s,a]of[[3,0],[3.6,7],[4.2,12]])t.lead(n+s,.5,a,.8)}};for(let e=0;e<Sr/Fa;e++)h3["bar"+e]=(o,t)=>d3(o,t,e);export{x3 as a,Up as b,R2 as c,Dp as d,Wr as e,P2 as f,Wp as g,jp as h,_s as i,S2 as j,H2 as k,Zp as l,Jp as m,Qp as n,td as o,ad as p,sd as q,rd as r,O2 as s,cd as t,G2 as u,ld as v,U2 as w,fd as x,ct as y,wd as z,Ed as A,Ad as B,Md as C,Td as D,K2 as E,Rd as F,P3 as G,Pd as H,Sd as I,H3 as J,Hd as K,Cd as L,zd as M,vi as N,gi as O,Y2 as P,B3 as Q,L3 as R,Nd as S,wi as T,bi as U,Od as V,$r as W,j3 as X,Dd as Y,Xd as Z,Ds as _,m0 as $,J3 as aa,$d as ba,al as ca,rl as da,o5 as ea,sh as fa,rh as ga,ih as ha,ch as ia,lh as ja,fh as ka,Zr as la,il as ma,xh as na,s5 as oa,vh as pa,e1 as qa,qo as ra,io as sa,js as ta,Ti as ua,f5 as va,bt as wa,_i as xa,pe as ya,ze as za,u5 as Aa,qs as Ba,ke as Ca,Ve as Da,Rn as Ea,Va as Fa,B0 as Ga,Pn as Ha,Za as Ia,ko as Ja,Si as Ka,yo as La,nt as Ma,Tt as Na,Qa as Oa,es as Pa,Z0 as Qa,z as Ra,Fi as Sa,bl as Ta,Ys as Ua,Rl as Va,k5 as Wa,kh as Xa,w6 as Ya,Nh as Za,Oh as _a,Gh as $a,c1 as ab,Cl as bb,O5 as cb,Yh as db,Xh as eb,$h as fb,Zh as gb,Jh as hb,Qh as ib,e6 as jb,_l as kb,a6 as lb,s6 as mb,r6 as nb,i6 as ob,c6 as pb,f6 as qb,u6 as rb,p6 as sb,d6 as tb,ga as ub,Tu as vb,Su as wb,_u as xb,a4 as yb,s4 as zb,A4 as Ab,M4 as Bb,tp as Cb,op as Db,Op as Eb};
