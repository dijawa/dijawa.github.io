var eu=Object.defineProperty;var Zp=(i,t,e)=>t in i?eu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var $p=(i,t)=>{for(var e in t)eu(i,e,{get:t[e],enumerable:!0})};var ki=(i,t,e)=>Zp(i,typeof t!="symbol"?t+"":t,e);var On={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vu=0,w0=1,Wu=2;var xs=1,qu=2,fr=3,Ki=0,en=1,Pn=2,Ri=0,dr=1,Ji=2,T0=3,E0=4,Xu=5;var _s=100,ju=101,Yu=102,Ku=103,Ju=104,Zu=200,$u=201,Qu=202,tf=203,A0=204,R0=205,ef=206,nf=207,sf=208,rf=209,af=210,of=211,lf=212,cf=213,hf=214,Uo=0,ko=1,Bo=2,js=3,Oo=4,zo=5,Ho=6,Go=7,xl=0,uf=1,ff=2,ci=0,Ma=1,Sa=2,wa=3,Ta=4,Ea=5,vs=6,Aa=7;var C0=300,ys=301,pr=302,_l=303,vl=304,Wi=1e3,ri=1001,Vo=1002,Ye=1003,df=1004;var Ra=1005;var Fe=1006,yl=1007;var bn=1008;var yn=1009,P0=1010,I0=1011,mr=1012,Ml=1013,ti=1014,zn=1015,nn=1016,Sl=1017,wl=1018,Ms=1020,D0=35902,L0=35899,F0=1021,N0=1022,sn=1023,Si=1026,Ci=1027,Ss=1028,Tl=1029,Zi=1030,El=1031;var Al=1033,Ca=33776,Pa=33777,Ia=33778,Da=33779,Rl=35840,Cl=35841,Pl=35842,Il=35843,Dl=36196,Ll=37492,Fl=37496,Nl=37488,Ul=37489,La=37490,kl=37491,Bl=37808,Ol=37809,zl=37810,Hl=37811,Gl=37812,Vl=37813,Wl=37814,ql=37815,Xl=37816,jl=37817,Yl=37818,Kl=37819,Jl=37820,Zl=37821,$l=36492,Ql=36494,tc=36495,ec=36283,nc=36284,Fa=36285,ic=36286;var Wr=2300,Wo=2301,Lo=2302,f0=2303,d0=2400,p0=2401,m0=2402;var pf=3200,U0=3201;var Na=0,mf=1,ei="",Re="srgb",qr="srgb-linear",Xr="linear",pe="srgb";var Fo=7680;var gf=519,bf=512,xf=513,_f=514,k0=515,vf=516,yf=517,B0=518,O0=519,Mf=35044,Ua=35048;var z0="300 es",Nn=2e3,Ys=2001;function Qp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function tm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=Ks("canvas");return i.style.display="block",i}var nu={},Js=null;function H0(...i){let t="THREE."+i.shift();Js?Js("log",t,...i):console.log(t,...i)}function wf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=wf(i);let t="THREE."+i.shift();if(Js)Js("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=wf(i);let t="THREE."+i.shift();if(Js)Js("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Or(...i){let t=i.join(" ");t in nu||(nu[t]=!0,Zt(...i))}function Tf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ef={[Uo]:Uo,[Bo]:Ho,[Oo]:Oo,[js]:zo,[ko]:ko,[Ho]:Bo,[Go]:Go,[zo]:js},Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],iu=1234567,zr=Math.PI/180,Zs=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function G0(i,t){return(i%t+t)%t}function em(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function nm(i,t,e){return i!==t?(e-i)/(t-i):0}function Hr(i,t,e){return(1-e)*i+e*t}function im(i,t,e,n){return Hr(i,t,1-Math.exp(-e*n))}function sm(i,t=1){return t-Math.abs(G0(i,t*2)-t)}function rm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function am(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function om(i,t){return i+Math.floor(Math.random()*(t-i+1))}function lm(i,t){return i+Math.random()*(t-i)}function cm(i){return i*(.5-Math.random())}function hm(i){i!==void 0&&(iu=i);let t=iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function um(i){return i*zr}function fm(i){return i*Zs}function dm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function pm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function V0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mm(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),u=a((t+n)/2),f=r((t-n)/2),d=a((t-n)/2),g=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*u,c*f,c*d,o*l);break;case"YZY":i.set(c*d,o*u,c*f,o*l);break;case"ZXZ":i.set(c*f,c*d,o*u,o*l);break;case"XZX":i.set(o*u,c*m,c*g,o*l);break;case"YXY":i.set(c*g,o*u,c*m,o*l);break;case"ZYZ":i.set(c*m,c*g,o*u,o*l);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function W0(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Af(i,t){if(t.constructor===Float32Array)return i;let e=W0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rf(i,t){if(t.constructor===Float32Array)return i;let e=W0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Se={DEG2RAD:zr,RAD2DEG:Zs,generateUUID:ws,clamp:re,euclideanModulo:G0,mapLinear:em,inverseLerp:nm,lerp:Hr,damp:im,pingpong:sm,smoothstep:rm,smootherstep:am,randInt:om,randFloat:lm,randFloatSpread:cm,seededRandom:hm,degToRad:um,radToDeg:fm,isPowerOfTwo:dm,ceilPowerOfTwo:pm,floorPowerOfTwo:V0,setQuaternionFromProperEuler:mm,normalize:Rf,denormalize:Af},J0=class J0{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};J0.prototype.isVector2=!0;var Pt=J0,Ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],g=r[a+1],m=r[a+2],h=r[a+3];if(f!==h||c!==d||l!==g||u!==m){let b=c*d+l*g+u*m+f*h;b<0&&(d=-d,g=-g,m=-m,h=-h,b=-b);let p=1-o;if(b<.9995){let _=Math.acos(b),v=Math.sin(_);p=Math.sin(p*_)/v,o=Math.sin(o*_)/v,c=c*p+d*o,l=l*p+g*o,u=u*p+m*o,f=f*p+h*o}else{c=c*p+d*o,l=l*p+g*o,u=u*p+m*o,f=f*p+h*o;let _=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=_,l*=_,u*=_,f*=_}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[a],d=r[a+1],g=r[a+2],m=r[a+3];return t[e]=o*m+u*f+c*g-l*d,t[e+1]=c*m+u*d+l*f-o*g,t[e+2]=l*m+u*g+o*d-c*f,t[e+3]=u*m-o*f-c*d-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),f=o(r/2),d=c(n/2),g=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*u*f+l*g*m,this._y=l*g*f-d*u*m,this._z=l*u*m+d*g*f,this._w=l*u*f-d*g*m;break;case"YXZ":this._x=d*u*f+l*g*m,this._y=l*g*f-d*u*m,this._z=l*u*m-d*g*f,this._w=l*u*f+d*g*m;break;case"ZXY":this._x=d*u*f-l*g*m,this._y=l*g*f+d*u*m,this._z=l*u*m+d*g*f,this._w=l*u*f-d*g*m;break;case"ZYX":this._x=d*u*f-l*g*m,this._y=l*g*f+d*u*m,this._z=l*u*m-d*g*f,this._w=l*u*f+d*g*m;break;case"YZX":this._x=d*u*f+l*g*m,this._y=l*g*f+d*u*m,this._z=l*u*m-d*g*f,this._w=l*u*f-d*g*m;break;case"XZY":this._x=d*u*f-l*g*m,this._y=l*g*f-d*u*m,this._z=l*u*m+d*g*f,this._w=l*u*f+d*g*m;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],f=e[10],d=n+o+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(u-c)*g,this._y=(r-l)*g,this._z=(a-s)*g}else if(n>o&&n>f){let g=2*Math.sqrt(1+n-o-f);this._w=(u-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+l)/g}else if(o>f){let g=2*Math.sqrt(1+o-n-f);this._w=(r-l)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+u)/g}else{let g=2*Math.sqrt(1+f-n-o);this._w=(a-s)/g,this._x=(r+l)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z0=class Z0{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*u,this.y=n+c*u+o*l-r*f,this.z=s+c*f+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gc.copy(this).projectOnVector(t),this.sub(Gc)}reflect(t){return this.sub(Gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Z0.prototype.isVector3=!0;var W=Z0,Gc=new W,su=new Ke,$0=class $0{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],g=n[5],m=n[8],h=s[0],b=s[3],p=s[6],_=s[1],v=s[4],x=s[7],S=s[2],R=s[5],y=s[8];return r[0]=a*h+o*_+c*S,r[3]=a*b+o*v+c*R,r[6]=a*p+o*x+c*y,r[1]=l*h+u*_+f*S,r[4]=l*b+u*v+f*R,r[7]=l*p+u*x+f*y,r[2]=d*h+g*_+m*S,r[5]=d*b+g*v+m*R,r[8]=d*p+g*x+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],f=u*a-o*l,d=o*c-u*r,g=l*r-a*c,m=e*f+n*d+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let h=1/m;return t[0]=f*h,t[1]=(s*l-u*n)*h,t[2]=(o*n-s*a)*h,t[3]=d*h,t[4]=(u*e-s*c)*h,t[5]=(s*r-o*e)*h,t[6]=g*h,t[7]=(n*c-l*e)*h,t[8]=(a*e-n*r)*h,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(t,e)),this}rotate(t){return Or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-t)),this}translate(t,e){return Or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};$0.prototype.isMatrix3=!0;var te=$0,Vc=new te,ru=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gm(){let i={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qr]:{primaries:t,whitePoint:n,transfer:Xr,toXYZ:ru,fromXYZ:au,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:ru,fromXYZ:au,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),i}var ce=gm();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Is,qo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Is===void 0&&(Is=Ks("canvas")),Is.width=t.width,Is.height=t.height;let s=Is.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bm=0,$s=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wc(s[a].image)):r.push(Wc(s[a]))}else r=Wc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var xm=0,qc=new W,gn=class i extends Kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ri,s=ri,r=Fe,a=bn,o=sn,c=yn,l=i.DEFAULT_ANISOTROPY,u=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=ws(),this.name="",this.source=new $s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==C0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wi:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case Vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wi:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case Vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=C0;gn.DEFAULT_ANISOTROPY=1;var Q0=class Q0{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],d=c[1],g=c[5],m=c[9],h=c[2],b=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-h)<.01&&Math.abs(m-b)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+h)<.1&&Math.abs(m+b)<.1&&Math.abs(l+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,x=(g+1)/2,S=(p+1)/2,R=(u+d)/4,y=(f+h)/4,M=(m+b)/4;return v>x&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=R/n,r=y/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=R/s,r=M/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=y/r,s=M/r),this.set(n,s,r,e),this}let _=Math.sqrt((b-m)*(b-m)+(f-h)*(f-h)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(b-m)/_,this.y=(f-h)/_,this.z=(d-u)/_,this.w=Math.acos((l+g+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Q0.prototype.isVector4=!0;var Ee=Q0,Xo=class extends Kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $s(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oe=class extends Xo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},hs=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var bl=class bl{constructor(t,e,n,s,r,a,o,c,l,u,f,d,g,m,h,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,f,d,g,m,h,b)}set(t,e,n,s,r,a,o,c,l,u,f,d,g,m,h,b){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=g,p[7]=m,p[11]=h,p[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),r=1/Ds.setFromMatrixColumn(t,1).length(),a=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*u,g=a*f,m=o*u,h=o*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=g+m*l,e[5]=d-h*l,e[9]=-o*c,e[2]=h-d*l,e[6]=m+g*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*u,g=c*f,m=l*u,h=l*f;e[0]=d+h*o,e[4]=m*o-g,e[8]=a*l,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=g*o-m,e[6]=h+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*u,g=c*f,m=l*u,h=l*f;e[0]=d-h*o,e[4]=-a*f,e[8]=m+g*o,e[1]=g+m*o,e[5]=a*u,e[9]=h-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*u,g=a*f,m=o*u,h=o*f;e[0]=c*u,e[4]=m*l-g,e[8]=d*l+h,e[1]=c*f,e[5]=h*l+d,e[9]=g*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,g=a*l,m=o*c,h=o*l;e[0]=c*u,e[4]=h-d*f,e[8]=m*f+g,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=g*f+m,e[10]=d-h*f}else if(t.order==="XZY"){let d=a*c,g=a*l,m=o*c,h=o*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=d*f+h,e[5]=a*u,e[9]=g*f-m,e[2]=m*f-g,e[6]=o*u,e[10]=h*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_m,t,vm)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Bi.crossVectors(n,En),Bi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Bi.crossVectors(n,En)),Bi.normalize(),ro.crossVectors(En,Bi),s[0]=Bi.x,s[4]=ro.x,s[8]=En.x,s[1]=Bi.y,s[5]=ro.y,s[9]=En.y,s[2]=Bi.z,s[6]=ro.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],g=n[13],m=n[2],h=n[6],b=n[10],p=n[14],_=n[3],v=n[7],x=n[11],S=n[15],R=s[0],y=s[4],M=s[8],D=s[12],C=s[1],T=s[5],P=s[9],F=s[13],I=s[2],B=s[6],G=s[10],U=s[14],z=s[3],V=s[7],X=s[11],H=s[15];return r[0]=a*R+o*C+c*I+l*z,r[4]=a*y+o*T+c*B+l*V,r[8]=a*M+o*P+c*G+l*X,r[12]=a*D+o*F+c*U+l*H,r[1]=u*R+f*C+d*I+g*z,r[5]=u*y+f*T+d*B+g*V,r[9]=u*M+f*P+d*G+g*X,r[13]=u*D+f*F+d*U+g*H,r[2]=m*R+h*C+b*I+p*z,r[6]=m*y+h*T+b*B+p*V,r[10]=m*M+h*P+b*G+p*X,r[14]=m*D+h*F+b*U+p*H,r[3]=_*R+v*C+x*I+S*z,r[7]=_*y+v*T+x*B+S*V,r[11]=_*M+v*P+x*G+S*X,r[15]=_*D+v*F+x*U+S*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],f=t[6],d=t[10],g=t[14],m=t[3],h=t[7],b=t[11],p=t[15],_=c*g-l*d,v=o*g-l*f,x=o*d-c*f,S=a*g-l*u,R=a*d-c*u,y=a*f-o*u;return e*(h*_-b*v+p*x)-n*(m*_-b*S+p*R)+s*(m*v-h*S+p*y)-r*(m*x-h*R+b*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return e*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],f=t[9],d=t[10],g=t[11],m=t[12],h=t[13],b=t[14],p=t[15],_=e*o-n*a,v=e*c-s*a,x=e*l-r*a,S=n*c-s*o,R=n*l-r*o,y=s*l-r*c,M=u*h-f*m,D=u*b-d*m,C=u*p-g*m,T=f*b-d*h,P=f*p-g*h,F=d*p-g*b,I=_*F-v*P+x*T+S*C-R*D+y*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/I;return t[0]=(o*F-c*P+l*T)*B,t[1]=(s*P-n*F-r*T)*B,t[2]=(h*y-b*R+p*S)*B,t[3]=(d*R-f*y-g*S)*B,t[4]=(c*C-a*F-l*D)*B,t[5]=(e*F-s*C+r*D)*B,t[6]=(b*x-m*y-p*v)*B,t[7]=(u*y-d*x+g*v)*B,t[8]=(a*P-o*C+l*M)*B,t[9]=(n*C-e*P-r*M)*B,t[10]=(m*R-h*x+p*_)*B,t[11]=(f*x-u*R-g*_)*B,t[12]=(o*D-a*T-c*M)*B,t[13]=(e*T-n*D+s*M)*B,t[14]=(h*v-m*S-b*_)*B,t[15]=(u*S-f*v+d*_)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,f=o+o,d=r*l,g=r*u,m=r*f,h=a*u,b=a*f,p=o*f,_=c*l,v=c*u,x=c*f,S=n.x,R=n.y,y=n.z;return s[0]=(1-(h+p))*S,s[1]=(g+x)*S,s[2]=(m-v)*S,s[3]=0,s[4]=(g-x)*R,s[5]=(1-(d+p))*R,s[6]=(b+_)*R,s[7]=0,s[8]=(m+v)*y,s[9]=(b-_)*y,s[10]=(1-(d+h))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),c=Ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xn.copy(this);let l=1/a,u=1/o,f=1/c;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=f,Xn.elements[9]*=f,Xn.elements[10]*=f,e.setFromRotationMatrix(Xn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Nn,c=!1){let l=this.elements,u=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),g=(n+s)/(n-s),m,h;if(c)m=r/(a-r),h=a*r/(a-r);else if(o===Nn)m=-(a+r)/(a-r),h=-2*a*r/(a-r);else if(o===Ys)m=-a/(a-r),h=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=h,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Nn,c=!1){let l=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),g=-(n+s)/(n-s),m,h;if(c)m=1/(a-r),h=a/(a-r);else if(o===Nn)m=-2/(a-r),h=-(a+r)/(a-r);else if(o===Ys)m=-1/(a-r),h=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=m,l[14]=h,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};bl.prototype.isMatrix4=!0;var ae=bl,Ds=new W,Xn=new ae,_m=new W(0,0,0),vm=new W(1,1,1),Bi=new W,ro=new W,En=new W,ou=new ae,lu=new Ke,ai=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],f=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ym=0,cu=new W,Ls=new Ke,gi=new ae,ao=new W,Ir=new W,Mm=new W,Sm=new Ke,hu=new W(1,0,0),uu=new W(0,1,0),fu=new W(0,0,1),du={type:"added"},wm={type:"removed"},Fs={type:"childadded",child:null},Xc={type:"childremoved",child:null},ke=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new ai,n=new Ke,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new te}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ao.copy(t):ao.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Ir,ao,this.up):gi.lookAt(ao,Ir,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(gi),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wm),Xc.child=t,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,Mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,Sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),g=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ke.DEFAULT_UP=new W(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tm={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let h of t.hand.values()){let b=e.getJointPose(h,n),p=this._getHandJoint(l,h);b!==null&&(p.matrix.fromArray(b.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=b.radius),p.visible=b!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),g=.02,m=.005;l.inputState.pinching&&d>g+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=g-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},oo={h:0,s:0,l:0};function jc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=G0(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jc(a,r,t+1/3),this.g=jc(a,r,t),this.b=jc(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=Cf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return ce.workingToColorSpace(hn.copy(this),t),Math.round(re(hn.r*255,0,255))*65536+Math.round(re(hn.g*255,0,255))*256+Math.round(re(hn.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Re){ce.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(oo);let n=Hr(Oi.h,oo.h,e),s=Hr(Oi.s,oo.s,e),r=Hr(Oi.l,oo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Wt;Wt.NAMES=Cf;var jr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yr=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new W,bi=new W,Yc=new W,xi=new W,Ns=new W,Us=new W,pu=new W,Kc=new W,Jc=new W,Zc=new W,$c=new Ee,Qc=new Ee,t0=new Ee,Vi=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),bi.subVectors(n,e),Yc.subVectors(t,e);let a=jn.dot(jn),o=jn.dot(bi),c=jn.dot(Yc),l=bi.dot(bi),u=bi.dot(Yc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,g=(l*c-o*u)*d,m=(a*u-o*c)*d;return r.set(1-g-m,m,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(a,xi.y),c.addScaledVector(o,xi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return $c.setScalar(0),Qc.setScalar(0),t0.setScalar(0),$c.fromBufferAttribute(t,e),Qc.fromBufferAttribute(t,n),t0.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector($c,r.x),a.addScaledVector(Qc,r.y),a.addScaledVector(t0,r.z),a}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),bi.subVectors(t,e),jn.cross(bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),jn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ns.subVectors(s,n),Us.subVectors(r,n),Kc.subVectors(t,n);let c=Ns.dot(Kc),l=Us.dot(Kc);if(c<=0&&l<=0)return e.copy(n);Jc.subVectors(t,s);let u=Ns.dot(Jc),f=Us.dot(Jc);if(u>=0&&f<=u)return e.copy(s);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(n).addScaledVector(Ns,a);Zc.subVectors(t,r);let g=Ns.dot(Zc),m=Us.dot(Zc);if(m>=0&&g<=m)return e.copy(r);let h=g*l-c*m;if(h<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Us,o);let b=u*m-g*f;if(b<=0&&f-u>=0&&g-m>=0)return pu.subVectors(r,s),o=(f-u)/(f-u+(g-m)),e.copy(s).addScaledVector(pu,o);let p=1/(b+h+d);return a=h*p,o=d*p,e.copy(n).addScaledVector(Ns,a).addScaledVector(Us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Le=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dr),co.subVectors(this.max,Dr),ks.subVectors(t.a,Dr),Bs.subVectors(t.b,Dr),Os.subVectors(t.c,Dr),zi.subVectors(Bs,ks),Hi.subVectors(Os,Bs),as.subVectors(ks,Os);let e=[0,-zi.z,zi.y,0,-Hi.z,Hi.y,0,-as.z,as.y,zi.z,0,-zi.x,Hi.z,0,-Hi.x,as.z,0,-as.x,-zi.y,zi.x,0,-Hi.y,Hi.x,0,-as.y,as.x,0];return!e0(e,ks,Bs,Os,co)||(e=[1,0,0,0,1,0,0,0,1],!e0(e,ks,Bs,Os,co))?!1:(ho.crossVectors(zi,Hi),e=[ho.x,ho.y,ho.z],e0(e,ks,Bs,Os,co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new W,new W,new W,new W,new W,new W,new W,new W],Yn=new W,lo=new Le,ks=new W,Bs=new W,Os=new W,zi=new W,Hi=new W,as=new W,Dr=new W,co=new W,ho=new W,os=new W;function e0(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){os.fromArray(i,r);let o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),c=t.dot(os),l=e.dot(os),u=n.dot(os);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Ue=new W,uo=new Pt,Em=0,ne=class extends Kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mf,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?W0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Af(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rf(t,this.array)}};var Kr=class extends ne{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var Jr=class extends ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zr=class extends ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},Am=new Le,Lr=new W,n0=new W,kn=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Am.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);let e=Lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(n0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(n0)),this.expandByPoint(Lr.copy(t.center).sub(n0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rm=0,Fn=new ae,i0=new ke,zs=new W,An=new Le,Fr=new Le,je=new W,ie=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qp(t)?Zr:Jr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return i0.lookAt(t),i0.updateMatrix(),this.applyMatrix4(i0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Le);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(je.addVectors(An.min,Fr.min),An.expandByPoint(je),je.addVectors(An.max,Fr.max),An.expandByPoint(je)):(An.expandByPoint(Fr.min),An.expandByPoint(Fr.max))}An.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)je.fromBufferAttribute(o,l),c&&(zs.fromBufferAttribute(t,l),je.add(zs)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new W,c[D]=new W;let u=new W,f=new W,d=new W,g=new Pt,m=new Pt,h=new Pt,b=new W,p=new W;function _(D,C,T){l[D]=l[C]=l[T]=1,u.fromBufferAttribute(n,D),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,T),g.fromBufferAttribute(r,D),m.fromBufferAttribute(r,C),h.fromBufferAttribute(r,T),f.sub(u),d.sub(u),m.sub(g),h.sub(g);let P=1/(m.x*h.y-h.x*m.y);isFinite(P)&&(b.copy(f).multiplyScalar(h.y).addScaledVector(d,-m.y).multiplyScalar(P),p.copy(d).multiplyScalar(m.x).addScaledVector(f,-h.x).multiplyScalar(P),o[D].add(b),o[C].add(b),o[T].add(b),c[D].add(p),c[C].add(p),c[T].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let D=0,C=v.length;D<C;++D){let T=v[D],P=T.start,F=T.count;for(let I=P,B=P+F;I<B;I+=3)_(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let x=new W,S=new W,R=new W,y=new W;function M(D){R.fromBufferAttribute(s,D),y.copy(R);let C=o[D];x.copy(C),x.sub(R.multiplyScalar(R.dot(C))).normalize(),S.crossVectors(y,C);let P=S.dot(c[D])<0?-1:1;a.setXYZW(D,x.x,x.y,x.z,P)}for(let D=0,C=n.count;D<C;++D)l[D]&&M(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let s=new W,r=new W,a=new W,o=new W,c=new W,l=new W,u=new W,f=new W;if(t)for(let d=0,g=t.count;d<g;d+=3){let m=t.getX(d+0),h=t.getX(d+1),b=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,h),a.fromBufferAttribute(e,b),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,h),l.fromBufferAttribute(n,b),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(h,c.x,c.y,c.z),n.setXYZ(b,l.x,l.y,l.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,f=o.normalized,d=new l.constructor(c.length*u),g=0,m=0;for(let h=0,b=c.length;h<b;h++){o.isInterleavedBufferAttribute?g=c[h]*o.data.stride+o.offset:g=c[h]*u;for(let p=0;p<u;p++)d[m++]=l[g++]}return new ne(d,u,f)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,f=l.length;u<f;u++){let d=l[u],g=t(d,n);c.push(g)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let g=l[f];u.push(g.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let d=0,g=f.length;d<g;d++)u.push(f[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var s0=new W,Cm=new W,Pm=new te,tn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=s0.subVectors(n,e).cross(Cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(s0),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pm.getNormalMatrix(t),s=this.coplanarPoint(s0).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Im=0,Jn=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=dr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=A0,this.blendDst=R0,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var vi=new W,r0=new W,fo=new W,po=new W,wi=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){r0.copy(t).add(e).multiplyScalar(.5),fo.copy(e).sub(t).normalize(),po.copy(this.origin).sub(r0);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fo),o=po.dot(this.direction),c=-po.dot(fo),l=po.lengthSq(),u=Math.abs(1-a*a),f,d,g,m;if(u>0)if(f=a*c-o,d=a*o-c,m=r*u,f>=0)if(d>=-m)if(d<=m){let h=1/u;f*=h,d*=h,g=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),g=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-r,-c),r),g=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),g=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(r0).addScaledVector(fo,d),g}intersectSphere(t,e){if(t.radius<0)return null;vi.subVectors(t.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,f=t.x-a.x,d=t.y-a.y,g=t.z-a.z,m=e.x-a.x,h=e.y-a.y,b=e.z-a.z,p=n.x-a.x,_=n.y-a.y,v=n.z-a.z,x=Math.abs(c),S=Math.abs(l),R=Math.abs(u),y,M,D,C,T,P,F,I,B,G,U,z;if(x>=S&&x>=R?(D=c,P=f,B=m,z=p,c>=0?(y=l,M=u,C=d,T=g,F=h,I=b,G=_,U=v):(y=u,M=l,C=g,T=d,F=b,I=h,G=v,U=_)):S>=R?(D=l,P=d,B=h,z=_,l>=0?(y=u,M=c,C=g,T=f,F=b,I=m,G=v,U=p):(y=c,M=u,C=f,T=g,F=m,I=b,G=p,U=v)):(D=u,P=g,B=b,z=v,u>=0?(y=c,M=l,C=f,T=d,F=m,I=h,G=p,U=_):(y=l,M=c,C=d,T=f,F=h,I=m,G=_,U=p)),D===0)return null;let V=y/D,X=M/D,H=1/D,Q=C-V*P,it=T-X*P,K=F-V*B,ht=I-X*B,Ct=G-V*z,ct=U-X*z,xt=Ct*ht-ct*K,w=Q*ct-it*Ct,j=K*it-ht*Q;if(s){if(xt<0||w<0||j<0)return null}else if((xt<0||w<0||j<0)&&(xt>0||w>0||j>0))return null;let et=xt+w+j;if(et===0)return null;let mt=H*(xt*P+w*B+j*z);return(et>0?mt<0:mt>0)?null:this.at(mt/et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},mu=new ae,ls=new wi,mo=new kn,gu=new W,go=new W,bo=new W,xo=new W,a0=new W,_o=new W,bu=new W,vo=new W,Ce=class extends ke{constructor(t=new ie,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){_o.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],f=r[c];u!==0&&(a0.fromBufferAttribute(f,t),a?_o.addScaledVector(a0,u):_o.addScaledVector(a0.sub(e),u))}e.add(_o)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(mo.containsPoint(ls.origin)===!1&&(ls.intersectSphere(mo,gu)===null||ls.origin.distanceToSquared(gu)>(t.far-t.near)**2))&&(mu.copy(r).invert(),ls.copy(t.ray).applyMatrix4(mu),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,h=d.length;m<h;m++){let b=d[m],p=a[b.materialIndex],_=Math.max(b.start,g.start),v=Math.min(o.count,Math.min(b.start+b.count,g.start+g.count));for(let x=_,S=v;x<S;x+=3){let R=o.getX(x),y=o.getX(x+1),M=o.getX(x+2);s=yo(this,p,t,n,l,u,f,R,y,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=b.materialIndex,e.push(s))}}else{let m=Math.max(0,g.start),h=Math.min(o.count,g.start+g.count);for(let b=m,p=h;b<p;b+=3){let _=o.getX(b),v=o.getX(b+1),x=o.getX(b+2);s=yo(this,a,t,n,l,u,f,_,v,x),s&&(s.faceIndex=Math.floor(b/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,h=d.length;m<h;m++){let b=d[m],p=a[b.materialIndex],_=Math.max(b.start,g.start),v=Math.min(c.count,Math.min(b.start+b.count,g.start+g.count));for(let x=_,S=v;x<S;x+=3){let R=x,y=x+1,M=x+2;s=yo(this,p,t,n,l,u,f,R,y,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=b.materialIndex,e.push(s))}}else{let m=Math.max(0,g.start),h=Math.min(c.count,g.start+g.count);for(let b=m,p=h;b<p;b+=3){let _=b,v=b+1,x=b+2;s=yo(this,a,t,n,l,u,f,_,v,x),s&&(s.faceIndex=Math.floor(b/3),e.push(s))}}}};function Dm(i,t,e,n,s,r,a,o){let c;if(t.side===en?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ki,o),c===null)return null;vo.copy(o),vo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(vo);return l<e.near||l>e.far?null:{distance:l,point:vo.clone(),object:i}}function yo(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,go),i.getVertexPosition(c,bo),i.getVertexPosition(l,xo);let u=Dm(i,t,e,n,go,bo,xo,bu);if(u){let f=new W;Vi.getBarycoord(bu,go,bo,xo,f),s&&(u.uv=Vi.getInterpolatedAttribute(s,o,c,l,f,new Pt)),r&&(u.uv1=Vi.getInterpolatedAttribute(r,o,c,l,f,new Pt)),a&&(u.normal=Vi.getInterpolatedAttribute(a,o,c,l,f,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new W,materialIndex:0};Vi.getNormal(go,bo,xo,d.normal),u.face=d,u.barycoord=f}return u}var xn=class extends gn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ye,u=Ye,f,d){super(null,a,o,c,l,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var er=class extends ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hs=new ae,xu=new ae,Mo=[],_u=new Le,Lm=new ae,Nr=new Ce,Ur=new kn,_n=class extends Ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Le),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),_u.copy(t.boundingBox).applyMatrix4(Hs),this.boundingBox.union(_u)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),Ur.copy(t.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),xu.multiplyMatrices(n,Hs),Nr.matrixWorld=xu,Nr.raycast(t,Mo);for(let a=0,o=Mo.length;a<o;a++){let c=Mo[a];c.instanceId=r,c.object=this,e.push(c)}Mo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xn(new Float32Array(s*this.count),s,this.count,Ss,zn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cs=new kn,Fm=new Pt(.5,.5),So=new W,Zn=class{constructor(t=new tn,e=new tn,n=new tn,s=new tn,r=new tn,a=new tn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],f=r[5],d=r[6],g=r[7],m=r[8],h=r[9],b=r[10],p=r[11],_=r[12],v=r[13],x=r[14],S=r[15];if(s[0].setComponents(l-a,g-u,p-m,S-_).normalize(),s[1].setComponents(l+a,g+u,p+m,S+_).normalize(),s[2].setComponents(l+o,g+f,p+h,S+v).normalize(),s[3].setComponents(l-o,g-f,p-h,S-v).normalize(),n)s[4].setComponents(c,d,b,x).normalize(),s[5].setComponents(l-c,g-d,p-b,S-x).normalize();else if(s[4].setComponents(l-c,g-d,p-b,S-x).normalize(),e===Nn)s[5].setComponents(l+c,g+d,p+b,S+x).normalize();else if(e===Ys)s[5].setComponents(c,d,b,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);let e=Fm.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(So.x=s.normal.x>0?t.max.x:t.min.x,So.y=s.normal.y>0?t.max.y:t.min.y,So.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vu=new ae,Yo=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zn),n[s].setFromProjectionMatrix(vu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var nr=class extends Jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ko=new W,Jo=new W,yu=new ae,kr=new wi,wo=new kn,o0=new W,Mu=new W,Zo=class extends ke{constructor(t=new ie,e=new nr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ko.fromBufferAttribute(e,s-1),Jo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ko.distanceTo(Jo);t.setAttribute("lineDistance",new Vt(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,t.ray.intersectsSphere(wo)===!1)return;yu.copy(s).invert(),kr.copy(t.ray).applyMatrix4(yu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let g=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let h=g,b=m-1;h<b;h+=l){let p=u.getX(h),_=u.getX(h+1),v=To(this,t,kr,c,p,_,h);v&&e.push(v)}if(this.isLineLoop){let h=u.getX(m-1),b=u.getX(g),p=To(this,t,kr,c,h,b,m-1);p&&e.push(p)}}else{let g=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let h=g,b=m-1;h<b;h+=l){let p=To(this,t,kr,c,h,h+1,h);p&&e.push(p)}if(this.isLineLoop){let h=To(this,t,kr,c,m-1,g,m-1);h&&e.push(h)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function To(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ko.fromBufferAttribute(o,s),Jo.fromBufferAttribute(o,r),e.distanceSqToSegment(Ko,Jo,o0,Mu)>n)return;o0.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(o0);if(!(l<t.near||l>t.far))return{distance:l,point:Mu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Su=new W,wu=new W,$r=class extends Zo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Su.fromBufferAttribute(e,s),wu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Su.distanceTo(wu);t.setAttribute("lineDistance",new Vt(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var us=class extends Jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Tu=new ae,g0=new wi,Eo=new kn,Ao=new W,ir=class extends ke{constructor(t=new ie,e=new us){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;Tu.copy(s).invert(),g0.copy(t.ray).applyMatrix4(Tu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),g=Math.min(l.count,a.start+a.count);for(let m=d,h=g;m<h;m++){let b=l.getX(m);Ao.fromBufferAttribute(f,b),Eu(Ao,b,c,s,t,e,this)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let m=d,h=g;m<h;m++)Ao.fromBufferAttribute(f,m),Eu(Ao,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Eu(i,t,e,n,s,r,a){let o=g0.distanceSqToPoint(i);if(o<e){let c=new W;g0.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Qr=class extends gn{constructor(t=[],e=ys,n,s,r,a,o,c,l,u){super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fs=class extends gn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ti=class extends gn{constructor(t,e,n=ti,s,r,a,o=Ye,c=Ye,l,u=Si,f=1){if(u!==Si&&u!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ta=class extends Ti{constructor(t,e=ti,n=ys,s,r,a=Ye,o=Ye,c,l=Si){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ea=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},un=class i extends ie{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],f=[],d=0,g=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(f,2));function m(h,b,p,_,v,x,S,R,y,M,D){let C=x/y,T=S/M,P=x/2,F=S/2,I=R/2,B=y+1,G=M+1,U=0,z=0,V=new W;for(let X=0;X<G;X++){let H=X*T-F;for(let Q=0;Q<B;Q++){let it=Q*C-P;V[h]=it*_,V[b]=H*v,V[p]=I,l.push(V.x,V.y,V.z),V[h]=0,V[b]=0,V[p]=R>0?1:-1,u.push(V.x,V.y,V.z),f.push(Q/y),f.push(1-X/M),U+=1}}for(let X=0;X<M;X++)for(let H=0;H<y;H++){let Q=d+H+B*X,it=d+H+B*(X+1),K=d+(H+1)+B*(X+1),ht=d+(H+1)+B*X;c.push(Q,it,ht),c.push(it,K,ht),z+=6}o.addGroup(g,z,D),g+=z,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},na=class i extends ie{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],u=e/2,f=Math.PI/2*t,d=e,g=2*f+d,m=n*2+r,h=s+1,b=new W,p=new W;for(let _=0;_<=m;_++){let v=0,x=0,S=0,R=0;if(_<=n){let D=_/n,C=D*Math.PI/2;x=-u-t*Math.cos(C),S=t*Math.sin(C),R=-t*Math.cos(C),v=D*f}else if(_<=n+r){let D=(_-n)/r;x=-u+D*e,S=t,R=0,v=f+D*d}else{let D=(_-n-r)/n,C=D*Math.PI/2;x=u+t*Math.sin(C),S=t*Math.cos(C),R=t*Math.sin(C),v=f+d+D*f}let y=Math.max(0,Math.min(1,v/g)),M=0;_===0?M=.5/s:_===m&&(M=-.5/s);for(let D=0;D<=s;D++){let C=D/s,T=C*Math.PI*2,P=Math.sin(T),F=Math.cos(T);p.x=-S*F,p.y=x,p.z=S*P,o.push(p.x,p.y,p.z),b.set(-S*F,R,S*P),b.normalize(),c.push(b.x,b.y,b.z),l.push(C+M,y)}if(_>0){let D=(_-1)*h;for(let C=0;C<s;C++){let T=D+C,P=D+C+1,F=_*h+C,I=_*h+C+1;a.push(T,P,F),a.push(P,I,F)}}}this.setIndex(a),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},qi=class i extends ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new W,u=new Pt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let g=n+f/e*s;l.x=t*Math.cos(g),l.y=t*Math.sin(g),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ze=class i extends ie{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],g=[],m=0,h=[],b=n/2,p=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(g,2));function _(){let x=new W,S=new W,R=0,y=(e-t)/n;for(let M=0;M<=r;M++){let D=[],C=M/r,T=C*(e-t)+t;for(let P=0;P<=s;P++){let F=P/s,I=F*c+o,B=Math.sin(I),G=Math.cos(I);S.x=T*B,S.y=-C*n+b,S.z=T*G,f.push(S.x,S.y,S.z),x.set(B,y,G).normalize(),d.push(x.x,x.y,x.z),g.push(F,1-C),D.push(m++)}h.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let C=h[D][M],T=h[D+1][M],P=h[D+1][M+1],F=h[D][M+1];(t>0||D!==0)&&(u.push(C,T,F),R+=3),(e>0||D!==r-1)&&(u.push(T,P,F),R+=3)}l.addGroup(p,R,0),p+=R}function v(x){let S=m,R=new Pt,y=new W,M=0,D=x===!0?t:e,C=x===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,b*C,0),d.push(0,C,0),g.push(.5,.5),m++;let T=m;for(let P=0;P<=s;P++){let I=P/s*c+o,B=Math.cos(I),G=Math.sin(I);y.x=D*G,y.y=b*C,y.z=D*B,f.push(y.x,y.y,y.z),d.push(0,C,0),R.x=B*.5+.5,R.y=G*.5*C+.5,g.push(R.x,R.y),m++}for(let P=0;P<s;P++){let F=S+P,I=T+P;x===!0?u.push(I,I+1,F):u.push(I+1,I,F),M+=3}l.addGroup(p,M,x===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $o=class i extends ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new W,x=new W,S=new W;for(let R=0;R<e.length;R+=3)g(e[R+0],v),g(e[R+1],x),g(e[R+2],S),c(v,x,S,_)}function c(_,v,x,S){let R=S+1,y=[];for(let M=0;M<=R;M++){y[M]=[];let D=_.clone().lerp(x,M/R),C=v.clone().lerp(x,M/R),T=R-M;for(let P=0;P<=T;P++)P===0&&M===R?y[M][P]=D:y[M][P]=D.clone().lerp(C,P/T)}for(let M=0;M<R;M++)for(let D=0;D<2*(R-M)-1;D++){let C=Math.floor(D/2);D%2===0?(d(y[M][C+1]),d(y[M+1][C]),d(y[M][C])):(d(y[M][C+1]),d(y[M+1][C+1]),d(y[M+1][C]))}}function l(_){let v=new W;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(_),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function u(){let _=new W;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let x=b(_)/2/Math.PI+.5,S=p(_)/Math.PI+.5;a.push(x,1-S)}m(),f()}function f(){for(let _=0;_<a.length;_+=6){let v=a[_+0],x=a[_+2],S=a[_+4],R=Math.max(v,x,S),y=Math.min(v,x,S);R>.9&&y<.1&&(v<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function g(_,v){let x=_*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function m(){let _=new W,v=new W,x=new W,S=new W,R=new Pt,y=new Pt,M=new Pt;for(let D=0,C=0;D<r.length;D+=9,C+=6){_.set(r[D+0],r[D+1],r[D+2]),v.set(r[D+3],r[D+4],r[D+5]),x.set(r[D+6],r[D+7],r[D+8]),R.set(a[C+0],a[C+1]),y.set(a[C+2],a[C+3]),M.set(a[C+4],a[C+5]),S.copy(_).add(v).add(x).divideScalar(3);let T=b(S);h(R,C+0,_,T),h(y,C+2,v,T),h(M,C+4,x,T)}}function h(_,v,x,S){S<0&&_.x===1&&(a[v]=_.x-1),x.x===0&&x.z===0&&(a[v]=S/2/Math.PI+.5)}function b(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,g=(a-u)/d;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Pt:new W);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],a=[],o=new W,c=new ae;for(let g=0;g<=t;g++){let m=g/t;s[g]=this.getTangentAt(m,new W)}r[0]=new W,a[0]=new W;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(re(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(c.makeRotationAxis(o,m))}a[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(re(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(g=-g);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],g*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},sr=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,g=l-this.aY;c=d*u-g*f+this.aX,l=d*f+g*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qo=class extends sr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function q0(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,f){let d=(a-r)/l-(o-r)/(l+u)+(o-a)/u,g=(o-a)/u-(c-a)/(u+f)+(c-o)/f;d*=u,g*=u,s(a,o,d,g)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Au=new W,Ru=new W,l0=new q0,c0=new q0,h0=new q0,tl=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Ru.subVectors(s[0],s[1]).add(s[0]),l=Ru);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Au.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Au),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),g),h=Math.pow(f.distanceToSquared(d),g),b=Math.pow(d.distanceToSquared(u),g);h<1e-4&&(h=1),m<1e-4&&(m=h),b<1e-4&&(b=h),l0.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,m,h,b),c0.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,m,h,b),h0.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,m,h,b)}else this.curveType==="catmullrom"&&(l0.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),c0.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),h0.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return n.set(l0.calc(c),c0.calc(c),h0.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Nm(i,t){let e=1-i;return e*e*t}function Um(i,t){return 2*(1-i)*i*t}function km(i,t){return i*i*t}function Gr(i,t,e,n){return Nm(i,t)+Um(i,e)+km(i,n)}function Bm(i,t){let e=1-i;return e*e*e*t}function Om(i,t){let e=1-i;return 3*e*e*i*t}function zm(i,t){return 3*(1-i)*i*i*t}function Hm(i,t){return i*i*i*t}function Vr(i,t,e,n,s){return Bm(i,t)+Om(i,e)+zm(i,n)+Hm(i,s)}var ia=class extends Rn{constructor(t=new Pt,e=new Pt,n=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Pt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(t,s.x,r.x,a.x,o.x),Vr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},el=class extends Rn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(t,s.x,r.x,a.x,o.x),Vr(t,s.y,r.y,a.y,o.y),Vr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sa=class extends Rn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends Rn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Rn{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Gr(t,s.x,r.x,a.x),Gr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ds=class extends Rn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Gr(t,s.x,r.x,a.x),Gr(t,s.y,r.y,a.y),Gr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Cu(o,c.x,l.x,u.x,f.x),Cu(o,c.y,l.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}},il=Object.freeze({__proto__:null,ArcCurve:Qo,CatmullRomCurve3:tl,CubicBezierCurve:ia,CubicBezierCurve3:el,EllipseCurve:sr,LineCurve:sa,LineCurve3:nl,QuadraticBezierCurve:ra,QuadraticBezierCurve3:ds,SplineCurve:aa}),sl=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new il[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new il[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},oa=class extends sl{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new sa(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ra(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ia(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s),new Pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new sr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},li=class extends oa{constructor(t){super(t),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new oa().fromJSON(s))}return this}};function Gm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Pf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=jm(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let u=o,f=c;for(let d=e;d<s;d+=e){let g=i[d],m=i[d+1];g<o&&(o=g),m<c&&(c=m),g>u&&(u=g),m>f&&(f=m)}l=Math.max(u-o,f-c),l=l!==0?32767/l:0}return la(r,a,e,o,c,l,0),a}function Pf(i,t,e,n,s){let r;if(s===s1(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Pu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Pu(a/n|0,i[a],i[a+1],r);return r&&rr(r,r.next)&&(ha(r),r=r.next),r}function ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(rr(e,e.next)||De(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function la(i,t,e,n,s,r,a){if(!i)return;!a&&r&&$m(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Wm(i,n,s,r):Vm(i)){t.push(c.i,i.i,l.i),ha(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=qm(ps(i),t),la(i,t,e,n,s,r,2)):a===2&&Xm(i,t,e,n,s,r):la(ps(i),t,e,n,s,r,1);break}}}function Vm(i){let t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,u=Math.min(s,r,a),f=Math.min(o,c,l),d=Math.max(s,r,a),g=Math.max(o,c,l),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=f&&m.y<=g&&Br(s,o,r,c,a,l,m.x,m.y)&&De(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Wm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(De(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,f=r.y,d=a.y,g=Math.min(o,c,l),m=Math.min(u,f,d),h=Math.max(o,c,l),b=Math.max(u,f,d),p=b0(g,m,t,e,n),_=b0(h,b,t,e,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=p&&x&&x.z<=_;){if(v.x>=g&&v.x<=h&&v.y>=m&&v.y<=b&&v!==s&&v!==a&&Br(o,u,c,f,l,d,v.x,v.y)&&De(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=g&&x.x<=h&&x.y>=m&&x.y<=b&&x!==s&&x!==a&&Br(o,u,c,f,l,d,x.x,x.y)&&De(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=g&&v.x<=h&&v.y>=m&&v.y<=b&&v!==s&&v!==a&&Br(o,u,c,f,l,d,v.x,v.y)&&De(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=_;){if(x.x>=g&&x.x<=h&&x.y>=m&&x.y<=b&&x!==s&&x!==a&&Br(o,u,c,f,l,d,x.x,x.y)&&De(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function qm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!rr(n,s)&&Df(n,e,e.next,s)&&ca(n,s)&&ca(s,n)&&(t.push(n.i,e.i,s.i),ha(e),ha(e.next),e=i=s),e=e.next}while(e!==i);return ps(e)}function Xm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&e1(a,o)){let c=Lf(a,o);a=ps(a,a.next),c=ps(c,c.next),la(a,t,e,n,s,r,0),la(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function jm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Pf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(t1(l))}s.sort(Ym);for(let r=0;r<s.length;r++)e=Km(s[r],e);return e}function Ym(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Km(i,t){let e=Jm(i,t);if(!e)return t;let n=Lf(e,i);return ps(n,n.next),ps(e,e.next)}function Jm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(rr(i,e))return e;do{if(rr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&If(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);ca(e,i)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&Zm(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}function Zm(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function $m(i,t,e,n){let s=i;do s.z===0&&(s.z=b0(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qm(s)}function Qm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function b0(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function t1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function If(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Br(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&If(i,t,e,n,s,r,a,o)}function e1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!n1(i,t)&&(ca(i,t)&&ca(t,i)&&i1(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||rr(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function rr(i,t){return i.x===t.x&&i.y===t.y}function Df(i,t,e,n){let s=Co(De(i,t,e)),r=Co(De(i,t,n)),a=Co(De(e,n,i)),o=Co(De(e,n,t));return!!(s!==r&&a!==o||s===0&&Ro(i,e,t)||r===0&&Ro(i,n,t)||a===0&&Ro(e,i,n)||o===0&&Ro(e,t,n))}function Ro(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Co(i){return i>0?1:i<0?-1:0}function n1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Df(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ca(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function i1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Lf(i,t){let e=x0(i.i,i.x,i.y),n=x0(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pu(i,t,e,n){let s=x0(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function x0(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function s1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var _0=class{static triangulate(t,e,n=2){return Gm(t,e,n)}},yi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Iu(t),Du(n,t);let a=t.length;e.forEach(Iu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Du(n,e[c]);let o=_0.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Iu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Du(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ei=class i extends ie{constructor(t=new li([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:g-.1,h=e.bevelOffset!==void 0?e.bevelOffset:0,b=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:r1,v,x=!1,S,R,y,M;if(p){v=p.getSpacedPoints(u),x=!0,d=!1;let st=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(u,st),R=new W,y=new W,M=new W}d||(b=0,g=0,m=0,h=0);let D=o.extractPoints(l),C=D.shape,T=D.holes;if(!yi.isClockWise(C)){C=C.reverse();for(let st=0,wt=T.length;st<wt;st++){let E=T[st];yi.isClockWise(E)&&(T[st]=E.reverse())}}function F(st){let E=10000000000000001e-36,$=st[0];for(let ot=1;ot<=st.length;ot++){let O=ot%st.length,q=st[O],at=q.x-$.x,J=q.y-$.y,tt=at*at+J*J,k=Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs($.x),Math.abs($.y)),_t=E*k*k;if(tt<=_t){st.splice(O,1),ot--;continue}$=q}}F(C),T.forEach(F);let I=T.length,B=C;for(let st=0;st<I;st++){let wt=T[st];C=C.concat(wt)}function G(st,wt,E){return wt||Qt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(wt,E)}let U=C.length;function z(st,wt,E){let $,ot,O,q=st.x-wt.x,at=st.y-wt.y,J=E.x-st.x,tt=E.y-st.y,k=q*q+at*at,_t=q*tt-at*J;if(Math.abs(_t)>Number.EPSILON){let Mt=Math.sqrt(k),Rt=Math.sqrt(J*J+tt*tt),rt=wt.x-at/Mt,Lt=wt.y+q/Mt,It=E.x-tt/Rt,yt=E.y+J/Rt,L=((It-rt)*tt-(yt-Lt)*J)/(q*tt-at*J);$=rt+q*L-st.x,ot=Lt+at*L-st.y;let A=$*$+ot*ot;if(A<=2)return new Pt($,ot);O=Math.sqrt(A/2)}else{let Mt=!1;q>Number.EPSILON?J>Number.EPSILON&&(Mt=!0):q<-Number.EPSILON?J<-Number.EPSILON&&(Mt=!0):Math.sign(at)===Math.sign(tt)&&(Mt=!0),Mt?($=-at,ot=q,O=Math.sqrt(k)):($=q,ot=at,O=Math.sqrt(k/2))}return new Pt($/O,ot/O)}let V=[];for(let st=0,wt=B.length,E=wt-1,$=st+1;st<wt;st++,E++,$++)E===wt&&(E=0),$===wt&&($=0),V[st]=z(B[st],B[E],B[$]);let X=[],H,Q=V.concat();for(let st=0,wt=I;st<wt;st++){let E=T[st];H=[];for(let $=0,ot=E.length,O=ot-1,q=$+1;$<ot;$++,O++,q++)O===ot&&(O=0),q===ot&&(q=0),H[$]=z(E[$],E[O],E[q]);X.push(H),Q=Q.concat(H)}let it;if(b===0)it=yi.triangulateShape(B,T);else{let st=[],wt=[];for(let E=0;E<b;E++){let $=E/b,ot=g*Math.cos($*Math.PI/2),O=m*Math.sin($*Math.PI/2)+h;for(let q=0,at=B.length;q<at;q++){let J=G(B[q],V[q],O);w(J.x,J.y,-ot),$===0&&st.push(J)}for(let q=0,at=I;q<at;q++){let J=T[q];H=X[q];let tt=[];for(let k=0,_t=J.length;k<_t;k++){let Mt=G(J[k],H[k],O);w(Mt.x,Mt.y,-ot),$===0&&tt.push(Mt)}$===0&&wt.push(tt)}}it=yi.triangulateShape(st,wt)}let K=it.length,ht=m+h;for(let st=0;st<U;st++){let wt=d?G(C[st],Q[st],ht):C[st];x?(y.copy(S.normals[0]).multiplyScalar(wt.x),R.copy(S.binormals[0]).multiplyScalar(wt.y),M.copy(v[0]).add(y).add(R),w(M.x,M.y,M.z)):w(wt.x,wt.y,0)}for(let st=1;st<=u;st++)for(let wt=0;wt<U;wt++){let E=d?G(C[wt],Q[wt],ht):C[wt];x?(y.copy(S.normals[st]).multiplyScalar(E.x),R.copy(S.binormals[st]).multiplyScalar(E.y),M.copy(v[st]).add(y).add(R),w(M.x,M.y,M.z)):w(E.x,E.y,f/u*st)}for(let st=b-1;st>=0;st--){let wt=st/b,E=g*Math.cos(wt*Math.PI/2),$=m*Math.sin(wt*Math.PI/2)+h;for(let ot=0,O=B.length;ot<O;ot++){let q=G(B[ot],V[ot],$);w(q.x,q.y,f+E)}for(let ot=0,O=T.length;ot<O;ot++){let q=T[ot];H=X[ot];for(let at=0,J=q.length;at<J;at++){let tt=G(q[at],H[at],$);x?w(tt.x,tt.y+v[u-1].y,v[u-1].x+E):w(tt.x,tt.y,f+E)}}}Ct(),ct();function Ct(){let st=s.length/3;if(d){let wt=0,E=U*wt;for(let $=0;$<K;$++){let ot=it[$];j(ot[2]+E,ot[1]+E,ot[0]+E)}wt=u+b*2,E=U*wt;for(let $=0;$<K;$++){let ot=it[$];j(ot[0]+E,ot[1]+E,ot[2]+E)}}else{for(let wt=0;wt<K;wt++){let E=it[wt];j(E[2],E[1],E[0])}for(let wt=0;wt<K;wt++){let E=it[wt];j(E[0]+U*u,E[1]+U*u,E[2]+U*u)}}n.addGroup(st,s.length/3-st,0)}function ct(){let st=s.length/3,wt=0;xt(B,wt),wt+=B.length;for(let E=0,$=T.length;E<$;E++){let ot=T[E];xt(ot,wt),wt+=ot.length}n.addGroup(st,s.length/3-st,1)}function xt(st,wt){let E=st.length;for(;--E>=0;){let $=E,ot=E-1;ot<0&&(ot=st.length-1);for(let O=0,q=u+b*2;O<q;O++){let at=U*O,J=U*(O+1),tt=wt+$+at,k=wt+ot+at,_t=wt+ot+J,Mt=wt+$+J;et(tt,k,_t,Mt)}}}function w(st,wt,E){c.push(st),c.push(wt),c.push(E)}function j(st,wt,E){mt(st),mt(wt),mt(E);let $=s.length/3,ot=_.generateTopUV(n,s,$-3,$-2,$-1);Tt(ot[0]),Tt(ot[1]),Tt(ot[2])}function et(st,wt,E,$){mt(st),mt(wt),mt($),mt(wt),mt(E),mt($);let ot=s.length/3,O=_.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);Tt(O[0]),Tt(O[1]),Tt(O[3]),Tt(O[1]),Tt(O[2]),Tt(O[3])}function mt(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function Tt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return a1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new il[s.type]().fromJSON(s)),new i(n,t.options)}},r1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new Pt(r,a),new Pt(o,c),new Pt(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],g=t[s*3+1],m=t[s*3+2],h=t[r*3],b=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new Pt(a,1-c),new Pt(l,1-f),new Pt(d,1-m),new Pt(h,1-p)]:[new Pt(o,1-c),new Pt(u,1-f),new Pt(g,1-m),new Pt(b,1-p)]}};function a1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ua=class i extends $o{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},fa=class i extends ie{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/e,f=new W,d=new Pt,g=new W,m=new W,h=new W,b=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:b=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,g.x=p*1,g.y=-b,g.z=p*0,h.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case t.length-1:h.normalize(),c.push(h.x,h.y,h.z);break;default:b=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,g.x=p*1,g.y=-b,g.z=p*0,m.copy(g),g.x+=h.x,g.y+=h.y,g.z+=h.z,g.normalize(),c.push(g.x,g.y,g.z),h.copy(m)}for(let _=0;_<=e;_++){let v=n+_*u*s,x=Math.sin(v),S=Math.cos(v);for(let R=0;R<=t.length-1;R++){f.x=t[R].x*x,f.y=t[R].y,f.z=t[R].x*S,a.push(f.x,f.y,f.z),d.x=_/e,d.y=R/(t.length-1),o.push(d.x,d.y);let y=c[3*R+0]*x,M=c[3*R+1],D=c[3*R+0]*S;l.push(y,M,D)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let x=v+_*t.length,S=x,R=x+t.length,y=x+t.length+1,M=x+1;r.push(S,R,M),r.push(y,M,R)}this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("uv",new Vt(o,2)),this.setAttribute("normal",new Vt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var $n=class i extends ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,f=t/o,d=e/c,g=[],m=[],h=[],b=[];for(let p=0;p<u;p++){let _=p*d-a;for(let v=0;v<l;v++){let x=v*f-r;m.push(x,-_,0),h.push(0,0,1),b.push(v/o),b.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let v=_+l*p,x=_+l*(p+1),S=_+1+l*(p+1),R=_+1+l*p;g.push(v,x,R),g.push(x,S,R)}this.setIndex(g),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ar=class i extends ie{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],u=[],f=t,d=(e-t)/s,g=new W,m=new Pt;for(let h=0;h<=s;h++){for(let b=0;b<=n;b++){let p=r+b/n*a;g.x=f*Math.cos(p),g.y=f*Math.sin(p),c.push(g.x,g.y,g.z),l.push(0,0,1),m.x=(g.x/e+1)/2,m.y=(g.y/e+1)/2,u.push(m.x,m.y)}f+=d}for(let h=0;h<s;h++){let b=h*(n+1);for(let p=0;p<n;p++){let _=p+b,v=_,x=_+n+1,S=_+n+2,R=_+1;o.push(v,x,R),o.push(x,S,R)}}this.setIndex(o),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ms=class i extends ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],f=new W,d=new W,g=[],m=[],h=[],b=[];for(let p=0;p<=n;p++){let _=[],v=p/n,x=a+v*o,S=t*Math.cos(x),R=Math.sqrt(t*t-S*S),y=0;p===0&&a===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let D=M/e,C=s+D*r;f.x=-R*Math.cos(C),f.y=S,f.z=R*Math.sin(C),m.push(f.x,f.y,f.z),d.copy(f).normalize(),h.push(d.x,d.y,d.z),b.push(D+y,1-v),_.push(l++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let v=u[p][_+1],x=u[p][_],S=u[p+1][_],R=u[p+1][_+1];(p!==0||a>0)&&g.push(v,x,R),(p!==n-1||c<Math.PI)&&g.push(x,S,R)}this.setIndex(g),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var or=class i extends ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],f=[],d=new W,g=new W,m=new W;for(let h=0;h<=n;h++){let b=a+h/n*o;for(let p=0;p<=s;p++){let _=p/s*r;g.x=(t+e*Math.cos(b))*Math.cos(_),g.y=(t+e*Math.cos(b))*Math.sin(_),g.z=e*Math.sin(b),l.push(g.x,g.y,g.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),m.subVectors(g,d).normalize(),u.push(m.x,m.y,m.z),f.push(p/s),f.push(h/n)}}for(let h=1;h<=n;h++)for(let b=1;b<=s;b++){let p=(s+1)*h+b-1,_=(s+1)*(h-1)+b-1,v=(s+1)*(h-1)+b,x=(s+1)*h+b;c.push(p,_,x),c.push(_,v,x)}this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var da=class i extends ie{constructor(t=new ds(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,c=new W,l=new Pt,u=new W,f=[],d=[],g=[],m=[];h(),this.setIndex(m),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(g,2));function h(){for(let v=0;v<e;v++)b(v);b(r===!1?e:0),_(),p()}function b(v){u=t.getPointAt(v/e,u);let x=a.normals[v],S=a.binormals[v];for(let R=0;R<=s;R++){let y=R/s*Math.PI*2,M=Math.sin(y),D=-Math.cos(y);c.x=D*x.x+M*S.x,c.y=D*x.y+M*S.y,c.z=D*x.z+M*S.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,f.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){let S=(s+1)*(v-1)+(x-1),R=(s+1)*v+(x-1),y=(s+1)*v+x,M=(s+1)*(v-1)+x;m.push(S,R,M),m.push(R,y,M)}}function _(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)l.x=v/e,l.y=x/s,g.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new il[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Lu(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Lu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=Ts(i[e]);for(let s in n)t[s]=n[s]}return t}function Lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function o1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function X0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Pi={clone:Ts,merge:fn},l1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l1,this.fragmentShader=c1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=o1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},lr=class extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bn=class extends Jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vn=class extends Jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=xl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},cr=class extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rl=class extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends Xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:d0,endingEnd:d0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case p0:r=t,o=2*e-n;break;case m0:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case p0:a=t,c=2*n-e;break;case m0:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,m=(n-e)/(s-e),h=m*m,b=h*m,p=-d*b+2*d*h-d*m,_=(1+d)*b+(-1.5-2*d)*h+(-.5+d)*m+1,v=(-1-g)*b+(1.5+g)*h+.5*m,x=g*b-g*h;for(let S=0;S!==o;++S)r[S]=p*a[u+S]+_*a[l+S]+v*a[c+S]+x*a[f+S];return r}},ol=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*u;return r}},ll=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cl=class extends Xi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-e)/(s-e),h=1-m;for(let b=0;b!==o;++b)r[b]=a[l+b]*h+a[c+b]*m;return r}let d=o*2,g=t-1;for(let m=0;m!==o;++m){let h=a[l+m],b=a[c+m],p=g*d+m*2,_=f[p],v=f[p+1],x=t*d+m*2,S=u[x],R=u[x+1],y=u1(n,e,_,S,s);r[m]=Ff(y,h,v,R,b)}return r}};function Ff(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function h1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function u1(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ff(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=h1(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gs(e,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gs(t.times,Array),values:Gs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Po(t.settings)&&(n.settings={inTangents:Gs(t.settings.inTangents,Array),outTangents:Gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case Wo:e=this.InterpolantFactoryMethodLinear;break;case Lo:e=this.InterpolantFactoryMethodSmooth;break;case f0:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return Lo;case this.InterpolantFactoryMethodBezier:return f0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Po(this.settings)&&(Fu(this.settings.inTangents,t),Fu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Po(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Qt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Qt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&tm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,d=f-n,g=f+n;for(let m=0;m!==n;++m){let h=e[f+m];if(h!==e[d+m]||h!==e[g+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let g=0;g!==n;++g)e[d+g]=e[f+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Nu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Wo;var ji=class extends Cn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Wr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="color";var ul=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};ul.prototype.ValueTypeName="number";var fl=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)Ke.slerpFlat(r,0,a,l-o,a,l,c);return r}},pa=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Wr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};dl.prototype.ValueTypeName="vector";var No={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Uu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Uu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Uu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var pl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let g=l[f],m=l[f+1];if(g.global&&(g.lastIndex=0),g.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nf=new pl,ma=class{constructor(t){this.manager=t!==void 0?t:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=new WeakMap,gs=class extends ma{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=No.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Vs.get(a);f===void 0&&(f=[],Vs.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Ks("img");function c(){u(),e&&e(this);let f=Vs.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onLoad&&g.onLoad(this)}Vs.delete(this),r.manager.itemEnd(t)}function l(f){u(),s&&s(f),No.remove(`image:${t}`);let d=Vs.get(this)||[];for(let g=0;g<d.length;g++){let m=d[g];m.onError&&m.onError(f)}Vs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),No.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ga=class extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ba=class extends ga{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},u0=new ae,ku=new W,Bu=new W,ml=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zn,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ku.setFromMatrixPosition(t.matrixWorld),e.position.copy(ku),Bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){u0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(u0,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ys||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(u0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Io=new W,Do=new Ke,si=new W,xa=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Io,Do,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Do,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Io,Do,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Do,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gi=new W,Ou=new Pt,zu=new Pt,mn=class extends xa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Ou,zu),e.subVectors(zu,Ou)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ai=class extends xa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},v0=class extends ml{constructor(){super(new Ai(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_a=class extends ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new v0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ws=-90,qs=1,hr=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Ws,qs,t,e);s.layers=this.layers,this.add(s);let r=new mn(Ws,qs,t,e);r.layers=this.layers,this.add(r);let a=new mn(Ws,qs,t,e);a.layers=this.layers,this.add(a);let o=new mn(Ws,qs,t,e);o.layers=this.layers,this.add(o);let c=new mn(Ws,qs,t,e);c.layers=this.layers,this.add(c);let l=new mn(Ws,qs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let h=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;t.isWebGLRenderer===!0?b=t.state.buffers.depth.getReversed():b=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=h,t.setRenderTarget(n,5,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,g),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},gl=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},va=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=f1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function f1(){this._document.hidden===!1&&this.reset()}var j0="\\[\\]\\.:\\/",d1=new RegExp("["+j0+"]","g"),Y0="[^"+j0+"]",p1="[^"+j0.replace("\\.","")+"]",m1=/((?:WC+[\/:])*)/.source.replace("WC",Y0),g1=/(WCOD+)?/.source.replace("WCOD",p1),b1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Y0),x1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Y0),_1=new RegExp("^"+m1+g1+b1+x1+"$"),v1=["material","materials","bones","map"],y0=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d1,"")}static parseTrackName(t){let e=_1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);v1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=y0;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lv=new Float32Array(1);var Hu=new ae,bs=class{constructor(t,e,n=0,s=1/0){this.ray=new wi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hu),this}intersectObject(t,e=!0,n=[]){return M0(t,this,n,e),n.sort(Gu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)M0(t[s],this,n,e);return n.sort(Gu),n}};function Gu(i,t){return i.distance-t.distance}function M0(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)M0(r[a],t,e,!0)}}var ur=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var th=class th{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};th.prototype.isMatrix2=!0;var S0=th;var ya=class extends Kn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function K0(i,t,e,n){let s=y1(n);switch(e){case F0:return i*t;case Ss:return i*t/s.components*s.byteLength;case Tl:return i*t/s.components*s.byteLength;case Zi:return i*t*2/s.components*s.byteLength;case El:return i*t*2/s.components*s.byteLength;case N0:return i*t*3/s.components*s.byteLength;case sn:return i*t*4/s.components*s.byteLength;case Al:return i*t*4/s.components*s.byteLength;case Ca:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ia:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Il:return Math.max(i,16)*Math.max(t,8)/4;case Rl:case Pl:return Math.max(i,8)*Math.max(t,8)/2;case Dl:case Ll:case Nl:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fl:case La:case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $l:case Ql:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fa:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function y1(i){switch(i){case yn:case P0:return{byteLength:1,components:1};case mr:case I0:case nn:return{byteLength:2,components:1};case Sl:case wl:return{byteLength:2,components:4};case ti:case Ml:case zn:return{byteLength:4,components:1};case D0:case L0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function id(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function R1(i){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,u);else{f.sort((g,m)=>g.start-m.start);let d=0;for(let g=1;g<f.length;g++){let m=f[d],h=f[g];h.start<=m.start+m.count+1?m.count=Math.max(m.count,h.start+h.count-m.start):(++d,f[d]=h)}f.length=d+1;for(let g=0,m=f.length;g<m;g++){let h=f[g];i.bufferSubData(l,h.start*u.BYTES_PER_ELEMENT,u,h.start,h.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var C1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,I1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,U1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,B1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,G1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,V1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,$1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Q1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_g=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,vg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Eg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ag=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Bg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,s2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,u2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,f2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,d2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,p2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m2=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,g2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b2=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,x2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,M2=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,S2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,w2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,T2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,E2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,A2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,N2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,U2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,k2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,B2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,H2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,G2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,V2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,j2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,K2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,J2=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$2=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Q2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ib=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ab=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ob=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,le={alphahash_fragment:C1,alphahash_pars_fragment:P1,alphamap_fragment:I1,alphamap_pars_fragment:D1,alphatest_fragment:L1,alphatest_pars_fragment:F1,aomap_fragment:N1,aomap_pars_fragment:U1,batching_pars_vertex:k1,batching_vertex:B1,begin_vertex:O1,beginnormal_vertex:z1,bsdfs:H1,iridescence_fragment:G1,bumpmap_pars_fragment:V1,clipping_planes_fragment:W1,clipping_planes_pars_fragment:q1,clipping_planes_pars_vertex:X1,clipping_planes_vertex:j1,color_fragment:Y1,color_pars_fragment:K1,color_pars_vertex:J1,color_vertex:Z1,common:$1,defaultnormal_vertex:Q1,displacementmap_pars_vertex:tg,displacementmap_vertex:eg,emissivemap_fragment:ng,emissivemap_pars_fragment:ig,colorspace_fragment:sg,colorspace_pars_fragment:rg,envmap_fragment:ag,envmap_common_pars_fragment:og,envmap_pars_fragment:lg,envmap_pars_vertex:cg,envmap_physical_pars_fragment:vg,envmap_vertex:hg,fog_vertex:ug,fog_pars_vertex:fg,fog_fragment:dg,fog_pars_fragment:pg,gradientmap_pars_fragment:mg,lightmap_pars_fragment:gg,lights_lambert_fragment:bg,lights_lambert_pars_fragment:xg,lights_pars_begin:_g,lights_toon_fragment:yg,lights_toon_pars_fragment:Mg,lights_phong_fragment:Sg,lights_phong_pars_fragment:wg,lights_physical_fragment:Tg,lights_physical_pars_fragment:Eg,lights_fragment_begin:Ag,lights_fragment_maps:Rg,lights_fragment_end:Cg,lightprobes_pars_fragment:Pg,logdepthbuf_fragment:Ig,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Lg,logdepthbuf_vertex:Fg,map_fragment:Ng,map_pars_fragment:Ug,map_particle_fragment:kg,map_particle_pars_fragment:Bg,metalnessmap_fragment:Og,metalnessmap_pars_fragment:zg,morphinstance_vertex:Hg,morphcolor_vertex:Gg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Wg,morphtarget_vertex:qg,normal_fragment_begin:Xg,normal_fragment_maps:jg,normal_pars_fragment:Yg,normal_pars_vertex:Kg,normal_vertex:Jg,normalmap_pars_fragment:Zg,clearcoat_normal_fragment_begin:$g,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:t2,iridescence_pars_fragment:e2,opaque_fragment:n2,packing:i2,premultiplied_alpha_fragment:s2,project_vertex:r2,dithering_fragment:a2,dithering_pars_fragment:o2,roughnessmap_fragment:l2,roughnessmap_pars_fragment:c2,shadowmap_pars_fragment:h2,shadowmap_pars_vertex:u2,shadowmap_vertex:f2,shadowmask_pars_fragment:d2,skinbase_vertex:p2,skinning_pars_vertex:m2,skinning_vertex:g2,skinnormal_vertex:b2,specularmap_fragment:x2,specularmap_pars_fragment:_2,tonemapping_fragment:v2,tonemapping_pars_fragment:y2,transmission_fragment:M2,transmission_pars_fragment:S2,uv_pars_fragment:w2,uv_pars_vertex:T2,uv_vertex:E2,worldpos_vertex:A2,background_vert:R2,background_frag:C2,backgroundCube_vert:P2,backgroundCube_frag:I2,cube_vert:D2,cube_frag:L2,depth_vert:F2,depth_frag:N2,distance_vert:U2,distance_frag:k2,equirect_vert:B2,equirect_frag:O2,linedashed_vert:z2,linedashed_frag:H2,meshbasic_vert:G2,meshbasic_frag:V2,meshlambert_vert:W2,meshlambert_frag:q2,meshmatcap_vert:X2,meshmatcap_frag:j2,meshnormal_vert:Y2,meshnormal_frag:K2,meshphong_vert:J2,meshphong_frag:Z2,meshphysical_vert:$2,meshphysical_frag:Q2,meshtoon_vert:tb,meshtoon_frag:eb,points_vert:nb,points_frag:ib,shadow_vert:sb,shadow_frag:rb,sprite_vert:ab,sprite_frag:ob},Ht={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},ui={basic:{uniforms:fn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:fn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:fn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:fn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:fn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:fn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:fn([Ht.points,Ht.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:fn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:fn([Ht.common,Ht.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:fn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:fn([Ht.sprite,Ht.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:fn([Ht.common,Ht.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:fn([Ht.lights,Ht.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};ui.physical={uniforms:fn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var sc={r:0,b:0,g:0},lb=new ae,sd=new te;sd.set(-1,0,0,0,1,0,0,0,1);function cb(i,t,e,n,s,r){let a=new Wt(0),o=s===!0?0:1,c,l,u=null,f=0,d=null;function g(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let x=_.backgroundBlurriness>0;v=t.get(v,x)}return v}function m(_){let v=!1,x=g(_);x===null?b(a,o):x&&x.isColor&&(b(x,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function h(_,v){let x=g(v);x&&x.isCubeTexture?(l===void 0&&(l=new Ce(new un(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:Ts(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,R,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(lb.makeRotationFromEuler(v.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sd),l.material.toneMapped=ce.getTransfer(x.colorSpace)!==pe,(u!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ce(new $n(2,2),new Be({name:"BackgroundMaterial",uniforms:Ts(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ce.getTransfer(x.colorSpace)!==pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function b(_,v){_.getRGB(sc,X0(i)),e.buffers.color.setClear(sc.r,sc.g,sc.b,v,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),o=v,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,b(a,o)},render:m,addToRenderList:h,dispose:p}}function hb(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(T,P,F,I,B){let G=!1,U=f(T,I,F,P);r!==U&&(r=U,l(r.object)),G=g(T,I,F,B),G&&m(T,I,F,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,x(T,P,F,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function f(T,P,F,I){let B=I.wireframe===!0,G=n[P.id];G===void 0&&(G={},n[P.id]=G);let U=T.isInstancedMesh===!0?T.id:0,z=G[U];z===void 0&&(z={},G[U]=z);let V=z[F.id];V===void 0&&(V={},z[F.id]=V);let X=V[B];return X===void 0&&(X=d(c()),V[B]=X),X}function d(T){let P=[],F=[],I=[];for(let B=0;B<e;B++)P[B]=0,F[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:I,object:T,attributes:{},index:null}}function g(T,P,F,I){let B=r.attributes,G=P.attributes,U=0,z=F.getAttributes();for(let V in z)if(z[V].location>=0){let H=B[V],Q=G[V];if(Q===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor)),H===void 0||H.attribute!==Q||Q&&H.data!==Q.data)return!0;U++}return r.attributesNum!==U||r.index!==I}function m(T,P,F,I){let B={},G=P.attributes,U=0,z=F.getAttributes();for(let V in z)if(z[V].location>=0){let H=G[V];H===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(H=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(H=T.instanceColor));let Q={};Q.attribute=H,H&&H.data&&(Q.data=H.data),B[V]=Q,U++}r.attributes=B,r.attributesNum=U,r.index=I}function h(){let T=r.newAttributes;for(let P=0,F=T.length;P<F;P++)T[P]=0}function b(T){p(T,0)}function p(T,P){let F=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;F[T]=1,I[T]===0&&(i.enableVertexAttribArray(T),I[T]=1),B[T]!==P&&(i.vertexAttribDivisor(T,P),B[T]=P)}function _(){let T=r.newAttributes,P=r.enabledAttributes;for(let F=0,I=P.length;F<I;F++)P[F]!==T[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function v(T,P,F,I,B,G,U){U===!0?i.vertexAttribIPointer(T,P,F,B,G):i.vertexAttribPointer(T,P,F,I,B,G)}function x(T,P,F,I){h();let B=I.attributes,G=F.getAttributes(),U=P.defaultAttributeValues;for(let z in G){let V=G[z];if(V.location>=0){let X=B[z];if(X===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(X=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(X=T.instanceColor)),X!==void 0){let H=X.normalized,Q=X.itemSize,it=t.get(X);if(it===void 0)continue;let K=it.buffer,ht=it.type,Ct=it.bytesPerElement,ct=ht===i.INT||ht===i.UNSIGNED_INT||X.gpuType===Ml;if(X.isInterleavedBufferAttribute){let xt=X.data,w=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,j=X.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let et=0;et<V.locationSize;et++)p(V.location+et,xt.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let et=0;et<V.locationSize;et++)b(V.location+et);i.bindBuffer(i.ARRAY_BUFFER,K);for(let et=0;et<V.locationSize;et++)v(V.location+et,Q/V.locationSize,ht,H,w*Ct,(j+Q/V.locationSize*et)*Ct,ct)}else{if(X.isInstancedBufferAttribute){for(let xt=0;xt<V.locationSize;xt++)p(V.location+xt,X.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let xt=0;xt<V.locationSize;xt++)b(V.location+xt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let xt=0;xt<V.locationSize;xt++)v(V.location+xt,Q/V.locationSize,ht,H,Q*Ct,Q/V.locationSize*xt*Ct,ct)}}else if(U!==void 0){let H=U[z];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(V.location,H);break;case 3:i.vertexAttrib3fv(V.location,H);break;case 4:i.vertexAttrib4fv(V.location,H);break;default:i.vertexAttrib1fv(V.location,H)}}}}_()}function S(){D();for(let T in n){let P=n[T];for(let F in P){let I=P[F];for(let B in I){let G=I[B];for(let U in G)u(G[U].object),delete G[U];delete I[B]}}delete n[T]}}function R(T){if(n[T.id]===void 0)return;let P=n[T.id];for(let F in P){let I=P[F];for(let B in I){let G=I[B];for(let U in G)u(G[U].object),delete G[U];delete I[B]}}delete n[T.id]}function y(T){for(let P in n){let F=n[P];for(let I in F){let B=F[I];if(B[T.id]===void 0)continue;let G=B[T.id];for(let U in G)u(G[U].object),delete G[U];delete B[T.id]}}}function M(T){for(let P in n){let F=n[P],I=T.isInstancedMesh===!0?T.id:0,B=F[I];if(B!==void 0){for(let G in B){let U=B[G];for(let z in U)u(U[z].object),delete U[z];delete B[G]}delete F[I],Object.keys(F).length===0&&delete n[P]}}}function D(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:R,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:h,enableAttribute:b,disableUnusedAttributes:_}}function ub(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let g=0;g<u;g++)d+=l[g];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fb(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==sn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==yn&&y!==zn&&!M&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(Zt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:b,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:x,maxSamples:S,samples:R}}function db(i){let t=this,e=null,n=0,s=!1,r=!1,a=new tn,o=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||n!==0||s;return s=d,n=f.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,g){let m=f.clippingPlanes,h=f.clipIntersection,b=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!b)r?u(null):l();else{let _=r?0:n,v=_*4,x=p.clippingState||null;c.value=x,x=u(m,d,v,g);for(let S=0;S!==v;++S)x[S]=e[S];p.clippingState=x,this.numIntersection=h?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,g,m){let h=f!==null?f.length:0,b=null;if(h!==0){if(b=c.value,m!==!0||b===null){let p=g+h*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(b===null||b.length<p)&&(b=new Float32Array(p));for(let v=0,x=g;v!==h;++v,x+=4)a.copy(f[v]).applyMatrix4(_,o),a.normal.toArray(b,x),b[x+3]=a.constant}c.value=b,c.needsUpdate=!0}return t.numPlanes=h,t.numIntersection=0,b}}var Oa=class extends Oe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new un(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ri});r.uniforms.tEquirect.value=e;let a=new Ce(s,r),o=e.minFilter;return e.minFilter===bn&&(e.minFilter=Fe),new hr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Uf=256,pb=3,mb=20,rd=256,ad=16,gb=3,bb=new W,xb=new Wt,ac=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new hr(1,10,null),this._boxMesh=new Ce(new un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=bb}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,g=c.autoClearDepth,m=c.autoClearStencil,h=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,h===null&&(t.background=c.getClearColor(xb));let b=new hr(n,s,u);return b.position.copy(o),b.update(c,t),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=g,c.autoClearStencil=m,t.background=h,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uf,V0(t))}_fromTexture(t,e){t.mapping===ys||t.mapping===pr?this._setSize(t.image.length===0?Uf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=kf(t,!1,!1),n=Math.log2(t)-pb;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ys||t.mapping===pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_b(),this._integrationMaterial=vb());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ad);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-gb)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(rd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=yb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function kf(i,t,e){return new Oa(i,{minFilter:bn,generateMipmaps:t,type:nn,colorSpace:qr,depthBuffer:e})}function za(i,t,e){return new Be({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:en,blending:Ri,depthTest:!1,depthWrite:!1})}function _b(){return za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vb(){return za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ad}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yb(){return za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Bf(){return za("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Of(){return za("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Mb(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,g=!1){return d==null?null:g?a(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===_l||g===vl)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let h=new Oa(m.height);return h.fromEquirectangularTexture(i,d),t.set(d,h),d.addEventListener("dispose",l),o(h.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,m=g===_l||g===vl,h=g===ys||g===pr;if(m||h){let b=e.get(d),p=b!==void 0?b.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new ac(i)),b=m?n.fromEquirectangular(d,b):n.fromCubemap(d,b),b.texture.pmremVersion=d.pmremVersion,e.set(d,b),b.texture;if(b!==void 0)return b.texture;{let _=d.image;return m&&_&&_.height>0||h&&_&&c(_)?(n===null&&(n=new ac(i)),b=m?n.fromEquirectangular(d):n.fromCubemap(d),b.texture.pmremVersion=d.pmremVersion,e.set(d,b),d.addEventListener("dispose",u),b.texture):null}}}return d}function o(d,g){return g===_l?d.mapping=ys:g===vl&&(d.mapping=pr),d}function c(d){let g=0,m=6;for(let h=0;h<m;h++)d[h]!==void 0&&g++;return g===m}function l(d){let g=d.target;g.removeEventListener("dispose",l);let m=t.get(g);m!==void 0&&(t.delete(g),m.dispose())}function u(d){let g=d.target;g.removeEventListener("dispose",u);let m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Sb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Or("WebGLRenderer: "+n+" extension not supported."),s}}}function wb(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let b in m.attributes)t.remove(m.attributes[b]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let h=r.get(m);h&&(t.remove(h),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,h){return s[h.id]!==void 0||(h.addEventListener("dispose",o),s[h.id]=new WeakRef(h),a.register(h,h.id,h),e.memory.geometries++),h}function u(m){let h=m.attributes;for(let b in h)t.update(h[b],i.ARRAY_BUFFER)}function f(m){let h=m.index,b=m.attributes.position,p=0;if(b===void 0)return;let _=h!==null?h.array.length:b.array.length/3-1,v=b.count>=65535?Zr:Jr,x=new v(Math.ceil(_/3)*6,1),S=x.array;if(h!==null){let y=h.array;p=h.version;for(let M=0,D=0;M<_;M+=3){let C=y[M+0],T=y[M+1],P=y[M+2];S[D++]=C,S[D++]=T,S[D++]=T,S[D++]=P,S[D++]=P,S[D++]=C}}else{p=b.version;for(let y=0,M=0;y<_;y+=3){let D=y+0,C=y+1,T=y+2;S[M++]=D,S[M++]=C,S[M++]=C,S[M++]=T,S[M++]=T,S[M++]=D}}x.version=p;let R=r.get(m);R&&t.remove(R),r.set(m,x)}function d(m){let h=r.get(m);if(h){let b=m.index;b!==null&&h.version<b.version&&f(m)}else f(m);return r.get(m)}function g(){for(let m in s){let h=s[m].deref();h!==void 0&&c(h)}}return{get:l,update:u,getWireframeAttribute:d,dispose:g}}function Tb(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let h=0;for(let b=0;b<g;b++)h+=d[b];e.update(h,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Eb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ab(i,t,e){let n=new WeakMap,s=new Ee;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let D=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,h=o.morphAttributes.color!==void 0,b=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;g===!0&&(v=1),m===!0&&(v=2),h===!0&&(v=3);let x=o.attributes.position.count*v,S=1;x>t.maxTextureSize&&(S=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let R=new Float32Array(x*S*4*f),y=new hs(R,x,S,f);y.type=zn,y.needsUpdate=!0;let M=v*4;for(let C=0;C<f;C++){let T=b[C],P=p[C],F=_[C],I=x*S*4*C;for(let B=0;B<T.count;B++){let G=B*M;g===!0&&(s.fromBufferAttribute(T,B),R[I+G+0]=s.x,R[I+G+1]=s.y,R[I+G+2]=s.z,R[I+G+3]=0),m===!0&&(s.fromBufferAttribute(P,B),R[I+G+4]=s.x,R[I+G+5]=s.y,R[I+G+6]=s.z,R[I+G+7]=0),h===!0&&(s.fromBufferAttribute(F,B),R[I+G+8]=s.x,R[I+G+9]=s.y,R[I+G+10]=s.z,R[I+G+11]=F.itemSize===4?s.w:1)}}d={count:f,texture:y,size:new Pt(x,S)},n.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let h=0;h<l.length;h++)g+=l[h];let m=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Rb(i,t,e,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,f=l.geometry,d=t.get(l,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let g=l.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return d}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Cb={[Ma]:"LINEAR_TONE_MAPPING",[Sa]:"REINHARD_TONE_MAPPING",[wa]:"CINEON_TONE_MAPPING",[Ta]:"ACES_FILMIC_TONE_MAPPING",[vs]:"AGX_TONE_MAPPING",[Aa]:"NEUTRAL_TONE_MAPPING",[Ea]:"CUSTOM_TONE_MAPPING"};function Pb(i,t,e,n,s,r){let a=new Oe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new ie;u.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let f=new lr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ce(u,f),g=new Ai(-1,1,1,-1,0,1),m=null,h=null,b=!1,p,_=null,v=[],x=!1;this.setSize=function(S,R){a.setSize(S,R),o!==null&&o.setSize(S,R),c!==null&&c.setSize(S,R);for(let y=0;y<v.length;y++){let M=v[y];M.setSize&&M.setSize(S,R)}},this.setEffects=function(S){v=S,x=v.length>0&&v[0].isRenderPass===!0;let R=a.width,y=a.height;v.length>0&&o===null&&(o=new Oe(R,y,{type:nn,depthBuffer:!1,stencilBuffer:!1}),c=new Oe(R,y,{type:nn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&v.some(D=>D.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new Ti(R,y),r===!0&&(l.format=Ci,l.type=Ms)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let D=0;D<v.length;D++){let C=v[D];C.setSize&&C.setSize(R,y),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(S,R){if(b||S.toneMapping===ci&&v.length===0)return!1;if(_=R,R!==null){let y=R.width,M=R.height;(a.width!==y||a.height!==M)&&this.setSize(y,M)}return x===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=ci,!0},this.hasRenderPass=function(){return x},this.end=function(S,R){S.toneMapping=p,b=!0;let y=a,M=o;for(let D=0;D<v.length;D++){let C=v[D];C.enabled!==!1&&(C.render(S,M,y,R),C.needsSwap!==!1&&(y=M,M=M===o?c:o))}if(m!==S.outputColorSpace||h!==S.toneMapping){m=S.outputColorSpace,h=S.toneMapping,f.defines={},ce.getTransfer(m)===pe&&(f.defines.SRGB_TRANSFER="");let D=Cb[h];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(_),S.render(d,g),_=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var od=new gn,ld=new Ti(1,1),cd=new ta(1),hd=new hs,ud=new jo,fd=new Qr,zf=[],Hf=[],Gf=new Float32Array(16),Vf=new Float32Array(9),Wf=new Float32Array(4);function br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lc(i,t){let e=Hf[t];e===void 0&&(e=new Int32Array(t),Hf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ib(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Db(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function Lb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function Fb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function Nb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Wf.set(n),i.uniformMatrix2fv(this.addr,!1,Wf),Ge(e,n)}}function Ub(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Vf.set(n),i.uniformMatrix3fv(this.addr,!1,Vf),Ge(e,n)}}function kb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Gf.set(n),i.uniformMatrix4fv(this.addr,!1,Gf),Ge(e,n)}}function Bb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ob(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function zb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function Hb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function Gb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function Wb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function qb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function cc(i){return i.version===0&&(i.compareFunction=O0,i.needsUpdate=!0),i}function Xb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cc(ld):r=od,e.setTexture2D(t||r,s)}function jb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ud,s)}function Yb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cc(cd):r=fd,e.setTextureCube(t||r,s)}function Kb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hd,s)}function Jb(i){switch(i){case 5126:return Ib;case 35664:return Db;case 35665:return Lb;case 35666:return Fb;case 35674:return Nb;case 35675:return Ub;case 35676:return kb;case 5124:case 35670:return Bb;case 35667:case 35671:return Ob;case 35668:case 35672:return zb;case 35669:case 35673:return Hb;case 5125:return Gb;case 36294:return Vb;case 36295:return Wb;case 36296:return qb;case 35678:case 36198:case 36298:case 36306:case 35682:return Xb;case 35679:case 36299:case 36307:return jb;case 35680:case 36300:case 36308:case 36293:return Yb;case 36289:case 36303:case 36311:case 36292:return Kb}}function Zb(i,t){i.uniform1fv(this.addr,t)}function $b(i,t){let e=br(t,this.size,2);i.uniform2fv(this.addr,e)}function Qb(i,t){let e=br(t,this.size,3);i.uniform3fv(this.addr,e)}function tx(i,t){let e=br(t,this.size,4);i.uniform4fv(this.addr,e)}function ex(i,t){let e=br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nx(i,t){let e=br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ix(i,t){let e=br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sx(i,t){i.uniform1iv(this.addr,t)}function rx(i,t){i.uniform2iv(this.addr,t)}function ax(i,t){i.uniform3iv(this.addr,t)}function ox(i,t){i.uniform4iv(this.addr,t)}function lx(i,t){i.uniform1uiv(this.addr,t)}function cx(i,t){i.uniform2uiv(this.addr,t)}function hx(i,t){i.uniform3uiv(this.addr,t)}function ux(i,t){i.uniform4uiv(this.addr,t)}function fx(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=cc(ld):a=od;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function dx(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ud,r[a])}function px(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=cc(cd):a=fd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function mx(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hd,r[a])}function gx(i){switch(i){case 5126:return Zb;case 35664:return $b;case 35665:return Qb;case 35666:return tx;case 35674:return ex;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ax;case 35669:case 35673:return ox;case 5125:return lx;case 36294:return cx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}var ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jb(e.type)}},sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gx(e.type)}},rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},eh=/(\w+)(\])?(\[|\.)?/g;function qf(i,t){i.seq.push(t),i.map[t.id]=t}function bx(i,t,e){let n=i.name,s=n.length;for(eh.lastIndex=0;;){let r=eh.exec(n),a=eh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){qf(e,l===void 0?new ih(o,i,t):new sh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new rh(o),qf(e,f)),e=f}}}var gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);bx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Xf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var xx=37297,_x=0;function vx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var jf=new te;function yx(i){ce._getMatrix(jf,ce.workingColorSpace,i);let t=`mat3( ${jf.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Xr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+vx(i.getShaderSource(t),o)}else return r}function Mx(i,t){let e=yx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sx={[Ma]:"Linear",[Sa]:"Reinhard",[wa]:"Cineon",[Ta]:"ACESFilmic",[vs]:"AgX",[Aa]:"Neutral",[Ea]:"Custom"};function wx(i,t){let e=Sx[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rc=new W;function Tx(){ce.getLuminanceCoefficients(rc);let i=rc.x.toFixed(4),t=rc.y.toFixed(4),e=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ex(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function Ax(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ba(i){return i!==""}function Kf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(i){return i.replace(Cx,Px)}function Px(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ah(e)}var Ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(i){return i.replace(Ix,Dx)}function Dx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $f(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Lx={[xs]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function Fx(i){return Lx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Nx={[pr]:"ENVMAP_MODE_REFRACTION"};function Ux(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Nx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kx={[xl]:"ENVMAP_BLENDING_MULTIPLY",[uf]:"ENVMAP_BLENDING_MIX",[ff]:"ENVMAP_BLENDING_ADD"};function Bx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":kx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ox(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Fx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ux(e),f=Bx(e),d=Ex(e),g=Ax(r),m=s.createProgram(),h,b,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ba).join(`
`),h.length>0&&(h+=`
`),b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ba).join(`
`),b.length>0&&(b+=`
`)):(h=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),b=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?le.tonemapping_pars_fragment:"",e.toneMapping!==ci?wx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Mx("linearToOutputTexel",e.outputColorSpace),Tx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ba).join(`
`)),a=ah(a),a=Kf(a,e),a=Jf(a,e),o=ah(o),o=Kf(o,e),o=Jf(o,e),a=Zf(a),o=Zf(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,h=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,b=["#define varying in",e.glslVersion===z0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===z0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let _=p+h+a,v=p+b+o,x=Xf(s,s.VERTEX_SHADER,_),S=Xf(s,s.FRAGMENT_SHADER,v);s.attachShader(m,x),s.attachShader(m,S),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function R(C){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(x)||"",F=s.getShaderInfoLog(S)||"",I=T.trim(),B=P.trim(),G=F.trim(),U=!0,z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,x,S);else{let V=Yf(s,x,"vertex"),X=Yf(s,S,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+V+`
`+X)}else I!==""?Zt("WebGLProgram: Program Info Log:",I):(B===""||G==="")&&(z=!1);z&&(C.diagnostics={runnable:U,programLog:I,vertexShader:{log:B,prefix:h},fragmentShader:{log:G,prefix:b}})}s.deleteShader(x),s.deleteShader(S),y=new gr(s,m),M=Rx(s,m)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,xx)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_x++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var zx=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lh(t),e.set(t,n)),n}},lh=class{constructor(t){this.id=zx++,this.code=t,this.usedTimes=0}};function Hx(i){return i===Zi||i===La||i===Fa}function Gx(i,t,e,n,s,r){let a=new Qs,o=new oh,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,M,D,C,T,P){let F=C.fog,I=T.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,U=t.get(y.envMap||B,G),z=d[y.type],V=n.precision;y.precision!==null&&(V=n.getMaxPrecision(y.precision),V!==y.precision&&Zt("WebGLProgram.getParameters:",y.precision,"not supported, using",V,"instead."));let X=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,H=X!==void 0?X.length:0,Q=0;I.morphAttributes.position!==void 0&&(Q=1),I.morphAttributes.normal!==void 0&&(Q=2),I.morphAttributes.color!==void 0&&(Q=3);let it,K,ht,Ct;if(z){let zt=ui[z];it=zt.vertexShader,K=zt.fragmentShader}else{it=y.vertexShader,K=y.fragmentShader;let zt=o.getVertexShaderStage(y),Me=o.getFragmentShaderStage(y);o.update(y,zt,Me),ht=zt.id,Ct=Me.id}let ct=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),w=T.isInstancedMesh===!0,j=T.isBatchedMesh===!0,et=!!y.map,mt=!!y.matcap,Tt=!!U,st=Tt&&U.isPMREMTexture===!0,wt=!!y.aoMap,E=!!y.lightMap,$=!!y.bumpMap&&y.wireframe===!1,ot=!!y.normalMap,O=!!y.displacementMap,q=!!y.emissiveMap,at=!!y.metalnessMap,J=!!y.roughnessMap,tt=y.anisotropy>0,k=y.clearcoat>0,_t=y.diffuseRoughness>0,Mt=y.dispersion>0,Rt=y.retroreflectivity>0,rt=y.iridescence>0,Lt=y.sheen>0,It=y.transmission>0,yt=tt&&!!y.anisotropyMap,L=k&&!!y.clearcoatMap,A=k&&!!y.clearcoatNormalMap,Z=k&&!!y.clearcoatRoughnessMap,dt=_t&&!!y.diffuseRoughnessMap,lt=rt&&!!y.iridescenceMap,vt=rt&&!!y.iridescenceThicknessMap,At=Lt&&!!y.sheenColorMap,ft=Lt&&!!y.sheenRoughnessMap,bt=!!y.specularMap,Dt=!!y.specularColorMap,Y=!!y.specularIntensityMap,Et=It&&!!y.transmissionMap,gt=It&&!!y.thicknessMap,Nt=!!y.gradientMap,Ft=!!y.alphaMap,Ut=y.alphaTest>0,Yt=!!y.alphaHash,oe=!!y.extensions,kt=ci;y.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(kt=i.toneMapping);let Jt=st?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,se={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:it,fragmentShader:K,defines:y.defines,customVertexShaderID:ht,customFragmentShaderID:Ct,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:V,batching:j,batchingColor:j&&T._colorsTexture!==null,instancing:w,instancingColor:w&&T.instanceColor!==null,instancingMorph:w&&T.morphTexture!==null,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:et,matcap:mt,envMap:Tt,envMapMode:Tt&&U.mapping,envMapPMREM:st,envMapMaxLod:st?Jt.length-1:null,envMapSize:st?Jt[0].width:null,aoMap:wt,lightMap:E,bumpMap:$,normalMap:ot,displacementMap:O,emissiveMap:q,normalMapObjectSpace:ot&&y.normalMapType===mf,normalMapTangentSpace:ot&&y.normalMapType===Na,packedNormalMap:ot&&y.normalMapType===Na&&Hx(y.normalMap.format),metalnessMap:at,roughnessMap:J,anisotropy:tt,anisotropyMap:yt,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:Z,diffuseRoughness:_t,diffuseRoughnessMap:dt,dispersion:Mt,retroreflection:Rt,iridescence:rt,iridescenceMap:lt,iridescenceThicknessMap:vt,sheen:Lt,sheenColorMap:At,sheenRoughnessMap:ft,specularMap:bt,specularColorMap:Dt,specularIntensityMap:Y,transmission:It,transmissionMap:Et,thicknessMap:gt,gradientMap:Nt,opaque:y.transparent===!1&&y.blending===dr&&y.alphaToCoverage===!1,alphaMap:Ft,alphaTest:Ut,alphaHash:Yt,combine:y.combine,mapUv:et&&g(y.map.channel),aoMapUv:wt&&g(y.aoMap.channel),lightMapUv:E&&g(y.lightMap.channel),bumpMapUv:$&&g(y.bumpMap.channel),normalMapUv:ot&&g(y.normalMap.channel),displacementMapUv:O&&g(y.displacementMap.channel),emissiveMapUv:q&&g(y.emissiveMap.channel),metalnessMapUv:at&&g(y.metalnessMap.channel),roughnessMapUv:J&&g(y.roughnessMap.channel),anisotropyMapUv:yt&&g(y.anisotropyMap.channel),clearcoatMapUv:L&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:A&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&g(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&g(y.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:At&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:ft&&g(y.sheenRoughnessMap.channel),specularMapUv:bt&&g(y.specularMap.channel),specularColorMapUv:Dt&&g(y.specularColorMap.channel),specularIntensityMapUv:Y&&g(y.specularIntensityMap.channel),transmissionMapUv:Et&&g(y.transmissionMap.channel),thicknessMapUv:gt&&g(y.thicknessMap.channel),alphaMapUv:Ft&&g(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ot||tt),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!I.attributes.uv&&(et||Ft),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&ot===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:Q,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:P.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:et&&y.map.isVideoTexture===!0&&ce.getTransfer(y.map.colorSpace)===pe,decodeVideoTextureEmissive:q&&y.emissiveMap.isVideoTexture===!0&&ce.getTransfer(y.emissiveMap.colorSpace)===pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Pn,flipSided:y.side===en,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:oe&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&y.extensions.multiDraw===!0||j)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function h(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)M.push(D),M.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(b(M,y),p(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function b(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function p(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let M=d[y.type],D;if(M){let C=ui[M];D=Pi.clone(C.uniforms)}else D=y.uniforms;return D}function v(y,M){let D=u.get(M);return D!==void 0?++D.usedTimes:(D=new Ox(i,M,y,s),l.push(D),u.set(M,D)),D}function x(y){if(--y.usedTimes===0){let M=l.indexOf(y);l[M]=l[l.length-1],l.pop(),u.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function R(){o.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:_,acquireProgram:v,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:R}}function Vx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Wx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Qf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function td(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function o(d,g,m,h,b,p){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:g,material:m,materialVariant:a(d),groupOrder:h,renderOrder:d.renderOrder,z:b,group:p},i[t]=_):(_.id=d.id,_.object=d,_.geometry=g,_.material=m,_.materialVariant=a(d),_.groupOrder=h,_.renderOrder=d.renderOrder,_.z=b,_.group=p),t++,_}function c(d,g,m,h,b,p,_){_.reversedDepth===!0&&(b=-b);let v=o(d,g,m,h,b,p);m.transmission>0?n.push(v):m.transparent===!0?s.push(v):e.push(v)}function l(d,g,m,h,b,p){let _=o(d,g,m,h,b,p);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function u(d,g){e.length>1&&e.sort(d||Wx),n.length>1&&n.sort(g||Qf),s.length>1&&s.sort(g||Qf)}function f(){for(let d=t,g=i.length;d<g;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function qx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new td,i.set(n,[a])):s>=r.length?(a=new td,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Wt};break;case"SpotLight":e={position:new W,direction:new W,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Yx=0;function Kx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Jx(i){let t=new Xx,e=jx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let s=new W,r=new ae,a=new ae;function o(l){let u=0,f=0,d=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let g=0,m=0,h=0,b=0,p=0,_=0,v=0,x=0,S=0,R=0,y=0,M=0,D=0,C=0;l.sort(Kx);for(let P=0,F=l.length;P<F;P++){let I=l[P],B=I.color,G=I.intensity,U=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Zi?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=B.r*G,f+=B.g*G,d+=B.b*G;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],G);C++}else if(I.isSunLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,H=e.get(I);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=H,n.sunShadowMap[m]=z;let Q=X.getViewportCount();for(let it=0;it<Q;it++)n.sunShadowMatrix[h+it]=X.getMatrix(it),n.sunShadowCascade[h+it]=X._cascadeData[it];h+=Q,m++}n.sun[g]=V,g++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,H=e.get(I);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.directionalShadow[b]=H,n.directionalShadowMap[b]=z,n.directionalShadowMatrix[b]=I.shadow.matrix,S++}n.directional[b]=V,b++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(B).multiplyScalar(G),V.distance=U,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[_]=V;let X=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,X.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[_]=X.matrix,I.castShadow){let H=e.get(I);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=z,y++}_++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(B).multiplyScalar(G),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[v]=V,v++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let X=I.shadow,H=e.get(I);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,H.shadowCameraNear=X.camera.near,H.shadowCameraFar=X.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=I.shadow.matrix,R++}n.point[p]=V,p++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(G),V.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[x]=V,x++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let T=n.hash;(T.sunLength!==g||T.directionalLength!==b||T.pointLength!==p||T.spotLength!==_||T.rectAreaLength!==v||T.hemiLength!==x||T.numSunShadows!==m||T.numDirectionalShadows!==S||T.numPointShadows!==R||T.numSpotShadows!==y||T.numSpotMaps!==M||T.numLightProbes!==C)&&(n.sun.length=g,n.directional.length=b,n.spot.length=_,n.rectArea.length=v,n.point.length=p,n.hemi.length=x,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=h,n.sunShadowCascade.length=h,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=C,T.sunLength=g,T.directionalLength=b,T.pointLength=p,T.spotLength=_,T.rectAreaLength=v,T.hemiLength=x,T.numSunShadows=m,T.numDirectionalShadows=S,T.numPointShadows=R,T.numSpotShadows=y,T.numSpotMaps=M,T.numLightProbes=C,n.version=Yx++)}function c(l,u){let f=0,d=0,g=0,m=0,h=0,b=0,p=u.matrixWorldInverse;for(let _=0,v=l.length;_<v;_++){let x=l[_];if(x.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(p),f++}else if(x.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),d++}else if(x.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(x.isRectAreaLight){let S=n.rectArea[h];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),h++}else if(x.isPointLight){let S=n.point[g];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(p),g++}else if(x.isHemisphereLight){let S=n.hemi[b];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(p),b++}}}return{setup:o,setupView:c,state:n}}function ed(i){let t=new Jx(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function c(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Zx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ed(i),t.set(s,[o])):r>=a.length?(o=new ed(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var $x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,t_=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],e_=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],nd=new ae,ka=new W,nh=new W;function n_(i,t,e){let n=new Zn,s=new Pt,r=new Pt,a=new Ee,o=new cr,c=new rl,l={},u=e.maxTextureSize,f={[Ki]:en,[en]:Ki,[Pn]:Pn},d=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:$x,fragmentShader:Qx}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let m=new ie;m.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Ce(m,d),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xs;let p=this.type;this.render=function(R,y,M){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||R.length===0)return;this.type===qu&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xs);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ri),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=p!==this.type;F&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(B=>B.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,B=R.length;I<B;I++){let G=R[I],U=G.shadow;if(U===void 0){Zt("WebGLShadowMap:",G,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let z=U.getFrameExtents();s.multiply(z),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,U.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=V,U.map===null||F===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===fr){if(G.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Oe(s.x,s.y,{format:Zi,type:nn,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),U.map.texture.name=G.name+".shadowMap",U.map.depthTexture=new Ti(s.x,s.y,zn),U.map.depthTexture.name=G.name+".shadowMapDepth",U.map.depthTexture.format=Si,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ye,U.map.depthTexture.magFilter=Ye}else G.isPointLight?(U.map=new Oa(s.x),U.map.depthTexture=new ta(s.x,ti)):(U.map=new Oe(s.x,s.y),U.map.depthTexture=new Ti(s.x,s.y,ti)),U.map.depthTexture.name=G.name+".shadowMap",U.map.depthTexture.format=Si,this.type===xs?(U.map.depthTexture.compareFunction=V?B0:k0,U.map.depthTexture.minFilter=Fe,U.map.depthTexture.magFilter=Fe):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ye,U.map.depthTexture.magFilter=Ye);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let X=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();G.isPointLight!==!0&&U.updateMatrices(G,M);let H=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let Q=0;Q<X;Q++){let it=U.getCamera(Q);if(G.isPointLight){let K=U.camera,ht=U.matrix,Ct=G.distance||K.far;Ct!==K.far&&(K.far=Ct,K.updateProjectionMatrix()),ka.setFromMatrixPosition(G.matrixWorld),K.position.copy(ka),nh.copy(K.position),nh.add(t_[Q]),K.up.copy(e_[Q]),K.lookAt(nh),K.updateMatrixWorld(),ht.makeTranslation(-ka.x,-ka.y,-ka.z),nd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),U._frustum.setFromProjectionMatrix(nd,K.coordinateSystem,K.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(U.map),i.clear());let K=U.getViewport(Q);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),P.viewport(a)}n=U.getFrustum(Q),x(y,M,it,G,H,this.type)}U.isPointLightShadow!==!0&&this.type===fr&&_(U,M),U.needsUpdate=!1}p=this.type,b.needsUpdate=!1,i.setRenderTarget(D,C,T)};function _(R,y){let M=t.update(h);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,g.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),R.mapPass===null?R.mapPass=new Oe(s.x,s.y,{format:Zi,type:nn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(y,null,M,d,h,null),g.uniforms.shadow_pass.value=R.mapPass.texture,g.uniforms.resolution.value.set(R.map.width,R.map.height),g.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(y,null,M,g,h,null)}function v(R,y,M,D){let C=null,T=M.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(T!==void 0)C=T;else if(C=M.isPointLight===!0?c:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let P=C.uuid,F=y.uuid,I=l[P];I===void 0&&(I={},l[P]=I);let B=I[F];B===void 0&&(B=C.clone(),I[F]=B,y.addEventListener("dispose",S)),C=B}if(C.visible=y.visible,C.wireframe=y.wireframe,D===fr?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:f[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=i.properties.get(C);P.light=M}return C}function x(R,y,M,D,C,T){if(R.visible===!1)return;if(R.layers.test(C)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&T===fr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,R.matrixWorld);let I=t.update(R),B=R.material;if(Array.isArray(B)){let G=I.groups;for(let U=0,z=G.length;U<z;U++){let V=G[U],X=B[V.materialIndex];if(X&&X.visible){let H=v(R,X,D,T);R.onBeforeShadow(i,R,y,M,I,H,V),i.renderBufferDirect(M,null,I,H,R,V),R.onAfterShadow(i,R,y,M,I,H,V)}}}else if(B.visible){let G=v(R,B,D,T);R.onBeforeShadow(i,R,y,M,I,G,null),i.renderBufferDirect(M,null,I,G,R,null),R.onAfterShadow(i,R,y,M,I,G,null)}}let F=R.children;for(let I=0,B=F.length;I<B;I++)x(F[I],y,M,D,C,T)}function S(R){R.target.removeEventListener("dispose",S);for(let M in l){let D=l[M],C=R.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function i_(i,t){function e(){let Y=!1,Et=new Ee,gt=null,Nt=new Ee(0,0,0,0);return{setMask:function(Ft){gt!==Ft&&!Y&&(i.colorMask(Ft,Ft,Ft,Ft),gt=Ft)},setLocked:function(Ft){Y=Ft},setClear:function(Ft,Ut,Yt,oe,kt){kt===!0&&(Ft*=oe,Ut*=oe,Yt*=oe),Et.set(Ft,Ut,Yt,oe),Nt.equals(Et)===!1&&(i.clearColor(Ft,Ut,Yt,oe),Nt.copy(Et))},reset:function(){Y=!1,gt=null,Nt.set(-1,0,0,0)}}}function n(){let Y=!1,Et=!1,gt=null,Nt=null,Ft=null;return{setReversed:function(Ut){if(Et!==Ut){let Yt=t.get("EXT_clip_control");Ut?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),Et=Ut;let oe=Ft;Ft=null,this.setClear(oe)}},getReversed:function(){return Et},setTest:function(Ut){Ut?xt(i.DEPTH_TEST):w(i.DEPTH_TEST)},setMask:function(Ut){gt!==Ut&&!Y&&(i.depthMask(Ut),gt=Ut)},setFunc:function(Ut){if(Et&&(Ut=Ef[Ut]),Nt!==Ut){switch(Ut){case Uo:i.depthFunc(i.NEVER);break;case ko:i.depthFunc(i.ALWAYS);break;case Bo:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case Oo:i.depthFunc(i.EQUAL);break;case zo:i.depthFunc(i.GEQUAL);break;case Ho:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Nt=Ut}},setLocked:function(Ut){Y=Ut},setClear:function(Ut){Ft!==Ut&&(Ft=Ut,Et&&(Ut=1-Ut),i.clearDepth(Ut))},reset:function(){Y=!1,gt=null,Nt=null,Ft=null,Et=!1}}}function s(){let Y=!1,Et=null,gt=null,Nt=null,Ft=null,Ut=null,Yt=null,oe=null,kt=null;return{setTest:function(Jt){Y||(Jt?xt(i.STENCIL_TEST):w(i.STENCIL_TEST))},setMask:function(Jt){Et!==Jt&&!Y&&(i.stencilMask(Jt),Et=Jt)},setFunc:function(Jt,se,zt){(gt!==Jt||Nt!==se||Ft!==zt)&&(i.stencilFunc(Jt,se,zt),gt=Jt,Nt=se,Ft=zt)},setOp:function(Jt,se,zt){(Ut!==Jt||Yt!==se||oe!==zt)&&(i.stencilOp(Jt,se,zt),Ut=Jt,Yt=se,oe=zt)},setLocked:function(Jt){Y=Jt},setClear:function(Jt){kt!==Jt&&(i.clearStencil(Jt),kt=Jt)},reset:function(){Y=!1,Et=null,gt=null,Nt=null,Ft=null,Ut=null,Yt=null,oe=null,kt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,u={},f={},d={},g=new WeakMap,m=[],h=null,b=!1,p=null,_=null,v=null,x=null,S=null,R=null,y=null,M=new Wt(0,0,0),D=0,C=!1,T=null,P=null,F=null,I=null,B=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=z>=1):V.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=z>=2);let X=null,H={},Q=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),K=new Ee().fromArray(Q),ht=new Ee().fromArray(it);function Ct(Y,Et,gt,Nt){let Ft=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(Y,Ut),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<gt;Yt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,Nt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(Et+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return Ut}let ct={};ct[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(js),$(!1),ot(w0),xt(i.CULL_FACE),wt(Ri);function xt(Y){u[Y]!==!0&&(i.enable(Y),u[Y]=!0)}function w(Y){u[Y]!==!1&&(i.disable(Y),u[Y]=!1)}function j(Y,Et){return d[Y]!==Et?(i.bindFramebuffer(Y,Et),d[Y]=Et,Y===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Et),Y===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function et(Y,Et){let gt=m,Nt=!1;if(Y){gt=g.get(Et),gt===void 0&&(gt=[],g.set(Et,gt));let Ft=Y.textures;if(gt.length!==Ft.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,Yt=Ft.length;Ut<Yt;Ut++)gt[Ut]=i.COLOR_ATTACHMENT0+Ut;gt.length=Ft.length,Nt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,Nt=!0);Nt&&i.drawBuffers(gt)}function mt(Y){return h!==Y?(i.useProgram(Y),h=Y,!0):!1}let Tt={[_s]:i.FUNC_ADD,[ju]:i.FUNC_SUBTRACT,[Yu]:i.FUNC_REVERSE_SUBTRACT};Tt[Ku]=i.MIN,Tt[Ju]=i.MAX;let st={[Zu]:i.ZERO,[$u]:i.ONE,[Qu]:i.SRC_COLOR,[A0]:i.SRC_ALPHA,[af]:i.SRC_ALPHA_SATURATE,[sf]:i.DST_COLOR,[ef]:i.DST_ALPHA,[tf]:i.ONE_MINUS_SRC_COLOR,[R0]:i.ONE_MINUS_SRC_ALPHA,[rf]:i.ONE_MINUS_DST_COLOR,[nf]:i.ONE_MINUS_DST_ALPHA,[of]:i.CONSTANT_COLOR,[lf]:i.ONE_MINUS_CONSTANT_COLOR,[cf]:i.CONSTANT_ALPHA,[hf]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(Y,Et,gt,Nt,Ft,Ut,Yt,oe,kt,Jt){if(Y===Ri){b===!0&&(w(i.BLEND),b=!1);return}if(b===!1&&(xt(i.BLEND),b=!0),Y!==Xu){if(Y!==p||Jt!==C){if((_!==_s||S!==_s)&&(i.blendEquation(i.FUNC_ADD),_=_s,S=_s),Jt)switch(Y){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.ONE,i.ONE);break;case T0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case E0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",Y);break}else switch(Y){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case T0:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case E0:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",Y);break}v=null,x=null,R=null,y=null,M.set(0,0,0),D=0,p=Y,C=Jt}return}Ft=Ft||Et,Ut=Ut||gt,Yt=Yt||Nt,(Et!==_||Ft!==S)&&(i.blendEquationSeparate(Tt[Et],Tt[Ft]),_=Et,S=Ft),(gt!==v||Nt!==x||Ut!==R||Yt!==y)&&(i.blendFuncSeparate(st[gt],st[Nt],st[Ut],st[Yt]),v=gt,x=Nt,R=Ut,y=Yt),(oe.equals(M)===!1||kt!==D)&&(i.blendColor(oe.r,oe.g,oe.b,kt),M.copy(oe),D=kt),p=Y,C=!1}function E(Y,Et){Y.side===Pn?w(i.CULL_FACE):xt(i.CULL_FACE);let gt=Y.side===en;Et&&(gt=!gt),$(gt),Y.blending===dr&&Y.transparent===!1?wt(Ri):wt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Nt=Y.stencilWrite;o.setTest(Nt),Nt&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),q(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):w(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(Y){T!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),T=Y)}function ot(Y){Y!==Vu?(xt(i.CULL_FACE),Y!==P&&(Y===w0?i.cullFace(i.BACK):Y===Wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):w(i.CULL_FACE),P=Y}function O(Y){Y!==F&&(U&&i.lineWidth(Y),F=Y)}function q(Y,Et,gt){Y?(xt(i.POLYGON_OFFSET_FILL),(I!==Et||B!==gt)&&(I=Et,B=gt,a.getReversed()&&(Et=-Et,gt=-gt),i.polygonOffset(Et,gt))):w(i.POLYGON_OFFSET_FILL)}function at(Y){Y?xt(i.SCISSOR_TEST):w(i.SCISSOR_TEST)}function J(Y){Y===void 0&&(Y=i.TEXTURE0+G-1),X!==Y&&(i.activeTexture(Y),X=Y)}function tt(Y,Et,gt){gt===void 0&&(X===null?gt=i.TEXTURE0+G-1:gt=X);let Nt=H[gt];Nt===void 0&&(Nt={type:void 0,texture:void 0},H[gt]=Nt),(Nt.type!==Y||Nt.texture!==Et)&&(X!==gt&&(i.activeTexture(gt),X=gt),i.bindTexture(Y,Et||ct[Y]),Nt.type=Y,Nt.texture=Et)}function k(){let Y=H[X];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function _t(){try{i.compressedTexImage2D(...arguments)}catch(Y){Qt("WebGLState:",Y)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(Y){Qt("WebGLState:",Y)}}function Rt(){try{i.texSubImage2D(...arguments)}catch(Y){Qt("WebGLState:",Y)}}function rt(){try{i.texSubImage3D(...arguments)}catch(Y){Qt("WebGLState:",Y)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){Qt("WebGLState:",Y)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){Qt("WebGLState:",Y)}}function yt(){try{i.texStorage2D(...arguments)}catch(Y){Qt("WebGLState:",Y)}}function L(){try{i.texStorage3D(...arguments)}catch(Y){Qt("WebGLState:",Y)}}function A(){try{i.texImage2D(...arguments)}catch(Y){Qt("WebGLState:",Y)}}function Z(){try{i.texImage3D(...arguments)}catch(Y){Qt("WebGLState:",Y)}}function dt(Y){return f[Y]!==void 0?f[Y]:i.getParameter(Y)}function lt(Y,Et){f[Y]!==Et&&(i.pixelStorei(Y,Et),f[Y]=Et)}function vt(Y){K.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),K.copy(Y))}function At(Y){ht.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),ht.copy(Y))}function ft(Y,Et){let gt=l.get(Et);gt===void 0&&(gt=new WeakMap,l.set(Et,gt));let Nt=gt.get(Y);Nt===void 0&&(Nt=i.getUniformBlockIndex(Et,Y.name),i.uniformBlockBinding(Et,Nt,Nt),gt.set(Y,Nt))}function bt(Y,Et,gt){let Ft=l.get(Et).get(Y);c[Ft]!==gt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ft,gt),c[Ft]=gt)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},X=null,H={},d={},c={},g=new WeakMap,m=[],h=null,b=!1,p=null,_=null,v=null,x=null,S=null,R=null,y=null,M=new Wt(0,0,0),D=0,C=!1,T=null,P=null,F=null,I=null,B=null,K.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:w,bindFramebuffer:j,drawBuffers:et,useProgram:mt,setBlending:wt,setMaterial:E,setFlipSided:$,setCullFace:ot,setLineWidth:O,setPolygonOffset:q,setScissorTest:at,activeTexture:J,bindTexture:tt,unbindTexture:k,compressedTexImage2D:_t,compressedTexImage3D:Mt,texImage2D:A,texImage3D:Z,pixelStorei:lt,getParameter:dt,updateUBOMapping:ft,uniformBlockBinding:bt,texStorage2D:yt,texStorage3D:L,texSubImage2D:Rt,texSubImage3D:rt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:It,scissor:vt,viewport:At,reset:Dt}}function s_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pt,u=new WeakMap,f=new Set,d,g=new WeakMap,m=new Set,h=new FinalizationRegistry(L=>m.delete(L)),b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,A){return b?new OffscreenCanvas(L,A):Ks("canvas")}function _(L,A,Z){let dt=1,lt=yt(L);if((lt.width>Z||lt.height>Z)&&(dt=Z/Math.max(lt.width,lt.height)),dt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let vt=Math.floor(dt*lt.width),At=Math.floor(dt*lt.height);d===void 0&&(d=p(vt,At));let ft=A?p(vt,At):d;return ft.width=vt,ft.height=At,ft.getContext("2d").drawImage(L,0,0,vt,At),Zt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+vt+"x"+At+")."),ft}else return"data"in L&&Zt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),L;return L}function v(L){return L.generateMipmaps}function x(L){i.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(L,A,Z,dt,lt,vt=!1){if(L!==null){if(i[L]!==void 0)return i[L];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let At;dt&&(At=t.get("EXT_texture_norm16"),At||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=A;if(A===i.RED&&(Z===i.FLOAT&&(ft=i.R32F),Z===i.HALF_FLOAT&&(ft=i.R16F),Z===i.UNSIGNED_BYTE&&(ft=i.R8),Z===i.UNSIGNED_SHORT&&At&&(ft=At.R16_EXT),Z===i.SHORT&&At&&(ft=At.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ft=i.R8UI),Z===i.UNSIGNED_SHORT&&(ft=i.R16UI),Z===i.UNSIGNED_INT&&(ft=i.R32UI),Z===i.BYTE&&(ft=i.R8I),Z===i.SHORT&&(ft=i.R16I),Z===i.INT&&(ft=i.R32I)),A===i.RG&&(Z===i.FLOAT&&(ft=i.RG32F),Z===i.HALF_FLOAT&&(ft=i.RG16F),Z===i.UNSIGNED_BYTE&&(ft=i.RG8),Z===i.UNSIGNED_SHORT&&At&&(ft=At.RG16_EXT),Z===i.SHORT&&At&&(ft=At.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ft=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ft=i.RG16UI),Z===i.UNSIGNED_INT&&(ft=i.RG32UI),Z===i.BYTE&&(ft=i.RG8I),Z===i.SHORT&&(ft=i.RG16I),Z===i.INT&&(ft=i.RG32I)),A===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),Z===i.UNSIGNED_INT&&(ft=i.RGB32UI),Z===i.BYTE&&(ft=i.RGB8I),Z===i.SHORT&&(ft=i.RGB16I),Z===i.INT&&(ft=i.RGB32I)),A===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ft=i.RGBA32UI),Z===i.BYTE&&(ft=i.RGBA8I),Z===i.SHORT&&(ft=i.RGBA16I),Z===i.INT&&(ft=i.RGBA32I)),A===i.RGB&&(Z===i.UNSIGNED_SHORT&&At&&(ft=At.RGB16_EXT),Z===i.SHORT&&At&&(ft=At.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),A===i.RGBA){let bt=vt?Xr:ce.getTransfer(lt);Z===i.FLOAT&&(ft=i.RGBA32F),Z===i.HALF_FLOAT&&(ft=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ft=bt===pe?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&At&&(ft=At.RGBA16_EXT),Z===i.SHORT&&At&&(ft=At.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function y(L,A){let Z;return L?A===null||A===ti||A===Ms?Z=i.DEPTH24_STENCIL8:A===zn?Z=i.DEPTH32F_STENCIL8:A===mr&&(Z=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ti||A===Ms?Z=i.DEPTH_COMPONENT24:A===zn?Z=i.DEPTH_COMPONENT32F:A===mr&&(Z=i.DEPTH_COMPONENT16),Z}function M(L,A){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ye&&L.minFilter!==Fe?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function D(L){let A=new WeakRef(L);n.get(L).__ref=A,m.add(A),h.register(L,A,A)}function C(L){let A=n.get(L).__ref;A!==void 0&&(m.delete(A),h.unregister(A))}function T(L){F(L.target)}function P(L){I(L.target)}function F(L){L.removeEventListener("dispose",T),C(L),G(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&f.delete(L)}function I(L){L.removeEventListener("dispose",P),C(L),z(L)}function B(){for(let L of m){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):F(A))}m.clear(),f.clear()}function G(L){let A=n.get(L);if(A.__webglInit===void 0)return;let Z=L.source,dt=g.get(Z);if(dt){let lt=dt[A.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&U(L),Object.keys(dt).length===0&&g.delete(Z)}n.remove(L)}function U(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let Z=L.source,dt=g.get(Z);delete dt[A.__cacheKey],a.memory.textures--}function z(L){let A=n.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Z=L.depthTexture;if(Z&&Z.renderTarget===L&&F(Z),L.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(A.__webglFramebuffer[lt]))for(let vt=0;vt<A.__webglFramebuffer[lt].length;vt++)i.deleteFramebuffer(A.__webglFramebuffer[lt][vt]);else i.deleteFramebuffer(A.__webglFramebuffer[lt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[lt])}else{if(Array.isArray(A.__webglFramebuffer))for(let lt=0;lt<A.__webglFramebuffer.length;lt++)i.deleteFramebuffer(A.__webglFramebuffer[lt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let lt=0;lt<A.__webglColorRenderbuffer.length;lt++)A.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[lt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let dt=L.textures;for(let lt=0,vt=dt.length;lt<vt;lt++){let At=n.get(dt[lt]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),a.memory.textures--),n.remove(dt[lt])}n.remove(L)}let V=0;function X(){V=0}function H(){return V}function Q(L){V=L}function it(){let L=V;return L>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,L}function K(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function ht(L,A){let Z=n.get(L);if(L.isVideoTexture&&Lt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let dt=L.image;if(dt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{E(Z,L,A);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+A)}function Ct(L,A){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){E(Z,L,A);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+A)}function ct(L,A){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){E(Z,L,A);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+A)}function xt(L,A){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){$(Z,L,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+A)}let w={[Wi]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},j={[Ye]:i.NEAREST,[df]:i.NEAREST_MIPMAP_NEAREST,[Ra]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[yl]:i.LINEAR_MIPMAP_NEAREST,[bn]:i.LINEAR_MIPMAP_LINEAR},et={[bf]:i.NEVER,[O0]:i.ALWAYS,[xf]:i.LESS,[k0]:i.LEQUAL,[_f]:i.EQUAL,[B0]:i.GEQUAL,[vf]:i.GREATER,[yf]:i.NOTEQUAL};function mt(L,A){if(A.type===zn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Fe||A.magFilter===yl||A.magFilter===Ra||A.magFilter===bn||A.minFilter===Fe||A.minFilter===yl||A.minFilter===Ra||A.minFilter===bn)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,w[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,w[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,w[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,j[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,j[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,et[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ye||A.minFilter!==Ra&&A.minFilter!==bn||A.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Tt(L,A){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",T),D(A));let dt=A.source,lt=g.get(dt);lt===void 0&&(lt={},g.set(dt,lt));let vt=K(A);if(vt!==L.__cacheKey){lt[vt]===void 0&&(lt[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),lt[vt].usedTimes++;let At=lt[L.__cacheKey];At!==void 0&&(lt[L.__cacheKey].usedTimes--,At.usedTimes===0&&U(A)),L.__cacheKey=vt,L.__webglTexture=lt[vt].texture}return Z}function st(L,A,Z){return Math.floor(Math.floor(L/Z)/A)}function wt(L,A,Z,dt){let vt=L.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Z,dt,A.data);else{vt.sort((Y,Et)=>Y.start-Et.start);let At=0;for(let Y=1;Y<vt.length;Y++){let Et=vt[At],gt=vt[Y],Nt=Et.start+Et.count,Ft=st(gt.start,A.width,4),Ut=st(Et.start,A.width,4);gt.start<=Nt+1&&Ft===Ut&&st(gt.start+gt.count-1,A.width,4)===Ft?Et.count=Math.max(Et.count,gt.start+gt.count-Et.start):(++At,vt[At]=gt)}vt.length=At+1;let ft=e.getParameter(i.UNPACK_ROW_LENGTH),bt=e.getParameter(i.UNPACK_SKIP_PIXELS),Dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Y=0,Et=vt.length;Y<Et;Y++){let gt=vt[Y],Nt=Math.floor(gt.start/4),Ft=Math.ceil(gt.count/4),Ut=Nt%A.width,Yt=Math.floor(Nt/A.width),oe=Ft,kt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(i.TEXTURE_2D,0,Ut,Yt,oe,kt,Z,dt,A.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ft),e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function E(L,A,Z){let dt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(dt=i.TEXTURE_3D);let lt=Tt(L,A),vt=A.source;e.bindTexture(dt,L.__webglTexture,i.TEXTURE0+Z);let At=n.get(vt);if(vt.version!==At.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let kt=ce.getPrimaries(ce.workingColorSpace),Jt=A.colorSpace===ei?null:ce.getPrimaries(A.colorSpace),se=A.colorSpace===ei||kt===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let bt=_(A.image,!1,s.maxTextureSize);bt=It(A,bt);let Dt=r.convert(A.format,A.colorSpace),Y=r.convert(A.type),Et=R(A.internalFormat,Dt,Y,A.normalized,A.colorSpace,A.isVideoTexture);mt(dt,A);let gt,Nt=A.mipmaps,Ft=A.isVideoTexture!==!0,Ut=At.__version===void 0||lt===!0,Yt=vt.dataReady,oe=M(A,bt);if(A.isDepthTexture)Et=y(A.format===Ci,A.type),Ut&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,Et,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,Et,bt.width,bt.height,0,Dt,Y,null));else if(A.isDataTexture)if(Nt.length>0){Ft&&Ut&&e.texStorage2D(i.TEXTURE_2D,oe,Et,Nt[0].width,Nt[0].height);for(let kt=0,Jt=Nt.length;kt<Jt;kt++)gt=Nt[kt],Ft?Yt&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,gt.width,gt.height,Dt,Y,gt.data):e.texImage2D(i.TEXTURE_2D,kt,Et,gt.width,gt.height,0,Dt,Y,gt.data);A.generateMipmaps=!1}else Ft?(Ut&&e.texStorage2D(i.TEXTURE_2D,oe,Et,bt.width,bt.height),Yt&&wt(A,bt,Dt,Y)):e.texImage2D(i.TEXTURE_2D,0,Et,bt.width,bt.height,0,Dt,Y,bt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ft&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,Et,Nt[0].width,Nt[0].height,bt.depth);for(let kt=0,Jt=Nt.length;kt<Jt;kt++)if(gt=Nt[kt],A.format!==sn)if(Dt!==null)if(Ft){if(Yt)if(A.layerUpdates.size>0){let se=K0(gt.width,gt.height,A.format,A.type);for(let zt of A.layerUpdates){let Me=gt.data.subarray(zt*se/gt.data.BYTES_PER_ELEMENT,(zt+1)*se/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,zt,gt.width,gt.height,1,Dt,Me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,0,gt.width,gt.height,bt.depth,Dt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,kt,Et,gt.width,gt.height,bt.depth,0,gt.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?Yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,0,gt.width,gt.height,bt.depth,Dt,Y,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,kt,Et,gt.width,gt.height,bt.depth,0,Dt,Y,gt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ft&&Ut&&e.texStorage2D(i.TEXTURE_2D,oe,Et,Nt[0].width,Nt[0].height);for(let kt=0,Jt=Nt.length;kt<Jt;kt++)gt=Nt[kt],A.format!==sn?Dt!==null?Ft?Yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,kt,0,0,gt.width,gt.height,Dt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,kt,Et,gt.width,gt.height,0,gt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?Yt&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,gt.width,gt.height,Dt,Y,gt.data):e.texImage2D(i.TEXTURE_2D,kt,Et,gt.width,gt.height,0,Dt,Y,gt.data)}else if(A.isDataArrayTexture)if(Ft){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,Et,bt.width,bt.height,bt.depth),Yt)if(A.layerUpdates.size>0){let kt=K0(bt.width,bt.height,A.format,A.type);for(let Jt of A.layerUpdates){let se=bt.data.subarray(Jt*kt/bt.data.BYTES_PER_ELEMENT,(Jt+1)*kt/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,bt.width,bt.height,1,Dt,Y,se)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Dt,Y,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,bt.width,bt.height,bt.depth,0,Dt,Y,bt.data);else if(A.isData3DTexture)Ft?(Ut&&e.texStorage3D(i.TEXTURE_3D,oe,Et,bt.width,bt.height,bt.depth),Yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Dt,Y,bt.data)):e.texImage3D(i.TEXTURE_3D,0,Et,bt.width,bt.height,bt.depth,0,Dt,Y,bt.data);else if(A.isFramebufferTexture){if(Ut)if(Ft)e.texStorage2D(i.TEXTURE_2D,oe,Et,bt.width,bt.height);else{let kt=bt.width,Jt=bt.height;for(let se=0;se<oe;se++)e.texImage2D(i.TEXTURE_2D,se,Et,kt,Jt,0,Dt,Y,null),kt>>=1,Jt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let kt=i.canvas;if(kt.hasAttribute("layoutsubtree")||kt.setAttribute("layoutsubtree","true"),bt.parentNode!==kt){kt.appendChild(bt),f.add(A),kt.onpaint=Jt=>{let se=Jt.changedElements;for(let zt of f)se.includes(zt.image)&&(zt.needsUpdate=!0)},kt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,bt);else{let se=i.RGBA,zt=i.RGBA,Me=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,se,zt,Me,bt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Nt.length>0){if(Ft&&Ut){let kt=yt(Nt[0]);e.texStorage2D(i.TEXTURE_2D,oe,Et,kt.width,kt.height)}for(let kt=0,Jt=Nt.length;kt<Jt;kt++)gt=Nt[kt],Ft?Yt&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,Dt,Y,gt):e.texImage2D(i.TEXTURE_2D,kt,Et,Dt,Y,gt);A.generateMipmaps=!1}else if(Ft){if(Ut){let kt=yt(bt);e.texStorage2D(i.TEXTURE_2D,oe,Et,kt.width,kt.height)}Yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Y,bt)}else e.texImage2D(i.TEXTURE_2D,0,Et,Dt,Y,bt);v(A)&&A.mipmapsAutoUpdate===!0&&x(dt),At.__version=vt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function $(L,A,Z){if(A.image.length!==6)return;let dt=Tt(L,A),lt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Z);let vt=n.get(lt);if(lt.version!==vt.__version||dt===!0){e.activeTexture(i.TEXTURE0+Z);let At=ce.getPrimaries(ce.workingColorSpace),ft=A.colorSpace===ei?null:ce.getPrimaries(A.colorSpace),bt=A.colorSpace===ei||At===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Dt=A.isCompressedTexture||A.image[0].isCompressedTexture,Y=A.image[0]&&A.image[0].isDataTexture,Et=[];for(let zt=0;zt<6;zt++)!Dt&&!Y?Et[zt]=_(A.image[zt],!0,s.maxCubemapSize):Et[zt]=Y?A.image[zt].image:A.image[zt],Et[zt]=It(A,Et[zt]);let gt=Et[0],Nt=r.convert(A.format,A.colorSpace),Ft=r.convert(A.type),Ut=R(A.internalFormat,Nt,Ft,A.normalized,A.colorSpace),Yt=A.isVideoTexture!==!0,oe=vt.__version===void 0||dt===!0,kt=lt.dataReady,Jt=M(A,gt);mt(i.TEXTURE_CUBE_MAP,A);let se;if(A.isDepthTexture){if(Ut=y(A.format===Ci,A.type),oe)if(Yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ut,gt.width,gt.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ut,gt.width,gt.height,0,Nt,Ft,null)}else if(Dt){Yt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Ut,gt.width,gt.height);for(let zt=0;zt<6;zt++){se=Et[zt].mipmaps;for(let Me=0;Me<se.length;Me++){let qe=se[Me];A.format!==sn?Nt!==null?Yt?kt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Me,0,0,qe.width,qe.height,Nt,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Me,Ut,qe.width,qe.height,0,qe.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Me,0,0,qe.width,qe.height,Nt,Ft,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Me,Ut,qe.width,qe.height,0,Nt,Ft,qe.data)}}}else{if(se=A.mipmaps,Yt&&oe){se.length>0&&Jt++;let zt=yt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Ut,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(Y){Yt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,Et[zt].width,Et[zt].height,Nt,Ft,Et[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ut,Et[zt].width,Et[zt].height,0,Nt,Ft,Et[zt].data);for(let Me=0;Me<se.length;Me++){let Ni=se[Me].image[zt].image;Yt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Me+1,0,0,Ni.width,Ni.height,Nt,Ft,Ni.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Me+1,Ut,Ni.width,Ni.height,0,Nt,Ft,Ni.data)}}else{Yt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,Nt,Ft,Et[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ut,Nt,Ft,Et[zt]);for(let Me=0;Me<se.length;Me++){let qe=se[Me];Yt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Me+1,0,0,Nt,Ft,qe.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Me+1,Ut,Nt,Ft,qe.image[zt])}}}v(A)&&A.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),vt.__version=lt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ot(L,A,Z,dt,lt,vt){let At=r.convert(Z.format,Z.colorSpace),ft=r.convert(Z.type),bt=R(Z.internalFormat,At,ft,Z.normalized,Z.colorSpace),Dt=n.get(A),Y=n.get(Z);if(Y.__renderTarget=A,!Dt.__hasExternalTextures){let Et=Math.max(1,A.width>>vt),gt=Math.max(1,A.height>>vt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,vt,bt,Et,gt,A.depth,0,At,ft,null):e.texImage2D(lt,vt,bt,Et,gt,0,At,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),rt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,lt,Y.__webglTexture,0,Rt(A)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,lt,Y.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function O(L,A,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let dt=A.depthTexture,lt=dt&&dt.isDepthTexture?dt.type:null,vt=y(A.stencilBuffer,lt),At=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(A),vt,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(A),vt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,vt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,L)}else{let dt=A.textures;for(let lt=0;lt<dt.length;lt++){let vt=dt[lt],At=r.convert(vt.format,vt.colorSpace),ft=r.convert(vt.type),bt=R(vt.internalFormat,At,ft,vt.normalized,vt.colorSpace);rt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(A),bt,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(A),bt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,bt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function q(L,A,Z){let dt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(A.depthTexture);lt.__renderTarget=A;let vt=dt?A.depthTexture.image[0]:A.depthTexture.image;(!lt.__webglTexture||vt.width!==A.width||vt.height!==A.height)&&(vt.width=A.width,vt.height=A.height,A.depthTexture.needsUpdate=!0),dt?xt(A.depthTexture,0):ht(A.depthTexture,0);let At=lt.__webglTexture,ft=Rt(A),bt=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Dt=A.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Si)rt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,bt,At,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,bt,At,0);else if(A.depthTexture.format===Ci)rt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,bt,At,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,bt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(L){let A=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let dt=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),dt){let lt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,dt.removeEventListener("dispose",lt)};dt.addEventListener("dispose",lt),A.__depthDisposeCallback=lt}A.__boundDepthTexture=dt}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(Z)for(let dt=0;dt<6;dt++)q(A.__webglFramebuffer[dt],L,dt);else L.texture.mipmaps.length>0?q(A.__webglFramebuffer[0],L,0):q(A.__webglFramebuffer,L,0);else if(Z){A.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[dt]),A.__webglDepthbuffer[dt]===void 0)A.__webglDepthbuffer[dt]=i.createRenderbuffer(),O(A.__webglDepthbuffer[dt],L,!1);else{let lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=A.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,vt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),O(A.__webglDepthbuffer,L,!1);else{let lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(L,A,Z){let dt=n.get(L);A!==void 0&&ot(dt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&at(L)}function tt(L){let A=L.texture,Z=n.get(L),dt=n.get(A);L.addEventListener("dispose",P),D(L);let lt=L.textures,vt=L.isWebGLCubeRenderTarget===!0,At=lt.length>1;if(At||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=A.version,a.memory.textures++),vt){Z.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(A.mipmaps.length>0){Z.__webglFramebuffer[ft]=[];for(let bt=0;bt<A.mipmaps.length;bt++)Z.__webglFramebuffer[ft][bt]=i.createFramebuffer()}else Z.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ft=0;ft<A.mipmaps.length;ft++)Z.__webglFramebuffer[ft]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(At)for(let ft=0,bt=lt.length;ft<bt;ft++){let Dt=n.get(lt[ft]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&rt(L)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ft=0;ft<lt.length;ft++){let bt=lt[ft];Z.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ft]);let Dt=r.convert(bt.format,bt.colorSpace),Y=r.convert(bt.type),Et=R(bt.internalFormat,Dt,Y,bt.normalized,bt.colorSpace,L.isXRRenderTarget===!0),gt=Rt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,Et,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),O(Z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),mt(i.TEXTURE_CUBE_MAP,A);for(let ft=0;ft<6;ft++)if(A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)ot(Z.__webglFramebuffer[ft][bt],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt);else ot(Z.__webglFramebuffer[ft],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);v(A)?x(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(At){for(let ft=0,bt=lt.length;ft<bt;ft++){let Dt=lt[ft],Y=n.get(Dt),Et=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Et=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,Y.__webglTexture),mt(Et,Dt),ot(Z.__webglFramebuffer,L,Dt,i.COLOR_ATTACHMENT0+ft,Et,0),v(Dt)&&x(Et)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ft=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,dt.__webglTexture),mt(ft,A),A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)ot(Z.__webglFramebuffer[bt],L,A,i.COLOR_ATTACHMENT0,ft,bt);else ot(Z.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,ft,0);v(A)?x(ft):A.mipmaps.length>0&&i.texParameteri(ft,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&at(L)}function k(L){let A=L.textures;for(let Z=0,dt=A.length;Z<dt;Z++){let lt=A[Z];if(v(lt)&&lt.mipmapsAutoUpdate===!0){let vt=S(L),At=n.get(lt).__webglTexture;e.bindTexture(vt,At),x(vt),e.unbindTexture()}}}let _t=[];function Mt(L){if(L.samples>0){if(rt(L)===!1){let A=L.textures,Z=L.width,dt=L.height,lt=i.COLOR_BUFFER_BIT,vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(L),ft=A.length>1;if(ft)for(let Dt=0;Dt<A.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Dt=0;Dt<A.length;Dt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Dt]);let Y=n.get(A[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,Z,dt,0,0,Z,dt,lt,i.NEAREST),c===!0&&(_t.length=0,_t.push(i.COLOR_ATTACHMENT0+Dt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&_t.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Dt=0;Dt<A.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Dt]);let Y=n.get(A[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,Y,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Rt(L){return Math.min(s.maxSamples,L.samples)}function rt(L){let A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Lt(L){let A=a.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function It(L,A){let Z=L.colorSpace,dt=L.format,lt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==qr&&Z!==ei&&(ce.getTransfer(Z)===pe?(dt!==sn||lt!==yn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",Z)),A}function yt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=it,this.resetTextureUnits=X,this.getTextureUnits=H,this.setTextureUnits=Q,this.setTexture2D=ht,this.setTexture2DArray=Ct,this.setTexture3D=ct,this.setTextureCube=xt,this.rebindTextures=J,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=rt,this.dispose=B}function r_(i,t){function e(n,s=ei){let r,a=ce.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===Sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===D0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===L0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===P0)return i.BYTE;if(n===I0)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===F0)return i.ALPHA;if(n===N0)return i.RGB;if(n===sn)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===Ss)return i.RED;if(n===Tl)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===El)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===Ca||n===Pa||n===Ia||n===Da)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rl||n===Cl||n===Pl||n===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===Ll||n===Fl||n===Nl||n===Ul||n===La||n===kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dl||n===Ll)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===La)return r.COMPRESSED_RG11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bl||n===Ol||n===zl||n===Hl||n===Gl||n===Vl||n===Wl||n===ql||n===Xl||n===jl||n===Yl||n===Kl||n===Jl||n===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Ql||n===tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===nc||n===Fa||n===ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var a_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:a_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hh=class extends Kn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,d=null,g=null,m=null,h=typeof XRWebGLBinding<"u",b=new ch,p={},_=e.getContextAttributes(),v=null,x=null,S=[],R=[],y=new Pt,M=null,D=null,C=new mn;C.viewport=new Ee;let T=new mn;T.viewport=new Ee;let P=[C,T],F=new gl,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ht=S[K];return ht===void 0&&(ht=new tr,S[K]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(K){let ht=S[K];return ht===void 0&&(ht=new tr,S[K]=ht),ht.getGripSpace()},this.getHand=function(K){let ht=S[K];return ht===void 0&&(ht=new tr,S[K]=ht),ht.getHandSpace()};function G(K){let ht=R.indexOf(K.inputSource);if(ht===-1)return;let Ct=S[ht];Ct!==void 0&&(Ct.update(K.inputSource,K.frame,l||a),Ct.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",z);for(let K=0;K<S.length;K++){let ht=R[K];ht!==null&&(R[K]=null,S[K].disconnect(ht))}I=null,B=null,b.reset();for(let K in p)delete p[K];if(t.setRenderTarget(v),g=null,d=null,f=null,s=null,x=null,it.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(y.width,y.height,!1),D!==null){let K=D.camera;K.fov=D.fov,K.zoom=D.zoom,K.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f===null&&h&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",U),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(y),h&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,ct=null,xt=null;_.depth&&(xt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=_.stencil?Ci:Si,ct=_.stencil?Ms:ti);let w={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(w),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Oe(d.textureWidth,d.textureHeight,{format:sn,type:yn,depthTexture:new Ti(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ct={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),x=new Oe(g.framebufferWidth,g.framebufferHeight,{format:sn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function z(K){for(let ht=0;ht<K.removed.length;ht++){let Ct=K.removed[ht],ct=R.indexOf(Ct);ct>=0&&(R[ct]=null,S[ct].disconnect(Ct))}for(let ht=0;ht<K.added.length;ht++){let Ct=K.added[ht],ct=R.indexOf(Ct);if(ct===-1){for(let w=0;w<S.length;w++)if(w>=R.length){R.push(Ct),ct=w;break}else if(R[w]===null){R[w]=Ct,ct=w;break}if(ct===-1)break}let xt=S[ct];xt&&xt.connect(Ct)}}function V(K,ht){ht===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ht.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ht=K.near,Ct=K.far;b.texture!==null&&(b.depthNear>0&&(ht=b.depthNear),b.depthFar>0&&(Ct=b.depthFar)),F.near=T.near=C.near=ht,F.far=T.far=C.far=Ct,(I!==F.near||B!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,B=F.far),F.layers.mask=K.layers.mask|6,C.layers.mask=F.layers.mask&-5,T.layers.mask=F.layers.mask&-3;let ct=K.parent,xt=F.cameras;V(F,ct);for(let w=0;w<xt.length;w++)V(xt[w],ct);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&K.isPerspectiveCamera&&(D={camera:K,fov:K.fov,zoom:K.zoom}),X(K,F,ct)};function X(K,ht,Ct){Ct===null?K.matrix.copy(ht.matrixWorld):(K.matrix.copy(Ct.matrixWorld),K.matrix.invert(),K.matrix.multiply(ht.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ht.projectionMatrix),K.projectionMatrixInverse.copy(ht.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Zs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&g===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=K)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(F)},this.getCameraTexture=function(K){return p[K]};let H=null;function Q(K,ht){if(u=ht.getViewerPose(l||a),m=ht,u!==null){let Ct=u.views;g!==null&&(t.setRenderTargetFramebuffer(x,g.framebuffer),t.setRenderTarget(x));let ct=!1;Ct.length!==F.cameras.length&&(F.cameras.length=0,ct=!0);for(let et=0;et<Ct.length;et++){let mt=Ct[et],Tt=null;if(g!==null)Tt=g.getViewport(mt);else{let wt=f.getViewSubImage(d,mt);Tt=wt.viewport,et===0&&(t.setRenderTargetTextures(x,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(x))}let st=P[et];st===void 0&&(st=new mn,st.layers.enable(et),st.viewport=new Ee,P[et]=st),st.matrix.fromArray(mt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(mt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),et===0&&(F.matrix.copy(st.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ct===!0&&F.cameras.push(st)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){f=n.getBinding();let et=f.getDepthInformation(Ct[0]);et&&et.isValid&&et.texture&&b.init(et,s.renderState)}if(xt&&xt.includes("camera-access")&&h){t.state.unbindTexture(),f=n.getBinding();for(let et=0;et<Ct.length;et++){let mt=Ct[et].camera;if(mt){let Tt=p[mt];Tt||(Tt=new ea,p[mt]=Tt);let st=f.getCameraImage(mt);Tt.sourceTexture=st}}}}for(let Ct=0;Ct<S.length;Ct++){let ct=R[Ct],xt=S[Ct];ct!==null&&xt!==void 0&&xt.update(ct,ht,l||a)}H&&H(K,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}let it=new id;it.setAnimationLoop(Q),this.setAnimationLoop=function(K){H=K},this.dispose=function(){}}},l_=new ae,dd=new te;dd.set(-1,0,0,0,1,0,0,0,1);function c_(i,t){function e(b,p){b.matrixAutoUpdate===!0&&b.updateMatrix(),p.value.copy(b.matrix)}function n(b,p){p.color.getRGB(b.fogColor.value,X0(i)),p.isFog?(b.fogNear.value=p.near,b.fogFar.value=p.far):p.isFogExp2&&(b.fogDensity.value=p.density)}function s(b,p,_,v,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(b,p):p.isMeshLambertMaterial?(r(b,p),p.envMap&&(b.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(b,p),f(b,p)):p.isMeshPhongMaterial?(r(b,p),u(b,p),p.envMap&&(b.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(b,p),d(b,p),p.isMeshPhysicalMaterial&&g(b,p,x)):p.isMeshMatcapMaterial?(r(b,p),m(b,p)):p.isMeshDepthMaterial?r(b,p):p.isMeshDistanceMaterial?(r(b,p),h(b,p)):p.isMeshNormalMaterial?r(b,p):p.isLineBasicMaterial?(a(b,p),p.isLineDashedMaterial&&o(b,p)):p.isPointsMaterial?c(b,p,_,v):p.isSpriteMaterial?l(b,p):p.isShadowMaterial?(b.color.value.copy(p.color),b.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(b,p){b.opacity.value=p.opacity,p.color&&b.diffuse.value.copy(p.color),p.emissive&&b.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(b.map.value=p.map,e(p.map,b.mapTransform)),p.alphaMap&&(b.alphaMap.value=p.alphaMap,e(p.alphaMap,b.alphaMapTransform)),p.bumpMap&&(b.bumpMap.value=p.bumpMap,e(p.bumpMap,b.bumpMapTransform),b.bumpScale.value=p.bumpScale,p.side===en&&(b.bumpScale.value*=-1)),p.normalMap&&(b.normalMap.value=p.normalMap,e(p.normalMap,b.normalMapTransform),b.normalScale.value.copy(p.normalScale),p.side===en&&b.normalScale.value.negate()),p.displacementMap&&(b.displacementMap.value=p.displacementMap,e(p.displacementMap,b.displacementMapTransform),b.displacementScale.value=p.displacementScale,b.displacementBias.value=p.displacementBias),p.emissiveMap&&(b.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,b.emissiveMapTransform)),p.specularMap&&(b.specularMap.value=p.specularMap,e(p.specularMap,b.specularMapTransform)),p.alphaTest>0&&(b.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,x=_.envMapRotation;v&&(b.envMap.value=v,b.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(x)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(dd),b.reflectivity.value=p.reflectivity,b.ior.value=p.ior,b.refractionRatio.value=p.refractionRatio),p.lightMap&&(b.lightMap.value=p.lightMap,b.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,b.lightMapTransform)),p.aoMap&&(b.aoMap.value=p.aoMap,b.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,b.aoMapTransform))}function a(b,p){b.diffuse.value.copy(p.color),b.opacity.value=p.opacity,p.map&&(b.map.value=p.map,e(p.map,b.mapTransform))}function o(b,p){b.dashSize.value=p.dashSize,b.totalSize.value=p.dashSize+p.gapSize,b.scale.value=p.scale}function c(b,p,_,v){b.diffuse.value.copy(p.color),b.opacity.value=p.opacity,b.size.value=p.size*_,b.scale.value=v*.5,p.map&&(b.map.value=p.map,e(p.map,b.uvTransform)),p.alphaMap&&(b.alphaMap.value=p.alphaMap,e(p.alphaMap,b.alphaMapTransform)),p.alphaTest>0&&(b.alphaTest.value=p.alphaTest)}function l(b,p){b.diffuse.value.copy(p.color),b.opacity.value=p.opacity,b.rotation.value=p.rotation,p.map&&(b.map.value=p.map,e(p.map,b.mapTransform)),p.alphaMap&&(b.alphaMap.value=p.alphaMap,e(p.alphaMap,b.alphaMapTransform)),p.alphaTest>0&&(b.alphaTest.value=p.alphaTest)}function u(b,p){b.specular.value.copy(p.specular),b.shininess.value=Math.max(p.shininess,1e-4)}function f(b,p){p.gradientMap&&(b.gradientMap.value=p.gradientMap)}function d(b,p){b.metalness.value=p.metalness,p.metalnessMap&&(b.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,b.metalnessMapTransform)),b.roughness.value=p.roughness,p.roughnessMap&&(b.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,b.roughnessMapTransform)),p.envMap&&(b.envMapIntensity.value=p.envMapIntensity)}function g(b,p,_){b.ior.value=p.ior,p.diffuseRoughness>0&&(b.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),p.sheen>0&&(b.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),b.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(b.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,b.sheenColorMapTransform)),p.sheenRoughnessMap&&(b.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,b.sheenRoughnessMapTransform))),p.clearcoat>0&&(b.clearcoat.value=p.clearcoat,b.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(b.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,b.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(b.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&b.clearcoatNormalScale.value.negate())),p.dispersion>0&&(b.dispersion.value=p.dispersion),p.retroreflectivity>0&&(b.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(b.iridescence.value=p.iridescence,b.iridescenceIOR.value=p.iridescenceIOR,b.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(b.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,b.iridescenceMapTransform)),p.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),p.transmission>0&&(b.transmission.value=p.transmission,b.transmissionSamplerMap.value=_.texture,b.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(b.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,b.transmissionMapTransform)),b.thickness.value=p.thickness,p.thicknessMap&&(b.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=p.attenuationDistance,b.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(b.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(b.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=p.specularIntensity,b.specularColor.value.copy(p.specularColor),p.specularColorMap&&(b.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,b.specularColorMapTransform)),p.specularIntensityMap&&(b.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,b.specularIntensityMapTransform))}function m(b,p){p.matcap&&(b.matcap.value=p.matcap)}function h(b,p){let _=t.get(p).light;b.referencePosition.value.setFromMatrixPosition(_.matrixWorld),b.nearDistance.value=_.shadow.camera.near,b.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h_(i,t,e,n){let s={},r={};function a(_,v){let x=v.program;n.uniformBlockBinding(_,x,s[_.id])}function o(_,v){let x=s[_.id];x===void 0&&(m(_),x=c(_),s[_.id]=x,_.addEventListener("dispose",b));let S=v.program;n.updateUBOMapping(_,S);let R=t.render.frame;r[_.id]!==R&&(l(_),r[_.id]=R)}function c(_){let v=i.createBuffer(),x=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,x,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(_){let v=s[_.id],x=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let R=0,y=x.length;R<y;R++){let M=x[R];if(Array.isArray(M))for(let D=0,C=M.length;D<C;D++)u(M[D],R,D,S);else u(M,R,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,v,x,S){if(d(_,v,x,S)===!0){let R=_.__offset,y=_.value;if(Array.isArray(y)){let M=0;for(let D=0;D<y.length;D++){let C=y[D],T=h(C,!0);f(C,_.__data,M),M+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,_.__data)}}function f(_,v,x){typeof _=="number"||typeof _=="boolean"?v[x]=_:_.isMatrix3?(v[x]=_.elements[0],v[x+1]=_.elements[1],v[x+2]=_.elements[2],v[x+3]=0,v[x+4]=_.elements[3],v[x+5]=_.elements[4],v[x+6]=_.elements[5],v[x+7]=0,v[x+8]=_.elements[6],v[x+9]=_.elements[7],v[x+10]=_.elements[8],v[x+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-x),x):_.toArray(v,x)}function d(_,v,x,S){let R=_.value,y=v+"_"+x;if(Array.isArray(R)){S[y]===void 0&&(S[y]=[]);let M=S[y],D=!1;for(let C=0;C<R.length;C++)g(R[C],M,C)===!0&&(D=!0);return D}return g(R,S,y)}function g(_,v,x){if(v[x]===void 0)return typeof _=="number"||typeof _=="boolean"?v[x]=_:ArrayBuffer.isView(_)?v[x]=_.slice():v[x]=_.clone(),!0;{let S=v[x];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return v[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function m(_){let v=_.uniforms,x=0,S=16;for(let y=0,M=v.length;y<M;y++){let D=Array.isArray(v[y])?v[y]:[v[y]];for(let C=0,T=D.length;C<T;C++){let P=D[C],F=Array.isArray(P.value)?P.value:[P.value],I=Array.isArray(v[y])||Array.isArray(P.value),B=x;for(let U=0,z=F.length;U<z;U++){let V=F[U],X=h(V,I),H=x%S,Q=H%X.boundary,it=H+Q;x+=Q,it!==0&&S-it<X.storage&&(x+=S-it),U===0&&(B=x),x+=X.storage}let G=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new G((x-B)/Float32Array.BYTES_PER_ELEMENT),P.__offset=B}}let R=x%S;return R>0&&(x+=S-R),_.__size=x,_.__cache={},this}function h(_,v){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function b(_){let v=_.target;v.removeEventListener("dispose",b),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var u_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function f_(){return hi===null&&(hi=new xn(u_,16,16,Zi,nn),hi.name="DFG_LUT",hi.minFilter=Fe,hi.magFilter=Fe,hi.wrapS=ri,hi.wrapT=ri,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var oc=class{constructor(t={}){let{canvas:e=Sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:g=yn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let h=g,b=new Set([Al,El,Tl]),p=new Set([yn,ti,mr,Ms,Sl,wl]),_=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,R=null,y=[],M=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,T=!1,P=null,F=null,I=null,B=null;this._outputColorSpace=Re;let G=0,U=0,z=null,V=-1,X=null,H=new Ee,Q=new Ee,it=null,K=new Wt(0),ht=0,Ct=e.width,ct=e.height,xt=1,w=null,j=null,et=new Ee(0,0,Ct,ct),mt=new Ee(0,0,Ct,ct),Tt=!1,st=new Zn,wt=new Yo,E=!1,$=!1,ot=new ae,O=new W,q=new Ee,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function tt(){return z===null?xt:1}let k=n;function _t(N,nt){return e.getContext(N,nt)}let Mt,Rt,rt,Lt,It,yt,L,A,Z,dt,lt,vt,At,ft,bt,Dt,Y,Et,gt,Nt,Ft,Ut,Yt;try{let N={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",zt,!1),k===null){let nt="webgl2";if(k=_t(nt,N),k===null)throw _t(nt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(N){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),Qt("WebGLRenderer: "+N.message),N}function oe(){Mt=new Sb(k),Mt.init(),Ft=new r_(k,Mt),Rt=new fb(k,Mt,t,Ft),rt=new i_(k,Mt),Rt.reversedDepthBuffer&&d&&rt.buffers.depth.setReversed(!0),F=k.createFramebuffer(),I=k.createFramebuffer(),B=k.createFramebuffer(),Lt=new Eb(k),It=new Vx,yt=new s_(k,Mt,rt,It,Rt,Ft,Lt),L=new Mb(C),A=new R1(k),Ut=new hb(k,A),Z=new wb(k,A,Lt,Ut),dt=new Rb(k,Z,A,Ut,Lt),Et=new Ab(k,Rt,yt),bt=new db(It),lt=new Gx(C,L,Mt,Rt,Ut,bt),vt=new c_(C,It),At=new qx,ft=new Zx(Mt),Y=new cb(C,L,rt,dt,m,c),Dt=new n_(C,dt,Rt),Yt=new h_(k,Lt,Rt,rt),gt=new ub(k,Mt,Lt),Nt=new Tb(k,Mt,Lt),Lt.programs=lt.programs,C.capabilities=Rt,C.extensions=Mt,C.properties=It,C.renderLists=At,C.shadowMap=Dt,C.state=rt,C.info=Lt}h!==yn&&(D=new Pb(h,e.width,e.height,o,s,r));let kt=new hh(C,k);this.xr=kt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let N=Mt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Mt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(N){N!==void 0&&(xt=N,this.setSize(Ct,ct,!1))},this.getSize=function(N){return N.set(Ct,ct)},this.setSize=function(N,nt,St=!0){if(kt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=N,ct=nt,e.width=Math.floor(N*xt),e.height=Math.floor(nt*xt),St===!0&&(e.style.width=N+"px",e.style.height=nt+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,N,nt)},this.getDrawingBufferSize=function(N){return N.set(Ct*xt,ct*xt).floor()},this.setDrawingBufferSize=function(N,nt,St){Ct=N,ct=nt,xt=St,e.width=Math.floor(N*St),e.height=Math.floor(nt*St),this.setViewport(0,0,N,nt)},this.setEffects=function(N){if(h===yn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let nt=0;nt<N.length;nt++)if(N[nt].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(H)},this.getViewport=function(N){return N.copy(et)},this.setViewport=function(N,nt,St,ut){N.isVector4?et.set(N.x,N.y,N.z,N.w):et.set(N,nt,St,ut),rt.viewport(H.copy(et).multiplyScalar(tt()).round())},this.getScissor=function(N){return N.copy(mt)},this.setScissor=function(N,nt,St,ut){N.isVector4?mt.set(N.x,N.y,N.z,N.w):mt.set(N,nt,St,ut),rt.scissor(Q.copy(mt).multiplyScalar(tt()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(N){rt.setScissorTest(Tt=N)},this.setOpaqueSort=function(N){w=N},this.setTransparentSort=function(N){j=N},this.getClearColor=function(N){return N.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(N=!0,nt=!0,St=!0){let ut=0;if(N){let pt=!1;if(z!==null){let Ot=z.texture.format;pt=b.has(Ot)}if(pt){let Ot=z.texture.type,qt=p.has(Ot),Bt=Y.getClearColor(),Gt=Y.getClearAlpha(),Kt=Bt.r,ee=Bt.g,he=Bt.b;qt?(_[0]=Kt,_[1]=ee,_[2]=he,_[3]=Gt,k.clearBufferuiv(k.COLOR,0,_)):(v[0]=Kt,v[1]=ee,v[2]=he,v[3]=Gt,k.clearBufferiv(k.COLOR,0,v))}else ut|=k.COLOR_BUFFER_BIT}nt&&(ut|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),St&&(ut|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ut!==0&&k.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),P=N},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),Y.dispose(),At.dispose(),ft.dispose(),yt.dispose(),It.dispose(),L.dispose(),dt.dispose(),Z.dispose(),Ut.dispose(),Yt.dispose(),lt.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",qh),kt.removeEventListener("sessionend",Xh),is.stop()};function Jt(N){N.preventDefault(),H0("WebGLRenderer: Context Lost."),T=!0}function se(){H0("WebGLRenderer: Context Restored."),T=!1;let N=Lt.autoReset,nt=Dt.enabled,St=Dt.autoUpdate,ut=Dt.needsUpdate,pt=Dt.type;oe(),Lt.autoReset=N,Dt.enabled=nt,Dt.autoUpdate=St,Dt.needsUpdate=ut,Dt.type=pt}function zt(N){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Me(N){let nt=N.target;nt.removeEventListener("dispose",Me),qe(nt)}function qe(N){Ni(N),It.remove(N)}function Ni(N){let nt=It.get(N).programs;nt!==void 0&&(nt.forEach(function(St){lt.releaseProgram(St)}),N.isShaderMaterial&&lt.releaseShaderCache(N))}this.renderBufferDirect=function(N,nt,St,ut,pt,Ot){nt===null&&(nt=at);let qt=pt.isMesh&&pt.matrixWorld.determinantAffine()<0,Bt=Yp(N,nt,St,ut,pt);rt.setMaterial(ut,qt);let Gt=St.index,Kt=1;if(ut.wireframe===!0){if(Gt=Z.getWireframeAttribute(St),Gt===void 0)return;Kt=2}let ee=St.drawRange,he=St.attributes.position,Xt=ee.start*Kt,ue=(ee.start+ee.count)*Kt;Ot!==null&&(Xt=Math.max(Xt,Ot.start*Kt),ue=Math.min(ue,(Ot.start+Ot.count)*Kt)),Gt!==null?(Xt=Math.max(Xt,0),ue=Math.min(ue,Gt.count)):he!=null&&(Xt=Math.max(Xt,0),ue=Math.min(ue,he.count));let Ne=ue-Xt;if(Ne<0||Ne===1/0)return;Ut.setup(pt,ut,Bt,St,Gt);let Te,we=gt;if(Gt!==null&&(Te=A.get(Gt),we=Nt,we.setIndex(Te)),pt.isMesh)ut.wireframe===!0?(rt.setLineWidth(ut.wireframeLinewidth*tt()),we.setMode(k.LINES)):we.setMode(k.TRIANGLES);else if(pt.isLine){let on=ut.linewidth;on===void 0&&(on=1),rt.setLineWidth(on*tt()),pt.isLineSegments?we.setMode(k.LINES):pt.isLineLoop?we.setMode(k.LINE_LOOP):we.setMode(k.LINE_STRIP)}else pt.isPoints?we.setMode(k.POINTS):pt.isSprite&&we.setMode(k.TRIANGLES);if(pt.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))we.renderMultiDraw(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount);else{let on=pt._multiDrawStarts,jt=pt._multiDrawCounts,pn=pt._multiDrawCount,be=Gt?A.get(Gt).bytesPerElement:1,ss=It.get(ut).currentProgram.getUniforms();for(let ln=0;ln<pn;ln++)ss.setValue(k,"_gl_DrawID",ln),we.render(on[ln]/be,jt[ln])}else if(pt.isInstancedMesh)we.renderInstances(Xt,Ne,pt.count);else if(St.isInstancedBufferGeometry){let on=St._maxInstanceCount!==void 0?St._maxInstanceCount:1/0,jt=Math.min(St.instanceCount,on);we.renderInstances(Xt,Ne,jt)}else we.render(Xt,Ne)};function Wh(N,nt,St,ut){P!==null&&N.isNodeMaterial&&P.setObject(ut,N),E===!0&&bt.setState(N,St,!1),N.transparent===!0&&N.side===Pn&&N.forceSinglePass===!1?(N.side=en,N.needsUpdate=!0,Pr(N,nt,ut),N.side=Ki,N.needsUpdate=!0,Pr(N,nt,ut),N.side=Pn):Pr(N,nt,ut)}this.compile=function(N,nt,St=null){St===null&&(St=N),P!==null&&P.renderStart(N,nt,St),R=ft.get(St),R.init(nt),M.push(R),St.traverseVisible(function(pt){pt.isLight&&pt.layers.test(nt.layers)&&(R.pushLight(pt),pt.castShadow&&R.pushShadow(pt))}),N!==St&&N.traverseVisible(function(pt){pt.isLight&&pt.layers.test(nt.layers)&&(R.pushLight(pt),pt.castShadow&&R.pushShadow(pt))}),R.setupLights(),P!==null&&P.updateLights(R.state.lightsArray),$=this.localClippingEnabled,E=bt.init(this.clippingPlanes,$),E===!0&&bt.setGlobalState(this.clippingPlanes,nt),P!==null&&Dt.render(R.state.shadowsArray,St,nt);let ut=new Set;return N.traverse(function(pt){if(!(pt.isMesh||pt.isPoints||pt.isLine||pt.isSprite))return;let Ot=pt.material;if(Ot)if(Array.isArray(Ot))for(let qt=0;qt<Ot.length;qt++){let Bt=Ot[qt];Wh(Bt,St,nt,pt),ut.add(Bt)}else Wh(Ot,St,nt,pt),ut.add(Ot)}),R=M.pop(),P!==null&&P.renderEnd(),ut},this.compileAsync=function(N,nt,St=null){let ut=this.compile(N,nt,St);return new Promise(pt=>{function Ot(){if(ut.forEach(function(qt){let Gt=It.get(qt).currentProgram;(Gt===void 0||Gt.isReady())&&ut.delete(qt)}),ut.size===0){pt(N);return}setTimeout(Ot,10)}Mt.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let zc=null;function Xp(N){zc&&zc(N)}function qh(){is.stop()}function Xh(){is.start()}let is=new id;is.setAnimationLoop(Xp),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(N){zc=N,kt.setAnimationLoop(N),N===null?is.stop():is.start()},kt.addEventListener("sessionstart",qh),kt.addEventListener("sessionend",Xh),this.render=function(N,nt){if(nt!==void 0&&nt.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;P!==null&&P.renderStart(N,nt);let St=kt.enabled===!0&&kt.isPresenting===!0,ut=D!==null&&(z===null||St)&&D.begin(C,z);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(nt),nt=kt.getCamera()),N.isScene===!0&&N.onBeforeRender(C,N,nt,z),R=ft.get(N,M.length),R.init(nt),R.state.textureUnits=yt.getTextureUnits(),M.push(R),ot.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),nt.isArrayCamera?wt.setFromArrayCamera(nt):st.setFromProjectionMatrix(ot,Nn,nt.reversedDepth),$=this.localClippingEnabled,E=bt.init(this.clippingPlanes,$),S=At.get(N,y.length),S.init(),y.push(S),this.info.render.frame++,kt.enabled===!0&&kt.isPresenting===!0){let qt=C.xr.getDepthSensingMesh();qt!==null&&Hc(qt,nt,-1/0,C.sortObjects)}Hc(N,nt,0,C.sortObjects),S.finish(),P!==null&&P.updateLights(R.state.lightsArray),C.sortObjects===!0&&S.sort(w,j),J=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,J&&Y.addToRenderList(S,N),this.info.autoReset===!0&&this.info.reset(),E===!0&&bt.beginShadows();let pt=R.state.shadowsArray;if(Dt.render(pt,N,nt),E===!0&&bt.endShadows(),(ut&&D.hasRenderPass())===!1){let qt=S.opaque,Bt=S.transmissive;if(R.setupLights(),nt.isArrayCamera){let Gt=nt.cameras;if(Bt.length>0)for(let Kt=0,ee=Gt.length;Kt<ee;Kt++){let he=Gt[Kt];Yh(qt,Bt,N,he)}J&&Y.render(N);for(let Kt=0,ee=Gt.length;Kt<ee;Kt++){let he=Gt[Kt];jh(S,N,he,he.viewport)}}else Bt.length>0&&Yh(qt,Bt,N,nt),J&&Y.render(N),jh(S,N,nt)}z!==null&&U===0&&(yt.updateMultisampleRenderTarget(z),yt.updateRenderTargetMipmap(z)),ut&&D.end(C),N.isScene===!0&&N.onAfterRender(C,N,nt),Ut.resetDefaultState(),V=-1,X=null,M.pop(),M.length>0?(R=M[M.length-1],yt.setTextureUnits(R.state.textureUnits),E===!0&&bt.setGlobalState(C.clippingPlanes,R.state.camera)):R=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,P!==null&&P.renderEnd()};function Hc(N,nt,St,ut){if(N.visible===!1)return;if(N.layers.test(nt.layers)){if(N.isGroup)St=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(nt);else if(N.isLight)R.pushLight(N),N.castShadow&&R.pushShadow(N);else if(N.isSprite){let qt=nt.isArrayCamera?wt:st;if(!N.frustumCulled||N.intersectsFrustum(qt)){ut&&q.setFromMatrixPosition(N.matrixWorld).applyMatrix4(ot);let Bt=dt.update(N),Gt=N.material;Gt.visible&&S.push(N,Bt,Gt,St,q.z,null,nt)}}else if(N.isMesh||N.isLine||N.isPoints){let qt=nt.isArrayCamera?wt:st;if(!N.frustumCulled||N.intersectsFrustum(qt)){let Bt=dt.update(N),Gt=N.material;if(ut&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),q.copy(N.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),q.copy(Bt.boundingSphere.center)),q.applyMatrix4(N.matrixWorld).applyMatrix4(ot)),Array.isArray(Gt)){let Kt=Bt.groups;for(let ee=0,he=Kt.length;ee<he;ee++){let Xt=Kt[ee],ue=Gt[Xt.materialIndex];ue&&ue.visible&&S.push(N,Bt,ue,St,q.z,Xt,nt)}}else Gt.visible&&S.push(N,Bt,Gt,St,q.z,null,nt)}}}let Ot=N.children;for(let qt=0,Bt=Ot.length;qt<Bt;qt++)Hc(Ot[qt],nt,St,ut)}function jh(N,nt,St,ut){let{opaque:pt,transmissive:Ot,transparent:qt}=N;R.setupLightsView(St),E===!0&&bt.setGlobalState(C.clippingPlanes,St),ut&&rt.viewport(H.copy(ut)),pt.length>0&&io(pt,nt,St),Ot.length>0&&io(Ot,nt,St),qt.length>0&&io(qt,nt,St),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Yh(N,nt,St,ut){if((St.isScene===!0?St.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[ut.id]===void 0){let Xt=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[ut.id]=new Oe(1,1,{generateMipmaps:!0,type:Xt?nn:yn,minFilter:bn,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let Ot=R.state.transmissionRenderTarget[ut.id],qt=ut.viewport||H;Ot.setSize(qt.z*C.transmissionResolutionScale,qt.w*C.transmissionResolutionScale);let Bt=C.getRenderTarget(),Gt=C.getActiveCubeFace(),Kt=C.getActiveMipmapLevel();C.setRenderTarget(Ot),C.getClearColor(K),ht=C.getClearAlpha(),ht<1&&C.setClearColor(16777215,.5),C.clear(),J&&Y.render(St);let ee=C.toneMapping;C.toneMapping=ci;let he=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),R.setupLightsView(ut),E===!0&&bt.setGlobalState(C.clippingPlanes,ut),io(N,St,ut),yt.updateMultisampleRenderTarget(Ot),yt.updateRenderTargetMipmap(Ot),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let ue=0,Ne=nt.length;ue<Ne;ue++){let Te=nt[ue],{object:we,geometry:on,material:jt,group:pn}=Te;if(jt.side===Pn&&we.layers.test(ut.layers)){let be=jt.side;jt.side=en,jt.needsUpdate=!0,Kh(we,St,ut,on,jt,pn),jt.side=be,jt.needsUpdate=!0,Xt=!0}}Xt===!0&&(yt.updateMultisampleRenderTarget(Ot),yt.updateRenderTargetMipmap(Ot))}C.setRenderTarget(Bt,Gt,Kt),C.setClearColor(K,ht),he!==void 0&&(ut.viewport=he),C.toneMapping=ee}function io(N,nt,St){let ut=nt.isScene===!0?nt.overrideMaterial:null;for(let pt=0,Ot=N.length;pt<Ot;pt++){let qt=N[pt],{object:Bt,geometry:Gt,group:Kt}=qt,ee=qt.material;ee.allowOverride===!0&&ut!==null&&(ee=ut),Bt.layers.test(St.layers)&&Kh(Bt,nt,St,Gt,ee,Kt)}}function Kh(N,nt,St,ut,pt,Ot){P!==null&&pt.isNodeMaterial&&P.setObject(N,pt),N.onBeforeRender(C,nt,St,ut,pt,Ot),N.modelViewMatrix.multiplyMatrices(St.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),pt.onBeforeRender(C,nt,St,ut,N,Ot),pt.transparent===!0&&pt.side===Pn&&pt.forceSinglePass===!1?(pt.side=en,pt.needsUpdate=!0,C.renderBufferDirect(St,nt,ut,pt,N,Ot),pt.side=Ki,pt.needsUpdate=!0,C.renderBufferDirect(St,nt,ut,pt,N,Ot),pt.side=Pn):C.renderBufferDirect(St,nt,ut,pt,N,Ot),N.onAfterRender(C,nt,St,ut,pt,Ot)}function Jh(N){let nt=0;for(let St of N)St.texture!==null&&nt++;return nt}function Pr(N,nt,St){nt.isScene!==!0&&(nt=at);let ut=It.get(N),pt=R.state.lights,Ot=R.state.shadowsArray,qt=pt.state.version,Bt=lt.getParameters(N,pt.state,Ot,nt,St,R.state.lightProbeGridArray),Gt=lt.getProgramCacheKey(Bt),Kt=ut.programs;ut.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?nt.environment:null,ut.fog=nt.fog;let ee=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ut.envMap=L.get(N.envMap||ut.environment,ee),ut.envMapRotation=ut.environment!==null&&N.envMap===null?nt.environmentRotation:N.envMapRotation,Kt===void 0&&(N.addEventListener("dispose",Me),Kt=new Map,ut.programs=Kt,ut.programVariants=new Map);let he=Kt.get(Gt);if(he!==void 0){if(ut.currentProgram===he&&ut.lightsStateVersion===qt)return $h(N,Bt),he}else Bt.uniforms=lt.getUniforms(N),P!==null&&N.isNodeMaterial&&P.build(N,St,Bt),N.onBeforeCompile(Bt,C),he=lt.acquireProgram(Bt,Gt),Kt.set(Gt,he),ut.uniforms=Bt.uniforms;let Xt=ut.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Xt.clippingPlanes=bt.uniform),$h(N,Bt),ut.needsLights=Jp(N),ut.lightsStateVersion=qt,ut.needsLights&&(Xt.ambientLightColor.value=pt.state.ambient,Xt.lightProbe.value=pt.state.probe,Xt.sunLights.value=pt.state.sun,Xt.sunLightShadows.value=pt.state.sunShadow,Xt.directionalLights.value=pt.state.directional,Xt.directionalLightShadows.value=pt.state.directionalShadow,Xt.spotLights.value=pt.state.spot,Xt.spotLightShadows.value=pt.state.spotShadow,Xt.rectAreaLights.value=pt.state.rectArea,Xt.ltc_1.value=pt.state.rectAreaLTC1,Xt.ltc_2.value=pt.state.rectAreaLTC2,Xt.pointLights.value=pt.state.point,Xt.pointLightShadows.value=pt.state.pointShadow,Xt.hemisphereLights.value=pt.state.hemi,Xt.sunShadowMatrix.value=pt.state.sunShadowMatrix,Xt.sunShadowCascade.value=pt.state.sunShadowCascade,Xt.directionalShadowMatrix.value=pt.state.directionalShadowMatrix,Xt.spotLightMatrix.value=pt.state.spotLightMatrix,Xt.spotLightMap.value=pt.state.spotLightMap,Xt.pointShadowMatrix.value=pt.state.pointShadowMatrix),ut.numLightProbeGrids=Jh(R.state.lightProbeGridArray),ut.currentProgram=he,ut.uniformsList=null,he}function jp(N,nt,St,ut,pt){let Ot=It.get(N),qt=Ot.currentProgram.id+","+ut+","+pt,Bt=Ot.programVariants.get(qt);return Bt===void 0?(Bt=Pr(N,nt,St),Ot.programVariants.set(qt,Bt)):(Ot.currentProgram=Bt,Ot.uniformsList=null,Ot.outputColorSpace=ut,Ot.toneMapping=pt),Bt}function Zh(N){if(N.uniformsList===null){let nt=N.currentProgram.getUniforms();N.uniformsList=gr.seqWithValue(nt.seq,N.uniforms)}return N.uniformsList}function $h(N,nt){let St=It.get(N);St.outputColorSpace=nt.outputColorSpace,St.batching=nt.batching,St.batchingColor=nt.batchingColor,St.instancing=nt.instancing,St.instancingColor=nt.instancingColor,St.instancingMorph=nt.instancingMorph,St.skinning=nt.skinning,St.morphTargets=nt.morphTargets,St.morphNormals=nt.morphNormals,St.morphColors=nt.morphColors,St.morphTargetsCount=nt.morphTargetsCount,St.numClippingPlanes=nt.numClippingPlanes,St.numIntersection=nt.numClipIntersection,St.vertexAlphas=nt.vertexAlphas,St.vertexTangents=nt.vertexTangents,St.toneMapping=nt.toneMapping}function Yp(N,nt,St,ut,pt){nt.isScene!==!0&&(nt=at),yt.resetTextureUnits();let Ot=nt.fog,qt=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial?nt.environment:null,Bt=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ce.workingColorSpace,Gt=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial&&!ut.envMap||ut.isMeshPhongMaterial&&!ut.envMap,Kt=L.get(ut.envMap||qt,Gt),ee=ut.vertexColors===!0&&!!St.attributes.color&&St.attributes.color.itemSize===4,he=!!St.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),Xt=!!St.morphAttributes.position,ue=!!St.morphAttributes.normal,Ne=!!St.morphAttributes.color,Te=ci;ut.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Te=C.toneMapping);let we=St.morphAttributes.position||St.morphAttributes.normal||St.morphAttributes.color,on=we!==void 0?we.length:0,jt=It.get(ut),pn=R.state.lights;if(E===!0&&($===!0||N!==X)){let Ie=N===X&&ut.id===V;bt.setState(ut,N,Ie)}let be=!1,ss=!1;ut.version===jt.__version?jt.needsLights&&jt.lightsStateVersion!==pn.state.version||pt.isBatchedMesh&&jt.batching===!1||!pt.isBatchedMesh&&jt.batching===!0||pt.isBatchedMesh&&jt.batchingColor===!0&&pt._colorsTexture===null||pt.isBatchedMesh&&jt.batchingColor===!1&&pt._colorsTexture!==null||pt.isInstancedMesh&&jt.instancing===!1||!pt.isInstancedMesh&&jt.instancing===!0||pt.isSkinnedMesh&&jt.skinning===!1||!pt.isSkinnedMesh&&jt.skinning===!0||pt.isInstancedMesh&&jt.instancingColor===!0&&pt.instanceColor===null||pt.isInstancedMesh&&jt.instancingColor===!1&&pt.instanceColor!==null||pt.isInstancedMesh&&jt.instancingMorph===!0&&pt.morphTexture===null||pt.isInstancedMesh&&jt.instancingMorph===!1&&pt.morphTexture!==null||jt.envMap!==Kt||ut.fog===!0&&jt.fog!==Ot||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==bt.numPlanes||jt.numIntersection!==bt.numIntersection)||jt.vertexAlphas!==ee||jt.vertexTangents!==he||jt.morphTargets!==Xt||jt.morphNormals!==ue||jt.morphColors!==Ne||jt.morphTargetsCount!==on||jt.numLightProbeGrids!==Jh(R.state.lightProbeGridArray)?be=!0:(jt.outputColorSpace!==Bt||jt.toneMapping!==Te)&&(ss=!0):(be=!0,jt.__version=ut.version);let ln=jt.currentProgram;(be===!0||ss===!0)&&(ln=ss===!0?jp(ut,nt,pt,Bt,Te):Pr(ut,nt,pt),P&&ut.isNodeMaterial&&P.onUpdateProgram(ut,ln,jt));let so=!1,Ui=!1,rs=!1,de=ln.getUniforms(),Qe=jt.uniforms;if(rt.useProgram(ln.program)&&(so=!0,Ui=!0,rs=!0),ut.id!==V&&(V=ut.id,Ui=!0),so||X!==N){rt.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),de.setValue(k,"projectionMatrix",N.projectionMatrix),de.setValue(k,"viewMatrix",N.matrixWorldInverse);let Xe=de.map.cameraPosition;Xe!==void 0&&Xe.setValue(k,O.setFromMatrixPosition(N.matrixWorld)),Rt.logarithmicDepthBuffer&&de.setValue(k,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&de.setValue(k,"isOrthographic",N.isOrthographicCamera===!0),X!==N&&(X=N,Ui=!0,rs=!0)}if(jt.needsLights&&(pn.state.sunShadowMap.length>0&&de.setValue(k,"sunShadowMap",pn.state.sunShadowMap,yt),pn.state.directionalShadowMap.length>0&&de.setValue(k,"directionalShadowMap",pn.state.directionalShadowMap,yt),pn.state.spotShadowMap.length>0&&de.setValue(k,"spotShadowMap",pn.state.spotShadowMap,yt),pn.state.pointShadowMap.length>0&&de.setValue(k,"pointShadowMap",pn.state.pointShadowMap,yt)),pt.isSkinnedMesh){de.setOptional(k,pt,"bindMatrix"),de.setOptional(k,pt,"bindMatrixInverse");let Ie=pt.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),de.setValue(k,"boneTexture",Ie.boneTexture,yt))}pt.isBatchedMesh&&(de.setOptional(k,pt,"batchingTexture"),de.setValue(k,"batchingTexture",pt._matricesTexture,yt),de.setOptional(k,pt,"batchingIdTexture"),de.setValue(k,"batchingIdTexture",pt._indirectTexture,yt),de.setOptional(k,pt,"batchingColorTexture"),pt._colorsTexture!==null&&de.setValue(k,"batchingColorTexture",pt._colorsTexture,yt));let qn=St.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&Et.update(pt,St,ln),(Ui||jt.receiveShadow!==pt.receiveShadow)&&(jt.receiveShadow=pt.receiveShadow,de.setValue(k,"receiveShadow",pt.receiveShadow)),(ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial)&&ut.envMap===null&&nt.environment!==null&&(Qe.envMapIntensity.value=nt.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=f_()),Ui){if(de.setValue(k,"toneMappingExposure",C.toneMappingExposure),jt.needsLights&&Kp(Qe,rs),Ot&&ut.fog===!0&&vt.refreshFogUniforms(Qe,Ot),vt.refreshMaterialUniforms(Qe,ut,xt,ct,R.state.transmissionRenderTarget[N.id]),jt.needsLights&&jt.numLightProbeGrids>0){let Ie=x,Xe=0;for(let mi of R.state.lightProbeGridArray)mi.texture!==null&&(Ie.textures[Xe]=mi.texture,Ie.min[Xe]=mi.boundingBox.min,Ie.max[Xe]=mi.boundingBox.max,Ie.resolution[Xe]=mi.resolution,Xe++);for(let mi in Ie)Ie[mi].length=Xe;Qe.probesSH.value=Ie.textures,Qe.probesMin.value=Ie.min,Qe.probesMax.value=Ie.max,Qe.probesResolution.value=Ie.resolution}gr.upload(k,Zh(jt),Qe,yt)}if(ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(gr.upload(k,Zh(jt),Qe,yt),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&de.setValue(k,"center",pt.center),de.setValue(k,"modelViewMatrix",pt.modelViewMatrix),de.setValue(k,"normalMatrix",pt.normalMatrix),de.setValue(k,"modelMatrix",pt.matrixWorld),ut.uniformsGroups!==void 0){let Ie=ut.uniformsGroups;for(let Xe=0,mi=Ie.length;Xe<mi;Xe++){let tu=Ie[Xe];Yt.update(tu,ln),Yt.bind(tu,ln)}}return ln}function Kp(N,nt){N.ambientLightColor.needsUpdate=nt,N.lightProbe.needsUpdate=nt,N.sunLights.needsUpdate=nt,N.sunLightShadows.needsUpdate=nt,N.directionalLights.needsUpdate=nt,N.directionalLightShadows.needsUpdate=nt,N.pointLights.needsUpdate=nt,N.pointLightShadows.needsUpdate=nt,N.spotLights.needsUpdate=nt,N.spotLightShadows.needsUpdate=nt,N.rectAreaLights.needsUpdate=nt,N.hemisphereLights.needsUpdate=nt}function Jp(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(N,nt,St){let ut=It.get(N);ut.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),It.get(N.texture).__webglTexture=nt,It.get(N.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:St,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,nt){let St=It.get(N);St.__webglFramebuffer=nt,St.__useDefaultFramebuffer=nt===void 0},this.setRenderTarget=function(N,nt=0,St=0){z=N,G=nt,U=St;let ut=null,pt=!1,Ot=!1;if(N){let Bt=It.get(N);if(Bt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(k.FRAMEBUFFER,Bt.__webglFramebuffer),H.copy(N.viewport),Q.copy(N.scissor),it=N.scissorTest,rt.viewport(H),rt.scissor(Q),rt.setScissorTest(it),V=-1;return}else if(Bt.__webglFramebuffer===void 0)yt.setupRenderTarget(N);else if(Bt.__hasExternalTextures)yt.rebindTextures(N,It.get(N.texture).__webglTexture,It.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let ee=N.depthTexture;if(Bt.__boundDepthTexture!==ee){if(ee!==null&&It.has(ee)&&(N.width!==ee.image.width||N.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(N)}}let Gt=N.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Ot=!0);let Kt=It.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Kt[nt])?ut=Kt[nt][St]:ut=Kt[nt],pt=!0):N.samples>0&&yt.useMultisampledRTT(N)===!1?ut=It.get(N).__webglMultisampledFramebuffer:Array.isArray(Kt)?ut=Kt[St]:ut=Kt,H.copy(N.viewport),Q.copy(N.scissor),it=N.scissorTest}else H.copy(et).multiplyScalar(xt).floor(),Q.copy(mt).multiplyScalar(xt).floor(),it=Tt;if(St!==0&&(ut=F),rt.bindFramebuffer(k.FRAMEBUFFER,ut)&&rt.drawBuffers(N,ut),rt.viewport(H),rt.scissor(Q),rt.setScissorTest(it),pt){let Bt=It.get(N.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Bt.__webglTexture,St)}else if(Ot){let Bt=nt;for(let Gt=0;Gt<N.textures.length;Gt++){let Kt=It.get(N.textures[Gt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Gt,Kt.__webglTexture,St,Bt)}}else if(N!==null&&St!==0){let Bt=It.get(N.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Bt.__webglTexture,St)}V=-1};function Qh(N){let nt=It.get(N);return(nt.__readFormat!==N.format||nt.__readType!==N.type)&&(nt.__readFormat=N.format,nt.__readType=N.type,nt.__formatReadable=Rt.textureFormatReadable(N.format),nt.__typeReadable=Rt.textureTypeReadable(N.type)),nt}this.readRenderTargetPixels=function(N,nt,St,ut,pt,Ot,qt,Bt=0){if(!(N&&N.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=It.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&qt!==void 0&&(Gt=Gt[qt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt){rt.bindFramebuffer(k.FRAMEBUFFER,Gt);try{let Kt=N.textures[Bt],ee=Kt.format,he=Kt.type;N.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Bt);let Xt=Qh(Kt);if(Xt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=N.width-ut&&St>=0&&St<=N.height-pt&&k.readPixels(nt,St,ut,pt,Ft.convert(ee),Ft.convert(he),Ot)}finally{let Kt=z!==null?It.get(z).__webglFramebuffer:null;rt.bindFramebuffer(k.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(N,nt,St,ut,pt,Ot,qt,Bt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=It.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&qt!==void 0&&(Gt=Gt[qt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt)if(nt>=0&&nt<=N.width-ut&&St>=0&&St<=N.height-pt){rt.bindFramebuffer(k.FRAMEBUFFER,Gt);let Kt=N.textures[Bt],ee=Kt.format,he=Kt.type;N.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Bt);let Xt=Qh(Kt);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ue),k.bufferData(k.PIXEL_PACK_BUFFER,Ot.byteLength,k.STREAM_READ),k.readPixels(nt,St,ut,pt,Ft.convert(ee),Ft.convert(he),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Ne=z!==null?It.get(z).__webglFramebuffer:null;rt.bindFramebuffer(k.FRAMEBUFFER,Ne);let Te=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Tf(k,Te,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ue),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ot),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ue),k.deleteSync(Te),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,nt=null,St=0){let ut=Math.pow(2,-St),pt=Math.floor(N.image.width*ut),Ot=Math.floor(N.image.height*ut),qt=nt!==null?nt.x:0,Bt=nt!==null?nt.y:0;yt.setTexture2D(N,0),k.copyTexSubImage2D(k.TEXTURE_2D,St,0,0,qt,Bt,pt,Ot),rt.unbindTexture()},this.copyTextureToTexture=function(N,nt,St=null,ut=null,pt=0,Ot=0){let qt,Bt,Gt,Kt,ee,he,Xt,ue,Ne,Te=N.isCompressedTexture?N.mipmaps[Ot]:N.image;if(St!==null)qt=St.max.x-St.min.x,Bt=St.max.y-St.min.y,Gt=St.isBox3?St.max.z-St.min.z:1,Kt=St.min.x,ee=St.min.y,he=St.isBox3?St.min.z:0;else{let de=Math.pow(2,-pt);qt=Math.floor(Te.width*de),Bt=Math.floor(Te.height*de),N.isDataArrayTexture?Gt=Te.depth:N.isData3DTexture?Gt=Math.floor(Te.depth*de):Gt=1,Kt=0,ee=0,he=0}ut!==null?(Xt=ut.x,ue=ut.y,Ne=ut.z):(Xt=0,ue=0,Ne=0);let we=Ft.convert(nt.format),on=Ft.convert(nt.type),jt;nt.isData3DTexture?(yt.setTexture3D(nt,0),jt=k.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(yt.setTexture2DArray(nt,0),jt=k.TEXTURE_2D_ARRAY):(yt.setTexture2D(nt,0),jt=k.TEXTURE_2D),rt.activeTexture(k.TEXTURE0),rt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,nt.flipY),rt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),rt.pixelStorei(k.UNPACK_ALIGNMENT,nt.unpackAlignment);let pn=rt.getParameter(k.UNPACK_ROW_LENGTH),be=rt.getParameter(k.UNPACK_IMAGE_HEIGHT),ss=rt.getParameter(k.UNPACK_SKIP_PIXELS),ln=rt.getParameter(k.UNPACK_SKIP_ROWS),so=rt.getParameter(k.UNPACK_SKIP_IMAGES);rt.pixelStorei(k.UNPACK_ROW_LENGTH,Te.width),rt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Te.height),rt.pixelStorei(k.UNPACK_SKIP_PIXELS,Kt),rt.pixelStorei(k.UNPACK_SKIP_ROWS,ee),rt.pixelStorei(k.UNPACK_SKIP_IMAGES,he);let Ui=N.isDataArrayTexture||N.isData3DTexture,rs=nt.isDataArrayTexture||nt.isData3DTexture;if(N.isDepthTexture){let de=It.get(N),Qe=It.get(nt),qn=It.get(de.__renderTarget),Ie=It.get(Qe.__renderTarget);rt.bindFramebuffer(k.READ_FRAMEBUFFER,qn.__webglFramebuffer),rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Xe=0;Xe<Gt;Xe++)Ui&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.get(N).__webglTexture,pt,he+Xe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.get(nt).__webglTexture,Ot,Ne+Xe)),k.blitFramebuffer(Kt,ee,Kt+qt,ee+Bt,Xt,ue,Xt+qt,ue+Bt,k.DEPTH_BUFFER_BIT,k.NEAREST);rt.bindFramebuffer(k.READ_FRAMEBUFFER,null),rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(pt!==0||N.isRenderTargetTexture||It.has(N)){let de=It.get(N),Qe=It.get(nt);rt.bindFramebuffer(k.READ_FRAMEBUFFER,I),rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,B);for(let qn=0;qn<Gt;qn++)Ui?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,de.__webglTexture,pt,he+qn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,de.__webglTexture,pt),rs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Qe.__webglTexture,Ot,Ne+qn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Qe.__webglTexture,Ot),pt!==0?k.blitFramebuffer(Kt,ee,Kt+qt,ee+Bt,Xt,ue,Xt+qt,ue+Bt,k.COLOR_BUFFER_BIT,k.NEAREST):rs?k.copyTexSubImage3D(jt,Ot,Xt,ue,Ne+qn,Kt,ee,qt,Bt):k.copyTexSubImage2D(jt,Ot,Xt,ue,Kt,ee,qt,Bt);rt.bindFramebuffer(k.READ_FRAMEBUFFER,null),rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else rs?N.isDataTexture||N.isData3DTexture?k.texSubImage3D(jt,Ot,Xt,ue,Ne,qt,Bt,Gt,we,on,Te.data):nt.isCompressedArrayTexture?k.compressedTexSubImage3D(jt,Ot,Xt,ue,Ne,qt,Bt,Gt,we,Te.data):k.texSubImage3D(jt,Ot,Xt,ue,Ne,qt,Bt,Gt,we,on,Te):N.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ot,Xt,ue,qt,Bt,we,on,Te.data):N.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ot,Xt,ue,Te.width,Te.height,we,Te.data):k.texSubImage2D(k.TEXTURE_2D,Ot,Xt,ue,qt,Bt,we,on,Te);rt.pixelStorei(k.UNPACK_ROW_LENGTH,pn),rt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,be),rt.pixelStorei(k.UNPACK_SKIP_PIXELS,ss),rt.pixelStorei(k.UNPACK_SKIP_ROWS,ln),rt.pixelStorei(k.UNPACK_SKIP_IMAGES,so),Ot===0&&nt.generateMipmaps===!0&&nt.mipmapsAutoUpdate===!0&&k.generateMipmap(jt),rt.unbindTexture()},this.initRenderTarget=function(N){It.get(N).__webglFramebuffer===void 0&&yt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?yt.setTextureCube(N,0):N.isData3DTexture?yt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?yt.setTexture2DArray(N,0):yt.setTexture2D(N,0),rt.unbindTexture()},this.resetState=function(){G=0,U=0,z=null,rt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var xr=(i,t)=>Math.round(i[t]*2)*1e6+Math.round(i[t+1]*2);function pd(i){let t=new Map,e=new Uint8Array(i.length),n=[];for(let s=0;s<i.length;s++){let r=i[s].pts;if(!(r.length<4))for(let a of[0,r.length-2]){let o=xr(r,a),c=t.get(o);c===void 0?t.set(o,s):typeof c=="number"&&c!==s&&i[c].w===i[s].w?t.set(o,[c,s]):t.set(o,null)}}for(let s=0;s<i.length;s++){let a=function(u){let f=[],d=s,g=xr(r.pts,u?0:r.pts.length-2);for(;Array.isArray(t.get(g));){let m=t.get(g),h=m[0]===d?m[1]:m[0];if(e[h])break;let b=i[h].pts,p=xr(b,0)===g?2:-2;for(let _=p>0?2:b.length-4;_>=0&&_<b.length;_+=p)f.push(b[_],b[_+1]);g=xr(b,p>0?b.length-2:0),d=h,e[h]=1}return f};if(e[s]||i[s].pts.length<4)continue;let r=i[s];e[s]=1;let o=a(!1),c=a(!0);if(!c.length&&!o.length){n.push(r);continue}let l=new Float32Array(c.length+r.pts.length+o.length);for(let u=0;u<c.length;u+=2)l[c.length-2-u]=c[u],l[c.length-1-u]=c[u+1];l.set(r.pts,c.length),l.set(o,c.length+r.pts.length),n.push({pts:l,w:r.w})}return n}function d_(i,t,e,n){let s=t.x-i.x,r=t.y-i.y,a=(s*t.v-r*t.u)/e,o=(s*i.v-r*i.u)/e,c=(t.r+i.r*n)/Math.abs(e),l=(i.r+t.r*n)/Math.abs(e);if(a<-c||a>i.len+c||o<-l||o>t.len+l)return;function u(f,d,g){var b;let m=f.start+Se.clamp(d,0,f.len),h=Math.min(g,f.r*2.5)+.6;((b=f.row).gaps??(b.gaps=[])).push([m-h,m+h])}u(i,a,c),u(t,o,l)}function md(i){let t=new Map;for(let e of i){let n=e.pts,s=e.w/2,r=0;for(let a=2;a<n.length;a+=2){let o=n[a-2],c=n[a-1],l=n[a]-o,u=n[a+1]-c,f=Math.hypot(l,u);if(!f)continue;let d={row:e,x:o,y:c,r:s,len:f,start:r,u:l/f,v:u/f};r+=f;let g=Math.floor((Math.min(o,n[a])-s)/64),m=Math.floor((Math.max(o,n[a])+s)/64),h=Math.floor((Math.min(c,n[a+1])-s)/64),b=Math.floor((Math.max(c,n[a+1])+s)/64);for(let p=g;p<=m;p++)for(let _=h;_<=b;_++){let v=p*1e4+_,x=t.get(v);x||t.set(v,x=[]);for(let S of x){if(S.seen===d||S.row===e)continue;S.seen=d;let R=d.u*S.v-d.v*S.u;Math.abs(R)<.2||d_(d,S,R,Math.abs(d.u*S.u+d.v*S.v))}x.push(d)}}}for(let e of i){if(!e.gaps)continue;let n=[];for(let s of e.gaps.sort((r,a)=>r[0]-a[0])){let r=n.at(-1);r&&s[0]<r[1]+2?r[1]=Math.max(r[1],s[1]):n.push(s)}e.gaps=n}}function gd(i,t=900){let e=[];for(let n of i){let s=n.pts,r=0,a=0,o=0;for(let c=2;c<s.length;c+=2){let l=Math.hypot(s[c]-s[c-2],s[c+1]-s[c-1]);o-a>=t&&l>0&&c<s.length-2&&xr(s,0)!==xr(s,s.length-2)&&(e.push({...n,pts:s.slice(r,c+2),offset:a,cutStart:r>0,cutEnd:!0}),r=c-2,a=o),o+=l}e.push(r?{...n,pts:s.slice(r),offset:a,cutStart:!0}:n)}return e}function p_({pts:i,offset:t=0,cutStart:e,cutEnd:n},s,r,a){let o=[],c=t;for(let d=0;d<i.length;d+=2){let g=i[d],m=i[d+1],h=o.at(-1);if(h){let b=Math.hypot(g-h.x,m-h.y);if(b<.01)continue;h.len=b,h.u=(g-h.x)/b,h.v=(m-h.y)/b,c+=b}o.push({x:g,y:m,dist:c})}if(o.length<2)return;let l=o[0],u=o.at(-1),f=u.x===l.x&&u.y===l.y&&o.length>3;f&&Object.assign(u,{u:l.u,v:l.v,len:l.len});for(let d=0;d<o.length;d++){let g=o[d],m=d===0?f?o.at(-2):null:o[d-1],{x:h,y:b,dist:p}=g;if(!m||!g.len){let{u:U,v:z}=m||g,V=m?1:-1;if(m?n:e){let H=-V*(m||g).len/2;a(p+H,h+U*H,b+z*H,-z*s,U*s);continue}let X=r==="rail"?0:s*.7;m&&a(p,h,b,-z*s,U*s),X&&a(p+V*X,h+V*U*X,b+V*z*X,-z*s*.7,U*s*.7),m||a(p,h,b,-z*s,U*s);continue}let _=Math.atan2(m.u*g.v-m.v*g.u,m.u*g.u+m.v*g.v),v=Math.abs(_),x=Math.tan(v/2),S=.47*Math.min(m.len,g.len),R=f&&(g===l||g===u);if(v<(r==="minor"?.52:.2)&&x*s<=S){let U=s/(1+Math.cos(_));a(p,h,b,-(m.v+g.v)*U,(m.u+g.u)*U);continue}let y=Math.min(S,s*(r==="river"?3:1.8)*x),M=y/x,D=Math.sign(_),C=h-m.u*y-m.v*D*M,T=b-m.v*y+m.u*D*M,P=Math.max(0,M-s),F=M+s,I=(P+F)/2,B=(F-P)/2,G=Math.ceil(v/(r==="minor"?.48:.25));R&&(G+=G%2);for(let U=0;U<=G;U++){let z=U/G;if(f&&(g===l&&z<.5||g===u&&z>.5))continue;let V=Math.cos(_*z),X=Math.sin(_*z),H=-m.v*V-m.u*X,Q=m.u*V-m.v*X;a(p+y*(2*z-1),C-H*D*I,T-Q*D*I,H*B,Q*B)}}}function bd(i,t,e){let n=[],s=[],r=[],a=[],o=e==="major",c=typeof t=="function",l=o?.1:e==="river"?.035:0,u=l?[-1,0,1]:[-1,1];for(let g of i){let p=function(x,S,R,y,M,D){let C=n.length/3;for(let T of u){let P=S+T*y,F=R+T*M,I=c?t(P,F):t;n.push(P,T===0?I+l:I,-F),e!=="minor"&&s.push(x,T*m,m),o&&a.push(D)}if(h)for(let T=C;T<C+u.length-1;T++){let P=T-u.length;r.push(P,T,T+1,P,T+1,P+1)}},m=g.w/2,h,b=0,_=g.gaps?.flatMap(([x,S])=>[x-.25,x,S,S+.25])??[],v=x=>x%4===0||x%4===1?255:0;p_(g,m,e,(x,S,R,y,M)=>{for(;b<_.length&&_[b]<=x;){let D=_[b];if(h&&D>h.t&&D<x){let C=(D-h.t)/(x-h.t),T=(P,F)=>P+(F-P)*C;p(D,T(h.x,S),T(h.y,R),T(h.nx,y),T(h.ny,M),v(b+1))}b++}p(x,S,R,y,M,v(b)),h={t:x,x:S,y:R,nx:y,ny:M}})}let f=new ie;f.setAttribute("position",new Vt(n,3)),e!=="minor"&&f.setAttribute("aRd",new Vt(s,3)),o&&f.setAttribute("aPaint",new Kr(a,1,!0));let d=new Int8Array(n.length);for(let g=1;g<d.length;g+=3)d[g]=127;return f.setAttribute("normal",new ne(d,3,!0)),f.setIndex(r),f}function _r(i,t,e=0){let n=new Le;for(let s=0;s<i.length;s+=2){let r=i[s],a=-i[s+1];n.min.x=Math.min(n.min.x,r),n.max.x=Math.max(n.max.x,r),n.min.z=Math.min(n.min.z,a),n.max.z=Math.max(n.max.z,a)}return n.min.y=0,n.max.y=t,n.expandByScalar(e)}function m_(i){i.removeFromParent(),i.traverse(t=>{t.isInstancedMesh?t.dispose():t.geometry?.dispose()})}var hc=class{constructor(){ki(this,"world",new Zn);ki(this,"tall",new Zn);ki(this,"matrix",new ae);ki(this,"previous",new ae);ki(this,"stretch",new W);ki(this,"sphere",new kn);ki(this,"layers",[])}sync(t,e,n,s,r){return t.updateMatrixWorld(),this.matrix.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.previous.equals(this.matrix)&&this.scale===e&&this.height===n&&this.eco===s&&this.lights===r?!1:(this.previous.copy(this.matrix),this.world.setFromProjectionMatrix(this.matrix),this.matrix.scale(this.stretch.set(1,e,1)),this.tall.setFromProjectionMatrix(this.matrix),Object.assign(this,{scale:e,height:n,eco:s,lights:r}),!0)}contains(t){for(let e of this.tall.planes){let n=e.normal;if(n.x*(n.x>0?t.min.x:t.max.x)+n.y*(n.y>0?t.min.y:t.max.y)+n.z*(n.z>0?t.min.z:t.max.z)+e.constant<0)return!1}return!0}visible(t,e,n,s,r=!0){return this.sphere.center.set(t,e,n),this.sphere.radius=s,(r?this.tall:this.world).intersectsSphere(this.sphere)}add(t,e,n,{scaled:s=!1,level:r=()=>1,update:a}={}){this.layers.push({parent:t,bounds:e,create:n,scaled:s,level:r,update:a,object:null,mode:0})}batch(t,e,n,s,r,a=600){let o=new Map;for(let c of e){let l=n(c);if(l.isEmpty())continue;let u=Math.floor((l.min.x+l.max.x)/(2*a))+","+Math.floor((l.min.z+l.max.z)/(2*a));o.has(u)||o.set(u,{bounds:new Le,items:[]});let f=o.get(u);f.bounds.union(l),f.items.push(c)}for(let{bounds:c,items:l}of o.values())this.add(t,c,u=>s(l,u),r)}update(){let t=!1;for(let e of this.layers){let s=(e.scaled?this.tall:this.world).intersectsBox(e.bounds)?e.level(this):0;e.mode!==s&&(e.object&&m_(e.object),e.object=s?e.create(s):null,e.object&&e.parent.add(e.object),e.mode=s,t=!0),e.object&&e.update?.(e.object,this)}return t}};function Ii(i){if(i.visible=i.count>0,!!i.visible){i.frustumCulled=!1;for(let t of[i.instanceMatrix,i.instanceColor])t&&(t.clearUpdateRanges(),t.addUpdateRange(0,i.count*t.itemSize),t.needsUpdate=!0)}}function $t(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ie;c.morphTargetsRelative=o;let l=0;for(let u=0;u<i.length;++u){let f=i[u],d=0,g=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(e){let u=0,f=[];for(let d=0;d<i.length;++d){let g=i[d].index;for(let m=0;m<g.count;++m)f.push(g.getX(m)+u);u+=i[d].attributes.position.count}c.setIndex(f)}for(let u in r){let f=xd(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){let g=[];for(let h=0;h<a[u].length;++h)g.push(a[u][h][d]);let m=xd(g);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}}return c}function xd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new ne(a,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=c/e;for(let d=0,g=u.count;d<g;d++)for(let m=0;m<e;m++){let h=u.getComponent(d,m);o.setComponent(d+f,m,h)}}else a.set(u.array,c);c+=u.count*e}return s!==void 0&&(o.gpuType=s),o}function _d(i,t=Math.PI/3){let e=i.index?i.toNonIndexed():i,n=e.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let x=0;x<s;x++)r[3*x+0]=n.getX(x),r[3*x+1]=n.getY(x),r[3*x+2]=n.getZ(x)}let a=Math.cos(t),o=(1+1e-10)*100,c=s/3,l=new Float64Array(c*3);for(let x=0;x<c;x++){let S=9*x,R=r[S+0],y=r[S+1],M=r[S+2],D=r[S+3],C=r[S+4],T=r[S+5],P=r[S+6],F=r[S+7],I=r[S+8],B=P-D,G=F-C,U=I-T,z=R-D,V=y-C,X=M-T,H=G*X-U*V,Q=U*z-B*X,it=B*V-G*z,K=1/(Math.sqrt(H*H+Q*Q+it*it)||1);l[3*x+0]=H*K,l[3*x+1]=Q*K,l[3*x+2]=it*K}let u=new Int32Array(s),f=new Float64Array(s*3),d=1;for(;d<s*2;)d<<=1;let g=d-1,m=new Int32Array(d),h=0;for(let x=0;x<s;x++){let S=3*x,R=Math.trunc(r[S+0]*o),y=Math.trunc(r[S+1]*o),M=Math.trunc(r[S+2]*o),D=(Math.imul(R,73856093)^Math.imul(y,19349663)^Math.imul(M,83492791))&g;for(;;){let C=m[D];if(C===0){let P=3*h;f[P+0]=R,f[P+1]=y,f[P+2]=M,m[D]=h+1,u[x]=h++;break}let T=3*(C-1);if(f[T+0]===R&&f[T+1]===y&&f[T+2]===M){u[x]=C-1;break}D=D+1&g}}let b=new Int32Array(h+1);for(let x=0;x<s;x++)b[u[x]+1]++;for(let x=0;x<h;x++)b[x+1]+=b[x];let p=new Int32Array(s),_=b.slice(0,h);for(let x=0;x<c;x++){let S=3*x;p[_[u[S+0]]++]=x,p[_[u[S+1]]++]=x,p[_[u[S+2]]++]=x}let v=new Float32Array(s*3);for(let x=0;x<c;x++){let S=3*x,R=l[S+0],y=l[S+1],M=l[S+2];for(let D=0;D<3;D++){let C=S+D,T=u[C],P=0,F=0,I=0;for(let G=b[T],U=b[T+1];G<U;G++){let z=3*p[G],V=l[z+0],X=l[z+1],H=l[z+2];R*V+y*X+M*H>a&&(P+=V,F+=X,I+=H)}let B=1/(Math.sqrt(P*P+F*F+I*I)||1);v[3*C+0]=P*B,v[3*C+1]=F*B,v[3*C+2]=I*B}}return e.setAttribute("normal",new ne(v,3,!1)),e}var uc=[1,1,1],wd=[.045,.065,.09],Mn=[.075,.078,.088],uh=[.04,.042,.048],Es=[.72,.74,.78],g_=[.95,.94,.9],vd=[.72,.035,.03],yd=[.92,.92,.9];var Md=[.08,.3,.95],Sd=[.9,.06,.07],b_=[.018,.075,.26],Di={car:{wx:[1.36,-1.3],r:.32,side:.88,rail:[-1.5,.3,1.71],nose:[2.16,.7],tail:[-2.14,.86],st:[[-2.16,.72,.8,.7,.56,"b"],[-2.1,.9,.96,.83,.7,"b"],[-2.02,.98,1.08,.87,.72,"rg"],[-1.74,1.01,1.6,.88,.66,"q"],[-1.54,1.01,1.65,.88,.67,"g"],[-.64,.99,1.68,.88,.67,"p"],[-.54,.99,1.68,.88,.67,"g"],[.3,.97,1.67,.88,.66,"p"],[.38,.97,1.66,.88,.66,"g"],[.6,.97,1.62,.88,.65,"ws"],[1.3,.96,1.05,.87,.74,"b"],[1.78,.9,.99,.85,.72,"b"],[2.08,.8,.87,.8,.66,"b"],[2.2,.62,.68,.68,.55]]},hatch:{wx:[1.16,-1.16],r:.29,side:.83,nose:[1.82,.66],tail:[-1.8,.86],st:[[-1.83,.7,.78,.68,.54,"b"],[-1.78,.9,.97,.78,.66,"rg"],[-1.36,.99,1.44,.82,.6,"q"],[-1.16,.97,1.5,.83,.62,"g"],[-.36,.94,1.54,.83,.62,"p"],[-.28,.94,1.54,.83,.62,"g"],[.34,.92,1.5,.83,.61,"ws"],[1.02,.9,.99,.82,.7,"b"],[1.46,.84,.92,.8,.68,"b"],[1.74,.74,.81,.75,.62,"b"],[1.86,.58,.64,.64,.52]]},suv:{wx:[1.46,-1.36],r:.38,side:.94,lift:.1,clad:!0,rail:[-1.6,.3,1.87],nose:[2.34,.86],tail:[-2.3,1.02],st:[[-2.32,.84,.92,.78,.6,"b"],[-2.26,1.06,1.12,.9,.76,"rg"],[-1.92,1.16,1.74,.93,.7,"q"],[-1.66,1.14,1.81,.94,.72,"g"],[-.72,1.11,1.84,.94,.72,"p"],[-.6,1.11,1.84,.94,.72,"g"],[.28,1.08,1.82,.94,.71,"p"],[.38,1.08,1.8,.94,.71,"g"],[.58,1.08,1.77,.94,.7,"ws"],[1.24,1.07,1.17,.93,.82,"b"],[1.86,1.03,1.12,.92,.8,"b"],[2.24,.94,1.02,.87,.74,"b"],[2.38,.72,.8,.76,.62]]},mpvLux:{wx:[1.52,-1.5],r:.34,side:.92,bigGrille:!0,nose:[2.44,.74],tail:[-2.42,1.06],st:[[-2.44,.8,.9,.8,.64,"b"],[-2.4,1.02,1.1,.88,.74,"rg"],[-2.16,1.06,1.8,.91,.72,"q"],[-1.9,1.06,1.88,.92,.75,"g"],[-.76,1.04,1.91,.92,.75,"p"],[-.66,1.04,1.91,.92,.75,"g"],[.5,1.02,1.89,.92,.74,"p"],[.6,1.02,1.88,.92,.74,"g"],[.98,1.02,1.8,.92,.72,"ws"],[1.72,1,1.1,.91,.8,"b"],[2.18,.95,1.03,.89,.76,"b"],[2.4,.84,.92,.84,.7,"b"],[2.48,.6,.68,.76,.62]]},sedan:{wx:[1.44,-1.4],r:.32,side:.91,nose:[2.36,.66],tail:[-2.36,.86],st:[[-2.38,.7,.78,.74,.58,"b"],[-2.32,.88,.95,.84,.7,"b"],[-1.78,.93,1.03,.89,.72,"rg"],[-1.06,.93,1.39,.91,.62,"g"],[-.5,.92,1.45,.91,.64,"p"],[-.4,.92,1.46,.91,.64,"g"],[.22,.9,1.42,.91,.63,"ws"],[1.06,.88,.97,.9,.74,"b"],[1.72,.82,.91,.88,.72,"b"],[2.22,.72,.79,.82,.66,"b"],[2.4,.56,.62,.68,.54]]},evMicro:{wx:[.98,-.98],r:.27,side:.75,blackRoof:!0,nose:[1.46,.78],tail:[-1.46,.92],st:[[-1.48,.72,.8,.62,.5,"b"],[-1.44,.96,1.04,.7,.58,"rg"],[-1.2,1,1.5,.74,.55,"q"],[-.96,.98,1.59,.75,.57,"g"],[.02,.95,1.63,.75,.58,"p"],[.1,.95,1.63,.75,.58,"g"],[.42,.95,1.57,.75,.56,"ws"],[1.08,.94,1.04,.74,.62,"b"],[1.36,.84,.93,.7,.58,"b"],[1.48,.62,.7,.62,.5]]},pickup:{wx:[1.5,-1.36],r:.37,side:.9,lift:.1,clad:!0,nose:[2.4,.86],tail:[-2.46,.86],st:[[-2.48,.96,1,.86,.8,"bed"],[-2.4,1.04,1.08,.9,.84,"bed"],[-.92,1.04,1.08,.9,.84,"b"],[-.84,1.04,1.1,.9,.78,"rg"],[-.66,1.04,1.66,.9,.67,"g"],[-.02,1.04,1.74,.9,.69,"p"],[.08,1.04,1.74,.9,.69,"g"],[.62,1.04,1.7,.9,.68,"ws"],[1.22,1.03,1.12,.89,.78,"b"],[1.9,1,1.08,.88,.76,"b"],[2.3,.92,.99,.84,.7,"b"],[2.44,.72,.78,.74,.6]]},vanCommuter:{wx:[1.56,-1.5],r:.35,side:.94,nose:[2.56,.7],tail:[-2.54,.98],st:[[-2.56,1.1,2.06,.86,.74,"q"],[-2.48,1.14,2.16,.93,.8,"q"],[-2.22,1.14,2.22,.94,.82,"g"],[-1.02,1.13,2.25,.94,.83,"p"],[-.92,1.13,2.25,.94,.83,"g"],[.5,1.12,2.24,.94,.82,"p"],[.62,1.12,2.23,.94,.82,"g"],[1.24,1.12,2.12,.94,.79,"ws"],[2.02,1.1,1.22,.93,.8,"b"],[2.46,.92,1.02,.89,.74,"b"],[2.6,.6,.68,.78,.64]]}};Di.taxi={...Di.car,rail:null,crown:1.68};Di.patwal={...Di.sedan,livery:"police",bar:1.46,strobe:4};Di.ambulance={...Di.vanCommuter,livery:"ambulance",bar:2.18,barX:.95,strobe:5,st:Di.vanCommuter.st.map((i,t)=>t===2||t===4?[...i.slice(0,5),"q"]:t===3?[...i.slice(0,5),"q"]:i)};function fh(i,t,e,n,s){let r=i.index?i.toNonIndexed():i,a=r.attributes.position.count,o=new Float32Array(a*3);r.deleteAttribute("uv");for(let c=0;c<a;c++)o.set(t,c*3);r.setAttribute("color",new ne(o,3));for(let[c,l]of[["aLight",e],["aPaint",n],["aMatId",s]])r.setAttribute(c,new ne(new Float32Array(a).fill(l),1));return r}var x_=(i,[t,e,n,s,r])=>{let a=i.lift||0,o=n-e>.3;return[[t,.2+a,s*.93],[t,.36+a,s*.985],[t,.36+a+(e-.36-a)*.5,s],[t,e,s*.97],o?[t,n-.1,s*.97+(r-s*.97)*.84]:[t,e+(n-e)*.5,(s*.97+r)/2],[t,n-.015,r],[t,n+.035,0]]};function __(i,t){let e=i.livery?[.9,.91,.91]:uc,n=i.livery?0:1,s=[],r=[],a=[],o=[],c=[],l=(v,x,S,R,[y,M,D])=>{for(let C of R?[[v,x,S],[v,S,R]]:[[v,x,S]])for(let T of C)s.push(...T),r.push(...y),a.push(0),o.push(M),c.push(D)},u=[e,n,0],f=[wd,0,1],d=[Mn,0,4],g=[b_,0,0],m=i.blackRoof?d:u,h=t?i.st.filter((v,x,S)=>x===0||v[5]!=="g"||S[x-1][5]!=="p"):i.st,b=h.map(v=>x_(i,v)),p=(v,x,S)=>v===0?d:v===1?i.clad&&x!=="x"?i.livery?g:u:i.livery==="police"?g:u:v===2?i.livery==="police"&&S>1.2?g:u:v===3?x==="g"||x==="ws"?f:x==="p"?d:u:v===4?m:x==="ws"||x==="rg"?f:x==="bed"?d:x==="b"?u:m;for(let v=0;v+1<b.length;v++){let x=t&&h[v][5]==="p"?"g":h[v][5],S=h[v][0];for(let R=0;R<6;R++){let y=b[v][R],M=b[v+1][R],D=b[v+1][R+1],C=b[v][R+1],T=p(R,x,S);l(y,M,D,C,T);let P=F=>[F[0],F[1],-F[2]];l(P(y),P(C),P(D),P(M),T)}}for(let[v,x]of[[b[0],-1],[b[b.length-1],1]])for(let S=0;S<6;S++){let R=C=>[C[0],C[1],-C[2]],y=v[S],M=v[S+1],D=S===0?d:u;x>0?l(y,R(y),R(M),M,D):l(y,M,R(M),R(y),D)}let _=new ie;_.setAttribute("position",new Vt(s,3)),_.computeVertexNormals(),_=_d(_,.62),_.setAttribute("color",new Vt(r,3));for(let[v,x]of[["aLight",a],["aPaint",o],["aMatId",c]])_.setAttribute(v,new Vt(x,1));return _}function Ha(i,t){let e=i.st;for(let n=0;n+1<e.length;n++)if(t<=e[n+1][0]){let s=Math.max(0,(t-e[n][0])/(e[n+1][0]-e[n][0]));return e[n][3]+(e[n+1][3]-e[n][3])*s}return e[e.length-1][3]}function dh(i,t=!0,e=!1){let n=Di[i],s=[__(n,e)],r=n.livery?0:1,{r:a,wx:o,nose:c,tail:l,side:u}=n,f=n.lift||0,d=(v,x,S,R,y,M,D,C=0,T=0,P=4,F=0)=>{let I=new un(v,x,S);F&&I.rotateZ(F),s.push(fh(I.translate(R,y,M),D,C,T,P))},g=c[0]-l[0],m=(c[0]+l[0])/2;d(g*.94,.16,u*1.7,m,.24+f,0,Mn);for(let v of o)for(let x of[-1,1]){let S=Ha(n,v),R=S+.004,y=t?16:e?6:8,M=C=>x<0?C.rotateY(Math.PI):C,D=(C,T,P,F)=>s.push(fh(M(C).translate(v,a,x*(R+T)),P,0,0,F));if(!e)D(new qi(a+.075,y,0,Math.PI),.004,Mn,4);else{D(new qi(a,y),.03,uh,2);continue}if(s.push(fh(new ze(a,a,.24,y,1,!0).rotateX(Math.PI/2).translate(v,a,x*(R-.085)),uh,0,0,2)),D(new ar(a*.62,a,y,1),.036,uh,2),t){D(new qi(a*.64,12),.016,Mn,4),D(new ar(a*.56,a*.66,y,1),.04,Es,3);for(let C=0;C<5;C++){let T=C/5*Math.PI*2;D(new $n(a*.58,a*.13).translate(a*.3,0,0).rotateZ(T),.032,Es,3)}}else D(new qi(a*.64,y),.034,[.5,.52,.55],4)}let h=Ha(n,c[0]-.1),b=Ha(n,l[0]+.08),p=i==="vanCommuter"||i==="ambulance";for(let v of[-1,1]){d(.22,.12,.34,c[0]-.08,c[1]+.08,v*(h-.21),g_,1,0,0,-.18),p?d(.08,.5,.16,l[0]-.02,l[1]+.12,v*(b-.13),vd,2,0,0):d(.12,.15,.34,l[0]+.04,l[1],v*(b-.2),vd,2,0,0,.12);let x=n.st.find(D=>D[5]==="ws"),S=x[1]+.1;if(d(.14,.12,.2,x[0]+.34,S,v*(x[3]+.06),n.livery?Mn:uc,0,r,0),!t)continue;let R=n.st.filter(D=>D[5]==="g"||D[5]==="p"),y=[R[0][0],...n.st.filter(D=>D[5]==="p").map(D=>D[0]+.04),x[0]+.45],M=.42+f;for(let D of y){let C=n.st.find(T=>T[0]>=D);d(.014,C[1]-M,.008,D,(C[1]+M)/2,v*(Ha(n,D)-.006),Mn)}for(let D of y.slice(1))d(.17,.035,.035,D-.24,x[1]-.1,v*(Ha(n,D)-.002),Es,0,0,3);d(y[y.length-1]-y[0],.02,.012,(y[0]+y[y.length-1])/2,x[1]+.012,v*(u*.97),Es,0,0,3),n.rail&&d(n.rail[1]-n.rail[0],.045,.045,(n.rail[0]+n.rail[1])/2,n.rail[2]-.01,v*(u*.7),Es,0,0,3),p||d(.1,.08,.2,c[0]-.02,.4+f,v*(h-.2),[.9,.9,.84],1,0,0)}let _=n.bigGrille?.42:.17;if(d(.06,_,h*1.02,c[0]+.02,c[1]-_/2+.09,0,Mn),d(.06,.12,h*1.2,c[0]+.01,.34+f,0,Mn),t){if(d(.03,.03,h*1.06,c[0]+.05,c[1]+.1,0,Es,0,0,3),n.bigGrille)for(let v=0;v<4;v++)d(.03,.022,h*.94,c[0]+.05,c[1]-.02-v*.09,0,Es,0,0,3);d(.03,.11,.42,c[0]+.06,.42+f,0,yd,0,0,0)}if(d(.03,.12,.44,l[0]-.035,Math.max(.6+f,l[1]-.16),0,yd,0,0,0),d(.08,.14,b*1.6,l[0],.36+f,0,Mn),p&&(d(.02,.62,b*1.35,l[0]-.035,1.66,0,wd,0,0,1),t&&d(.02,1.5,.02,l[0]-.045,1.2,0,Mn)),i==="pickup"){for(let v of[-1,1])d(1.56,.06,.1,-1.66,1.12,v*.8,uc,0,1,0);d(.1,.06,1.6,-2.4,1.12,0,uc,0,1,0)}if(t&&!p&&!n.bar&&i!=="pickup"&&d(.18,.08,.04,n.st.find(v=>v[5]==="g")[0]+.1,n.st.find(v=>v[5]==="g")[2]+.06,0,Mn,0,0,4,-.25),n.crown&&(d(.3,.06,.62,-.18,n.crown+.03,0,Mn),d(.24,.17,.56,-.18,n.crown+.13,0,[1,.92,.7],3,0,0)),n.bar){let v=n.barX??-.2,x=n.bar,S=n.strobe===4?Md:Sd;d(.3,.07,1.22,v,x+.06,0,Mn);for(let R of[-1,1])d(.24,.14,.46,v,x+.16,R*.36,S,n.strobe,0,0);if(d(.24,.12,.24,v,x+.15,0,[.9,.92,.94],0,0,0),n.livery==="ambulance")for(let R of[-1,1])d(.16,.12,.34,-2.3,2.26,R*.52,S,5,0,0),d(3.3,.5,.012,-.5,1.64,R*.89,[.5,.58,.62],0,0,1),d(4.4,.13,.012,-.2,.98,R*.946,Sd,0,0,0);if(n.livery==="police"){for(let R of[-1,1])d(.06,.07,.2,c[0]+.04,.6,R*.2,Md,4,0,0);d(.02,.6,.02,-1.5,1.35,.3,Mn)}}return $t(s)}var v_=Object.keys(Di);function Td(){let i={};for(let t of v_)i[t]=dh(t,!0),i[`_${t}Box`]=dh(t,!1),i[`_${t}Far`]=dh(t,!1,!0);return i}function Ed(i){let{TJW:t,TJB:e,TJS:n,DK:s,CHRM:r,TRIM:a,BUMP:o,HEAD:c,TAIL:l,AMB:u,prep:f,taperZ:d,sculptBody:g,addWheelFlares:m,box:h,ext:b,cyl:p,cap:_,ball:v,wheelSet:x,vehGeo:S,boxWheels:R}=i,y=[.64,.45,.32],M=[.14,.17,.24],D=[.09,.09,.1],C=[.8,.82,.85],T=[.12,.56,1],P=[1,.1,.1],F=(E,$={})=>{let{x:ot=-.14,ySeat:O=.8,lean:q=-.18,jacketPt:at=1,jacketCol:J=[1,1,1],helmetPt:tt=3,helmetCol:k=[1,1,1],isSport:_t=!1,hasBackpack:Mt=!1,isPillion:Rt=!1,gripX:rt=.36,gripY:Lt=1.02,gripZ:It=.28,footX:yt=.14,footY:L=.34,footZ:A=.21}=$,Z=_t?.38:.42,dt=O+(_t?.32:.37),lt=ot+(_t?.1:Rt?.02:-.02),vt=lt+Math.sin(-q)*.26+(_t?.08:.02),At=dt+(_t?.3:.39);E.push(h(.24,.14,.32,ot,O+.06,0,M,0,0,0,0,4));for(let ft of[-1,1]){let bt=_t?ot+.24:Rt?ot+.2:ot+.28,Dt=_t?O-.08:O-.05,Y=ft*.13,Et=ft*(Rt?.19:.17),gt=bt-ot,Nt=Dt-(O+.04);E.push(_(.068,Math.max(.14,Math.hypot(gt,Nt)-.1),(ot+bt)*.5,(O+.04+Dt)*.5,(Y+Et)*.5,M,0,0,Math.atan2(Nt,gt)-Math.PI*.5,0,4));let Ft=yt-bt,Ut=L-Dt;E.push(_(.054,Math.max(.16,Math.hypot(Ft,Ut)-.08),(bt+yt)*.5,(Dt+L)*.5,(Et+ft*A)*.5,M,0,0,Math.atan2(Ut,Ft)-Math.PI*.5,0,4)),E.push(h(.18,.08,.095,yt+.04,L-.02,ft*A,D,0,0,0,0,4))}E.push(_(.155,Z*.58,lt,dt,0,J,0,at,q,0,4)),E.push(h(.22,.14,.38,lt+.02,dt+.14,0,J,0,at,q,0,4));for(let ft of[-1,1]){let bt=lt+.02,Dt=dt+.14,Y=ft*.19,Et=Rt?ot+.24:rt,gt=Rt?O+.22:Lt,Nt=Rt?ft*.17:ft*It,Ft=Et-bt,Ut=gt-Dt;E.push(_(.048,Math.max(.18,Math.hypot(Ft,Ut)-.08),(bt+Et)*.5,(Dt+gt)*.5,(Y+Nt)*.5,J,0,at,Math.atan2(Ut,Ft)-Math.PI*.5,0,4)),E.push(v(.042,Et,gt,Nt,_t?a:y,0,0,1,1,1,4))}E.push(p(.052,.058,.09,6,vt-.01,At-.13,0,y,0,0,"y",0,4)),E.push(v(.152,vt,At,0,k,0,tt,_t?1.16:1.06,1.02,.96,0)),E.push(h(.09,.1,.22,vt+.125,At+.005,0,s,0,0,_t?-.18:-.05,0,1)),_t&&E.push(h(.1,.05,.16,vt-.13,At+.04,0,a,0,0,.25,0,4)),Mt&&E.push(h(.16,.32,.27,lt-.19,dt+.02,0,[.13,.14,.17],0,0,q,0,4))},I=(E,$=2,ot=[1,1,1],O=!1)=>{let q=O?-.96:-.82;for(let at of[.64,-.6])E.push(p(.28,.28,.125,10,at,.28,0,[.05,.052,.056],0,0,"x",Math.PI*.5,2)),E.push(p(.16,.16,.135,8,at,.28,0,r,0,0,"x",Math.PI*.5,3));for(let at of[-1,1])E.push(p(.024,.024,.58,6,.54,.56,at*.095,r,0,0,"z",.34,3));E.push(h(.32,.08,.16,.64,.56,0,ot,0,$,.18)),E.push(h(.68,.1,.4,.06,.34,0,a,0,0,0,0,4)),E.push(b([[.36,.34],[.66,.38],[.76,.72],[.64,1],[.46,1],[.34,.62]],.42,.03,ot,0,$,0,-1,{noseTaper:.24,tailTaper:.08,crownY:.015,swell:.06})),E.push(h(.22,.16,.36,.52,1.04,0,ot,0,$)),E.push(p(.022,.022,.64,6,.44,1.04,0,a,0,0,"x",Math.PI*.5,4));for(let at of[-1,1])E.push(p(.012,.012,.16,5,.48,1.14,at*.22,a,0,0,"y",0,4)),E.push(h(.06,.08,.11,.47,1.22,at*.26,a,0,0,0,0,4));E.push(h(.07,.14,.22,.77,.84,0,c,1,0,-.18)),E.push(b([[q,.58],[-.14,.46],[-.08,.72],[q+.06,.8]],.38,.025,ot,0,$)),E.push(h(O?.86:.74,.13,.34,O?-.34:-.28,.78,0,[.09,.095,.11],0,0,.04,0,4)),E.push(p(.055,.048,.52,7,-.48,.36,.17,a,0,0,"z",Math.PI*.5+.16,4)),E.push(h(.07,.12,.22,q-.02,.72,0,l,2)),E.push(h(.04,.16,.18,q-.01,.52,0,[.08,.08,.09],0,0,.22,0,4))},B=()=>{let E=[];E.push(h(2.74,.11,1.48,0,.27,0,a)),E.push(b([[-1.44,.3],[1.44,.3],[1.52,.48],[1.5,.92],[1.24,1.06],[-1.34,1.06],[-1.5,.88],[-1.5,.44]],1.42,.06,[1,1,1],0,1,0,-1,{noseTaper:.14,tailTaper:.12,crownY:.04,swell:.04,wheelXs:[.98,-.98],wheelR:.26})),E.push(d(b([[-1.36,1],[1.22,1],[.84,1.56],[-1.24,1.56],[-1.4,1.24]],1.36,.04,s,0,0,0,1,{noseTaper:.12,tailTaper:.1,crownY:.03,swell:.015,rockerTuck:0}),1,1.58,.88)),E.push(d(b([[-1.26,1.54],[.84,1.54],[.74,1.62],[-1.18,1.62]],1.22,.03,[.09,.1,.12],0,0,0,0,{noseTaper:.09,tailTaper:.08,crownY:.035,swell:0,rockerTuck:0}),1.5,1.64,.96)),m(E,[.98,-.98],.28,.27,.74),E.push(h(.06,.065,1.36,1.53,.95,0,c,1));for(let $ of[-1,1])E.push(h(.08,.14,.24,1.54,.64,$*.48,c,1)),E.push(h(.12,.09,.12,.86,1.06,$*.78,[.09,.1,.12]));return E.push(h(.06,.075,1.32,-1.52,.96,0,l,2)),E.push(h(.07,.12,.24,-1.52,.62,.48,l,2)),E.push(h(.07,.12,.24,-1.52,.62,-.48,l,2)),x(E,[.98,-.98],.68,.26,.18,.73,[.88,.9,.92]),$t(E)},G=()=>{let E=[],$=[.95,.96,.97],ot=[.05,.18,.46],O=[.94,.78,.1];E.push(h(4.26,.14,1.82,0,.34,0,a)),E.push(b([[-2.2,.36],[2.16,.36],[2.26,.56],[2.22,.92],[1.92,1.08],[1.14,1.14],[-1.96,1.16],[-2.22,1],[-2.26,.54]],1.72,.07,$,0,0,0,-1,{noseTaper:.15,tailTaper:.12,crownY:.05,swell:.045,wheelXs:[1.4,-1.38],wheelR:.36})),m(E,[1.4,-1.38],.38,.37,.91),E.push(d(b([[-2.04,1.08],[1.12,1.08],[.46,1.68],[-1.84,1.7],[-2.06,1.44]],1.62,.04,s,0,0,0,1,{noseTaper:.12,tailTaper:.1,crownY:.035,swell:.02,rockerTuck:0}),1.08,1.72,.86)),E.push(d(b([[-1.84,1.66],[.46,1.64],[.34,1.75],[-1.76,1.76]],1.4,.03,$,0,0,0,0,{noseTaper:.1,tailTaper:.08,crownY:.04,swell:0,rockerTuck:0}),1.62,1.78,.96));for(let q of[-1,1])E.push(h(.11,.62,.055,.8,1.39,q*.75,$,0,0,.72,q*-.15)),E.push(h(.14,.54,.055,-1.92,1.4,q*.74,$,0,0,-.32,q*-.15));E.push(p(.012,.018,.78,6,-1.56,2.12,.36,a,0,0,"y",0,4));for(let q of[-1,1])E.push(h(.16,.5,.07,2.34,.68,q*.42,a)),E.push(p(.032,.032,.94,8,2.36,.86,0,a,0,0,"x",Math.PI*.5,4));E.push(p(.032,.032,.94,8,2.38,.62,0,a,0,0,"x",Math.PI*.5,4)),E.push(h(.08,.1,.22,2.38,.84,.24,T,4)),E.push(h(.08,.1,.22,2.38,.84,-.24,P,5));for(let q of[-1,1])E.push(h(.14,.09,.08,-.18,1.79,q*.52,a));E.push(h(.24,.05,1.18,-.18,1.84,0,a)),E.push(h(.22,.13,.44,-.18,1.92,-.32,T,4)),E.push(h(.22,.13,.22,-.18,1.92,0,[.95,.96,.98],0,0,0,0,1)),E.push(h(.22,.13,.44,-.18,1.92,.32,P,5));for(let q of[-1,1])E.push(h(.11,.16,.36,2.26,.88,q*.62,c,1)),E.push(h(.1,.18,.42,-2.26,.96,q*.62,l,2)),E.push(h(.15,.1,.14,.88,1.16,q*.96,$));return x(E,[1.4,-1.38],.84,.36,.24,.88,r),$t(E)},U=()=>{let E=[],$=[.97,.97,.97],ot=[.86,.08,.1],O=[.06,.56,.28];E.push(h(4.86,.16,1.86,0,.34,0,o)),E.push(b([[-2.52,.38],[2.36,.38],[2.52,.56],[2.46,1.24],[2.02,2.02],[1.74,2.22],[-2.36,2.22],[-2.52,2.04]],1.82,.06,$,0,0,0,-1,{noseTaper:.12,tailTaper:.07,crownY:.045,swell:.03,wheelXs:[1.56,-1.48],wheelR:.35})),m(E,[1.56,-1.48],.37,.36,.92),E.push(h(4.82,.22,2.02,-.06,1.02,0,ot,0,0)),E.push(h(4.8,.07,2.025,-.06,.86,0,O,0,0));for(let q of[-1,1])E.push(h(.46,.14,.04,-.55,1.56,q*1.015,ot,0,0)),E.push(h(.14,.46,.04,-.55,1.56,q*1.015,ot,0,0)),E.push(h(.14,.24,.1,2.1,1.48,q*1.08,a)),E.push(h(.12,.2,.34,2.54,.82,q*.66,c,1)),E.push(h(.1,.44,.22,-2.54,.96,q*.78,l,2));return E.push(h(.28,.08,1.66,-2.62,.4,0,C,0,0,0,0,5)),E.push(b([[2.32,1.24],[2.46,1.24],[2.04,1.98],[1.9,1.98]],1.72,0,s,0,0,0,1)),E.push(h(1.12,.66,2.02,1.58,1.58,0,s,0,0,0,0,1)),E.push(h(1.5,.56,2.02,-1.45,1.58,0,[.76,.82,.86],0,0,0,0,1)),E.push(h(.28,.07,1.28,1.52,2.27,0,a)),E.push(h(.24,.16,.48,1.52,2.38,-.34,P,5)),E.push(h(.24,.16,.48,1.52,2.38,.34,T,4)),E.push(h(.2,.12,.36,-2.28,2.32,-.52,P,5)),E.push(h(.2,.12,.36,-2.28,2.32,.52,T,4)),x(E,[1.56,-1.48],.84,.35,.24,.89,r),$t(E)},z=()=>{let E=[];E.push(h(4.94,.15,1.84,0,.34,0,o)),E.push(b([[-2.56,.38],[2.42,.38],[2.6,.58],[2.56,1.18],[2.06,1.98],[1.76,2.18],[-2.4,2.18],[-2.58,1.98]],1.8,.06,[1,1,1],0,1,0,-1,{noseTaper:.12,tailTaper:.07,crownY:.045,swell:.03,wheelXs:[1.6,-1.52],wheelR:.35})),m(E,[1.6,-1.52],.37,.36,.91),E.push(b([[2.42,1.2],[2.56,1.2],[2.08,1.94],[1.94,1.94]],1.72,0,s,0,0,0,1)),E.push(h(4.32,.68,2.02,-.22,1.56,0,s,0,0,0,0,1)),E.push(h(1.85,.18,1.1,-.35,2.28,0,[.88,.9,.92],0,0,0,0,4)),E.push(h(.1,.34,1.16,2.6,.78,0,r,0,0,0,0,3));for(let $ of[-1,1])E.push(h(.14,.22,.1,2.18,1.44,$*1.05,a)),E.push(h(.12,.18,.34,2.61,.84,$*.66,c,1)),E.push(h(.1,.42,.22,-2.58,.94,$*.76,l,2));return x(E,[1.6,-1.52],.84,.35,.24,.88,r),$t(E)},V=(E,$,ot=1,O=0,q=!1)=>{let at=q?2.86:2.64;E.push(h(7.35,.26,.98,-.35+O,.84,0,[.1,.105,.12],0,0,0,0,4)),E.push(h(.28,.38,2.28,3.84+O,.68,0,o)),E.push(b([[1.76+O,.9],[3.76+O,.9],[3.88+O,1.12],[3.84+O,1.66],[3.66+O,at-.12],[3.46+O,at],[1.84+O,at],[1.74+O,at-.12]],2.14,.075,$,0,ot,0,-1,{noseTaper:.09,tailTaper:0,crownY:.04,swell:.015})),E.push(b([[3.68+O,1.68],[3.85+O,1.68],[3.68+O,at-.18],[3.54+O,at-.18]],2.02,0,s,0,0,0,1)),E.push(h(1.16,.68,2.36,2.74+O,at-.56,0,s,0,0,0,0,1)),E.push(h(.24,.11,2.14,3.74+O,at-.1,0,a,0,0,-.26)),E.push(h(.1,.48,1.56,3.87+O,1.28,0,a));for(let J of[1.16,1.28,1.4])E.push(h(.12,.045,1.46,3.89+O,J,0,r,0,0,0,0,3));for(let J of[-1,1])E.push(h(.14,.44,.09,3.52+O,2.04,J*1.24,a)),E.push(p(.018,.018,.34,6,3.52+O,2.26,J*1.15,r,0,0,"x",J*.42,3)),E.push(h(.52,.07,.22,2.78+O,.58,J*1.08,r,0,0,0,0,3)),E.push(h(2.42,.08,.58,-2.14+O,1.04,J*.96,a)),E.push(h(.12,.2,.36,3.9+O,.72,J*.8,c,1)),E.push(h(.08,.2,.4,-4.06+O,.86,J*.86,l,2)),E.push(p(.22,.22,.9,10,.72+O,.72,J*.78,[.22,.24,.28],0,0,"z",Math.PI*.5,4));x(E,[2.85+O],1,.46,.28,null,r,!1),x(E,[-1.55+O,-2.72+O],1,.46,.25,null,r,!0)},X=()=>{let E=[],$=[.46,.3,.15],ot=[.24,.16,.09];V(E,[1,1,1],1),E.push(h(5.6,.18,2.34,-1.24,1.04,0,ot,0,0,0,0,4)),E.push(h(5.58,.96,2.32,-1.24,1.58,0,$,0,0,0,0,4));for(let q of[-3.98,-2.62,-1.24,.14,1.5])E.push(h(.12,1.02,2.36,q,1.58,0,a));E.push(b([[-1.14,0],[1.14,0],[1.14,.86],[.88,1.24],[.36,1.42],[-.36,1.42],[-.88,1.24],[-1.14,.86]],5.42,.03,[1,1,1],0,2,0,4));let O=E.pop();O.rotateY(Math.PI*.5),O.translate(-1.24,2.02,0),E.push(O);for(let q of[-3.3,-1.95,-.6,.75])E.push(h(.07,.84,2.31,q,2.45,0,a));return $t(E)},H=()=>{let E=[],$=[.94,.95,.96];V(E,[1,1,1],1,0,!0),E.push(h(.54,1.35,1.72,1.05,1.62,0,a)),E.push(h(.62,1.68,1.88,-3.26,1.78,0,a));let ot=(J,tt)=>new Pt(J,tt),O=[ot(.02,-2.5),ot(.58,-2.42),ot(1.06,-1.55),ot(1.18,-.45),ot(1.14,.65),ot(.86,1.65),ot(.56,2.4),ot(.46,2.52)],q=new fa(O,16);q.rotateZ(Math.PI*.5-.26),q.translate(-1.08,2.34,0),E.push(f(q,$,0,0,0)),E.push(p(.36,.42,.56,10,1.12,1.88,0,[.18,.2,.24],0,0,"z",Math.PI*.5-.26,4));let at=new ze(1.195,1.205,.88,16);at.rotateZ(Math.PI*.5-.26),at.translate(-.78,2.26,0),E.push(f(at,[1,1,1],0,1,0));for(let[J,tt,k]of[[-2.14,2.64,1.12],[.22,2,1.14]]){let _t=new ze(k,k,.14,16);_t.rotateZ(Math.PI*.5-.26),_t.translate(J,tt,0),E.push(f(_t,r,0,0,3))}E.push(p(.28,.28,.96,12,1.02,2.48,0,[.76,.78,.82],0,0,"x",Math.PI*.5,5)),E.push(h(.68,.64,.94,-3.56,3.06,0,a)),E.push(h(1.15,.22,.42,-3.88,1.72,0,C,0,0,.42,0,5));for(let J of[.56,.84])E.push(p(.022,.022,2.15,6,-3.68,2.02,J,r,0,0,"y",0,3));return $t(E)},Q=()=>{let E=[],$=[.84,.08,.1],ot=[.96,.96,.97],O=[.06,.34,.74];V(E,$,0,0,!0);let q=new ze(1.06,1.06,5.15,16);q.rotateZ(Math.PI*.5),q.scale(1,.86,1.08),q.translate(-1.26,2.08,0),E.push(f(q,ot,0,0,0));let at=new ze(1.072,1.072,1.65,16);at.rotateZ(Math.PI*.5),at.scale(1,.86,1.08),at.translate(-2.98,2.08,0),E.push(f(at,$,0,0,0));let J=new ze(1.076,1.076,.42,16);J.rotateZ(Math.PI*.5),J.scale(1,.86,1.08),J.translate(-1.96,2.08,0),E.push(f(J,O,0,0,0));for(let tt of[-3.4,-1.8,-.2,1]){let k=new ze(1.084,1.084,.08,16);k.rotateZ(Math.PI*.5),k.scale(1,.86,1.08),k.translate(tt,2.08,0),E.push(f(k,C,0,0,5)),E.push(h(.18,.42,1.56,tt,1.08,0,a))}for(let tt of[-3.84,1.32])E.push(v(1.02,tt,2.08,0,tt<0?$:ot,0,0,.36,.86,1.08,0));E.push(h(4.85,.08,.76,-1.26,3.04,0,C,0,0,0,0,5));for(let tt of[-2.85,-1.26,.32])E.push(p(.24,.24,.18,12,tt,3.12,0,a,0,0,"y",0,4)),E.push(p(.18,.18,.06,10,tt,3.22,0,r,0,0,"y",0,3));for(let tt of[-1,1]){E.push(h(4.8,.055,.05,-1.26,3.22,tt*.42,r,0,0,0,0,3));for(let k of[-3.5,-1.26,.98])E.push(p(.02,.02,.2,6,k,3.12,tt*.42,r,0,0,"y",0,3));E.push(p(.11,.11,4.45,10,-1.24,1.24,tt*1.08,C,0,0,"z",Math.PI*.5,5))}E.push(h(1.18,.56,.38,-.45,1.18,-.96,[.16,.18,.22]));for(let tt of[-.22,.22])E.push(p(.022,.022,2.18,6,-4.2,2,tt,r,0,0,"y",0,3));return E.push(h(.22,.24,2.18,-4.08,.64,0,$)),$t(E)},it=()=>{let E=[],$=[.34,.3,.25];V(E,[1,1,1],1,0,!0),E.push(b([[-3.94,1.04],[1.46,1.04],[1.46,2.52],[2.42,2.94],[2.42,3.08],[1.34,2.74],[-3.82,2.66],[-4.06,1.48]],2.24,.04,[1,1,1],0,2,0,4));for(let ot of[-3.35,-2.15,-.95,.25,1.32])E.push(h(.14,1.54,2.36,ot,1.84,0,[.22,.23,.25],0,0,0,0,4));return E.push(b([[-3.55,2.56],[1.18,2.56],[.4,3.16],[-1.3,3.28],[-2.9,3.04]],1.96,.06,$,0,0,0,4)),$t(E)},K=()=>{let E=[],$=[.95,.4,.12],ot=[.95,.95,.94];V(E,$,0,0,!1),E.push(h(4.25,1.98,2.3,-.58,2.02,0,$,0,0,0,0,0)),E.push(h(4.28,.34,2.34,-.58,2.06,0,ot,0,0,0,0,0));for(let O of[-2.4,-1.2,0,1.2])E.push(h(.12,1.92,2.36,O,2.02,0,[.78,.32,.09],0,0,0,0,4));E.push(b([[-3.98,1.02],[-2.7,1.02],[-2.7,3.02],[-3.44,2.98],[-4.06,1.92]],2.24,.04,$,0,0,0,0));for(let O of[-1,1])E.push(p(.065,.065,1.38,8,-2.74,2.38,O*1.2,r,0,0,"z",.52,3)),E.push(p(.025,.025,.92,6,-4.06,1.56,O*1.04,r,0,0,"y",0,3));return E.push(h(.28,.08,2.1,-4.1,.58,0,C,0,0,0,0,5)),E.push(h(.24,.16,.62,2.86,2.74,0,u,3)),$t(E)},ht=()=>{let E=[],$=[.8,.07,.09],ot=[.97,.97,.97],O=[.85,.68,.22];E.push(h(7.5,.26,1.04,-.3,.84,0,a)),E.push(h(.36,.42,2.34,3.86,.7,0,ot)),E.push(b([[.86,.9],[3.76,.9],[3.88,1.14],[3.84,1.72],[3.66,2.8],[3.44,2.92],[.92,2.92],[.84,2.78]],2.22,.07,$,0,0,0,-1,{noseTaper:.09,tailTaper:0,crownY:.04,swell:.015})),E.push(b([[3.68,1.72],[3.85,1.72],[3.68,2.72],[3.54,2.72]],2.08,0,s,0,0,0,1)),E.push(h(2.26,.68,2.42,2.26,2.24,0,s,0,0,0,0,1)),E.push(h(.14,.74,2.44,2.22,2.24,0,$)),E.push(h(.58,1.76,2.12,.5,1.82,0,[.16,.18,.21],0,0,0,0,4));for(let q of[-1,1]){E.push(h(.46,.94,.06,.5,1.76,q*1.08,C,0,0,0,0,5));for(let at of[1.44,1.66])E.push(p(.08,.08,.14,8,.5,at,q*1.14,O,0,0,"x",Math.PI*.5,3))}E.push(b([[-4.04,.94],[.22,.94],[.22,2.94],[-3.88,2.94],[-4.06,2.78]],2.26,.05,$,0,0,0,-1,{noseTaper:0,tailTaper:.04,crownY:.03,swell:.015}));for(let q of[-3.22,-1.86,-.5]){E.push(h(1.06,1.24,2.37,q,1.76,0,C,0,0,0,0,5));for(let at=1.28;at<=2.26;at+=.16)E.push(h(1.02,.025,2.39,q,at,0,[.58,.6,.64],0,0,0,0,5));E.push(h(.84,.045,2.4,q,1.22,0,r,0,0,0,0,3))}E.push(p(.18,.24,.34,10,-.45,3.14,0,$,0,0,"y",0,0)),E.push(p(.11,.11,.56,10,-.22,3.36,0,O,0,0,"z",Math.PI*.5-.32,3));for(let q of[-3.4,-1.2,.05])E.push(h(.12,.22,.96,q,3.04,.32,a));for(let q of[-.04,.68])E.push(h(5.1,.12,.07,-1.6,3.16,q,C,0,0,0,0,5));for(let q=-3.95;q<=.75;q+=.52)E.push(h(.05,.05,.72,q,3.16,.32,r,0,0,0,0,3));E.push(h(.28,.07,1.56,3.18,3,0,a)),E.push(h(.24,.18,.56,3.18,3.12,-.44,P,5)),E.push(h(.24,.18,.56,3.18,3.12,.44,T,4)),E.push(h(.1,.14,.28,3.92,1.38,-.42,P,5)),E.push(h(.1,.14,.28,3.92,1.38,.42,T,4));for(let q of[-1,1])E.push(h(.14,.44,.09,3.52,2.1,q*1.28,a)),E.push(h(.12,.22,.38,3.92,.74,q*.84,c,1)),E.push(h(.1,.24,.4,-4.08,.92,q*.88,l,2));return x(E,[2.78],1.02,.47,.28,null,r,!1),x(E,[-1.52,-2.72],1.02,.47,.26,null,r,!0),$t(E)},Ct=()=>{let E=[];E.push(h(11.3,.24,2.4,0,.42,0,o)),E.push(b([[-5.68,.44],[5.58,.44],[5.72,.72],[5.68,2.28],[-5.68,2.28]],2.42,.06,[1,1,1],0,1,0,-1,{noseTaper:.06,tailTaper:.04,crownY:.02,swell:.015})),E.push(b([[-5.68,2.22],[5.66,2.22],[5.52,3.96],[5.24,4.12],[-.5,4.12],[-.56,3.16],[-5.68,3.16]],2.4,.06,t,0,0,0,-1,{noseTaper:.06,tailTaper:.04,crownY:.05,swell:.015})),E.push(b([[.35,4.14],[3.85,4.14],[3.5,4.38],[.7,4.38]],1.66,.04,[.84,.86,.88],0,0,0,4));for(let $ of[-1,1])E.push(h(5.1,.07,.07,-3.12,3.44,$*1.18,r,0,0,0,0,3)),E.push(h(5.05,.42,.06,-3.12,3.18,$*1.18,s,0,0,0,0,1));for(let $=-5.1;$<=-1.2;$+=.92)for(let ot of[-1,1])E.push(h(.42,.14,.74,$+.08,2.74,ot*.66,[.16,.18,.22],0,0,0,0,4)),E.push(h(.12,.56,.72,$-.12,3.06,ot*.66,[1,1,1],0,1,.18,0,4)),E.push(p(.018,.018,.72,6,$-.17,3.35,ot*.66,r,0,0,"x",Math.PI*.5,3));E.push(h(10.65,.86,2.6,.08,1.62,0,s,0,0,0,0,1)),E.push(h(5.96,1.02,2.58,2.58,3.24,0,s,0,0,0,0,1)),E.push(h(.1,1.08,2.26,5.66,1.56,0,s,0,0,0,0,1)),E.push(h(.1,1.12,2.22,5.56,3.26,0,s,0,0,.08,0,1)),E.push(h(.08,.24,1.58,5.68,2.38,0,u,3));for(let $ of[-1,1])E.push(h(.12,.2,.42,5.74,.78,$*.86,c,1)),E.push(h(.1,.34,.32,-5.74,1.04,$*.92,l,2)),E.push(h(.24,.34,.1,5.84,2.08,$*1.24,a));return x(E,[3.65],1.08,.48,.28,1.14,r,!1),x(E,[-2.55,-3.8],1.08,.48,.26,1.14,r,!0),$t(E)},ct=()=>{let E=[];E.push(h(11.3,.22,2.4,0,.44,0,o)),E.push(b([[-5.66,.48],[5.52,.48],[5.72,.82],[5.64,2.38],[5.38,3.54],[5.08,3.66],[-5.46,3.66],[-5.68,3.44]],2.4,.08,[1,1,1],0,1,0,-1,{noseTaper:.07,tailTaper:.04,crownY:.05,swell:.02})),E.push(h(10.82,1.14,2.62,-.06,2.74,0,s,0,0,0,0,1)),E.push(b([[5.36,1.44],[5.66,1.44],[5.4,3.48],[5.16,3.48]],2.24,0,s,0,0,0,1)),E.push(h(.14,.16,2.36,5.56,2.66,0,[1,1,1],0,1)),E.push(h(.1,.22,1.44,5.54,2.86,0,u,3));for(let $ of[-1,1])E.push(h(2.2,.14,.06,3.95,2.56,$*1.315,r,0,0,-.34,0,3)),E.push(h(5.4,.05,.05,.2,1.54,$*1.315,r,0,0,0,0,3)),E.push(h(.14,.22,.46,5.74,.86,$*.86,c,1)),E.push(h(.1,.36,.38,-5.74,1.18,$*.88,l,2)),E.push(h(.26,.34,.1,5.84,2.2,$*1.24,a));return E.push(b([[-2.2,3.68],[2.4,3.68],[1.95,3.98],[-1.75,3.98]],1.66,.04,t,0,0,0,4)),x(E,[3.62],1.08,.49,.28,1.14,r,!1),x(E,[-2.7,-3.92],1.08,.49,.26,1.14,r,!0),$t(E)},xt=()=>{let E=[];E.push(h(11.35,.18,2.4,0,.36,0,o)),E.push(b([[-5.68,.38],[5.58,.38],[5.74,.72],[5.66,2.86],[5.44,3.16],[-5.5,3.16],[-5.7,2.94]],2.4,.06,t,0,0,0,-1,{noseTaper:.07,tailTaper:.04,crownY:.05,swell:.02})),E.push(h(11.38,.72,2.58,-.02,.92,0,[1,1,1],0,1)),E.push(h(10.88,1.14,2.59,-.02,2.26,0,s,0,0,0,0,1)),E.push(h(.1,1.38,2.26,5.68,2.12,0,s,0,0,.08,0,1)),E.push(h(.08,.26,1.72,5.68,2.94,0,u,3)),E.push(b([[-3.85,3.18],[3.55,3.18],[3.15,3.46],[-3.45,3.46]],1.86,.04,[.9,.92,.94],0,0,0,4)),E.push(h(6.9,.07,1.94,-.15,3.24,0,[1,1,1],0,1));for(let $ of[-1,1])E.push(h(.12,.2,.42,5.76,.78,$*.86,c,1)),E.push(h(.1,.34,.34,-5.74,1.06,$*.9,l,2)),E.push(h(.24,.32,.1,5.84,1.98,$*1.24,a));return x(E,[3.6,-3.15],1.08,.48,.28,1.14,r,!1),$t(E)},w=()=>{let E=[];return I(E,2,[1,1,1],!0),E.push(h(.04,.14,.08,.48,1.15,-.08,a,0,0,-.25)),F(E,{x:-.06,ySeat:.8,lean:-.14,jacketPt:1,helmetPt:1,hasBackpack:!1}),E.push(h(.46,.46,.48,-.64,1.08,0,[1,1,1],0,1,0,0,4)),E.push(h(.48,.08,.5,-.64,1.32,0,a,0,0,0,0,4)),E.push(h(.49,.06,.51,-.64,1.08,0,[.95,.96,.96],0,0,0,0,4)),$t(E)},j=()=>{let E=[];return I(E,0,[.16,.17,.2],!0),F(E,{x:.02,ySeat:.8,lean:-.14,jacketPt:1,helmetPt:3,footX:.24,footY:.34}),F(E,{x:-.44,ySeat:.84,lean:-.06,jacketPt:2,helmetPt:0,helmetCol:[.88,.88,.9],isPillion:!0,footX:-.24,footY:.36,footZ:.24}),$t(E)},et=()=>{let E=[];for(let $ of[.72,-.66])E.push(p(.3,.3,.16,10,$,.3,0,[.05,.052,.056],0,0,"x",Math.PI*.5,2)),E.push(p(.17,.17,.17,8,$,.3,0,r,0,0,"x",Math.PI*.5,3));return E.push(b([[.36,.36],[.84,.44],[.94,.78],[.76,1.12],[.5,1.12],[.34,.64]],.54,.04,[1,1,1],0,2)),E.push(h(.06,.42,.42,.68,1.28,0,s,0,0,.36,0,1)),E.push(h(.84,.28,.44,.02,.48,0,a,0,0,0,0,4)),E.push(b([[-.94,.58],[-.14,.46],[-.08,.78],[-.88,.88]],.48,.035,[1,1,1],0,2)),E.push(h(.86,.16,.4,-.32,.84,0,[.08,.085,.1],0,0,.06,0,4)),E.push(p(.07,.058,.58,7,-.48,.4,.24,a,0,0,"z",Math.PI*.5+.18,4)),E.push(h(.08,.14,.32,.94,.86,0,c,1)),E.push(h(.08,.14,.3,-.96,.76,0,l,2)),F(E,{x:-.14,ySeat:.84,lean:-.08,jacketPt:1,helmetPt:3,gripX:.42,gripY:1.08,gripZ:.32,footX:.24,footY:.36,hasBackpack:!0}),$t(E)},mt=()=>{let E=[];E.push(p(.32,.32,.14,10,.72,.32,0,[.05,.052,.056],0,0,"x",Math.PI*.5,2)),E.push(p(.2,.2,.15,8,.72,.32,0,[.76,.78,.82],0,0,"x",Math.PI*.5,3)),E.push(p(.32,.32,.18,10,-.68,.32,0,[.05,.052,.056],0,0,"x",Math.PI*.5,2)),E.push(p(.2,.2,.19,8,-.68,.32,0,[.76,.78,.82],0,0,"x",Math.PI*.5,3));for(let $ of[-1,1])E.push(p(.028,.024,.64,6,.6,.6,$*.1,[.82,.68,.22],0,0,"z",.36,3));return E.push(h(.56,.4,.34,.04,.48,0,[.14,.15,.17],0,0,0,0,4)),E.push(b([[.24,.44],[.84,.56],[.96,.86],[.68,1.06],[.34,1.02],[-.14,.86],[-.18,.56]],.44,.03,[1,1,1],0,2)),E.push(h(.22,.16,.32,.76,1.08,0,s,0,0,.62,0,1)),E.push(b([[-.98,.98],[-.42,.76],[-.14,.78],[-.88,1.06]],.3,.025,[1,1,1],0,2)),E.push(p(.06,.045,.56,7,-.52,.48,.2,r,0,0,"z",Math.PI*.5+.36,3)),E.push(h(.08,.11,.28,.96,.84,0,c,1)),E.push(h(.07,.09,.2,-.98,.98,0,l,2)),F(E,{x:-.22,ySeat:.82,lean:-.58,jacketPt:1,helmetPt:3,isSport:!0,gripX:.44,gripY:.92,gripZ:.28,footX:-.26,footY:.42,footZ:.22}),$t(E)},Tt=()=>{let E=[],$=[.16,.56,.88],ot=[.06,.28,.64],O=[.68,.52,.34],q=[.18,.24,.3];I(E,2,[1,1,1],!0),F(E,{x:-.02,ySeat:.8,lean:-.14,jacketPt:1,helmetPt:3}),E.push(h(.62,.1,.86,-.58,.84,0,q,0,0,0,0,4));for(let at of[-1,1])E.push(h(.62,.44,.26,-.58,.72,at*.34,q,0,0,0,0,4)),E.push(p(.135,.135,.38,8,-.56,1.04,at*.34,$,0,0,"y",0,1)),E.push(p(.055,.075,.1,7,-.56,1.26,at*.34,ot,0,0,"y",0,0));return E.push(h(.46,.36,.4,-.58,1.08,0,O,0,0,0,0,4)),$t(E)},st=()=>{let E=[],$=[.88,.3,.08],ot=[.14,.13,.12],O=[.88,.84,.74];E.push(b([[-1.08,.28],[.82,.28],[1.14,.44],[1.16,.96],[.72,1.02],[-1.06,.96],[-1.14,.56]],1.24,.06,$,0,0)),E.push(h(.12,.08,1.18,1.22,.46,0,r,0,0,0,0,3)),E.push(p(.24,.24,.22,8,.94,.38,0,$,0,0,"x",Math.PI*.5)),E.push(h(.08,.58,1.08,.86,1.32,0,s,0,0,.14,0,1)),E.push(h(.1,.62,.08,.84,1.32,0,$,0,0,.14)),E.push(b([[-1.12,1.66],[.78,1.66],[.64,1.84],[-1.02,1.84]],1.32,.04,ot,0,0,0,4));for(let q of[-1,1])E.push(h(.08,.78,.08,-1.04,1.3,q*.6,$)),E.push(h(.08,.76,.08,.54,1.3,q*.58,$)),E.push(h(1.52,.1,.08,-.26,1.64,q*.64,O,0,0,0,0,4)),E.push(h(.06,.12,.22,-1.16,.74,q*.44,l,2));return E.push(_(.13,.28,.24,1.12,0,[.22,.34,.52],0,0,0,0,4)),E.push(v(.11,.26,1.44,0,y,0,0,1,1.08,.96,4)),E.push(h(.08,.16,.2,1.2,.86,0,c,1)),E.push(p(.22,.22,.13,8,.94,.22,0,[.05,.05,.06],0,0,"x",Math.PI*.5,2)),x(E,[-.74],.58,.22,.13,null,r),$t(E)},wt=()=>{let E=[],$=[.96,.8,.12],ot=[.94,.95,.94];E.push(h(3.86,.14,1.56,0,.3,0,o)),E.push(b([[-1.96,.34],[1.86,.34],[2,.54],[1.96,1.12],[1.68,1.78],[1.46,1.88],[-1.84,1.88],[-1.98,1.72]],1.54,.05,[1,1,1],0,1,0,-1,{noseTaper:.12,tailTaper:.07,crownY:.035,swell:.025,wheelXs:[1.26,-1.24],wheelR:.28})),m(E,[1.26,-1.24],.3,.29,.78),E.push(h(3.38,.1,1.52,-.18,1.88,0,ot,0,0)),E.push(h(3.98,.16,1.66,-.02,.96,0,$,0,0)),E.push(h(.2,.16,.78,1.46,1.98,0,$,3)),E.push(b([[1.82,1.14],[1.96,1.14],[1.68,1.76],[1.56,1.76]],1.44,0,s,0,0,0,1)),E.push(h(3.26,.54,1.66,-.26,1.44,0,s,0,0,0,0,1)),E.push(h(.86,1.14,.08,-.22,1.1,-.8,[.05,.055,.07],0,0,0,0,4));for(let O of[-1,1])E.push(h(.1,.16,.28,2.02,.78,O*.54,c,1)),E.push(h(.08,.26,.24,-2,.84,O*.6,l,2)),E.push(h(.12,.18,.08,1.72,1.34,O*.88,a));return x(E,[1.26,-1.24],.7,.28,.18,.74,r),$t(E)};return{evMicro:B(),_evMicroBox:S([[2.96,.74,1.48,0,.66,0,[1,1,1],0,1],[2.4,.56,1.38,-.1,1.3,0,s,0,0,1],[2.04,.08,1.26,-.18,1.6,0,a],[.08,.1,1.32,1.5,.9,0,c,1],[.08,.1,1.28,-1.5,.92,0,l,2],...R([.98,-.98],.68,.26,.18)]),patwal:G(),_patwalBox:S([[4.44,.76,1.82,0,.74,0,[.95,.96,.97],0],[4.46,.24,1.85,0,.76,0,[.05,.18,.46],0],[2.66,.6,1.64,-.26,1.4,0,s,0,0,1],[.24,.14,.44,-.18,1.86,-.3,T,4],[.24,.14,.44,-.18,1.86,.3,P,5],[.09,.16,.36,2.24,.86,.6,c,1],[.09,.16,.36,2.24,.86,-.6,c,1],[.09,.18,.4,-2.24,.94,.6,l,2],[.09,.18,.4,-2.24,.94,-.6,l,2],...R([1.4,-1.38],.84,.35,.24)]),ambulance:U(),_ambulanceBox:S([[5.04,1.82,1.88,0,1.3,0,[.97,.97,.97],0],[5.06,.22,1.92,0,1.02,0,[.86,.08,.1],0],[.1,.66,1.68,2.5,1.62,0,s,0,0,1],[.24,.16,.48,1.52,2.34,-.34,P,5],[.24,.16,.48,1.52,2.34,.34,T,4],[.08,.18,.34,2.54,.82,.66,c,1],[.08,.18,.34,2.54,.82,-.66,c,1],[.08,.36,.22,-2.54,.96,.76,l,2],[.08,.36,.22,-2.54,.96,-.76,l,2],...R([1.56,-1.48],.84,.35,.24)]),vanCommuter:z(),_vanCommuterBox:S([[5.12,1.78,1.84,0,1.28,0,[1,1,1],0,1],[4.24,.64,1.88,-.22,1.56,0,s,0,0,1],[.1,.64,1.66,2.56,1.58,0,s,0,0,1],[.08,.18,.34,2.6,.84,.66,c,1],[.08,.18,.34,2.6,.84,-.66,c,1],[.08,.36,.22,-2.58,.94,.76,l,2],[.08,.36,.22,-2.58,.94,-.76,l,2],...R([1.6,-1.52],.84,.35,.24)]),truckBak:X(),_truckBakBox:S([[2.08,1.82,2.22,2.82,1.72,0,[1,1,1],0,1],[5.58,1.02,2.34,-1.24,1.58,0,[.46,.3,.15],0,0,4],[5.42,1.24,2.24,-1.24,2.66,0,[1,1,1],0,2,4],[.1,.68,1.96,3.84,2.02,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,c,1],[.08,.2,.36,3.9,.74,-.8,c,1],[.08,.22,.4,-4.06,.86,.84,l,2],[.08,.22,.4,-4.06,.86,-.84,l,2],...R([2.85,-1.55,-2.72],1.02,.46,.28)]),truckMixer:H(),_truckMixerBox:S([[2.08,1.94,2.22,2.82,1.8,0,[1,1,1],0,1],[4.6,1.9,2.06,-1.08,2.28,0,[.94,.95,.96],0],[1.1,1.96,2.1,-.8,2.28,0,[1,1,1],0,1],[.1,.72,1.96,3.84,2.12,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,c,1],[.08,.2,.36,3.9,.74,-.8,c,1],[.08,.22,.4,-4.06,.86,.84,l,2],[.08,.22,.4,-4.06,.86,-.84,l,2],...R([2.85,-1.55,-2.72],1.02,.46,.28)]),truckTank:Q(),_truckTankBox:S([[2.08,1.94,2.22,2.82,1.8,0,[.84,.08,.1],0],[3.5,1.76,2.2,-.42,2.08,0,[.96,.96,.97],0],[1.7,1.78,2.22,-3.02,2.08,0,[.84,.08,.1],0],[.1,.72,1.96,3.84,2.12,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,c,1],[.08,.2,.36,3.9,.74,-.8,c,1],[.08,.22,.4,-4.06,.86,.84,l,2],[.08,.22,.4,-4.06,.86,-.84,l,2],...R([2.85,-1.55,-2.72],1.02,.46,.28)]),truckDump:it(),_truckDumpBox:S([[2.08,1.94,2.22,2.82,1.8,0,[1,1,1],0,1],[5.4,1.62,2.28,-1.24,1.88,0,[1,1,1],0,2,4],[4.3,.48,1.92,-1.24,2.88,0,[.34,.3,.25],0,0,4],[.1,.72,1.96,3.84,2.12,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,c,1],[.08,.2,.36,3.9,.74,-.8,c,1],[.08,.22,.4,-4.06,.86,.84,l,2],[.08,.22,.4,-4.06,.86,-.84,l,2],...R([2.85,-1.55,-2.72],1.02,.46,.28)]),truckSampah:K(),_truckSampahBox:S([[2.08,1.82,2.22,2.82,1.72,0,[.95,.4,.12],0],[5.52,1.98,2.3,-1.2,2.02,0,[.95,.4,.12],0],[4.2,.34,2.34,-.58,2.06,0,[.95,.95,.94],0],[.24,.16,.62,2.86,2.74,0,u,3],[.1,.68,1.96,3.84,2.02,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,c,1],[.08,.2,.36,3.9,.74,-.8,c,1],[.08,.22,.4,-4.06,.86,.84,l,2],[.08,.22,.4,-4.06,.86,-.84,l,2],...R([2.85,-1.55,-2.72],1.02,.46,.28)]),truckFire:ht(),_truckFireBox:S([[7.6,2.02,2.34,-.1,1.92,0,[.8,.07,.09],0],[7.64,.16,2.38,-.1,1.24,0,[.97,.97,.97],0],[4.2,1.18,2.37,-1.72,1.96,0,C,0,0,5],[5.2,.16,.8,-1.2,3.08,0,C,0,0,5],[.24,.18,.56,3.18,3.1,-.44,P,5],[.24,.18,.56,3.18,3.1,.44,T,4],[.1,.72,2.04,3.82,2.22,0,s,0,0,1],[.1,.22,.38,3.9,.74,.84,c,1],[.1,.22,.38,3.9,.74,-.84,c,1],[.1,.24,.4,-4.08,.92,.88,l,2],[.1,.24,.4,-4.08,.92,-.88,l,2],...R([2.78,-1.52,-2.72],1.02,.47,.28)]),busDouble:Ct(),_busDoubleBox:S([[11.36,1.84,2.46,0,1.36,0,[1,1,1],0,1],[6.2,1.84,2.44,2.58,3.16,0,t,0],[5.1,.96,2.42,-3.12,2.74,0,t,0],[10.6,.84,2.52,.08,1.62,0,s,0,0,1],[5.9,1,2.5,2.58,3.24,0,s,0,0,1],[.08,.24,1.56,5.68,2.38,0,u,3],[.1,.2,.42,5.74,.78,.86,c,1],[.1,.2,.42,5.74,.78,-.86,c,1],[.1,.34,.32,-5.74,1.04,.92,l,2],[.1,.34,.32,-5.74,1.04,-.92,l,2],...R([3.65,-2.55,-3.8],1.08,.48,.28)]),busCoach:ct(),_busCoachBox:S([[11.34,3.18,2.44,0,2.06,0,[1,1,1],0,1],[10.8,1.12,2.5,-.06,2.74,0,s,0,0,1],[4.5,.26,1.64,.15,3.78,0,t,0,0,4],[.1,.22,1.44,5.58,2.86,0,u,3],[.1,.22,.44,5.72,.86,.86,c,1],[.1,.22,.44,5.72,.86,-.86,c,1],[.1,.36,.38,-5.72,1.18,.88,l,2],[.1,.36,.38,-5.72,1.18,-.88,l,2],...R([3.62,-2.7,-3.92],1.08,.49,.28)]),busSingle:xt(),_busSingleBox:S([[11.36,2.76,2.44,0,1.78,0,t,0],[11.38,.72,2.48,-.02,.92,0,[1,1,1],0,1],[10.86,1.12,2.5,-.02,2.26,0,s,0,0,1],[7.2,.26,1.88,-.15,3.28,0,[.9,.92,.94],0,0,4],[.08,.26,1.7,5.68,2.94,0,u,3],[.1,.2,.42,5.74,.78,.86,c,1],[.1,.2,.42,5.74,.78,-.86,c,1],[.1,.34,.34,-5.74,1.06,.9,l,2],[.1,.34,.34,-5.74,1.06,-.9,l,2],...R([3.6,-3.15],1.08,.48,.28)]),motoOjol:w(),_motoOjolBox:S([[1.68,.44,.36,0,.62,0,[1,1,1],0,2],...[.62,-.6].map(E=>[.56,.56,.13,E,.28,0,[.05,.05,.06],0,0,2]),[.4,.58,.4,-.06,1.2,0,[1,1,1],0,1],[.27,.27,.27,-.02,1.66,0,[1,1,1],0,1],[.46,.46,.48,-.64,1.08,0,[1,1,1],0,1],[.06,.12,.16,.82,.8,0,c,1],[.06,.1,.18,-.92,.72,0,l,2]]),motoPillion:j(),_motoPillionBox:S([[1.72,.44,.36,0,.62,0,[.16,.17,.2],0],...[.62,-.6].map(E=>[.56,.56,.13,E,.28,0,[.05,.05,.06],0,0,2]),[.38,.58,.4,.02,1.2,0,[1,1,1],0,1],[.26,.26,.26,.04,1.66,0,[1,1,1],0,3],[.38,.58,.4,-.44,1.22,0,[1,1,1],0,2],[.26,.26,.26,-.42,1.68,0,[.88,.88,.9],0],[.06,.12,.16,.82,.8,0,c,1],[.06,.1,.18,-.92,.72,0,l,2]]),motoMaxi:et(),_motoMaxiBox:S([[1.86,.54,.48,0,.66,0,[1,1,1],0,2],[.12,.4,.4,.68,1.24,0,s,0,0,1],...[.72,-.66].map(E=>[.6,.6,.16,E,.3,0,[.05,.05,.06],0,0,2]),[.42,.6,.42,-.14,1.24,0,[1,1,1],0,1],[.28,.28,.28,-.1,1.7,0,[1,1,1],0,3],[.07,.14,.28,.94,.86,0,c,1],[.07,.14,.28,-.96,.76,0,l,2]]),motoSport:mt(),_motoSportBox:S([[1.88,.52,.42,0,.68,0,[1,1,1],0,2],...[.72,-.68].map(E=>[.64,.64,.16,E,.32,0,[.05,.05,.06],0,0,2]),[.56,.44,.4,-.1,1.18,0,[1,1,1],0,1],[.28,.26,.26,.16,1.48,0,[1,1,1],0,3],[.08,.11,.26,.96,.84,0,c,1],[.07,.09,.2,-.98,.98,0,l,2]]),motoCargo:Tt(),_motoCargoBox:S([[1.72,.44,.36,0,.62,0,[1,1,1],0,2],...[.62,-.6].map(E=>[.56,.56,.13,E,.28,0,[.05,.05,.06],0,0,2]),[.4,.58,.4,-.02,1.2,0,[1,1,1],0,1],[.26,.26,.26,.02,1.66,0,[1,1,1],0,3],[.64,.56,.92,-.58,.92,0,[.16,.56,.88],0],[.06,.12,.16,.82,.8,0,c,1],[.06,.1,.18,-.92,.72,0,l,2]]),bajajOrg:st(),_bajajOrgBox:S([[2,.85,1.26,-.12,.82,0,[.88,.3,.08],0],[1.76,.14,1.32,-.18,1.76,0,[.14,.13,.12],0,0,4],[.1,.56,1.12,.84,1.32,0,s,0,0,1],[.08,.16,.2,1.2,.86,0,c,1],[.06,.12,.22,-1.16,.74,.44,l,2],[.06,.12,.22,-1.16,.74,-.44,l,2],[.44,.44,.13,.94,.22,0,[.05,.05,.06],0,0,2],...R([-.74],.58,.22,.13)]),angkot:wt(),_angkotBox:S([[3.96,1.54,1.58,0,1.12,0,[1,1,1],0,1],[3.98,.16,1.62,0,.96,0,[.96,.8,.12],0],[3.26,.52,1.62,-.26,1.44,0,s,0,0,1],[.1,.56,1.44,1.94,1.42,0,s,0,0,1],[.2,.16,.76,1.46,1.96,0,[.96,.8,.12],3],[.08,.16,.28,2,.78,.54,c,1],[.08,.16,.28,2,.78,-.54,c,1],[.08,.26,.24,-2,.84,.6,l,2],[.08,.26,.24,-2,.84,-.6,l,2],...R([1.26,-1.24],.7,.28,.18)])}}function Ad({colorize:i,fillAttr:t}){let e=[.95,.955,.95],n=[.06,.25,.64],s=[.14,.54,.86],r=[.065,.095,.135],a=[.78,.8,.84],o=[.1,.105,.12],c=[.145,.155,.175],l=[1,.96,.88],u=[.9,.07,.05],f=[1,.62,.14],d=(w,j)=>j>=0?j:w===r?1:w===a?3:w===o||w===c?4:0,g=(w,j,et=0,mt=0,Tt=-1)=>{let st=w.index?w.toNonIndexed():w;return st.attributes.uv&&st.deleteAttribute("uv"),st.attributes.normal||st.computeVertexNormals(),i(st,()=>j),t(st,"aLight",1,[et]),t(st,"aPaint",1,[mt]),t(st,"aMatId",1,[d(j,Tt)]),st},m=(w,j,et,mt=.84)=>{let Tt=w.attributes.position,st=Math.max(.05,et-j);for(let wt=0;wt<Tt.count;wt++){let E=Tt.getY(wt);if(E>j){let $=Math.min(1,(E-j)/st),ot=1-(1-mt)*($*$*(3-2*$));Tt.setZ(wt,Tt.getZ(wt)*ot)}}return w.computeVertexNormals(),w},h=(w,j,et,mt,Tt,st,wt,E=0,$=0,ot=0,O=0,q=-1)=>{let at=new un(w,j,et);return ot&&at.rotateZ(ot),O&&at.rotateX(O),at.translate(mt,Tt,st),g(at,wt,E,$,q)},b=(w,j=.28)=>{let et=[];for(let mt=0;mt<w.length;mt++){let Tt=w[mt],st=w[(mt+1)%w.length];et.push(Tt);let wt=Math.hypot(st[0]-Tt[0],st[1]-Tt[1]);if(wt>j){let E=Math.min(10,Math.ceil(wt/j));for(let $=1;$<E;$++){let ot=$/E;et.push([Tt[0]+(st[0]-Tt[0])*ot,Tt[1]+(st[1]-Tt[1])*ot])}}}return et},p=(w,j={})=>{let{noseTaper:et=.14,tailTaper:mt=.11,endFrac:Tt=.22,crownY:st=.045,swell:wt=.04,rockerTuck:E=.05,wheelXs:$=null,wheelR:ot=.34,flare:O=.042}=j,q=w.attributes.position,at=1e9,J=-1e9,tt=1e9,k=-1e9,_t=.01;for(let rt=0;rt<q.count;rt++){let Lt=q.getX(rt),It=q.getY(rt),yt=Math.abs(q.getZ(rt));Lt<at&&(at=Lt),Lt>J&&(J=Lt),It<tt&&(tt=It),It>k&&(k=It),yt>_t&&(_t=yt)}let Mt=Math.max(.2,J-at),Rt=Math.max(.1,k-tt);for(let rt=0;rt<q.count;rt++){let Lt=q.getX(rt),It=q.getY(rt),yt=q.getZ(rt),L=(Lt-at)/Mt,A=(It-tt)/Rt,Z=Math.min(1,Math.abs(yt)/_t),dt=1;if(L>1-Tt&&et>0){let vt=(L-(1-Tt))/Tt;dt-=et*vt*vt}else if(L<Tt&&mt>0){let vt=(Tt-L)/Tt;dt-=mt*vt*vt}if(dt+=wt*Math.sin(A*Math.PI)-E*(1-A)*(1-A),$&&Z>.65)for(let vt=0;vt<$.length;vt++){let At=Lt-$[vt],ft=It-(ot+.06),bt=Math.hypot(At,ft);if(bt<ot*1.48&&It>ot*.45){let Dt=Math.cos(Math.min(1,bt/(ot*1.48))*Math.PI*.5);dt+=O*Dt*Dt}}let lt=st*A*(1-Z*Z);q.setXYZ(rt,Lt,It+lt,yt*dt)}return w.computeVertexNormals(),w},_=(w,j,et,mt,Tt,st=o)=>{for(let wt of j)for(let E of[-1,1]){let $=new or(mt+.055,.038,6,10,Math.PI*1.04);$.rotateZ(-.02),$.translate(wt,et,E*Tt),w.push(g($,st,0,0,4))}},v=(w,j,et,mt,Tt=0,st=0,wt=0,E=-1,$=null)=>{let ot=$?b(w,.34):w,O=new li(ot.map(([at,J])=>new Pt(at,J))),q=new Ei(O,{depth:j,bevelEnabled:et>0,bevelThickness:et,bevelSize:et,bevelSegments:et>0?3:0,curveSegments:5});return q.translate(0,0,-j*.5+wt),$?p(q,$):q.computeVertexNormals(),g(q,mt,Tt,st,E)},x=(w,j,et,mt,Tt,st,wt,E,$=0,ot=0,O="x",q=Math.PI*.5,at=-1)=>{let J=new ze(w,j,et,Math.min(mt,14));return O==="x"&&q?J.rotateX(q):O==="z"&&q&&J.rotateZ(q),J.translate(Tt,st,wt),g(J,E,$,ot,at)},S=(w,j,et,mt,Tt,st,wt=0,E=0,$=0,ot=0,O=-1)=>{let q=new na(w,j,2,8);return $&&q.rotateZ($),ot&&q.rotateX(ot),q.translate(et,mt,Tt),g(q,st,wt,E,O)},R=(w,j,et,mt,Tt,st=0,wt=0,E=1,$=1,ot=1,O=-1)=>{let q=new ms(w,10,7);return(E!==1||$!==1||ot!==1)&&q.scale(E,$,ot),q.translate(j,et,mt),g(q,Tt,st,wt,O)},y=(w,j,et,mt=.32,Tt=.22,st=null,wt=[.78,.8,.84],E=!1)=>{for(let $ of j)for(let ot of[-1,1]){st!==null&&w.push(x(mt+.088,mt+.088,.055,12,$,mt+.02,ot*st,[.045,.048,.055],0,0,"x",Math.PI*.5,4)),w.push(x(mt,mt,Tt,12,$,mt,ot*et,[.045,.048,.054],0,0,"x",Math.PI*.5,2)),E&&w.push(x(mt,mt,Tt*.92,12,$,mt,ot*(et-Tt*1.06),[.045,.048,.054],0,0,"x",Math.PI*.5,2));let O=ot*(et+Tt*.5+.006);w.push(x(mt*.64,mt*.64,.022,12,$,mt,O,[.16,.17,.2],0,0,"x",Math.PI*.5,4));let q=new or(mt*.59,mt*.07,6,12);q.translate($,mt,ot*(et+Tt*.5+.012)),w.push(g(q,wt,0,0,3));for(let at=0;at<5;at++){let J=at/5*Math.PI*2;w.push(h(mt*.56,mt*.11,.024,$+Math.cos(J)*mt*.27,mt+Math.sin(J)*mt*.27,ot*(et+Tt*.5+.015),wt,0,0,J,0,3))}w.push(x(mt*.19,mt*.19,.032,8,$,mt,ot*(et+Tt*.5+.018),[.22,.24,.27],0,0,"x",Math.PI*.5,4))}},M=w=>$t(w.map(([j,et,mt,Tt,st,wt,E,$=0,ot=0,O=-1])=>h(j,et,mt,Tt,st,wt,E,$,ot,0,0,O))),D=(w,j,et=.33,mt=.22)=>w.flatMap(Tt=>[[et*2,et*2,mt,Tt,et,j,[.05,.05,.06],0,0,2],[et*2,et*2,mt,Tt,et,-j,[.05,.05,.06],0,0,2]]),C=()=>{let w=[];w.push(h(3.96,.13,1.72,-.02,.31,0,o)),w.push(v([[-2.1,.34],[2.04,.34],[2.16,.5],[2.14,.8],[1.86,.96],[1.14,1.05],[-1.88,1.09],[-2.12,.94],[-2.16,.52]],1.62,.075,[1,1,1],0,1,0,-1,{noseTaper:.16,tailTaper:.12,crownY:.055,swell:.05,wheelXs:[1.34,-1.32],wheelR:.32})),w.push(m(v([[-1.96,1.01],[1.12,1.01],[.46,1.54],[-1.68,1.58],[-1.96,1.38]],1.52,.04,r,0,0,0,1,{noseTaper:.12,tailTaper:.1,crownY:.04,swell:.02,rockerTuck:0}),1.01,1.6,.84)),w.push(m(v([[-1.7,1.55],[.46,1.52],[.34,1.63],[-1.62,1.66]],1.32,.035,[1,1,1],0,1,0,0,{noseTaper:.1,tailTaper:.08,crownY:.045,swell:0,rockerTuck:0}),1.5,1.68,.95)),_(w,[1.34,-1.32],.34,.33,.89);for(let j of[-1,1])w.push(h(.11,.62,.055,.82,1.29,j*.71,[1,1,1],0,1,.76,j*-.18)),w.push(h(.08,.52,.04,-.14,1.31,j*.71,o,0,0,0,j*-.18)),w.push(h(.11,.52,.055,-1.06,1.31,j*.71,o,0,0,0,j*-.18)),w.push(h(.16,.48,.055,-1.8,1.31,j*.7,[1,1,1],0,1,-.45,j*-.18)),w.push(h(1.72,.045,.045,-.66,1.67,j*.54,a)),w.push(h(.15,.095,.14,.9,1.07,j*.9,[1,1,1],0,1)),w.push(h(.08,.04,.1,.92,1.02,j*.82,o)),w.push(h(.18,.04,.035,.28,.92,j*.89,a)),w.push(h(.18,.04,.035,-.68,.93,j*.89,a));w.push(h(.18,.09,.045,-1.32,1.69,0,o,0,0,-.25)),w.push(h(.06,.24,1.06,2.21,.62,0,o)),w.push(h(.07,.045,1.12,2.22,.74,0,a)),w.push(h(.08,.11,.88,2.2,.39,0,c)),w.push(h(.05,.12,.44,2.22,.46,0,[.95,.95,.95]));for(let j of[-1,1])w.push(h(.08,.13,.38,2.18,.76,j*.6,l,1)),w.push(h(.06,.08,.16,2.18,.46,j*.64,[.95,.95,.9],1)),w.push(h(.08,.17,.44,-2.21,.88,j*.6,u,2));return w.push(h(.05,.055,.88,-2.22,.89,0,[.55,.06,.05],2)),w.push(h(.1,.16,1.56,-2.18,.41,0,c)),w.push(h(.05,.12,.42,-2.22,.66,0,[.94,.94,.94])),y(w,[1.34,-1.32],.8,.32,.22,.89),$t(w)},T=()=>{let w=[];w.push(h(3.48,.11,1.62,-.02,.28,0,o)),w.push(v([[-1.78,.31],[1.74,.31],[1.86,.46],[1.84,.74],[1.56,.88],[.96,.97],[-1.58,1.02],[-1.8,.86],[-1.84,.48]],1.54,.068,[1,1,1],0,1,0,-1,{noseTaper:.17,tailTaper:.14,crownY:.05,swell:.05,wheelXs:[1.14,-1.16],wheelR:.29})),w.push(m(v([[-1.66,.95],[.94,.95],[.34,1.44],[-1.24,1.46],[-1.66,1.24]],1.44,.038,r,0,0,0,1,{noseTaper:.13,tailTaper:.12,crownY:.035,swell:.02,rockerTuck:0}),.95,1.48,.83)),w.push(m(v([[-1.3,1.44],[.36,1.42],[.24,1.51],[-1.24,1.53]],1.24,.03,[1,1,1],0,1,0,0,{noseTaper:.1,tailTaper:.08,crownY:.04,swell:0,rockerTuck:0}),1.4,1.54,.94)),_(w,[1.14,-1.16],.31,.3,.84),w.push(h(.24,.055,1.22,-1.34,1.5,0,[1,1,1],0,1,.12));for(let j of[-1,1])w.push(h(.1,.56,.05,.65,1.21,j*.67,[1,1,1],0,1,.78,j*-.18)),w.push(h(.07,.48,.04,-.22,1.22,j*.67,o,0,0,0,j*-.18)),w.push(h(.14,.48,.05,-1.36,1.21,j*.66,[1,1,1],0,1,-.58,j*-.18)),w.push(h(.13,.085,.13,.72,1,j*.84,[1,1,1],0,1)),w.push(h(.07,.12,.34,1.88,.72,j*.55,l,1)),w.push(h(.07,.18,.36,-1.87,.84,j*.56,u,2));return w.push(h(.06,.22,.94,1.9,.56,0,o)),w.push(h(.07,.04,.98,1.91,.66,0,a)),w.push(h(.09,.14,1.44,-1.86,.38,0,c)),y(w,[1.14,-1.16],.76,.29,.2,.84),$t(w)},P=()=>{let w=[];w.push(h(4.24,.16,1.84,-.02,.38,0,o));for(let j of[-1,1])w.push(h(2.12,.06,.16,-.02,.36,j*.96,a));w.push(v([[-2.24,.42],[2.18,.42],[2.32,.6],[2.3,.98],[2,1.14],[1.16,1.2],[-2.02,1.24],[-2.26,1.08],[-2.3,.62]],1.76,.08,[1,1,1],0,1,0,-1,{noseTaper:.14,tailTaper:.11,crownY:.055,swell:.045,wheelXs:[1.44,-1.42],wheelR:.38,flare:.055})),w.push(m(v([[-2.08,1.16],[1.14,1.16],[.54,1.76],[-1.84,1.8],[-2.08,1.56]],1.62,.042,r,0,0,0,1,{noseTaper:.12,tailTaper:.1,crownY:.04,swell:.02,rockerTuck:0}),1.16,1.8,.86)),w.push(m(v([[-1.88,1.78],[.54,1.75],[.42,1.87],[-1.8,1.9]],1.44,.038,[1,1,1],0,1,0,0,{noseTaper:.1,tailTaper:.08,crownY:.045,swell:0,rockerTuck:0}),1.74,1.9,.96)),_(w,[1.44,-1.42],.4,.39,.96);for(let j of[-1,1])w.push(h(.12,.68,.06,.86,1.48,j*.77,[1,1,1],0,1,.7,j*-.15)),w.push(h(.09,.6,.045,-.12,1.5,j*.77,o,0,0,0,j*-.15)),w.push(h(.12,.6,.055,-1.08,1.5,j*.77,o,0,0,0,j*-.15)),w.push(h(.18,.56,.06,-1.94,1.5,j*.76,[1,1,1],0,1,-.35,j*-.15)),w.push(h(2.04,.055,.055,-.68,1.92,j*.6,a)),w.push(h(.16,.11,.15,.94,1.24,j*.98,[1,1,1],0,1)),w.push(h(.2,.045,.04,.28,1.06,j*.96,a)),w.push(h(.2,.045,.04,-.74,1.06,j*.96,a)),w.push(h(.09,.15,.42,2.34,.92,j*.64,l,1)),w.push(h(.09,.2,.48,-2.35,1.02,j*.64,u,2));return w.push(h(.08,.34,1.18,2.36,.78,0,o)),w.push(h(.09,.06,1.22,2.37,.9,0,a)),w.push(h(.12,.15,1.1,2.35,.48,0,a)),w.push(h(.12,.2,1.72,-2.32,.5,0,c)),w.push(h(.2,.1,.05,-1.44,1.94,0,o,0,0,-.22)),y(w,[1.44,-1.42],.87,.38,.26,.96),$t(w)},F=()=>{let w=[];w.push(h(4.42,.16,1.66,-.04,.38,0,o)),w.push(v([[.02,.42],[2.16,.42],[2.28,.58],[2.26,.96],[1.92,1.12],[1.22,1.18],[.02,1.18]],1.68,.065,[1,1,1],0,1,0,-1,{noseTaper:.14,tailTaper:0,crownY:.04,swell:.035,wheelXs:[1.46],wheelR:.35})),_(w,[1.46,-1.36],.37,.36,.92),w.push(m(v([[.08,1.14],[1.2,1.14],[.76,1.72],[.08,1.74]],1.56,.038,r,0,0,0,1),1.14,1.74,.86)),w.push(m(v([[.06,1.72],[.76,1.7],[.68,1.8],[.06,1.82]],1.4,.032,[1,1,1],0,1,0,0),1.68,1.82,.95)),w.push(h(2.26,.14,1.74,-1.16,.62,0,o));for(let j of[-1,1])w.push(h(2.26,.54,.1,-1.16,.92,j*.84,[1,1,1],0,1)),w.push(h(2.28,.05,.12,-1.16,1.2,j*.84,o)),w.push(h(.14,.1,.14,1.04,1.22,j*.92,o)),w.push(h(.08,.15,.38,2.3,.88,j*.6,l,1)),w.push(h(.08,.22,.24,-2.31,.86,j*.76,u,2));w.push(h(.1,.54,1.76,-2.26,.92,0,[1,1,1],0,1)),w.push(h(.12,.18,1.76,-2.28,.48,0,c)),w.push(h(.08,.3,1.12,2.32,.76,0,o)),w.push(h(.09,.05,1.14,2.33,.88,0,a)),w.push(v([[-2.04,.68],[-.22,.68],[-.34,1.32],[-1.92,1.26]],1.44,.06,[.22,.34,.48],0,0,0,4));for(let j of[-1,1])w.push(x(.032,.032,.62,6,-.02,1.48,j*.72,o,0,0,"x",0,4));return w.push(x(.032,.032,1.46,6,-.02,1.78,0,o,0,0,"x",Math.PI*.5,4)),y(w,[1.46,-1.36],.84,.35,.24,.92),$t(w)},I=()=>{let w=[];w.push(h(4.06,.12,1.7,-.02,.29,0,o)),w.push(v([[-2.22,.32],[2.14,.32],[2.26,.48],[2.23,.76],[1.82,.9],[1.14,.98],[-1.52,1],[-2.18,.92],[-2.26,.78],[-2.28,.46]],1.64,.065,[1,1,1],0,1,0,-1,{noseTaper:.17,tailTaper:.14,crownY:.055,swell:.05,wheelXs:[1.4,-1.36],wheelR:.31})),w.push(m(v([[-1.42,.96],[1.08,.96],[.42,1.46],[-.96,1.48]],1.5,.04,r,0,0,0,1,{noseTaper:.14,tailTaper:.12,crownY:.035,swell:.02,rockerTuck:0}),.96,1.5,.83)),w.push(m(v([[-.98,1.46],[.44,1.45],[.34,1.54],[-.9,1.55]],1.28,.03,[1,1,1],0,1,0,0,{noseTaper:.1,tailTaper:.1,crownY:.04,swell:0,rockerTuck:0}),1.44,1.56,.95)),_(w,[1.4,-1.36],.33,.32,.88);for(let j of[-1,1])w.push(h(.1,.56,.05,.76,1.23,j*.7,[1,1,1],0,1,.78,j*-.18)),w.push(h(.07,.46,.035,-.18,1.24,j*.7,o,0,0,0,j*-.18)),w.push(h(.12,.52,.05,-1.16,1.23,j*.7,[1,1,1],0,1,-.68,j*-.18)),w.push(h(.14,.085,.13,.88,1.02,j*.89,[1,1,1],0,1)),w.push(h(2.1,.04,.03,-.04,.56,j*.89,a));w.push(h(.38,.055,.64,-.18,1.58,0,o)),w.push(v([[-.32,1.6],[-.04,1.6],[-.1,1.78],[-.26,1.78]],.56,.025,[1,.94,.72],3,0,0)),w.push(h(.06,.2,1.04,2.3,.58,0,o)),w.push(h(.07,.04,1.08,2.31,.69,0,a));for(let j of[-1,1])w.push(h(.08,.12,.36,2.27,.71,j*.59,l,1)),w.push(h(.08,.15,.42,-2.31,.82,j*.58,u,2));return w.push(h(.08,.14,1.54,-2.29,.4,0,c)),y(w,[1.4,-1.36],.79,.31,.21,.88),$t(w)},B=()=>{let w=[];w.push(h(4.62,.18,1.62,-.05,.54,0,[.14,.15,.17])),w.push(v([[.88,.5],[2.26,.5],[2.42,.68],[2.4,1.18],[2.16,1.88],[1.96,2.02],[.92,2.04]],1.68,.055,[.94,.945,.94],0,0,0,-1,{noseTaper:.1,tailTaper:0,crownY:.035,swell:.025})),w.push(v([[.88,2.04],[1.92,2.02],[1.08,2.54],[.88,2.56]],1.66,.03,[.9,.91,.92])),w.push(h(.1,.68,1.56,2.31,1.56,0,r,0,0,.26));for(let j of[-1,1])w.push(h(.84,.6,.05,1.52,1.58,j*.935,r)),w.push(h(.12,.24,.07,2.28,1.5,j*1.02,o)),w.push(h(.24,.035,.16,2.22,1.56,j*.94,o));w.push(h(.08,.28,1.38,2.45,1,0,o)),w.push(h(.18,.28,1.84,2.42,.62,0,c)),w.push(h(3.32,2.02,1.94,-.82,1.66,0,[1,1,1],0,1,0,0,5)),w.push(h(3.36,.08,1.98,-.82,2.66,0,a)),w.push(h(3.36,.09,1.98,-.82,.66,0,a));for(let j=0;j<6;j++){let et=-2.2+j*.55;for(let mt of[-1,1])w.push(h(.06,1.92,.04,et,1.66,mt*.985,[.84,.86,.88],0,1,0,0,5))}w.push(h(.04,1.96,.05,-2.49,1.66,0,o)),w.push(h(.12,.22,1.92,-2.48,.56,0,c));for(let j of[-1,1])w.push(h(.08,.16,.34,2.46,.88,j*.66,l,1)),w.push(h(.08,.2,.38,-2.5,.78,j*.72,u,2)),w.push(h(.06,.1,.14,-2.5,2.58,j*.84,u,2));return y(w,[1.62,-1.36],.82,.34,.24,null,[.64,.66,.69]),$t(w)},G=()=>{let w=[],j=[.95,.72,.12];w.push(h(7.55,.3,1.96,-.25,.78,0,[.11,.12,.14]));for(let et of[-1,1])w.push(h(2.55,.12,.07,.32,.56,et*1.12,[.68,.7,.72])),w.push(h(2.55,.12,.07,.32,.76,et*1.12,[.68,.7,.72]));w.push(x(.24,.24,1.18,10,.72,.64,.94,[.66,.69,.73],0,0,"z",Math.PI*.5)),w.push(h(.75,.38,.42,.88,.66,-.94,[.18,.19,.21])),w.push(x(.065,.065,1.95,7,1.72,1.75,-1.04,a,0,0,"x",0)),w.push(v([[1.82,.74],[3.84,.74],[3.96,.96],[3.94,1.56],[3.74,2.58],[3.5,2.74],[1.88,2.76]],2.18,.065,j,0,0,0,-1,{noseTaper:.08,tailTaper:0,crownY:.035,swell:.02})),w.push(h(.42,.12,2.26,3.8,2.68,0,[.14,.15,.17],0,0,-.18)),w.push(v([[1.86,2.76],[3.22,2.74],[2.04,3.38],[1.86,3.4]],2.1,.04,j)),w.push(h(.1,.9,2.04,3.86,2.1,0,r,0,0,.14));for(let et of[-1,1])w.push(h(1.12,.78,.06,2.86,2.1,et*1.19,r)),w.push(h(.14,.46,.08,3.92,2.04,et*1.32,o)),w.push(h(.32,.04,.22,3.8,2.26,et*1.22,o)),w.push(h(.32,.04,.22,3.8,1.82,et*1.22,o)),w.push(h(.48,.08,.22,2.95,.56,et*1.16,a));w.push(h(.1,.46,1.88,3.97,1.3,0,o)),w.push(h(.12,.06,1.76,3.99,1.42,0,a)),w.push(h(.26,.36,2.38,3.94,.74,0,[.22,.23,.26]));for(let et of[-.55,0,.55])w.push(h(.08,.09,.14,3.66,2.78,et,f,3));w.push(h(5.78,2.58,2.44,-1.2,2.22,0,[1,1,1],0,1,0,0,5)),w.push(h(5.84,.1,2.48,-1.2,3.5,0,a)),w.push(h(5.84,.11,2.48,-1.2,.94,0,a));for(let et=0;et<8;et++){let mt=-3.72+et*.72;for(let Tt of[-1,1])w.push(h(.08,2.46,.05,mt,2.22,Tt*1.23,[.82,.84,.86],0,1,0,0,5))}w.push(h(.05,2.5,.06,-4.1,2.22,0,o)),w.push(h(.14,.18,2.28,-4.08,.64,0,[.85,.2,.14]));for(let et of[-1,1])w.push(h(.08,.22,.44,4.02,.9,et*.84,l,1)),w.push(h(.08,.24,.48,-4.11,.96,et*.88,u,2)),w.push(h(.06,.12,.16,-4.11,3.4,et*1.06,u,2));return y(w,[2.85],1.04,.46,.3,null,[.68,.7,.74],!1),y(w,[-1.52,-2.74],1.08,.46,.28,null,[.64,.66,.7],!0),$t(w)},U=()=>{let w=[];w.push(v([[-4.64,.56],[4.54,.56],[4.76,.82],[4.76,1.38],[4.56,2.94],[4.32,3.2],[-4.6,3.22],[-4.66,3.04]],2.38,.065,e,0,0,0,-1,{noseTaper:.075,tailTaper:0,crownY:.05,swell:.015,rockerTuck:.02,wheelXs:[3.05,-2.75],wheelR:.5})),_(w,[3.05,-2.75],.53,.52,1.28),w.push(h(9.26,.16,2.56,-.06,.62,0,[1,1,1],0,1)),w.push(h(.14,.34,2.38,4.78,.72,0,[1,1,1],0,1));for(let j of[-1,1])w.push(h(.22,1.72,.13,4.69,2.18,j*1.15,[1,1,1],0,1,.13)),w.push(h(.24,.62,.24,4.76,1.06,j*1.11,[1,1,1],0,1,-.06));w.push(h(.1,.44,1.88,4.81,1.16,0,[.13,.14,.17],0,0,0,0,4)),w.push(h(.06,.04,1.56,4.86,.96,0,a,0,0,0,0,3)),w.push(v([[4.65,1.4],[4.84,1.4],[4.64,2.96],[4.47,2.96]],2.18,0,r,0,0,0,1)),w.push(h(.08,.38,2.16,4.68,2.86,0,[.05,.06,.08],0,0,.13));for(let j of[-1,1])w.push(h(.03,.03,.78,4.84,1.56,j*.42,o,0,0,j*.18));w.push(h(8.88,1.18,2.57,-.1,2.35,0,r,0,0,0,0,1)),w.push(h(8.92,.06,2.58,-.1,1.75,0,o)),w.push(h(8.92,.06,2.58,-.1,2.95,0,o));for(let j of[-4.25,-2.72,-1.42,-.08,1.24,2.56,3.12])for(let et of[-1,1])w.push(h(.08,1.2,.03,j,2.35,et*1.292,[.11,.12,.15]));for(let[j,et]of[[3.68,1.06],[-3.48,1.44]])for(let mt of[-1,1])w.push(h(et,2.18,.04,j,1.83,mt*1.292,[.08,.1,.14],0,0,0,0,1)),w.push(h(.05,2.18,.05,j,1.83,mt*1.296,o)),w.push(h(et+.08,.06,.06,j,2.95,mt*1.296,[.22,.24,.28])),w.push(h(et,.08,.07,j,.7,mt*1.3,[.95,.78,.12]));for(let j of[-1.85,-.75,.65,1.75])for(let et of[-1,1])w.push(h(.56,.26,.02,j,.8,et*1.282,[.24,.26,.3],0,0,0,0,4));w.push(v([[-4.35,3.22],[3.65,3.22],[3.2,3.54],[-4.05,3.54]],2.02,.05,[.94,.95,.96],0,0,0,4));for(let j of[-1,1])w.push(h(7.8,.14,.1,-.35,3.32,j*1.06,[1,1,1],0,1));w.push(h(1.9,.04,1.36,-2.75,3.595,0,[.22,.25,.29],0,0,0,0,4));for(let j of[-3.22,-2.28])w.push(x(.42,.42,.03,12,j,3.605,0,[.14,.16,.19],0,0,"y",0,4));w.push(h(.76,.07,.66,2.86,3.58,0,[.96,.97,.98])),w.push(h(.3,.14,.07,3.85,3.3,0,o));for(let j of[-1,1])w.push(h(.56,.08,.12,4.78,2.66,j*1.3,[1,1,1],0,1,-.18)),w.push(h(.16,.56,.14,5.04,2.38,j*1.42,o)),w.push(h(.1,.14,.44,4.79,.92,j*.92,l,1,0,-.12)),w.push(h(.08,.07,.24,4.8,.76,j*.98,l,1)),w.push(h(.06,.08,.16,4.46,3.16,j*1.06,f,3));return w.push(h(.14,2.66,2.5,-4.64,1.9,0,[.14,.15,.18],0,0,0,0,4)),y(w,[3.05,-2.75],1.12,.5,.32,1.28,a),$t(w)},z=()=>{let w=[];w.push(v([[-4.5,.56],[4.48,.56],[4.52,.8],[4.5,3.22],[-4.3,3.22],[-4.52,3],[-4.54,.8]],2.38,.065,e,0,0,0,-1,{noseTaper:0,tailTaper:.05,crownY:.05,swell:.015,rockerTuck:.02,wheelXs:[-2.45],wheelR:.5})),_(w,[-2.45],.53,.52,1.28),w.push(h(8.98,.16,2.56,0,.62,0,[1,1,1],0,1)),w.push(h(.14,2.66,2.5,4.5,1.9,0,[.14,.15,.18],0,0,0,0,4)),w.push(h(8.48,1.18,2.57,.08,2.35,0,r,0,0,0,0,1)),w.push(h(8.52,.06,2.58,.08,1.75,0,o)),w.push(h(8.52,.06,2.58,.08,2.95,0,o));for(let j of[-3.55,-2.15,-.75,.65,2.05])for(let et of[-1,1])w.push(h(.08,1.2,.03,j,2.35,et*1.292,[.11,.12,.15]));for(let j of[-1,1])w.push(h(1.44,2.18,.04,3.28,1.83,j*1.292,[.08,.1,.14],0,0,0,0,1)),w.push(h(.05,2.18,.05,3.28,1.83,j*1.296,o)),w.push(h(1.52,.06,.06,3.28,2.95,j*1.296,[.22,.24,.28])),w.push(h(1.44,.08,.07,3.28,.7,j*1.3,[.95,.78,.12]));for(let j=.88;j<=1.54;j+=.13)w.push(h(.72,.045,.04,-3.96,j,1.285,[.14,.16,.2],0,0,0,0,4)),w.push(h(.72,.045,.04,-3.96,j,-1.285,[.14,.16,.2],0,0,0,0,4));w.push(v([[-3.95,3.22],[4.05,3.22],[3.65,3.54],[-3.55,3.54]],2,.05,[.94,.95,.96],0,0,0,4));for(let j of[-1,1])w.push(h(7.4,.14,.1,.05,3.32,j*1.05,[1,1,1],0,1));w.push(h(1.8,.04,1.34,-2.35,3.595,0,[.22,.25,.29],0,0,0,0,4));for(let j of[-2.78,-1.92])w.push(x(.4,.4,.03,12,j,3.605,0,[.14,.16,.19],0,0,"y",0,4));w.push(h(.74,.07,.64,3.05,3.58,0,[.96,.97,.98])),w.push(h(.08,.44,2.04,-4.58,2.84,0,[.06,.07,.09])),w.push(h(.1,.34,2.4,-4.59,.76,0,[1,1,1],0,1));for(let j of[-1,1])w.push(h(.08,.48,.28,-4.6,1.16,j*1.05,[.09,.1,.12])),w.push(h(.1,.38,.2,-4.62,1.18,j*1.05,u,2)),w.push(h(.08,.12,.18,-4.61,3.08,j*1.06,u,2));return y(w,[-2.45],1.1,.5,.3,1.28,a,!0),$t(w)},V=()=>{let w=[];w.push(v([[-.5,.58],[.5,.58],[.5,3.24],[-.5,3.24]],2.34,.03,[.11,.12,.14],0,0,0,4,{noseTaper:0,tailTaper:0,crownY:.05,swell:0,rockerTuck:0}));let j=7;for(let et=0;et<j;et++){let mt=-.44+et/(j-1)*.88;w.push(v([[mt-.036,.57],[mt+.036,.57],[mt+.036,3.27],[mt-.036,3.27]],2.42,.025,[.21,.23,.26],0,0,0,4,{noseTaper:0,tailTaper:0,crownY:.055,swell:0,rockerTuck:0}))}return w.push(x(1.1,1.1,.14,12,0,.58,0,[.16,.17,.2],0,0,"y",0,4)),$t(w)},X=()=>{let w=[];w.push(v([[-.86,.4],[.74,.36],[.88,.62],[.76,1.04],[.6,1.06],[.46,.5],[.14,.46],[.06,.78],[-.72,.88],[-.94,.74]],.32,.04,[1,1,1],0,2)),w.push(h(.76,.13,.34,-.34,.88,0,[.07,.07,.08],0,0,.08)),w.push(h(.22,.05,.36,-.82,.9,0,a)),w.push(h(.32,.07,.17,.64,.55,0,[1,1,1],0,2,-.3));for(let et of[-1,1])w.push(x(.028,.028,.58,6,.66,.56,et*.09,a,0,0,"z",.24));w.push(h(.06,.24,.18,-.92,.56,0,o,0,0,-.35)),w.push(x(.065,.052,.58,8,-.46,.38,.22,[.18,.19,.22],0,0,"z",Math.PI*.5-.18)),w.push(x(.055,.055,.08,8,-.74,.43,.22,a,0,0,"z",Math.PI*.5-.18)),w.push(h(.14,.12,.28,.64,1.07,0,o)),w.push(x(.024,.024,.68,6,.6,1.08,0,[.1,.1,.11],0,0,"x",Math.PI*.5));for(let et of[-1,1])w.push(x(.012,.012,.18,5,.62,1.18,et*.26,o,0,0,"x",et*.25)),w.push(h(.04,.07,.12,.62,1.27,et*.3,o));for(let et of[.64,-.62])w.push(x(.26,.26,.12,12,et,.26,0,[.045,.048,.052],0,0,"x",Math.PI*.5,2)),w.push(x(.15,.15,.135,10,et,.26,0,a,0,0,"x",Math.PI*.5,3));w.push(h(.07,.13,.2,.85,.86,0,l,1)),w.push(h(.07,.11,.18,-.94,.76,0,u,2));let j=$t(w);w.push(S(.16,.34,-.22,1.24,0,[1,1,1],0,1,-.22)),w.push(h(.16,.26,.26,-.4,1.26,0,[.12,.13,.16],0,0,-.22)),w.push(R(.145,-.1,1.68,0,[1,1,1],0,3,1.06,1,.96)),w.push(h(.08,.1,.22,.02,1.66,0,r));for(let et of[-1,1])w.push(S(.068,.28,-.04,.84,et*.17,[.11,.12,.16],0,0,1.3)),w.push(S(.055,.28,.18,.62,et*.18,[.11,.12,.16],0,0,-.22)),w.push(h(.16,.07,.09,.26,.44,et*.18,[.08,.08,.09])),w.push(S(.052,.22,.02,1.28,et*.21,[1,1,1],0,1,.82)),w.push(S(.042,.26,.34,1.15,et*.26,[1,1,1],0,1,1.32));return{moto:$t(w),motoParked:j}},H=()=>{let w=[],j=[.09,.36,.76];w.push(v([[-1.24,.28],[1.08,.28],[1.36,.52],[1.32,.98],[1.12,1.08],[.88,.88],[-1.26,.98]],1.16,.075,j)),w.push(h(2.38,.09,1.33,-.02,.68,0,[.96,.82,.18])),w.push(v([[.94,.98],[1.14,1.06],[.96,1.66],[.76,1.74],[.72,1.02]],1.08,.035,r)),w.push(v([[-1.28,1.7],[.96,1.7],[.84,1.88],[-1.22,1.9]],1.34,.055,[.08,.1,.14])),w.push(h(.46,.38,1.02,-.82,.98,0,[.22,.16,.12])),w.push(S(.13,.28,.36,1.18,0,[.24,.28,.34],0,0,-.1)),w.push(R(.11,.38,1.48,0,[.58,.42,.3]));for(let[et,mt]of[[-1.18,.61],[-1.18,-.61],[.64,.61],[.64,-.61]])w.push(h(.065,.84,.065,et,1.34,mt,j));w.push(x(.22,.22,.14,10,1.08,.22,0,[.05,.05,.06],0,0,"x",Math.PI*.5,2)),w.push(x(.11,.11,.16,8,1.08,.22,0,a,0,0,"x",Math.PI*.5,3)),y(w,[-.8],.61,.22,.14,null,a),w.push(x(.11,.11,.08,10,1.38,.82,0,l,1,0,"z",Math.PI*.5));for(let et of[-1,1])w.push(h(.06,.12,.24,-1.32,.8,et*.44,u,2));return $t(w)},Q=()=>{let w=[];w.push(v([[-2.24,.36],[2.14,.36],[2.28,.56],[2.25,1.02],[1.82,1.24],[1.4,1.98],[-2.14,2.02],[-2.28,1.86],[-2.3,.6]],1.62,.06,e,0,0,0,-1,{noseTaper:.12,tailTaper:.08,crownY:.04,swell:.03,wheelXs:[1.42,-1.42],wheelR:.32})),_(w,[1.42,-1.42],.34,.33,.87),w.push(v([[-2.04,1.24],[1.56,1.24],[1.3,1.82],[-2.04,1.84]],1.82,0,r)),w.push(v([[-2.28,.62],[2.26,.62],[2.24,.82],[-2.29,.82]],1.82,0,n)),w.push(v([[-2.29,.84],[2.22,.84],[2.2,.92],[-2.29,.92]],1.83,0,[.1,.62,.32])),w.push(h(1.66,.22,.96,-.22,2.13,0,[.86,.88,.9])),w.push(h(.08,.18,.88,.64,2.12,0,f,3));for(let j of[-1,1])w.push(h(.14,.14,.1,1.72,1.32,j*.94,o)),w.push(h(.08,.16,.32,2.28,.9,j*.62,l,1)),w.push(h(.08,.18,.32,-2.31,.96,j*.65,u,2));return w.push(h(.08,.22,1.16,2.29,.72,0,o)),y(w,[1.42,-1.42],.78,.32,.22,.87),$t(w)},it=()=>{let w=[];w.push(h(4.56,.14,1.84,0,.31,0,o)),w.push(v([[-2.38,.34],[2.26,.34],[2.42,.5],[2.42,.96],[2.12,1.14],[1.46,1.2],[-2.22,1.22],[-2.42,1.06],[-2.42,.5]],1.72,.08,[1,1,1],0,1,0,-1,{noseTaper:.13,tailTaper:.09,crownY:.045,swell:.04,wheelXs:[1.5,-1.48],wheelR:.34})),w.push(m(v([[-2.18,1.18],[1.48,1.18],[1.06,1.84],[-2.08,1.86],[-2.3,1.66]],1.64,.055,[1,1,1],0,1,0,-1,{noseTaper:.1,tailTaper:.08,crownY:.04,swell:.015,rockerTuck:0}),1.22,1.86,.88)),_(w,[1.5,-1.48],.36,.35,.91),w.push(m(v([[-2.04,1.24],[1.38,1.24],[1.02,1.76],[-2.02,1.78]],1.7,0,r,0,0,0,1),1.24,1.78,.89)),w.push(h(.14,.5,1.72,.42,1.48,0,[1,1,1],0,1,-.14)),w.push(h(.08,.05,1.73,.1,1.22,0,a)),w.push(h(3.75,.045,1.74,-.32,1.21,0,a)),w.push(h(.1,.62,1.18,2.43,.74,0,a,0,0,0,0,3));for(let j=.5;j<=.96;j+=.11)w.push(h(.12,.032,1.1,2.45,j,0,[.16,.17,.2]));w.push(h(.14,.1,1.78,2.4,.34,0,a)),w.push(h(.28,.07,1.46,-2.26,1.83,0,[1,1,1],0,1,.12)),w.push(h(.06,.08,1.56,-2.44,1.16,0,a)),w.push(h(.07,.1,1.52,-2.44,1.04,0,u,2));for(let j of[-1,1])w.push(h(.12,.14,.36,2.42,.98,j*.68,l,1)),w.push(h(.12,.2,.32,-2.43,1.04,j*.72,u,2)),w.push(h(.16,.1,.14,1.06,1.22,j*.96,[1,1,1],0,1)),w.push(h(.24,.035,.04,-.35,1.06,j*.9,a));return y(w,[1.5,-1.48],.84,.34,.24,.9,a),$t(w)},K=()=>{let w=[];w.push(h(4.28,.1,1.74,0,.26,0,o)),w.push(v([[-2.3,.29],[2.24,.29],[2.36,.44],[2.32,.74],[1.92,.88],[1.02,.96],[-1.72,.99],[-2.26,.92],[-2.36,.56]],1.68,.075,[1,1,1],0,1,0,-1,{noseTaper:.19,tailTaper:.15,crownY:.055,swell:.055,wheelXs:[1.44,-1.42],wheelR:.31})),w.push(m(v([[-1.56,.94],[.98,.94],[.34,1.41],[-.94,1.42]],1.5,.055,[1,1,1],0,1,0,-1,{noseTaper:.15,tailTaper:.13,crownY:.04,swell:.02,rockerTuck:0}),.96,1.42,.82)),_(w,[1.44,-1.42],.33,.32,.88),w.push(m(v([[-1.44,.98],[.88,.98],[.3,1.35],[-.88,1.36]],1.56,0,r,0,0,0,1),.98,1.36,.83)),w.push(h(.1,.24,1.24,2.34,.56,0,o)),w.push(h(.08,.05,1.48,2.35,.74,0,a)),w.push(h(.16,.16,1.52,-2.32,.36,0,o)),w.push(h(.06,.07,1.54,-2.35,.84,0,u,2)),w.push(h(.18,.07,.04,-.78,1.45,0,[1,1,1],0,1,-.25));for(let j of[-1,1])w.push(h(.1,.11,.38,2.33,.74,j*.62,l,1)),w.push(h(.1,.12,.36,-2.35,.84,j*.64,u,2)),w.push(h(.14,.08,.13,.68,1.02,j*.91,[1,1,1],0,1));return y(w,[1.44,-1.42],.81,.31,.23,.87,a),$t(w)},ht=()=>{let w=[],j=[.11,.12,.14];w.push(h(5.45,.26,.92,.05,.92,0,j,0,0,0,0,4)),w.push(h(.32,.44,2.42,2.74,.7,0,[.16,.17,.19],0,0,0,0,4)),w.push(v([[.48,.98],[2.76,.98],[2.88,1.24],[2.84,1.98],[2.64,2.94],[2.42,3.06],[.56,3.06],[.46,2.94]],2.26,.08,[1,1,1],0,1,0,-1,{noseTaper:.08,tailTaper:0,crownY:.035,swell:.02})),w.push(v([[.62,3.06],[2.42,3.06],[1.26,3.84],[.6,3.86]],2.18,.05,[1,1,1],0,1)),w.push(v([[2.66,2.02],[2.85,2.02],[2.66,2.86],[2.5,2.86]],2.14,0,r,0,0,0,1)),w.push(h(1.38,.74,2.42,1.66,2.42,0,r,0,0,0,0,1)),w.push(h(.28,.14,2.26,2.76,2.94,0,o,0,0,-.28));for(let et of[-.62,0,.62])w.push(h(.08,.08,.16,2.66,3.08,et,f,3));w.push(h(.1,.72,1.72,2.88,1.48,0,o));for(let et of[1.26,1.46,1.66])w.push(h(.12,.07,1.62,2.9,et,0,a,0,0,0,0,3));for(let et of[-1,1])w.push(h(.14,.52,.1,2.52,2.28,et*1.34,o)),w.push(x(.02,.02,.36,6,2.52,2.54,et*1.24,a,0,0,"x",et*.45,3)),w.push(h(.12,.22,.42,2.9,.74,et*.86,l,1)),w.push(x(.26,.26,1.15,10,-.05,.76,et*.88,[.72,.75,.79],0,0,"z",Math.PI*.5,5)),w.push(h(2.38,.09,.62,-1.62,1.1,et*.96,o)),w.push(h(.08,.2,.34,-2.72,.84,et*.84,u,2));return w.push(x(.08,.08,2.3,8,.34,2.25,-.96,a,0,0,"y",0,3)),w.push(h(.24,1.85,.26,.32,2.15,.88,o)),w.push(x(.46,.48,.14,12,-1.58,1.18,0,[.16,.17,.19],0,0,"y",0,4)),y(w,[1.82],1.06,.5,.32,null,a,!1),y(w,[-1.02,-2.18],1.06,.5,.28,null,a,!0),$t(w)},Ct=()=>{let w=[],j=[.11,.12,.14];w.push(h(12.06,.24,1.12,0,1.04,0,j,0,0,0,0,4));for(let et of[-5.96,-2.95,0,3.05,5.96])w.push(h(.24,.22,2.4,et,1.06,0,j,0,0,0,0,4));for(let et of[-1,1]){w.push(h(.16,.62,.16,3.35,.62,et*.78,j)),w.push(h(4.65,.12,.06,.2,.68,et*1.12,[.76,.78,.8],0,0,0,0,5)),w.push(h(3.38,.09,.6,-4.18,1.1,et*.96,o));for(let mt of[-1.2,1.8,4.5])w.push(h(.22,.08,.06,mt,1.02,et*1.16,f,3));w.push(h(.08,.2,.44,-6.12,.94,et*.86,u,2))}w.push(h(.14,.16,2.34,-6.08,.56,0,[.85,.22,.2])),w.push(h(12.16,2.86,2.44,0,2.61,0,[1,1,1],0,1,0,0,5));for(let et of[-6.02,6.02])for(let mt of[-1.18,1.18])w.push(h(.22,2.9,.16,et,2.61,mt,[.86,.88,.9],0,1,0,0,5));for(let et=-5.2;et<=5.2;et+=1.3)w.push(h(.18,2.68,2.465,et,2.61,0,[.94,.95,.96],0,1,0,0,5));return y(w,[-3.06,-4.18,-5.3],1.06,.49,.28,null,a,!0),$t(w)},ct=[[9.4,2.35,2.5,0,1.95,0,e,0],[9.44,.62,2.54,0,1,0,[1,1,1],0,1],[8.9,1.05,2.55,-.1,2.35,0,r,0],[.07,.26,1.7,4.74,2.98,0,f,3],[.08,.2,.4,4.71,.95,.85,l,1],[.08,.2,.4,4.71,.95,-.85,l,1],[.7,2.25,2.3,-5,1.85,0,[.16,.16,.18],0],...D([3,-2.8],1.13,.5,.3)],xt=[[9,2.35,2.5,0,1.95,0,e,0],[9.04,.62,2.54,0,1,0,[1,1,1],0,1],[8.4,1.05,2.55,.1,2.35,0,r,0],[.08,.28,.5,-4.51,1.1,.9,u,2],[.08,.28,.5,-4.51,1.1,-.9,u,2],...D([-2.6],1.13,.5,.3)];return{car:C(),_carBox:M([[4.3,.62,1.8,0,.72,0,[1,1,1],0,1],[2.3,.58,1.62,-.25,1.31,0,r,0,0,1],[2.1,.06,1.5,-.25,1.62,0,[1,1,1],0,1],[.08,.18,.35,2.16,.82,.55,l,1],[.08,.18,.35,2.16,.82,-.55,l,1],[.08,.16,.4,-2.16,.86,.55,u,2],[.08,.16,.4,-2.16,.86,-.55,u,2],...D([1.35,-1.35],.78)]),hatch:T(),_hatchBox:M([[3.72,.56,1.68,0,.66,0,[1,1,1],0,1],[2.05,.5,1.48,-.32,1.18,0,r,0,0,1],[1.75,.06,1.38,-.34,1.45,0,[1,1,1],0,1],[.08,.14,.32,1.88,.72,.52,l,1],[.08,.14,.32,1.88,.72,-.52,l,1],[.08,.16,.34,-1.88,.8,.52,u,2],[.08,.16,.34,-1.88,.8,-.52,u,2],...D([1.14,-1.16],.74,.29,.2)]),suv:P(),_suvBox:M([[4.6,.74,1.9,0,.84,0,[1,1,1],0,1],[2.85,.64,1.72,-.32,1.5,0,r,0,0,1],[2.55,.08,1.56,-.36,1.84,0,[1,1,1],0,1],[.09,.18,.38,2.32,.92,.62,l,1],[.09,.18,.38,2.32,.92,-.62,l,1],[.09,.2,.44,-2.32,1,.62,u,2],[.09,.2,.44,-2.32,1,-.62,u,2],...D([1.44,-1.42],.86,.38,.26)]),pickup:F(),_pickupBox:M([[2.2,.72,1.78,1.12,.82,0,[1,1,1],0,1],[1.1,.6,1.6,.64,1.44,0,r,0,0,1],[.85,.08,1.48,.44,1.76,0,[1,1,1],0,1],[2.25,.56,1.78,-1.16,.88,0,[1,1,1],0,1],[1.75,.56,1.42,-1.14,1.02,0,[.22,.34,.48],0,0,4],[.08,.16,.36,2.26,.88,.58,l,1],[.08,.16,.36,2.26,.88,-.58,l,1],[.08,.2,.28,-2.3,.86,.72,u,2],[.08,.2,.28,-2.3,.86,-.72,u,2],...D([1.46,-1.36],.84,.35,.24)]),mpvLux:it(),_mpvLuxBox:M([[4.82,.86,1.86,0,.82,0,[1,1,1],0,1],[3.48,.62,1.72,-.34,1.54,0,r,0,0,1],[3.35,.08,1.62,-.4,1.88,0,[1,1,1],0,1],[.1,.58,1.15,2.43,.74,0,a,0,0,3],[.1,.14,.36,2.42,.98,.66,l,1],[.1,.14,.36,2.42,.98,-.66,l,1],[.08,.14,1.54,-2.42,1.04,0,u,2],...D([1.5,-1.48],.84,.34,.24)]),sedan:K(),_sedanBox:M([[4.64,.58,1.8,0,.64,0,[1,1,1],0,1],[2.36,.44,1.54,-.26,1.16,0,r,0,0,1],[1.75,.06,1.4,-.3,1.4,0,[1,1,1],0,1],[.09,.12,.38,2.34,.74,.62,l,1],[.09,.12,.38,2.34,.74,-.62,l,1],[.08,.1,1.54,-2.34,.84,0,u,2],...D([1.44,-1.42],.81,.31,.22)]),taxi:I(),_taxiBox:M([[4.4,.58,1.72,0,.68,0,[1,1,1],0,1],[2.1,.52,1.52,-.2,1.24,0,r,0,0,1],[1.7,.07,1.46,-.2,1.52,0,[1,1,1],0,1],[.3,.18,.54,-.15,1.63,0,[1,.92,.68],3],[.08,.16,.32,2.22,.74,.55,l,1],[.08,.16,.32,2.22,.74,-.55,l,1],[.08,.16,.34,-2.22,.78,.55,u,2],[.08,.16,.34,-2.22,.78,-.55,u,2],...D([1.35,-1.35],.76)]),boxvan:B(),_boxvanBox:M([[1.45,1.45,1.76,1.62,1.18,0,[.94,.94,.93],0],[3.25,1.96,1.92,-.78,1.58,0,[1,1,1],0,1,5],[.08,.62,1.54,2.35,1.44,0,r,0,0,1],[.08,.18,.32,2.36,.78,.62,l,1],[.08,.18,.32,2.36,.78,-.62,l,1],[.08,.2,.36,-2.42,.82,.7,u,2],[.08,.2,.36,-2.42,.82,-.7,u,2],...D([1.6,-1.35],.82,.34)]),truck:G(),_truckBox:M([[2.05,2,2.26,2.82,1.66,0,[.95,.72,.12],0],[5.75,2.52,2.42,-1.18,2.14,0,[1,1,1],0,1,5],[.1,.82,2,3.86,2.02,0,r,0,0,1],[.08,.22,.4,3.9,.86,.82,l,1],[.08,.22,.4,3.9,.86,-.82,l,1],[.08,.24,.44,-4.08,.96,.86,u,2],[.08,.24,.44,-4.08,.96,-.86,u,2],...D([2.85,-1.6,-2.75],1.05,.45,.3)]),semiCab:ht(),_semiCabBox:M([[2.36,2.1,2.36,1.68,2.04,0,[1,1,1],0,1],[1.45,.62,2.16,1.3,3.38,0,[1,1,1],0,1],[5.4,.28,.98,.05,.92,0,o,0,0,4],[.1,.82,2.14,2.84,2.42,0,r,0,0,1],[.1,.22,.42,2.9,.74,.86,l,1],[.1,.22,.42,2.9,.74,-.86,l,1],...D([1.82,-1.02,-2.18],1.06,.5,.32)]),semiTrailer:Ct(),_semiTrailerBox:M([[12.06,.28,1.16,0,1.02,0,o,0,0,4],[12.16,2.86,2.44,0,2.61,0,[1,1,1],0,1,5],[.08,.2,.44,-6.12,.94,.86,u,2],[.08,.2,.44,-6.12,.94,-.86,u,2],...D([-3.06,-4.18,-5.3],1.06,.49,.32)]),bus:U(),_busBox:M(ct),busR:z(),_busRBox:M(xt),busJoint:V(),...X(),_motoParkedBox:M([[1.6,.42,.32,0,.62,0,[1,1,1],0,2],...[.62,-.62].map(w=>[.56,.56,.12,w,.28,0,[.05,.05,.06],0,0,2]),[.76,.13,.34,-.34,.88,0,o],[.24,.3,.32,.62,.96,0,o],[.08,.06,.68,.6,1.08,0,o]]),_motoBox:M([[1.6,.42,.32,0,.62,0,[.12,.12,.13],0,0,4],...[.62,-.62].map(w=>[.56,.56,.12,w,.28,0,[.05,.05,.06],0,0,2]),[.42,.62,.42,-.15,1.22,0,[1,1,1],0,1],[.5,.18,.4,.05,.86,0,[.16,.17,.2],0,0,4],[.27,.27,.27,-.08,1.72,0,[1,1,1],0,1],[.06,.12,.14,.82,.78,0,l,1],[.06,.1,.16,-.82,.72,0,u,2]]),bajaj:H(),_bajajBox:M([[2,.85,1.3,-.15,.85,0,[.1,.34,.72],0],[1.7,.08,1.36,-.25,1.78,0,[.08,.1,.14],0,0,4],[.1,.55,1.2,.8,1.5,0,r,0,0,1],[.08,.9,.08,-1.05,1.32,.64,[.1,.34,.72],0],[.08,.9,.08,-1.05,1.32,-.64,[.1,.34,.72],0],[.08,.9,.08,.6,1.32,.62,[.1,.34,.72],0],[.08,.9,.08,.6,1.32,-.62,[.1,.34,.72],0],[.7,.45,.5,1.05,.62,0,[.1,.34,.72],0],[.06,.12,.2,1.41,.85,0,l,1],[.06,.1,.25,-1.16,.8,.45,u,2],[.06,.1,.25,-1.16,.8,-.45,u,2],[.4,.4,.12,1.15,.2,0,[.06,.06,.07],0,0,2],...D([-.75],.62,.2,.12)]),mikro:Q(),_mikroBox:M([[4.5,1.25,1.72,0,1.15,0,e,0],[4.52,.22,1.74,0,.72,0,n,0],[4.52,.07,1.74,0,.88,0,[.1,.62,.32],0],[3.6,.55,1.75,-.3,1.45,0,r,0,0,1],[.06,.6,1.5,2.26,1.45,0,r,0,0,1],[1.6,.2,.9,-.2,1.88,0,[.84,.86,.88],0,0,4],[.06,.16,.85,.62,1.88,0,f,3],[.08,.16,.3,2.26,.9,.62,l,1],[.08,.16,.3,2.26,.9,-.62,l,1],[.08,.16,.3,-2.26,.95,.65,u,2],[.08,.16,.3,-2.26,.95,-.65,u,2],...D([1.4,-1.4],.74,.32)]),...Ed({TJW:e,TJB:n,TJS:s,DK:r,CHRM:a,TRIM:o,BUMP:c,HEAD:l,TAIL:u,AMB:f,prep:g,taperZ:m,sculptBody:p,addWheelFlares:_,box:h,ext:v,cyl:x,cap:S,ball:R,wheelSet:y,vehGeo:M,boxWheels:D}),...Td()}}function Rd(){let t=[.75,.77,.8],e=[.6,.62,.66],n=[.8,.82,.85],s=[.8,.08,.09],r=[.94,.94,.93],a=[.13,.135,.155],o=[.2,.21,.24],c=[.09,.095,.11],l=[.055,.075,.115],u=[.5,.51,.54],f=[.11,.115,.13],d=[.69,.71,.74],g=[.79,.81,.85],m=[.34,.36,.39],h=[.1,.22,.45],b=[.18,.16,.44],p=[.93,.42,.14],_=[.95,.78,.12],v=[.55,.11,.33],x=[.83,.66,.24],S=[.05,.31,.65],R=[.02,.64,.9],y=[.27,.73,.24],M=[.93,.94,.96],D=[.83,.11,.14],C=[.09,.1,.12],T=[.95,.96,.97],P=[.08,.19,.39],F=[.93,.42,.14],I=[.66,.68,.72],B=(O,q,at,J)=>{let tt=[];tt.push([O-.08,q[0]-.06]);for(let _t of q)tt.push([O,_t]);let k=.33;for(let _t of[22,48,72]){let Mt=_t*Math.PI/180;tt.push([O-k+k*Math.cos(Mt),at+k*Math.sin(Mt)])}return tt.push([O-k,at+k],[O*.42,J-.025]),[...tt,[0,J],...tt.slice().reverse().map(([_t,Mt])=>[-_t,Mt])]},G=[.94,1.24,1.32,1.58,1.66,1.78,1.85,2.58,2.64,2.8,2.92,3,3.08],U=B(1.42,G,3.08,3.52),z=B(1.33,[.9,1.18,1.56,1.74,2.62,2.84,2.96,3.02],3.02,3.44),V=()=>{let O=[],q=[],at=[],J=[],tt=new Wt,k=(L,A,Z,dt,lt,vt,At)=>{let ft=A[0]-L[0],bt=A[1]-L[1],Dt=A[2]-L[2],Y=Z[0]-L[0],Et=Z[1]-L[1],gt=Z[2]-L[2],Nt=bt*gt-Dt*Et,Ft=Dt*Y-ft*gt,Ut=ft*Et-bt*Y;At&&Nt*At[0]+Ft*At[1]+Ut*At[2]<0&&([A,Z]=[Z,A]),O.push(...L,...A,...Z),tt.setRGB(dt[0],dt[1],dt[2],Re);for(let Yt=0;Yt<3;Yt++)q.push(tt.r,tt.g,tt.b),at.push(lt),J.push(vt)},_t=(L,A,Z,dt,lt,vt,At,ft)=>{k(L,A,Z,lt,vt,At,ft),k(L,Z,dt,lt,vt,At,ft)},Mt=(L,A,Z=0,dt=0)=>{L.index&&(L=L.toNonIndexed());let lt=L.attributes.position.array;tt.setRGB(A[0],A[1],A[2],Re);for(let vt=0;vt<lt.length;vt+=3)O.push(lt[vt],lt[vt+1],lt[vt+2]),q.push(tt.r,tt.g,tt.b),at.push(Z),J.push(dt)};return{tri:k,quad:_t,geo:Mt,box:(L,A,Z,dt,lt,vt,At,ft=0,bt=0,Dt=0)=>{let Y=new un(L,A,Z);Dt&&Y.rotateZ(Dt),Y.translate(dt,lt,vt),Mt(Y,At,ft,bt)},cyl:(L,A,Z,dt,lt,vt,At,ft,bt=0,Dt=0,Y="y",Et=0)=>{let gt=new ze(A,L,Z,dt);Y==="x"?gt.rotateZ(Math.PI*.5):Y==="z"&&gt.rotateX(Math.PI*.5),Et&&gt.rotateZ(Et),gt.translate(lt,vt,At),Mt(gt,ft,bt,Dt)},rod:(L,A,Z,dt,lt,vt,At,ft,bt=1)=>{let Dt=dt-L,Y=lt-A,Et=vt-Z,gt=Math.hypot(Dt,Y,Et);if(gt<1e-4)return;let Nt=new ze(At,At,gt,6),Ft=new Ke().setFromUnitVectors(new W(0,1,0),new W(Dt/gt,Y/gt,Et/gt));Nt.applyMatrix4(new ae().makeRotationFromQuaternion(Ft)),Nt.translate((L+dt)*.5,(A+lt)*.5,(Z+vt)*.5),Mt(Nt,ft,0,bt)},capLoop:(L,A,Z,dt)=>{for(let lt=0;lt<L.length;lt++){let vt=L[lt],At=L[(lt+1)%L.length],[ft,bt,Dt]=dt((vt[1]+At[1])*.5,(vt[0]+At[0])*.5);k([A,2.1,0],[A,vt[1],vt[0]],[A,At[1],At[0]],ft,bt,Dt,[Z,0,0])}},build:()=>{let L=new ie;return L.setAttribute("position",new Vt(O,3)),L.setAttribute("color",new Vt(q,3)),L.setAttribute("aLight",new Vt(at,1)),L.setAttribute("aMat",new Vt(J,1)),L.computeVertexNormals(),L}}},X=(O,q,at=[-1.06,1.06],J=.43,tt=.96,k=!1)=>{for(let _t of q){let Mt=at.length>2?3.65:2.65;O.box(.76,.24,2.08,_t,.66,0,f);for(let Rt of[-1,1])O.cyl(.24,.24,.22,8,_t,.68,Rt*.86,c,0,0,"y"),O.box(Mt,.16,.14,_t,.46,Rt*tt,[.11,.115,.135]),O.box(Mt*.64,.14,.15,_t,.6,Rt*tt,[.13,.135,.16]),O.rod(_t-.56,.54,Rt*(tt+.08),_t+.56,.62,Rt*(tt+.08),.038,m,1),k&&(O.box(.86,.1,.12,_t,.34,Rt*(tt+.14),_,0,0),O.box(.32,.07,.24,_t,.28,Rt*(tt+.22),g,0,1));for(let Rt of at){O.cyl(.085,.085,1.66,6,_t+Rt,J-.08,0,m,0,1,"z");for(let rt of[-1,1])O.cyl(J,J,.12,12,_t+Rt,J-.08,rt*.74,[.22,.22,.24],0,1,"z"),O.cyl(J*.68,J*.68,.14,10,_t+Rt,J-.08,rt*.74,[.34,.35,.38],0,1,"z"),O.box(.26,.24,.18,_t+Rt,J-.06,rt*(tt+.03),[.18,.19,.22],0,1),O.cyl(.08,.08,.2,6,_t+Rt,J+.12,rt*tt,[.28,.3,.34],0,1,"y")}}},H=(O,q,at,J,tt,k,_t,Mt=3)=>{let Rt=at*.5,rt=J*.5,Lt=Math.min(.68,at*.18),It=Math.min(.24,J*.16),yt=tt,L=tt+k,A=[[-Rt,-rt],[Rt,-rt],[Rt,rt],[-Rt,rt]],Z=[[-Rt+Lt,-rt+It],[Rt-Lt,-rt+It],[Rt-Lt,rt-It],[-Rt+Lt,rt-It]];for(let lt=0;lt<4;lt++){let vt=(lt+1)%4,At=A[lt],ft=A[vt],bt=Z[vt],Dt=Z[lt],Y=[At[0]+ft[0]>0?1:At[0]+ft[0]<0?-1:0,.35,At[1]+ft[1]>0?1:At[1]+ft[1]<0?-1:0];O.quad([q+At[0],yt,At[1]],[q+ft[0],yt,ft[1]],[q+bt[0],L,bt[1]],[q+Dt[0],L,Dt[1]],_t,0,1,Y)}O.quad([q+Z[0][0],L,Z[0][1]],[q+Z[1][0],L,Z[1][1]],[q+Z[2][0],L,Z[2][1]],[q+Z[3][0],L,Z[3][1]],_t,0,1,[0,1,0]);let dt=at-Lt*2.2;if(dt>1.2){O.box(dt*.92,.035,(rt-It)*1.48,q,L+.015,0,o,0,1);let lt=Math.max(2,Math.min(Mt,Math.floor(dt/1.4)));for(let vt=0;vt<lt;vt++){let At=q-dt*.36+(lt>1?vt/(lt-1)*dt*.72:0);O.cyl(.36,.38,.05,10,At,L+.03,0,a,0,1,"y"),O.cyl(.11,.11,.065,6,At,L+.035,0,g,0,1,"y")}}for(let lt of[-1,1])O.box(at*.86,.04,.06,q,yt+.02,lt*(rt+.02),m,0,1)},Q=(O,q,at,J,tt={})=>{let{winY0:k=1.78,winY1:_t=2.66,frameCol:Mt=c,sillCol:Rt=g,fluted:rt=!1,roofY:Lt=3.52,carHalfL:It=9.8}=tt;for(let yt of[-1,1]){let L=yt*(q+.016);for(let[A,Z]of at){let dt=Z-A,lt=(A+Z)*.5,vt=_t-k,At=(k+_t)*.5;O.box(dt+.06,.045,.036,lt,_t+.01,L,Mt),O.box(dt+.08,.052,.042,lt,k-.012,L,Rt,0,1),O.box(.042,vt+.04,.036,A,At,L,Mt),O.box(.042,vt+.04,.036,Z,At,L,Mt),dt>1.35&&O.box(.036,vt,.032,lt,At,L,Mt)}for(let A of J)O.box(.032,1.84,.032,A,1.86,L,c),O.box(1.3,.055,.055,A,2.83,yt*(q+.026),g,0,1),O.box(1.26,.075,.14,A,.9,yt*(q-.02),m,0,1),O.box(.04,.52,.04,A-.66,1.48,yt*(q+.028),g,0,1);if(rt)for(let A of[1.04,1.14,1.22,2.86,2.95])O.box(It*1.92,.024,.026,0,A,yt*(q+.012),n,0,1)}O.box(It*1.88,.04,.09,0,Lt+.02,.72,m,0,1)},it=(O,q,at=3.54,J=5.3)=>{for(let k of[-.46,.46])for(let _t of[q-.56,q+.56])O.cyl(.075,.065,.2,8,_t,at+.09,k,[.84,.8,.74],0,0,"y"),O.cyl(.095,.095,.03,8,_t,at+.12,k,[.9,.87,.82],0,0,"y");O.box(1.48,.075,1.06,q,at+.2,0,a,0,1);let tt=(at+.24+J)*.5;for(let k of[-.3,.3])O.rod(q-.46,at+.24,k,q+.86,tt,k*.65,.034,m,1),O.rod(q+.86,tt,k*.65,q-.08,J,k*.35,.028,g,1);O.box(.14,.055,1.56,q-.08,J+.025,0,[.26,.27,.3],0,1);for(let k of[-1,1])O.rod(q-.08,J+.025,k*.78,q-.08,J-.14,k*.98,.022,p,0)},K=(O,q=8.4)=>{O.box(q*2,.34,2.38,0,.78,0,f);for(let at of[-3.4,-2.5])O.cyl(.18,.18,1.65,8,at,.56,.35,m,0,1,"z");O.box(2.65,.44,1.98,.45,.52,0,[.16,.17,.19],0,1);for(let at=-.65;at<=1.55;at+=.22)for(let J of[-1,1])O.box(.05,.36,.04,at,.52,J*1.01,m,0,1);O.box(1.95,.4,1.88,3.35,.54,0,[.14,.15,.17])},ht=(O,q,at,J)=>{for(let[tt,k,_t]of at)for(let Mt=0;Mt<q.length;Mt++){let Rt=q[Mt],rt=q[(Mt+1)%q.length],Lt=(Rt[1]+rt[1])*.5,It=(Rt[0]+rt[0])*.5,[yt,L,A]=Rt[1]===rt[1]&&Rt[1]<.96?[f,0,0]:J(_t,Lt,It);O.quad([tt,Rt[1],Rt[0]],[k,Rt[1],Rt[0]],[k,rt[1],rt[0]],[tt,rt[1],rt[0]],yt,L,A,[0,Lt-2.2,It])}},Ct=(O,q,at,J,tt,k,_t,Mt,Rt)=>{let rt=[0,.36,.72,1].map(yt=>q.map(([L,A])=>{let Z=Math.max(0,Math.min(1,(A-.88)/2.64)),dt=Math.pow(yt,1.35),lt=L*(1-(1-k)*dt*(.68+.32*Z)),vt=A+.06*yt*(1-Z)-_t*dt*(Z*Z),At=at+J*yt-tt*yt*Math.pow(Z,1.28);return[lt,vt,At]}));for(let yt=0;yt<rt.length-1;yt++){let L=rt[yt],A=rt[yt+1];for(let Z=0;Z<L.length;Z++){let dt=L[Z],lt=L[(Z+1)%L.length],vt=A[Z],At=A[(Z+1)%A.length],ft=(dt[1]+lt[1]+vt[1]+At[1])*.25,bt=(dt[0]+lt[0]+vt[0]+At[0])*.25,[Dt,Y,Et]=Mt(ft,bt,yt);O.quad([dt[2],dt[1],dt[0]],[vt[2],vt[1],vt[0]],[At[2],At[1],At[0]],[lt[2],lt[1],lt[0]],Dt,Y,Et,[.42,ft-2.1,bt])}}let Lt=rt[rt.length-1],It=at+J-tt*.48;for(let yt=0;yt<Lt.length;yt++){let L=Lt[yt],A=Lt[(yt+1)%Lt.length],Z=(L[1]+A[1])*.5,dt=(L[0]+A[0])*.5,[lt,vt,At]=Rt(Z,dt);O.tri([It,2.02,0],[L[2],L[1],L[0]],[A[2],A[1],A[0]],lt,vt,At,[1,.28,0])}},ct=()=>{let O=V(),q=6,at=(k,_t)=>[[k,1.02],[k,_t-.28],[k*.84,_t-.08],[k*.45,_t],[0,_t+.02],[-k*.45,_t],[-k*.84,_t-.08],[-k,_t-.28],[-k,1.02]],J=at(1.04,3.16),tt=at(.95,3.07);for(let k=0;k<q*2;k++){let _t=-.5+k/(q*2),Mt=-.5+(k+1)/(q*2),Rt=k%2===0?J:tt,rt=k%2===0?tt:J,Lt=k%2===0?[.12,.125,.145]:[.075,.08,.095];for(let It=0;It<Rt.length-1;It++){let yt=Rt[It],L=Rt[It+1],A=rt[It],Z=rt[It+1];O.quad([_t,yt[1],yt[0]],[Mt,A[1],A[0]],[Mt,Z[1],Z[0]],[_t,L[1],L[0]],Lt,0,0,[0,(yt[1]+L[1])*.5-2,(yt[0]+L[0])*.5])}}for(let k of[-.46,.46])O.box(.08,2.22,2.14,k,2.12,0,m,0,1);O.box(1,.2,.28,0,.84,0,a,0,1),O.box(.32,.28,.42,0,.84,0,m,0,1);for(let k of[-1,1])O.rod(-.48,1.06,k*.52,0,.72,k*.62,.032,c,0),O.rod(0,.72,k*.62,.48,1.06,k*.52,.032,c,0);return O.build()},xt=()=>{let O=V();O.box(1,.24,.34,0,.86,0,[.16,.17,.19],0,1),O.box(.42,.34,.48,0,.86,0,m,0,1);for(let q of[-1,1])O.cyl(.09,.09,1,8,0,.96,q*.78,a,0,1,"x"),O.cyl(.18,.18,.08,10,-.05,.96,q*.78,m,0,1,"x"),O.cyl(.18,.18,.08,10,.05,.96,q*.78,m,0,1,"x"),O.rod(-.48,.88,q*.36,0,.54,q*.44,.036,c,0),O.rod(0,.54,q*.44,.48,.88,q*.36,.036,c,0),O.rod(-.48,1.48,q*.66,0,1.32,q*.66,.022,_,0),O.rod(0,1.32,q*.66,.48,1.48,q*.66,.022,_,0);return O.box(.96,.07,1.12,0,1.12,0,m,0,1),O.build()},w=()=>{let O=V(),q=B(1.38,[1.04,1.38,1.54,1.76,2.98,3.12],3.12,3.52);ht(O,q,[[-6.55,-5.65,"door"],[-5.65,-2.85,"body"],[-2.85,.45,"rad"],[.45,5.65,"body"],[5.65,6.55,"door"]],(J,tt)=>tt>3.12?[u,0,0]:tt<1.46?[h,0,0]:tt<1.72?[p,0,0]:J==="rad"&&tt>2.14&&tt<2.96?[o,0,1]:J==="door"&&tt>1.84&&tt<2.86?[l,4,2]:[r,0,0]),H(O,-1.15,5.2,2.02,3.5,.28,o,3);for(let J=-2.75;J<=.35;J+=.34)for(let tt of[-1,1])O.box(.1,.78,.055,J,2.54,tt*1.4,a,0,1);for(let J of[-1,1]){for(let tt of[-4.4,-3.2,1.2,2.4,3.6,4.8])O.box(.03,1.24,.025,tt,2.38,J*1.39,m);for(let tt of[-6.1,6.1])O.box(.96,.05,.04,tt,2.88,J*1.4,c),O.box(.96,.05,.04,tt,1.82,J*1.4,g,0,1),O.box(.05,.88,.05,tt-.5,1.98,J*1.41,_),O.box(.66,.08,.16,tt,.72,J*1.36,m,0,1)}O.cyl(.32,.28,.38,10,2.85,3.68,0,a,0,1,"y"),O.box(1.18,.22,1.02,2.85,3.58,0,o,0,1);for(let J of[-4.9,4.9])for(let tt of[-.18,0,.18])O.cyl(.04,.08,.36,6,J,3.64,tt,g,0,1,"x");for(let J of[1,-1]){let tt=J>0,k=(rt,Lt,It,yt,L,A,Z)=>{for(let dt of[-1,1])O.quad([rt,L,dt*It],[Lt,L,dt*yt],[Lt,A,dt*yt],[rt,A,dt*It],Z,0,0,[0,0,dt]);O.quad([Lt,L,-yt],[Lt,L,yt],[Lt,A,yt],[Lt,A,-yt],Z,0,0,[J,0,0])};k(J*6.55,J*8.82,1.38,1.12,1.04,1.46,h),k(J*6.55,J*8.82,1.38,1.12,1.46,1.72,p),k(J*6.55,J*8.82,1.38,1.12,1.72,2.26,r),O.quad([J*6.55,2.26,-1.38],[J*8.82,2.26,-1.12],[J*8.82,2.26,1.12],[J*6.55,2.26,1.38],r,0,0,[0,1,0]);let _t=J*6.55,Mt=J*8.16,Rt=J*7.64;O.quad([_t,2.26,-1.36],[Mt,2.26,-1.22],[Rt,3.16,-1.14],[_t,3.16,-1.34],r,0,0,[0,0,-1]),O.quad([_t,2.26,1.36],[Mt,2.26,1.22],[Rt,3.16,1.14],[_t,3.16,1.34],r,0,0,[0,0,1]),O.quad([_t,3.16,-1.34],[Rt,3.16,-1.14],[Rt,3.16,1.14],[_t,3.16,1.34],u,0,0,[0,1,0]),O.quad([Mt,2.28,-1.12],[Mt,2.28,1.12],[Rt,3.08,1.05],[Rt,3.08,-1.05],l,4,2,[J,.35,0]),O.box(.09,.84,.11,J*7.92,2.68,0,a,0,0,J*.52),O.box(.24,.08,2.22,J*7.72,3.16,0,o,0,1);for(let rt of[-.52,.52])O.rod(J*8.06,2.34,rt,J*7.82,2.86,rt+.14,.018,a,0);O.box(.14,.22,.54,J*7.72,3.26,0,o,0,1),O.box(.1,.14,.42,J*7.78,3.26,0,tt?[1,.96,.82]:[.5,.1,.1],tt?1:0,2);for(let rt of[-.72,.72])O.box(.12,.24,.4,J*8.8,1.56,rt,g,0,1),O.box(.1,.16,.32,J*8.85,1.56,rt,tt?[1,.97,.88]:[.92,.08,.06],tt?1:2,2);O.box(.46,.5,2.48,J*8.76,.66,0,h,0,0,J*.26),O.box(.32,.16,2.52,J*8.76,.98,0,_,0,0),tt&&O.box(.44,.22,.34,J*8.98,.84,0,a,0,1);for(let rt of[-1.14,1.14])O.cyl(.032,.032,1.18,6,J*8.82,1.6,rt,_,0,0,"y"),O.rod(J*8.82,2.16,rt,J*7.9,2.16,rt*1.06,.028,_,0)}O.box(16.8,.46,2.46,0,.8,0,f),O.box(4.8,.56,2.18,0,.52,0,[.14,.15,.17]);for(let J of[-1,1])O.cyl(.19,.19,2.2,8,2.6,.62,J*1.06,m,0,1,"x");return X(O,[-5.6,5.6],[-1.32,0,1.32],.46,1),O.build()},j=()=>{let O=V(),q=B(1.06,[1.14,1.48,1.72,2.94,3.06],3.06,3.38);ht(O,q,[[-7.8,-4.55,"rad"],[-4.55,3.85,"body"]],(tt,k)=>k>3.06?[u,0,0]:k<1.48?[h,0,0]:k<1.72?[p,0,0]:tt==="rad"&&k>2.08&&k<2.86?[o,0,1]:[r,0,0]),O.capLoop(q,-7.8,-1,tt=>tt<1.48?[h,0,0]:tt<1.72?[p,0,0]:[r,0,0]),O.box(16.4,.24,2.66,0,1.04,0,h,0,0);for(let tt of[-1,1]){O.cyl(.028,.028,11.4,6,-1.95,2.04,tt*1.28,_,0,0,"x"),O.cyl(.024,.024,11.4,6,-1.95,1.56,tt*1.28,_,0,0,"x");for(let k=-7.4;k<=3.6;k+=1.8)O.cyl(.026,.026,.98,6,k,1.56,tt*1.28,_,0,0,"y");for(let k=-7.3;k<=-4.7;k+=.38)O.box(.1,.76,.055,k,2.48,tt*1.08,a,0,1);for(let k=-3.8;k<=3;k+=1.15)O.box(.03,1.2,.03,k,2.34,tt*1.07,m)}H(O,-6.1,3,1.88,3.36,.2,o,2),O.cyl(.28,.24,.4,10,1.4,3.54,0,a,0,1,"y");let J=B(1.34,[1.14,1.48,1.72,3.04],3.04,3.44);ht(O,J,[[3.85,6.2,"cab"]],(tt,k)=>k>3.04?[u,0,0]:k<1.48?[h,0,0]:k<1.72?[p,0,0]:[r,0,0]),O.capLoop(J,3.85,-1,()=>[r,0,0]);for(let tt of[-1,1])O.box(1.42,.68,.05,5.15,2.48,tt*1.35,l,4,2),O.box(1.48,.045,.06,5.15,2.84,tt*1.36,c),O.box(1.48,.045,.06,5.15,2.12,tt*1.36,g,0,1);Ct(O,J,6.2,2.25,1.35,.78,.56,tt=>tt>2.95?[u,0,0]:tt<1.48?[h,0,0]:tt<1.72?[p,0,0]:[r,0,0],(tt,k)=>tt>2.14&&tt<2.96&&Math.abs(k)<.98?[l,4,2]:tt<1.48?[h,0,0]:tt<1.72?[p,0,0]:[r,0,0]),O.box(.12,.2,.48,7.12,3.14,0,o,0,1),O.box(.1,.15,.4,7.16,3.14,0,[1,.96,.84],1,2);for(let tt of[-.66,.66])O.box(.12,.22,.36,8.38,1.56,tt,g,0,1),O.box(.1,.16,.3,8.42,1.56,tt,[1,.97,.88],1,2),O.box(.08,.16,.26,-7.84,1.52,tt,[.92,.08,.06],2,2);return O.box(.42,.48,2.42,8.38,.66,0,h,0,0,.26),O.box(.46,.22,.34,8.62,.84,0,a,0,1),O.box(15.6,.44,2.38,0,.78,0,f),O.box(4.2,.52,2.04,-.4,.54,0,[.14,.15,.17]),X(O,[-5.2,5.2],[-1.26,0,1.26],.45,.98),O.build()},et=(O="ssng",q=!1)=>{let at=V(),J=O==="ssng"||O==="panoramic"||O==="pembangkit",tt=J?n:r,k=J?1:0,_t=[],Mt=()=>{let rt=[];if(rt.push([-9.9,-8.95,"end"],[-8.95,-7.95,"d"],[-7.95,-7.45,"end"]),O==="pembangkit")rt.push([-7.45,-4.4,"louv"],[-4.4,-3.5,"p"],[-3.5,-.4,"louv"],[-.4,.5,"p"],[.5,3.6,"louv"],[3.6,4.5,"p"],[4.5,7.45,"louv"]);else if(O==="panoramic"){rt.push([-7.45,7.45,"pano"]);for(let Lt=0;Lt<6;Lt++)_t.push([-7.35+Lt*2.45,-7.35+Lt*2.45+2.3])}else for(let Lt=0;Lt<7;Lt++){let It=-7.45+Lt*2.13;rt.push([It,It+.34,"p"],[It+.34,It+1.84,"w"],[It+1.84,It+2.13,"p"]),_t.push([It+.34,It+1.84])}return rt.push([7.45,7.95,"end"],[7.95,8.95,"d"],[8.95,9.9,"end"]),rt},Rt=(rt,Lt,It)=>{if(O==="panoramic"&&Lt>3.12&&Math.abs(It)<.96)return[l,4,2];if(Lt>3.08)return[u,0,0];if(J){if(Lt<1.24)return[e,0,1];if(O==="panoramic"){if(Lt<1.48)return[b,0,0];if(Lt<1.62)return[x,0,0];if(rt==="pano"&&Lt>1.66&&Lt<2.92)return[l,4,2];if(Lt>2.92)return[b,0,0]}else{if(Lt<1.38)return[b,0,0];if(Lt<1.54)return[p,0,0];if(rt==="louv"&&Lt>1.76&&Lt<2.74)return[o,0,1];if(rt==="w"&&Lt>1.78&&Lt<2.68)return[l,4,2];if(rt==="p"&&Lt>1.78&&Lt<2.68)return[v,0,0];if(Lt>2.92)return[v,0,0]}return rt==="d"&&Lt<2.78?Lt>1.86&&Lt<2.58?[l,4,2]:[e,0,1]:[tt,0,k]}else return Lt<1.36?[h,0,0]:Lt<1.58?[p,0,0]:Lt>2.92?[h,0,0]:rt==="w"&&Lt>1.78&&Lt<2.66?[l,4,2]:rt==="d"&&Lt<2.78?Lt>1.86&&Lt<2.58?[l,4,2]:[r,0,0]:[r,0,0]};if(ht(at,U,Mt(),Rt),at.capLoop(U,-9.9,-1,()=>[tt,0,k]),at.capLoop(U,9.9,1,()=>[tt,0,k]),Q(at,1.42,_t,[-8.45,8.45],{winY0:O==="panoramic"?1.66:1.78,winY1:O==="panoramic"?2.92:2.68,frameCol:O==="panoramic"?x:c,sillCol:O==="panoramic"?x:g,fluted:J,carHalfL:9.8}),q){for(let rt of[-.74,.74])at.box(.08,.22,.3,9.93,1.5,rt,g,0,1),at.box(.08,.16,.22,9.96,1.5,rt,[.94,.08,.06],2,2);at.box(.32,.2,.3,10.08,.84,0,a,0,1)}if(O==="pembangkit"){H(at,0,14.2,1.98,3.5,.26,o,4);for(let rt of[-4.2,2.6])at.cyl(.28,.24,.34,10,rt,3.84,0,a,0,1,"y");for(let rt=-7.2;rt<=7.2;rt+=.48)for(let Lt of[-1,1])at.box(.08,.92,.045,rt,2.25,Lt*(1.42+.018),a,0,1)}else if(O==="panoramic"){for(let rt=-6.8;rt<=6.8;rt+=1.7)at.box(.14,.08,2.04,rt,3.53,0,b,0,0);for(let rt of[-1,1])at.box(14.8,.09,.12,0,3.5,rt*.96,x,0,1);for(let rt of[-8.4,8.4])H(at,rt,2.4,1.7,3.5,.22,d,2)}else if(J)H(at,0,14,1.98,3.5,.25,d,4);else for(let rt of[-4.6,4.6])H(at,rt,3.8,1.88,3.5,.26,d,2);return K(at,8.6),X(at,[-6.8,6.8]),at.build()},mt=O=>{let q=[],at=[],J=(_t,Mt,Rt)=>{q.push([_t,Mt,Rt]),Rt==="w"&&at.push([_t,Mt])},tt=(_t,Mt)=>{let Rt=(Mt-_t-.6)/2;J(_t,_t+.2,"p"),J(_t+.2,_t+.2+Rt,"w"),J(_t+.2+Rt,_t+.4+Rt,"p"),J(_t+.4+Rt,Mt-.2,"w"),J(Mt-.2,Mt,"p")},k=_t=>{J(_t-.65,_t-.6,"g"),J(_t-.6,_t+.6,"d"),J(_t+.6,_t+.65,"g")};return O?J(-10,-7.55,"p"):(J(-10,-9.65,"p"),J(-9.65,-8.75,"w"),J(-8.75,-7.55,"p")),k(-6.9),tt(-6.25,-2.95),k(-2.3),tt(-1.65,1.65),k(2.3),tt(2.95,6.25),k(6.9),O?(J(7.55,8.05,"p"),J(8.05,9.05,"w"),J(9.05,9.6,"p")):J(7.55,10,"p"),{S:q,winSpans:at}},Tt=(O,q,at,J)=>{let tt=V(),k=O==="cli125",_t=O==="tm6000",Mt=k?I:t,Rt=k?[.76,.78,.8]:e,rt=(yt,L)=>{if(L>3.08)return[u,0,0];if(yt==="g"&&L<2.8)return[a,0,0];if(k)return L<1.24?[o,0,0]:L<1.56?[s,0,0]:L<1.68?[r,0,0]:L>2.92&&L<3.04?[s,0,0]:yt==="w"&&L>1.78&&L<2.64?[l,4,2]:yt==="d"&&L<2.8?L>1.85&&L<2.58?[l,4,2]:[Rt,0,1]:yt==="p"&&L>1.72&&L<2.86?[[.86,.88,.9],0,1]:[Mt,0,1];let A=L<1.24?t:L<1.32?a:L<1.58?s:L<1.66?r:L>2.92&&L<3?s:null;return A?[A,0,A===t?1:0]:yt==="w"&&L>1.78&&L<2.64?[l,4,2]:yt==="d"&&L<2.8?L>1.85&&L<2.58?[l,4,2]:[Rt,0,1]:[Mt,0,1]},{S:Lt,winSpans:It}=mt(q);if(q?!k&&!_t&&(Lt[Lt.length-1][1]=10):Lt[Lt.length-1][1]=10,ht(tt,U,Lt,rt),tt.capLoop(U,-10,-1,()=>[Mt,0,1]),Q(tt,1.42,It,[-6.9,-2.3,2.3,6.9],{winY0:1.78,winY1:2.64,fluted:!k,carHalfL:9.8}),!q)tt.capLoop(U,10,1,()=>[Mt,0,1]);else if(k){Ct(tt,U,9.6,1.08,.62,.84,.24,yt=>yt>3.04?[u,0,0]:yt<1.26?[o,0,0]:yt<1.56?[s,0,0]:yt<1.68?[r,0,0]:[I,0,1],(yt,L)=>yt>1.78&&yt<2.86&&Math.abs(L)<1.18?[l,0,2]:yt<1.34?[o,0,0]:yt<1.62?[s,0,0]:[o,0,0]),tt.box(.06,.16,1.18,10.22,2.9,0,[1,.6,.14],3);for(let yt of[-.94,.94])tt.box(.1,.2,.48,10.52,1.5,yt,g,0,1),tt.box(.08,.14,.42,10.57,1.5,yt,at?[.94,.08,.06]:[.98,.99,1],at?2:1,2);tt.box(.4,.42,2.54,10.28,.62,0,o,0,0,.14),tt.box(.34,.18,.32,10.62,.82,0,a,0,1)}else if(_t){Ct(tt,U,9.6,.72,.34,.94,.14,yt=>yt>3.04?[u,0,0]:yt<1.24?[o,0,0]:yt<1.58?[s,0,0]:yt<1.66?[r,0,0]:[t,0,1],(yt,L)=>yt>1.84&&yt<2.78&&L>-1.16&&L<.32?[l,0,2]:yt>1.84&&yt<2.78&&L>.5&&L<1.12?[l,0,2]:yt<1.24?[o,0,0]:yt<1.58?[s,0,0]:yt<1.66?[r,0,0]:[t,0,1]),tt.box(.06,.16,.98,10.08,2.88,-.35,[.95,.56,.14],3);for(let yt of[-1.02,1.02])tt.box(.08,.16,.32,10.25,1.48,yt,at?[.94,.08,.06]:[1,.97,.88],at?2:1,2);tt.box(.36,.42,2.58,10.05,.62,0,s,0,0,.12),tt.box(.32,.18,.32,10.32,.82,0,a,0,1)}else{let yt=A=>A<1.24?[o,0,0]:A<1.32?[a,0,0]:A<1.58?[s,0,0]:A<1.66?[r,0,0]:A<1.78?[o,0,0]:A<2.8?[l,0,2]:[o,0,0];for(let A=0;A<G.length-1;A++){let Z=G[A],dt=G[A+1],[lt,vt,At]=yt((Z+dt)*.5);tt.quad([10,Z,-1.42],[10,Z,1.42],[10,dt,1.42],[10,dt,-1.42],lt,vt,At,[1,0,0])}let L=U.filter(([,A])=>A>=3.08);for(let A=0;A<L.length-1;A++)tt.tri([10,3.08,0],[10,L[A][1],L[A][0]],[10,L[A+1][1],L[A+1][0]],u,0,0,[1,0,0]);for(let A of[-.47,.47])tt.box(.05,1,.075,10.025,2.28,A,o);tt.box(.05,.15,1.15,10.025,2.88,0,[.92,.55,.14],3);for(let A of[-1.05,1.05])tt.box(.05,.16,.34,10.025,1.46,A,at?[.75,.75,.7]:[1,.97,.88],at?0:1,2);for(let A of[-.66,.66])tt.box(.05,.12,.22,10.025,1.46,A,at?[.92,.08,.06]:[.35,.06,.05],at?2:0,2);tt.box(.32,.42,2.6,9.92,.62,0,s,0,0,.14),tt.box(.32,.18,.3,10.16,.82,0,a,0,1)}if(K(tt,8.6),X(tt,[-7,7]),k)H(tt,-.4,14.6,1.98,3.5,.24,I,4);else{H(tt,0,4.6,1.92,3.5,.3,d,3);for(let yt of[-5.4,5.4])H(tt,yt,2.4,1.56,3.5,.2,u,2)}return J&&it(tt,5.6,3.54,5.3),tt.build()},st=(O,q,at)=>{let J=V(),tt=O?[[-9.9,-8.2,"p"],[-8.2,-5.6,"w"],[-5.6,-4.3,"d"],[-4.3,-2.5,"w"],[-2.5,-2.1,"p"],[-2.1,2.1,"w"],[2.1,2.5,"p"],[2.5,4.3,"w"],[4.3,5.6,"d"],[5.6,8.2,"w"],[8.2,9.2,"p"]]:[[-9.9,-8.2,"p"],[-8.2,-5.6,"w"],[-5.6,-4.3,"d"],[-4.3,4.3,"w"],[4.3,5.6,"d"],[5.6,8.2,"w"],[8.2,9.9,"p"]],k=tt.filter(Mt=>Mt[2]==="w").map(Mt=>[Mt[0],Mt[1]]);if(ht(J,U,tt,(Mt,Rt)=>Rt>3.08?[u,0,0]:Rt<1.38?[P,0,0]:Rt<1.62?[F,0,0]:Rt>2.94?[P,0,0]:Mt==="w"&&Rt>1.8&&Rt<2.66?[l,4,2]:Mt==="d"&&Rt<2.78?Rt>1.86&&Rt<2.58?[l,4,2]:[T,0,1]:[T,0,1]),J.capLoop(U,-9.9,-1,()=>[T,0,1]),Q(J,1.42,k,[-4.95,4.95],{winY0:1.8,winY1:2.66,carHalfL:9.7}),!O)J.capLoop(U,9.9,1,()=>[T,0,1]);else{Ct(J,U,9.2,1.55,.92,.78,.34,Mt=>Mt>3?[u,0,0]:Mt<1.38?[P,0,0]:Mt<1.62?[F,0,0]:[T,0,0],(Mt,Rt)=>Mt>1.9&&Mt<2.86&&Math.abs(Rt)<1.06?[l,0,2]:Mt<1.38?[P,0,0]:Mt<1.62?[F,0,0]:[T,0,0]),J.box(.08,.16,1.12,10.02,2.92,0,F,3);for(let Mt of[-.88,.88])J.box(.1,.16,.38,10.66,1.48,Mt,q?[.95,.08,.06]:[1,.98,.9],q?2:1,2);J.box(.44,.44,2.48,10.3,.62,0,P,0,0,.16)}return K(J,8.6),H(J,0,13.4,1.92,3.5,.25,d,4),X(J,[-6.8,6.8]),at&&it(J,4.8,3.54,5.26),J.build()},wt=(O,q,at)=>{let J=V(),{S:tt,winSpans:k}=mt(O);if(tt[0][0]=-9.95,O?tt[tt.length-1][1]=9.4:tt[tt.length-1][1]=9.95,ht(J,U,tt,(Mt,Rt)=>Rt>3.08?[u,0,0]:Mt==="g"&&Rt<2.8?[a,0,0]:Rt<1.42?[S,0,0]:Rt<1.56?[R,0,0]:Rt<1.62?[y,0,0]:Rt>2.94?[S,0,0]:Mt==="w"&&Rt>1.78&&Rt<2.66?[l,4,2]:Mt==="d"&&Rt<2.8?Rt>1.86&&Rt<2.58?[l,4,2]:[e,0,1]:[t,0,1]),J.capLoop(U,-9.95,-1,()=>[t,0,1]),Q(J,1.42,k,[-6.9,-2.3,2.3,6.9],{winY0:1.78,winY1:2.66,fluted:!0,carHalfL:9.75}),!O)J.capLoop(U,9.95,1,()=>[t,0,1]);else{Ct(J,U,9.4,1.15,.6,.84,.24,Mt=>Mt>3.02?[u,0,0]:Mt<1.42?[S,0,0]:Mt<1.58?[R,0,0]:[o,0,0],(Mt,Rt)=>Mt>1.84&&Mt<2.88&&Math.abs(Rt)<1.14?[l,0,2]:Mt<1.46?[S,0,0]:[o,0,0]),J.box(.08,.16,1.15,10.12,2.96,0,R,3);for(let Mt of[-.9,.9])J.box(.1,.16,.42,10.46,1.52,Mt,q?[.94,.08,.06]:[.96,.98,1],q?2:1,2);J.box(.38,.44,2.52,10.18,.62,0,S,0,0,.14)}return K(J,8.6),H(J,0,5.4,1.9,3.5,.26,d,3),X(J,[-6.8,6.8]),at&&it(J,4.8,3.54,5.2),J.build()},E=(O,q)=>{let at=V(),J=O?[[-8.92,-7.2,"p"],[-7.2,-5.9,"d"],[-5.9,-2.5,"w"],[-2.5,-1.2,"d"],[-1.2,1.2,"w"],[1.2,2.5,"d"],[2.5,5.9,"w"],[5.9,7.2,"d"],[7.2,8.3,"p"]]:[[-8.92,-7.2,"p"],[-7.2,-5.9,"d"],[-5.9,-2.5,"w"],[-2.5,-1.2,"d"],[-1.2,1.2,"w"],[1.2,2.5,"d"],[2.5,5.9,"w"],[5.9,7.2,"d"],[7.2,8.92,"p"]],tt=J.filter(_t=>_t[2]==="w").map(_t=>[_t[0],_t[1]]);if(ht(at,z,J,(_t,Mt)=>Mt>3.02?[u,0,0]:Mt<1.54?[D,0,0]:Mt>2.86?[D,0,0]:_t==="w"&&Mt>1.74&&Mt<2.66?[l,4,2]:_t==="d"&&Mt<2.78?Mt>1.82&&Mt<2.6?[l,4,2]:[M,0,1]:_t==="p"&&Mt>1.54&&Mt<2.86?[M,0,1]:Mt>1.74&&Mt<2.66?[C,0,0]:[M,0,1]),at.capLoop(z,-8.92,-1,()=>[M,0,1]),Q(at,1.33,tt,[-6.55,-1.85,1.85,6.55],{winY0:1.74,winY1:2.66,roofY:3.44,carHalfL:8.7}),!O)at.capLoop(z,8.92,1,()=>[M,0,1]);else{Ct(at,z,8.3,1.52,.94,.76,.34,_t=>_t>2.94?[D,0,0]:_t<1.54?[D,0,0]:[C,0,0],(_t,Mt)=>_t>1.82&&_t<2.82&&Math.abs(Mt)<1.02?[l,0,2]:_t<1.54?[D,0,0]:[C,0,0]),at.box(.08,.16,1.08,9.12,2.86,0,[1,.62,.14],3);for(let _t of[-.82,.82])at.box(.1,.14,.44,9.72,1.46,_t,q?[.95,.08,.06]:[1,.98,.94],q?2:1,2);at.box(.4,.42,2.38,9.38,.6,0,D,0,0,.18)}return K(at,7.6),H(at,0,12.2,1.76,3.42,.22,d,4),X(at,[-5.8,5.8],[-.95,.95],.41,.92,!0),at.build()},$={cc206:{front:8.82,rear:8.82},cc203:{front:8.45,rear:7.8},kai:{front:9.9,rear:9.9},krlCab:{front:10.2,rear:10},krlMid:{front:10,rear:10},arsCab:{front:10.75,rear:9.9},arsMid:{front:9.9,rear:9.9},mrtCab:{front:10.55,rear:9.95},mrtMid:{front:9.95,rear:9.95},lrtCab:{front:9.82,rear:8.92},lrtMid:{front:8.92,rear:8.92},locoGap:.66,gangGap:.54};return{G:{gangway:ct(),locoCoupler:xt(),head:Tt("jr205",!0,!1,!1),tail:Tt("jr205",!0,!0,!1),mid:Tt("jr205",!1,!1,!1),midP:Tt("jr205",!1,!1,!0),cliHead:Tt("cli125",!0,!1,!1),cliTail:Tt("cli125",!0,!0,!1),cliMid:Tt("cli125",!1,!1,!1),cliMidP:Tt("cli125",!1,!1,!0),tmHead:Tt("tm6000",!0,!1,!1),tmTail:Tt("tm6000",!0,!0,!1),tmMid:Tt("tm6000",!1,!1,!1),tmMidP:Tt("tm6000",!1,!1,!0),kaiLoco:w(),kaiLoco203:j(),kaiMid:et("mild",!1),kaiTail:et("mild",!0),kaiSsngMid:et("ssng",!1),kaiSsngTail:et("ssng",!0),kaiPembangkit:et("pembangkit",!1),kaiPanoramic:et("panoramic",!1),arsHead:st(!0,!1,!1),arsTail:st(!0,!0,!1),arsMid:st(!1,!1,!1),arsMidP:st(!1,!1,!0),mrtHead:wt(!0,!1,!1),mrtTail:wt(!0,!0,!1),mrtMid:wt(!1,!1,!1),mrtMidP:wt(!1,!1,!0),lrtHead:E(!0,!1),lrtTail:E(!0,!0),lrtMid:E(!1,!1)},CAR_DIMS:$}}var ph={};$p(ph,{colorize:()=>y_,fillAttr:()=>M_});function y_(i,t){i.attributes.uv&&i.deleteAttribute("uv");let e=i.attributes.position,n=new Float32Array(e.count*3),s=new Wt;for(let r=0;r<e.count;r++){let a=t(e.getX(r),e.getY(r),e.getZ(r),r);s.setRGB(a[0],a[1],a[2],Re),n[r*3]=s.r,n[r*3+1]=s.g,n[r*3+2]=s.b}return i.setAttribute("color",new ne(n,3)),i}function M_(i,t,e,n){let s=new Float32Array(i.attributes.position.count*e);for(let r=0;r<s.length;r+=e)s.set(n,r);i.setAttribute(t,new ne(s,e))}var S_={car:["car","hatch","suv","sedan","taxi","evMicro","mpvLux","pickup","vanCommuter","truck","boxvan","truckBak","ambulance","patwal","truckMixer","truckTank","truckFire","truckSampah","truckDump"],moto:["moto","motoOjol","motoPillion","motoMaxi","motoSport","motoCargo"],bajaj:["bajaj","bajajOrg"],angkot:["angkot","mikro"],bus:["bus","busCoach","busSingle","busDouble"]};function Cd(i){let t=Ad(ph),e=new vn({vertexColors:!0});e.onBeforeCompile=s=>{s.vertexShader=`attribute float aPaint;
`+s.vertexShader.replace("#include <color_vertex>","vColor.rgb = color * mix(vec3(1.),instanceColor,aPaint);")};let n=new Map;for(let s of Object.keys(t))s.startsWith("_")&&delete t[s];return{reset(){for(let s of n.values())s.count=0},draw(s,r){let a=S_[s.type],o=s.type==="car"&&s.i%8?a[s.i%7]:a[s.i%a.length],c=n.get(o);return c||(c=new _n(t[o],e,128),c.count=0,c.frustumCulled=!1,c.castShadow=!0,i.add(c),n.set(o,c)),c.count>=c.instanceMatrix.count?!1:(c.setColorAt(c.count,s.color),c.setMatrixAt(c.count++,r),!0)},commit(){for(let s of n.values())Ii(s)}}}function Pd(i){let{G:t}=Rd(),e=new vn({vertexColors:!0}),n=[["head","mid","midP","tail"],["tmHead","tmMid","tmMidP","tmTail"],["cliHead","cliMid","cliMidP","cliTail"],["kaiLoco","kaiMid","kaiPanoramic","kaiTail"],["kaiLoco203","kaiSsngMid","kaiPembangkit","kaiSsngTail"],["arsHead","arsMid","arsMidP","arsTail"]],s=new Map;return(r,a,o)=>{let l=n[r%n.length][a===0?0:a===o-1?3:a===2?2:1];if(!s.has(l)){let u=new _n(t[l],e,o*2);u.count=0,u.frustumCulled=!1,u.castShadow=!0,i.add(u),s.set(l,u)}return s.get(l)}}function Id(i){let t={uWallPBR:{},uTilePBR:{}},e=(o,c)=>{let l=new xn(o,c,c,sn);return l.wrapS=l.wrapT=Wi,l.colorSpace=ei,l.generateMipmaps=!0,l.minFilter=bn,l.magFilter=Fe,l.anisotropy=Math.min(16,i.capabilities.getMaxAnisotropy()),l.needsUpdate=!0,l},n=(o,c)=>{let l=new Uint8Array(o*o*4);for(let u=0;u<o;u++)for(let f=0;f<o;f++){let[d,g,m,h]=c(f/o,u/o,f,u,o),b=(u*o+f)*4;l[b]=Math.max(0,Math.min(255,Math.round(d*255))),l[b+1]=Math.max(0,Math.min(255,Math.round(g*255))),l[b+2]=Math.max(0,Math.min(255,Math.round(m*255))),l[b+3]=Math.max(0,Math.min(255,Math.round(h*255)))}return e(l,o)},s=(o,c,l)=>{let u=(o%l+l)%l,f=(c%l+l)%l,d=Math.sin(u*127.1+f*311.7)*43758.5453;return d-Math.floor(d)},r=(o,c,l)=>{let u=o*l,f=c*l,d=Math.floor(u),g=Math.floor(f),m=u-d,h=f-g,b=m*m*(3-2*m),p=h*h*(3-2*h),_=s(d,g,l),v=s(d+1,g,l),x=s(d,g+1,l),S=s(d+1,g+1,l);return _+(v-_)*b+(x-_)*p+(_-v-x+S)*b*p},a=(o,c,l)=>r(o,c,l)*.5+r(o,c,l*2)*.28+r(o,c,l*4)*.14+r(o,c,l*8)*.08;return t.uWallPBR.value=n(512,(o,c)=>{let l=a(o,c,6),u=a(o*2+.3,c*2+.7,14),f=r(o,c,56)*.62+r(o,c,112)*.38,d=Math.min(Math.abs(c*4%1-.5),.5),g=Math.min(Math.abs((o*2+Math.floor(c*4)*.5)%1-.5),.5),m=d>.486||g>.492?1:0,h=o*4%1-.5,b=c*4%1-.5,p=Math.hypot(h,b)<.048?1:0,_=r(o,c*.25,24),v=Math.max(0,l*.52+u*.48-m*.28-p*.34),x=f*.74+u*.26,S=Math.max(.45,.84+.16*l-m*.2-p*.26-Math.max(0,.38-f)*.18-(1-_)*.06),R=Math.min(.98,.56+.34*(1-l)+.22*(f-.5)+m*.14+(1-_)*.08);return[v,x,S,R]}),t.uTilePBR.value=n(256,(o,c)=>{let l=Math.floor(o*10),u=Math.floor(c*8),f=o*10%1,d=c*8%1,g=.5+.5*Math.sin((f-.15)*Math.PI*2),m=Math.pow(d,.65),h=d<.09?1-d/.09:0,b=f<.07||f>.93?1:0,p=r(o,c,32),_=s(l,u,10)*.16,v=Math.max(0,(g*.48+m*.52)*(1-h*.55)*(1-b*.25)),x=r(o,c,64)*.6+p*.4,S=(.72+.28*m)*(1-h*.38)*(.88+.12*g)*(.9+_),R=.52+.34*(1-g*.5)+(p-.5)*.2+h*.2;return[v,x,S,R]}),t}var fc=`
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
`,Dd=`
float hash11(float p){ p = fract(p*0.1031); p *= p+33.33; p *= p+p; return fract(p); }
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash12(i),hash12(i+vec2(1,0)),u.x), mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*vnoise(p); p*=2.03; a*=0.5; } return s; }
float h21(vec2 p){return hash12(p);}
vec3 srgb(vec3 c){return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878);}
`;var Ld=`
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
`,Fd=`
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
`;var Je={uHour:{value:7.68},uWet:{value:0},uWind:{value:1},uTime:{value:0},uNight:{value:0},uHScale:{value:1},uHorizon:{value:new Wt("#d4ecfa")},uZenith:{value:new Wt("#6aaee6")},uSunDir:{value:new W(.5,.6,-.4).normalize()},uSunCol:{value:new Wt(1,1,1)},uSunAmt:{value:1}},mh=`uniform float uHour; uniform float uWet; uniform float uWind; uniform float uTime; uniform float uNight; uniform float uHScale; uniform vec3 uHorizon; uniform vec3 uZenith;
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uSunAmt;
`,w_=`
vec3 skyReflect(vec3 N, out float fres){
  vec3 V = normalize(vWPos - cameraPosition);
  vec3 R = reflect(V, N);
  fres = pow(1.0 - clamp(dot(-V, N), 0.0, 1.0), 4.0);
  vec3 sky = mix(uHorizon, uZenith, clamp(R.y * 1.5 + 0.1, 0.0, 1.0));
  float glint = pow(max(dot(R, uSunDir), 0.0), 160.0) * uSunAmt;
  return sky + uSunCol * glint * 5.0;
}
`;function $i(i,{vHead:t="",vBegin:e="",vBody:n="",fHead:s="",color:r="",emissive:a="",surface:o="",uniforms:c={}}){i.onBeforeCompile=f=>{Object.assign(f.uniforms,Je,c),f.vertexShader=`varying vec3 vWPos;
`+mh+t+`
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+e).replace("#include <project_vertex>",`#include <project_vertex>
vec4 wp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
wp = instanceMatrix * wp;
#endif
vWPos = (modelMatrix * wp).xyz;
`+n),f.fragmentShader=`varying vec3 vWPos;
`+mh+Dd+w_+s+`
`+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+r).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+o).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+a)};let l=t+e+n+s+r+a+o,u=0;for(let f=0;f<l.length;f++)u=Math.imul(u,31)+l.charCodeAt(f)|0;return i.customProgramCacheKey=()=>"p"+u,i}var T_=`
uniform sampler2D uWallPBR, uTilePBR;
`+fc+`
float winMask, glassLevel, roofAO, rough, bump, metal, zinc, seed;
vec2 windowCell;
vec3 facade(float id, float H, float kind, vec2 wall, vec3 N, float roof, float style) {
  seed = id;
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
  vec3 nightColor = mix(vec3(1.,.68,.34),vec3(.79,.89,1.),step(.7,hash11(seed)));
  return winMask * (reflection * (.026 + .24*fres) * (1.-.9*uNight)
    + nightColor * lit * uNight * .94) + reflection * zinc * .045 * (1.-uNight);
}
float roofType(float h) {
  return h < .38 ? 6. : h < .51 ? 6.1 : h < .64 ? 6.18 : h < .71 ? 6.26 :
         h < .85 ? 6.32 : h < .95 ? 6.4 : h < .985 ? 6.52 : 6.8;
}
`;function gh(i,t,e,n,s=""){return $i(new Bn({roughness:.78}),{vHead:i,vBody:t,vBegin:s,fHead:e+T_,color:n,emissive:"totalEmissiveRadiance += illumination(normalize(vFacadeN));",surface:"roughnessFactor = clamp(mix(rough,.28,winMask),.16,1.); metalnessFactor = clamp(metal + zinc*.15,0.,1.);"})}function Nd(){let i=`flat varying vec4 vInfo; varying float vU; varying vec3 vFacadeN;
`;return gh("attribute vec4 aInfo; attribute float aU; "+i,"vInfo = aInfo; vU = aU; vFacadeN = normal;",i,`
    float id = 1. + vInfo.w * .197;
    float H = vInfo.z * 1.5;
    float roof = abs(vFacadeN.y) < .3 ? 0. : abs(vFacadeN.y) > .97 ? 1. : 2.;
    float style = vInfo.y;
    if (style >= 4.5) style = style < 5.5 ? 6. : style < 6.5 ? 6.1 + .08 * floor(hash11(id)*3.) : style < 7.5 ? 6.33 : 6.4;
    else if (style < .5) style = roofType(hash11(id)) + (hash11(id*7.)>.88 ? 1. : 0.);
    else if (style == 1.) style = 5.;
    diffuseColor.rgb = facade(id,H,vInfo.y,vec2(vU,vWPos.y/uHScale),vFacadeN,roof,style);`)}function Ud(){let i=`varying vec3 vFacadeN; flat varying vec4 vParcel; varying float vU;
`;return gh("attribute vec4 aParcel; attribute float aU; "+i,"vFacadeN=normal; vParcel=aParcel; vU=aU/32.;",i,`
      float style=vParcel.y/25.;
      float h=vParcel.w/128.;
      float roof=vParcel.z;
      diffuseColor.rgb=facade(vParcel.x+.1,h,0.,vec2(vU,vWPos.y/uHScale-1.17),vFacadeN,roof,style);
    `)}function kd(){let i=`varying vec3 vFacadeN; varying vec2 vWall; flat varying vec2 vBlock;
`;return gh(i,`
    float width = length(instanceMatrix[0].xyz);
    float depth = length(instanceMatrix[2].xyz);
    float h = instanceMatrix[1].y;
    vWall = vec2(abs(normal.x) > .5 ? position.z * depth : position.x * width, position.y * h);
    vBlock = vec2(h, instanceMatrix[3].x*.213 + instanceMatrix[3].z*.171);
    vFacadeN = normalize(mat3(instanceMatrix) * (normal / vec3(width,h,depth)));
    if (normal.y > .1 && h > 11.) vFacadeN = vec3(0.,1.,0.);
    `,i,`
    float id = 1. + fract(abs(vBlock.y)) * 49.;
    float H = vBlock.x;
    float roof = vFacadeN.y > .1 ? (H <= 11. ? 2. : 1.) : 0.;
    float style = H <= 11. ? roofType(hash11(id)) : H > 38. && hash11(id*2.) > .38 ? 2. : 5.;
    diffuseColor.rgb = facade(id,H,0.,vWall,vFacadeN,roof,style);`,`
    if (position.y > 1.) {
      float hRoof = instanceMatrix[1].y;
      transformed.y = hRoof > 11. ? 1. : 1. + min(.36, length(instanceMatrix[2].xyz)*.22/hRoof);
    }`)}function Bd(i,{amt:t=.12,scale:e=.08,big:n=.06,layer:s=0,grass:r=!1,plaza:a=!1}={}){let o=new vn({color:i,polygonOffset:s>0,polygonOffsetFactor:-s,polygonOffsetUnits:-s*2});return $i(o,{color:`
  {
    vec2 p = vWPos.xz;
    float n = fbm(p * ${e.toFixed(4)});
    float b = fbm(p * 0.0025);
    ${a?`
    vec2 local = abs(p - vec2(-885.,-640.));
    if (max(local.x, local.y) < 182. && min(local.x,local.y) > 24.) {
      float grass = smoothstep(48.,51.,max(local.x,local.y));
      vec3 turf = mix(vec3(.064,.128,.025),vec3(.19,.29,.067),fbm(p * .06));
      diffuseColor.rgb = mix(diffuseColor.rgb,turf,grass);
    }
    `:""}

    diffuseColor.rgb *= (1.0 - ${t.toFixed(3)}) + ${(t*2).toFixed(3)} * n;
    diffuseColor.rgb *= (1.0 - ${n.toFixed(3)}) + ${(n*2).toFixed(3)} * b;
    ${r?"diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.08, 1.12, 0.9), smoothstep(.55, .7, fbm(p * 0.03)));":""}
  }
`})}function Ga(i,t="#2a5d6e",e=1,n=1){let s=new vn({color:t,polygonOffset:!0,polygonOffsetFactor:-i,polygonOffsetUnits:-i*2}),r=n===0;return $i(s,{vHead:r?"attribute vec3 aRd; varying vec3 vRd;":"",vBody:r?"vRd = aRd;":"",fHead:r?"varying vec3 vRd;":"",color:i===0?"":`
      float _wType = ${n.toFixed(1)};
      vec3 vWRoad = ${r?"vec3(2.*vRd.z,0.,0.)":"vec3(0.)"};
      vec2 vWRoad2 = ${r?"vec2(0.,1.)":"vec2(0.)"};
      vec2 vWUv = ${r?"vec2(vRd.x, .5 + vRd.y/(2.*vRd.z))":"vWPos.xz"};
      ${Fd}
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
    totalEmissiveRadiance += refl * (0.018 + 0.25 * fres) * (1.0 - 0.6 * uNight) * ${e.toFixed(2)};
    totalEmissiveRadiance += vec3(.001, .003, .008) * (1.0 - uNight);
  }
`})}function Va(i,t,e){let n=new vn({color:i,polygonOffset:!0,polygonOffsetFactor:-e,polygonOffsetUnits:-e*2}),s={minor:"diffuseColor.rgb *= 0.9 + 0.2 * fbm(vWPos.xz * 0.5);",major:`
  diffuseColor.rgb *= 0.78 + 0.36 * fbm(vWPos.xz * 0.6);
  vec3 asphalt = diffuseColor.rgb;
  float curb = smoothstep(vRd.z - .75, vRd.z - .32, abs(vRd.y));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.34,.35,.36), .75 * curb);
  {
    float a = vRd.x, ac = abs(vRd.y), hw = vRd.z, mark = 0.0;
    float edge = step(hw - 1.1, ac) * step(ac, hw - 0.7);
    if (hw > 7.0) {
      float yel = step(.12, ac) * step(ac, .42);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.78, .64, .24), yel * .7);
      float lane = step(abs(ac - hw * .5), .13) * step(fract(a / 12.0), .5);
      mark = max(edge, lane);
    } else {
      mark = max(edge, step(ac, .13) * step(fract(a / 10.0), .5));
    }
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86), mark * .55);
    diffuseColor.rgb = mix(asphalt, diffuseColor.rgb, vPaint);
  }`,rail:`
  {
    float a = vRd.x, ac = abs(vRd.y);
    diffuseColor.rgb *= 0.8 + 0.4 * h21(floor(vWPos.xz * 3.0));
    float sleeper = step(fract(a / 0.65), 0.4) * step(ac, 1.35);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.33, .26, .2), sleeper);
    float rails = step(abs(ac - .72), .16);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.78, .8, .83), rails);
  }`}[t];if(t==="minor")return $i(n,{color:s});let r=t==="major",a="varying vec3 vRd;"+(r?"varying float vPaint;":"");return $i(n,{vHead:"attribute vec3 aRd;"+(r?"attribute float aPaint;":"")+a,vBody:"vRd = aRd;"+(r?"vPaint = aPaint;":""),fHead:a,color:s})}function Od(){let i=new Be({uniforms:Je,side:en,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:`varying vec3 vDir;
void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:mh+`
varying vec3 vDir;
float h31(vec3 p){ p = fract(p * .1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
void main(){
  vec3 d = normalize(vDir);
  float t = clamp(d.y * 1.6 + .05, 0.0, 1.0);
  vec3 col = mix(uHorizon, uZenith, pow(t, .7));
  col = mix(col, uHorizon * .9, clamp(-d.y * 3.0, 0.0, 1.0));
  float s = max(dot(d, uSunDir), 0.0);
  col += uSunCol * (pow(s, 900.0) * 6.0 + pow(s, 12.0) * .22) * uSunAmt;
  vec3 q = floor(d * 420.0);
  col += vec3(step(.9978, h31(q))) * uNight * smoothstep(.0, .25, d.y) * (.5 + .5 * sin(uTime * 2.0 + h31(q + 1.0) * 30.0));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`}),t=new Ce(new ms(1,32,16),i);return t.renderOrder=-10,t.frustumCulled=!1,t}var Wa={uSurf:{value:null},uSurfXf:{value:new Ee(0,0,1,1)},uSurfOn:{value:0}},E_=`
uniform sampler2D uSurf; uniform vec4 uSurfXf; uniform float uSurfOn;
float groundRoughness = .82;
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
`;function dc(i,t,e,n=0){let s=new Bn({color:t,polygonOffset:n>0,polygonOffsetFactor:-n,polygonOffsetUnits:-n*2}),r=e==="land"?`
  {
    vec2 P = vWPos.xz;
    vec4 sf = uSurfOn > 0.5 ? texture2D(uSurf, (vec2(P.x, -P.y) - uSurfXf.xy) / uSurfXf.zw) : vec4(0.3, 0.3, 0.1, 0.0);
    vec2 mapUV = (vec2(P.x, -P.y) - uSurfXf.xy) / uSurfXf.zw;
    // Area di luar peta kepadatan pusat tetap memiliki pekarangan dan lahan hijau.
    float outside = smoothstep(.0, .15, max(abs(mapUV.x-.5),abs(mapUV.y-.5)) - .35);
    float coverage = smoothstep(.0,.32,dot(sf.rgb,vec3(1.)));
    float zone = vnoise(P * .008);
    vec4 district = vec4(.13, .13 + .43 * zone, .22 + .24 * (1.0 - zone), .0);
    if (P.y < -12000.0) district = vec4(.03,.05,.7,0.);
    sf = mix(district, sf, coverage * (1.0 - outside));
    float road = sf.r, bld = sf.g, tree = sf.b, rail = sf.a;
    float nZoneA = vnoise(P * 0.068 + 4.3), nZoneB = vnoise(P * 0.082 + 17.8), nBroad = vnoise(P * 0.019 + 2.7), nP35 = vnoise(P * 0.35);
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

    float tuft;
    vec3 sLawn = lawnCol(P, tuft);
    vec3 sSoil = srgbL(mix(vec3(0.20, 0.18, 0.14), vec3(0.30, 0.26, 0.20), nMed)) * gRatio(P / 2.3 + 0.2, 3);
    float grv = vnoise(P * 5.8);
    vec3 sGravel = srgbL(mix(vec3(0.37, 0.39, 0.41), vec3(0.49, 0.50, 0.52), nMed)) * (0.86 + 0.24 * grv);
    vec2 Pr = mat2(0.9, -0.4359, 0.4359, 0.9) * P;
    vec2 qc = fract(Pr / 3.0); float jnc = min(min(qc.x, 1.0 - qc.x), min(qc.y, 1.0 - qc.y));
    float fwP = max(fwidth(P.x), fwidth(P.y)), detL = 1.0 - smoothstep(0.55, 1.55, fwP);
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
    // gelap di sela gedung (AO kepadatan)
    c *= 1.0 - 0.22 * smoothstep(0.35, 0.9, bld);
    c *= mix(.68,1.0,coverage * (1.0 - outside));
    if (P.y < -12000.0) c = mix(sLawn * 1.24,vec3(.35,.30,.20), smoothstep(.52,.83,nBroad));
    diffuseColor.rgb = c;
  }`:`
  {
    float tuft;
    vec3 c = lawnCol(vWPos.xz, tuft);
    // warna kelas (makam, lapangan, hutan) relatif terhadap taman biasa
    diffuseColor.rgb = c * diffuseColor.rgb / vec3(0.552, 0.630, 0.392);
  }`;return $i(s,{fHead:Ld+E_,color:r,surface:"roughnessFactor=clamp(groundRoughness-.32*uWet,.31,.98);",uniforms:{...i,...Wa}})}function zd(i){let t=$i(new Bn({vertexColors:!0,side:Pn,map:i,alphaTest:.35,roughness:1}),{vHead:"attribute vec3 aWind; varying float leafU;",vBody:"leafU = uv.x;",fHead:"varying float leafU;",vBegin:`
      vec3 ip = (modelMatrix * instanceMatrix[3]).xyz;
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
    `}),e=t.onBeforeCompile;return t.onBeforeCompile=n=>{e(n),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>","if (leafU >= 0.) diffuseColor *= texture2D(map,vMapUv);").replace("#include <normal_fragment_maps>","normal = normalize(vNormal);").replace("#include <alphatest_fragment>","if (diffuseColor.a < .46-clamp(fwidth(leafU)*51.2,0.,.14)) discard;")},t}function Hd(){return $i(new Bn({vertexColors:!0,side:Pn,roughness:.7}),{vHead:"attribute float aRole; varying float vRole;",vBody:"vRole = aRole;",fHead:`varying float vRole;
`+fc.slice(0,fc.indexOf("void bldMacroBands")),color:`
      float role = floor(vRole+.5);
      diffuseColor.rgb = srgb(diffuseColor.rgb);
      vec2 uv = vec2(vWPos.x+vWPos.z, vWPos.y/uHScale);
      if (role == 2.) { diffuseColor.rgb=vec3(.016,.063,.087); }
      else if (role == 1. || role == 5.) {
        vec2 grid = uv / vec2(2.55,3.7);
        float paneCoverage = bldBoxPulse(grid.x,.87,fwidth(grid.x))*bldBoxPulse(grid.y,.75,fwidth(grid.y));
        diffuseColor.rgb = mix(role == 5. ? vec3(.67) : vec3(.21,.28,.33),vec3(.025,.051,.094),paneCoverage);
      } else {
        diffuseColor.rgb *= .92 + .13*vnoise(uv*.65);
      }
    `,surface:"if (role == 1. || role == 3.) { roughnessFactor=.23; metalnessFactor=.38; }",emissive:`
      if (role == 1.) {
        float f;
        totalEmissiveRadiance += skyReflect(inverseTransformDirection(normal,viewMatrix),f) * .064 * (1.-uNight);
        totalEmissiveRadiance += vec3(.96,.70,.36)*uNight*step(.71,hash12(floor(uv/vec2(2.55,3.7))));
      }
      if (role == 3.) totalEmissiveRadiance += vec3(.55,.32,.022)*(.36+uNight);
      if (role == 4.) totalEmissiveRadiance += diffuseColor.rgb * .37 * uNight;
    `})}var Gd={uniforms:{tDiffuse:{value:null},uRes:{value:new Pt(1,1)},uFocus:{value:.51},uBand:{value:.18},uMaxPx:{value:10.5},uTopH:{value:.17},uAmt:{value:1}},vertexShader:`varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uFocus, uBand, uMaxPx, uTopH, uAmt;
varying vec2 vUv;
void main(){
  float scrim = smoothstep(1.0 - uTopH * 1.35, 1.0, vUv.y);
  float coc = max(smoothstep(uBand, uBand + .30, abs(vUv.y - uFocus)), scrim) * uAmt;
  vec3 col = texture2D(tDiffuse, vUv).rgb;
  if (coc > .02) {
    float r = coc * uMaxPx * uRes.y / 1000.0;
    vec3 acc = col; float wsum = 1.0;
    // rotasi acak per piksel (interleaved gradient noise) agar tidak muncul pola cincin
    float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832;
    for (int i = 0; i < 20; i++) {
      float fi = float(i) + .5, rr = sqrt(fi / 20.0) * r, a = fi * 2.39996 + jit;
      vec3 c = texture2D(tDiffuse, vUv + vec2(cos(a), sin(a)) * rr / uRes).rgb;
      float w = 1.0 / (1.0 + dot(c, vec3(.2126, .7152, .0722)) * .15);
      acc += c * w; wsum += w;
    }
    col = acc / wsum;
  }
  col *= 1.0 - .81 * scrim * scrim * uAmt;
  vec2 q = vUv - .5;
  col *= 1.0 - .27 * smoothstep(.38, .9, length(q * vec2(uRes.x / uRes.y, 1.0) * .9));
  float l = dot(col, vec3(.2126, .7152, .0722));
  // Bayangan kebiruan dan butiran halus di luar bidang fokus.
  float grain = fract(52.9829 * fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))) - .5;
  col *= vec3(.86,.87,.94);
  col += vec3(.002,.004,.011) * (1.0 - smoothstep(.01,.35,l));
  col = max(mix(vec3(l), col, 1.09) * (1.0 + grain * (.035 + .17 * coc)), 0.0);
  gl_FragColor = vec4(col, 1.0);
}`};var _h=[[-2222.5,-2372],[-2183,-2416.5],[-2220.5,-2414],[-2148.5,-2375.5],[-2161.5,-2421.5],[-2275.5,-2366]],qa=new Le(new W(-2320,0,-2450),new W(-2118,64,-2305));function Xd(i){let[t,e,n,s]=i.bounds;if(n<qa.min.x||t>qa.max.x||-e<qa.min.z||-s>qa.max.z)return;let r=new Set,{blocks:a,x:o,y:c}=i;for(let l=0;l<a.length;l+=6){let u=o+a[l]/2,f=-c-a[l+1]/2;_h.some(([d,g])=>d===u&&g===f)&&r.add(l)}r.size&&(i.blocks=a.filter((l,u)=>!r.has(u-u%6)),i.count-=r.size)}function jd(i,t){i.add(t,qa,C_,{scaled:!0,level:e=>e.height>2400?2:1})}var Ze=14078923,Hn=10661306,Gn=3556948,bh=1517627,Vd=new un,A_=new ze(.5,.5,1,40),Wd=new ua(.5,0),R_=new Bn({color:Ze}),Xa=new Bn({roughness:.8}),Yd=new Bn({roughness:.26,metalness:.23});function Kd(i,t){i.customProgramCacheKey=()=>t,i.onBeforeCompile=e=>{e.uniforms.uNight=Je.uNight,e.vertexShader=`varying vec3 vSite;
`+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSite=(instanceMatrix*vec4(transformed,1.)).xyz;
    `),e.fragmentShader=`uniform float uNight; varying vec3 vSite;
`+e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+t)}}Kd(Yd,`
  float u=vSite.x+vSite.z;
  float sky=1.-abs(dot(normal,normalize(vViewPosition)));
  float sheen=.36+.48*sky+.11*sin(u*.31+vSite.y*.22)+.06*cos(u*.89);
  totalEmissiveRadiance+=diffuseColor.rgb*sheen*(1.-uNight);
  vec2 room=floor(vec2(u/3.3,(vSite.y-9.)/4.15));
  float lamp=fract(sin(dot(room,vec2(11.73,57.32)))*2145.72);
  totalEmissiveRadiance+=vec3(.77,.54,.31)*smoothstep(.55,.84,lamp)*uNight;
`);Kd(Xa,`
  if (diffuseColor.r>.45 && abs(normal.y)<.99) {
    vec2 panel=vec2(vSite.x+vSite.z,vSite.y)/1.38;
    vec2 edge=abs(fract(panel)-.5);
    float seam=max(edge.x,edge.y);
    diffuseColor.rgb*=1.-.12*smoothstep(.46,.5,seam);
    totalEmissiveRadiance+=diffuseColor.rgb*.085*(1.-uNight);
  }
`);var xh;function qd(i){if(!xh){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.fillStyle="#f5f6ef",e.fillRect(0,0,512,512);let n=new fs(t);n.colorSpace=Re,n.anisotropy=4,xh=new oi({map:n}),new gs().load("assets/pertamina-gas-negara.png",s=>{e.drawImage(s,0,0,416,324,48,14,416,324),e.drawImage(s,472,130,808,246,20,350,472,144),n.needsUpdate=!0})}return new Ce(new $n(i,i),xh)}function C_(i){let t=new Un,e=new Map,n=new ke;t.name="PGN Pusat",t.position.set(_h[0][0],0,_h[0][1]),t.rotation.y=.091;let s=i===2;function r(m,h,b,p,_,v,x,S,R,y=0,M=0){let D=m.id+","+h.id;e.has(D)||e.set(D,{shape:m,mat:h,parts:[]}),n.position.set(p,_,v),n.scale.set(x,S,R),n.rotation.set(M,y,0,"YXZ"),n.updateMatrix(),e.get(D).parts.push([n.matrix.clone(),b])}let a=(...m)=>r(Vd,Xa,...m),o=(...m)=>r(Vd,Yd,...m),c=(m,h,b,p,_,v)=>r(A_,Xa,m,h,b,p,_,v,_);function l(m,h,b,p,_){for(let v=0;v<4;v++){let x=v*Math.PI/2,S=Math.cos(x),R=Math.sin(x),y=(v%2?b:p)/2;_((D,C,T,P,F,I,B,G=!1)=>(G?o:a)(D,m+S*C+R*(y+P),T,h-R*C+S*(y+P),F,I,B,x),v%2?p:b,v)}}function u(m,h,b,p,_){if(a(Gn,m,4.9,h,b-3,8.2,p-3),o(3430532,m,(9+42.2)/2,h,b-1,42.2-9,p-1),a(Ze,m,9-.5,h,b+1,1.6,p+1),a(Ze,m,42.2+.6,h,b+.85,1.35,p+.85),a(bh,m,42.2+2,h,b-.3,1.9,p-.3),a(Ze,m,42.2+3.1,h,b+.4,.52,p+.4),l(m,h,b,p,(y,M,D)=>{let C=D%2?5:3,T=(M-1.1)/C;for(let I=0;I<=C;I++){let B=-M/2+.55+I*T;y(Ze,B,25.6,0,1.16,33.6,1.08),!s&&(y(Ze,B,5.5,0,1.55,6.5,1.6),y(Gn,B,1.8,0,1.58,1.7,1.62),I<C&&y(Ze,B+T/2,5.2,0,1.1,7,1.25))}let P=_&&D===0;if(P&&y(12963284,T,25.7,.12,T,33.7,.75),s)return;for(let I=0;I<(P?C-1:C);I++){let B=(I-(C-1)/2)*T,G=Math.round(T/1.58);for(let U=0;U<8;U++){let z=9+(U+.5)*4.15,V=[3167624,3761817,4419492,3299719][(U*3+I+D)%4];y(V,B,z,-.22,T-.86,4.15-.16,.51,!0),y(bh,B,z+4.15/2,.06,T-.9,.28,.28);for(let X of[-.82,.64])y(Gn,B,z+X,.08,T-.9,.078,.11)}for(let U=1;U<G;U++)y(Gn,B+T*(U/G-.5),25.75,.09,.095,33,.13)}let F=_?19:9;for(let I=0;I<=F;I++)y(Hn,(M-1)*(I/F-.5),42.2+2,0,_?.23:.62,1.82,.54);y(Gn,0,42.2+3.45,0,M+.55,.18,.68),y(Ze,0,42.2+3.81,-.37,M,.71,.41)}),s)return;a(Ze,m-3,5.45,h+p/2+2,14,.65,5.6),a(_?1532068:Gn,m-3,5.33,h+p/2+4.85,14,.4,.18);for(let y of[-9,3])a(Hn,m+y,3,h+p/2+4,.58,5,.58);let R=42.2+3.5;if(a(Hn,m-3,R+1,h-6,b-11,2.1,p-16),a(Ze,m-3,R+2.15,h-6,b-10,.25,p-15),_){for(let M=-7;M<=7;M++)a(Hn,m+M*1.12,R+1.1,h+15,.78,2.45,.45);a(Gn,m+4,R+6,h-8,.15,12,.15);let y=qd(7.1);y.position.set(m+(b-1.1)/3,37,h+p/2+.57),t.add(y)}else for(let y=0;y<8;y++)for(let M=0;M<5;M++)a(2309725,m-5+2.37*M,R+2.55,h-15+y*2.79,2.22,.19,2.55,0,-.14);for(let y=0;y<4;y++)a(Hn,m+8,R+.8,h-12+5*y,3.6,1.6,4.4),c(Gn,m+8,R+1.67,h-12+5*y,2.5,.16)}function f(m,h,b,p,_){a(Gn,m,_*1.6,h,b-1,_*3.2,p-1);for(let v=1;v<=_;v++)a(v===_?12303279:Hn,m,v*3.2,h,b,.98,p);s||(l(m,h,b,p,(v,x)=>{for(let S=0;S<=Math.floor(x/6);S++)v(Ze,(x-1)*(S/Math.floor(x/6)-.5),_*1.6,-.4,.84,_*3.2,1);for(let S=1;S<_;S++)v(Hn,0,S*3.2+1,-.15,x,.15,.22)}),a(Ze,m,_*3.2+2,h-4,12,3.4,7))}function d(){a(Ze,74,8.3,3.2,30,15,53);let b=new li;b.moveTo(-15,0),b.lineTo(15,0),b.lineTo(0,3.2);let p=new Ce(new Ei(b,{depth:53,bevelEnabled:!1}),R_);p.position.set(74,15.75,3.2-26.5),p.castShadow=p.receiveShadow=!0,t.add(p);for(let _ of[-1,1])if(a(9785917,74+_*7.5,17.35,3.2,54,.45,15.6,Math.PI/2,_*.21),!s){for(let v=0;v<3;v++){for(let x=-3;x<=3;x++)o(3164265,74+x*3.9,5+v*3.8,3.2+_*26.5,3.25,2.55,.2);a(Hn,74,6.7+v*3.8,3.2+_*26.5,30.3,.3,.55)}for(let v=0;v<3;v++)for(let x=-6;x<=6;x++)o(3494522,74+_*15,5+v*3.8,3.2+x*3.87,.21,2.65,3.28);a(Hn,74+_*15,8.9,3.2,1.25,16,7),o(3032936,74+_*15.7,9,3.2,.3,13,4.6),a(Gn,74+_*16.6,4.7,3.2,5,.42,11)}}function g(){a(9605772,5,1,-5,172,.4,102);let m=[3357510,13027787,7613991,3621972,14539471];for(let _=0;_<22;_++){let v=-78+_*2.7;if(a(Ze,v,1.24,32,.12,.06,5.2),_*7%11<4||_===21)continue;let x=m[_%m.length];a(x,v+1.35,1.81,32,1.86,.95,4.25),a(bh,v+1.35,2.43,32,1.7,.55,2.6),a(x,v+1.35,2.75,32,1.65,.13,2.14)}for(let[_,v,x]of[[-8,24,8],[7,24,7],[41,-17,9],[-41,15,24]]){a(4547121,_,1.49,v,x,.58,2.3);for(let S=0;S<x;S++)r(Wd,Xa,S%2?5337140:6521923,_+S-x/2+.5,2,v,1.8,1.2+.42*Math.sin(S),2.25,S)}a(6777712,40,1.22,12,39,.04,68);let h=41,b=20;c(Ze,h,1.35,b,29,.25),c(5206063,h,1.52,b,28.4,.14),c(12694946,h,1.6,b,23,.15),c(Hn,h,1.85,b,14,.45),c(3565173,h,2.09,b,13,.14),c(5338171,h,2.3,b,6,.6);for(let _=0;_<10;_++){let v=_*Math.PI/5,x=h+13*Math.cos(v),S=b+13*Math.sin(v),R=4.6+.65*Math.sin(_*4);c(6902075,x,1.55+R/2,S,.34,R);for(let y=0;y<9;y++){let M=y*2.4+_;r(Wd,Xa,y%2?4683058:7574852,x+Math.sin(M),R+1.5,S+Math.cos(M),1.21,.65,3.44,M,.3*y/9)}}for(let _=0;_<5;_++)c(4547881,h,3+_*1.15,b,5-_*.65,1.2);let p=qd(4.65);p.position.set(h,11,b+.22),t.add(p),a(Ze,h,11,b,4.65,4.65,.35);for(let _ of[-1,1])a(Gn,h+_*2.2,6,b,.14,9,.14,0,0),a(Hn,h+_*16,5,34,.13,8,.13),a(11937573,h+_*16+1.1,8.6,34,2.2,.7,.08),a(16184551,h+_*16+1.1,7.9,34,2.2,.7,.08);a(Ze,55,3,40,7,3.8,5),a(Gn,55,4,40,7.1,1.35,5.1),a(Ze,51,5.1,40,17,.45,6.3)}u(0,0,33,40,!1),u(43.4,-40.7,26.5,39,!0),f(5.8,-41.6,45,33,6),f(-53.3,1.2,54.5,20.5,3),a(Hn,65.3,5,-43.7,11.8,10,38.5),d(),s||g();for(let{shape:m,mat:h,parts:b}of e.values()){let p=new _n(m,h,b.length),_=new Wt;b.forEach(([v,x],S)=>{p.setMatrixAt(S,v),p.setColorAt(S,_.setHex(x))}),p.castShadow=p.receiveShadow=!0,t.add(p)}return t}var pc=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(e)?o(t):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var _=new Uint8Array(p.length),v=0;v<p.length;++v){var x=p.charCodeAt(v);_[v]=x>96?x-97:x>64?x-39:x+4}for(var S=0,v=0;v<p.length;++v)_[S++]=_[v]<60?n[_[v]]:(_[v]-60)*64+_[++v];return _.buffer.slice(0,S)}function c(p,_,v,x,S,R,y){var M=p.exports.sbrk,D=x+3&-4,C=M(D*S),T=M(R.length),P=new Uint8Array(p.exports.memory.buffer);P.set(R,T);var F=_(C,x,S,T,R.length);if(F==0&&y&&y(C,D,S),v.set(P.subarray(C,C+x*S)),M(C-M(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],d=0;function g(p){var _={object:new Worker(p),pending:0,requests:{}};return _.object.onmessage=function(v){var x=v.data;_.pending-=x.count,_.requests[x.id][x.action](x.value),delete _.requests[x.id]},_}function m(p){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+b.name+";"+c.toString()+b.toString(),v=new Blob([_],{type:"text/javascript"}),x=URL.createObjectURL(v),S=f.length;S<p;++S)f[S]=g(x);for(var S=p;S<f.length;++S)f[S].object.postMessage({});f.length=p,URL.revokeObjectURL(x)}function h(p,_,v,x,S){for(var R=f[0],y=1;y<f.length;++y)f[y].pending<R.pending&&(R=f[y]);return new Promise(function(M,D){var C=new Uint8Array(v),T=++d;R.pending+=p,R.requests[T]={resolve:M,reject:D},R.object.postMessage({id:T,count:p,size:_,source:C,mode:x,filter:S},[C.buffer])})}function b(p){var _=p.data;self.ready.then(function(v){if(!_.id)return self.close();try{var x=new Uint8Array(_.count*_.size);c(v,v.exports[_.mode],x,_.count,_.size,_.source,v.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:x},[x.buffer])}catch(S){self.postMessage({id:_.id,count:_.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,_,v,x,S){c(r,r.exports.meshopt_decodeVertexBuffer,p,_,v,x,r.exports[l[S]])},decodeIndexBuffer:function(p,_,v,x){c(r,r.exports.meshopt_decodeIndexBuffer,p,_,v,x)},decodeIndexSequence:function(p,_,v,x){c(r,r.exports.meshopt_decodeIndexSequence,p,_,v,x)},decodeGltfBuffer:function(p,_,v,x,S,R){c(r,r.exports[u[S]],p,_,v,x,r.exports[l[R]])},decodeGltfBufferAsync:function(p,_,v,x,S){return f.length>0?h(p,_,v,u[x],l[S]):a.then(function(){var R=new Uint8Array(p*_);return c(r,r.exports[u[x]],R,p,_,v,r.exports[l[S]]),R})}}})();var tp="assets/landmarks/",Jd=768,ja=new xn(new Uint8Array(1024),32,32,Ss),vh=new xn(null,512,4096,Ss),ep=new Pt;async function Zd(i,t){let e=await fetch(tp+i+".bin.gz",{signal:t});if(!e.ok)throw Error("Gagal memuat petak "+i);return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Ya(i){let t=i.onBeforeCompile;return i.onBeforeCompile=(e,n)=>{t.call(i,e,n),Object.assign(e.uniforms,{uOrigin:{value:ep},uResident:{value:ja},uCoverage:{value:vh}}),e.vertexShader=`
      uniform vec2 uOrigin;
      uniform sampler2D uCoverage,uResident;
      #ifndef USE_INSTANCING
        attribute vec2 aCenter;
      #endif
    `+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      #ifdef USE_INSTANCING
        vec2 footprint = modelMatrix[3].xz + instanceMatrix[3].xz;
      #else
        vec2 footprint = aCenter;
      #endif
      vec2 cell = (footprint-uOrigin)/768. + 16.5;
      if (texture2D(uResident,cell/32.).r > .5) {
        ivec2 pixel = ivec2(floor(cell*128.));
        int bits = int(texelFetch(uCoverage,ivec2(pixel.x>>3,pixel.y),0).r*255.+.5);
        if ((bits & (1 << (pixel.x & 7))) != 0) transformed = vec3(0.);
      }
    `)},i}var mc=Ya(new cr({depthPacking:U0})),yh=new W(1/48,1/64,1/48);function $d(i){let t=i.onBeforeCompile;return i.onBeforeCompile=(e,n)=>{t.call(i,e,n),e.vertexShader=e.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal.y *= .75;
#include <defaultnormal_vertex>`)},[i]}function P_(i,t){let e=i.index.array,n=i.attributes.position.array,s=Array.from({length:16},()=>({box:new Le,start:0,count:0})),r=new Uint8Array(e.length/3),a=new W;for(let u=0;u<e.length;u+=3){let f=e[u]*3,d=e[u+1]*3,g=e[u+2]*3,m=Math.max(0,Math.min(3,Math.floor(n[f]/9216+2))),b=Math.max(0,Math.min(3,Math.floor(n[f+2]/9216+2)))*4+m;r[u/3]=b;let p=s[b];p.count+=3,p.box.expandByPoint(a.fromArray(n,f)),p.box.expandByPoint(a.fromArray(n,d)),p.box.expandByPoint(a.fromArray(n,g))}let o=new Uint32Array(s.length),c=0;for(let u=0;u<s.length;u++){let f=s[u];f.start=o[u]=c,c+=f.count,f.box.min.multiply(yh),f.box.max.multiply(yh),f.box.translate(t)}let l=new e.constructor(e.length);for(let u=0;u<e.length;u+=3){let f=r[u/3],d=o[f];l[d]=e[u],l[d+1]=e[u+1],l[d+2]=e[u+2],o[f]+=3}i.index.array=l,i.userData.parts=s.filter(u=>u.count)}function Qd(i,t){let e=i.geometry;e.clearGroups();let n;for(let s of e.userData.parts)t.intersectsBox(s.box)&&(n&&n.start+n.count===s.start?n.count+=s.count:(e.addGroup(s.start,s.count,0),n=e.groups[e.groups.length-1]));i.visible=e.groups.length>0}function I_(i,t){let e=new DataView(i),n=e.getUint32(0,!0),s=e.getUint32(4,!0),r=e.getUint32(8,!0),a=e.getUint32(12,!0);if(r+a+16!==i.byteLength||s%3)throw Error("Data petak tidak lengkap");let o=new Uint8Array(n*16),c=n>65535?new Uint32Array(s):new Uint16Array(s);pc.decodeVertexBuffer(o,n,16,new Uint8Array(i,16,r)),pc.decodeIndexBuffer(new Uint8Array(c.buffer),s,c.BYTES_PER_ELEMENT,new Uint8Array(i,16+r,a));let l=new Int16Array(o.buffer),u=new ie,f=new Int16Array(n*3),d=new Int8Array(n*3),g=t?null:new Uint8Array(n*3),m=t?null:new Uint8Array(n),h=t?new Uint16Array(n*4):null,b=t?new Int16Array(n):null;for(let p=0;p<n;p++){let _=p*8,v=p*3;f[v]=l[_],f[v+1]=l[_+1],f[v+2]=l[_+2];for(let x=0;x<3;x++)d[v+x]=o[_*2+6+x];if(t){for(let x=0;x<3;x++)h[p*4+x]=o[_*2+9+x];h[p*4+3]=l[_+6],b[p]=l[_+7]}else{for(let x=0;x<3;x++)g[v+x]=o[_*2+9+x];m[p]=o[_*2+12]}}return u.setAttribute("position",new ne(f,3)),u.setAttribute("normal",new ne(d,3,!0)),t?(u.setAttribute("aParcel",new ne(h,4)),u.setAttribute("aU",new ne(b,1))):(u.setAttribute("color",new ne(g,3,!0)),u.setAttribute("aRole",new ne(m,1))),u.setIndex(new ne(c,1)),u.computeBoundingSphere(),u}async function np(i,t,e){let[n,s]=await Promise.all([fetch(tp+"tiles.json").then(m=>m.json()),Zd("coverage"),pc.ready]);if(s.byteLength!==4096*4096)throw Error("Ukuran peta tapak salah");let r=new Uint8Array(s),a=new Uint8Array(r.length/8);for(let m=0;m<r.length;m++)r[m]&&(a[m>>3]|=1<<(m&7));vh.image.data=a,vh.needsUpdate=ja.needsUpdate=!0;let o=t(106.82752125,-6.1836195);ep.set(o.x,o.z);let c={m:$d(Hd()),b:$d(Ud())};c.d=c.m;let l=n.map(([m,h,b,p])=>{let _=new W(o.x+m*Jd,0,o.z+h*Jd),v=[...b].map(x=>{let S=p[x],R=new Le(new W().fromArray(S),new W().fromArray(S,3));return{k:x,box:R.translate(_),mesh:null,request:null,retry:0}});return{x:m,z:h,center:_,key:(h+16)*32+m+16,parts:v}}),u=0;function f(m){let h=m.parts.filter(p=>p.k!=="d"&&p.visible),b=h.length&&h.every(p=>p.mesh)?255:0;ja.image.data[m.key]!==b&&(ja.image.data[m.key]=b,ja.needsUpdate=!0)}async function d(m,h,b){let p=h.request=new AbortController;u++;try{let _=h.k+m.x+"_"+m.z,v=await Zd(_,p.signal);if(p.signal.aborted||!h.visible)return;let x=new Ce(I_(v,h.k==="b"),c[h.k]);x.position.copy(m.center),x.scale.copy(yh),P_(x.geometry,m.center),Qd(x,b.tall),x.castShadow=h.k!=="d",x.receiveShadow=!0,x.name="jakarta/"+_,h.mesh=x,i.add(x),f(m),e()}catch(_){if(p.signal.aborted)return;h.retry=performance.now()+3e4,console.warn("Petak belum tersedia",m.x,m.z,_)}finally{u--,h.request=null}}D_(i,t);let g=[];return(m,h,b)=>{if(b){g.length=0;for(let p of l){let _=p.center.distanceTo(m);for(let v of p.parts){let x=v.k==="d";v.visible=!h.eco&&h.height<(x?910:3400)&&h.tall.intersectsBox(v.box),v.visible?v.mesh?Qd(v.mesh,h.tall):g.push({tile:p,part:v,priority:_+(x?500:0)}):(v.request?.abort(),v.mesh&&(v.mesh.removeFromParent(),v.mesh.geometry.dispose(),v.mesh=null,e()))}f(p)}g.sort((p,_)=>p.priority-_.priority)}for(let p=0;p<g.length&&u<4;){let{tile:_,part:v}=g[p];v.mesh?g.splice(p,1):(!v.request&&performance.now()>=v.retry&&d(_,v,h),p++)}}}function D_(i,t){let e=[];for(let s of[16,25,34]){let r=Math.round(s*1.4);for(let a=0;a<r;a++){let o=new ds(new W(s,1.8,0),new W(s-2,26-s*.46,0),new W(s-7,1.8,0));e.push(new da(o,10,.25,4).rotateY(a*2*Math.PI/r))}}let n=new Ce($t(e),new oi({color:"#deefff",transparent:!0,opacity:.74,depthWrite:!1}));n.position.copy(t(106.82752125-492.038/110672.31794,-6.1836195-1256.34/110574)),i.add(n)}async function ip(){let i=await fetch("data/dki.bin.gz");if(!i.ok)throw Error("Gagal memuat data DKI Jakarta");let t=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e;for(let r of n.tiles)r.blocks=new Int16Array(t,s,r.count*6),s+=r.blocks.byteLength,Xd(r);if(s!==t.byteLength)throw Error("Ukuran data DKI tidak sesuai");return n}function L_(){let i=[],t=[-.5,1,-.5],e=[-.5,1,.5],n=[.5,1,.5],s=[.5,1,-.5],r=[-.26,1.34,0],a=[.26,1.34,0];for(let[c,l]of[[t,e],[e,n],[n,s],[s,t]]){let u=[c[0],0,c[2]],f=[l[0],0,l[2]];i.push(...c,...u,...f,...c,...f,...l)}i.push(...t,...e,...r,...e,...n,...a,...e,...a,...r,...n,...s,...a,...s,...t,...r,...s,...r,...a);let o=new ie;return o.setAttribute("position",new Vt(i,3)),o.computeVertexNormals(),o}function F_(i,t,e,n){let s=t.y>12e3,r=s?i.land.filter(u=>Math.abs(u[0]-t.x)<4e3&&Math.abs(u[1]-t.y)<4e3):t.green,a=new Set,o=(u,f)=>Math.floor(u/7)*1e5+Math.floor(f/7),c=t.x+t.y>>>0,l=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;if(s)for(let u=0;u<t.blocks.length;u+=6){let f=t.x+t.blocks[u]/2,d=t.y+t.blocks[u+1]/2,g=Math.hypot(t.blocks[u+2],t.blocks[u+3])/8;for(let m=-g;m<g+7;m+=7)for(let h=-g;h<g+7;h+=7)a.add(o(f+m,d+h))}for(let u of r){let f=1/0,d=1/0,g=-1/0,m=-1/0;for(let b=0;b<u.length;b+=2)f=Math.min(f,u[b]),g=Math.max(g,u[b]),d=Math.min(d,u[b+1]),m=Math.max(m,u[b+1]);let h=Math.min(3200,(g-f)*(m-d)/(s?290:640));for(let b=0;b<h;b++){let p=f+l()*(g-f),_=d+l()*(m-d);if(s&&(p<t.bounds[0]||_<t.bounds[1]||p>t.bounds[2]||_>t.bounds[3]))continue;let v=o(p,_);!a.has(v)&&n(u,p,_)&&(e.push([p,_]),a.add(v))}}}function sp(i,t,e,n,s,r,a,o,{minor:c,major:l,rivers:u}){jd(t,n);let f=L_(),d=Ya(kd()),g=a(),m=[],h=[],b=0,p=new W,_=new ae,v=[22,20,16,12,9,6,4.5,4.2,9],x=[l,c,[],u],S=[],R=[];for(let y of i.tiles){let{blocks:M,count:D,x:C,y:T}=y;b+=D;for(let[H,Q]of y.roads){let it=H<=4?0:H<=6?1:H-5;x[it].push({pts:Q,w:v[H]}),H<5&&m.push({pts:Q,cls:H}),H===7&&h.push({pts:Q,cls:0})}for(let H of y.green)S.push([H]);for(let H of y.water)R.push([H]);let[P,F,I,B]=y.bounds,G=new Le(new W(P,0,-B),new W(I,32,-F)).expandByScalar(40),U=s.variants[Math.abs(Math.floor(C/1e3)+Math.floor(T/1e3))%4];if(t.add(e,G,()=>{let H=[];for(let[it,K]of y.roads)if(!(it<1||it>4))for(let ht=2;ht<K.length;ht+=2){let Ct=K[ht]-K[ht-2],ct=K[ht+1]-K[ht-1],xt=Math.hypot(Ct,ct),w=v[it]/2+3;for(let j=10;j<xt;j+=31)H.push([K[ht-2]+(j*Ct-w*ct)/xt,K[ht-1]+(j*ct+w*Ct)/xt])}F_(i,y,H,o);let Q=new _n(U,s.tree,H.length);return Q.userData.trees=H,Q.position.set(C,0,-T),Q.receiveShadow=!0,Q},{level:H=>!H.eco&&H.height<6200?1:0,update(H,Q){H.castShadow=Q.height<6e3,H.count=0;let it=H.userData.trees;for(let K=0;K<it.length;K++){let[ht,Ct]=it[K];if(!Q.visible(ht,10,-Ct,24,!1))continue;let ct=.8+K%7*.08;H.setMatrixAt(H.count++,_.makeScale(ct,ct,ct).setPosition(ht-C,0,T-Ct))}Ii(H)}}),!D)continue;let z=new Le,V=H=>M[H+5]>140||M[H+2]*M[H+3]>7680||H%24===0,X=0;for(let H=0;H<M.length;H+=6){let Q=C+M[H]/2,it=-T-M[H+1]/2,K=Math.hypot(M[H+2],M[H+3])/8;z.expandByPoint(p.set(Q-K,0,it-K)),z.expandByPoint(p.set(Q+K,M[H+5]/10+4,it+K)),V(H)&&X++}t.add(n,z,H=>{let Q=new _n(f,d,H===2?X:D);return Q.position.set(C,0,-T),Q.customDepthMaterial=mc,Q.receiveShadow=!0,Q.userData.coarse=H===2,Q},{scaled:!0,level:H=>H.height>11500||H.eco?2:1,update(H,Q){H.castShadow=Q.height<6e3;let it=Q.contains(z);if(!(H.userData.full&&it)){H.userData.full=it,H.count=0;for(let K=0;K<M.length;K+=6){if(H.userData.coarse&&!V(K))continue;let ht=M[K]/2,Ct=-M[K+1]/2,ct=M[K+5]/10,xt=M[K+2]/4,w=M[K+3]/4,j=M[K+4]/1e3;!it&&!Q.visible(C+ht,ct/2,Ct-T,.5*Math.sqrt(xt*xt+w*w+ct*ct)+4)||(w>xt&&([xt,w]=[w,xt],j+=Math.PI/2),_.makeRotationY(j).scale(p.set(xt,ct,w)).setPosition(ht,0,Ct),H.setMatrixAt(H.count++,_))}Ii(H)}}})}return r.lines(x[2],1.3,g),r.flat(S,.3,s.park),r.flat(R,.6,s.water),{buildings:b,roads:m,rails:h}}var fe=i=>document.getElementById(i),N_={calendar:"M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M8 3v4m8-4v4m-9 7h1m4 0h1m4 0h.1M7 17h1m4 0h1",sliders:"M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 0-6 0 3 3 0 1 0 6 0M18 17a3 3 0 1 0-6 0 3 3 0 1 0 6 0",expand:"M14 3h7v7m0-7-7 7M3 14v7h7m-7 0 7-7",shrink:"M14 3v7h7m-7 0 7-7M3 14h7v7m0-7-7 7",close:"M6 6l12 12M6 18 18 6",mute:"M3 9h4l6-5v16l-6-5H3zM17 10l5 5m-5 0 5-5",focus:"M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3m-8 0H5q-2 0-2-2v-3M2 12h20",leaf:"M5 19C-2 6 13 6 20 3c2 12-3 21-15 16zm-2 3 12-12",down:"M6 9l6 6 6-6",play:"M7 4l12 8-12 8z",pause:"M7 5h3v14H7zM14 5h3v14h-3z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",auto:"M5 13a4 4 0 1 1 7-5M3 5l1 1m4-5v2M1 10h2m11-6-1 1M7 20a4 4 0 0 1 0-8 5 5 0 0 1 10 1 3.5 3.5 0 0 1 0 7z",rain:"M6 15a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7H6M7 18l-1 3m6-3-1 3m6-3-1 3",storm:"M8 15H6a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7h-2m-3-4-4 6h5l-3 5",cube:"M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10",spark:"M12 2q0 10 10 10-10 0-10 10 0-10-10-10Q12 12 12 2zM19 2v5m-2.5-2.5h5",left:"M3 5v6h6M3 11a9 9 0 1 1 3 8",right:"M21 5v6h-6m6 0a9 9 0 1 0-3 8",plus:"M4 12h16M12 4v16",minus:"M4 12h16",layers:"M12 3l10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5",tag:"M3 3h9l10 10-9 9L3 12zM7 7h1v1H7z",pointer:"M3 3l18 8-8 2-2 8z",wind:"M2 8h12a3 3 0 1 0-3-3M2 12h17a2.5 2.5 0 1 0-2-4M2 16h12a3 3 0 1 1-3 3",sound:"M3 9h4l6-5v16l-6-5H3zM16 8q4 4 0 8M19 5q6 7 0 14"};function vr(i,t){i.querySelector("svg")?.remove();let e=["play","pause"].includes(t)?"currentColor":"none";i.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 24 24"><path fill="'+e+'" d="'+N_[t]+'"/></svg>'),i.textContent.trim()||i.setAttribute("aria-label",i.title)}function rp(i){document.querySelectorAll("[data-icon]").forEach(h=>vr(h,h.dataset.icon));let t=fe("ui"),e=fe("mapbox"),n=null;function s(h){n&&(fe(n.getAttribute("aria-controls")).hidden=!0,n.setAttribute("aria-expanded","false")),n=h,document.body.classList.toggle("sheet-open",!!h),h&&(h.setAttribute("aria-expanded","true"),fe(h.getAttribute("aria-controls")).hidden=!1)}function r(h){e.classList.toggle("expanded",h),fe("mapLinks").hidden=!h;let b=fe("mapToggle");b.title=h?"Perkecil peta":"Perbesar peta",b.setAttribute("aria-expanded",h),vr(b,h?"shrink":"expand")}fe("mapToggle").onclick=()=>{s(null),r(!e.classList.contains("expanded"))},e.addEventListener("click",h=>{fe("mapToggle").contains(h.target)||(s(null),e.classList.contains("expanded")&&r(!1))});for(let h of t.querySelectorAll("#body [aria-controls]")){let b=fe(h.getAttribute("aria-controls")),p=document.createElement("button");p.className="dismiss",p.title="Tutup "+h.textContent.toLowerCase(),vr(p,"close"),b.prepend(p),p.onclick=()=>{s(null),h.focus()},h.onclick=_=>{r(!1),s(n===h?null:h),n&&_.detail===0&&b.querySelector("button:not(.dismiss)").focus()}}document.addEventListener("pointerdown",h=>{n&&!t.contains(h.target)&&s(null),e.classList.contains("expanded")&&!e.contains(h.target)&&r(!1)}),document.addEventListener("keydown",h=>{if(h.key==="Escape")if(n){let b=n;s(null),b.focus()}else e.classList.contains("expanded")&&(r(!1),fe("mapToggle").focus())}),fe("collapse").onclick=()=>{s(null);let h=t.classList.toggle("min");document.body.classList.toggle("compact",h),fe("collapse").setAttribute("aria-expanded",!h),fe("collapse").title=h?"Buka panel":"Ringkas panel",fe("collapse").setAttribute("aria-label",fe("collapse").title)};let a=h=>h.setAttribute("aria-pressed",h.classList.contains("on")),o=new MutationObserver(h=>{for(let b of h)a(b.target)});for(let h of t.querySelectorAll(".choices button,.switch,#live,#sound"))a(h),o.observe(h,{attributes:!0,attributeFilter:["class"]});fe("density").addEventListener("input",h=>{fe("dval").value=h.target.value+"%"});function c(h,b){fe(h).onclick=p=>{let _=p.target.closest("button");if(_){for(let v of fe(h).children)v.classList.toggle("on",v===_);b(_.dataset)}}}function l(h){i.clock=h,fe("live").classList.toggle("on",h==="live"),fe("play").title=h==="paused"?"Jalankan waktu":"Jeda waktu",vr(fe("play"),h==="paused"?"play":"pause")}fe("play").onclick=()=>l(i.clock==="paused"?"play":"paused"),fe("live").onclick=()=>l(i.clock==="live"?"paused":"live"),fe("time").addEventListener("input",()=>l("paused")),c("speeds",({speed:h})=>{i.speed=+h,l("play")}),c("weather",({mode:h})=>{i.weather=h,vr(fe("climate"),h)}),c("days",({mode:h})=>{i.day=h});for(let h of["wind","pointer","ortho","sound"])fe(h).onclick=()=>{i[h]=fe(h).classList.toggle("on"),h==="sound"&&vr(fe(h),i.sound?"sound":"mute")};let u,f,d,g;function m(){if(!i.sound||!window.AudioContext)return;u=new AudioContext;let h=u.createBuffer(1,u.sampleRate*4,u.sampleRate),b=h.getChannelData(0);for(let _=0;_<b.length;_++)b[_]=Math.random()*2-1;let p=u.createBufferSource();p.buffer=h,p.loop=!0,d=u.createBiquadFilter(),f=u.createGain(),f.gain.value=0,p.connect(d).connect(f).connect(u.destination),p.start(),document.removeEventListener("click",m)}return document.addEventListener("click",m),h=>{if(!u||g===h+i.sound)return;g=h+i.sound;let b=h==="rain"||h==="storm";d.frequency.setTargetAtTime(b?3800:300,u.currentTime,.3),f.gain.setTargetAtTime(i.sound?h==="storm"?.076:.034:0,u.currentTime,.12)}}function ap(i,t,e,n,s,r){let a=fe("map"),o=document.createElement("canvas"),c=o.width=a.width,l=o.height=a.height,u=o.getContext("2d"),f=a.getContext("2d"),d,g,m,h=null;function b(y){y.setTransform(d,0,0,-d,c/2-g*d,l/2-m*d)}function p(y){h=y,d=y?l/117e3:c/45e3,g=y?-22300:-640,m=y?-59400:4900,u.resetTransform(),u.fillStyle="#102f35",u.fillRect(0,0,c,l),u.strokeStyle="#81c2c322",u.lineWidth=1.5,u.beginPath();for(let M=0;M<c;M+=c/10)u.moveTo(M,0),u.lineTo(M,l),u.moveTo(0,M),u.lineTo(c,M);u.stroke(),b(u);for(let M of i.land){u.beginPath();for(let D=0;D<M.length;D+=2)u.lineTo(M[D],M[D+1]);u.closePath(),u.fillStyle="#306059",u.fill(),u.strokeStyle="#9cc2af",u.lineWidth=(y?7:2.4)/d,u.stroke()}if(!y){for(let M of i.roads)if(!(M.cls>4)){u.beginPath();for(let D=0;D<M.pts.length;D+=2)u.lineTo(M.pts[D],M.pts[D+1]);u.strokeStyle=M.cls<3?"#e6eac9":"#8bb3a5",u.lineWidth=M.cls<3?165:78,u.stroke()}}u.resetTransform(),u.translate(c/2,l/2),u.strokeStyle="#effad5a8";for(let M=0;M<60;M++)M!==0&&(u.lineWidth=M%5?2:4,u.beginPath(),u.moveTo(0,-l/2+10),u.lineTo(0,-l/2+(M%5?17:26)),u.stroke()),u.rotate(Math.PI/30)}a.onclick=y=>r(new W((y.offsetX/a.clientWidth-.5)*c/d+g,0,(y.offsetY/a.clientHeight-.5)*l/d+m));let _=new Pt,v=new bs,x=new W,S=new tn(new W(0,1,0),0);fe("c").addEventListener("pointermove",y=>_.set(2*y.clientX/innerWidth-1,1-2*y.clientY/innerHeight));let R="";return(y,M)=>{let{x:D,z:C}=e.target,T=e.getAzimuthalAngle(),P=e.getPolarAngle(),F=[D,C,T,P,M,innerWidth,innerHeight,n.pointer,n.pointer&&_.x,n.pointer&&_.y].join();if(F===R)return;R=F;let I=M*innerWidth/innerHeight,B=M/Math.max(.1,Math.cos(P));h!==C<-12e3&&p(C<-12e3),f.resetTransform(),f.clearRect(0,0,c,l),f.drawImage(o,0,0),b(f),f.translate(D,-C),f.rotate(T),f.fillStyle="#d6ef573b",f.strokeStyle="#e3ff67",f.lineWidth=3/d,f.fillRect(-I/2,-B/2,I,B),f.strokeRect(-I/2,-B/2,I,B),f.scale(1/d,-1/d),f.beginPath(),f.arc(0,0,34,0,2*Math.PI),f.fillStyle="#d6ef573d",f.fill(),f.beginPath(),f.moveTo(0,-31),f.lineTo(20,19),f.lineTo(0,12),f.lineTo(-20,19),f.closePath(),f.fillStyle="#e1ff55",f.strokeStyle="#102f35",f.lineWidth=5,f.lineJoin="round",f.stroke(),f.fill(),fe("needle").style.transform="rotate("+T+"rad)";let G=M*105/innerHeight,U=[5,10,20,50,100,200,500,1e3,2e3,5e3,1e4].find(H=>H>=G*.66)||1e4;fe("bar").style.width=U*innerHeight/M+"px",fe("metres").textContent=U>=1e3?U/1e3+" km":U+" m",v.setFromCamera(_,y);let z=n.pointer&&v.ray.intersectPlane(S,x)||e.target;fe("coords").textContent=s(z);let V=h?"Kepulauan Seribu":"DKI Jakarta",X=1500;for(let[H,Q]of t){let it=Math.hypot(Q.x-D,Q.z-C);it<X&&(X=it,V=H)}fe("area").textContent=M>5200?h&&M<11e4?"Kepulauan Seribu":"DKI Jakarta":Math.hypot(D+561,C+1002)<240?"Gambir  \u203A  Medan Merdeka":Math.hypot(D+4975,C+440)<1300?"Barat  \u203A  Tanjung Duren":V==="Bundaran HI"?"Thamrin  \u203A  Bundaran HI":V}}function op(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function lp(i){let e=Math.min(128,Math.floor((i.capabilities.maxTextureSize||4096)/10)),n=256,s=(()=>{let l=document.createElement("canvas");l.width=e*10,l.height=e;let u=l.getContext("2d",{willReadFrequently:!0}),f=op(4242);u.scale(e/n,e/n);let d=(C,T,P,F=1)=>`hsla(${C},${T}%,${P}%,${F})`,g=(C,T,P,F,I,B,G,U,z={})=>{let V=f()<(z.under??.24),X=f()<.035,H=X?B-34:B,Q=V?G*.65:G,it=V?U+5:U;u.save(),u.translate(C,T),u.rotate(I),u.beginPath(),u.ellipse(0,P*.5,F*.9,P*.54,0,0,Math.PI*2),u.fillStyle=d(H,Q,it),u.fill(),u.lineWidth=1.2,u.strokeStyle=d(H,Q*.9,Math.max(8,it-8),.42),u.stroke(),u.restore()},m=(C,T,P,F,I)=>{u.strokeStyle="rgba(54,42,30,0.92)",u.lineCap="round",u.lineWidth=I,u.beginPath(),u.moveTo(C,T),u.lineTo(P,F),u.stroke()},h=(C,T,P)=>{let F=f()*6.283,I=P*Math.sqrt(f());return[C+Math.cos(F)*I,T+Math.sin(F)*I*.9]},b=(C,T)=>{u.save(),u.beginPath(),u.rect(C+8,8,n-16,n-16),u.clip(),u.translate(C+n*.5,n*.5),u.scale(.92,.92),u.translate(-(C+n*.5),-n*.5),T(),u.restore()};b(0,()=>{for(let T=0;T<4;T++){let P=-Math.PI/2+(T/3-.5)*1.9;m(128,250,128+Math.cos(P)*95,250+Math.sin(P)*135,2.4)}for(let T=0;T<2;T++)for(let P=0;P<24;P++){let[F,I]=h(128,118,102-T*14),B=Math.atan2(I-118,F-0-128)-Math.PI/2+(f()-.5)*.9;g(F,I,30+f()*16,13+f()*5,B,94+f()*16,34+f()*12,T?27+f()*7:18+f()*5,{under:T?.18:.05})}}),b(n,()=>{let C=n;for(let T=0;T<4;T++)m(C+128,250,C+52+T*50,88+f()*40,1.8);for(let T=0;T<46;T++){let[P,F]=h(C+128,118,100);g(P,F,26+f()*14,14+f()*5,f()*6.28,88+f()*16,26+f()*10,15+T/46*13+f()*4,{under:.14})}}),b(n*2,()=>{let C=n*2;for(let T=0;T<36;T++){let P=T/36,F=C+40+f()*176,I=18+f()*145;g(F,I,54+f()*26,10.5+f()*4,(f()-.5)*.35,104+f()*12,28+f()*8,15+P*12,{under:.1})}}),b(n*3,()=>{let C=n*3;u.strokeStyle="rgb(102,92,54)",u.lineWidth=4,u.beginPath(),u.moveTo(C+128,252),u.quadraticCurveTo(C+138,130,C+128,8),u.stroke();for(let T=0;T<28;T++){let P=T/28,F=246-P*236,I=C+128+Math.sin(P*1.2)*6,B=74*Math.sin(Math.PI*(.15+P*.85))+12;for(let G of[-1,1])g(I,F,B,6+f()*1.4,G*(1.92-P*.42),90+f()*12,28+f()*8,17+f()*9,{under:.1})}});for(let[C,T,P]of[[4,336,36],[5,284,26]])b(n*C,()=>{let F=n*C;for(let I=0;I<30;I++){let[B,G]=h(F+128,122,100);g(B,G,28+f()*14,13+f()*5,f()*6.28,96,28,17+f()*7,{under:.14})}for(let I=0;I<40;I++){let[B,G]=h(F+128,116,98),U=11+f()*5;u.fillStyle=d(T+f()*10-5,P,46+I/40*18),u.beginPath(),u.arc(B,G,U,0,Math.PI*2),u.fill()}});b(n*6,()=>{let C=n*6;for(let T=0;T<42;T++){let[P,F]=h(C+128,128,104),I=Math.atan2(F-128,P-C-128);g(P,F,26+f()*12,12+f()*4,I,98+f()*14,36+f()*10,19+T/42*12,{under:.14})}}),b(n*7,()=>{let C=n*7;for(let T=0;T<38;T++){let[P,F]=h(C+128,120,100),I=-Math.PI*.5+(f()-.5)*2.1;g(P,F,46+f()*20,8.2+f()*3,I,76+f()*14,34+f()*10,21+T/38*13,{under:.12})}}),b(n*8,()=>{let C=n*8;for(let T=0;T<30;T++){let[P,F]=h(C+128,122,100);g(P,F,28+f()*14,13+f()*5,f()*6.28,92,28,17+f()*7,{under:.14})}for(let T=0;T<42;T++){let[P,F]=h(C+128,116,98),I=11+f()*5;u.fillStyle=d(44+f()*8,54+f()*8,44+T/42*18),u.beginPath(),u.arc(P,F,I,0,Math.PI*2),u.fill()}}),b(n*9,()=>{let C=n*9;for(let T=0;T<32;T++){let[P,F]=h(C+128,120,102);g(P,F,26+f()*12,11+f()*4,f()*6.28,96,30,17+f()*7,{under:.12})}for(let T=0;T<38;T++){let[P,F]=h(C+128,112,96),I=10.5+f()*4.5;u.fillStyle=d(10+f()*14,60+f()*8,38+T/38*14),u.beginPath(),u.arc(P,F,I,0,Math.PI*2),u.fill()}});let p=l.width,_=l.height,v=new Uint8Array(u.getImageData(0,0,p,_).data.buffer);l.width=l.height=0;let x=new Uint8Array(v),S=new Uint8Array(p*_);for(let C=0,T=0;C<p*_;C++,T+=4)v[T+3]>8&&(S[C]=1);let R=new Uint8Array(x),y=new Uint8Array(S),M=4;for(let C=0;C<M;C++){for(let T=0;T<10;T++){let P=T*e,F=P+e;for(let I=0;I<_;I++){let B=I*p;for(let G=P;G<F;G++){let U=B+G;if(S[U])continue;let z=0,V=0,X=0,H=0;if(G>P&&S[U-1]){let Q=(U-1)*4;z+=x[Q],V+=x[Q+1],X+=x[Q+2],H++}if(G+1<F&&S[U+1]){let Q=(U+1)*4;z+=x[Q],V+=x[Q+1],X+=x[Q+2],H++}if(I>0&&S[U-p]){let Q=(U-p)*4;z+=x[Q],V+=x[Q+1],X+=x[Q+2],H++}if(I+1<_&&S[U+p]){let Q=(U+p)*4;z+=x[Q],V+=x[Q+1],X+=x[Q+2],H++}if(H>0){let Q=U*4;R[Q]=z/H|0,R[Q+1]=V/H|0,R[Q+2]=X/H|0,y[U]=1}}}}x.set(R),S.set(y)}for(let C=0;C<10;C++){let T=C*e,P=T+e,F=0,I=0,B=0,G=0;for(let X=0;X<_;X++)for(let H=T;H<P;H++){let Q=(X*p+H)*4,it=v[Q+3];it>8&&(F+=v[Q]*it,I+=v[Q+1]*it,B+=v[Q+2]*it,G+=it)}let U=G>0?F/G|0:64,z=G>0?I/G|0:88,V=G>0?B/G|0:48;for(let X=0;X<_;X++)for(let H=T;H<P;H++){let Q=X*p+H;if(!S[Q]){let it=Q*4;x[it]=U,x[it+1]=z,x[it+2]=V}x[Q*4+3]=v[Q*4+3]}}let D=new xn(x,p,_,sn);return D.flipY=!0,D.generateMipmaps=!0,D.colorSpace=Re,D.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),D.minFilter=bn,D.magFilter=Fe,D.needsUpdate=!0,D})(),r=[{name:"angsana",H:11,r:.34,trunk:.38,nP:6,pElev:.62,pLen:.5,droop:.42,nS:4,sLen:.55,nT:3,cl:1.55,cell:0,flex:1,bark:[.4,.35,.3],tint:[1,1,1]},{name:"trembesi",H:12.5,r:.55,trunk:.3,nP:6,pElev:.32,pLen:.85,droop:.12,nS:5,sLen:.5,nT:3,cl:1.75,cell:1,flex:.75,bark:[.3,.25,.21],tint:[.95,1,.95]},{name:"glodokan",H:13,r:.22,trunk:.1,nP:16,pElev:-.35,pLen:.17,droop:.9,nS:2,sLen:.6,nT:0,cl:1.05,cell:2,flex:.65,bark:[.36,.31,.26],tint:[.92,.98,.9],column:!0},{name:"palem",H:10,r:.24,palm:!0,cell:3,flex:1.2,bark:[.55,.49,.4]},{name:"tabebuya",H:9,r:.28,trunk:.4,nP:4,pElev:.85,pLen:.48,droop:.15,nS:3,sLen:.55,nT:2,cl:1.35,cell:4,flex:1,bark:[.42,.38,.33],tint:[1,1,1]},{name:"bungur",H:9.5,r:.3,trunk:.38,nP:4,pElev:.75,pLen:.5,droop:.2,nS:3,sLen:.55,nT:2,cl:1.4,cell:5,flex:1,bark:[.4,.36,.32],tint:[1,1,1]},{name:"beringin",H:13.5,r:.75,trunk:.24,nP:8,pElev:.38,pLen:.78,droop:.22,nS:5,sLen:.5,nT:3,cl:2,cell:1,flex:.6,bark:[.42,.39,.35],tint:[.82,.92,.8]},{name:"mahoni",H:14,r:.36,trunk:.42,nP:6,pElev:.95,pLen:.42,droop:.08,nS:4,sLen:.5,nT:2,cl:1.5,cell:0,flex:.9,bark:[.36,.28,.22],tint:[.88,.96,.86]},{name:"ketapang",H:10,r:.3,trunk:.1,nP:12,pElev:.06,pLen:.42,droop:.04,nS:3,sLen:.45,nT:1,cl:1.3,cell:0,flex:.9,bark:[.38,.34,.3],tint:[1.02,1.04,.92],column:!0},{name:"pisang",H:3.6,r:.16,palm:!0,nF:[9,7,5],fl:2.3,fw:.42,el0:1.05,cell:3,flex:1.6,bark:[.5,.56,.36]},{name:"trembesi_agung",H:17.5,r:.88,trunk:.28,nP:8,pElev:.3,pLen:.56,droop:.22,nS:5,sLen:.52,nT:3,cl:2.35,cell:1,flex:.52,bark:[.34,.29,.24],tint:[.8,.94,.78]},{name:"ketapang_tier",H:10.8,r:.26,trunk:.36,tiered:!0,nP:4,pElev:.06,pLen:.44,droop:.04,nS:3,sLen:.42,nT:0,cl:1.18,cell:6,flex:.85,bark:[.39,.35,.3],tint:[.96,1.04,.9]},{name:"bambu",H:7.4,r:.075,trunk:.14,bamboo:!0,nP:6,pElev:.88,pLen:.75,droop:.28,nS:3,sLen:.35,nT:0,cl:1.28,cell:7,flex:1.25,bark:[.42,.56,.24],tint:[1.02,1.04,.86]},{name:"tabebuya_yel",H:9.4,r:.28,trunk:.4,nP:5,pElev:.78,pLen:.5,droop:.18,nS:3,sLen:.54,nT:2,cl:1.38,cell:8,flex:1,bark:[.4,.36,.31],tint:[1,.99,.94]},{name:"flamboyan",H:11.4,r:.44,trunk:.34,nP:7,pElev:.34,pLen:.78,droop:.14,nS:4,sLen:.52,nT:2,cl:1.65,cell:9,flex:.82,bark:[.38,.34,.3],tint:[1,.96,.92]},{name:"semak_tropis",H:3.5,r:.12,trunk:.12,shrub:!0,nP:5,pElev:.62,pLen:.72,droop:.22,nS:3,sLen:.55,nT:0,cl:1.05,cell:6,flex:1.25,bark:[.35,.3,.24],tint:[.9,1.02,.84]}],a=[5,7,1.6,3,3.5,3.8,8,4.5,4.5,1.8,10.5,4.2,3.4,3.8,6.4,2.3],o=[.38,.3,.1,.9,.4,.38,.24,.42,.1,.5,.28,.36,.15,.4,.34,.12];function c(l,u,f){let d=op(u*7919+17),g=(M,D,C)=>new W(M,D,C),m={P:[],N:[],C:[],UV:[],WI:[],PH:[],LF:[],I:[]},h={P:[],N:[],C:[],UV:[],WI:[],PH:[],LF:[],I:[]},b=new Wt().setRGB(...l.bark,Re),p=l.H*(.85+d()*.3);function _(M,D,C,T,P,F,I){let B=m.P.length/3,G=0;for(let U=0;U<M.length;U++){let z=M[U],V=(U<M.length-1?M[U+1].clone().sub(z):z.clone().sub(M[U-1])).normalize(),X=new W().crossVectors(V,Math.abs(V.y)<.95?g(0,1,0):g(1,0,0)).normalize(),H=new W().crossVectors(V,X);U&&(G+=z.distanceTo(M[U-1]));for(let Q=0;Q<=C;Q++){let it=Q/C*Math.PI*2,K=D[U];I&&U===0&&(K*=1+.55*Math.max(0,Math.cos(it*5+u))),I&&U===1&&(K*=1+.18*Math.max(0,Math.cos(it*5+u)));let ht=X.clone().multiplyScalar(Math.cos(it)).addScaledVector(H,Math.sin(it));m.P.push(z.x+ht.x*K,z.y+ht.y*K,z.z+ht.z*K),m.N.push(ht.x,ht.y,ht.z);let Ct=.82+d()*.3;m.C.push(b.r*Ct,b.g*Ct,b.b*Ct),m.UV.push(it*D[U]*2,G),m.WI.push(...T[U]),m.PH.push(P,F),m.LF.push(M[0].x,M[0].y,M[0].z,-1)}if(U){let Q=B+(U-1)*(C+1),it=B+U*(C+1);for(let K=0;K<C;K++)m.I.push(Q+K,Q+K+1,it+K,Q+K+1,it+K+1,it+K)}}}function v(M,D,C,T,P,F){let I=[M.clone()],B=M.clone(),G=D.clone().normalize();for(let U=1;U<=T;U++)G.y-=P/T*1.3,G.x+=(d()-.5)*F,G.z+=(d()-.5)*F,G.normalize(),B=B.clone().addScaledVector(G,C/T),I.push(B);return I}let x=(M,D)=>{let C=D*(M.length-1),T=Math.min(M.length-2,Math.floor(C)),P=C-T;return{p:M[T].clone().lerp(M[T+1],P),d:M[T+1].clone().sub(M[T]).normalize()}},S=[],R=[[7,5,4,3],[4,3,3,3],[3,3,3,3]][f];if(l.palm){let M=f===2?3:f===1?4:6,D=v(g(0,0,0),g((d()-.5)*.3,1,(d()-.5)*.3),p,M,-.25,.08),C=D[D.length-1];_(D,D.map((F,I)=>l.r*(1.15-.4*I/M)),R[0],D.map(F=>[.08*l.flex*(F.y/p)**2,0,0]),0,0,!0);let T=(l.nF||[10,7,5])[f],P=f===2?2:f===1?3:5;for(let F=0;F<T;F++){let I=F/T*6.283+d()*.3,B=(l.el0??.55)-F%3*.35+d()*.2,G=(l.fl||4.6)+d()*(l.fl?.5:1.2),U=d()*6.28,z=g(Math.cos(B)*Math.cos(I),Math.sin(B),Math.cos(B)*Math.sin(I)),V=C.clone(),X=g(-Math.sin(I),0,Math.cos(I)),H=h.P.length/3,Q=f===2?.68:f===1?.62:.32;for(let K=0;K<=P;K++){let ht=K/P,Ct=(l.fw||.9)*Math.sin(Math.PI*(.12+.88*ht))+.08;for(let ct of[-1,1]){let xt=V.clone().addScaledVector(X,ct*Ct);h.P.push(xt.x,xt.y,xt.z);let w=g(0,1,0).addScaledVector(z,-.3).normalize();h.N.push(w.x,w.y,w.z),h.C.push(1,1,1),h.UV.push((3+(ct<0?.04:.96))/10,ht),h.WI.push(.08*l.flex,.08+.34*ht*ht,.28*ht,0),h.PH.push(U,U*1.7),h.LF.push(C.x,C.y,C.z,-2)}if(K<P&&(z.y-=Q,z.normalize(),V=V.clone().addScaledVector(z,G/P),K)){let ct=H+(K-1)*2;h.I.push(ct,ct+1,ct+2,ct+1,ct+3,ct+2)}}let it=H+(P-1)*2;h.I.push(it,it+1,it+2,it+1,it+3,it+2)}}else if(l.bamboo){let M=f===2?3:f===1?4:6;for(let U=0;U<M;U++){let z=U/M*6.283+d()*.45,V=.09+d()*.12,X=g(Math.cos(z)*(.2+d()*.24),0,Math.sin(z)*(.2+d()*.24)),H=p*(.78+d()*.28),Q=d()*6.28,it=v(X,g(Math.cos(z)*V,1,Math.sin(z)*V),H,f===2?2:f===1?4:6,.22+d()*.14,.05),K=it.map((ct,xt)=>l.r*(1.12-.62*xt/(it.length-1))),ht=it.map(ct=>[.14*l.flex*(ct.y/p)**2,.16*l.flex*(ct.y/p),0]);_(it,K,f>=1?3:4,ht,Q,0,!1);let Ct=f===2?2:f===1?4:5;for(let ct=0;ct<Ct;ct++){let xt=x(it,.38+.6*(ct/Math.max(1,Ct-1)));S.push({c:xt.p.clone().add(g((d()-.5)*.65,.18,(d()-.5)*.65)),w:[.14*l.flex,.24*l.flex,.18],ph1:Q,ph2:Q+ct*1.4,r:l.cl*(.88+d()*.34)})}}let D=S.reduce((U,z)=>U.add(z.c),g(0,0,0)).multiplyScalar(1/Math.max(1,S.length)),C=1;S.forEach(U=>C=Math.max(C,U.c.distanceTo(D)));let T=h,P=[3,2,2][f],F=l.cell/10,I=(l.cell+1)/10,B=6/(n*10),G=6/n;for(let U of S){let z=U.c.clone().sub(D).normalize(),V=U.c.distanceTo(D)/C,X=.68+.32*Se.clamp(V*.72+(U.c.y-D.y)/C*.38+.24,0,1);for(let H=0;H<P;H++){let Q=f===2?H===0?g(z.x*.55,.72,z.z*.55).normalize():g(-z.z,.28,z.x).normalize():z.clone().lerp(g(d()-.5,.45+d()*.4,d()-.5).normalize(),.55).normalize(),it=Math.abs(Q.y)>.9?g(1,0,0):g(0,1,0),K=new W().crossVectors(Q,it).normalize().applyAxisAngle(Q,d()*6.28),ht=new W().crossVectors(Q,K).normalize(),Ct=U.r*[2.1,2.45,2.25][f],ct=U.c.clone(),xt=T.P.length/3,w=z.clone().lerp(g(0,.5,0),.32).normalize(),j=d(),et=.88+d()*.24;[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]].forEach(([mt,Tt,st,wt])=>{let E=ct.clone().addScaledVector(K,mt*Ct/2).addScaledVector(ht,Tt*Ct/2);T.P.push(E.x,E.y,E.z),T.N.push(w.x,w.y,w.z);let $=f===2?1.08:1;T.C.push(X*et*l.tint[0]*$,X*et*l.tint[1]*$,X*et*l.tint[2]*$),T.UV.push(Se.lerp(F+B,I-B,st),Se.lerp(G,1-G,wt)),T.WI.push(...U.w),T.PH.push(U.ph1,U.ph2),T.LF.push(ct.x,ct.y,ct.z,j)}),T.I.push(xt,xt+1,xt+2,xt,xt+2,xt+3)}}}else if(l.tiered){let M=f===2?2:f===1?4:6,D=v(g(0,0,0),g((d()-.5)*.08,1,(d()-.5)*.08),p*.96,M,.02,.04),C=X=>.1*l.flex*(X/p)**2;_(D,D.map((X,H)=>l.r*(1.25-.72*H/M)),R[0],D.map(X=>[C(X.y),0,0]),0,0,!0);let T=f===2?[[.46,.98],[.7,.88],[.92,.56]]:[[.44,.96],[.62,1.05],[.79,.78],[.95,.46]];for(let X=0;X<T.length;X++){let[H,Q]=T[X],it=x(D,H),K=f===2?2:f===1?5:7,ht=d()*6.28;for(let Ct=0;Ct<K;Ct++){let ct=Ct/K*6.283+X*.68+(d()-.5)*.22,xt=p*l.pLen*Q*(.86+d()*.24),w=g(Math.cos(ct),.06+d()*.06,Math.sin(ct)).normalize(),j=v(it.p,w,xt,f===1?2:3,.03,.08),et=j.length-1;f<2&&(f===0||X<3)&&_(j,j.map((mt,Tt)=>l.r*.34*(1-.65*Tt/et)),R[1],j.map((mt,Tt)=>[C(it.p.y),.18*l.flex*Tt/et,0]),ht,0,!1),S.push({c:j[et].clone().add(g(0,.15,0)),w:[C(it.p.y),.22*l.flex,.1],ph1:ht,ph2:ht+Ct,r:l.cl*(.78+.32*Q)}),f===0&&S.push({c:j[2].clone().add(g(0,.12,0)),w:[C(it.p.y),.14*l.flex,.06],ph1:ht,ph2:ht+Ct*1.7,r:l.cl*.85*Q})}S.push({c:it.p.clone().add(g(0,.28,0)),w:[C(it.p.y),.1*l.flex,.06],ph1:ht,ph2:ht*1.3,r:l.cl*(f===2?1.24:1.18)*Q})}let P=S.reduce((X,H)=>X.add(H.c),g(0,0,0)).multiplyScalar(1/Math.max(1,S.length)),F=1;S.forEach(X=>F=Math.max(F,X.c.distanceTo(P)));let I=h,B=[3,2,2][f],G=l.cell/10,U=(l.cell+1)/10,z=6/(n*10),V=6/n;for(let X of S){let H=X.c.clone().sub(P).normalize(),Q=X.c.distanceTo(P)/F,it=.62+.38*Se.clamp(Q*.68+(X.c.y-P.y)/F*.48+.26,0,1);for(let K=0;K<B;K++){let ht=K===0?g((d()-.5)*.22,.94,(d()-.5)*.22).normalize():H.clone().lerp(g(0,.42,0),.45).normalize(),Ct=Math.abs(ht.y)>.9?g(1,0,0):g(0,1,0),ct=new W().crossVectors(ht,Ct).normalize().applyAxisAngle(ht,d()*6.28),xt=new W().crossVectors(ht,ct).normalize(),w=X.r*[2.05,2.38,1.92][f],j=X.c.clone(),et=I.P.length/3,mt=H.clone().lerp(g(0,1,0),.45).normalize(),Tt=d(),st=.88+d()*.24;[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]].forEach(([wt,E,$,ot])=>{let O=j.clone().addScaledVector(ct,wt*w/2).addScaledVector(xt,E*w/2);I.P.push(O.x,O.y,O.z),I.N.push(mt.x,mt.y,mt.z);let q=f===2?1.08:1;I.C.push(it*st*l.tint[0]*q,it*st*l.tint[1]*q,it*st*l.tint[2]*q),I.UV.push(Se.lerp(G+z,U-z,$),Se.lerp(V,1-V,ot)),I.WI.push(...X.w),I.PH.push(X.ph1,X.ph2),I.LF.push(j.x,j.y,j.z,Tt)}),I.I.push(et,et+1,et+2,et,et+2,et+3)}}}else{let M=p*(l.column?.92:l.trunk+.15),D=[],C=g(0,0,0),T=g((d()-.5)*.18,1,(d()-.5)*.18).normalize();for(let ct=0;ct<=6;ct++)D.push(C.clone()),T.x+=(d()-.5)*.14,T.z+=(d()-.5)*.14,T.normalize(),C=C.clone().addScaledVector(T,M/6);let P=D.map((ct,xt)=>l.r*(1.25-.75*xt/6)*(xt===0?1.3:1)),F=ct=>.11*l.flex*(ct/p)**2,I=ct=>f===2?[ct[0],ct[ct.length-1]]:f===1&&ct.length>=5?[ct[0],ct[Math.floor(ct.length*.35)],ct[Math.floor(ct.length*.7)],ct[ct.length-1]]:ct,B=ct=>f===1&&ct.length>=5?[ct[0],ct[2],ct[4]]:I(ct);_(I(D),I(P),R[0],I(D).map(ct=>[F(ct.y),0,0]),0,0,!0);let G=f===1?Math.min(5,Math.ceil(l.nP*.65)):l.nP,U=f===1?Math.min(l.nP,l.column?8:5):l.nP,z=f===1?Math.min(l.nS,2):l.nS;for(let ct=0;ct<U;ct++){let xt=l.column?.12+.86*ct/U:l.trunk+(1-l.trunk)*(ct+d()*.7)/U,w=x(D,Math.min(.98,xt)),j=ct*2.39996+d()*.7,et=l.pElev+(d()-.5)*.3,mt=g(Math.cos(et)*Math.cos(j),Math.sin(et),Math.cos(et)*Math.sin(j)).lerp(w.d,l.column?0:.15),Tt=p*l.pLen*(.75+d()*.5)*(l.column?1-.5*xt:1),st=d()*6.28,wt=l.r*(l.column?.22:.55)*(1-.4*xt),E=F(w.p.y),$=v(w.p,mt,Tt,4,l.droop,.3),ot=O=>.26*l.flex*(O/4)*(Tt/5);if(f<2&&ct<G&&_(B($),B($.map((O,q)=>wt*(1-.7*q/4))),R[1],B($.map((O,q)=>[E,ot(q),0])),st,0,!1),!(f===2&&l.column&&ct%2)){for(let O=0;O<z;O++){let q=.35+.65*(O+d()*.6)/z,at=x($,Math.min(.99,q)),J=d()*6.28,tt=at.d.clone().applyAxisAngle(g(d()-.5,1,d()-.5).normalize(),(d()-.5)*2.2);tt.y+=l.column?-.4:.25,tt.normalize();let k=Tt*l.sLen*(.7+d()*.5),_t=ot(q*4),Mt=wt*.45*(1-.5*q),Rt=v(at.p,tt,k,3,l.droop*1.4,.4),rt=It=>.32*l.flex*(It/3)*(k/3);f===0&&_(Rt,Rt.map((It,yt)=>Mt*(1-.65*yt/3)),R[2],Rt.map((It,yt)=>[E,_t,rt(yt)]),st,J,!1);let Lt=[];if(f===2)Lt.push([Rt[2].clone().lerp(Rt[3],.88),rt(3)]);else if(f===0&&l.nT){for(let It=0;It<l.nT;It++){let yt=.4+.6*(It+d()*.5)/l.nT,L=x(Rt,Math.min(.99,yt)),A=L.d.clone().applyAxisAngle(g(d()-.5,1,d()-.5).normalize(),(d()-.5)*2.4);A.y+=.15,A.normalize();let Z=k*.5*(.7+d()*.6),dt=v(L.p,A,Z,2,l.droop*1.6,.5),lt=rt(yt*3);_(dt,dt.map((vt,At)=>Mt*.35*(1-.6*At/2)),R[3],dt.map((vt,At)=>[E,_t,lt+.12*l.flex*At/2]),st,J,!1),Lt.push([dt[2],lt+.12*l.flex])}Lt.push([Rt[3],rt(3)])}else Lt.push([Rt[3],rt(3)]);for(let[It,yt]of Lt)S.push({c:It,w:[E,_t,yt+.05],ph1:st,ph2:J,r:l.cl*(.75+d()*.5)})}if(l.column||S.push({c:$[4].clone().lerp($[3],.4).add(g(0,l.cl*.4,0)),w:[E,ot(3.6),.04],ph1:st,ph2:st*1.3,r:l.cl*1.25}),l.name==="beringin"&&f<2&&ct<5&&d()<.68){let O=$[2].clone().lerp($[3],.4),q=g(O.x+(d()-.5)*.4,.05,O.z+(d()-.5)*.4),at=[O,O.clone().lerp(q,.5).add(g((d()-.5)*.22,0,(d()-.5)*.22)),q];_(at,[.065,.045,.055],3,[[E*.5,.06,0],[E*.25,.03,0],[0,0,0]],st,0,!1)}}}let V=S.reduce((ct,xt)=>ct.add(xt.c),g(0,0,0)).multiplyScalar(1/Math.max(1,S.length)),X=0;if(S.forEach(ct=>X=Math.max(X,ct.c.distanceTo(V))),X=Math.max(X,1),f===2&&S.length){let ct=Math.min(S.length,l.column?4:l.shrub?3:4),xt=S[0];for(let mt of S)mt.c.y>xt.c.y&&(xt=mt);let w=[xt];for(;w.length<ct;){let mt=null,Tt=-1;for(let st of S){let wt=1e9;for(let E of w)wt=Math.min(wt,st.c.distanceTo(E.c));wt>Tt&&(Tt=wt,mt=st)}w.push(mt)}let j=w.map(()=>[]);for(let mt of S){let Tt=0,st=1e9;w.forEach((wt,E)=>{let $=mt.c.distanceTo(wt.c);$<st&&(st=$,Tt=E)}),j[Tt].push(mt)}let et=[];j.forEach(mt=>{if(!mt.length)return;let Tt=mt.reduce((ot,O)=>ot.add(O.c),g(0,0,0)).multiplyScalar(1/mt.length),st=0,wt=0,E=0,$=0;for(let ot of mt)st=Math.max(st,ot.c.distanceTo(Tt)+ot.r*.72),wt=Math.max(wt,ot.w[0]),E+=ot.w[1],$=Math.max($,ot.w[2]);E/=mt.length,et.push({c:Tt,w:[wt,E,$],ph1:mt[0].ph1,ph2:mt[0].ph2,r:Math.max(st,l.cl*1.08)})}),S.length=0,S.push(...et)}let H=h,Q=[4,2,2][f],it=l.cell/10,K=(l.cell+1)/10,ht=6/(n*10),Ct=6/n;for(let ct of S){let xt=ct.c.clone().sub(V).normalize(),w=ct.c.distanceTo(V)/X,j=f===2?.56+.44*Se.clamp(w*.62+(ct.c.y-V.y)/X*.56+.34,0,1):.66+.34*Se.clamp(w*.8+(ct.c.y-V.y)/X*.35+.2,0,1),et=Math.atan2(xt.z,xt.x)+(d()-.5)*.35;for(let mt=0;mt<Q;mt++){let Tt;if(f===2){let tt=et+(mt===0?.7854:-.7854)+(d()-.5)*.22,k=mt===0?.62+d()*.1:.44+d()*.12,_t=Math.sqrt(Math.max(.05,1-k*k));Tt=g(Math.cos(tt)*_t,k,Math.sin(tt)*_t).normalize()}else Tt=xt.clone().lerp(g(d()-.5,d()-.2,d()-.5).normalize(),.55).normalize();let st=Math.abs(Tt.y)>.9?g(1,0,0):g(0,1,0),wt=new W().crossVectors(Tt,st).normalize().applyAxisAngle(Tt,d()*6.28),E=new W().crossVectors(Tt,wt).normalize(),$=ct.r*[2,3.05,1.82][f]*(.9+d()*.2),ot=ct.c.clone().addScaledVector(Tt,(d()-.35)*ct.r*(f===2?.16:.6)).addScaledVector(xt,f===2?ct.r*.08:0),O=H.P.length/3,q=f===2?xt.clone().lerp(g(0,.48,0),.28).lerp(Tt,.18).normalize():xt.clone().lerp(Tt,.3).normalize(),at=d(),J=.85+d()*.28;[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]].forEach(([tt,k,_t,Mt])=>{let Rt=ot.clone().addScaledVector(wt,tt*$/2).addScaledVector(E,k*$/2);H.P.push(Rt.x,Rt.y,Rt.z),H.N.push(q.x,q.y,q.z);let rt=f===2?1.1:1;H.C.push(j*J*l.tint[0]*rt,j*J*l.tint[1]*rt,j*J*l.tint[2]*rt),H.UV.push(Se.lerp(it+ht,K-ht,_t),Se.lerp(Ct,1-Ct,Mt)),H.WI.push(...ct.w),H.PH.push(ct.ph1,ct.ph2),H.LF.push(ot.x,ot.y,ot.z,at)}),H.I.push(O,O+1,O+2,O,O+2,O+3)}}}let y=M=>{let D=new ie;return D.setAttribute("position",new Vt(M.P,3)),D.setAttribute("normal",new Vt(M.N,3)),D.setAttribute("color",new Vt(M.C,3)),D.setAttribute("uv",new Vt(M.UV,2)),D.setAttribute("aWind",new Vt(M.WI,3)),D.setAttribute("aPh",new Vt(M.PH,2)),D.setAttribute("aLeaf",new Vt(M.LF,4)),D.setIndex(M.I),D.computeBoundingSphere(),D};return{wood:y(m),leaf:h.P.length?y(h):null}}return{leafAtlas:s,tree:(l,u)=>c(r[l],17+l,u)}}var cp={type:"change"},Sh={type:"start"},up={type:"end"},gc=new wi,hp=new tn,U_=Math.cos(70*Se.DEG2RAD),Ve=new W,Sn=2*Math.PI,xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Mh=1e-6,bc=class extends ya{constructor(t,e=null){super(t,e),this.state=xe.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:On.ROTATE,MIDDLE:On.DOLLY,RIGHT:On.PAN},this.touches={ONE:Qn.ROTATE,TWO:Qn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new Ke,this._lastTargetPosition=new W,this._quat=new Ke().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ur,this._sphericalDelta=new ur,this._scale=1,this._panOffset=new W,this._rotateStart=new Pt,this._rotateEnd=new Pt,this._rotateDelta=new Pt,this._panStart=new Pt,this._panEnd=new Pt,this._panDelta=new Pt,this._dollyStart=new Pt,this._dollyEnd=new Pt,this._dollyDelta=new Pt,this._dollyDirection=new W,this._mouse=new Pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=B_.bind(this),this._onPointerDown=k_.bind(this),this._onPointerUp=O_.bind(this),this._onContextMenu=X_.bind(this),this._onMouseWheel=G_.bind(this),this._onKeyDown=V_.bind(this),this._onTouchStart=W_.bind(this),this._onTouchMove=q_.bind(this),this._onMouseDown=z_.bind(this),this._onMouseMove=H_.bind(this),this._interceptControlDown=j_.bind(this),this._interceptControlUp=Y_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=xe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(cp),this.update(),this.state=xe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ve.copy(e).sub(this.target),Ve.applyQuaternion(this._quat),this._spherical.setFromVector3(Ve),this.autoRotate&&this.state===xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Sn:n>Math.PI&&(n-=Sn),s<-Math.PI?s+=Sn:s>Math.PI&&(s-=Sn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ve.setFromSpherical(this._spherical),Ve.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ve),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ve.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new W(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new W(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Ve.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(gc.origin.copy(this.object.position),gc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gc.direction))<U_?this.object.lookAt(this.target):(hp.setFromNormalAndCoplanarPoint(this.object.up,this.target),gc.intersectPlane(hp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Mh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Mh||this._lastTargetPosition.distanceToSquared(this.target)>Mh?(this.dispatchEvent(cp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Sn/60*this.autoRotateSpeed*t:Sn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ve.setFromMatrixColumn(e,0),Ve.multiplyScalar(-t),this._panOffset.add(Ve)}_panUp(t,e){this.screenSpacePanning===!0?Ve.setFromMatrixColumn(e,1):(Ve.setFromMatrixColumn(e,0),Ve.crossVectors(this.object.up,Ve)),Ve.multiplyScalar(t),this._panOffset.add(Ve)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ve.copy(s).sub(this.target);let r=Ve.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function k_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function B_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function O_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(up),this.state=xe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function z_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case On.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xe.DOLLY;break;case On.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}break;case On.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Sh)}function H_(i){switch(this.state){case xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function G_(i){this.enabled===!1||this.enableZoom===!1||this.state!==xe.NONE||(i.preventDefault(),this.dispatchEvent(Sh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(up))}function V_(i){this.enabled!==!1&&this._handleKeyDown(i)}function W_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Qn.ROTATE:if(this.enableRotate===!1){this.state=xe.NONE;break}this._handleTouchStartRotate(i),this.state=xe.TOUCH_ROTATE;break;case Qn.PAN:if(this.enablePan===!1){this.state=xe.NONE;break}this._handleTouchStartPan(i),this.state=xe.TOUCH_PAN;break;default:this.state=xe.NONE}break;case 2:switch(this.touches.TWO){case Qn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xe.TOUCH_DOLLY_PAN;break;case Qn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xe.TOUCH_DOLLY_ROTATE;break;default:this.state=xe.NONE}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Sh)}function q_(i){switch(this._trackPointer(i),this.state){case xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xe.NONE}}function X_(i){this.enabled!==!1&&i.preventDefault()}function j_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Y_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var wh=new tn,xc=new bs,yr=new Pt,Th=new W,_c=class extends bc{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:On.PAN,MIDDLE:On.DOLLY,RIGHT:On.ROTATE},this.touches={ONE:Qn.PAN,TWO:Qn.DOLLY_ROTATE},this._panWorldStart=new W}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;wh.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();yr.x=(t.clientX-n.left)/n.width*2-1,yr.y=-((t.clientY-n.top)/n.height)*2+1,xc.setFromCamera(yr,this.object),xc.ray.intersectPlane(wh,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();yr.x=(t.clientX-n.left)/n.width*2-1,yr.y=-((t.clientY-n.top)/n.height)*2+1,xc.setFromCamera(yr,this.object),xc.ray.intersectPlane(wh,Th)&&(Th.sub(this._panWorldStart),this._panOffset.copy(Th).negate(),this.update())}};var Mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var In=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},K_=new Ai(-1,1,1,-1,0,1),Eh=class extends ie{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}},J_=new Eh,Qi=class{constructor(t){this._mesh=new Ce(J_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,K_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Sr=class extends In{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Pi.clone(t.uniforms),this.material=new Be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Qi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ka=class extends In{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},vc=class extends In{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var yc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Pt);this._width=n.width,this._height=n.height,e=new Oe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sr(Mr),this.copyPass.material.blending=Ri,this.timer=new va}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ka!==void 0&&(a instanceof Ka?n=!0:a instanceof vc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Mc=class extends In{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Wt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var fp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Wt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var wr=class i extends In{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Pt(t.x,t.y):new Pt(256,256),this.clearColor=new Wt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Oe(r,a,{type:nn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Oe(r,a,{type:nn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Oe(r,a,{type:nn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=fp;this.highPassUniforms=Pi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Be({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Pt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Pi.clone(Mr.uniforms),this.blendMaterial=new Be({uniforms:this.copyUniforms,vertexShader:Mr.vertexShader,fragmentShader:Mr.fragmentShader,premultipliedAlpha:!0,blending:Ji,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Wt,this._oldClearAlpha=1,this._basic=new oi,this._fsQuad=new Qi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Pt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],c=a+1<t?e[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new Be({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Pt(.5,.5)},direction:{value:new Pt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};wr.BlurDirectionX=new Pt(1,0);wr.BlurDirectionY=new Pt(0,1);var Ja={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Sc=class extends In{constructor(){super(),this.isOutputPass=!0,this.uniforms=Pi.clone(Ja.uniforms),this.material=new lr({name:Ja.name,uniforms:this.uniforms,vertexShader:Ja.vertexShader,fragmentShader:Ja.fragmentShader}),this._fsQuad=new Qi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===pe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ma?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Sa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ta?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vs?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Aa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ea&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var vp=106.83514670871315,yp=-6.181184035345233,Mp=110672.82753326274,Sp=110540,wp=(i,t)=>[(i-vp)*Mp,(t-yp)*Sp],Ah=260,me=i=>document.getElementById(i);function fi(i,t){me("loading").classList.contains("failed")||(me("loadtxt").textContent=i,me("percent").textContent=t+"%",me("loadbar").setAttribute("aria-valuenow",t),me("loadbar").style.setProperty("--progress",t/100))}var di=()=>new Promise(i=>requestAnimationFrame(i)),dp=7,Pe=()=>(dp=dp*1664525+1013904223>>>0)/4294967296,ni=i=>{let t=Math.imul(i^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),t^=t>>>16,(t>>>0)/4294967296},We=(i,t,e)=>i<t?t:i>e?e:i,pp=i=>new Wt(i);async function Z_(i){let t=await fetch(i);if(!t.ok)throw new Error("Gagal memuat "+i);let e=new Uint8Array(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),n=0,s=0,r=0,a=()=>{let u=0,f=1,d;do d=e[n++],u+=(d&127)*f,f*=128;while(d&128);return u%2?-(u+1)/2:u/2},o=()=>{let u=a(),f=new Float32Array(u*2);for(let d=0;d<u;d++)s+=a(),r+=a(),f[d*2]=s/2,f[d*2+1]=r/2;return f},c={};c.boundary=o();let l=a();c.buildings=new Array(l);for(let u=0;u<l;u++){let f=a(),d=a()/10,g=a(),m=[o()];for(let h=0;h<g;h++)m.push(o());c.buildings[u]={id:u,kind:f,h:d,rings:m}}for(let u of["roads","rails"]){l=a(),c[u]=[];for(let f=0;f<l;f++)c[u].push({cls:a(),pts:o()})}l=a(),c.waterPolys=[];for(let u=0;u<l;u++){let f=a(),d=[o()];for(let g=0;g<f;g++)d.push(o());c.waterPolys.push(d)}l=a(),c.waterLines=[];for(let u=0;u<l;u++)c.waterLines.push({cls:a(),pts:o()});l=a(),c.greens=[];for(let u=0;u<l;u++){let f=a(),d=a(),g=[o()];for(let m=0;m<d;m++)g.push(o());c.greens.push({cls:f,rings:g})}return c.trees=o(),c}var Ph=(i,t)=>new Pt(i[t*2],i[t*2+1]);function Tp(i){let t=i[0],e=t.length/2;if(i.length===1&&e===3)return{flat:t,idx:[0,1,2]};if(i.length===1&&e===4)return{flat:t,idx:[0,1,2,0,2,3]};let n=[],s=[];for(let c=0;c<e;c++)n.push(Ph(t,c));for(let c=1;c<i.length;c++){let l=[];for(let u=0;u<i[c].length/2;u++)l.push(Ph(i[c],u));s.push(l)}let r=yi.triangulateShape(n,s),a=[...n,...s.flat()],o=new Float32Array(a.length*2);return a.forEach((c,l)=>{o[l*2]=c.x,o[l*2+1]=c.y}),{flat:o,idx:r.flat()}}function $_(i,t){let e=[],n=[];for(let r of i){let{flat:a,idx:o}=Tp(r),c=e.length/3;for(let l=0;l<a.length/2;l++)e.push(a[l*2],t,-a[l*2+1]);for(let l=0;l<o.length;l+=3){let u=o[l],f=o[l+1],d=o[l+2];(a[f*2]-a[u*2])*(a[d*2+1]-a[u*2+1])-(a[f*2+1]-a[u*2+1])*(a[d*2]-a[u*2])>=0?n.push(c+u,c+f,c+d):n.push(c+u,c+d,c+f)}}let s=new ie;return s.setAttribute("position",new Vt(e,3)),s.setAttribute("normal",new Vt(new Float32Array(e.length).map((r,a)=>a%3===1?1:0),3)),s.setIndex(n),s}function Rc(i,t){let e=Math.min(Se.smoothstep(t,280,480),1-Se.smoothstep(t,1840,2120));return 1.3+(i>-790&&i<-410?10*e:0)}function Q_(i){let t=i.length/2,e=null;for(let d=0;d<t;d++){let g=(d+1)%t,m=i[g*2]-i[d*2],h=i[g*2+1]-i[d*2+1],b=Math.hypot(m,h);if(b<.5)continue;m/=b,h/=b;let p=1e9,_=-1e9,v=1e9,x=-1e9;for(let R=0;R<t;R++){let y=i[R*2],M=i[R*2+1],D=y*m+M*h,C=-y*h+M*m;D<p&&(p=D),D>_&&(_=D),C<v&&(v=C),C>x&&(x=C)}let S=(_-p)*(x-v);(!e||S<e.ar)&&(e={ar:S,dx:m,dy:h,a0:p,a1:_,b0:v,b1:x})}if(!e)return null;let{dx:n,dy:s,a0:r,a1:a,b0:o,b1:c}=e,l=(r+a)/2,u=(o+c)/2,f={cx:l*n-u*s,cy:l*s+u*n,ux:n,uy:s,a:(a-r)/2,b:(c-o)/2,ar:e.ar};return f.b>f.a&&(f={...f,ux:-s,uy:n,a:f.b,b:f.a}),f}function mp(i){let t=0,e=i.length/2;for(let n=0;n<e;n++){let s=(n+1)%e;t+=i[n*2]*i[s*2+1]-i[s*2]*i[n*2+1]}return t/2}function Cc(i,t,e){let n=!1,s=i.length/2;for(let r=0,a=s-1;r<s;a=r++){let o=i[r*2],c=i[r*2+1],l=i[a*2],u=i[a*2+1];c>e!=u>e&&t<(l-o)*(e-c)/(u-c)+o&&(n=!n)}return n}function tv(i,t,e){let n=i===0&&t<90;return i===3||e<(n?.38:.08)?7:e<(n?.72:.2)?8:e<.72?5:e<.92?6:7}function ev(i,t){let e=Math.max(128,i.length*(t?18:60)),n=new Float32Array(e*3),s=new Int8Array(e*3),r=new Int16Array(e*2),a=new Uint8Array(e*4),o=new Float32Array(e),c=new Uint32Array(e*2),l=()=>{e*=2;let T=(P,F)=>{let I=new P.constructor(e*F);return I.set(P),I};n=T(n,3),s=T(s,3),r=T(r,2),a=T(a,4),o=T(o,1)},u=0,f=0,d=(...T)=>{if(f+T.length>c.length){let P=new Uint32Array(c.length*2);P.set(c),c=P}for(let P of T)c[f++]=P},g={style:0,H:0,sd:0},m=0,h=(T,P,F,I,B,G)=>(u>=e&&l(),n[u*3]=T,n[u*3+1]=P,n[u*3+2]=-F,s[u*3]=I*127,s[u*3+1]=B*127,s[u*3+2]=-G*127,r[u*2]=g.x,r[u*2+1]=g.z,a[u*4+1]=g.style,a[u*4+2]=Math.min(255,Math.round(g.H/1.5)),a[u*4+3]=g.sd,o[u]=m,u++),b=(T,P,F,I)=>d(T,P,F,T,F,I),p=(T,P,F,I=1)=>{let B=T.length/2;for(let G=0;G<B;G++){let U=(G+1)%B,z=T[G*2],V=T[G*2+1],X=T[U*2],H=T[U*2+1],Q=Math.hypot(X-z,H-V)||1,it=(H-V)/Q*I,K=-(X-z)/Q*I,ht=h(z,P,V,it,0,K);m+=Q;let Ct=h(X,P,H,it,0,K),ct=h(X,F,H,it,0,K);m-=Q;let xt=h(z,F,V,it,0,K);m+=Q,I>0?b(ht,Ct,ct,xt):b(ht,xt,ct,Ct)}},_=(T,P)=>{let{flat:F,idx:I}=Tp(T),B=u;for(let G=0;G<F.length/2;G++)h(F[G*2],P,F[G*2+1],0,1,0);for(let G=0;G<I.length;G+=3){let U=I[G],z=I[G+1],V=I[G+2];(F[z*2]-F[U*2])*(F[V*2+1]-F[U*2+1])-(F[z*2+1]-F[U*2+1])*(F[V*2]-F[U*2])>=0?d(B+U,B+z,B+V):d(B+U,B+V,B+z)}},v=(T,P)=>{let F=T.length/2,I=new Array(F*2);for(let B=0;B<F;B++){let G=(B+F-1)%F,U=(B+1)%F,z=T[B*2]-T[G*2],V=T[B*2+1]-T[G*2+1],X=Math.hypot(z,V)||1,H=T[U*2]-T[B*2],Q=T[U*2+1]-T[B*2+1],it=Math.hypot(H,Q)||1,K=V/X,ht=-z/X,Ct=Q/it,ct=-H/it,xt=K+Ct,w=ht+ct,j=1+K*Ct+ht*ct;j<.3?(xt=Ct,w=ct):(xt/=j,w/=j),I[B*2]=T[B*2]-xt*P,I[B*2+1]=T[B*2+1]-w*P}return I},x=(T,P,F)=>{if(F>0){let I=P+F;for(let B of T){let G=v(B,.35);p(G,P,I,-1);let U=B.length/2,z=u;for(let V=0;V<U;V++)h(B[V*2],I,B[V*2+1],0,1,0),h(G[V*2],I,G[V*2+1],0,1,0);for(let V=0;V<U;V++){let X=(V+1)%U;b(z+V*2,z+V*2+1,z+X*2+1,z+X*2)}}}_(T,P)},S=(T,P,F,I,B,G,U,z,V)=>{let X=I-T,H=B-P,Q=G-F,it=U-T,K=z-P,ht=V-F,Ct=H*ht-Q*K,ct=Q*it-X*ht,xt=X*K-H*it,w=Math.hypot(Ct,ct,xt)||1;return ct<0&&(Ct=-Ct,ct=-ct,xt=-xt),[Ct/w,ct/w,xt/w]},R=T=>{let[P,F,I]=S(...T[0],...T[1],...T[2]),B=T[1][0]-T[0][0],G=T[1][2]-T[0][2],U=Math.hypot(B,G)||1;B/=U,G/=U;let z=u;for(let K of T)m=(K[0]-T[0][0])*B+(K[2]-T[0][2])*G,h(K[0],K[1],K[2],P,F,I);let V=T[1][0]-T[0][0],X=-(T[1][2]-T[0][2]),H=T[2][0]-T[0][0],Q=-(T[2][2]-T[0][2]),it=X*H-V*Q>0;for(let K=1;K+1<T.length;K++)it?d(z,z+K,z+K+1):d(z,z+K+1,z+K)},y=T=>{let[P,F,I]=T,B=F[2]-P[2],G=-(F[0]-P[0]),U=Math.hypot(B,G)||1;B/=U,G/=U;let z=u;h(P[0],P[1],P[2],B,0,G),h(F[0],F[1],F[2],B,0,G),h(I[0],I[1],I[2],B,0,G),d(z,z+1,z+2,z,z+2,z+1)},M=(T,P,F)=>{let B=T.a+.45,G=T.b+.45,U=We(T.b*.62,1.1,4.2),z=(H,Q,it)=>[T.cx+T.ux*H-T.uy*Q,it,T.cy+T.uy*H+T.ux*Q],V=P-.15,X=P+U;if(F){let H=T.a+.25;R([z(-H,-G,V),z(H,-G,V),z(H,0,X),z(-H,0,X)]),R([z(H,G,V),z(-H,G,V),z(-H,0,X),z(H,0,X)]),g.style=4,y([z(T.a,-T.b,P),z(T.a,T.b,P),z(T.a,0,P+U*T.b/G)]),y([z(-T.a,T.b,P),z(-T.a,-T.b,P),z(-T.a,0,P+U*T.b/G)])}else{let H=Math.max(0,B-G);R([z(-B,-G,V),z(B,-G,V),z(H,0,X),z(-H,0,X)]),R([z(B,G,V),z(-B,G,V),z(-H,0,X),z(H,0,X)]),R([z(B,-G,V),z(B,G,V),z(H,0,X)]),R([z(-B,G,V),z(-B,-G,V),z(-H,0,X)])}},D=(T,P,F,I,B,G,U,z,V)=>{let X=[];for(let[H,Q]of[[-1,-1],[1,-1],[1,1],[-1,1]])X.push(T+B*F*H-G*I*Q,P+G*F*H+B*I*Q);return p(X,U,z),V&&_([X],z),X};i.forEach(T=>{let P=T.id;if(t&&T.h<14&&P%4&&Math.abs(mp(T.rings[0]))<480)return;let F=ni(P),I=ni(P+7777),B=ni(P+31337),G=ni(P+4242),U=ni(P+999),z=T.h,V=T.rings[0],X=V.length/2,H=T.kind===0?0:T.kind===2?B<.6?2:B<.8?1:3:T.kind===1?z<12?B<.5?0:1:B<.55?1:B<.8?3:2:T.kind===4?3:0;g={style:H,H:z,sd:B*9973*255&255},m=0;let Q=Math.abs(mp(V)),it=X<=80?Q_(V):null,K=it?Q/(4*it.a*it.b):0;if(g.x=Math.round(it?.cx??V[0]),g.z=-Math.round(it?.cy??V[1]),t){p(V,0,z),_(T.rings,z);return}let ht=it&&T.rings.length===1&&K>.72,Ct=T.kind===0||T.kind===1&&z<10&&Q<900&&G<.55||T.kind===3&&Q<1500;if(ht&&Ct&&it.b>=1.6&&it.b<14&&U>(T.kind===0?.12:0)){p(V,0,z);let xt=tv(T.kind,Q,ni(P+555));g.style=xt,M(it,z,T.kind!==3&&G>.62);return}if(ht&&T.kind===2&&Q>900&&z>45&&it.b>14){let w=We(Math.round(z*.22/4)*4,12,24);g.style=1,g.H=w+1.1,p(V,0,w+1.1),x(T.rings,w,1.1);let j=.5+.3*U,et=.6+.3*F,mt=it.a*j,Tt=it.b*et,st=(it.a-mt)*(I*2-1)*.8;g.style=H,g.H=z+1.2;let wt=D(it.cx+it.ux*st,it.cy+it.uy*st,mt,Tt,it.ux,it.uy,w,z+1.2,null);x([wt],z,1.2),g.style=4,g.H=0,D(it.cx+it.ux*st,it.cy+it.uy*st,mt*.45,Tt*.5,it.ux,it.uy,z,z+3.5+2*B,!0);return}let ct=z>=6||T.kind!==0?z>40?1.3:1:.6;g.H=z+ct;for(let xt of T.rings)p(xt,0,z+ct);if(T.kind===4){_(T.rings,z+ct);return}if(x(T.rings,z,ct),it&&z>=9&&Q>220){g.style=4,g.H=0;let xt=Q>2500?3:Q>800?2:1;for(let w=0;w<xt;w++){let j=ni(P*7+w*3+1)*2-1,et=ni(P*11+w*5+2)*2-1,mt=it.cx+it.ux*j*it.a*.55-it.uy*et*it.b*.55,Tt=it.cy+it.uy*j*it.a*.55+it.ux*et*it.b*.55,st=We(it.a*(.12+.12*ni(P+w*17)),1.5,9),wt=We(it.b*(.14+.14*ni(P+w*29)),1.5,7);!Cc(V,mt,Tt)||!Cc(V,mt+it.ux*st,Tt+it.uy*st)||!Cc(V,mt-it.ux*st,Tt-it.uy*st)||D(mt,Tt,st,wt,it.ux,it.uy,z,z+2.2+2*ni(P+w*13),!0)}}});let C=new ie;return C.setAttribute("position",new ne(n.slice(0,u*3),3)),C.setAttribute("normal",new ne(s.slice(0,u*3),3,!0)),C.setAttribute("aCenter",new ne(r.slice(0,u*2),2)),C.setAttribute("aInfo",new ne(a.slice(0,u*4),4)),C.setAttribute("aU",new ne(o.slice(0,u),1)),C.setIndex(new ne(u<65535?new Uint16Array(c.subarray(0,f)):c.slice(0,f),1)),C.computeBoundingSphere(),C}var $a=Je;function nv(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new fs(i)}var Oh=me("c"),an=new oc({canvas:Oh,antialias:!0,powerPreference:"high-performance"});an.toneMapping=vs;an.toneMappingExposure=1.26;var ns=!1,Ep=()=>an.setPixelRatio(ns?1:We(devicePixelRatio,1.25,1.75));Ep();an.setSize(innerWidth,innerHeight,!1);an.shadowMap.enabled=!0;an.shadowMap.type=xs;an.shadowMap.autoUpdate=!1;var ii=new Yr;ii.fog=new jr(12573166,8e3,3e4);var zh=9,Li=Math.tan(Se.degToRad(17.5))/Math.tan(Se.degToRad(zh/2)),ve=new mn(zh,innerWidth/innerHeight,5,16e4);function iv(){rn=null;let i=Li;Li=Math.tan(Se.degToRad(17.5))/Math.tan(Se.degToRad(ve.fov/2)),ve.position.sub(ye.target).multiplyScalar(Li/i).add(ye.target),ye.minDistance=170*Li,ye.maxDistance=235e3*Li}var Oc=()=>ve.position.distanceTo(ye.target)/Li,ye=new _c(ve,Oh);ye.enableDamping=!0;ye.dampingFactor=.08;ye.maxPolarAngle=1.38;ye.minDistance=170*Li;ye.maxDistance=235e3*Li;ye.zoomToCursor=!0;function Cr(i,t,e,n,s,r=0,a=!0){let o=new W(i,r,t),c=e/(2*Math.tan(Se.degToRad(ve.fov/2)))*(a?Math.max(1,1.35/ve.aspect):1);return{pos:new W().setFromSphericalCoords(c,Se.degToRad(90-s),Se.degToRad(n)).add(o),tgt:o}}var Ih=()=>Cr(-540,-940,840,48,35),gp=()=>Cr(-1370,1480,765,45,32,72),bp=()=>Cr(-630,4900,34800,0,64),sv={gbk:[106.8026,-6.2185,865],scbd:[106.8092,-6.22585,950],dukuh:[106.8228,-6.201,850],grogol:[106.79,-6.167,1120],banteng:[106.8352,-6.1701,600],senayan:[106.7991,-6.226,920],pusat:[106.83008,-6.17212,880],barat:[106.7902,-6.1772,2400],utara:[106.851,-6.127,2850],timur:[106.8992,-6.2238,2100],selatan:[106.8012,-6.2445,990],seribu:[106.614,-5.746,1350],tidung:[106.502,-5.799,2100],pari:[106.619,-5.858,1800],sebira:[106.46094,-5.20471,1250]},Ap=Ih();ve.position.copy(Ap.pos);ye.target.copy(Ap.tgt);var Dh=Od();ii.add(Dh);var Ps=new yc(an),Vn=new Ai,Rp=new Mc(ii,ve);Ps.addPass(Rp);var Lh=new wr(new Pt(innerWidth/2,innerHeight/2),.4,.35,.92);Ps.addPass(Lh);var Hh=new Sr(Gd);Ps.addPass(Hh);Ps.addPass(new Sc);var As=!0,Gh=()=>{an.setSize(innerWidth,innerHeight,!1),Ps.setPixelRatio(an.getPixelRatio()),Ps.setSize(innerWidth,innerHeight),Hh.uniforms.uRes.value.set(innerWidth*an.getPixelRatio(),innerHeight*an.getPixelRatio())};Gh();addEventListener("resize",()=>{Gh(),ve.aspect=innerWidth/innerHeight,ve.updateProjectionMatrix()});var Er=new ba(13624053,7037004,1.3),$e=new _a(16777215,2.2);$e.castShadow=!0;$e.shadow.mapSize.set(2048,2048);$e.shadow.radius=1.1;$e.shadow.bias=-55e-6;$e.shadow.normalBias=.55;ii.add(Er,$e,$e.target);var Cs=new Un,Dn=new Un;ii.add(Cs);Cs.add(Dn);var _e={},Ln=new hc;function Lc(i,t,e=!1){let n=new Ce(i,t);return n.receiveShadow=!0,n.castShadow=e,n}var ts={flat(i,t,e){Ln.batch(Cs,i,n=>_r(n[0],t),n=>Lc($_(n,t),e),{},1100)},lines(i,t,e,n=!1){let s=e===_e.major?"major":e===_e.minor?"minor":e===_e.river?"river":"rail";i=pd(i),s==="major"&&md(i),Ln.batch(Cs,gd(i),r=>_r(r.pts,typeof t=="function"?12:t,r.w),r=>Lc(bd(r,t,s),e,n),{},1100)}},rv=(i,t=0,e={})=>new vn({color:i,polygonOffset:t>0,polygonOffsetFactor:-t,polygonOffsetUnits:-t*2,...e}),ge,Qa,Za,Cp,Pp,Fc,Fh=0,wc,to=[],Ar=[],Ip=[],Nc={},Rs,pi,Pc,Nh=new Set;async function av(){var g;let i="Memuat peta Jakarta\u2026",t=0;fi(i,5),Object.assign(Je,Id(an)),[ge,Qa,wc,Cp]=await Promise.all([Z_("data/jakpus.bin.gz"),ip(),cv(),np(Dn,Rr,()=>{no=null})].map(async m=>{let h=await m;return fi(i,5+8*++t),h})),await di(),fi("Membentuk daratan\u2026",40),_e.land=dc(wc,"#8f8a80","land"),_e.soil=new vn({vertexColors:!0}),Ln.batch(Cs,Qa.land,m=>{let h=_r(m,0);return h.min.y=-Ah,h},m=>{let h=m.map(S=>{let R=[];for(let y=0;y<S.length/2;y++)R.push(Ph(S,y));return new li(R)}),b=new Ei(h,{depth:Ah,bevelEnabled:!1,curveSegments:1});b.rotateX(-Math.PI/2),b.translate(0,-Ah,0),b.deleteAttribute("uv");let p=b.attributes.position,_=new Uint8Array(p.count*3),v=pp("#7a5a3c"),x=pp("#3b2a1d");for(let S=0;S<p.count;S++){let R=p.getY(S)<0?x:v;_[S*3]=R.r*255,_[S*3+1]=R.g*255,_[S*3+2]=R.b*255}return b.setAttribute("color",new ne(_,3,!0)),Lc(b,[_e.land,_e.soil])},{},4e3);let e=new Ce(new $n(6e5,6e5),Ga(0,"#0e2830",.45));e.rotation.x=-Math.PI/2,e.position.y=-5,e.receiveShadow=!0,Cs.add(e),await di(),fi("Menggambar jalan dan sungai\u2026",48);let n=["#c4d0a8","#d2dcb4","#c8d8a8","#b8bca4","#9aa888","#d8d2c2"];_e.park=dc(wc,n[0],"green",1);let s={};for(let m of ge.greens)(s[g=m.cls]||(s[g]=[])).push(m.rings);for(let m in s){let h=m==5?Bd("#a5a7a4",{amt:.24,scale:.24,layer:1,plaza:!0}):dc(wc,n[m],"green",1);ts.flat(s[m],.3+m*.05,h)}_e.water=Ga(2,"#123444",.4,1),_e.river=Ga(2,"#284239",.35,0),_e.pond=Ga(2,"#183828",.32,2),ts.flat(ge.waterPolys,.6,_e.pond);let r=[16,10,3.5],a=ge.waterLines.map(m=>({pts:m.pts,w:r[m.cls]})),o=[22,20,16,12,9,6,4.5],c=ge.roads.filter(m=>m.cls>=5).map(m=>({pts:m.pts,w:o[m.cls]})),l=ge.roads.filter(m=>m.cls<5).map(m=>({pts:m.pts,w:o[m.cls]}));_e.minor=Va("#66686a","minor",3),_e.major=Va("#45484c","major",4);let u=ge.rails.map(m=>({pts:m.pts,w:4.2})),f=u.filter(m=>m.pts.some((h,b,p)=>!(b%2)&&Rc(h,p[b+1])>1.3));ts.lines(f.map(m=>({pts:m.pts,w:6.2})),(m,h)=>Rc(m,h)-.18,rv("#b2b5b6",2),!0),ts.lines(u,Rc,Va("#645a51","rail",5)),await di(),fi("Menyusun bangunan\u2026",56),Fh=ge.buildings.length;let d=Ya(Nd());Ln.batch(Dn,ge.buildings,m=>_r(m.rings[0],m.h+7,2),(m,h)=>{let b=Lc(ev(m,h===2),d,!0);return b.customDepthMaterial=mc,b},{scaled:!0,level:m=>m.height>6500?2:1},420),await di(),fi("Menanam pepohonan\u2026",65),await di(),ov(),ge.trees=null,fi("Menyatukan kawasan Jakarta\u2026",72),await di(),Za=sp(Qa,Ln,Cs,Dn,_e,ts,()=>Va("#8a7c6d","rail",5),Cc,{minor:c,major:l,rivers:a}),ts.lines(a,.65,_e.river),ts.lines(l,1.1,_e.major),ts.lines(c,.9,_e.minor),Fh+=Za.buildings,ge.roads.push(...Za.roads),ge.rails.push(...Za.rails),hv(),uv(),await di(),fi("Menyiapkan lalu lintas\u2026",84),Pp=xp(ge.roads,m=>m.cls<=6),Fc=xp(ge.rails.filter(m=>m.cls===0),()=>!0),dv(),mv(),xv()}function ov(){let i=1e9,t=1e9,e=-1e9,n=-1e9,s=ge.boundary;for(let P=0;P<s.length;P+=2)i=Math.min(i,s[P]),e=Math.max(e,s[P]),t=Math.min(t,s[P+1]),n=Math.max(n,s[P+1]);let r=(P,F,I)=>{let B=!1;for(let G=0,U=P.length/2-1;G<P.length/2;U=G++){let z=P[G*2],V=P[G*2+1],X=P[U*2],H=P[U*2+1];V>I!=H>I&&F<(X-z)*(I-V)/(H-V)+z&&(B=!B)}return B},a=4,o=Math.ceil((e-i)/a)+1,c=Math.ceil((n-t)/a)+1,l=new Uint8Array(o*c),u=(P,F)=>((F-t)/a|0)*o+((P-i)/a|0),f=(P,F,I,B)=>{let G=We((P-i)/a|0,0,o-1),U=We((I-i)/a|0,0,o-1),z=We((F-t)/a|0,0,c-1),V=We((B-t)/a|0,0,c-1);for(let X=z;X<=V;X++)l.fill(1,X*o+G,X*o+U+1)};for(let P of ge.buildings){let F=P.rings[0],I=1e9,B=1e9,G=-1e9,U=-1e9;for(let z=0;z<F.length;z+=2)I=Math.min(I,F[z]),G=Math.max(G,F[z]),B=Math.min(B,F[z+1]),U=Math.max(U,F[z+1]);f(I,B,G,U)}let d=[22,20,16,12,9,6,4.5],g=(P,F)=>{for(let I=0;I<P.length/2-1;I++){let B=P[I*2],G=P[I*2+1],U=P[I*2+2],z=P[I*2+3],V=Math.hypot(U-B,z-G),X=Math.ceil(V/3);for(let H=0;H<=X;H++){let Q=B+(U-B)*H/X,it=G+(z-G)*H/X;f(Q-F,it-F,Q+F,it+F)}}};for(let P of ge.roads)g(P.pts,d[P.cls]/2);for(let P of ge.rails)g(P.pts,4);for(let P of ge.waterLines)g(P.pts,8);let m=P=>{let F=P[0],I=1e9,B=1e9,G=-1e9,U=-1e9;for(let z=0;z<F.length;z+=2)I=Math.min(I,F[z]),G=Math.max(G,F[z]),B=Math.min(B,F[z+1]),U=Math.max(U,F[z+1]);for(let z=B;z<U;z+=a)for(let V=I;V<G;V+=a)r(F,V,z)&&f(V,z,V,z)};for(let P of ge.greens)(P.cls===5||P.cls===1)&&m(P.rings);for(let P of ge.waterPolys)m(P);{let[P,F]=wp(106.82715,-6.17539);f(P-75,F-75,P+75,F+75)}let h=(P,F)=>P>i&&P<e&&F>t&&F<n&&!l[u(P,F)],b=(P,F)=>{l[u(P,F)]=1},p=[],_=(P,F,I)=>{h(P,F)&&r(s,P,F)&&Math.hypot(P+1341,F+1522)>44&&!(Math.max(Math.abs(P+885),Math.abs(F-640))<215&&(Math.min(Math.abs(P+885),Math.abs(F-640))<29||Math.hypot(P+885,F-640)<155))&&(b(P,F),p.push([P,F,I]))};for(let P=0;P<ge.trees.length/2;P++)_(ge.trees[P*2],ge.trees[P*2+1],1.1);for(let P of ge.greens){if(![0,2,3,4].includes(P.cls))continue;let F=P.rings[0],I=1e9,B=1e9,G=-1e9,U=-1e9;for(let V=0;V<F.length;V+=2)I=Math.min(I,F[V]),G=Math.max(G,F[V]),B=Math.min(B,F[V+1]),U=Math.max(U,F[V+1]);let z=Math.min(3e3,(G-I)*(U-B)/(P.cls===4?75:150));for(let V=0;V<z;V++){let X=I+Pe()*(G-I),H=B+Pe()*(U-B);r(F,X,H)&&_(X,H,1.15)}}for(let P of ge.roads){if(P.cls>5)continue;let F=P.pts,I=d[P.cls]/2+2.2,B=P.cls<=2?10:13,G=Pe()*B;for(let U=0;U<F.length/2-1;U++){let z=F[U*2],V=F[U*2+1],X=F[U*2+2],H=F[U*2+3],Q=Math.hypot(X-z,H-V);if(!Q)continue;let it=(X-z)/Q,K=(H-V)/Q;for(let ht=G;ht<Q;ht+=B){let Ct=z+it*ht,ct=V+K*ht;Pe()<.8&&_(Ct-K*I,ct+it*I,.95),Pe()<.8&&_(Ct+K*I,ct-it*I,.95)}G=((G-Q)%B+B)%B}}for(let P=0;P<9e4;P++)_(i+Pe()*(e-i),t+Pe()*(n-t),.8);lv(i,t,e,n,p,d,r);for(let P=p.length-1;P>0;P--){let F=Pe()*(P+1)|0;[p[P],p[F]]=[p[F],p[P]]}let v=lp(an),x=zd(v.leafAtlas),S=[0,1,7,6,4,5,11,2,8,9,10,12,13,14,15,3].map(P=>{let{wood:F,leaf:I}=v.tree(P,2);for(let B=0;B<F.attributes.uv.count;B++)F.attributes.uv.setXY(B,-1,0);return I?$t([F,I]):F}),R=new Map,y=new W(0,1,0),M=new Ke,D=new W,C=new W,T=new ae;p.forEach(([P,F,I])=>{let B=Math.floor(P/1100)*1e4+Math.floor(F/1100),G=Pe(),U=G<.5?0:G<.86?1:G<.97?2+Math.abs(B)%2:4+Math.abs(B)%12,z=B*S.length+U;R.has(z)||R.set(z,[]),R.get(z).push([P,F,I])});for(let[P,F]of R){let I=S[(P%S.length+S.length)%S.length];I.computeBoundingSphere();let B=I.boundingSphere,G=new Float32Array(F.length*5),U=new Le;F.forEach(([z,V,X],H)=>{let Q=X*(.65+Pe()*.65),it=Pe()*6.28,K=Q*(.85+Pe()*.32);G.set([z,-V,Q,it,K],H*5);let ht=(B.radius+B.center.length())*Math.max(Q,K)+3;U.expandByPoint(C.set(z-ht,-2,-V-ht)),U.expandByPoint(C.set(z+ht,ht,-V+ht))}),Ln.add(Dn,U,()=>{let z=new _n(I,x,G.length/5);return z.castShadow=z.receiveShadow=!0,z},{scaled:!0,level:z=>z.height<6200?1:0,update(z,V){z.count=0;let X=V.eco?Math.ceil(G.length/5*.28)*5:G.length;for(let H=0;H<X;H+=5){let Q=G[H],it=G[H+1],K=G[H+2],ht=G[H+4],Ct=(B.radius+Math.hypot(B.center.x,B.center.z))*Math.max(K,ht)+3;V.visible(Q,B.center.y*ht,it,Ct)&&(M.setFromAxisAngle(y,G[H+3]),T.compose(C.set(Q,0,it),M,D.set(K,ht,K)),z.setMatrixAt(z.count++,T))}Ii(z)}})}_e.tree=x,_e.variants=S}function lv(i,t,e,n,s,r,a){let c=Math.ceil((e-i)/6)+2,l=Math.ceil((n-t)/6)+2,u=c*l,f=[0,1,2,3].map(()=>new Float32Array(u)),d=(p,_,v,x)=>{let S=Math.max(0,Math.floor((_-x-i)/6)),R=Math.min(c-1,Math.floor((_+x-i)/6)),y=Math.max(0,Math.floor((v-x-t)/6)),M=Math.min(l-1,Math.floor((v+x-t)/6));for(let D=y;D<=M;D++)for(let C=S;C<=R;C++){let T=i+(C+.5)*6,P=t+(D+.5)*6,F=Math.hypot(T-_,P-v),I=We((x+6*.5-F)/6,0,1);I>p[D*c+C]&&(p[D*c+C]=I)}},g=(p,_,v)=>{for(let x=0;x<_.length/2-1;x++){let S=_[x*2],R=_[x*2+1],y=_[x*2+2],M=_[x*2+3],D=Math.hypot(y-S,M-R),C=Math.ceil(D/3);for(let T=0;T<=C;T++)d(p,S+(y-S)*T/C,R+(M-R)*T/C,v)}};for(let p of ge.roads)g(f[0],p.pts,r[p.cls]/2+2.4);for(let p of ge.rails)g(f[3],p.pts,5);for(let p of s)d(f[2],p[0],p[1],3.2*p[2]);for(let p of ge.buildings){let _=p.rings[0],v=1e9,x=1e9,S=-1e9,R=-1e9;for(let M=0;M<_.length;M+=2)v=Math.min(v,_[M]),S=Math.max(S,_[M]),x=Math.min(x,_[M+1]),R=Math.max(R,_[M+1]);let y=!1;for(let M=Math.floor((x-t)/6);M<=Math.floor((R-t)/6);M++)for(let D=Math.floor((v-i)/6);D<=Math.floor((S-i)/6);D++)D<0||M<0||D>=c||M>=l||a(_,i+(D+.5)*6,t+(M+.5)*6)&&(f[1][M*c+D]=1,y=!0);if(!y){let M=Math.floor(((v+S)/2-i)/6),D=Math.floor(((x+R)/2-t)/6);M>=0&&D>=0&&M<c&&D<l&&(f[1][D*c+M]=Math.max(f[1][D*c+M],.6))}}let m=p=>{let _=new Float32Array(u);for(let v=0;v<l;v++)for(let x=0;x<c;x++){let S=0;for(let R=-1;R<=1;R++)S+=p[v*c+We(x+R,0,c-1)];_[v*c+x]=S/3}for(let v=0;v<l;v++)for(let x=0;x<c;x++){let S=0;for(let R=-1;R<=1;R++)S+=_[We(v+R,0,l-1)*c+x];p[v*c+x]=S/3}};m(f[0]),m(f[1]),m(f[1]),m(f[2]),m(f[3]);let h=new Uint8Array(u*4);for(let p=0;p<u;p++)for(let _=0;_<4;_++)h[p*4+_]=Math.min(255,f[_][p]*255);let b=new xn(h,c,l,sn);b.magFilter=b.minFilter=Fe,b.needsUpdate=!0,Wa.uSurf.value=b,Wa.uSurfXf.value.set(i,t,c*6,l*6),Wa.uSurfOn.value=1}async function cv(){let i=async(n,s)=>{let r=await new gs().loadAsync("assets/terrain/ground_"+n+".webp"),a=document.createElement("canvas");a.width=r.width,a.height=r.height;let o=a.getContext("2d");o.drawImage(r,0,0);let c=new hs(new Uint8Array(o.getImageData(0,0,a.width,a.height).data.buffer),a.width,a.height/4,4);return s&&(c.colorSpace=Re),c.wrapS=c.wrapT=Wi,c.generateMipmaps=!0,c.minFilter=bn,c.magFilter=Fe,c.anisotropy=4,c.needsUpdate=!0,{value:c}},[t,e]=await Promise.all([i("albedo",!0),i("data",!1)]);return{uGndA:t,uGndD:e}}function Rr(i,t){let[e,n]=wp(i,t);return new W(e,0,-n)}function hv(){to.push(["PGN Pusat",new W(-2222.5,51,-2372),1e3],["Monas",Rr(106.82715,-6.17539).setY(140),1200],["Masjid Istiqlal",new W(-467,70,-1260),1250],["Bundaran HI",Rr(106.82303,-6.19495).setY(40),1150]),to.push(["Gelora Bung Karno",Rr(106.8026,-6.2185).setY(60),1600]);let i=[["SCBD",106.8092,-6.22585,1300],["Dukuh Atas",106.8228,-6.201,950],["Grogol",106.79,-6.167,1180],["Senayan",106.7991,-6.226,1100],["Lapangan Banteng",106.8352,-6.1701,800],["Tanjung Duren",106.7902,-6.1772,2100],["Kota Tua",106.8133,-6.1352,1600],["Ancol",106.842,-6.124,2400],["Blok M",106.8034,-6.2446,1850],["Jatinegara",106.8992,-6.2238,2e3],["Taman Mini",106.894,-6.302,2700],["Ragunan",106.82,-6.311,2900],["Pulau Pramuka",106.614,-5.746,1800],["Pulau Tidung",106.502,-5.799,2300],["Pulau Pari",106.619,-5.858,2100],["Pulau Sebira",106.46094,-5.20471,1600],["Stasiun Gambir",106.83066,-6.17656,1200],["Katedral Jakarta",106.83326,-6.16926,900],["Pasar Tanah Abang",106.81343,-6.18596,1500],["Jl. M.H. Thamrin",106.8229,-6.1866,1700],["Pasar Senen",106.84183,-6.17432,1500],["Taman Suropati \xB7 Menteng",106.83248,-6.19953,1500],["Kemayoran",106.846,-6.153,2500],["Gedung DPR/MPR",106.8,-6.21,1500],["Dukuh Atas",106.8227,-6.2005,1200],["Lapangan Banteng",106.835,-6.1709,1e3]];for(let[t,e,n,s]of i)to.push([t,Rr(e,n).setY(60),s])}var Dp=nv();function uv(){_e.street=new us({size:26,map:Dp,color:"#ffc679",transparent:!0,opacity:0,depthWrite:!1,blending:Ji}),Ln.batch(Dn,ge.roads.filter(i=>i.cls<=4),i=>_r(i.pts,7,20),i=>{let t=[];for(let n of i){let s=n.pts,r=[9,9,8,6,5][n.cls],a=0;for(let o=0;o<s.length/2-1;o++){let c=s[o*2],l=s[o*2+1],u=s[o*2+2],f=s[o*2+3],d=Math.hypot(u-c,f-l);if(!d)continue;let g=(u-c)/d,m=(f-l)/d;for(let h=a;h<d;h+=34){let b=(h*7|0)%2?1:-1;t.push(c+g*h-m*r*b,7,-(l+m*h+g*r*b))}a=(a-d)%34,a<0&&(a+=34)}}let e=new ie;return e.setAttribute("position",new Vt(t,3)),new ir(e,_e.street)},{scaled:!0,level:i=>i.lights?1:0},1200)}function xp(i,t){let e=new Map,n=[],s=(a,o)=>Math.round(a)*1e5+Math.round(o),r=(a,o)=>{let c=s(a,o),l=e.get(c);return l||e.set(c,l=[]),l};for(let a of i){if(!t(a))continue;let o=a.pts,c=o.length/2,l=new Float32Array(c);for(let f=1;f<c;f++)l[f]=l[f-1]+Math.hypot(o[f*2]-o[f*2-2],o[f*2+1]-o[f*2-1]);if(l[c-1]<1)continue;let u={pts:o,cum:l,len:l[c-1],cls:a.cls,w:[22,20,16,12,9,6,4.5][a.cls]??7};u.n0=r(o[0],o[1]),u.n1=r(o[c*2-2],o[c*2-1]),u.n0.push(u),u.n1.push(u),n.push(u)}return{edges:n,nodes:e}}function fv(i,t,e){let n=i.cum,s=i.pts,r=0,a=n.length-1;for(;a-r>1;){let l=r+a>>1;n[l]<=t?r=l:a=l}let o=n[a]-n[r]||1,c=We((t-n[r])/o,0,1);return e[0]=s[r*2]+(s[a*2]-s[r*2])*c,e[1]=s[r*2+1]+(s[a*2+1]-s[r*2+1])*c,e[2]=(s[a*2]-s[r*2])/o,e[3]=(s[a*2+1]-s[r*2+1])/o,e}var Uh=[9,8,7,5,3,1,.4];function Lp(i,t,e){let n=t.filter(a=>a!==i);if(!n.length)return i;if(e){let a=n.filter(o=>o.cls<=4);a.length&&(n=a)}let s=0;for(let a of n)s+=Uh[a.cls];let r=Pe()*s;for(let a of n)if(r-=Uh[a.cls],r<=0)return a;return n[0]}function es(i,t,e,n=0,s=0){return new un(e,t,i).translate(s,n+t/2,0)}var Rh=1.5,Fp={car:{geo:()=>$t([es(1.8,1,4.4,.3),es(1.6,.7,2.3,1.3,-.2)]),n:1400,speed:[11,16],colors:["#e9ecef","#22262b","#9aa3ab","#c0392b","#2e86de","#f1f2f6","#7f8c8d","#1f3a5f","#3a9ad9","#111"]},moto:{geo:()=>$t([es(.5,.7,1.9,.3),es(.5,.9,.5,1,-.1)]),n:2200,speed:[12,18],colors:["#2fa84f","#2fa84f","#1d1d1d","#c0392b","#e9c46a","#3a6ea5","#00aa13"]},bajaj:{geo:()=>es(1.4,1.7,2.6,.3),n:120,speed:[8,10],colors:["#e67e22","#2e86de"]},angkot:{geo:()=>es(1.7,1.8,4.2,.3),n:160,speed:[9,12],colors:["#2a9fd6","#e8c21c","#d8452f","#3aa55b"]},bus:{geo:()=>$t([es(2.6,2.7,12,.4),es(2.62,.9,11.6,1.9)]),n:90,speed:[9,12],colors:["#2d6cb5","#1f5aa6","#e9762b"],major:!0}},wn={day:"work",weather:"auto",clock:"paused",speed:4,wind:!0,sound:!0,ortho:!1,pointer:!1},Np=.6;function dv(){Pc=Cd(Dn);let i=Pp.edges,t=r=>{for(let a=0;a<50;a++){let o=i[Pe()*i.length|0];if((!r||o.cls<=4)&&Pe()<Uh[o.cls]/9)return o}return i[Pe()*i.length|0]};for(let[r,a]of Object.entries(Fp)){let o=a.geo();o.scale(Rh,Rh,Rh);let c=new _n(o,new vn,a.n);c.instanceMatrix.setUsage(Ua),c.frustumCulled=!1;for(let l=0;l<a.n;l++){let u=t(a.major);Ar.push({im:c,i:l,e:u,dir:Pe()<.5?1:-1,s:Pe()*u.len,v:a.speed[0]+Pe()*(a.speed[1]-a.speed[0]),major:a.major,type:r,color:new Wt(a.colors[Math.floor(Pe()*a.colors.length)])})}Nc[r]=c,Dn.add(c)}let e=new Float32Array(Ar.length*2*3),n=new Float32Array(Ar.length*2*3),s=new ie;s.setAttribute("position",new ne(e,3).setUsage(Ua)),s.setAttribute("color",new ne(n,3));for(let r=0;r<Ar.length;r++)n.set([1,.93,.75],r*6),n.set([1,.15,.1],r*6+3);_e.head=new us({size:9,map:Dp,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:Ji}),Rs=new ir(s,_e.head),Rs.frustumCulled=!1,Dn.add(Rs),kh()}function kh(){for(let[i,t]of Object.entries(Fp))Nc[i].userData.active=Math.round(t.n*Np*(wn.day==="cfd"?.55:wn.day==="friday"?.83:1))}var Tn=[0,0,0,0],eo=new ae,Uc=new Ke,Up=new W(1,1,1),kp=new W,Vh=new W(0,1,0),Bp=1;function pv(i){let t=!ns&&Oc()<1900;Pc.reset();for(let s of Object.values(Nc))s.count=0;let e=Rs.geometry.attributes.position.array,n=0;for(let s of Ar){if(s.i>=s.im.userData.active)continue;for(s.s+=s.v*Bp*i;s.s>s.e.len;){s.s-=s.e.len;let d=s.dir>0?s.e.n1:s.e.n0,g=Lp(s.e,d,s.major);g===s.e?s.dir=-s.dir:(s.dir=g.n0===d?1:-1,s.e=g)}let r=s.e,a=s.dir>0?s.s:r.len-s.s;fv(r,a,Tn);let o=Tn[2]*s.dir,c=Tn[3]*s.dir,l=r.w*(s.type==="moto"?.38:.25),u=Tn[0]-c*l,f=Tn[1]+o*l;Ln.visible(u,2,-f,12)&&(wn.day==="cfd"&&Math.abs(u+1340)<75&&f<250&&f>-3300||(Uc.setFromAxisAngle(Vh,Math.atan2(c,o)),eo.compose(kp.set(u,1.12,-f),Uc,Up),(!t||Math.hypot(u-ye.target.x,f+ye.target.z)>850||!Pc.draw(s,eo))&&(s.im.setColorAt(s.im.count,s.color),s.im.setMatrixAt(s.im.count++,eo)),_e.head.opacity>0&&(s.type!=="moto"||s.i&1)&&(e[n++]=u+o*4,e[n++]=1.6,e[n++]=-(f+c*4),e[n++]=u-o*4,e[n++]=1.6,e[n++]=-(f-c*4))))}if(Pc.commit(),Rs.geometry.setDrawRange(0,n/3),Rs.visible=n>0,n){let s=Rs.geometry.attributes.position;s.clearUpdateRanges(),s.addUpdateRange(0,n),s.needsUpdate=!0}for(let s of Object.values(Nc))Ii(s)}var Bh=20.25,kc=8;function mv(){if(!Fc.edges.length)return;let i=Pd(Dn);for(let t=0;t<10;t++){let e=Array.from({length:kc},(s,r)=>i(t,r,kc));for(let s of e)Nh.add(s);let n={cars:e,path:[],cum:[0],S:0,v:14+Pe()*6};Op(n),Ip.push(n)}}function Op(i){let t=Fc.edges[Pe()*Fc.edges.length|0];i.path=[],i.cum=[0],i.S=Bh*kc,i.last=t,i.end=Pe()<.5?1:0,zp(i,t,i.end===1)}function zp(i,t,e){let n=t.pts,s=n.length/2;for(let r=0;r<s;r++){let a=e?r:s-1-r,o=n[a*2],c=n[a*2+1];if(i.path.length){let[l,u]=i.path[i.path.length-1],f=Math.hypot(o-l,c-u);if(f<.01)continue;i.cum.push(i.cum[i.cum.length-1]+f)}i.path.push([o,c])}i.last=t,i.endNode=e?t.n1:t.n0}function gv(i,t,e){let n=i.cum;t=We(t,0,n[n.length-1]);let s=0,r=n.length-1;for(;r-s>1;){let d=s+r>>1;n[d]<=t?s=d:r=d}let[a,o]=i.path[s],[c,l]=i.path[r],u=n[r]-n[s]||1,f=(t-n[s])/u;e[0]=a+(c-a)*f,e[1]=o+(l-o)*f,e[2]=(c-a)/u,e[3]=(l-o)/u}function bv(i){for(let t of Nh)t.count=0;for(let t of Ip){t.S+=t.v*i;let e=0;for(;t.S+50>t.cum[t.cum.length-1]&&e++<20;){let n=Lp(t.last,t.endNode,!1);if(n===t.last){Op(t);break}zp(t,n,n.n0===t.endNode)}if(t.path.length>400){let s=t.cum[200];t.path=t.path.slice(200),t.cum=t.cum.slice(200).map(r=>r-s),t.S-=s}for(let n=0;n<kc;n++){gv(t,t.S-n*Bh-Bh/2,Tn);let s=Rc(Tn[0],Tn[1]);if(!Ln.visible(Tn[0],s+2,-Tn[1],14))continue;Uc.setFromAxisAngle(Vh,Math.atan2(Tn[3],Tn[2])),eo.compose(kp.set(Tn[0],s,-Tn[1]),Uc,Up);let r=t.cars[n];r.setMatrixAt(r.count++,eo)}}for(let t of Nh)Ii(t)}var Bc=5e3;function xv(){let i=new ie,t=new Float32Array(Bc*6);i.setAttribute("position",new ne(t,3).setUsage(Ua)),pi=new $r(i,new nr({color:13622506,transparent:!0,opacity:.45})),pi.frustumCulled=!1,pi.visible=!1,pi.userData.d=Float32Array.from({length:Bc*3},Pe),ii.add(pi)}function _v(i,t){let e=Oc(),n=We(e*.7,150,5e3),s=n*1.2,r=n*.035,a=pi.geometry.attributes.position.array,o=ye.target,c=pi.userData.d,l=t?Bc*3:Bc*1.5,u=0;for(let f=0;f<l;f+=3){let d=o.x+(c[f]-.5)*2*n,g=o.z+(c[f+1]-.5)*2*n,m=c[f+2],h=s-(i*s*.9*(.8+m*.4)+m*s)%s;Ln.visible(d,h-r*.5,g,r*.6,!1)&&(a[u++]=d,a[u++]=h,a[u++]=g,a[u++]=d-r*.15*Je.uWind.value,a[u++]=h-r,a[u++]=g)}pi.geometry.setDrawRange(0,u/3),pi.geometry.attributes.position.needsUpdate=!0}var Tc=[[0,"#060a1c","#141a3a"],[4.6,"#070b20","#1a2046"],[5.4,"#2a2f5e","#c9826a"],[6.2,"#6f9bd0","#f6c08a"],[7.5,"#6aaee6","#d4ecfa"],[15.5,"#5fa5e0","#d7edfa"],[17.3,"#5476b0","#f5b27a"],[18.1,"#3a3d73","#e0785a"],[18.9,"#141a3e","#3b3360"],[20,"#060a1c","#141a3a"],[24,"#060a1c","#141a3a"]],vv=new Wt,yv=new Wt;function Mv(i){let t=0;for(;t<Tc.length-2&&Tc[t+1][0]<=i;)t++;let[e,n,s]=Tc[t],[r,a,o]=Tc[t+1],c=(i-e)/(r-e);return[vv.set(n).lerp(yv.set(a),c).getHexString(),new Wt(s).lerp(new Wt(o),c)]}var Sv=i=>i<5?1:i<6.4?1-(i-5)/1.4:i<17.6?0:i<19?(i-17.6)/1.4:1,wv=[[4,"Dini hari"],[5.5,"Subuh"],[10,"Pagi"],[15,"Siang"],[18,"Sore"],[24,"Malam"]],Tv=i=>wv.find(([t])=>i<t)[1],Wn=461,Fi=!1,Ic=!0,Ec=!0,Dc=-99,no=null;function Ev(){let i=Wn/60,t=Sv(i),e=1-t;if($a.uNight.value=t,$a.uHour.value=i,$a.uWet.value=Fi?1:0,Math.abs(Wn-Dc)>.5){Dc=Wn;let[c,l]=Mv(i);Je.uZenith.value.set("#"+c),Je.uHorizon.value.copy(l),ii.fog.color.copy(l)}let n=(i-6)/12*Math.PI,s=Math.sin(n),r=s>-.05,a=r?new W(Math.cos(n),Math.max(.12,s*1.25),-.26):new W(-.4,.8,.5);$e.position.copy(ye.target).addScaledVector(a.normalize(),6e3),$e.target.position.copy(ye.target);let o=We(1-s*1.45,0,1);$e.color.setRGB(1,1-o*.25,1-o*.5),$e.intensity=r?.8+4.1*We(s*2.4,0,1):.22,r||$e.color.setRGB(.6,.7,1),Er.intensity=.12+.57*e,Er.color.setRGB(.46,.64,1),Er.groundColor.setRGB(.22,.29,.48),Je.uSunDir.value.copy(a),Je.uSunCol.value.copy($e.color),Je.uSunAmt.value=r?We(s*4,0,1)*(Fi?.1:1):0,Fi&&($e.intensity*=.35,Er.intensity*=.8,Je.uZenith.value.lerp(new Wt("#7d8b99"),.6),Je.uHorizon.value.lerp(new Wt("#a6b0ba"),.5),Dc=-99),_e.street.opacity=t*.9,_e.major.emissive.setRGB(.2*t,.12*t,.05*t),_e.minor.emissive.setRGB(.07*t,.05*t,.03*t),_e.head.opacity=Math.min(1,t*1.2+(Fi?.3:0))}var Hp=[];function Av(){let i=me("labels-layer");for(let[t,e,n]of to){let s=document.createElement("button");s.className="tag",s.textContent=t,s.onclick=()=>Gp(e.clone().setY(0),n),i.appendChild(s),Hp.push([s,e])}}var Tr=new W;function Rv(i){let t=$a.uHScale.value,e=[];for(let[n,s]of Hp){Tr.set(s.x,s.y*t,s.z).project(i);let r=Ic&&Tr.z<1&&Math.abs(Tr.x)<1.1&&Math.abs(Tr.y)<1.1,a=(Tr.x+1)/2*innerWidth,o=(1-Tr.y)/2*innerHeight,c=n.textContent.length*7+20;(a<c/2||a>innerWidth-c/2||o<36||o<80&&(a<330||a>innerWidth-225))&&(r=!1),r&&e.some(l=>Math.abs(l[0]-a)<(l[2]+c)/2&&Math.abs(l[1]-o)<24)&&(r=!1),r&&e.push([a,o,c]),n.style.display=r?"":"none",r&&(n.style.transform=`translate(-50%,-100%) translate(${a}px,${o}px)`)}}var rn=null;function Gp(i,t){let e=ve.position.clone().sub(ye.target).normalize();rn={t:0,p0:ve.position.clone(),t0:ye.target.clone(),t1:i,p1:i.clone().addScaledVector(e,t*Li)}}var Vp,Wp;function Cv(){me("time").addEventListener("input",t=>{Wn=+t.target.value}),Vp=rp(wn),me("days").addEventListener("click",kh),me("real").onclick=()=>{let t=me("real").classList.toggle("on");As=!t,me("tilt").classList.toggle("on",As),ve.fov=t?29:zh,iv()};for(let[t,e,n]of[["left",-.32,1],["right",.32,1],["plus",0,.72],["minus",0,1.39]])me(t).onclick=()=>{rn=null;let s=ve.position.clone().sub(ye.target);ve.position.copy(ye.target).add(s.applyAxisAngle(Vh,e).multiplyScalar(n))};me("density").addEventListener("input",t=>{Np=t.target.value/100,kh()}),me("hscale").addEventListener("input",t=>{$a.uHScale.value=+t.target.value,Dn.scale.y=+t.target.value,me("hval").textContent=(+t.target.value).toFixed(1)+"\xD7",no=null}),me("labels").onclick=t=>{Ic=!Ic,t.currentTarget.classList.toggle("on",Ic)},me("shadow").onclick=t=>{Ec=!Ec,$e.castShadow=Ec,an.shadowMap.needsUpdate=!0,ii.traverse(e=>{Array.isArray(e.material)?e.material.forEach(n=>n.needsUpdate=!0):e.material&&(e.material.needsUpdate=!0)}),t.currentTarget.classList.toggle("on",Ec)},me("eco").onclick=t=>{ns=!ns,Ep(),Gh(),t.currentTarget.classList.toggle("on",ns)},me("tilt").onclick=t=>{As=!As,t.currentTarget.classList.toggle("on",As)};function i({pos:t,tgt:e}){rn={t:0,p0:ve.position.clone(),t0:ye.target.clone(),t1:e,p1:t}}me("home").onclick=()=>i(Ih()),me("hi").onclick=()=>i(gp()),me("overview").onclick=()=>i(bp()),me("region").onchange=t=>{let e=t.target.value;if(e){if(e==="all")i(Cr(-18900,-43500,144e3,0,78,0,!1));else if(e==="main")i(bp());else if(e==="hi")i(gp());else if(e==="pgn")i(Cr(-2197,-2386,128,20,26,17));else if(e==="pusat")i(Ih());else{let[n,s,r]=sv[e],a=Rr(n,s);i(Cr(a.x,a.z,r,31,41))}t.target.value=""}},ye.addEventListener("start",()=>{rn=null}),Wp=ap({land:Qa.land,roads:ge.roads},to,ye,wn,t=>(yp-t.z/Sp).toFixed(5)+"\xB0  "+(vp+t.x/Mp).toFixed(5)+"\xB0",t=>Gp(t,Math.min(2400,Oc()))),Oh.addEventListener("dblclick",()=>me("home").onclick())}var Pv=me("fps"),_p=performance.now(),Ch=0,Ac=0;function Iv(){let i=Oc(),t=We(i*.56*Math.max(1,ve.aspect/1.55),260,7e3),e=[Math.round(ye.target.x/(t*.1)),Math.round(ye.target.z/(t*.1)),Math.round(Math.log(t)*8),Math.round(Wn/4),$e.castShadow,Dn.scale.y].join();if(e===no)return;no=e;let n=$e.shadow.camera;n.left=-t,n.right=t,n.top=t,n.bottom=-t,n.near=100,n.far=14e3,n.updateProjectionMatrix(),an.shadowMap.needsUpdate=!0}function qp(i){requestAnimationFrame(qp);let t=i-_p;if(ns&&t<31)return;_p=i;let e=Math.min(t/1e3,.1);wn.clock==="live"&&(Wn=(Date.now()/6e4+420)%1440),wn.clock==="play"&&(Wn=(Wn+wn.speed*e)%1440);let n=wn.weather==="auto"?Wn>=840&&Wn<970?"rain":"sun":wn.weather;Vp(n);let s=n==="storm";if(Fi!==(n!=="sun")&&(Dc=-99),Fi=pi.visible=n!=="sun",Bp=s?.32:Fi?.55:1,Je.uWind.value=wn.wind?s?3:1:0,rn){rn.t=Math.min(1,rn.t+e/1.6);let f=rn.t*rn.t*(3-2*rn.t);ye.target.lerpVectors(rn.t0,rn.t1,f),ve.position.lerpVectors(rn.p0,rn.p1,f),rn.t>=1&&(rn=null)}ye.update();let r=ve.position.distanceTo(ye.target);ve.near=Math.max(3,r*.19),ve.far=r*6+2e4,ve.updateProjectionMatrix(),ii.fog.near=r*1.4+2e3,ii.fog.far=r*4+16e3,Ev(),s&&($e.intensity*=.32,Er.intensity*=.56),Je.uTime.value=i/1e3,Dh.position.copy(ve.position),Dh.scale.setScalar(ve.far*.9);let a=r*2*Math.tan(Se.degToRad(ve.fov/2)),o=wn.ortho?Vn:ve;wn.ortho&&(Vn.position.copy(ve.position),Vn.quaternion.copy(ve.quaternion),Vn.top=a/2,Vn.bottom=-Vn.top,Vn.right=Vn.top*ve.aspect,Vn.left=-Vn.right,Vn.far=ve.far,Vn.updateProjectionMatrix());let c=Ln.sync(o,Dn.scale.y,a,ns,_e.street.opacity>0);c&&Ln.update()&&(no=null),Cp(ye.target,Ln,c),pv(e),bv(e),Fi&&_v(i/(s?580:1e3),s),Iv(),Rp.camera=o;let l=Je.uNight.value;!ns&&(As||l>.05)?(Lh.enabled=l>.05,Lh.strength=.5*l,Hh.uniforms.uAmt.value=As?1-Se.smoothstep(a,4e3,32e3):0,Ps.render()):an.render(ii,o),Wp(o,a),Rv(o);let u=Math.floor(Wn);me("clock").textContent=String(u/60|0).padStart(2,"0")+":"+String(u%60).padStart(2,"0"),me("phase").textContent=s?"Badai":Fi?"Hujan":Tv(Wn/60),(wn.clock!=="paused"||+me("time").value!==u)&&(me("time").value=u),Ch++,Ac+=t,Ac>500&&(Pv.textContent=Math.round(Ch*1e3/Ac)+" fps",Ch=0,Ac=0)}var ZS=av().then(async()=>{fi("Menyiapkan tampilan 3D\u2026",92),await di(),Av(),Cv();let i=ge.roads.length-Za.roads.length+Qa.tiles.reduce((e,n)=>e+n.roads.filter(([s])=>s<7).length,0);me("stats").textContent=`${Fh.toLocaleString("id-ID")} gedung \xB7 ${i.toLocaleString("id-ID")} ruas jalan \xB7 ${Ar.length.toLocaleString("id-ID")} kendaraan`,qp(await di()),fi("Jakarta siap dijelajahi",100),await di();let t=me("loading");t.classList.add("done"),await Promise.allSettled(t.getAnimations().map(e=>e.finished)),t.hidden=!0,t.querySelector(".city").remove()});export{ZS as ready};
/*! Model dan material © 2026 0xNihilist (MIT). Lihat THIRD_PARTY_NOTICES.txt. */
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
