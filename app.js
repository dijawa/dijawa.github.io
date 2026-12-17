var xp=Object.defineProperty;var _p=(i,e)=>{for(var t in e)xp(i,t,{get:e[t],enumerable:!0})};var Dn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Wn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Su=0,l0=1,wu=2;var ls=1,Tu=2,nr=3,Gi=0,$t=1,Tn=2,_i=0,ir=1,Vi=2,c0=3,h0=4,Eu=5;var cs=100,Au=101,Ru=102,Cu=103,Pu=104,Iu=200,Du=201,Lu=202,Fu=203,u0=204,f0=205,Nu=206,Uu=207,Ou=208,ku=209,Bu=210,zu=211,Hu=212,Gu=213,Vu=214,Mo=0,So=1,wo=2,Os=3,To=4,Eo=5,Ao=6,Ro=7,il=0,Wu=1,qu=2,ti=0,fa=1,da=2,pa=3,ma=4,ga=5,hs=6,ba=7;var d0=300,us=301,sr=302,sl=303,rl=304,Li=1e3,Zn=1001,Co=1002,qt=1003,Xu=1004;var xa=1005;var Lt=1006,al=1007;var dn=1008;var bn=1009,p0=1010,m0=1011,rr=1012,ol=1013,qn=1014,Ln=1015,Qt=1016,ll=1017,cl=1018,fs=1020,g0=35902,b0=35899,x0=1021,_0=1022,en=1023,pi=1026,vi=1027,ds=1028,hl=1029,Wi=1030,ul=1031;var fl=1033,_a=33776,va=33777,ya=33778,Ma=33779,dl=35840,pl=35841,ml=35842,gl=35843,bl=36196,xl=37492,_l=37496,vl=37488,yl=37489,Sa=37490,Ml=37491,Sl=37808,wl=37809,Tl=37810,El=37811,Al=37812,Rl=37813,Cl=37814,Pl=37815,Il=37816,Dl=37817,Ll=37818,Fl=37819,Nl=37820,Ul=37821,Ol=36492,kl=36494,Bl=36495,zl=36283,Hl=36284,wa=36285,Gl=36286;var Fr=2300,Po=2301,_o=2302,Jc=2303,Zc=2400,$c=2401,Qc=2402;var ju=3200,v0=3201;var Ta=0,Yu=1,Xn="",It="srgb",Nr="srgb-linear",Ur="linear",dt="srgb";var vo=7680;var Ku=519,Ju=512,Zu=513,$u=514,y0=515,Qu=516,ef=517,M0=518,S0=519,tf=35044,Ea=35048;var w0="300 es",Cn=2e3,ks=2001;function vp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nf(){let i=Bs("canvas");return i.style.display="block",i}var Uh={},zs=null;function T0(...i){let e="THREE."+i.shift();zs?zs("log",e,...i):console.log(e,...i)}function sf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=sf(i);let e="THREE."+i.shift();if(zs)zs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=sf(i);let e="THREE."+i.shift();if(zs)zs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Cr(...i){let e=i.join(" ");e in Uh||(Uh[e]=!0,Ze(...i))}function rf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var af={[Mo]:Mo,[wo]:Ao,[To]:To,[Os]:Eo,[So]:So,[Ao]:wo,[Ro]:Ro,[Eo]:Os},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oh=1234567,Pr=Math.PI/180,Hs=180/Math.PI;function ps(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function E0(i,e){return(i%e+e)%e}function Mp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Sp(i,e,t){return i!==e?(t-i)/(e-i):0}function Ir(i,e,t){return(1-t)*i+t*e}function wp(i,e,t,n){return Ir(i,e,1-Math.exp(-t*n))}function Tp(i,e=1){return e-Math.abs(E0(i,e*2)-e)}function Ep(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ap(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Rp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Cp(i,e){return i+Math.random()*(e-i)}function Pp(i){return i*(.5-Math.random())}function Ip(i){i!==void 0&&(Oh=i);let e=Oh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dp(i){return i*Pr}function Lp(i){return i*Hs}function Fp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Np(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function A0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Up(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),b=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*f,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*b,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*b,o*l);break;case"ZYZ":i.set(c*b,c*p,o*h,o*l);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function R0(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function of(i,e){if(e.constructor===Float32Array)return i;let t=R0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function lf(i,e){if(e.constructor===Float32Array)return i;let t=R0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Tt={DEG2RAD:Pr,RAD2DEG:Hs,generateUUID:ps,clamp:st,euclideanModulo:E0,mapLinear:Mp,inverseLerp:Sp,lerp:Ir,damp:wp,pingpong:Tp,smoothstep:Ep,smootherstep:Ap,randInt:Rp,randFloat:Cp,randFloatSpread:Pp,seededRandom:Ip,degToRad:Dp,radToDeg:Lp,isPowerOfTwo:Fp,ceilPowerOfTwo:Np,floorPowerOfTwo:A0,setQuaternionFromProperEuler:Up,normalize:lf,denormalize:of},F0=class F0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};F0.prototype.isVector2=!0;var Pe=F0,Xt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],b=r[a+2],u=r[a+3];if(f!==u||c!==d||l!==p||h!==b){let g=c*d+l*p+h*b+f*u;g<0&&(d=-d,p=-p,b=-b,u=-u,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),v=Math.sin(y);m=Math.sin(m*y)/v,o=Math.sin(o*y)/v,c=c*m+d*o,l=l*m+p*o,h=h*m+b*o,f=f*m+u*o}else{c=c*m+d*o,l=l*m+p*o,h=h*m+b*o,f=f*m+u*o;let y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],d=r[a+1],p=r[a+2],b=r[a+3];return e[t]=o*b+h*f+c*p-l*d,e[t+1]=c*b+h*d+l*f-o*p,e[t+2]=l*b+h*p+o*d-c*f,e[t+3]=h*b-o*f-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),d=c(n/2),p=c(s/2),b=c(r/2);switch(a){case"XYZ":this._x=d*h*f+l*p*b,this._y=l*p*f-d*h*b,this._z=l*h*b+d*p*f,this._w=l*h*f-d*p*b;break;case"YXZ":this._x=d*h*f+l*p*b,this._y=l*p*f-d*h*b,this._z=l*h*b-d*p*f,this._w=l*h*f+d*p*b;break;case"ZXY":this._x=d*h*f-l*p*b,this._y=l*p*f+d*h*b,this._z=l*h*b+d*p*f,this._w=l*h*f-d*p*b;break;case"ZYX":this._x=d*h*f-l*p*b,this._y=l*p*f+d*h*b,this._z=l*h*b-d*p*f,this._w=l*h*f+d*p*b;break;case"YZX":this._x=d*h*f+l*p*b,this._y=l*p*f+d*h*b,this._z=l*h*b-d*p*f,this._w=l*h*f-d*p*b;break;case"XZY":this._x=d*h*f-l*p*b,this._y=l*p*f-d*h*b,this._z=l*h*b+d*p*f,this._w=l*h*f+d*p*b;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N0=class N0{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ec.copy(this).projectOnVector(e),this.sub(Ec)}reflect(e){return this.sub(Ec.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};N0.prototype.isVector3=!0;var j=N0,Ec=new j,kh=new Xt,U0=class U0{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],p=n[5],b=n[8],u=s[0],g=s[3],m=s[6],y=s[1],v=s[4],x=s[7],E=s[2],A=s[5],_=s[8];return r[0]=a*u+o*y+c*E,r[3]=a*g+o*v+c*A,r[6]=a*m+o*x+c*_,r[1]=l*u+h*y+f*E,r[4]=l*g+h*v+f*A,r[7]=l*m+h*x+f*_,r[2]=d*u+p*y+b*E,r[5]=d*g+p*v+b*A,r[8]=d*m+p*x+b*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,d=o*c-h*r,p=l*r-a*c,b=t*f+n*d+s*p;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let u=1/b;return e[0]=f*u,e[1]=(s*l-h*n)*u,e[2]=(o*n-s*a)*u,e[3]=d*u,e[4]=(h*t-s*c)*u,e[5]=(s*r-o*t)*u,e[6]=p*u,e[7]=(n*c-l*t)*u,e[8]=(a*t-n*r)*u,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ac.makeScale(e,t)),this}rotate(e){return Cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ac.makeRotation(-e)),this}translate(e,t){return Cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};U0.prototype.isMatrix3=!0;var et=U0,Ac=new et,Bh=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zh=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Op(){let i={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nr]:{primaries:e,whitePoint:n,transfer:Ur,toXYZ:Bh,fromXYZ:zh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Bh,fromXYZ:zh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),i}var ct=Op();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,Io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ys===void 0&&(ys=Bs("canvas")),ys.width=e.width,ys.height=e.height;let s=ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(di(t[n]/255)*255):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kp=0,Gs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rc(s[a].image)):r.push(Rc(s[a]))}else r=Rc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Bp=0,Cc=new j,fn=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=Lt,a=dn,o=en,c=bn,l=i.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=ps(),this.name="",this.source=new Gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==d0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case Co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case Co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=d0;fn.DEFAULT_ANISOTROPY=1;var O0=class O0{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],p=c[5],b=c[9],u=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-u)<.01&&Math.abs(b-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+u)<.1&&Math.abs(b+g)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,x=(p+1)/2,E=(m+1)/2,A=(h+d)/4,_=(f+u)/4,S=(b+g)/4;return v>x&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=A/n,r=_/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-b)*(g-b)+(f-u)*(f-u)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-b)/y,this.y=(f-u)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};O0.prototype.isVector4=!0;var At=O0,Do=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kt=class extends Do{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ts=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lo=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var nl=class nl{constructor(e,t,n,s,r,a,o,c,l,h,f,d,p,b,u,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,f,d,p,b,u,g)}set(e,t,n,s,r,a,o,c,l,h,f,d,p,b,u,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=p,m[7]=b,m[11]=u,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),a=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*f,b=o*h,u=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=p+b*l,t[5]=d-u*l,t[9]=-o*c,t[2]=u-d*l,t[6]=b+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*f,b=l*h,u=l*f;t[0]=d+u*o,t[4]=b*o-p,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-b,t[6]=u+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*f,b=l*h,u=l*f;t[0]=d-u*o,t[4]=-a*f,t[8]=b+p*o,t[1]=p+b*o,t[5]=a*h,t[9]=u-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*f,b=o*h,u=o*f;t[0]=c*h,t[4]=b*l-p,t[8]=d*l+u,t[1]=c*f,t[5]=u*l+d,t[9]=p*l-b,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,b=o*c,u=o*l;t[0]=c*h,t[4]=u-d*f,t[8]=b*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*f+b,t[10]=d-u*f}else if(e.order==="XZY"){let d=a*c,p=a*l,b=o*c,u=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+u,t[5]=a*h,t[9]=p*f-b,t[2]=b*f-p,t[6]=o*h,t[10]=u*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zp,e,Hp)}lookAt(e,t,n){let s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ai.crossVectors(n,yn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ai.crossVectors(n,yn)),Ai.normalize(),qa.crossVectors(yn,Ai),s[0]=Ai.x,s[4]=qa.x,s[8]=yn.x,s[1]=Ai.y,s[5]=qa.y,s[9]=yn.y,s[2]=Ai.z,s[6]=qa.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],p=n[13],b=n[2],u=n[6],g=n[10],m=n[14],y=n[3],v=n[7],x=n[11],E=n[15],A=s[0],_=s[4],S=s[8],L=s[12],P=s[1],F=s[5],D=s[9],R=s[13],C=s[2],z=s[6],W=s[10],N=s[14],H=s[3],G=s[7],B=s[11],q=s[15];return r[0]=a*A+o*P+c*C+l*H,r[4]=a*_+o*F+c*z+l*G,r[8]=a*S+o*D+c*W+l*B,r[12]=a*L+o*R+c*N+l*q,r[1]=h*A+f*P+d*C+p*H,r[5]=h*_+f*F+d*z+p*G,r[9]=h*S+f*D+d*W+p*B,r[13]=h*L+f*R+d*N+p*q,r[2]=b*A+u*P+g*C+m*H,r[6]=b*_+u*F+g*z+m*G,r[10]=b*S+u*D+g*W+m*B,r[14]=b*L+u*R+g*N+m*q,r[3]=y*A+v*P+x*C+E*H,r[7]=y*_+v*F+x*z+E*G,r[11]=y*S+v*D+x*W+E*B,r[15]=y*L+v*R+x*N+E*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],p=e[14],b=e[3],u=e[7],g=e[11],m=e[15],y=c*p-l*d,v=o*p-l*f,x=o*d-c*f,E=a*p-l*h,A=a*d-c*h,_=a*f-o*h;return t*(u*y-g*v+m*x)-n*(b*y-g*E+m*A)+s*(b*v-u*E+m*_)-r*(b*x-u*A+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],p=e[11],b=e[12],u=e[13],g=e[14],m=e[15],y=t*o-n*a,v=t*c-s*a,x=t*l-r*a,E=n*c-s*o,A=n*l-r*o,_=s*l-r*c,S=h*u-f*b,L=h*g-d*b,P=h*m-p*b,F=f*g-d*u,D=f*m-p*u,R=d*m-p*g,C=y*R-v*D+x*F+E*P-A*L+_*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/C;return e[0]=(o*R-c*D+l*F)*z,e[1]=(s*D-n*R-r*F)*z,e[2]=(u*_-g*A+m*E)*z,e[3]=(d*A-f*_-p*E)*z,e[4]=(c*P-a*R-l*L)*z,e[5]=(t*R-s*P+r*L)*z,e[6]=(g*x-b*_-m*v)*z,e[7]=(h*_-d*x+p*v)*z,e[8]=(a*D-o*P+l*S)*z,e[9]=(n*P-t*D-r*S)*z,e[10]=(b*A-u*x+m*y)*z,e[11]=(f*x-h*A-p*y)*z,e[12]=(o*L-a*F-c*S)*z,e[13]=(t*F-n*L+s*S)*z,e[14]=(u*v-b*E-g*y)*z,e[15]=(h*E-f*v+d*y)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,d=r*l,p=r*h,b=r*f,u=a*h,g=a*f,m=o*f,y=c*l,v=c*h,x=c*f,E=n.x,A=n.y,_=n.z;return s[0]=(1-(u+m))*E,s[1]=(p+x)*E,s[2]=(b-v)*E,s[3]=0,s[4]=(p-x)*A,s[5]=(1-(d+m))*A,s[6]=(g+y)*A,s[7]=0,s[8]=(b+v)*_,s[9]=(g-y)*_,s[10]=(1-(d+u))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),c=Ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let l=1/a,h=1/o,f=1/c;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,t.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Cn,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),b,u;if(c)b=r/(a-r),u=a*r/(a-r);else if(o===Cn)b=-(a+r)/(a-r),u=-2*a*r/(a-r);else if(o===ks)b=-a/(a-r),u=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=b,l[14]=u,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Cn,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),b,u;if(c)b=1/(a-r),u=a/(a-r);else if(o===Cn)b=-2/(a-r),u=-(a+r)/(a-r);else if(o===ks)b=-1/(a-r),u=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=b,l[14]=u,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};nl.prototype.isMatrix4=!0;var at=nl,Ms=new j,Bn=new at,zp=new j(0,0,0),Hp=new j(1,1,1),Ai=new j,qa=new j,yn=new j,Hh=new at,Gh=new Xt,$n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gp=0,Vh=new j,Ss=new Xt,oi=new at,Xa=new j,yr=new j,Vp=new j,Wp=new Xt,Wh=new j(1,0,0),qh=new j(0,1,0),Xh=new j(0,0,1),jh={type:"added"},qp={type:"removed"},ws={type:"childadded",child:null},Pc={type:"childremoved",child:null},jt=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new j,t=new $n,n=new Xt,s=new j(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new et}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(Wh,e)}rotateY(e){return this.rotateOnAxis(qh,e)}rotateZ(e){return this.rotateOnAxis(Xh,e)}translateOnAxis(e,t){return Vh.copy(e).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wh,e)}translateY(e){return this.translateOnAxis(qh,e)}translateZ(e){return this.translateOnAxis(Xh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xa.copy(e):Xa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(yr,Xa,this.up):oi.lookAt(Xa,yr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(oi),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jh),ws.child=e,this.dispatchEvent(ws),ws.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qp),Pc.child=e,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jh),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,Vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),p=a(e.animations),b=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),b.length>0&&(n.nodes=b)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};jt.DEFAULT_UP=new j(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let u of e.hand.values()){let g=t.getJointPose(u,n),m=this._getHandJoint(l,u);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,b=.005;l.inputState.pinching&&d>p+b?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-b&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},ja={h:0,s:0,l:0};function Ic(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=E0(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ic(a,r,e+1/3),this.g=Ic(a,r,e),this.b=Ic(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=cf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return ct.workingToColorSpace(on.copy(this),e),Math.round(st(on.r*255,0,255))*65536+Math.round(st(on.g*255,0,255))*256+Math.round(st(on.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=It){ct.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(ja);let n=Ir(Ri.h,ja.h,t),s=Ir(Ri.s,ja.s,t),r=Ir(Ri.l,ja.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Ve;Ve.NAMES=cf;var Or=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kr=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new j,li=new j,Dc=new j,ci=new j,Ts=new j,Es=new j,Yh=new j,Lc=new j,Fc=new j,Nc=new j,Uc=new At,Oc=new At,kc=new At,Di=class i{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zn.subVectors(e,t),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zn.subVectors(s,t),li.subVectors(n,t),Dc.subVectors(e,t);let a=zn.dot(zn),o=zn.dot(li),c=zn.dot(Dc),l=li.dot(li),h=li.dot(Dc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(l*c-o*h)*d,b=(a*h-o*c)*d;return r.set(1-p-b,b,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(a,ci.y),c.addScaledVector(o,ci.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Uc.setScalar(0),Oc.setScalar(0),kc.setScalar(0),Uc.fromBufferAttribute(e,t),Oc.fromBufferAttribute(e,n),kc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Uc,r.x),a.addScaledVector(Oc,r.y),a.addScaledVector(kc,r.z),a}static isFrontFacing(e,t,n,s){return zn.subVectors(n,t),li.subVectors(e,t),zn.cross(li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),zn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ts.subVectors(s,n),Es.subVectors(r,n),Lc.subVectors(e,n);let c=Ts.dot(Lc),l=Es.dot(Lc);if(c<=0&&l<=0)return t.copy(n);Fc.subVectors(e,s);let h=Ts.dot(Fc),f=Es.dot(Fc);if(h>=0&&f<=h)return t.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Ts,a);Nc.subVectors(e,r);let p=Ts.dot(Nc),b=Es.dot(Nc);if(b>=0&&p<=b)return t.copy(r);let u=p*l-c*b;if(u<=0&&l>=0&&b<=0)return o=l/(l-b),t.copy(n).addScaledVector(Es,o);let g=h*b-p*f;if(g<=0&&f-h>=0&&p-b>=0)return Yh.subVectors(r,s),o=(f-h)/(f-h+(p-b)),t.copy(s).addScaledVector(Yh,o);let m=1/(g+u+d);return a=u*m,o=d*m,t.copy(n).addScaledVector(Ts,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(e.matrixWorld),this.union(Ya)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mr),Ka.subVectors(this.max,Mr),As.subVectors(e.a,Mr),Rs.subVectors(e.b,Mr),Cs.subVectors(e.c,Mr),Ci.subVectors(Rs,As),Pi.subVectors(Cs,Rs),Zi.subVectors(As,Cs);let t=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-Zi.z,Zi.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,Zi.z,0,-Zi.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-Zi.y,Zi.x,0];return!Bc(t,As,Rs,Cs,Ka)||(t=[1,0,0,0,1,0,0,0,1],!Bc(t,As,Rs,Cs,Ka))?!1:(Ja.crossVectors(Ci,Pi),t=[Ja.x,Ja.y,Ja.z],Bc(t,As,Rs,Cs,Ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new j,new j,new j,new j,new j,new j,new j,new j],Hn=new j,Ya=new Qn,As=new j,Rs=new j,Cs=new j,Ci=new j,Pi=new j,Zi=new j,Mr=new j,Ka=new j,Ja=new j,$i=new j;function Bc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$i.fromArray(i,r);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),c=e.dot($i),l=t.dot($i),h=n.dot($i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Nt=new j,Za=new Pe,jp=0,nt=class extends Gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tf,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?R0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Za.fromBufferAttribute(this,t),Za.applyMatrix3(e),this.setXY(t,Za.x,Za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):of(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lf(e,this.array)}};var Br=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zr=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yp=new Qn,Sr=new j,zc=new j,ei=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);let t=Sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(zc)),this.expandByPoint(Sr.copy(e.center).sub(zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kp=0,Rn=new at,Hc=new jt,Ps=new j,Mn=new Qn,wr=new Qn,Wt=new j,ot=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vp(e)?zr:Br)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Hc.lookAt(e),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(Mn.min,wr.min),Mn.expandByPoint(Wt),Wt.addVectors(Mn.max,wr.max),Mn.expandByPoint(Wt)):(Mn.expandByPoint(wr.min),Mn.expandByPoint(wr.max))}Mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Wt.fromBufferAttribute(o,l),c&&(Ps.fromBufferAttribute(e,l),Wt.add(Ps)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new j,c[L]=new j;let h=new j,f=new j,d=new j,p=new Pe,b=new Pe,u=new Pe,g=new j,m=new j;function y(L,P,F){l[L]=l[P]=l[F]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,P),d.fromBufferAttribute(n,F),p.fromBufferAttribute(r,L),b.fromBufferAttribute(r,P),u.fromBufferAttribute(r,F),f.sub(h),d.sub(h),b.sub(p),u.sub(p);let D=1/(b.x*u.y-u.x*b.y);isFinite(D)&&(g.copy(f).multiplyScalar(u.y).addScaledVector(d,-b.y).multiplyScalar(D),m.copy(d).multiplyScalar(b.x).addScaledVector(f,-u.x).multiplyScalar(D),o[L].add(g),o[P].add(g),o[F].add(g),c[L].add(m),c[P].add(m),c[F].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,P=v.length;L<P;++L){let F=v[L],D=F.start,R=F.count;for(let C=D,z=D+R;C<z;C+=3)y(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let x=new j,E=new j,A=new j,_=new j;function S(L){A.fromBufferAttribute(s,L),_.copy(A);let P=o[L];x.copy(P),x.sub(A.multiplyScalar(A.dot(P))).normalize(),E.crossVectors(_,P);let D=E.dot(c[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,D)}for(let L=0,P=n.count;L<P;++L)l[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new j,r=new j,a=new j,o=new j,c=new j,l=new j,h=new j,f=new j;if(e)for(let d=0,p=e.count;d<p;d+=3){let b=e.getX(d+0),u=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,u),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,b),c.fromBufferAttribute(n,u),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(u,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h),p=0,b=0;for(let u=0,g=c.length;u<g;u++){o.isInterleavedBufferAttribute?p=c[u]*o.data.stride+o.offset:p=c[u]*h;for(let m=0;m<h;m++)d[b++]=l[p++]}return new nt(d,h,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gc=new j,Jp=new j,Zp=new et,Jt=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gc.subVectors(n,t).cross(Jp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zp.getNormalMatrix(e),s=this.coplanarPoint(Gc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$p=0,Vn=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=ir,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=u0,this.blendDst=f0,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jt().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ui=new j,Vc=new j,$a=new j,Qa=new j,mi=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vc.copy(e).add(t).multiplyScalar(.5),$a.copy(t).sub(e).normalize(),Qa.copy(this.origin).sub(Vc);let r=e.distanceTo(t)*.5,a=-this.direction.dot($a),o=Qa.dot(this.direction),c=-Qa.dot($a),l=Qa.lengthSq(),h=Math.abs(1-a*a),f,d,p,b;if(h>0)if(f=a*c-o,d=a*o-c,b=r*h,f>=0)if(d>=-b)if(d<=b){let u=1/h;f*=u,d*=u,p=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*c)+l;else d<=-b?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l):d<=b?(f=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Vc).addScaledVector($a,d),p}intersectSphere(e,t){if(e.radius<0)return null;ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,p=e.z-a.z,b=t.x-a.x,u=t.y-a.y,g=t.z-a.z,m=n.x-a.x,y=n.y-a.y,v=n.z-a.z,x=Math.abs(c),E=Math.abs(l),A=Math.abs(h),_,S,L,P,F,D,R,C,z,W,N,H;if(x>=E&&x>=A?(L=c,D=f,z=b,H=m,c>=0?(_=l,S=h,P=d,F=p,R=u,C=g,W=y,N=v):(_=h,S=l,P=p,F=d,R=g,C=u,W=v,N=y)):E>=A?(L=l,D=d,z=u,H=y,l>=0?(_=h,S=c,P=p,F=f,R=g,C=b,W=v,N=m):(_=c,S=h,P=f,F=p,R=b,C=g,W=m,N=v)):(L=h,D=p,z=g,H=v,h>=0?(_=c,S=l,P=f,F=d,R=b,C=u,W=m,N=y):(_=l,S=c,P=d,F=f,R=u,C=b,W=y,N=m)),L===0)return null;let G=_/L,B=S/L,q=1/L,ne=P-G*D,ce=F-B*D,ee=R-G*z,ie=C-B*z,Ce=W-G*H,pe=N-B*H,Re=Ce*ie-pe*ee,M=ne*pe-ce*Ce,X=ee*ce-ie*ne;if(s){if(Re<0||M<0||X<0)return null}else if((Re<0||M<0||X<0)&&(Re>0||M>0||X>0))return null;let Z=Re+M+X;if(Z===0)return null;let me=q*(Re*D+M*z+X*H);return(Z>0?me<0:me>0)?null:this.at(me/Z,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fi=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kh=new at,Qi=new mi,eo=new ei,Jh=new j,to=new j,no=new j,io=new j,Wc=new j,so=new j,Zh=new j,ro=new j,gt=class extends jt{constructor(e=new ot,t=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){so.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(Wc.fromBufferAttribute(f,e),a?so.addScaledVector(Wc,h):so.addScaledVector(Wc.sub(t),h))}t.add(so)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(eo.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(eo,Jh)===null||Qi.origin.distanceToSquared(Jh)>(e.far-e.near)**2))&&(Kh.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let b=0,u=d.length;b<u;b++){let g=d[b],m=a[g.materialIndex],y=Math.max(g.start,p.start),v=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let x=y,E=v;x<E;x+=3){let A=o.getX(x),_=o.getX(x+1),S=o.getX(x+2);s=ao(this,m,e,n,l,h,f,A,_,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let b=Math.max(0,p.start),u=Math.min(o.count,p.start+p.count);for(let g=b,m=u;g<m;g+=3){let y=o.getX(g),v=o.getX(g+1),x=o.getX(g+2);s=ao(this,a,e,n,l,h,f,y,v,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let b=0,u=d.length;b<u;b++){let g=d[b],m=a[g.materialIndex],y=Math.max(g.start,p.start),v=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let x=y,E=v;x<E;x+=3){let A=x,_=x+1,S=x+2;s=ao(this,m,e,n,l,h,f,A,_,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let b=Math.max(0,p.start),u=Math.min(c.count,p.start+p.count);for(let g=b,m=u;g<m;g+=3){let y=g,v=g+1,x=g+2;s=ao(this,a,e,n,l,h,f,y,v,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Qp(i,e,t,n,s,r,a,o){let c;if(e.side===$t?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Gi,o),c===null)return null;ro.copy(o),ro.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ro);return l<t.near||l>t.far?null:{distance:l,point:ro.clone(),object:i}}function ao(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,to),i.getVertexPosition(c,no),i.getVertexPosition(l,io);let h=Qp(i,e,t,n,to,no,io,Zh);if(h){let f=new j;Di.getBarycoord(Zh,to,no,io,f),s&&(h.uv=Di.getInterpolatedAttribute(s,o,c,l,f,new Pe)),r&&(h.uv1=Di.getInterpolatedAttribute(r,o,c,l,f,new Pe)),a&&(h.normal=Di.getInterpolatedAttribute(a,o,c,l,f,new j),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new j,materialIndex:0};Di.getNormal(to,no,io,d.normal),h.face=d,h.barycoord=f}return h}var pn=class extends fn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=qt,h=qt,f,d){super(null,a,o,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qs=class extends nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Is=new at,$h=new at,oo=[],Qh=new Qn,em=new at,Tr=new gt,Er=new ei,In=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,em)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),Qh.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(Qh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),Er.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(Er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),e.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),$h.multiplyMatrices(n,Is),Tr.matrixWorld=$h,Tr.raycast(e,oo);for(let a=0,o=oo.length;a<o;a++){let c=oo[a];c.instanceId=r,c.object=this,t.push(c)}oo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pn(new Float32Array(s*this.count),s,this.count,ds,Ln));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},es=new ei,tm=new Pe(.5,.5),lo=new j,Ni=class{constructor(e=new Jt,t=new Jt,n=new Jt,s=new Jt,r=new Jt,a=new Jt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],p=r[7],b=r[8],u=r[9],g=r[10],m=r[11],y=r[12],v=r[13],x=r[14],E=r[15];if(s[0].setComponents(l-a,p-h,m-b,E-y).normalize(),s[1].setComponents(l+a,p+h,m+b,E+y).normalize(),s[2].setComponents(l+o,p+f,m+u,E+v).normalize(),s[3].setComponents(l-o,p-f,m-u,E-v).normalize(),n)s[4].setComponents(c,d,g,x).normalize(),s[5].setComponents(l-c,p-d,m-g,E-x).normalize();else if(s[4].setComponents(l-c,p-d,m-g,E-x).normalize(),t===Cn)s[5].setComponents(l+c,p+d,m+g,E+x).normalize();else if(t===ks)s[5].setComponents(c,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);let t=tm.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(lo.x=s.normal.x>0?e.max.x:e.min.x,lo.y=s.normal.y>0?e.max.y:e.min.y,lo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eu=new at,Fo=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(eu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ni),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Xs=class extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},No=new j,Uo=new j,tu=new at,Ar=new mi,co=new ei,qc=new j,nu=new j,Oo=class extends jt{constructor(e=new ot,t=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)No.fromBufferAttribute(t,s-1),Uo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=No.distanceTo(Uo);e.setAttribute("lineDistance",new We(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,e.ray.intersectsSphere(co)===!1)return;tu.copy(s).invert(),Ar.copy(e.ray).applyMatrix4(tu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),b=Math.min(h.count,a.start+a.count);for(let u=p,g=b-1;u<g;u+=l){let m=h.getX(u),y=h.getX(u+1),v=ho(this,e,Ar,c,m,y,u);v&&t.push(v)}if(this.isLineLoop){let u=h.getX(b-1),g=h.getX(p),m=ho(this,e,Ar,c,u,g,b-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),b=Math.min(d.count,a.start+a.count);for(let u=p,g=b-1;u<g;u+=l){let m=ho(this,e,Ar,c,u,u+1,u);m&&t.push(m)}if(this.isLineLoop){let u=ho(this,e,Ar,c,b-1,p,b-1);u&&t.push(u)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ho(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(No.fromBufferAttribute(o,s),Uo.fromBufferAttribute(o,r),t.distanceSqToSegment(No,Uo,qc,nu)>n)return;qc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(qc);if(!(l<e.near||l>e.far))return{distance:l,point:nu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var iu=new j,su=new j,Hr=class extends Oo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)iu.fromBufferAttribute(t,s),su.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+iu.distanceTo(su);e.setAttribute("lineDistance",new We(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ns=class extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ru=new at,e0=new mi,uo=new ei,fo=new j,js=class extends jt{constructor(e=new ot,t=new ns){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(s),uo.radius+=r,e.ray.intersectsSphere(uo)===!1)return;ru.copy(s).invert(),e0.copy(e.ray).applyMatrix4(ru);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let b=d,u=p;b<u;b++){let g=l.getX(b);fo.fromBufferAttribute(f,g),au(fo,g,c,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let b=d,u=p;b<u;b++)fo.fromBufferAttribute(f,b),au(fo,b,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function au(i,e,t,n,s,r,a){let o=e0.distanceSqToPoint(i);if(o<t){let c=new j;e0.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Gr=class extends fn{constructor(e=[],t=us,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vr=class extends fn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends fn{constructor(e,t,n=qn,s,r,a,o=qt,c=qt,l,h=pi,f=1){if(h!==pi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wr=class extends gi{constructor(e,t=qn,n=us,s,r,a=qt,o=qt,c,l=pi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qr=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mn=class i extends ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],d=0,p=0;b("z","y","x",-1,-1,n,t,e,a,r,0),b("z","y","x",1,-1,n,t,-e,a,r,1),b("x","z","y",1,1,e,n,t,s,a,2),b("x","z","y",1,-1,e,n,-t,s,a,3),b("x","y","z",1,-1,e,t,n,s,r,4),b("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(f,2));function b(u,g,m,y,v,x,E,A,_,S,L){let P=x/_,F=E/S,D=x/2,R=E/2,C=A/2,z=_+1,W=S+1,N=0,H=0,G=new j;for(let B=0;B<W;B++){let q=B*F-R;for(let ne=0;ne<z;ne++){let ce=ne*P-D;G[u]=ce*y,G[g]=q*v,G[m]=C,l.push(G.x,G.y,G.z),G[u]=0,G[g]=0,G[m]=A>0?1:-1,h.push(G.x,G.y,G.z),f.push(ne/_),f.push(1-B/S),N+=1}}for(let B=0;B<S;B++)for(let q=0;q<_;q++){let ne=d+q+z*B,ce=d+q+z*(B+1),ee=d+(q+1)+z*(B+1),ie=d+(q+1)+z*B;c.push(ne,ce,ie),c.push(ce,ee,ie),H+=6}o.addGroup(p,H,L),p+=H,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Xr=class i extends ot{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,f=Math.PI/2*e,d=t,p=2*f+d,b=n*2+r,u=s+1,g=new j,m=new j;for(let y=0;y<=b;y++){let v=0,x=0,E=0,A=0;if(y<=n){let L=y/n,P=L*Math.PI/2;x=-h-e*Math.cos(P),E=e*Math.sin(P),A=-e*Math.cos(P),v=L*f}else if(y<=n+r){let L=(y-n)/r;x=-h+L*t,E=e,A=0,v=f+L*d}else{let L=(y-n-r)/n,P=L*Math.PI/2;x=h+e*Math.sin(P),E=e*Math.cos(P),A=e*Math.sin(P),v=f+d+L*f}let _=Math.max(0,Math.min(1,v/p)),S=0;y===0?S=.5/s:y===b&&(S=-.5/s);for(let L=0;L<=s;L++){let P=L/s,F=P*Math.PI*2,D=Math.sin(F),R=Math.cos(F);m.x=-E*R,m.y=x,m.z=E*D,o.push(m.x,m.y,m.z),g.set(-E*R,A,E*D),g.normalize(),c.push(g.x,g.y,g.z),l.push(P+S,_)}if(y>0){let L=(y-1)*u;for(let P=0;P<s;P++){let F=L+P,D=L+P+1,R=y*u+P,C=y*u+P+1;a.push(F,D,R),a.push(D,C,R)}}}this.setIndex(a),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ui=class i extends ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new j,h=new Pe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let p=n+f/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(o,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zt=class i extends ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],b=0,u=[],g=n/2,m=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(p,2));function y(){let x=new j,E=new j,A=0,_=(t-e)/n;for(let S=0;S<=r;S++){let L=[],P=S/r,F=P*(t-e)+e;for(let D=0;D<=s;D++){let R=D/s,C=R*c+o,z=Math.sin(C),W=Math.cos(C);E.x=F*z,E.y=-P*n+g,E.z=F*W,f.push(E.x,E.y,E.z),x.set(z,_,W).normalize(),d.push(x.x,x.y,x.z),p.push(R,1-P),L.push(b++)}u.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let P=u[L][S],F=u[L+1][S],D=u[L+1][S+1],R=u[L][S+1];(e>0||L!==0)&&(h.push(P,F,R),A+=3),(t>0||L!==r-1)&&(h.push(F,D,R),A+=3)}l.addGroup(m,A,0),m+=A}function v(x){let E=b,A=new Pe,_=new j,S=0,L=x===!0?e:t,P=x===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,g*P,0),d.push(0,P,0),p.push(.5,.5),b++;let F=b;for(let D=0;D<=s;D++){let C=D/s*c+o,z=Math.cos(C),W=Math.sin(C);_.x=L*W,_.y=g*P,_.z=L*z,f.push(_.x,_.y,_.z),d.push(0,P,0),A.x=z*.5+.5,A.y=W*.5*P+.5,p.push(A.x,A.y),b++}for(let D=0;D<s;D++){let R=E+D,C=F+D;x===!0?h.push(C,C+1,R):h.push(C+1,C,R),S+=3}l.addGroup(m,S,x===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Pe:new j);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new j,s=[],r=[],a=[],o=new j,c=new at;for(let p=0;p<=e;p++){let b=p/e;s[p]=this.getTangentAt(b,new j)}r[0]=new j,a[0]=new j;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let b=Math.acos(st(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,b))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(st(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let b=1;b<=e;b++)r[b].applyMatrix4(c.makeRotationAxis(s[b],p*b)),a[b].crossVectors(s[b],r[b])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ys=class extends Sn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*f+this.aX,l=d*f+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ko=class extends Ys{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function C0(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+f)+(c-o)/f;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ou=new j,lu=new j,Xc=new C0,jc=new C0,Yc=new C0,Bo=class extends Sn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new j){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(lu.subVectors(s[0],s[1]).add(s[0]),l=lu);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ou.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ou),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,b=Math.pow(l.distanceToSquared(f),p),u=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);u<1e-4&&(u=1),b<1e-4&&(b=u),g<1e-4&&(g=u),Xc.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,b,u,g),jc.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,b,u,g),Yc.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,b,u,g)}else this.curveType==="catmullrom"&&(Xc.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),jc.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Yc.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(Xc.calc(c),jc.calc(c),Yc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new j().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function nm(i,e){let t=1-i;return t*t*e}function im(i,e){return 2*(1-i)*i*e}function sm(i,e){return i*i*e}function Dr(i,e,t,n){return nm(i,e)+im(i,t)+sm(i,n)}function rm(i,e){let t=1-i;return t*t*t*e}function am(i,e){let t=1-i;return 3*t*t*i*e}function om(i,e){return 3*(1-i)*i*i*e}function lm(i,e){return i*i*i*e}function Lr(i,e,t,n,s){return rm(i,e)+am(i,t)+om(i,n)+lm(i,s)}var jr=class extends Sn{constructor(e=new Pe,t=new Pe,n=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lr(e,s.x,r.x,a.x,o.x),Lr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zo=class extends Sn{constructor(e=new j,t=new j,n=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new j){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lr(e,s.x,r.x,a.x,o.x),Lr(e,s.y,r.y,a.y,o.y),Lr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yr=class extends Sn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends Sn{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends Sn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(e,s.x,r.x,a.x),Dr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},is=class extends Sn{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(e,s.x,r.x,a.x),Dr(e,s.y,r.y,a.y),Dr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jr=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(cu(o,c.x,l.x,h.x,f.x),cu(o,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},Go=Object.freeze({__proto__:null,ArcCurve:ko,CatmullRomCurve3:Bo,CubicBezierCurve:jr,CubicBezierCurve3:zo,EllipseCurve:Ys,LineCurve:Yr,LineCurve3:Ho,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:is,SplineCurve:Jr}),Vo=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Go[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Go[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Zr=class extends Vo{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Yr(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Kr(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new jr(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s),new Pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Jr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Ys(e,t,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Oi=class extends Zr{constructor(e){super(e),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Zr().fromJSON(s))}return this}};function cm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=hf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=pm(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,f=c;for(let d=t;d<s;d+=t){let p=i[d],b=i[d+1];p<o&&(o=p),b<c&&(c=b),p>h&&(h=p),b>f&&(f=b)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return $r(r,a,t,o,c,l,0),a}function hf(i,e,t,n,s){let r;if(s===Tm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=hu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=hu(a/n|0,i[a],i[a+1],r);return r&&Ks(r,r.next)&&(ea(r),r=r.next),r}function ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ks(t,t.next)||Dt(t.prev,t,t.next)===0)){if(ea(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $r(i,e,t,n,s,r,a){if(!i)return;!a&&r&&_m(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?um(i,n,s,r):hm(i)){e.push(c.i,i.i,l.i),ea(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=fm(ss(i),e),$r(i,e,t,n,s,r,2)):a===2&&dm(i,e,t,n,s,r):$r(ss(i),e,t,n,s,r,1);break}}}function hm(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),f=Math.min(o,c,l),d=Math.max(s,r,a),p=Math.max(o,c,l),b=n.next;for(;b!==e;){if(b.x>=h&&b.x<=d&&b.y>=f&&b.y<=p&&Rr(s,o,r,c,a,l,b.x,b.y)&&Dt(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function um(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Dt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,d=a.y,p=Math.min(o,c,l),b=Math.min(h,f,d),u=Math.max(o,c,l),g=Math.max(h,f,d),m=t0(p,b,e,t,n),y=t0(u,g,e,t,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=m&&x&&x.z<=y;){if(v.x>=p&&v.x<=u&&v.y>=b&&v.y<=g&&v!==s&&v!==a&&Rr(o,h,c,f,l,d,v.x,v.y)&&Dt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=p&&x.x<=u&&x.y>=b&&x.y<=g&&x!==s&&x!==a&&Rr(o,h,c,f,l,d,x.x,x.y)&&Dt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=p&&v.x<=u&&v.y>=b&&v.y<=g&&v!==s&&v!==a&&Rr(o,h,c,f,l,d,v.x,v.y)&&Dt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=u&&x.y>=b&&x.y<=g&&x!==s&&x!==a&&Rr(o,h,c,f,l,d,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function fm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ks(n,s)&&ff(n,t,t.next,s)&&Qr(n,s)&&Qr(s,n)&&(e.push(n.i,t.i,s.i),ea(t),ea(t.next),t=i=s),t=t.next}while(t!==i);return ss(t)}function dm(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Mm(a,o)){let c=df(a,o);a=ss(a,a.next),c=ss(c,c.next),$r(a,e,t,n,s,r,0),$r(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function pm(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=hf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(ym(l))}s.sort(mm);for(let r=0;r<s.length;r++)t=gm(s[r],t);return t}function mm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function gm(i,e){let t=bm(i,e);if(!t)return e;let n=df(t,i);return ss(n,n.next),ss(t,t.next)}function bm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ks(i,t))return t;do{if(Ks(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&uf(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Qr(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&xm(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function xm(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function _m(i,e,t,n){let s=i;do s.z===0&&(s.z=t0(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vm(s)}function vm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function t0(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ym(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function uf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Rr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&uf(i,e,t,n,s,r,a,o)}function Mm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Sm(i,e)&&(Qr(i,e)&&Qr(e,i)&&wm(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||Ks(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ks(i,e){return i.x===e.x&&i.y===e.y}function ff(i,e,t,n){let s=mo(Dt(i,e,t)),r=mo(Dt(i,e,n)),a=mo(Dt(t,n,i)),o=mo(Dt(t,n,e));return!!(s!==r&&a!==o||s===0&&po(i,t,e)||r===0&&po(i,n,e)||a===0&&po(t,i,n)||o===0&&po(t,e,n))}function po(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function mo(i){return i>0?1:i<0?-1:0}function Sm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ff(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Qr(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function wm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function df(i,e){let t=n0(i.i,i.x,i.y),n=n0(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function hu(i,e,t,n){let s=n0(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function n0(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var i0=class{static triangulate(e,t,n=2){return cm(e,t,n)}},fi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];uu(e),fu(n,e);let a=e.length;t.forEach(uu);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,fu(n,t[c]);let o=i0.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function uu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function fu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var rs=class i extends ot{constructor(e=new Oi([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,b=t.bevelSize!==void 0?t.bevelSize:p-.1,u=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Em,v,x=!1,E,A,_,S;if(m){v=m.getSpacedPoints(h),x=!0,d=!1;let se=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,se),A=new j,_=new j,S=new j}d||(g=0,p=0,b=0,u=0);let L=o.extractPoints(l),P=L.shape,F=L.holes;if(!fi.isClockWise(P)){P=P.reverse();for(let se=0,_e=F.length;se<_e;se++){let w=F[se];fi.isClockWise(w)&&(F[se]=w.reverse())}}function R(se){let w=10000000000000001e-36,$=se[0];for(let oe=1;oe<=se.length;oe++){let k=oe%se.length,V=se[k],ae=V.x-$.x,K=V.y-$.y,Q=ae*ae+K*K,O=Math.max(Math.abs(V.x),Math.abs(V.y),Math.abs($.x),Math.abs($.y)),xe=w*O*O;if(Q<=xe){se.splice(k,1),oe--;continue}$=V}}R(P),F.forEach(R);let C=F.length,z=P;for(let se=0;se<C;se++){let _e=F[se];P=P.concat(_e)}function W(se,_e,w){return _e||Qe("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(_e,w)}let N=P.length;function H(se,_e,w){let $,oe,k,V=se.x-_e.x,ae=se.y-_e.y,K=w.x-se.x,Q=w.y-se.y,O=V*V+ae*ae,xe=V*Q-ae*K;if(Math.abs(xe)>Number.EPSILON){let Me=Math.sqrt(O),Ae=Math.sqrt(K*K+Q*Q),re=_e.x-ae/Me,Le=_e.y+V/Me,Ie=w.x-Q/Ae,ye=w.y+K/Ae,I=((Ie-re)*Q-(ye-Le)*K)/(V*Q-ae*K);$=re+V*I-se.x,oe=Le+ae*I-se.y;let T=$*$+oe*oe;if(T<=2)return new Pe($,oe);k=Math.sqrt(T/2)}else{let Me=!1;V>Number.EPSILON?K>Number.EPSILON&&(Me=!0):V<-Number.EPSILON?K<-Number.EPSILON&&(Me=!0):Math.sign(ae)===Math.sign(Q)&&(Me=!0),Me?($=-ae,oe=V,k=Math.sqrt(O)):($=V,oe=ae,k=Math.sqrt(O/2))}return new Pe($/k,oe/k)}let G=[];for(let se=0,_e=z.length,w=_e-1,$=se+1;se<_e;se++,w++,$++)w===_e&&(w=0),$===_e&&($=0),G[se]=H(z[se],z[w],z[$]);let B=[],q,ne=G.concat();for(let se=0,_e=C;se<_e;se++){let w=F[se];q=[];for(let $=0,oe=w.length,k=oe-1,V=$+1;$<oe;$++,k++,V++)k===oe&&(k=0),V===oe&&(V=0),q[$]=H(w[$],w[k],w[V]);B.push(q),ne=ne.concat(q)}let ce;if(g===0)ce=fi.triangulateShape(z,F);else{let se=[],_e=[];for(let w=0;w<g;w++){let $=w/g,oe=p*Math.cos($*Math.PI/2),k=b*Math.sin($*Math.PI/2)+u;for(let V=0,ae=z.length;V<ae;V++){let K=W(z[V],G[V],k);M(K.x,K.y,-oe),$===0&&se.push(K)}for(let V=0,ae=C;V<ae;V++){let K=F[V];q=B[V];let Q=[];for(let O=0,xe=K.length;O<xe;O++){let Me=W(K[O],q[O],k);M(Me.x,Me.y,-oe),$===0&&Q.push(Me)}$===0&&_e.push(Q)}}ce=fi.triangulateShape(se,_e)}let ee=ce.length,ie=b+u;for(let se=0;se<N;se++){let _e=d?W(P[se],ne[se],ie):P[se];x?(_.copy(E.normals[0]).multiplyScalar(_e.x),A.copy(E.binormals[0]).multiplyScalar(_e.y),S.copy(v[0]).add(_).add(A),M(S.x,S.y,S.z)):M(_e.x,_e.y,0)}for(let se=1;se<=h;se++)for(let _e=0;_e<N;_e++){let w=d?W(P[_e],ne[_e],ie):P[_e];x?(_.copy(E.normals[se]).multiplyScalar(w.x),A.copy(E.binormals[se]).multiplyScalar(w.y),S.copy(v[se]).add(_).add(A),M(S.x,S.y,S.z)):M(w.x,w.y,f/h*se)}for(let se=g-1;se>=0;se--){let _e=se/g,w=p*Math.cos(_e*Math.PI/2),$=b*Math.sin(_e*Math.PI/2)+u;for(let oe=0,k=z.length;oe<k;oe++){let V=W(z[oe],G[oe],$);M(V.x,V.y,f+w)}for(let oe=0,k=F.length;oe<k;oe++){let V=F[oe];q=B[oe];for(let ae=0,K=V.length;ae<K;ae++){let Q=W(V[ae],q[ae],$);x?M(Q.x,Q.y+v[h-1].y,v[h-1].x+w):M(Q.x,Q.y,f+w)}}}Ce(),pe();function Ce(){let se=s.length/3;if(d){let _e=0,w=N*_e;for(let $=0;$<ee;$++){let oe=ce[$];X(oe[2]+w,oe[1]+w,oe[0]+w)}_e=h+g*2,w=N*_e;for(let $=0;$<ee;$++){let oe=ce[$];X(oe[0]+w,oe[1]+w,oe[2]+w)}}else{for(let _e=0;_e<ee;_e++){let w=ce[_e];X(w[2],w[1],w[0])}for(let _e=0;_e<ee;_e++){let w=ce[_e];X(w[0]+N*h,w[1]+N*h,w[2]+N*h)}}n.addGroup(se,s.length/3-se,0)}function pe(){let se=s.length/3,_e=0;Re(z,_e),_e+=z.length;for(let w=0,$=F.length;w<$;w++){let oe=F[w];Re(oe,_e),_e+=oe.length}n.addGroup(se,s.length/3-se,1)}function Re(se,_e){let w=se.length;for(;--w>=0;){let $=w,oe=w-1;oe<0&&(oe=se.length-1);for(let k=0,V=h+g*2;k<V;k++){let ae=N*k,K=N*(k+1),Q=_e+$+ae,O=_e+oe+ae,xe=_e+oe+K,Me=_e+$+K;Z(Q,O,xe,Me)}}}function M(se,_e,w){c.push(se),c.push(_e),c.push(w)}function X(se,_e,w){me(se),me(_e),me(w);let $=s.length/3,oe=y.generateTopUV(n,s,$-3,$-2,$-1);Ee(oe[0]),Ee(oe[1]),Ee(oe[2])}function Z(se,_e,w,$){me(se),me(_e),me($),me(_e),me(w),me($);let oe=s.length/3,k=y.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);Ee(k[0]),Ee(k[1]),Ee(k[3]),Ee(k[1]),Ee(k[2]),Ee(k[3])}function me(se){s.push(c[se*3+0]),s.push(c[se*3+1]),s.push(c[se*3+2])}function Ee(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Am(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Go[s.type]().fromJSON(s)),new i(n,e.options)}},Em={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Pe(r,a),new Pe(o,c),new Pe(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],p=e[s*3+1],b=e[s*3+2],u=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Pe(a,1-c),new Pe(l,1-f),new Pe(d,1-b),new Pe(u,1-m)]:[new Pe(o,1-c),new Pe(h,1-f),new Pe(p,1-b),new Pe(g,1-m)]}};function Am(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ta=class i extends ot{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=st(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,f=new j,d=new Pe,p=new j,b=new j,u=new j,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=m*1,p.y=-g,p.z=m*0,u.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:u.normalize(),c.push(u.x,u.y,u.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=m*1,p.y=-g,p.z=m*0,b.copy(p),p.x+=u.x,p.y+=u.y,p.z+=u.z,p.normalize(),c.push(p.x,p.y,p.z),u.copy(b)}for(let y=0;y<=t;y++){let v=n+y*h*s,x=Math.sin(v),E=Math.cos(v);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*x,f.y=e[A].y,f.z=e[A].x*E,a.push(f.x,f.y,f.z),d.x=y/t,d.y=A/(e.length-1),o.push(d.x,d.y);let _=c[3*A+0]*x,S=c[3*A+1],L=c[3*A+0]*E;l.push(_,S,L)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let x=v+y*e.length,E=x,A=x+e.length,_=x+e.length+1,S=x+1;r.push(E,A,S),r.push(_,S,A)}this.setIndex(r),this.setAttribute("position",new We(a,3)),this.setAttribute("uv",new We(o,2)),this.setAttribute("normal",new We(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var bi=class i extends ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,d=t/c,p=[],b=[],u=[],g=[];for(let m=0;m<h;m++){let y=m*d-a;for(let v=0;v<l;v++){let x=v*f-r;b.push(x,-y,0),u.push(0,0,1),g.push(v/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let v=y+l*m,x=y+l*(m+1),E=y+1+l*(m+1),A=y+1+l*m;p.push(v,x,A),p.push(x,E,A)}this.setIndex(p),this.setAttribute("position",new We(b,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Js=class i extends ot{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],f=e,d=(t-e)/s,p=new j,b=new Pe;for(let u=0;u<=s;u++){for(let g=0;g<=n;g++){let m=r+g/n*a;p.x=f*Math.cos(m),p.y=f*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),b.x=(p.x/t+1)/2,b.y=(p.y/t+1)/2,h.push(b.x,b.y)}f+=d}for(let u=0;u<s;u++){let g=u*(n+1);for(let m=0;m<n;m++){let y=m+g,v=y,x=y+n+1,E=y+n+2,A=y+1;o.push(v,x,A),o.push(x,E,A)}}this.setIndex(o),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var as=class i extends ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new j,d=new j,p=[],b=[],u=[],g=[];for(let m=0;m<=n;m++){let y=[],v=m/n,x=a+v*o,E=e*Math.cos(x),A=Math.sqrt(e*e-E*E),_=0;m===0&&a===0?_=.5/t:m===n&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let L=S/t,P=s+L*r;f.x=-A*Math.cos(P),f.y=E,f.z=A*Math.sin(P),b.push(f.x,f.y,f.z),d.copy(f).normalize(),u.push(d.x,d.y,d.z),g.push(L+_,1-v),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let v=h[m][y+1],x=h[m][y],E=h[m+1][y],A=h[m+1][y+1];(m!==0||a>0)&&p.push(v,x,A),(m!==n-1||c<Math.PI)&&p.push(x,E,A)}this.setIndex(p),this.setAttribute("position",new We(b,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zs=class i extends ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],d=new j,p=new j,b=new j;for(let u=0;u<=n;u++){let g=a+u/n*o;for(let m=0;m<=s;m++){let y=m/s*r;p.x=(e+t*Math.cos(g))*Math.cos(y),p.y=(e+t*Math.cos(g))*Math.sin(y),p.z=t*Math.sin(g),l.push(p.x,p.y,p.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),b.subVectors(p,d).normalize(),h.push(b.x,b.y,b.z),f.push(m/s),f.push(u/n)}}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let m=(s+1)*u+g-1,y=(s+1)*(u-1)+g-1,v=(s+1)*(u-1)+g,x=(s+1)*u+g;c.push(m,y,x),c.push(y,v,x)}this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var na=class i extends ot{constructor(e=new is(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new j,c=new j,l=new Pe,h=new j,f=[],d=[],p=[],b=[];u(),this.setIndex(b),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(p,2));function u(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),y(),m()}function g(v){h=e.getPointAt(v/t,h);let x=a.normals[v],E=a.binormals[v];for(let A=0;A<=s;A++){let _=A/s*Math.PI*2,S=Math.sin(_),L=-Math.cos(_);c.x=L*x.x+S*E.x,c.y=L*x.y+S*E.y,c.z=L*x.z+S*E.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,f.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=t;v++)for(let x=1;x<=s;x++){let E=(s+1)*(v-1)+(x-1),A=(s+1)*v+(x-1),_=(s+1)*v+x,S=(s+1)*(v-1)+x;b.push(E,A,S),b.push(A,_,S)}}function y(){for(let v=0;v<=t;v++)for(let x=0;x<=s;x++)l.x=v/t,l.y=x/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Go[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(du(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(du(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=ms(i[t]);for(let s in n)e[s]=n[s]}return e}function du(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function P0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var yi={clone:ms,merge:ln},Cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cm,this.fragmentShader=Pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=Rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new j().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new at().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$s=class extends Ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ki=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var gn=class extends Vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=il,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qs=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wo=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ds(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function go(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zc,endingEnd:Zc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $c:r=e,o=2*t-n;break;case Qc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $c:a=e,c=2*n-t;break;case Qc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,b=(n-t)/(s-t),u=b*b,g=u*b,m=-d*g+2*d*u-d*b,y=(1+d)*g+(-1.5-2*d)*u+(-.5+d)*b+1,v=(-1-p)*g+(1.5+p)*u+.5*b,x=p*g-p*u;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+y*a[l+E]+v*a[c+E]+x*a[f+E];return r}},Xo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*h;return r}},jo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Yo=class extends Bi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let b=(n-t)/(s-t),u=1-b;for(let g=0;g!==o;++g)r[g]=a[l+g]*u+a[c+g]*b;return r}let d=o*2,p=e-1;for(let b=0;b!==o;++b){let u=a[l+b],g=a[c+b],m=p*d+b*2,y=f[m],v=f[m+1],x=e*d+b*2,E=h[x],A=h[x+1],_=Dm(n,t,y,E,s);r[b]=pf(_,u,v,A,g)}return r}};function pf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Im(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Dm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=pf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Im(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ds(t,this.TimeBufferType),this.values=Ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ds(e.times,Array),values:Ds(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),go(e.settings)&&(n.settings={inTangents:Ds(e.settings.inTangents,Array),outTangents:Ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Yo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fr:t=this.InterpolantFactoryMethodDiscrete;break;case Po:t=this.InterpolantFactoryMethodLinear;break;case _o:t=this.InterpolantFactoryMethodSmooth;break;case Jc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return _o;case this.InterpolantFactoryMethodBezier:return Jc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;go(this.settings)&&(pu(this.settings.inTangents,e),pu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;go(this.settings)&&(mu(this.settings.inTangents,e),mu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Qe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Qe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&yp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_o,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,d=f-n,p=f+n;for(let b=0;b!==n;++b){let u=t[f+b];if(u!==t[d+b]||u!==t[p+b]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,go(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function mu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Po;var zi=class extends wn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Fr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Ko.prototype.ValueTypeName="color";var Jo=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Jo.prototype.ValueTypeName="number";var Zo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Xt.slerpFlat(r,0,a,l-o,a,l,c);return r}},ia=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends wn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Fr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};$o.prototype.ValueTypeName="vector";var yo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(gu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!gu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function gu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Qo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],b=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mf=new Qo,sa=class{constructor(e){this.manager=e!==void 0?e:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ls=new WeakMap,ra=class extends sa{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=yo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Ls.get(a);f===void 0&&(f=[],Ls.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Bs("img");function c(){h(),t&&t(this);let f=Ls.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}Ls.delete(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),yo.remove(`image:${e}`);let d=Ls.get(this)||[];for(let p=0;p<d.length;p++){let b=d[p];b.onError&&b.onError(f)}Ls.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yo.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var aa=class extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},oa=class extends aa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Kc=new at,bu=new j,xu=new j,el=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(bu),xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Kc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ks||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bo=new j,xo=new Xt,Jn=new j,la=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bo,xo,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,xo,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(bo,xo,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,xo,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ii=new j,_u=new Pe,vu=new Pe,un=class extends la{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,_u,vu),t.subVectors(vu,_u)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var xi=class extends la{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},s0=class extends el{constructor(){super(new xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ca=class extends aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new s0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Fs=-90,Ns=1,er=class extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Fs,Ns,e,t);s.layers=this.layers,this.add(s);let r=new un(Fs,Ns,e,t);r.layers=this.layers,this.add(r);let a=new un(Fs,Ns,e,t);a.layers=this.layers,this.add(a);let o=new un(Fs,Ns,e,t);o.layers=this.layers,this.add(o);let c=new un(Fs,Ns,e,t);c.layers=this.layers,this.add(c);let l=new un(Fs,Ns,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let u=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=u,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},tl=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ha=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Lm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Lm(){this._document.hidden===!1&&this.reset()}var I0="\\[\\]\\.:\\/",Fm=new RegExp("["+I0+"]","g"),D0="[^"+I0+"]",Nm="[^"+I0.replace("\\.","")+"]",Um=/((?:WC+[\/:])*)/.source.replace("WC",D0),Om=/(WCOD+)?/.source.replace("WCOD",Nm),km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",D0),Bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",D0),zm=new RegExp("^"+Um+Om+km+Bm+"$"),Hm=["material","materials","bones","map"],r0=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fm,"")}static parseTrackName(e){let t=zm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=r0;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j_=new Float32Array(1);var yu=new at,os=class{constructor(e,t,n=0,s=1/0){this.ray=new mi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yu),this}intersectObject(e,t=!0,n=[]){return a0(e,this,n,t),n.sort(Mu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)a0(e[s],this,n,t);return n.sort(Mu),n}};function Mu(i,e){return i.distance-e.distance}function a0(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)a0(r[a],e,t,!0)}}var tr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=st(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(st(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var k0=class k0{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};k0.prototype.isMatrix2=!0;var o0=k0;var ua=class extends Gn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function L0(i,e,t,n){let s=Gm(n);switch(t){case x0:return i*e;case ds:return i*e/s.components*s.byteLength;case hl:return i*e/s.components*s.byteLength;case Wi:return i*e*2/s.components*s.byteLength;case ul:return i*e*2/s.components*s.byteLength;case _0:return i*e*3/s.components*s.byteLength;case en:return i*e*4/s.components*s.byteLength;case fl:return i*e*4/s.components*s.byteLength;case _a:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(e,8)/4;case dl:case ml:return Math.max(i,8)*Math.max(e,8)/2;case bl:case xl:case vl:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _l:case Sa:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ol:case kl:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zl:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wa:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gm(i){switch(i){case bn:case p0:return{byteLength:1,components:1};case rr:case m0:case Qt:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case qn:case ol:case Ln:return{byteLength:4,components:1};case g0:case b0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Of(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Km(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,b)=>p.start-b.start);let d=0;for(let p=1;p<f.length;p++){let b=f[d],u=f[p];u.start<=b.start+b.count+1?b.count=Math.max(b.count,u.start+u.count-b.start):(++d,f[d]=u)}f.length=d+1;for(let p=0,b=f.length;p<b;p++){let u=f[p];i.bufferSubData(l,u.start*h.BYTES_PER_ELEMENT,h,u.start,u.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zm=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n1=`#ifdef USE_AOMAP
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
#endif`,i1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s1=`#ifdef USE_BATCHING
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
#endif`,r1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c1=`#ifdef USE_IRIDESCENCE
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
#endif`,h1=`#ifdef USE_BUMPMAP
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
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,x1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_1=`#define PI 3.141592653589793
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
} // validated`,v1=`vec3 transformedNormal = objectNormal;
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
#endif`,y1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T1="gl_FragColor = linearToOutputTexel( gl_FragColor );",E1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,C1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U1=`#ifdef USE_GRADIENTMAP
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
}`,O1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,H1=`#ifdef USE_ENVMAP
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
#endif`,G1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X1=`PhysicalMaterial material;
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
#endif`,j1=`uniform sampler2D dfgLUT;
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
}`,Y1=`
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
#endif`,K1=`#if defined( RE_IndirectDiffuse )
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
#endif`,J1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rg=`#if defined( USE_POINTS_UV )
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
#endif`,ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cg=`#if defined( USE_MORPHCOLORS )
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
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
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
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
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
#endif`,_g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fg=`float getShadowMask() {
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
}`,Ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform float backgroundBlurriness;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t2=`#include <common>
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
}`,n2=`#if DEPTH_PACKING == 3200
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
}`,i2=`#define DISTANCE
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
}`,s2=`#define DISTANCE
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
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o2=`uniform float scale;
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
}`,l2=`uniform vec3 diffuse;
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
}`,c2=`#include <common>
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
}`,h2=`uniform vec3 diffuse;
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
}`,u2=`#define LAMBERT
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
}`,f2=`#define LAMBERT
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
}`,d2=`#define MATCAP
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
}`,p2=`#define MATCAP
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
}`,m2=`#define NORMAL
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
}`,g2=`#define NORMAL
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
}`,b2=`#define PHONG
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
}`,x2=`#define PHONG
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
}`,_2=`#define STANDARD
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
}`,v2=`#define STANDARD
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
}`,y2=`#define TOON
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
}`,M2=`#define TOON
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
}`,S2=`uniform float size;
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
}`,w2=`uniform vec3 diffuse;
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
}`,T2=`#include <common>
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
}`,E2=`uniform vec3 color;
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
}`,A2=`uniform float rotation;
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
}`,R2=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Jm,alphahash_pars_fragment:Zm,alphamap_fragment:$m,alphamap_pars_fragment:Qm,alphatest_fragment:e1,alphatest_pars_fragment:t1,aomap_fragment:n1,aomap_pars_fragment:i1,batching_pars_vertex:s1,batching_vertex:r1,begin_vertex:a1,beginnormal_vertex:o1,bsdfs:l1,iridescence_fragment:c1,bumpmap_pars_fragment:h1,clipping_planes_fragment:u1,clipping_planes_pars_fragment:f1,clipping_planes_pars_vertex:d1,clipping_planes_vertex:p1,color_fragment:m1,color_pars_fragment:g1,color_pars_vertex:b1,color_vertex:x1,common:_1,defaultnormal_vertex:v1,displacementmap_pars_vertex:y1,displacementmap_vertex:M1,emissivemap_fragment:S1,emissivemap_pars_fragment:w1,colorspace_fragment:T1,colorspace_pars_fragment:E1,envmap_fragment:A1,envmap_common_pars_fragment:R1,envmap_pars_fragment:C1,envmap_pars_vertex:P1,envmap_physical_pars_fragment:H1,envmap_vertex:I1,fog_vertex:D1,fog_pars_vertex:L1,fog_fragment:F1,fog_pars_fragment:N1,gradientmap_pars_fragment:U1,lightmap_pars_fragment:O1,lights_lambert_fragment:k1,lights_lambert_pars_fragment:B1,lights_pars_begin:z1,lights_toon_fragment:G1,lights_toon_pars_fragment:V1,lights_phong_fragment:W1,lights_phong_pars_fragment:q1,lights_physical_fragment:X1,lights_physical_pars_fragment:j1,lights_fragment_begin:Y1,lights_fragment_maps:K1,lights_fragment_end:J1,lightprobes_pars_fragment:Z1,logdepthbuf_fragment:$1,logdepthbuf_pars_fragment:Q1,logdepthbuf_pars_vertex:eg,logdepthbuf_vertex:tg,map_fragment:ng,map_pars_fragment:ig,map_particle_fragment:sg,map_particle_pars_fragment:rg,metalnessmap_fragment:ag,metalnessmap_pars_fragment:og,morphinstance_vertex:lg,morphcolor_vertex:cg,morphnormal_vertex:hg,morphtarget_pars_vertex:ug,morphtarget_vertex:fg,normal_fragment_begin:dg,normal_fragment_maps:pg,normal_pars_fragment:mg,normal_pars_vertex:gg,normal_vertex:bg,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:_g,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:yg,iridescence_pars_fragment:Mg,opaque_fragment:Sg,packing:wg,premultiplied_alpha_fragment:Tg,project_vertex:Eg,dithering_fragment:Ag,dithering_pars_fragment:Rg,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Pg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Dg,shadowmap_vertex:Lg,shadowmask_pars_fragment:Fg,skinbase_vertex:Ng,skinning_pars_vertex:Ug,skinning_vertex:Og,skinnormal_vertex:kg,specularmap_fragment:Bg,specularmap_pars_fragment:zg,tonemapping_fragment:Hg,tonemapping_pars_fragment:Gg,transmission_fragment:Vg,transmission_pars_fragment:Wg,uv_pars_fragment:qg,uv_pars_vertex:Xg,uv_vertex:jg,worldpos_vertex:Yg,background_vert:Kg,background_frag:Jg,backgroundCube_vert:Zg,backgroundCube_frag:$g,cube_vert:Qg,cube_frag:e2,depth_vert:t2,depth_frag:n2,distance_vert:i2,distance_frag:s2,equirect_vert:r2,equirect_frag:a2,linedashed_vert:o2,linedashed_frag:l2,meshbasic_vert:c2,meshbasic_frag:h2,meshlambert_vert:u2,meshlambert_frag:f2,meshmatcap_vert:d2,meshmatcap_frag:p2,meshnormal_vert:m2,meshnormal_frag:g2,meshphong_vert:b2,meshphong_frag:x2,meshphysical_vert:_2,meshphysical_frag:v2,meshtoon_vert:y2,meshtoon_frag:M2,points_vert:S2,points_frag:w2,shadow_vert:T2,shadow_frag:E2,sprite_vert:A2,sprite_frag:R2},He={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},ii={basic:{uniforms:ln([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:ln([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:ln([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:ln([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:ln([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Ve(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:ln([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:ln([He.points,He.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:ln([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:ln([He.common,He.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:ln([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:ln([He.sprite,He.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:ln([He.common,He.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:ln([He.lights,He.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ii.physical={uniforms:ln([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Vl={r:0,b:0,g:0},C2=new at,kf=new et;kf.set(-1,0,0,0,1,0,0,0,1);function P2(i,e,t,n,s,r){let a=new Ve(0),o=s===!0?0:1,c,l,h=null,f=0,d=null;function p(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let x=y.backgroundBlurriness>0;v=e.get(v,x)}return v}function b(y){let v=!1,x=p(y);x===null?g(a,o):x&&x.isColor&&(g(x,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function u(y,v){let x=p(v);x&&x.isCubeTexture?(l===void 0&&(l=new gt(new mn(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:ms(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(C2.makeRotationFromEuler(v.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(kf),l.material.toneMapped=ct.getTransfer(x.colorSpace)!==dt,(h!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new gt(new bi(2,2),new Ut({name:"BackgroundMaterial",uniforms:ms(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ct.getTransfer(x.colorSpace)!==dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,v){y.getRGB(Vl,P0(i)),t.buffers.color.setClear(Vl.r,Vl.g,Vl.b,v,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),o=v,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:b,addToRenderList:u,dispose:m}}function I2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(F,D,R,C,z){let W=!1,N=f(F,C,R,D);r!==N&&(r=N,l(r.object)),W=p(F,C,R,z),W&&b(F,C,R,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(F,D,R,C),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function f(F,D,R,C){let z=C.wireframe===!0,W=n[D.id];W===void 0&&(W={},n[D.id]=W);let N=F.isInstancedMesh===!0?F.id:0,H=W[N];H===void 0&&(H={},W[N]=H);let G=H[R.id];G===void 0&&(G={},H[R.id]=G);let B=G[z];return B===void 0&&(B=d(c()),G[z]=B),B}function d(F){let D=[],R=[],C=[];for(let z=0;z<t;z++)D[z]=0,R[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:R,attributeDivisors:C,object:F,attributes:{},index:null}}function p(F,D,R,C){let z=r.attributes,W=D.attributes,N=0,H=R.getAttributes();for(let G in H)if(H[G].location>=0){let q=z[G],ne=W[G];if(ne===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor)),q===void 0||q.attribute!==ne||ne&&q.data!==ne.data)return!0;N++}return r.attributesNum!==N||r.index!==C}function b(F,D,R,C){let z={},W=D.attributes,N=0,H=R.getAttributes();for(let G in H)if(H[G].location>=0){let q=W[G];q===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(q=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(q=F.instanceColor));let ne={};ne.attribute=q,q&&q.data&&(ne.data=q.data),z[G]=ne,N++}r.attributes=z,r.attributesNum=N,r.index=C}function u(){let F=r.newAttributes;for(let D=0,R=F.length;D<R;D++)F[D]=0}function g(F){m(F,0)}function m(F,D){let R=r.newAttributes,C=r.enabledAttributes,z=r.attributeDivisors;R[F]=1,C[F]===0&&(i.enableVertexAttribArray(F),C[F]=1),z[F]!==D&&(i.vertexAttribDivisor(F,D),z[F]=D)}function y(){let F=r.newAttributes,D=r.enabledAttributes;for(let R=0,C=D.length;R<C;R++)D[R]!==F[R]&&(i.disableVertexAttribArray(R),D[R]=0)}function v(F,D,R,C,z,W,N){N===!0?i.vertexAttribIPointer(F,D,R,z,W):i.vertexAttribPointer(F,D,R,C,z,W)}function x(F,D,R,C){u();let z=C.attributes,W=R.getAttributes(),N=D.defaultAttributeValues;for(let H in W){let G=W[H];if(G.location>=0){let B=z[H];if(B===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(B=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(B=F.instanceColor)),B!==void 0){let q=B.normalized,ne=B.itemSize,ce=e.get(B);if(ce===void 0)continue;let ee=ce.buffer,ie=ce.type,Ce=ce.bytesPerElement,pe=ie===i.INT||ie===i.UNSIGNED_INT||B.gpuType===ol;if(B.isInterleavedBufferAttribute){let Re=B.data,M=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,X=B.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let Z=0;Z<G.locationSize;Z++)m(G.location+Z,Re.meshPerAttribute);F.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Z=0;Z<G.locationSize;Z++)g(G.location+Z);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Z=0;Z<G.locationSize;Z++)v(G.location+Z,ne/G.locationSize,ie,q,M*Ce,(X+ne/G.locationSize*Z)*Ce,pe)}else{if(B.isInstancedBufferAttribute){for(let Re=0;Re<G.locationSize;Re++)m(G.location+Re,B.meshPerAttribute);F.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Re=0;Re<G.locationSize;Re++)g(G.location+Re);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Re=0;Re<G.locationSize;Re++)v(G.location+Re,ne/G.locationSize,ie,q,ne*Ce,ne/G.locationSize*Re*Ce,pe)}}else if(N!==void 0){let q=N[H];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(G.location,q);break;case 3:i.vertexAttrib3fv(G.location,q);break;case 4:i.vertexAttrib4fv(G.location,q);break;default:i.vertexAttrib1fv(G.location,q)}}}}y()}function E(){L();for(let F in n){let D=n[F];for(let R in D){let C=D[R];for(let z in C){let W=C[z];for(let N in W)h(W[N].object),delete W[N];delete C[z]}}delete n[F]}}function A(F){if(n[F.id]===void 0)return;let D=n[F.id];for(let R in D){let C=D[R];for(let z in C){let W=C[z];for(let N in W)h(W[N].object),delete W[N];delete C[z]}}delete n[F.id]}function _(F){for(let D in n){let R=n[D];for(let C in R){let z=R[C];if(z[F.id]===void 0)continue;let W=z[F.id];for(let N in W)h(W[N].object),delete W[N];delete z[F.id]}}}function S(F){for(let D in n){let R=n[D],C=F.isInstancedMesh===!0?F.id:0,z=R[C];if(z!==void 0){for(let W in z){let N=z[W];for(let H in N)h(N[H].object),delete N[H];delete z[W]}delete R[C],Object.keys(R).length===0&&delete n[D]}}}function L(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:u,enableAttribute:g,disableUnusedAttributes:y}}function D2(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function L2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==en&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Qt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==bn&&_!==Ln&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ze("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:b,maxTextureSize:u,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,maxSamples:E,samples:A}}function F2(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Jt,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){let b=f.clippingPlanes,u=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||b===null||b.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,v=y*4,x=m.clippingState||null;c.value=x,x=h(b,d,v,p);for(let E=0;E!==v;++E)x[E]=t[E];m.clippingState=x,this.numIntersection=u?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,p,b){let u=f!==null?f.length:0,g=null;if(u!==0){if(g=c.value,b!==!0||g===null){let m=p+u*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,x=p;v!==u;++v,x+=4)a.copy(f[v]).applyMatrix4(y,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=u,e.numIntersection=0,g}}var Ca=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Gr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mn(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:_i});r.uniforms.tEquirect.value=t;let a=new gt(s,r),o=t.minFilter;return t.minFilter===dn&&(t.minFilter=Lt),new er(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},gf=256,N2=3,U2=20,Bf=256,zf=16,O2=3,k2=new j,B2=new Ve,ql=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new er(1,10,null),this._boxMesh=new gt(new mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=k2}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,b=c.autoClearStencil,u=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,u===null&&(e.background=c.getClearColor(B2));let g=new er(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=b,e.background=u,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gf,A0(e))}_fromTexture(e,t){e.mapping===us||e.mapping===sr?this._setSize(e.image.length===0?gf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bf(e,!1,!1),n=Math.log2(e)-N2;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===us||e.mapping===sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=z2(),this._integrationMaterial=H2());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-O2)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Bf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=G2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function bf(i,e,t){return new Ca(i,{minFilter:dn,generateMipmaps:e,type:Qt,colorSpace:Nr,depthBuffer:t})}function Pa(i,e,t){return new Ut({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:$t,blending:_i,depthTest:!1,depthWrite:!1})}function z2(){return Pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bf}u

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
	`)}function H2(){return Pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zf}},`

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
	`)}function G2(){return Pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U2}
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
	`)}function xf(){return Pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _f(){return Pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function V2(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===sl||p===rl)if(e.has(d)){let b=e.get(d).texture;return o(b,d.mapping)}else{let b=d.image;if(b&&b.height>0){let u=new Ca(b.height);return u.fromEquirectangularTexture(i,d),e.set(d,u),d.addEventListener("dispose",l),o(u.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,b=p===sl||p===rl,u=p===us||p===sr;if(b||u){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new ql(i)),g=b?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return b&&y&&y.height>0||u&&y&&c(y)?(n===null&&(n=new ql(i)),g=b?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,p){return p===sl?d.mapping=us:p===rl&&(d.mapping=sr),d}function c(d){let p=0,b=6;for(let u=0;u<b;u++)d[u]!==void 0&&p++;return p===b}function l(d){let p=d.target;p.removeEventListener("dispose",l);let b=e.get(p);b!==void 0&&(e.delete(p),b.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let b=t.get(p);b!==void 0&&(t.delete(p),b.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function W2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Cr("WebGLRenderer: "+n+" extension not supported."),s}}}function q2(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(b=>delete s[b]);function o(b){c(b.target)}function c(b){b.index!==null&&e.remove(b.index);for(let g in b.attributes)e.remove(b.attributes[g]);b.removeEventListener("dispose",o),delete s[b.id],a.unregister(b);let u=r.get(b);u&&(e.remove(u),r.delete(b)),n.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,t.memory.geometries--}function l(b,u){return s[u.id]!==void 0||(u.addEventListener("dispose",o),s[u.id]=new WeakRef(u),a.register(u,u.id,u),t.memory.geometries++),u}function h(b){let u=b.attributes;for(let g in u)e.update(u[g],i.ARRAY_BUFFER)}function f(b){let u=b.index,g=b.attributes.position,m=0;if(g===void 0)return;let y=u!==null?u.array.length:g.array.length/3-1,v=g.count>=65535?zr:Br,x=new v(Math.ceil(y/3)*6,1),E=x.array;if(u!==null){let _=u.array;m=u.version;for(let S=0,L=0;S<y;S+=3){let P=_[S+0],F=_[S+1],D=_[S+2];E[L++]=P,E[L++]=F,E[L++]=F,E[L++]=D,E[L++]=D,E[L++]=P}}else{m=g.version;for(let _=0,S=0;_<y;_+=3){let L=_+0,P=_+1,F=_+2;E[S++]=L,E[S++]=P,E[S++]=P,E[S++]=F,E[S++]=F,E[S++]=L}}x.version=m;let A=r.get(b);A&&e.remove(A),r.set(b,x)}function d(b){let u=r.get(b);if(u){let g=b.index;g!==null&&u.version<g.version&&f(b)}else f(b);return r.get(b)}function p(){for(let b in s){let u=s[b].deref();u!==void 0&&c(u)}}return{get:l,update:h,getWireframeAttribute:d,dispose:p}}function X2(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let u=0;for(let g=0;g<p;g++)u+=d[g];t.update(u,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function j2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Y2(i,e,t){let n=new WeakMap,s=new At;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let L=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,u=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;p===!0&&(v=1),b===!0&&(v=2),u===!0&&(v=3);let x=o.attributes.position.count*v,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*E*4*f),_=new ts(A,x,E,f);_.type=Ln,_.needsUpdate=!0;let S=v*4;for(let P=0;P<f;P++){let F=g[P],D=m[P],R=y[P],C=x*E*4*P;for(let z=0;z<F.count;z++){let W=z*S;p===!0&&(s.fromBufferAttribute(F,z),A[C+W+0]=s.x,A[C+W+1]=s.y,A[C+W+2]=s.z,A[C+W+3]=0),b===!0&&(s.fromBufferAttribute(D,z),A[C+W+4]=s.x,A[C+W+5]=s.y,A[C+W+6]=s.z,A[C+W+7]=0),u===!0&&(s.fromBufferAttribute(R,z),A[C+W+8]=s.x,A[C+W+9]=s.y,A[C+W+10]=s.z,A[C+W+11]=R.itemSize===4?s.w:1)}}d={count:f,texture:_,size:new Pe(x,E)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let u=0;u<l.length;u++)p+=l[u];let b=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",b),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function K2(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,d=e.get(l,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var J2={[fa]:"LINEAR_TONE_MAPPING",[da]:"REINHARD_TONE_MAPPING",[pa]:"CINEON_TONE_MAPPING",[ma]:"ACES_FILMIC_TONE_MAPPING",[hs]:"AGX_TONE_MAPPING",[ba]:"NEUTRAL_TONE_MAPPING",[ga]:"CUSTOM_TONE_MAPPING"};function Z2(i,e,t,n,s,r){let a=new kt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new ot;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));let f=new $s({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new gt(h,f),p=new xi(-1,1,1,-1,0,1),b=null,u=null,g=!1,m,y=null,v=[],x=!1;this.setSize=function(E,A){a.setSize(E,A),o!==null&&o.setSize(E,A),c!==null&&c.setSize(E,A);for(let _=0;_<v.length;_++){let S=v[_];S.setSize&&S.setSize(E,A)}},this.setEffects=function(E){v=E,x=v.length>0&&v[0].isRenderPass===!0;let A=a.width,_=a.height;v.length>0&&o===null&&(o=new kt(A,_,{type:Qt,depthBuffer:!1,stencilBuffer:!1}),c=new kt(A,_,{type:Qt,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&v.some(L=>L.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new gi(A,_),r===!0&&(l.format=vi,l.type=fs)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let L=0;L<v.length;L++){let P=v[L];P.setSize&&P.setSize(A,_),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(E,A){if(g||E.toneMapping===ti&&v.length===0)return!1;if(y=A,A!==null){let _=A.width,S=A.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return x===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=ti,!0},this.hasRenderPass=function(){return x},this.end=function(E,A){E.toneMapping=m,g=!0;let _=a,S=o;for(let L=0;L<v.length;L++){let P=v[L];P.enabled!==!1&&(P.render(E,S,_,A),P.needsSwap!==!1&&(_=S,S=S===o?c:o))}if(b!==E.outputColorSpace||u!==E.toneMapping){b=E.outputColorSpace,u=E.toneMapping,f.defines={},ct.getTransfer(b)===dt&&(f.defines.SRGB_TRANSFER="");let L=J2[u];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(y),E.render(d,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Hf=new fn,Gf=new gi(1,1),Vf=new Wr(1),Wf=new ts,qf=new Lo,Xf=new Gr,vf=[],yf=[],Mf=new Float32Array(16),Sf=new Float32Array(9),wf=new Float32Array(4);function or(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vf[s];if(r===void 0&&(r=new Float32Array(s),vf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jl(i,e){let t=yf[e];t===void 0&&(t=new Int32Array(e),yf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Q2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function nb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;wf.set(n),i.uniformMatrix2fv(this.addr,!1,wf),zt(t,n)}}function ib(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Sf.set(n),i.uniformMatrix3fv(this.addr,!1,Sf),zt(t,n)}}function sb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Mf.set(n),i.uniformMatrix4fv(this.addr,!1,Mf),zt(t,n)}}function rb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function cb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function Yl(i){return i.version===0&&(i.compareFunction=S0,i.needsUpdate=!0),i}function db(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yl(Gf):r=Hf,t.setTexture2D(e||r,s)}function pb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qf,s)}function mb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yl(Vf):r=Xf,t.setTextureCube(e||r,s)}function gb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wf,s)}function bb(i){switch(i){case 5126:return $2;case 35664:return Q2;case 35665:return eb;case 35666:return tb;case 35674:return nb;case 35675:return ib;case 35676:return sb;case 5124:case 35670:return rb;case 35667:case 35671:return ab;case 35668:case 35672:return ob;case 35669:case 35673:return lb;case 5125:return cb;case 36294:return hb;case 36295:return ub;case 36296:return fb;case 35678:case 36198:case 36298:case 36306:case 35682:return db;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}function xb(i,e){i.uniform1fv(this.addr,e)}function _b(i,e){let t=or(e,this.size,2);i.uniform2fv(this.addr,t)}function vb(i,e){let t=or(e,this.size,3);i.uniform3fv(this.addr,t)}function yb(i,e){let t=or(e,this.size,4);i.uniform4fv(this.addr,t)}function Mb(i,e){let t=or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Sb(i,e){let t=or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wb(i,e){let t=or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tb(i,e){i.uniform1iv(this.addr,e)}function Eb(i,e){i.uniform2iv(this.addr,e)}function Ab(i,e){i.uniform3iv(this.addr,e)}function Rb(i,e){i.uniform4iv(this.addr,e)}function Cb(i,e){i.uniform1uiv(this.addr,e)}function Pb(i,e){i.uniform2uiv(this.addr,e)}function Ib(i,e){i.uniform3uiv(this.addr,e)}function Db(i,e){i.uniform4uiv(this.addr,e)}function Lb(i,e,t){let n=this.cache,s=e.length,r=jl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yl(Gf):a=Hf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Fb(i,e,t){let n=this.cache,s=e.length,r=jl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||qf,r[a])}function Nb(i,e,t){let n=this.cache,s=e.length,r=jl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yl(Vf):a=Xf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ub(i,e,t){let n=this.cache,s=e.length,r=jl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wf,r[a])}function Ob(i){switch(i){case 5126:return xb;case 35664:return _b;case 35665:return vb;case 35666:return yb;case 35674:return Mb;case 35675:return Sb;case 35676:return wb;case 5124:case 35670:return Tb;case 35667:case 35671:return Eb;case 35668:case 35672:return Ab;case 35669:case 35673:return Rb;case 5125:return Cb;case 36294:return Pb;case 36295:return Ib;case 36296:return Db;case 35678:case 36198:case 36298:case 36306:case 35682:return Lb;case 35679:case 36299:case 36307:return Fb;case 35680:case 36300:case 36308:case 36293:return Nb;case 36289:case 36303:case 36311:case 36292:return Ub}}var H0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bb(t.type)}},G0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ob(t.type)}},V0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},B0=/(\w+)(\])?(\[|\.)?/g;function Tf(i,e){i.seq.push(e),i.map[e.id]=e}function kb(i,e,t){let n=i.name,s=n.length;for(B0.lastIndex=0;;){let r=B0.exec(n),a=B0.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Tf(t,l===void 0?new H0(o,i,e):new G0(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new V0(o),Tf(t,f)),t=f}}}var ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);kb(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ef(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Bb=37297,zb=0;function Hb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Af=new et;function Gb(i){ct._getMatrix(Af,ct.workingColorSpace,i);let e=`mat3( ${Af.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Ur:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Hb(i.getShaderSource(e),o)}else return r}function Vb(i,e){let t=Gb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wb={[fa]:"Linear",[da]:"Reinhard",[pa]:"Cineon",[ma]:"ACESFilmic",[hs]:"AgX",[ba]:"Neutral",[ga]:"Custom"};function qb(i,e){let t=Wb[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wl=new j;function Xb(){ct.getLuminanceCoefficients(Wl);let i=Wl.x.toFixed(4),e=Wl.y.toFixed(4),t=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function Yb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Kb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ra(i){return i!==""}function Cf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jb=/^[ \t]*#include +<([\w\d./]+)>/gm;function W0(i){return i.replace(Jb,Zb)}function Zb(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return W0(t)}var $b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(i){return i.replace($b,Qb)}function Qb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Df(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var ex={[ls]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function tx(i){return ex[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nx={[sr]:"ENVMAP_MODE_REFRACTION"};function ix(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":nx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sx={[il]:"ENVMAP_BLENDING_MULTIPLY",[Wu]:"ENVMAP_BLENDING_MIX",[qu]:"ENVMAP_BLENDING_ADD"};function rx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sx[i.combine]||"ENVMAP_BLENDING_NONE"}function ax(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=tx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ix(t),f=rx(t),d=jb(t),p=Yb(r),b=s.createProgram(),u,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ra).join(`
`),u.length>0&&(u+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ra).join(`
`),g.length>0&&(g+=`
`)):(u=[Df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),g=[Df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?lt.tonemapping_pars_fragment:"",t.toneMapping!==ti?qb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Vb("linearToOutputTexel",t.outputColorSpace),Xb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),a=W0(a),a=Cf(a,t),a=Pf(a,t),o=W0(o),o=Cf(o,t),o=Pf(o,t),a=If(a),o=If(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,u=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,g=["#define varying in",t.glslVersion===w0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===w0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+u+a,v=m+g+o,x=Ef(s,s.VERTEX_SHADER,y),E=Ef(s,s.FRAGMENT_SHADER,v);s.attachShader(b,x),s.attachShader(b,E),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function A(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(b)||"",D=s.getShaderInfoLog(x)||"",R=s.getShaderInfoLog(E)||"",C=F.trim(),z=D.trim(),W=R.trim(),N=!0,H=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,x,E);else{let G=Rf(s,x,"vertex"),B=Rf(s,E,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+G+`
`+B)}else C!==""?Ze("WebGLProgram: Program Info Log:",C):(z===""||W==="")&&(H=!1);H&&(P.diagnostics={runnable:N,programLog:C,vertexShader:{log:z,prefix:u},fragmentShader:{log:W,prefix:g}})}s.deleteShader(x),s.deleteShader(E),_=new ar(s,b),S=Kb(s,b)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(b,Bb)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zb++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=x,this.fragmentShader=E,this}var ox=0,q0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new X0(e),t.set(e,n)),n}},X0=class{constructor(e){this.id=ox++,this.code=e,this.usedTimes=0}};function lx(i){return i===Wi||i===Sa||i===wa}function cx(i,e,t,n,s,r){let a=new Vs,o=new q0,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function b(_,S,L,P,F,D){let R=P.fog,C=F.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,N=e.get(_.envMap||z,W),H=d[_.type],G=n.precision;_.precision!==null&&(G=n.getMaxPrecision(_.precision),G!==_.precision&&Ze("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let B=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,q=B!==void 0?B.length:0,ne=0;C.morphAttributes.position!==void 0&&(ne=1),C.morphAttributes.normal!==void 0&&(ne=2),C.morphAttributes.color!==void 0&&(ne=3);let ce,ee,ie,Ce;if(H){let ze=ii[H];ce=ze.vertexShader,ee=ze.fragmentShader}else{ce=_.vertexShader,ee=_.fragmentShader;let ze=o.getVertexShaderStage(_),vt=o.getFragmentShaderStage(_);o.update(_,ze,vt),ie=ze.id,Ce=vt.id}let pe=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),M=F.isInstancedMesh===!0,X=F.isBatchedMesh===!0,Z=!!_.map,me=!!_.matcap,Ee=!!N,se=Ee&&N.isPMREMTexture===!0,_e=!!_.aoMap,w=!!_.lightMap,$=!!_.bumpMap&&_.wireframe===!1,oe=!!_.normalMap,k=!!_.displacementMap,V=!!_.emissiveMap,ae=!!_.metalnessMap,K=!!_.roughnessMap,Q=_.anisotropy>0,O=_.clearcoat>0,xe=_.diffuseRoughness>0,Me=_.dispersion>0,Ae=_.retroreflectivity>0,re=_.iridescence>0,Le=_.sheen>0,Ie=_.transmission>0,ye=Q&&!!_.anisotropyMap,I=O&&!!_.clearcoatMap,T=O&&!!_.clearcoatNormalMap,J=O&&!!_.clearcoatRoughnessMap,fe=xe&&!!_.diffuseRoughnessMap,le=re&&!!_.iridescenceMap,ve=re&&!!_.iridescenceThicknessMap,Te=Le&&!!_.sheenColorMap,ue=Le&&!!_.sheenRoughnessMap,be=!!_.specularMap,De=!!_.specularColorMap,Y=!!_.specularIntensityMap,we=Ie&&!!_.transmissionMap,ge=Ie&&!!_.thicknessMap,Ne=!!_.gradientMap,Fe=!!_.alphaMap,Ue=_.alphaTest>0,Ye=!!_.alphaHash,rt=!!_.extensions,Oe=ti;_.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Oe=i.toneMapping);let Je=se?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,it={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:ce,fragmentShader:ee,defines:_.defines,customVertexShaderID:ie,customFragmentShaderID:Ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:X,batchingColor:X&&F._colorsTexture!==null,instancing:M,instancingColor:M&&F.instanceColor!==null,instancingMorph:M&&F.morphTexture!==null,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Z,matcap:me,envMap:Ee,envMapMode:Ee&&N.mapping,envMapPMREM:se,envMapMaxLod:se?Je.length-1:null,envMapSize:se?Je[0].width:null,aoMap:_e,lightMap:w,bumpMap:$,normalMap:oe,displacementMap:k,emissiveMap:V,normalMapObjectSpace:oe&&_.normalMapType===Yu,normalMapTangentSpace:oe&&_.normalMapType===Ta,packedNormalMap:oe&&_.normalMapType===Ta&&lx(_.normalMap.format),metalnessMap:ae,roughnessMap:K,anisotropy:Q,anisotropyMap:ye,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:J,diffuseRoughness:xe,diffuseRoughnessMap:fe,dispersion:Me,retroreflection:Ae,iridescence:re,iridescenceMap:le,iridescenceThicknessMap:ve,sheen:Le,sheenColorMap:Te,sheenRoughnessMap:ue,specularMap:be,specularColorMap:De,specularIntensityMap:Y,transmission:Ie,transmissionMap:we,thicknessMap:ge,gradientMap:Ne,opaque:_.transparent===!1&&_.blending===ir&&_.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Ue,alphaHash:Ye,combine:_.combine,mapUv:Z&&p(_.map.channel),aoMapUv:_e&&p(_.aoMap.channel),lightMapUv:w&&p(_.lightMap.channel),bumpMapUv:$&&p(_.bumpMap.channel),normalMapUv:oe&&p(_.normalMap.channel),displacementMapUv:k&&p(_.displacementMap.channel),emissiveMapUv:V&&p(_.emissiveMap.channel),metalnessMapUv:ae&&p(_.metalnessMap.channel),roughnessMapUv:K&&p(_.roughnessMap.channel),anisotropyMapUv:ye&&p(_.anisotropyMap.channel),clearcoatMapUv:I&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:le&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ue&&p(_.sheenRoughnessMap.channel),specularMapUv:be&&p(_.specularMap.channel),specularColorMapUv:De&&p(_.specularColorMap.channel),specularIntensityMapUv:Y&&p(_.specularIntensityMap.channel),transmissionMapUv:we&&p(_.transmissionMap.channel),thicknessMapUv:ge&&p(_.thicknessMap.channel),alphaMapUv:Fe&&p(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(oe||Q),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!C.attributes.uv&&(Z||Fe),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&oe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Re,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ne,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Z&&_.map.isVideoTexture===!0&&ct.getTransfer(_.map.colorSpace)===dt,decodeVideoTextureEmissive:V&&_.emissiveMap.isVideoTexture===!0&&ct.getTransfer(_.emissiveMap.colorSpace)===dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Tn,flipSided:_.side===$t,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:rt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&_.extensions.multiDraw===!0||X)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it}function u(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)S.push(L),S.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(g(S,_),m(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function g(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let S=d[_.type],L;if(S){let P=ii[S];L=yi.clone(P.uniforms)}else L=_.uniforms;return L}function v(_,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new ax(i,S,_,s),l.push(L),h.set(S,L)),L}function x(_){if(--_.usedTimes===0){let S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function A(){o.dispose()}return{getParameters:b,getProgramCacheKey:u,getUniforms:y,acquireProgram:v,releaseProgram:x,releaseShaderCache:E,programs:l,dispose:A}}function hx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ux(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Lf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ff(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,b,u,g,m){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:p,material:b,materialVariant:a(d),groupOrder:u,renderOrder:d.renderOrder,z:g,group:m},i[e]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=b,y.materialVariant=a(d),y.groupOrder=u,y.renderOrder=d.renderOrder,y.z=g,y.group=m),e++,y}function c(d,p,b,u,g,m,y){y.reversedDepth===!0&&(g=-g);let v=o(d,p,b,u,g,m);b.transmission>0?n.push(v):b.transparent===!0?s.push(v):t.push(v)}function l(d,p,b,u,g,m){let y=o(d,p,b,u,g,m);b.transmission>0?n.unshift(y):b.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,p){t.length>1&&t.sort(d||ux),n.length>1&&n.sort(p||Lf),s.length>1&&s.sort(p||Lf)}function f(){for(let d=e,p=i.length;d<p;d++){let b=i[d];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function fx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ff,i.set(n,[a])):s>=r.length?(a=new Ff,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function dx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new Ve};break;case"SpotLight":t={position:new j,direction:new j,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function px(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var mx=0;function gx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bx(i){let e=new dx,t=px(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new j);let s=new j,r=new at,a=new at;function o(l){let h=0,f=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let p=0,b=0,u=0,g=0,m=0,y=0,v=0,x=0,E=0,A=0,_=0,S=0,L=0,P=0;l.sort(gx);for(let D=0,R=l.length;D<R;D++){let C=l[D],z=C.color,W=C.intensity,N=C.distance,H=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Wi?H=C.shadow.map.texture:H=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=z.r*W,f+=z.g*W,d+=z.b*W;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],W);P++}else if(C.isSunLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,q=t.get(C);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[b]=q,n.sunShadowMap[b]=H;let ne=B.getViewportCount();for(let ce=0;ce<ne;ce++)n.sunShadowMatrix[u+ce]=B.getMatrix(ce),n.sunShadowCascade[u+ce]=B._cascadeData[ce];u+=ne,b++}n.sun[p]=G,p++}else if(C.isDirectionalLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,q=t.get(C);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=C.shadow.matrix,E++}n.directional[g]=G,g++}else if(C.isSpotLight){let G=e.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(z).multiplyScalar(W),G.distance=N,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[y]=G;let B=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,B.updateMatrices(C),C.castShadow&&L++),n.spotLightMatrix[y]=B.matrix,C.castShadow){let q=t.get(C);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.spotShadow[y]=q,n.spotShadowMap[y]=H,_++}y++}else if(C.isRectAreaLight){let G=e.get(C);G.color.copy(z).multiplyScalar(W),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[v]=G,v++}else if(C.isPointLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let B=C.shadow,q=t.get(C);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=C.shadow.matrix,A++}n.point[m]=G,m++}else if(C.isHemisphereLight){let G=e.get(C);G.skyColor.copy(C.color).multiplyScalar(W),G.groundColor.copy(C.groundColor).multiplyScalar(W),n.hemi[x]=G,x++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let F=n.hash;(F.sunLength!==p||F.directionalLength!==g||F.pointLength!==m||F.spotLength!==y||F.rectAreaLength!==v||F.hemiLength!==x||F.numSunShadows!==b||F.numDirectionalShadows!==E||F.numPointShadows!==A||F.numSpotShadows!==_||F.numSpotMaps!==S||F.numLightProbes!==P)&&(n.sun.length=p,n.directional.length=g,n.spot.length=y,n.rectArea.length=v,n.point.length=m,n.hemi.length=x,n.sunShadow.length=b,n.sunShadowMap.length=b,n.sunShadowMatrix.length=u,n.sunShadowCascade.length=u,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=P,F.sunLength=p,F.directionalLength=g,F.pointLength=m,F.spotLength=y,F.rectAreaLength=v,F.hemiLength=x,F.numSunShadows=b,F.numDirectionalShadows=E,F.numPointShadows=A,F.numSpotShadows=_,F.numSpotMaps=S,F.numLightProbes=P,n.version=mx++)}function c(l,h){let f=0,d=0,p=0,b=0,u=0,g=0,m=h.matrixWorldInverse;for(let y=0,v=l.length;y<v;y++){let x=l[y];if(x.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(m),f++}else if(x.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(x.isSpotLight){let E=n.spot[b];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),b++}else if(x.isRectAreaLight){let E=n.rectArea[u];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),u++}else if(x.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function Nf(i){let e=new bx(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function xx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Nf(i),e.set(s,[o])):r>=a.length?(o=new Nf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var _x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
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
}`,yx=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],Mx=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Uf=new at,Aa=new j,z0=new j;function Sx(i,e,t){let n=new Ni,s=new Pe,r=new Pe,a=new At,o=new Qs,c=new Wo,l={},h=t.maxTextureSize,f={[Gi]:$t,[$t]:Gi,[Tn]:Tn},d=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:_x,fragmentShader:vx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let b=new ot;b.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let u=new gt(b,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let m=this.type;this.render=function(A,_,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Tu&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),D=i.state;D.setBlending(_i),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let R=m!==this.type;R&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(z=>z.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,z=A.length;C<z;C++){let W=A[C],N=W.shadow;if(N===void 0){Ze("WebGLShadowMap:",W,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let H=N.getFrameExtents();s.multiply(H),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,N.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=G,N.map===null||R===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===nr){if(W.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new kt(s.x,s.y,{format:Wi,type:Qt,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),N.map.texture.name=W.name+".shadowMap",N.map.depthTexture=new gi(s.x,s.y,Ln),N.map.depthTexture.name=W.name+".shadowMapDepth",N.map.depthTexture.format=pi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=qt,N.map.depthTexture.magFilter=qt}else W.isPointLight?(N.map=new Ca(s.x),N.map.depthTexture=new Wr(s.x,qn)):(N.map=new kt(s.x,s.y),N.map.depthTexture=new gi(s.x,s.y,qn)),N.map.depthTexture.name=W.name+".shadowMap",N.map.depthTexture.format=pi,this.type===ls?(N.map.depthTexture.compareFunction=G?M0:y0,N.map.depthTexture.minFilter=Lt,N.map.depthTexture.magFilter=Lt):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=qt,N.map.depthTexture.magFilter=qt);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let B=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();W.isPointLight!==!0&&N.updateMatrices(W,S);let q=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let ne=0;ne<B;ne++){let ce=N.getCamera(ne);if(W.isPointLight){let ee=N.camera,ie=N.matrix,Ce=W.distance||ee.far;Ce!==ee.far&&(ee.far=Ce,ee.updateProjectionMatrix()),Aa.setFromMatrixPosition(W.matrixWorld),ee.position.copy(Aa),z0.copy(ee.position),z0.add(yx[ne]),ee.up.copy(Mx[ne]),ee.lookAt(z0),ee.updateMatrixWorld(),ie.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Uf.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Uf,ee.coordinateSystem,ee.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(N.map),i.clear());let ee=N.getViewport(ne);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),D.viewport(a)}n=N.getFrustum(ne),x(_,S,ce,W,q,this.type)}N.isPointLightShadow!==!0&&this.type===nr&&y(N,S),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(L,P,F)};function y(A,_){let S=e.update(u);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new kt(s.x,s.y,{format:Wi,type:Qt}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(_,null,S,d,u,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(_,null,S,p,u,null)}function v(A,_,S,L){let P=null,F=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)P=F;else if(P=S.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=P.uuid,R=_.uuid,C=l[D];C===void 0&&(C={},l[D]=C);let z=C[R];z===void 0&&(z=P.clone(),C[R]=z,_.addEventListener("dispose",E)),P=z}if(P.visible=_.visible,P.wireframe=_.wireframe,L===nr?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:f[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let D=i.properties.get(P);D.light=S}return P}function x(A,_,S,L,P,F){if(A.visible===!1)return;if(A.layers.test(P)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&F===nr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let C=e.update(A),z=A.material;if(Array.isArray(z)){let W=C.groups;for(let N=0,H=W.length;N<H;N++){let G=W[N],B=z[G.materialIndex];if(B&&B.visible){let q=v(A,B,L,F);A.onBeforeShadow(i,A,_,S,C,q,G),i.renderBufferDirect(S,null,C,q,A,G),A.onAfterShadow(i,A,_,S,C,q,G)}}}else if(z.visible){let W=v(A,z,L,F);A.onBeforeShadow(i,A,_,S,C,W,null),i.renderBufferDirect(S,null,C,W,A,null),A.onAfterShadow(i,A,_,S,C,W,null)}}let R=A.children;for(let C=0,z=R.length;C<z;C++)x(R[C],_,S,L,P,F)}function E(A){A.target.removeEventListener("dispose",E);for(let S in l){let L=l[S],P=A.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function wx(i,e){function t(){let Y=!1,we=new At,ge=null,Ne=new At(0,0,0,0);return{setMask:function(Fe){ge!==Fe&&!Y&&(i.colorMask(Fe,Fe,Fe,Fe),ge=Fe)},setLocked:function(Fe){Y=Fe},setClear:function(Fe,Ue,Ye,rt,Oe){Oe===!0&&(Fe*=rt,Ue*=rt,Ye*=rt),we.set(Fe,Ue,Ye,rt),Ne.equals(we)===!1&&(i.clearColor(Fe,Ue,Ye,rt),Ne.copy(we))},reset:function(){Y=!1,ge=null,Ne.set(-1,0,0,0)}}}function n(){let Y=!1,we=!1,ge=null,Ne=null,Fe=null;return{setReversed:function(Ue){if(we!==Ue){let Ye=e.get("EXT_clip_control");Ue?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),we=Ue;let rt=Fe;Fe=null,this.setClear(rt)}},getReversed:function(){return we},setTest:function(Ue){Ue?Re(i.DEPTH_TEST):M(i.DEPTH_TEST)},setMask:function(Ue){ge!==Ue&&!Y&&(i.depthMask(Ue),ge=Ue)},setFunc:function(Ue){if(we&&(Ue=af[Ue]),Ne!==Ue){switch(Ue){case Mo:i.depthFunc(i.NEVER);break;case So:i.depthFunc(i.ALWAYS);break;case wo:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case Eo:i.depthFunc(i.GEQUAL);break;case Ao:i.depthFunc(i.GREATER);break;case Ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=Ue}},setLocked:function(Ue){Y=Ue},setClear:function(Ue){Fe!==Ue&&(Fe=Ue,we&&(Ue=1-Ue),i.clearDepth(Ue))},reset:function(){Y=!1,ge=null,Ne=null,Fe=null,we=!1}}}function s(){let Y=!1,we=null,ge=null,Ne=null,Fe=null,Ue=null,Ye=null,rt=null,Oe=null;return{setTest:function(Je){Y||(Je?Re(i.STENCIL_TEST):M(i.STENCIL_TEST))},setMask:function(Je){we!==Je&&!Y&&(i.stencilMask(Je),we=Je)},setFunc:function(Je,it,ze){(ge!==Je||Ne!==it||Fe!==ze)&&(i.stencilFunc(Je,it,ze),ge=Je,Ne=it,Fe=ze)},setOp:function(Je,it,ze){(Ue!==Je||Ye!==it||rt!==ze)&&(i.stencilOp(Je,it,ze),Ue=Je,Ye=it,rt=ze)},setLocked:function(Je){Y=Je},setClear:function(Je){Oe!==Je&&(i.clearStencil(Je),Oe=Je)},reset:function(){Y=!1,we=null,ge=null,Ne=null,Fe=null,Ue=null,Ye=null,rt=null,Oe=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},f={},d={},p=new WeakMap,b=[],u=null,g=!1,m=null,y=null,v=null,x=null,E=null,A=null,_=null,S=new Ve(0,0,0),L=0,P=!1,F=null,D=null,R=null,C=null,z=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,H=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),N=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),N=H>=2);let B=null,q={},ne=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),ee=new At().fromArray(ne),ie=new At().fromArray(ce);function Ce(Y,we,ge,Ne){let Fe=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(Y,Ue),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<ge;Ye++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(we+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return Ue}let pe={};pe[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Re(i.DEPTH_TEST),a.setFunc(Os),$(!1),oe(l0),Re(i.CULL_FACE),_e(_i);function Re(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function M(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function X(Y,we){return d[Y]!==we?(i.bindFramebuffer(Y,we),d[Y]=we,Y===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=we),Y===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=we),!0):!1}function Z(Y,we){let ge=b,Ne=!1;if(Y){ge=p.get(we),ge===void 0&&(ge=[],p.set(we,ge));let Fe=Y.textures;if(ge.length!==Fe.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,Ye=Fe.length;Ue<Ye;Ue++)ge[Ue]=i.COLOR_ATTACHMENT0+Ue;ge.length=Fe.length,Ne=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(ge)}function me(Y){return u!==Y?(i.useProgram(Y),u=Y,!0):!1}let Ee={[cs]:i.FUNC_ADD,[Au]:i.FUNC_SUBTRACT,[Ru]:i.FUNC_REVERSE_SUBTRACT};Ee[Cu]=i.MIN,Ee[Pu]=i.MAX;let se={[Iu]:i.ZERO,[Du]:i.ONE,[Lu]:i.SRC_COLOR,[u0]:i.SRC_ALPHA,[Bu]:i.SRC_ALPHA_SATURATE,[Ou]:i.DST_COLOR,[Nu]:i.DST_ALPHA,[Fu]:i.ONE_MINUS_SRC_COLOR,[f0]:i.ONE_MINUS_SRC_ALPHA,[ku]:i.ONE_MINUS_DST_COLOR,[Uu]:i.ONE_MINUS_DST_ALPHA,[zu]:i.CONSTANT_COLOR,[Hu]:i.ONE_MINUS_CONSTANT_COLOR,[Gu]:i.CONSTANT_ALPHA,[Vu]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(Y,we,ge,Ne,Fe,Ue,Ye,rt,Oe,Je){if(Y===_i){g===!0&&(M(i.BLEND),g=!1);return}if(g===!1&&(Re(i.BLEND),g=!0),Y!==Eu){if(Y!==m||Je!==P){if((y!==cs||E!==cs)&&(i.blendEquation(i.FUNC_ADD),y=cs,E=cs),Je)switch(Y){case ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vi:i.blendFunc(i.ONE,i.ONE);break;case c0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case h0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",Y);break}else switch(Y){case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case c0:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case h0:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",Y);break}v=null,x=null,A=null,_=null,S.set(0,0,0),L=0,m=Y,P=Je}return}Fe=Fe||we,Ue=Ue||ge,Ye=Ye||Ne,(we!==y||Fe!==E)&&(i.blendEquationSeparate(Ee[we],Ee[Fe]),y=we,E=Fe),(ge!==v||Ne!==x||Ue!==A||Ye!==_)&&(i.blendFuncSeparate(se[ge],se[Ne],se[Ue],se[Ye]),v=ge,x=Ne,A=Ue,_=Ye),(rt.equals(S)===!1||Oe!==L)&&(i.blendColor(rt.r,rt.g,rt.b,Oe),S.copy(rt),L=Oe),m=Y,P=!1}function w(Y,we){Y.side===Tn?M(i.CULL_FACE):Re(i.CULL_FACE);let ge=Y.side===$t;we&&(ge=!ge),$(ge),Y.blending===ir&&Y.transparent===!1?_e(_i):_e(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Ne=Y.stencilWrite;o.setTest(Ne),Ne&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),V(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):M(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(Y){F!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),F=Y)}function oe(Y){Y!==Su?(Re(i.CULL_FACE),Y!==D&&(Y===l0?i.cullFace(i.BACK):Y===wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):M(i.CULL_FACE),D=Y}function k(Y){Y!==R&&(N&&i.lineWidth(Y),R=Y)}function V(Y,we,ge){Y?(Re(i.POLYGON_OFFSET_FILL),(C!==we||z!==ge)&&(C=we,z=ge,a.getReversed()&&(we=-we,ge=-ge),i.polygonOffset(we,ge))):M(i.POLYGON_OFFSET_FILL)}function ae(Y){Y?Re(i.SCISSOR_TEST):M(i.SCISSOR_TEST)}function K(Y){Y===void 0&&(Y=i.TEXTURE0+W-1),B!==Y&&(i.activeTexture(Y),B=Y)}function Q(Y,we,ge){ge===void 0&&(B===null?ge=i.TEXTURE0+W-1:ge=B);let Ne=q[ge];Ne===void 0&&(Ne={type:void 0,texture:void 0},q[ge]=Ne),(Ne.type!==Y||Ne.texture!==we)&&(B!==ge&&(i.activeTexture(ge),B=ge),i.bindTexture(Y,we||pe[Y]),Ne.type=Y,Ne.texture=we)}function O(){let Y=q[B];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function xe(){try{i.compressedTexImage2D(...arguments)}catch(Y){Qe("WebGLState:",Y)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(Y){Qe("WebGLState:",Y)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(Y){Qe("WebGLState:",Y)}}function re(){try{i.texSubImage3D(...arguments)}catch(Y){Qe("WebGLState:",Y)}}function Le(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){Qe("WebGLState:",Y)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){Qe("WebGLState:",Y)}}function ye(){try{i.texStorage2D(...arguments)}catch(Y){Qe("WebGLState:",Y)}}function I(){try{i.texStorage3D(...arguments)}catch(Y){Qe("WebGLState:",Y)}}function T(){try{i.texImage2D(...arguments)}catch(Y){Qe("WebGLState:",Y)}}function J(){try{i.texImage3D(...arguments)}catch(Y){Qe("WebGLState:",Y)}}function fe(Y){return f[Y]!==void 0?f[Y]:i.getParameter(Y)}function le(Y,we){f[Y]!==we&&(i.pixelStorei(Y,we),f[Y]=we)}function ve(Y){ee.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),ee.copy(Y))}function Te(Y){ie.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),ie.copy(Y))}function ue(Y,we){let ge=l.get(we);ge===void 0&&(ge=new WeakMap,l.set(we,ge));let Ne=ge.get(Y);Ne===void 0&&(Ne=i.getUniformBlockIndex(we,Y.name),i.uniformBlockBinding(we,Ne,Ne),ge.set(Y,Ne))}function be(Y,we,ge){let Fe=l.get(we).get(Y);c[Fe]!==ge&&(i.bindBufferBase(i.UNIFORM_BUFFER,Fe,ge),c[Fe]=ge)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},B=null,q={},d={},c={},p=new WeakMap,b=[],u=null,g=!1,m=null,y=null,v=null,x=null,E=null,A=null,_=null,S=new Ve(0,0,0),L=0,P=!1,F=null,D=null,R=null,C=null,z=null,ee.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Re,disable:M,bindFramebuffer:X,drawBuffers:Z,useProgram:me,setBlending:_e,setMaterial:w,setFlipSided:$,setCullFace:oe,setLineWidth:k,setPolygonOffset:V,setScissorTest:ae,activeTexture:K,bindTexture:Q,unbindTexture:O,compressedTexImage2D:xe,compressedTexImage3D:Me,texImage2D:T,texImage3D:J,pixelStorei:le,getParameter:fe,updateUBOMapping:ue,uniformBlockBinding:be,texStorage2D:ye,texStorage3D:I,texSubImage2D:Ae,texSubImage3D:re,compressedTexSubImage2D:Le,compressedTexSubImage3D:Ie,scissor:ve,viewport:Te,reset:De}}function Tx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,h=new WeakMap,f=new Set,d,p=new WeakMap,b=new Set,u=new FinalizationRegistry(I=>b.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,T){return g?new OffscreenCanvas(I,T):Bs("canvas")}function y(I,T,J){let fe=1,le=ye(I);if((le.width>J||le.height>J)&&(fe=J/Math.max(le.width,le.height)),fe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ve=Math.floor(fe*le.width),Te=Math.floor(fe*le.height);d===void 0&&(d=m(ve,Te));let ue=T?m(ve,Te):d;return ue.width=ve,ue.height=Te,ue.getContext("2d").drawImage(I,0,0,ve,Te),Ze("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ve+"x"+Te+")."),ue}else return"data"in I&&Ze("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),I;return I}function v(I){return I.generateMipmaps}function x(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(I,T,J,fe,le,ve=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Te;fe&&(Te=e.get("EXT_texture_norm16"),Te||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=T;if(T===i.RED&&(J===i.FLOAT&&(ue=i.R32F),J===i.HALF_FLOAT&&(ue=i.R16F),J===i.UNSIGNED_BYTE&&(ue=i.R8),J===i.UNSIGNED_SHORT&&Te&&(ue=Te.R16_EXT),J===i.SHORT&&Te&&(ue=Te.R16_SNORM_EXT)),T===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.R8UI),J===i.UNSIGNED_SHORT&&(ue=i.R16UI),J===i.UNSIGNED_INT&&(ue=i.R32UI),J===i.BYTE&&(ue=i.R8I),J===i.SHORT&&(ue=i.R16I),J===i.INT&&(ue=i.R32I)),T===i.RG&&(J===i.FLOAT&&(ue=i.RG32F),J===i.HALF_FLOAT&&(ue=i.RG16F),J===i.UNSIGNED_BYTE&&(ue=i.RG8),J===i.UNSIGNED_SHORT&&Te&&(ue=Te.RG16_EXT),J===i.SHORT&&Te&&(ue=Te.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RG8UI),J===i.UNSIGNED_SHORT&&(ue=i.RG16UI),J===i.UNSIGNED_INT&&(ue=i.RG32UI),J===i.BYTE&&(ue=i.RG8I),J===i.SHORT&&(ue=i.RG16I),J===i.INT&&(ue=i.RG32I)),T===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),J===i.UNSIGNED_INT&&(ue=i.RGB32UI),J===i.BYTE&&(ue=i.RGB8I),J===i.SHORT&&(ue=i.RGB16I),J===i.INT&&(ue=i.RGB32I)),T===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),J===i.UNSIGNED_INT&&(ue=i.RGBA32UI),J===i.BYTE&&(ue=i.RGBA8I),J===i.SHORT&&(ue=i.RGBA16I),J===i.INT&&(ue=i.RGBA32I)),T===i.RGB&&(J===i.UNSIGNED_SHORT&&Te&&(ue=Te.RGB16_EXT),J===i.SHORT&&Te&&(ue=Te.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),T===i.RGBA){let be=ve?Ur:ct.getTransfer(le);J===i.FLOAT&&(ue=i.RGBA32F),J===i.HALF_FLOAT&&(ue=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ue=be===dt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Te&&(ue=Te.RGBA16_EXT),J===i.SHORT&&Te&&(ue=Te.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function _(I,T){let J;return I?T===null||T===qn||T===fs?J=i.DEPTH24_STENCIL8:T===Ln?J=i.DEPTH32F_STENCIL8:T===rr&&(J=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qn||T===fs?J=i.DEPTH_COMPONENT24:T===Ln?J=i.DEPTH_COMPONENT32F:T===rr&&(J=i.DEPTH_COMPONENT16),J}function S(I,T){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==qt&&I.minFilter!==Lt?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function L(I){let T=new WeakRef(I);n.get(I).__ref=T,b.add(T),u.register(I,T,T)}function P(I){let T=n.get(I).__ref;T!==void 0&&(b.delete(T),u.unregister(T))}function F(I){R(I.target)}function D(I){C(I.target)}function R(I){I.removeEventListener("dispose",F),P(I),W(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function C(I){I.removeEventListener("dispose",D),P(I),H(I)}function z(){for(let I of b){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):R(T))}b.clear(),f.clear()}function W(I){let T=n.get(I);if(T.__webglInit===void 0)return;let J=I.source,fe=p.get(J);if(fe){let le=fe[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&N(I),Object.keys(fe).length===0&&p.delete(J)}n.remove(I)}function N(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let J=I.source,fe=p.get(J);delete fe[T.__cacheKey],a.memory.textures--}function H(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let J=I.depthTexture;if(J&&J.renderTarget===I&&R(J),I.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let ve=0;ve<T.__webglFramebuffer[le].length;ve++)i.deleteFramebuffer(T.__webglFramebuffer[le][ve]);else i.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)i.deleteFramebuffer(T.__webglFramebuffer[le]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let fe=I.textures;for(let le=0,ve=fe.length;le<ve;le++){let Te=n.get(fe[le]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(fe[le])}n.remove(I)}let G=0;function B(){G=0}function q(){return G}function ne(I){G=I}function ce(){let I=G;return I>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,I}function ee(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ie(I,T){let J=n.get(I);if(I.isVideoTexture&&Le(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&J.__version!==I.version){let fe=I.image;if(fe===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{w(J,I,T);return}}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+T)}function Ce(I,T){let J=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){w(J,I,T);return}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+T)}function pe(I,T){let J=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){w(J,I,T);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+T)}function Re(I,T){let J=n.get(I);if(I.version>0&&J.__version!==I.version){$(J,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+T)}let M={[Li]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[Co]:i.MIRRORED_REPEAT},X={[qt]:i.NEAREST,[Xu]:i.NEAREST_MIPMAP_NEAREST,[xa]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[al]:i.LINEAR_MIPMAP_NEAREST,[dn]:i.LINEAR_MIPMAP_LINEAR},Z={[Ju]:i.NEVER,[S0]:i.ALWAYS,[Zu]:i.LESS,[y0]:i.LEQUAL,[$u]:i.EQUAL,[M0]:i.GEQUAL,[Qu]:i.GREATER,[ef]:i.NOTEQUAL};function me(I,T){if(T.type===Ln&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Lt||T.magFilter===al||T.magFilter===xa||T.magFilter===dn||T.minFilter===Lt||T.minFilter===al||T.minFilter===xa||T.minFilter===dn)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,M[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,M[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,M[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,X[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,X[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Z[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===qt||T.minFilter!==xa&&T.minFilter!==dn||T.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ee(I,T){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",F),L(T));let fe=T.source,le=p.get(fe);le===void 0&&(le={},p.set(fe,le));let ve=ee(T);if(ve!==I.__cacheKey){le[ve]===void 0&&(le[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),le[ve].usedTimes++;let Te=le[I.__cacheKey];Te!==void 0&&(le[I.__cacheKey].usedTimes--,Te.usedTimes===0&&N(T)),I.__cacheKey=ve,I.__webglTexture=le[ve].texture}return J}function se(I,T,J){return Math.floor(Math.floor(I/J)/T)}function _e(I,T,J,fe){let ve=I.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,J,fe,T.data);else{ve.sort((Y,we)=>Y.start-we.start);let Te=0;for(let Y=1;Y<ve.length;Y++){let we=ve[Te],ge=ve[Y],Ne=we.start+we.count,Fe=se(ge.start,T.width,4),Ue=se(we.start,T.width,4);ge.start<=Ne+1&&Fe===Ue&&se(ge.start+ge.count-1,T.width,4)===Fe?we.count=Math.max(we.count,ge.start+ge.count-we.start):(++Te,ve[Te]=ge)}ve.length=Te+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),be=t.getParameter(i.UNPACK_SKIP_PIXELS),De=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Y=0,we=ve.length;Y<we;Y++){let ge=ve[Y],Ne=Math.floor(ge.start/4),Fe=Math.ceil(ge.count/4),Ue=Ne%T.width,Ye=Math.floor(Ne/T.width),rt=Fe,Oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,Ue,Ye,rt,Oe,J,fe,T.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function w(I,T,J){let fe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(fe=i.TEXTURE_3D);let le=Ee(I,T),ve=T.source;t.bindTexture(fe,I.__webglTexture,i.TEXTURE0+J);let Te=n.get(ve);if(ve.version!==Te.__version||le===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Oe=ct.getPrimaries(ct.workingColorSpace),Je=T.colorSpace===Xn?null:ct.getPrimaries(T.colorSpace),it=T.colorSpace===Xn||Oe===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let be=y(T.image,!1,s.maxTextureSize);be=Ie(T,be);let De=r.convert(T.format,T.colorSpace),Y=r.convert(T.type),we=A(T.internalFormat,De,Y,T.normalized,T.colorSpace,T.isVideoTexture);me(fe,T);let ge,Ne=T.mipmaps,Fe=T.isVideoTexture!==!0,Ue=Te.__version===void 0||le===!0,Ye=ve.dataReady,rt=S(T,be);if(T.isDepthTexture)we=_(T.format===vi,T.type),Ue&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,we,be.width,be.height):t.texImage2D(i.TEXTURE_2D,0,we,be.width,be.height,0,De,Y,null));else if(T.isDataTexture)if(Ne.length>0){Fe&&Ue&&t.texStorage2D(i.TEXTURE_2D,rt,we,Ne[0].width,Ne[0].height);for(let Oe=0,Je=Ne.length;Oe<Je;Oe++)ge=Ne[Oe],Fe?Ye&&t.texSubImage2D(i.TEXTURE_2D,Oe,0,0,ge.width,ge.height,De,Y,ge.data):t.texImage2D(i.TEXTURE_2D,Oe,we,ge.width,ge.height,0,De,Y,ge.data);T.generateMipmaps=!1}else Fe?(Ue&&t.texStorage2D(i.TEXTURE_2D,rt,we,be.width,be.height),Ye&&_e(T,be,De,Y)):t.texImage2D(i.TEXTURE_2D,0,we,be.width,be.height,0,De,Y,be.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Fe&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,we,Ne[0].width,Ne[0].height,be.depth);for(let Oe=0,Je=Ne.length;Oe<Je;Oe++)if(ge=Ne[Oe],T.format!==en)if(De!==null)if(Fe){if(Ye)if(T.layerUpdates.size>0){let it=L0(ge.width,ge.height,T.format,T.type);for(let ze of T.layerUpdates){let vt=ge.data.subarray(ze*it/ge.data.BYTES_PER_ELEMENT,(ze+1)*it/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Oe,0,0,ze,ge.width,ge.height,1,De,vt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Oe,0,0,0,ge.width,ge.height,be.depth,De,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Oe,we,ge.width,ge.height,be.depth,0,ge.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Oe,0,0,0,ge.width,ge.height,be.depth,De,Y,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Oe,we,ge.width,ge.height,be.depth,0,De,Y,ge.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Fe&&Ue&&t.texStorage2D(i.TEXTURE_2D,rt,we,Ne[0].width,Ne[0].height);for(let Oe=0,Je=Ne.length;Oe<Je;Oe++)ge=Ne[Oe],T.format!==en?De!==null?Fe?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,Oe,0,0,ge.width,ge.height,De,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,Oe,we,ge.width,ge.height,0,ge.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?Ye&&t.texSubImage2D(i.TEXTURE_2D,Oe,0,0,ge.width,ge.height,De,Y,ge.data):t.texImage2D(i.TEXTURE_2D,Oe,we,ge.width,ge.height,0,De,Y,ge.data)}else if(T.isDataArrayTexture)if(Fe){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,we,be.width,be.height,be.depth),Ye)if(T.layerUpdates.size>0){let Oe=L0(be.width,be.height,T.format,T.type);for(let Je of T.layerUpdates){let it=be.data.subarray(Je*Oe/be.data.BYTES_PER_ELEMENT,(Je+1)*Oe/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,be.width,be.height,1,De,Y,it)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,De,Y,be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,be.width,be.height,be.depth,0,De,Y,be.data);else if(T.isData3DTexture)Fe?(Ue&&t.texStorage3D(i.TEXTURE_3D,rt,we,be.width,be.height,be.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,De,Y,be.data)):t.texImage3D(i.TEXTURE_3D,0,we,be.width,be.height,be.depth,0,De,Y,be.data);else if(T.isFramebufferTexture){if(Ue)if(Fe)t.texStorage2D(i.TEXTURE_2D,rt,we,be.width,be.height);else{let Oe=be.width,Je=be.height;for(let it=0;it<rt;it++)t.texImage2D(i.TEXTURE_2D,it,we,Oe,Je,0,De,Y,null),Oe>>=1,Je>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Oe=i.canvas;if(Oe.hasAttribute("layoutsubtree")||Oe.setAttribute("layoutsubtree","true"),be.parentNode!==Oe){Oe.appendChild(be),f.add(T),Oe.onpaint=Je=>{let it=Je.changedElements;for(let ze of f)it.includes(ze.image)&&(ze.needsUpdate=!0)},Oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,be);else{let it=i.RGBA,ze=i.RGBA,vt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,it,ze,vt,be)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Fe&&Ue){let Oe=ye(Ne[0]);t.texStorage2D(i.TEXTURE_2D,rt,we,Oe.width,Oe.height)}for(let Oe=0,Je=Ne.length;Oe<Je;Oe++)ge=Ne[Oe],Fe?Ye&&t.texSubImage2D(i.TEXTURE_2D,Oe,0,0,De,Y,ge):t.texImage2D(i.TEXTURE_2D,Oe,we,De,Y,ge);T.generateMipmaps=!1}else if(Fe){if(Ue){let Oe=ye(be);t.texStorage2D(i.TEXTURE_2D,rt,we,Oe.width,Oe.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,Y,be)}else t.texImage2D(i.TEXTURE_2D,0,we,De,Y,be);v(T)&&T.mipmapsAutoUpdate===!0&&x(fe),Te.__version=ve.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function $(I,T,J){if(T.image.length!==6)return;let fe=Ee(I,T),le=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+J);let ve=n.get(le);if(le.version!==ve.__version||fe===!0){t.activeTexture(i.TEXTURE0+J);let Te=ct.getPrimaries(ct.workingColorSpace),ue=T.colorSpace===Xn?null:ct.getPrimaries(T.colorSpace),be=T.colorSpace===Xn||Te===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let De=T.isCompressedTexture||T.image[0].isCompressedTexture,Y=T.image[0]&&T.image[0].isDataTexture,we=[];for(let ze=0;ze<6;ze++)!De&&!Y?we[ze]=y(T.image[ze],!0,s.maxCubemapSize):we[ze]=Y?T.image[ze].image:T.image[ze],we[ze]=Ie(T,we[ze]);let ge=we[0],Ne=r.convert(T.format,T.colorSpace),Fe=r.convert(T.type),Ue=A(T.internalFormat,Ne,Fe,T.normalized,T.colorSpace),Ye=T.isVideoTexture!==!0,rt=ve.__version===void 0||fe===!0,Oe=le.dataReady,Je=S(T,ge);me(i.TEXTURE_CUBE_MAP,T);let it;if(T.isDepthTexture){if(Ue=_(T.format===vi,T.type),rt)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ue,ge.width,ge.height);else for(let ze=0;ze<6;ze++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Ue,ge.width,ge.height,0,Ne,Fe,null)}else if(De){Ye&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Ue,ge.width,ge.height);for(let ze=0;ze<6;ze++){it=we[ze].mipmaps;for(let vt=0;vt<it.length;vt++){let Gt=it[vt];T.format!==en?Ne!==null?Ye?Oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,vt,0,0,Gt.width,Gt.height,Ne,Gt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,vt,Ue,Gt.width,Gt.height,0,Gt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,vt,0,0,Gt.width,Gt.height,Ne,Fe,Gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,vt,Ue,Gt.width,Gt.height,0,Ne,Fe,Gt.data)}}}else{if(it=T.mipmaps,Ye&&rt){it.length>0&&Je++;let ze=ye(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Ue,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(Y){Ye?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,we[ze].width,we[ze].height,Ne,Fe,we[ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Ue,we[ze].width,we[ze].height,0,Ne,Fe,we[ze].data);for(let vt=0;vt<it.length;vt++){let Ti=it[vt].image[ze].image;Ye?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,vt+1,0,0,Ti.width,Ti.height,Ne,Fe,Ti.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,vt+1,Ue,Ti.width,Ti.height,0,Ne,Fe,Ti.data)}}else{Ye?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Ne,Fe,we[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Ue,Ne,Fe,we[ze]);for(let vt=0;vt<it.length;vt++){let Gt=it[vt];Ye?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,vt+1,0,0,Ne,Fe,Gt.image[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,vt+1,Ue,Ne,Fe,Gt.image[ze])}}}v(T)&&T.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ve.__version=le.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function oe(I,T,J,fe,le,ve){let Te=r.convert(J.format,J.colorSpace),ue=r.convert(J.type),be=A(J.internalFormat,Te,ue,J.normalized,J.colorSpace),De=n.get(T),Y=n.get(J);if(Y.__renderTarget=T,!De.__hasExternalTextures){let we=Math.max(1,T.width>>ve),ge=Math.max(1,T.height>>ve);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ve,be,we,ge,T.depth,0,Te,ue,null):t.texImage2D(le,ve,be,we,ge,0,Te,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),re(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,le,Y.__webglTexture,0,Ae(T)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,le,Y.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function k(I,T,J){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let fe=T.depthTexture,le=fe&&fe.isDepthTexture?fe.type:null,ve=_(T.stencilBuffer,le),Te=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(T),ve,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(T),ve,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ve,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,I)}else{let fe=T.textures;for(let le=0;le<fe.length;le++){let ve=fe[le],Te=r.convert(ve.format,ve.colorSpace),ue=r.convert(ve.type),be=A(ve.internalFormat,Te,ue,ve.normalized,ve.colorSpace);re(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(T),be,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(T),be,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,be,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function V(I,T,J){let fe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(T.depthTexture);le.__renderTarget=T;let ve=fe?T.depthTexture.image[0]:T.depthTexture.image;(!le.__webglTexture||ve.width!==T.width||ve.height!==T.height)&&(ve.width=T.width,ve.height=T.height,T.depthTexture.needsUpdate=!0),fe?Re(T.depthTexture,0):ie(T.depthTexture,0);let Te=le.__webglTexture,ue=Ae(T),be=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,De=T.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===pi)re(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,be,Te,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,De,be,Te,0);else if(T.depthTexture.format===vi)re(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,be,Te,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,De,be,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(I){let T=n.get(I),J=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let fe=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),fe){let le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,fe.removeEventListener("dispose",le)};fe.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=fe}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(J)for(let fe=0;fe<6;fe++)V(T.__webglFramebuffer[fe],I,fe);else I.texture.mipmaps.length>0?V(T.__webglFramebuffer[0],I,0):V(T.__webglFramebuffer,I,0);else if(J){T.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[fe]),T.__webglDepthbuffer[fe]===void 0)T.__webglDepthbuffer[fe]=i.createRenderbuffer(),k(T.__webglDepthbuffer[fe],I,!1);else{let le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ve)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),k(T.__webglDepthbuffer,I,!1);else{let le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function K(I,T,J){let fe=n.get(I);T!==void 0&&oe(fe.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&ae(I)}function Q(I){let T=I.texture,J=n.get(I),fe=n.get(T);I.addEventListener("dispose",D),L(I);let le=I.textures,ve=I.isWebGLCubeRenderTarget===!0,Te=le.length>1;if(Te||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=T.version,a.memory.textures++),ve){J.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0){J.__webglFramebuffer[ue]=[];for(let be=0;be<T.mipmaps.length;be++)J.__webglFramebuffer[ue][be]=i.createFramebuffer()}else J.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(T.mipmaps.length>0){J.__webglFramebuffer=[];for(let ue=0;ue<T.mipmaps.length;ue++)J.__webglFramebuffer[ue]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ue=0,be=le.length;ue<be;ue++){let De=n.get(le[ue]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&re(I)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ue=0;ue<le.length;ue++){let be=le[ue];J.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ue]);let De=r.convert(be.format,be.colorSpace),Y=r.convert(be.type),we=A(be.internalFormat,De,Y,be.normalized,be.colorSpace,I.isXRRenderTarget===!0),ge=Ae(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,we,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,J.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),k(J.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),me(i.TEXTURE_CUBE_MAP,T);for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0)for(let be=0;be<T.mipmaps.length;be++)oe(J.__webglFramebuffer[ue][be],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,be);else oe(J.__webglFramebuffer[ue],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);v(T)?x(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ue=0,be=le.length;ue<be;ue++){let De=le[ue],Y=n.get(De),we=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(we=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,Y.__webglTexture),me(we,De),oe(J.__webglFramebuffer,I,De,i.COLOR_ATTACHMENT0+ue,we,0),v(De)&&x(we)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ue=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,fe.__webglTexture),me(ue,T),T.mipmaps.length>0)for(let be=0;be<T.mipmaps.length;be++)oe(J.__webglFramebuffer[be],I,T,i.COLOR_ATTACHMENT0,ue,be);else oe(J.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,ue,0);v(T)?x(ue):T.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&ae(I)}function O(I){let T=I.textures;for(let J=0,fe=T.length;J<fe;J++){let le=T[J];if(v(le)&&le.mipmapsAutoUpdate===!0){let ve=E(I),Te=n.get(le).__webglTexture;t.bindTexture(ve,Te),x(ve),t.unbindTexture()}}}let xe=[];function Me(I){if(I.samples>0){if(re(I)===!1){let T=I.textures,J=I.width,fe=I.height,le=i.COLOR_BUFFER_BIT,ve=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(I),ue=T.length>1;if(ue)for(let De=0;De<T.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let De=0;De<T.length;De++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[De]);let Y=n.get(T[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,J,fe,0,0,J,fe,le,i.NEAREST),c===!0&&(xe.length=0,xe.push(i.COLOR_ATTACHMENT0+De),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&xe.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let De=0;De<T.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Te.__webglColorRenderbuffer[De]);let Y=n.get(T[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,Y,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ae(I){return Math.min(s.maxSamples,I.samples)}function re(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Le(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Ie(I,T){let J=I.colorSpace,fe=I.format,le=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==Nr&&J!==Xn&&(ct.getTransfer(J)===dt?(fe!==en||le!==bn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",J)),T}function ye(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=ce,this.resetTextureUnits=B,this.getTextureUnits=q,this.setTextureUnits=ne,this.setTexture2D=ie,this.setTexture2DArray=Ce,this.setTexture3D=pe,this.setTextureCube=Re,this.rebindTextures=K,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=re,this.dispose=z}function Ex(i,e){function t(n,s=Xn){let r,a=ct.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===g0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===b0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===p0)return i.BYTE;if(n===m0)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===ol)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Qt)return i.HALF_FLOAT;if(n===x0)return i.ALPHA;if(n===_0)return i.RGB;if(n===en)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===ds)return i.RED;if(n===hl)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===ul)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===_a||n===va||n===ya||n===Ma)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===pl||n===ml||n===gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===xl||n===_l||n===vl||n===yl||n===Sa||n===Ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===xl)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_l)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vl)return r.COMPRESSED_R11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Sa)return r.COMPRESSED_RG11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sl||n===wl||n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Dl||n===Ll||n===Fl||n===Nl||n===Ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ol||n===kl||n===Bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ol)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===Hl||n===wa||n===Gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rx=`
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

}`,j0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ut({vertexShader:Ax,fragmentShader:Rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Y0=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,p=null,b=null,u=typeof XRWebGLBinding<"u",g=new j0,m={},y=t.getContextAttributes(),v=null,x=null,E=[],A=[],_=new Pe,S=null,L=null,P=new un;P.viewport=new At;let F=new un;F.viewport=new At;let D=[P,F],R=new tl,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ie=E[ee];return ie===void 0&&(ie=new Ws,E[ee]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(ee){let ie=E[ee];return ie===void 0&&(ie=new Ws,E[ee]=ie),ie.getGripSpace()},this.getHand=function(ee){let ie=E[ee];return ie===void 0&&(ie=new Ws,E[ee]=ie),ie.getHandSpace()};function W(ee){let ie=A.indexOf(ee.inputSource);if(ie===-1)return;let Ce=E[ie];Ce!==void 0&&(Ce.update(ee.inputSource,ee.frame,l||a),Ce.dispatchEvent({type:ee.type,data:ee.inputSource}))}function N(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",H);for(let ee=0;ee<E.length;ee++){let ie=A[ee];ie!==null&&(A[ee]=null,E[ee].disconnect(ie))}C=null,z=null,g.reset();for(let ee in m)delete m[ee];if(e.setRenderTarget(v),p=null,d=null,f=null,s=null,x=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),L!==null){let ee=L.camera;ee.fov=L.fov,ee.zoom=L.zoom,ee.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&u&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",N),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),u&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,pe=null,Re=null;y.depth&&(Re=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=y.stencil?vi:pi,pe=y.stencil?fs:qn);let M={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(M),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new kt(d.textureWidth,d.textureHeight,{format:en,type:bn,depthTexture:new gi(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ce={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new kt(p.framebufferWidth,p.framebufferHeight,{format:en,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(ee){for(let ie=0;ie<ee.removed.length;ie++){let Ce=ee.removed[ie],pe=A.indexOf(Ce);pe>=0&&(A[pe]=null,E[pe].disconnect(Ce))}for(let ie=0;ie<ee.added.length;ie++){let Ce=ee.added[ie],pe=A.indexOf(Ce);if(pe===-1){for(let M=0;M<E.length;M++)if(M>=A.length){A.push(Ce),pe=M;break}else if(A[M]===null){A[M]=Ce,pe=M;break}if(pe===-1)break}let Re=E[pe];Re&&Re.connect(Ce)}}function G(ee,ie){ie===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ie.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let ie=ee.near,Ce=ee.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(Ce=g.depthFar)),R.near=F.near=P.near=ie,R.far=F.far=P.far=Ce,(C!==R.near||z!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,z=R.far),R.layers.mask=ee.layers.mask|6,P.layers.mask=R.layers.mask&-5,F.layers.mask=R.layers.mask&-3;let pe=ee.parent,Re=R.cameras;G(R,pe);for(let M=0;M<Re.length;M++)G(Re[M],pe);R.projectionMatrix.copy(P.projectionMatrix),R.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&ee.isPerspectiveCamera&&(L={camera:ee,fov:ee.fov,zoom:ee.zoom}),B(ee,R,pe)};function B(ee,ie,Ce){Ce===null?ee.matrix.copy(ie.matrixWorld):(ee.matrix.copy(Ce.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ie.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ie.projectionMatrix),ee.projectionMatrixInverse.copy(ie.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Hs*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(ee){c=ee,d!==null&&(d.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(ee){return m[ee]};let q=null;function ne(ee,ie){if(h=ie.getViewerPose(l||a),b=ie,h!==null){let Ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let pe=!1;Ce.length!==R.cameras.length&&(R.cameras.length=0,pe=!0);for(let Z=0;Z<Ce.length;Z++){let me=Ce[Z],Ee=null;if(p!==null)Ee=p.getViewport(me);else{let _e=f.getViewSubImage(d,me);Ee=_e.viewport,Z===0&&(e.setRenderTargetTextures(x,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(x))}let se=D[Z];se===void 0&&(se=new un,se.layers.enable(Z),se.viewport=new At,D[Z]=se),se.matrix.fromArray(me.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(me.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Z===0&&(R.matrix.copy(se.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),pe===!0&&R.cameras.push(se)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){f=n.getBinding();let Z=f.getDepthInformation(Ce[0]);Z&&Z.isValid&&Z.texture&&g.init(Z,s.renderState)}if(Re&&Re.includes("camera-access")&&u){e.state.unbindTexture(),f=n.getBinding();for(let Z=0;Z<Ce.length;Z++){let me=Ce[Z].camera;if(me){let Ee=m[me];Ee||(Ee=new qr,m[me]=Ee);let se=f.getCameraImage(me);Ee.sourceTexture=se}}}}for(let Ce=0;Ce<E.length;Ce++){let pe=A[Ce],Re=E[Ce];pe!==null&&Re!==void 0&&Re.update(pe,ie,l||a)}q&&q(ee,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),b=null}let ce=new Of;ce.setAnimationLoop(ne),this.setAnimationLoop=function(ee){q=ee},this.dispose=function(){}}},Cx=new at,jf=new et;jf.set(-1,0,0,0,1,0,0,0,1);function Px(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,P0(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,v,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),b(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),u(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,y,v):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===$t&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===$t&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),v=y.envMap,x=y.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(x)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(jf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$t&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function b(g,m){m.matcap&&(g.matcap.value=m.matcap)}function u(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ix(i,e,t,n){let s={},r={};function a(y,v){let x=v.program;n.uniformBlockBinding(y,x,s[y.id])}function o(y,v){let x=s[y.id];x===void 0&&(b(y),x=c(y),s[y.id]=x,y.addEventListener("dispose",g));let E=v.program;n.updateUBOMapping(y,E);let A=e.render.frame;r[y.id]!==A&&(l(y),r[y.id]=A)}function c(y){let v=i.createBuffer(),x=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,x,E),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(y){let v=s[y.id],x=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,_=x.length;A<_;A++){let S=x[A];if(Array.isArray(S))for(let L=0,P=S.length;L<P;L++)h(S[L],A,L,E);else h(S,A,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,v,x,E){if(d(y,v,x,E)===!0){let A=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let L=0;L<_.length;L++){let P=_[L],F=u(P,!0);f(P,y.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,y.__data)}}function f(y,v,x){typeof y=="number"||typeof y=="boolean"?v[x]=y:y.isMatrix3?(v[x]=y.elements[0],v[x+1]=y.elements[1],v[x+2]=y.elements[2],v[x+3]=0,v[x+4]=y.elements[3],v[x+5]=y.elements[4],v[x+6]=y.elements[5],v[x+7]=0,v[x+8]=y.elements[6],v[x+9]=y.elements[7],v[x+10]=y.elements[8],v[x+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-x),x):y.toArray(v,x)}function d(y,v,x,E){let A=y.value,_=v+"_"+x;if(Array.isArray(A)){E[_]===void 0&&(E[_]=[]);let S=E[_],L=!1;for(let P=0;P<A.length;P++)p(A[P],S,P)===!0&&(L=!0);return L}return p(A,E,_)}function p(y,v,x){if(v[x]===void 0)return typeof y=="number"||typeof y=="boolean"?v[x]=y:ArrayBuffer.isView(y)?v[x]=y.slice():v[x]=y.clone(),!0;{let E=v[x];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return v[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function b(y){let v=y.uniforms,x=0,E=16;for(let _=0,S=v.length;_<S;_++){let L=Array.isArray(v[_])?v[_]:[v[_]];for(let P=0,F=L.length;P<F;P++){let D=L[P],R=Array.isArray(D.value)?D.value:[D.value],C=Array.isArray(v[_])||Array.isArray(D.value),z=x;for(let N=0,H=R.length;N<H;N++){let G=R[N],B=u(G,C),q=x%E,ne=q%B.boundary,ce=q+ne;x+=ne,ce!==0&&E-ce<B.storage&&(x+=E-ce),N===0&&(z=x),x+=B.storage}let W=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new W((x-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let A=x%E;return A>0&&(x+=E-A),y.__size=x,y.__cache={},this}function u(y,v){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(y){let v=y.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var Dx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function Lx(){return ni===null&&(ni=new pn(Dx,16,16,Wi,Qt),ni.name="DFG_LUT",ni.minFilter=Lt,ni.magFilter=Lt,ni.wrapS=Zn,ni.wrapT=Zn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Xl=class{constructor(e={}){let{canvas:t=nf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=bn}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=a;let u=p,g=new Set([fl,ul,hl]),m=new Set([bn,qn,rr,fs,ll,cl]),y=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},E=null,A=null,_=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,D=null,R=null,C=null,z=null;this._outputColorSpace=It;let W=0,N=0,H=null,G=-1,B=null,q=new At,ne=new At,ce=null,ee=new Ve(0),ie=0,Ce=t.width,pe=t.height,Re=1,M=null,X=null,Z=new At(0,0,Ce,pe),me=new At(0,0,Ce,pe),Ee=!1,se=new Ni,_e=new Fo,w=!1,$=!1,oe=new at,k=new j,V=new At,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function Q(){return H===null?Re:1}let O=n;function xe(U,te){return t.getContext(U,te)}let Me,Ae,re,Le,Ie,ye,I,T,J,fe,le,ve,Te,ue,be,De,Y,we,ge,Ne,Fe,Ue,Ye;try{let U={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",ze,!1),O===null){let te="webgl2";if(O=xe(te,U),O===null)throw xe(te)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(U){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),Qe("WebGLRenderer: "+U.message),U}function rt(){Me=new W2(O),Me.init(),Fe=new Ex(O,Me),Ae=new L2(O,Me,e,Fe),re=new wx(O,Me),Ae.reversedDepthBuffer&&d&&re.buffers.depth.setReversed(!0),R=O.createFramebuffer(),C=O.createFramebuffer(),z=O.createFramebuffer(),Le=new j2(O),Ie=new hx,ye=new Tx(O,Me,re,Ie,Ae,Fe,Le),I=new V2(P),T=new Km(O),Ue=new I2(O,T),J=new q2(O,T,Le,Ue),fe=new K2(O,J,T,Ue,Le),we=new Y2(O,Ae,ye),be=new F2(Ie),le=new cx(P,I,Me,Ae,Ue,be),ve=new Px(P,Ie),Te=new fx,ue=new xx(Me),Y=new P2(P,I,re,fe,b,c),De=new Sx(P,fe,Ae),Ye=new Ix(O,Le,Ae,re),ge=new D2(O,Me,Le),Ne=new X2(O,Me,Le),Le.programs=le.programs,P.capabilities=Ae,P.extensions=Me,P.properties=Ie,P.renderLists=Te,P.shadowMap=De,P.state=re,P.info=Le}u!==bn&&(L=new Z2(u,t.width,t.height,o,s,r));let Oe=new Y0(P,O);this.xr=Oe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let U=Me.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Me.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(U){U!==void 0&&(Re=U,this.setSize(Ce,pe,!1))},this.getSize=function(U){return U.set(Ce,pe)},this.setSize=function(U,te,Se=!0){if(Oe.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=U,pe=te,t.width=Math.floor(U*Re),t.height=Math.floor(te*Re),Se===!0&&(t.style.width=U+"px",t.style.height=te+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,U,te)},this.getDrawingBufferSize=function(U){return U.set(Ce*Re,pe*Re).floor()},this.setDrawingBufferSize=function(U,te,Se){Ce=U,pe=te,Re=Se,t.width=Math.floor(U*Se),t.height=Math.floor(te*Se),this.setViewport(0,0,U,te)},this.setEffects=function(U){if(u===bn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let te=0;te<U.length;te++)if(U[te].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(q)},this.getViewport=function(U){return U.copy(Z)},this.setViewport=function(U,te,Se,he){U.isVector4?Z.set(U.x,U.y,U.z,U.w):Z.set(U,te,Se,he),re.viewport(q.copy(Z).multiplyScalar(Q()).round())},this.getScissor=function(U){return U.copy(me)},this.setScissor=function(U,te,Se,he){U.isVector4?me.set(U.x,U.y,U.z,U.w):me.set(U,te,Se,he),re.scissor(ne.copy(me).multiplyScalar(Q()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(U){re.setScissorTest(Ee=U)},this.setOpaqueSort=function(U){M=U},this.setTransparentSort=function(U){X=U},this.getClearColor=function(U){return U.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(U=!0,te=!0,Se=!0){let he=0;if(U){let de=!1;if(H!==null){let Be=H.texture.format;de=g.has(Be)}if(de){let Be=H.texture.type,qe=m.has(Be),ke=Y.getClearColor(),Ge=Y.getClearAlpha(),Ke=ke.r,tt=ke.g,ht=ke.b;qe?(y[0]=Ke,y[1]=tt,y[2]=ht,y[3]=Ge,O.clearBufferuiv(O.COLOR,0,y)):(v[0]=Ke,v[1]=tt,v[2]=ht,v[3]=Ge,O.clearBufferiv(O.COLOR,0,v))}else he|=O.COLOR_BUFFER_BIT}te&&(he|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Se&&(he|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&O.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),D=U},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),Y.dispose(),Te.dispose(),ue.dispose(),ye.dispose(),Ie.dispose(),I.dispose(),fe.dispose(),J.dispose(),Ue.dispose(),Ye.dispose(),le.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",Eh),Oe.removeEventListener("sessionend",Ah),Yi.stop()};function Je(U){U.preventDefault(),T0("WebGLRenderer: Context Lost."),F=!0}function it(){T0("WebGLRenderer: Context Restored."),F=!1;let U=Le.autoReset,te=De.enabled,Se=De.autoUpdate,he=De.needsUpdate,de=De.type;rt(),Le.autoReset=U,De.enabled=te,De.autoUpdate=Se,De.needsUpdate=he,De.type=de}function ze(U){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function vt(U){let te=U.target;te.removeEventListener("dispose",vt),Gt(te)}function Gt(U){Ti(U),Ie.remove(U)}function Ti(U){let te=Ie.get(U).programs;te!==void 0&&(te.forEach(function(Se){le.releaseProgram(Se)}),U.isShaderMaterial&&le.releaseShaderCache(U))}this.renderBufferDirect=function(U,te,Se,he,de,Be){te===null&&(te=ae);let qe=de.isMesh&&de.matrixWorld.determinantAffine()<0,ke=mp(U,te,Se,he,de);re.setMaterial(he,qe);let Ge=Se.index,Ke=1;if(he.wireframe===!0){if(Ge=J.getWireframeAttribute(Se),Ge===void 0)return;Ke=2}let tt=Se.drawRange,ht=Se.attributes.position,Xe=tt.start*Ke,ut=(tt.start+tt.count)*Ke;Be!==null&&(Xe=Math.max(Xe,Be.start*Ke),ut=Math.min(ut,(Be.start+Be.count)*Ke)),Ge!==null?(Xe=Math.max(Xe,0),ut=Math.min(ut,Ge.count)):ht!=null&&(Xe=Math.max(Xe,0),ut=Math.min(ut,ht.count));let Ft=ut-Xe;if(Ft<0||Ft===1/0)return;Ue.setup(de,he,ke,Se,Ge);let Et,wt=ge;if(Ge!==null&&(Et=T.get(Ge),wt=Ne,wt.setIndex(Et)),de.isMesh)he.wireframe===!0?(re.setLineWidth(he.wireframeLinewidth*Q()),wt.setMode(O.LINES)):wt.setMode(O.TRIANGLES);else if(de.isLine){let sn=he.linewidth;sn===void 0&&(sn=1),re.setLineWidth(sn*Q()),de.isLineSegments?wt.setMode(O.LINES):de.isLineLoop?wt.setMode(O.LINE_LOOP):wt.setMode(O.LINE_STRIP)}else de.isPoints?wt.setMode(O.POINTS):de.isSprite&&wt.setMode(O.TRIANGLES);if(de.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))wt.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let sn=de._multiDrawStarts,je=de._multiDrawCounts,hn=de._multiDrawCount,mt=Ge?T.get(Ge).bytesPerElement:1,Ki=Ie.get(he).currentProgram.getUniforms();for(let rn=0;rn<hn;rn++)Ki.setValue(O,"_gl_DrawID",rn),wt.render(sn[rn]/mt,je[rn])}else if(de.isInstancedMesh)wt.renderInstances(Xe,Ft,de.count);else if(Se.isInstancedBufferGeometry){let sn=Se._maxInstanceCount!==void 0?Se._maxInstanceCount:1/0,je=Math.min(Se.instanceCount,sn);wt.renderInstances(Xe,Ft,je)}else wt.render(Xe,Ft)};function Th(U,te,Se,he){D!==null&&U.isNodeMaterial&&D.setObject(he,U),w===!0&&be.setState(U,Se,!1),U.transparent===!0&&U.side===Tn&&U.forceSinglePass===!1?(U.side=$t,U.needsUpdate=!0,vr(U,te,he),U.side=Gi,U.needsUpdate=!0,vr(U,te,he),U.side=Tn):vr(U,te,he)}this.compile=function(U,te,Se=null){Se===null&&(Se=U),D!==null&&D.renderStart(U,te,Se),A=ue.get(Se),A.init(te),S.push(A),Se.traverseVisible(function(de){de.isLight&&de.layers.test(te.layers)&&(A.pushLight(de),de.castShadow&&A.pushShadow(de))}),U!==Se&&U.traverseVisible(function(de){de.isLight&&de.layers.test(te.layers)&&(A.pushLight(de),de.castShadow&&A.pushShadow(de))}),A.setupLights(),D!==null&&D.updateLights(A.state.lightsArray),$=this.localClippingEnabled,w=be.init(this.clippingPlanes,$),w===!0&&be.setGlobalState(this.clippingPlanes,te),D!==null&&De.render(A.state.shadowsArray,Se,te);let he=new Set;return U.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let Be=de.material;if(Be)if(Array.isArray(Be))for(let qe=0;qe<Be.length;qe++){let ke=Be[qe];Th(ke,Se,te,de),he.add(ke)}else Th(Be,Se,te,de),he.add(Be)}),A=S.pop(),D!==null&&D.renderEnd(),he},this.compileAsync=function(U,te,Se=null){let he=this.compile(U,te,Se);return new Promise(de=>{function Be(){if(he.forEach(function(qe){let Ge=Ie.get(qe).currentProgram;(Ge===void 0||Ge.isReady())&&he.delete(qe)}),he.size===0){de(U);return}setTimeout(Be,10)}Me.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let wc=null;function dp(U){wc&&wc(U)}function Eh(){Yi.stop()}function Ah(){Yi.start()}let Yi=new Of;Yi.setAnimationLoop(dp),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(U){wc=U,Oe.setAnimationLoop(U),U===null?Yi.stop():Yi.start()},Oe.addEventListener("sessionstart",Eh),Oe.addEventListener("sessionend",Ah),this.render=function(U,te){if(te!==void 0&&te.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;D!==null&&D.renderStart(U,te);let Se=Oe.enabled===!0&&Oe.isPresenting===!0,he=L!==null&&(H===null||Se)&&L.begin(P,H);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(te),te=Oe.getCamera()),U.isScene===!0&&U.onBeforeRender(P,U,te,H),A=ue.get(U,S.length),A.init(te),A.state.textureUnits=ye.getTextureUnits(),S.push(A),oe.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),te.isArrayCamera?_e.setFromArrayCamera(te):se.setFromProjectionMatrix(oe,Cn,te.reversedDepth),$=this.localClippingEnabled,w=be.init(this.clippingPlanes,$),E=Te.get(U,_.length),E.init(),_.push(E),this.info.render.frame++,Oe.enabled===!0&&Oe.isPresenting===!0){let qe=P.xr.getDepthSensingMesh();qe!==null&&Tc(qe,te,-1/0,P.sortObjects)}Tc(U,te,0,P.sortObjects),E.finish(),D!==null&&D.updateLights(A.state.lightsArray),P.sortObjects===!0&&E.sort(M,X),K=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,K&&Y.addToRenderList(E,U),this.info.autoReset===!0&&this.info.reset(),w===!0&&be.beginShadows();let de=A.state.shadowsArray;if(De.render(de,U,te),w===!0&&be.endShadows(),(he&&L.hasRenderPass())===!1){let qe=E.opaque,ke=E.transmissive;if(A.setupLights(),te.isArrayCamera){let Ge=te.cameras;if(ke.length>0)for(let Ke=0,tt=Ge.length;Ke<tt;Ke++){let ht=Ge[Ke];Ch(qe,ke,U,ht)}K&&Y.render(U);for(let Ke=0,tt=Ge.length;Ke<tt;Ke++){let ht=Ge[Ke];Rh(E,U,ht,ht.viewport)}}else ke.length>0&&Ch(qe,ke,U,te),K&&Y.render(U),Rh(E,U,te)}H!==null&&N===0&&(ye.updateMultisampleRenderTarget(H),ye.updateRenderTargetMipmap(H)),he&&L.end(P),U.isScene===!0&&U.onAfterRender(P,U,te),Ue.resetDefaultState(),G=-1,B=null,S.pop(),S.length>0?(A=S[S.length-1],ye.setTextureUnits(A.state.textureUnits),w===!0&&be.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,D!==null&&D.renderEnd()};function Tc(U,te,Se,he){if(U.visible===!1)return;if(U.layers.test(te.layers)){if(U.isGroup)Se=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(te);else if(U.isLight)A.pushLight(U),U.castShadow&&A.pushShadow(U);else if(U.isSprite){let qe=te.isArrayCamera?_e:se;if(!U.frustumCulled||U.intersectsFrustum(qe)){he&&V.setFromMatrixPosition(U.matrixWorld).applyMatrix4(oe);let ke=fe.update(U),Ge=U.material;Ge.visible&&E.push(U,ke,Ge,Se,V.z,null,te)}}else if(U.isMesh||U.isLine||U.isPoints){let qe=te.isArrayCamera?_e:se;if(!U.frustumCulled||U.intersectsFrustum(qe)){let ke=fe.update(U),Ge=U.material;if(he&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),V.copy(U.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),V.copy(ke.boundingSphere.center)),V.applyMatrix4(U.matrixWorld).applyMatrix4(oe)),Array.isArray(Ge)){let Ke=ke.groups;for(let tt=0,ht=Ke.length;tt<ht;tt++){let Xe=Ke[tt],ut=Ge[Xe.materialIndex];ut&&ut.visible&&E.push(U,ke,ut,Se,V.z,Xe,te)}}else Ge.visible&&E.push(U,ke,Ge,Se,V.z,null,te)}}}let Be=U.children;for(let qe=0,ke=Be.length;qe<ke;qe++)Tc(Be[qe],te,Se,he)}function Rh(U,te,Se,he){let{opaque:de,transmissive:Be,transparent:qe}=U;A.setupLightsView(Se),w===!0&&be.setGlobalState(P.clippingPlanes,Se),he&&re.viewport(q.copy(he)),de.length>0&&Va(de,te,Se),Be.length>0&&Va(Be,te,Se),qe.length>0&&Va(qe,te,Se),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Ch(U,te,Se,he){if((Se.isScene===!0?Se.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[he.id]===void 0){let Xe=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[he.id]=new kt(1,1,{generateMipmaps:!0,type:Xe?Qt:bn,minFilter:dn,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Be=A.state.transmissionRenderTarget[he.id],qe=he.viewport||q;Be.setSize(qe.z*P.transmissionResolutionScale,qe.w*P.transmissionResolutionScale);let ke=P.getRenderTarget(),Ge=P.getActiveCubeFace(),Ke=P.getActiveMipmapLevel();P.setRenderTarget(Be),P.getClearColor(ee),ie=P.getClearAlpha(),ie<1&&P.setClearColor(16777215,.5),P.clear(),K&&Y.render(Se);let tt=P.toneMapping;P.toneMapping=ti;let ht=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),A.setupLightsView(he),w===!0&&be.setGlobalState(P.clippingPlanes,he),Va(U,Se,he),ye.updateMultisampleRenderTarget(Be),ye.updateRenderTargetMipmap(Be),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let ut=0,Ft=te.length;ut<Ft;ut++){let Et=te[ut],{object:wt,geometry:sn,material:je,group:hn}=Et;if(je.side===Tn&&wt.layers.test(he.layers)){let mt=je.side;je.side=$t,je.needsUpdate=!0,Ph(wt,Se,he,sn,je,hn),je.side=mt,je.needsUpdate=!0,Xe=!0}}Xe===!0&&(ye.updateMultisampleRenderTarget(Be),ye.updateRenderTargetMipmap(Be))}P.setRenderTarget(ke,Ge,Ke),P.setClearColor(ee,ie),ht!==void 0&&(he.viewport=ht),P.toneMapping=tt}function Va(U,te,Se){let he=te.isScene===!0?te.overrideMaterial:null;for(let de=0,Be=U.length;de<Be;de++){let qe=U[de],{object:ke,geometry:Ge,group:Ke}=qe,tt=qe.material;tt.allowOverride===!0&&he!==null&&(tt=he),ke.layers.test(Se.layers)&&Ph(ke,te,Se,Ge,tt,Ke)}}function Ph(U,te,Se,he,de,Be){D!==null&&de.isNodeMaterial&&D.setObject(U,de),U.onBeforeRender(P,te,Se,he,de,Be),U.modelViewMatrix.multiplyMatrices(Se.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),de.onBeforeRender(P,te,Se,he,U,Be),de.transparent===!0&&de.side===Tn&&de.forceSinglePass===!1?(de.side=$t,de.needsUpdate=!0,P.renderBufferDirect(Se,te,he,de,U,Be),de.side=Gi,de.needsUpdate=!0,P.renderBufferDirect(Se,te,he,de,U,Be),de.side=Tn):P.renderBufferDirect(Se,te,he,de,U,Be),U.onAfterRender(P,te,Se,he,de,Be)}function Ih(U){let te=0;for(let Se of U)Se.texture!==null&&te++;return te}function vr(U,te,Se){te.isScene!==!0&&(te=ae);let he=Ie.get(U),de=A.state.lights,Be=A.state.shadowsArray,qe=de.state.version,ke=le.getParameters(U,de.state,Be,te,Se,A.state.lightProbeGridArray),Ge=le.getProgramCacheKey(ke),Ke=he.programs;he.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?te.environment:null,he.fog=te.fog;let tt=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;he.envMap=I.get(U.envMap||he.environment,tt),he.envMapRotation=he.environment!==null&&U.envMap===null?te.environmentRotation:U.envMapRotation,Ke===void 0&&(U.addEventListener("dispose",vt),Ke=new Map,he.programs=Ke,he.programVariants=new Map);let ht=Ke.get(Ge);if(ht!==void 0){if(he.currentProgram===ht&&he.lightsStateVersion===qe)return Lh(U,ke),ht}else ke.uniforms=le.getUniforms(U),D!==null&&U.isNodeMaterial&&D.build(U,Se,ke),U.onBeforeCompile(ke,P),ht=le.acquireProgram(ke,Ge),Ke.set(Ge,ht),he.uniforms=ke.uniforms;let Xe=he.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Xe.clippingPlanes=be.uniform),Lh(U,ke),he.needsLights=bp(U),he.lightsStateVersion=qe,he.needsLights&&(Xe.ambientLightColor.value=de.state.ambient,Xe.lightProbe.value=de.state.probe,Xe.sunLights.value=de.state.sun,Xe.sunLightShadows.value=de.state.sunShadow,Xe.directionalLights.value=de.state.directional,Xe.directionalLightShadows.value=de.state.directionalShadow,Xe.spotLights.value=de.state.spot,Xe.spotLightShadows.value=de.state.spotShadow,Xe.rectAreaLights.value=de.state.rectArea,Xe.ltc_1.value=de.state.rectAreaLTC1,Xe.ltc_2.value=de.state.rectAreaLTC2,Xe.pointLights.value=de.state.point,Xe.pointLightShadows.value=de.state.pointShadow,Xe.hemisphereLights.value=de.state.hemi,Xe.sunShadowMatrix.value=de.state.sunShadowMatrix,Xe.sunShadowCascade.value=de.state.sunShadowCascade,Xe.directionalShadowMatrix.value=de.state.directionalShadowMatrix,Xe.spotLightMatrix.value=de.state.spotLightMatrix,Xe.spotLightMap.value=de.state.spotLightMap,Xe.pointShadowMatrix.value=de.state.pointShadowMatrix),he.numLightProbeGrids=Ih(A.state.lightProbeGridArray),he.currentProgram=ht,he.uniformsList=null,ht}function pp(U,te,Se,he,de){let Be=Ie.get(U),qe=Be.currentProgram.id+","+he+","+de,ke=Be.programVariants.get(qe);return ke===void 0?(ke=vr(U,te,Se),Be.programVariants.set(qe,ke)):(Be.currentProgram=ke,Be.uniformsList=null,Be.outputColorSpace=he,Be.toneMapping=de),ke}function Dh(U){if(U.uniformsList===null){let te=U.currentProgram.getUniforms();U.uniformsList=ar.seqWithValue(te.seq,U.uniforms)}return U.uniformsList}function Lh(U,te){let Se=Ie.get(U);Se.outputColorSpace=te.outputColorSpace,Se.batching=te.batching,Se.batchingColor=te.batchingColor,Se.instancing=te.instancing,Se.instancingColor=te.instancingColor,Se.instancingMorph=te.instancingMorph,Se.skinning=te.skinning,Se.morphTargets=te.morphTargets,Se.morphNormals=te.morphNormals,Se.morphColors=te.morphColors,Se.morphTargetsCount=te.morphTargetsCount,Se.numClippingPlanes=te.numClippingPlanes,Se.numIntersection=te.numClipIntersection,Se.vertexAlphas=te.vertexAlphas,Se.vertexTangents=te.vertexTangents,Se.toneMapping=te.toneMapping}function mp(U,te,Se,he,de){te.isScene!==!0&&(te=ae),ye.resetTextureUnits();let Be=te.fog,qe=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?te.environment:null,ke=H===null?P.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ct.workingColorSpace,Ge=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,Ke=I.get(he.envMap||qe,Ge),tt=he.vertexColors===!0&&!!Se.attributes.color&&Se.attributes.color.itemSize===4,ht=!!Se.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Xe=!!Se.morphAttributes.position,ut=!!Se.morphAttributes.normal,Ft=!!Se.morphAttributes.color,Et=ti;he.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Et=P.toneMapping);let wt=Se.morphAttributes.position||Se.morphAttributes.normal||Se.morphAttributes.color,sn=wt!==void 0?wt.length:0,je=Ie.get(he),hn=A.state.lights;if(w===!0&&($===!0||U!==B)){let Pt=U===B&&he.id===G;be.setState(he,U,Pt)}let mt=!1,Ki=!1;he.version===je.__version?je.needsLights&&je.lightsStateVersion!==hn.state.version||de.isBatchedMesh&&je.batching===!1||!de.isBatchedMesh&&je.batching===!0||de.isBatchedMesh&&je.batchingColor===!0&&de._colorsTexture===null||de.isBatchedMesh&&je.batchingColor===!1&&de._colorsTexture!==null||de.isInstancedMesh&&je.instancing===!1||!de.isInstancedMesh&&je.instancing===!0||de.isSkinnedMesh&&je.skinning===!1||!de.isSkinnedMesh&&je.skinning===!0||de.isInstancedMesh&&je.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&je.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&je.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&je.instancingMorph===!1&&de.morphTexture!==null||je.envMap!==Ke||he.fog===!0&&je.fog!==Be||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==be.numPlanes||je.numIntersection!==be.numIntersection)||je.vertexAlphas!==tt||je.vertexTangents!==ht||je.morphTargets!==Xe||je.morphNormals!==ut||je.morphColors!==Ft||je.morphTargetsCount!==sn||je.numLightProbeGrids!==Ih(A.state.lightProbeGridArray)?mt=!0:(je.outputColorSpace!==ke||je.toneMapping!==Et)&&(Ki=!0):(mt=!0,je.__version=he.version);let rn=je.currentProgram;(mt===!0||Ki===!0)&&(rn=Ki===!0?pp(he,te,de,ke,Et):vr(he,te,de),D&&he.isNodeMaterial&&D.onUpdateProgram(he,rn,je));let Wa=!1,Ei=!1,Ji=!1,ft=rn.getUniforms(),Kt=je.uniforms;if(re.useProgram(rn.program)&&(Wa=!0,Ei=!0,Ji=!0),he.id!==G&&(G=he.id,Ei=!0),Wa||B!==U){re.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),ft.setValue(O,"projectionMatrix",U.projectionMatrix),ft.setValue(O,"viewMatrix",U.matrixWorldInverse);let Vt=ft.map.cameraPosition;Vt!==void 0&&Vt.setValue(O,k.setFromMatrixPosition(U.matrixWorld)),Ae.logarithmicDepthBuffer&&ft.setValue(O,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&ft.setValue(O,"isOrthographic",U.isOrthographicCamera===!0),B!==U&&(B=U,Ei=!0,Ji=!0)}if(je.needsLights&&(hn.state.sunShadowMap.length>0&&ft.setValue(O,"sunShadowMap",hn.state.sunShadowMap,ye),hn.state.directionalShadowMap.length>0&&ft.setValue(O,"directionalShadowMap",hn.state.directionalShadowMap,ye),hn.state.spotShadowMap.length>0&&ft.setValue(O,"spotShadowMap",hn.state.spotShadowMap,ye),hn.state.pointShadowMap.length>0&&ft.setValue(O,"pointShadowMap",hn.state.pointShadowMap,ye)),de.isSkinnedMesh){ft.setOptional(O,de,"bindMatrix"),ft.setOptional(O,de,"bindMatrixInverse");let Pt=de.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),ft.setValue(O,"boneTexture",Pt.boneTexture,ye))}de.isBatchedMesh&&(ft.setOptional(O,de,"batchingTexture"),ft.setValue(O,"batchingTexture",de._matricesTexture,ye),ft.setOptional(O,de,"batchingIdTexture"),ft.setValue(O,"batchingIdTexture",de._indirectTexture,ye),ft.setOptional(O,de,"batchingColorTexture"),de._colorsTexture!==null&&ft.setValue(O,"batchingColorTexture",de._colorsTexture,ye));let kn=Se.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&we.update(de,Se,rn),(Ei||je.receiveShadow!==de.receiveShadow)&&(je.receiveShadow=de.receiveShadow,ft.setValue(O,"receiveShadow",de.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&te.environment!==null&&(Kt.envMapIntensity.value=te.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=Lx()),Ei){if(ft.setValue(O,"toneMappingExposure",P.toneMappingExposure),je.needsLights&&gp(Kt,Ji),Be&&he.fog===!0&&ve.refreshFogUniforms(Kt,Be),ve.refreshMaterialUniforms(Kt,he,Re,pe,A.state.transmissionRenderTarget[U.id]),je.needsLights&&je.numLightProbeGrids>0){let Pt=x,Vt=0;for(let ai of A.state.lightProbeGridArray)ai.texture!==null&&(Pt.textures[Vt]=ai.texture,Pt.min[Vt]=ai.boundingBox.min,Pt.max[Vt]=ai.boundingBox.max,Pt.resolution[Vt]=ai.resolution,Vt++);for(let ai in Pt)Pt[ai].length=Vt;Kt.probesSH.value=Pt.textures,Kt.probesMin.value=Pt.min,Kt.probesMax.value=Pt.max,Kt.probesResolution.value=Pt.resolution}ar.upload(O,Dh(je),Kt,ye)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(ar.upload(O,Dh(je),Kt,ye),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&ft.setValue(O,"center",de.center),ft.setValue(O,"modelViewMatrix",de.modelViewMatrix),ft.setValue(O,"normalMatrix",de.normalMatrix),ft.setValue(O,"modelMatrix",de.matrixWorld),he.uniformsGroups!==void 0){let Pt=he.uniformsGroups;for(let Vt=0,ai=Pt.length;Vt<ai;Vt++){let Nh=Pt[Vt];Ye.update(Nh,rn),Ye.bind(Nh,rn)}}return rn}function gp(U,te){U.ambientLightColor.needsUpdate=te,U.lightProbe.needsUpdate=te,U.sunLights.needsUpdate=te,U.sunLightShadows.needsUpdate=te,U.directionalLights.needsUpdate=te,U.directionalLightShadows.needsUpdate=te,U.pointLights.needsUpdate=te,U.pointLightShadows.needsUpdate=te,U.spotLights.needsUpdate=te,U.spotLightShadows.needsUpdate=te,U.rectAreaLights.needsUpdate=te,U.hemisphereLights.needsUpdate=te}function bp(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(U,te,Se){let he=Ie.get(U);he.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),Ie.get(U.texture).__webglTexture=te,Ie.get(U.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:Se,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,te){let Se=Ie.get(U);Se.__webglFramebuffer=te,Se.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(U,te=0,Se=0){H=U,W=te,N=Se;let he=null,de=!1,Be=!1;if(U){let ke=Ie.get(U);if(ke.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(O.FRAMEBUFFER,ke.__webglFramebuffer),q.copy(U.viewport),ne.copy(U.scissor),ce=U.scissorTest,re.viewport(q),re.scissor(ne),re.setScissorTest(ce),G=-1;return}else if(ke.__webglFramebuffer===void 0)ye.setupRenderTarget(U);else if(ke.__hasExternalTextures)ye.rebindTextures(U,Ie.get(U.texture).__webglTexture,Ie.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let tt=U.depthTexture;if(ke.__boundDepthTexture!==tt){if(tt!==null&&Ie.has(tt)&&(U.width!==tt.image.width||U.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(U)}}let Ge=U.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Be=!0);let Ke=Ie.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Ke[te])?he=Ke[te][Se]:he=Ke[te],de=!0):U.samples>0&&ye.useMultisampledRTT(U)===!1?he=Ie.get(U).__webglMultisampledFramebuffer:Array.isArray(Ke)?he=Ke[Se]:he=Ke,q.copy(U.viewport),ne.copy(U.scissor),ce=U.scissorTest}else q.copy(Z).multiplyScalar(Re).floor(),ne.copy(me).multiplyScalar(Re).floor(),ce=Ee;if(Se!==0&&(he=R),re.bindFramebuffer(O.FRAMEBUFFER,he)&&re.drawBuffers(U,he),re.viewport(q),re.scissor(ne),re.setScissorTest(ce),de){let ke=Ie.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+te,ke.__webglTexture,Se)}else if(Be){let ke=te;for(let Ge=0;Ge<U.textures.length;Ge++){let Ke=Ie.get(U.textures[Ge]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ge,Ke.__webglTexture,Se,ke)}}else if(U!==null&&Se!==0){let ke=Ie.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ke.__webglTexture,Se)}G=-1};function Fh(U){let te=Ie.get(U);return(te.__readFormat!==U.format||te.__readType!==U.type)&&(te.__readFormat=U.format,te.__readType=U.type,te.__formatReadable=Ae.textureFormatReadable(U.format),te.__typeReadable=Ae.textureTypeReadable(U.type)),te}this.readRenderTargetPixels=function(U,te,Se,he,de,Be,qe,ke=0){if(!(U&&U.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Ie.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&qe!==void 0&&(Ge=Ge[qe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){re.bindFramebuffer(O.FRAMEBUFFER,Ge);try{let Ke=U.textures[ke],tt=Ke.format,ht=Ke.type;U.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ke);let Xe=Fh(Ke);if(Xe.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=U.width-he&&Se>=0&&Se<=U.height-de&&O.readPixels(te,Se,he,de,Fe.convert(tt),Fe.convert(ht),Be)}finally{let Ke=H!==null?Ie.get(H).__webglFramebuffer:null;re.bindFramebuffer(O.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(U,te,Se,he,de,Be,qe,ke=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Ie.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&qe!==void 0&&(Ge=Ge[qe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(te>=0&&te<=U.width-he&&Se>=0&&Se<=U.height-de){re.bindFramebuffer(O.FRAMEBUFFER,Ge);let Ke=U.textures[ke],tt=Ke.format,ht=Ke.type;U.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ke);let Xe=Fh(Ke);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ut),O.bufferData(O.PIXEL_PACK_BUFFER,Be.byteLength,O.STREAM_READ),O.readPixels(te,Se,he,de,Fe.convert(tt),Fe.convert(ht),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ft=H!==null?Ie.get(H).__webglFramebuffer:null;re.bindFramebuffer(O.FRAMEBUFFER,Ft);let Et=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await rf(O,Et,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ut),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Be),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ut),O.deleteSync(Et),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,te=null,Se=0){let he=Math.pow(2,-Se),de=Math.floor(U.image.width*he),Be=Math.floor(U.image.height*he),qe=te!==null?te.x:0,ke=te!==null?te.y:0;ye.setTexture2D(U,0),O.copyTexSubImage2D(O.TEXTURE_2D,Se,0,0,qe,ke,de,Be),re.unbindTexture()},this.copyTextureToTexture=function(U,te,Se=null,he=null,de=0,Be=0){let qe,ke,Ge,Ke,tt,ht,Xe,ut,Ft,Et=U.isCompressedTexture?U.mipmaps[Be]:U.image;if(Se!==null)qe=Se.max.x-Se.min.x,ke=Se.max.y-Se.min.y,Ge=Se.isBox3?Se.max.z-Se.min.z:1,Ke=Se.min.x,tt=Se.min.y,ht=Se.isBox3?Se.min.z:0;else{let ft=Math.pow(2,-de);qe=Math.floor(Et.width*ft),ke=Math.floor(Et.height*ft),U.isDataArrayTexture?Ge=Et.depth:U.isData3DTexture?Ge=Math.floor(Et.depth*ft):Ge=1,Ke=0,tt=0,ht=0}he!==null?(Xe=he.x,ut=he.y,Ft=he.z):(Xe=0,ut=0,Ft=0);let wt=Fe.convert(te.format),sn=Fe.convert(te.type),je;te.isData3DTexture?(ye.setTexture3D(te,0),je=O.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(ye.setTexture2DArray(te,0),je=O.TEXTURE_2D_ARRAY):(ye.setTexture2D(te,0),je=O.TEXTURE_2D),re.activeTexture(O.TEXTURE0),re.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,te.flipY),re.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),re.pixelStorei(O.UNPACK_ALIGNMENT,te.unpackAlignment);let hn=re.getParameter(O.UNPACK_ROW_LENGTH),mt=re.getParameter(O.UNPACK_IMAGE_HEIGHT),Ki=re.getParameter(O.UNPACK_SKIP_PIXELS),rn=re.getParameter(O.UNPACK_SKIP_ROWS),Wa=re.getParameter(O.UNPACK_SKIP_IMAGES);re.pixelStorei(O.UNPACK_ROW_LENGTH,Et.width),re.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Et.height),re.pixelStorei(O.UNPACK_SKIP_PIXELS,Ke),re.pixelStorei(O.UNPACK_SKIP_ROWS,tt),re.pixelStorei(O.UNPACK_SKIP_IMAGES,ht);let Ei=U.isDataArrayTexture||U.isData3DTexture,Ji=te.isDataArrayTexture||te.isData3DTexture;if(U.isDepthTexture){let ft=Ie.get(U),Kt=Ie.get(te),kn=Ie.get(ft.__renderTarget),Pt=Ie.get(Kt.__renderTarget);re.bindFramebuffer(O.READ_FRAMEBUFFER,kn.__webglFramebuffer),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Vt=0;Vt<Ge;Vt++)Ei&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ie.get(U).__webglTexture,de,ht+Vt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ie.get(te).__webglTexture,Be,Ft+Vt)),O.blitFramebuffer(Ke,tt,Ke+qe,tt+ke,Xe,ut,Xe+qe,ut+ke,O.DEPTH_BUFFER_BIT,O.NEAREST);re.bindFramebuffer(O.READ_FRAMEBUFFER,null),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(de!==0||U.isRenderTargetTexture||Ie.has(U)){let ft=Ie.get(U),Kt=Ie.get(te);re.bindFramebuffer(O.READ_FRAMEBUFFER,C),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let kn=0;kn<Ge;kn++)Ei?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ft.__webglTexture,de,ht+kn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ft.__webglTexture,de),Ji?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.__webglTexture,Be,Ft+kn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Kt.__webglTexture,Be),de!==0?O.blitFramebuffer(Ke,tt,Ke+qe,tt+ke,Xe,ut,Xe+qe,ut+ke,O.COLOR_BUFFER_BIT,O.NEAREST):Ji?O.copyTexSubImage3D(je,Be,Xe,ut,Ft+kn,Ke,tt,qe,ke):O.copyTexSubImage2D(je,Be,Xe,ut,Ke,tt,qe,ke);re.bindFramebuffer(O.READ_FRAMEBUFFER,null),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ji?U.isDataTexture||U.isData3DTexture?O.texSubImage3D(je,Be,Xe,ut,Ft,qe,ke,Ge,wt,sn,Et.data):te.isCompressedArrayTexture?O.compressedTexSubImage3D(je,Be,Xe,ut,Ft,qe,ke,Ge,wt,Et.data):O.texSubImage3D(je,Be,Xe,ut,Ft,qe,ke,Ge,wt,sn,Et):U.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Be,Xe,ut,qe,ke,wt,sn,Et.data):U.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Be,Xe,ut,Et.width,Et.height,wt,Et.data):O.texSubImage2D(O.TEXTURE_2D,Be,Xe,ut,qe,ke,wt,sn,Et);re.pixelStorei(O.UNPACK_ROW_LENGTH,hn),re.pixelStorei(O.UNPACK_IMAGE_HEIGHT,mt),re.pixelStorei(O.UNPACK_SKIP_PIXELS,Ki),re.pixelStorei(O.UNPACK_SKIP_ROWS,rn),re.pixelStorei(O.UNPACK_SKIP_IMAGES,Wa),Be===0&&te.generateMipmaps===!0&&te.mipmapsAutoUpdate===!0&&O.generateMipmap(je),re.unbindTexture()},this.initRenderTarget=function(U){Ie.get(U).__webglFramebuffer===void 0&&ye.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?ye.setTextureCube(U,0):U.isData3DTexture?ye.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?ye.setTexture2DArray(U,0):ye.setTexture2D(U,0),re.unbindTexture()},this.resetState=function(){W=0,N=0,H=null,re.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};function $e(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ot;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let f=i[h],d=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let b in f.attributes){if(!n.has(b))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+b+'" attribute exists among all geometries, or in none of them.'),null;r[b]===void 0&&(r[b]=[]),r[b].push(f.attributes[b]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let b in f.morphAttributes){if(!s.has(b))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[b].length!==i[0].morphAttributes[b].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+b+'" morph attribute.'),null;a[b]===void 0&&(a[b]=[]),a[b].push(f.morphAttributes[b]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let b;if(t)b=f.index.count;else if(f.attributes.position!==void 0)b=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,b,h),l+=b}}if(t){let h=0,f=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let b=0;b<p.count;++b)f.push(p.getX(b)+h);h+=i[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Yf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let p=[];for(let u=0;u<a[h].length;++u)p.push(a[h][u][d]);let b=Yf(p);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(b)}}}return c}function Yf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new nt(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let d=0,p=h.count;d<p;d++)for(let b=0;b<t;b++){let u=h.getComponent(d,b);o.setComponent(d+f,b,u)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Kf(i,e=Math.PI/3){let t=i.index?i.toNonIndexed():i,n=t.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let x=0;x<s;x++)r[3*x+0]=n.getX(x),r[3*x+1]=n.getY(x),r[3*x+2]=n.getZ(x)}let a=Math.cos(e),o=(1+1e-10)*100,c=s/3,l=new Float64Array(c*3);for(let x=0;x<c;x++){let E=9*x,A=r[E+0],_=r[E+1],S=r[E+2],L=r[E+3],P=r[E+4],F=r[E+5],D=r[E+6],R=r[E+7],C=r[E+8],z=D-L,W=R-P,N=C-F,H=A-L,G=_-P,B=S-F,q=W*B-N*G,ne=N*H-z*B,ce=z*G-W*H,ee=1/(Math.sqrt(q*q+ne*ne+ce*ce)||1);l[3*x+0]=q*ee,l[3*x+1]=ne*ee,l[3*x+2]=ce*ee}let h=new Int32Array(s),f=new Float64Array(s*3),d=1;for(;d<s*2;)d<<=1;let p=d-1,b=new Int32Array(d),u=0;for(let x=0;x<s;x++){let E=3*x,A=Math.trunc(r[E+0]*o),_=Math.trunc(r[E+1]*o),S=Math.trunc(r[E+2]*o),L=(Math.imul(A,73856093)^Math.imul(_,19349663)^Math.imul(S,83492791))&p;for(;;){let P=b[L];if(P===0){let D=3*u;f[D+0]=A,f[D+1]=_,f[D+2]=S,b[L]=u+1,h[x]=u++;break}let F=3*(P-1);if(f[F+0]===A&&f[F+1]===_&&f[F+2]===S){h[x]=P-1;break}L=L+1&p}}let g=new Int32Array(u+1);for(let x=0;x<s;x++)g[h[x]+1]++;for(let x=0;x<u;x++)g[x+1]+=g[x];let m=new Int32Array(s),y=g.slice(0,u);for(let x=0;x<c;x++){let E=3*x;m[y[h[E+0]]++]=x,m[y[h[E+1]]++]=x,m[y[h[E+2]]++]=x}let v=new Float32Array(s*3);for(let x=0;x<c;x++){let E=3*x,A=l[E+0],_=l[E+1],S=l[E+2];for(let L=0;L<3;L++){let P=E+L,F=h[P],D=0,R=0,C=0;for(let W=g[F],N=g[F+1];W<N;W++){let H=3*m[W],G=l[H+0],B=l[H+1],q=l[H+2];A*G+_*B+S*q>a&&(D+=G,R+=B,C+=q)}let z=1/(Math.sqrt(D*D+R*R+C*C)||1);v[3*P+0]=D*z,v[3*P+1]=R*z,v[3*P+2]=C*z}}return t.setAttribute("normal",new nt(v,3,!1)),t}var Kl=[1,1,1],ed=[.045,.065,.09],xn=[.075,.078,.088],K0=[.04,.042,.048],gs=[.72,.74,.78],Fx=[.95,.94,.9],Jf=[.72,.035,.03],Zf=[.92,.92,.9];var $f=[.08,.3,.95],Qf=[.9,.06,.07],Nx=[.018,.075,.26],Mi={car:{wx:[1.36,-1.3],r:.32,side:.88,rail:[-1.5,.3,1.71],nose:[2.16,.7],tail:[-2.14,.86],st:[[-2.16,.72,.8,.7,.56,"b"],[-2.1,.9,.96,.83,.7,"b"],[-2.02,.98,1.08,.87,.72,"rg"],[-1.74,1.01,1.6,.88,.66,"q"],[-1.54,1.01,1.65,.88,.67,"g"],[-.64,.99,1.68,.88,.67,"p"],[-.54,.99,1.68,.88,.67,"g"],[.3,.97,1.67,.88,.66,"p"],[.38,.97,1.66,.88,.66,"g"],[.6,.97,1.62,.88,.65,"ws"],[1.3,.96,1.05,.87,.74,"b"],[1.78,.9,.99,.85,.72,"b"],[2.08,.8,.87,.8,.66,"b"],[2.2,.62,.68,.68,.55]]},hatch:{wx:[1.16,-1.16],r:.29,side:.83,nose:[1.82,.66],tail:[-1.8,.86],st:[[-1.83,.7,.78,.68,.54,"b"],[-1.78,.9,.97,.78,.66,"rg"],[-1.36,.99,1.44,.82,.6,"q"],[-1.16,.97,1.5,.83,.62,"g"],[-.36,.94,1.54,.83,.62,"p"],[-.28,.94,1.54,.83,.62,"g"],[.34,.92,1.5,.83,.61,"ws"],[1.02,.9,.99,.82,.7,"b"],[1.46,.84,.92,.8,.68,"b"],[1.74,.74,.81,.75,.62,"b"],[1.86,.58,.64,.64,.52]]},suv:{wx:[1.46,-1.36],r:.38,side:.94,lift:.1,clad:!0,rail:[-1.6,.3,1.87],nose:[2.34,.86],tail:[-2.3,1.02],st:[[-2.32,.84,.92,.78,.6,"b"],[-2.26,1.06,1.12,.9,.76,"rg"],[-1.92,1.16,1.74,.93,.7,"q"],[-1.66,1.14,1.81,.94,.72,"g"],[-.72,1.11,1.84,.94,.72,"p"],[-.6,1.11,1.84,.94,.72,"g"],[.28,1.08,1.82,.94,.71,"p"],[.38,1.08,1.8,.94,.71,"g"],[.58,1.08,1.77,.94,.7,"ws"],[1.24,1.07,1.17,.93,.82,"b"],[1.86,1.03,1.12,.92,.8,"b"],[2.24,.94,1.02,.87,.74,"b"],[2.38,.72,.8,.76,.62]]},mpvLux:{wx:[1.52,-1.5],r:.34,side:.92,bigGrille:!0,nose:[2.44,.74],tail:[-2.42,1.06],st:[[-2.44,.8,.9,.8,.64,"b"],[-2.4,1.02,1.1,.88,.74,"rg"],[-2.16,1.06,1.8,.91,.72,"q"],[-1.9,1.06,1.88,.92,.75,"g"],[-.76,1.04,1.91,.92,.75,"p"],[-.66,1.04,1.91,.92,.75,"g"],[.5,1.02,1.89,.92,.74,"p"],[.6,1.02,1.88,.92,.74,"g"],[.98,1.02,1.8,.92,.72,"ws"],[1.72,1,1.1,.91,.8,"b"],[2.18,.95,1.03,.89,.76,"b"],[2.4,.84,.92,.84,.7,"b"],[2.48,.6,.68,.76,.62]]},sedan:{wx:[1.44,-1.4],r:.32,side:.91,nose:[2.36,.66],tail:[-2.36,.86],st:[[-2.38,.7,.78,.74,.58,"b"],[-2.32,.88,.95,.84,.7,"b"],[-1.78,.93,1.03,.89,.72,"rg"],[-1.06,.93,1.39,.91,.62,"g"],[-.5,.92,1.45,.91,.64,"p"],[-.4,.92,1.46,.91,.64,"g"],[.22,.9,1.42,.91,.63,"ws"],[1.06,.88,.97,.9,.74,"b"],[1.72,.82,.91,.88,.72,"b"],[2.22,.72,.79,.82,.66,"b"],[2.4,.56,.62,.68,.54]]},evMicro:{wx:[.98,-.98],r:.27,side:.75,blackRoof:!0,nose:[1.46,.78],tail:[-1.46,.92],st:[[-1.48,.72,.8,.62,.5,"b"],[-1.44,.96,1.04,.7,.58,"rg"],[-1.2,1,1.5,.74,.55,"q"],[-.96,.98,1.59,.75,.57,"g"],[.02,.95,1.63,.75,.58,"p"],[.1,.95,1.63,.75,.58,"g"],[.42,.95,1.57,.75,.56,"ws"],[1.08,.94,1.04,.74,.62,"b"],[1.36,.84,.93,.7,.58,"b"],[1.48,.62,.7,.62,.5]]},pickup:{wx:[1.5,-1.36],r:.37,side:.9,lift:.1,clad:!0,nose:[2.4,.86],tail:[-2.46,.86],st:[[-2.48,.96,1,.86,.8,"bed"],[-2.4,1.04,1.08,.9,.84,"bed"],[-.92,1.04,1.08,.9,.84,"b"],[-.84,1.04,1.1,.9,.78,"rg"],[-.66,1.04,1.66,.9,.67,"g"],[-.02,1.04,1.74,.9,.69,"p"],[.08,1.04,1.74,.9,.69,"g"],[.62,1.04,1.7,.9,.68,"ws"],[1.22,1.03,1.12,.89,.78,"b"],[1.9,1,1.08,.88,.76,"b"],[2.3,.92,.99,.84,.7,"b"],[2.44,.72,.78,.74,.6]]},vanCommuter:{wx:[1.56,-1.5],r:.35,side:.94,nose:[2.56,.7],tail:[-2.54,.98],st:[[-2.56,1.1,2.06,.86,.74,"q"],[-2.48,1.14,2.16,.93,.8,"q"],[-2.22,1.14,2.22,.94,.82,"g"],[-1.02,1.13,2.25,.94,.83,"p"],[-.92,1.13,2.25,.94,.83,"g"],[.5,1.12,2.24,.94,.82,"p"],[.62,1.12,2.23,.94,.82,"g"],[1.24,1.12,2.12,.94,.79,"ws"],[2.02,1.1,1.22,.93,.8,"b"],[2.46,.92,1.02,.89,.74,"b"],[2.6,.6,.68,.78,.64]]}};Mi.taxi={...Mi.car,rail:null,crown:1.68};Mi.patwal={...Mi.sedan,livery:"police",bar:1.46,strobe:4};Mi.ambulance={...Mi.vanCommuter,livery:"ambulance",bar:2.18,barX:.95,strobe:5,st:Mi.vanCommuter.st.map((i,e)=>e===2||e===4?[...i.slice(0,5),"q"]:e===3?[...i.slice(0,5),"q"]:i)};function J0(i,e,t,n,s){let r=i.index?i.toNonIndexed():i,a=r.attributes.position.count,o=new Float32Array(a*3);r.deleteAttribute("uv");for(let c=0;c<a;c++)o.set(e,c*3);r.setAttribute("color",new nt(o,3));for(let[c,l]of[["aLight",t],["aPaint",n],["aMatId",s]])r.setAttribute(c,new nt(new Float32Array(a).fill(l),1));return r}var Ux=(i,[e,t,n,s,r])=>{let a=i.lift||0,o=n-t>.3;return[[e,.2+a,s*.93],[e,.36+a,s*.985],[e,.36+a+(t-.36-a)*.5,s],[e,t,s*.97],o?[e,n-.1,s*.97+(r-s*.97)*.84]:[e,t+(n-t)*.5,(s*.97+r)/2],[e,n-.015,r],[e,n+.035,0]]};function Ox(i,e){let t=i.livery?[.9,.91,.91]:Kl,n=i.livery?0:1,s=[],r=[],a=[],o=[],c=[],l=(v,x,E,A,[_,S,L])=>{for(let P of A?[[v,x,E],[v,E,A]]:[[v,x,E]])for(let F of P)s.push(...F),r.push(..._),a.push(0),o.push(S),c.push(L)},h=[t,n,0],f=[ed,0,1],d=[xn,0,4],p=[Nx,0,0],b=i.blackRoof?d:h,u=e?i.st.filter((v,x,E)=>x===0||v[5]!=="g"||E[x-1][5]!=="p"):i.st,g=u.map(v=>Ux(i,v)),m=(v,x,E)=>v===0?d:v===1?i.clad&&x!=="x"?i.livery?p:h:i.livery==="police"?p:h:v===2?i.livery==="police"&&E>1.2?p:h:v===3?x==="g"||x==="ws"?f:x==="p"?d:h:v===4?b:x==="ws"||x==="rg"?f:x==="bed"?d:x==="b"?h:b;for(let v=0;v+1<g.length;v++){let x=e&&u[v][5]==="p"?"g":u[v][5],E=u[v][0];for(let A=0;A<6;A++){let _=g[v][A],S=g[v+1][A],L=g[v+1][A+1],P=g[v][A+1],F=m(A,x,E);l(_,S,L,P,F);let D=R=>[R[0],R[1],-R[2]];l(D(_),D(P),D(L),D(S),F)}}for(let[v,x]of[[g[0],-1],[g[g.length-1],1]])for(let E=0;E<6;E++){let A=P=>[P[0],P[1],-P[2]],_=v[E],S=v[E+1],L=E===0?d:h;x>0?l(_,A(_),A(S),S,L):l(_,S,A(S),A(_),L)}let y=new ot;y.setAttribute("position",new We(s,3)),y.computeVertexNormals(),y=Kf(y,.62),y.setAttribute("color",new We(r,3));for(let[v,x]of[["aLight",a],["aPaint",o],["aMatId",c]])y.setAttribute(v,new We(x,1));return y}function Ia(i,e){let t=i.st;for(let n=0;n+1<t.length;n++)if(e<=t[n+1][0]){let s=Math.max(0,(e-t[n][0])/(t[n+1][0]-t[n][0]));return t[n][3]+(t[n+1][3]-t[n][3])*s}return t[t.length-1][3]}function Z0(i,e=!0,t=!1){let n=Mi[i],s=[Ox(n,t)],r=n.livery?0:1,{r:a,wx:o,nose:c,tail:l,side:h}=n,f=n.lift||0,d=(v,x,E,A,_,S,L,P=0,F=0,D=4,R=0)=>{let C=new mn(v,x,E);R&&C.rotateZ(R),s.push(J0(C.translate(A,_,S),L,P,F,D))},p=c[0]-l[0],b=(c[0]+l[0])/2;d(p*.94,.16,h*1.7,b,.24+f,0,xn);for(let v of o)for(let x of[-1,1]){let E=Ia(n,v),A=E+.004,_=e?16:t?6:8,S=P=>x<0?P.rotateY(Math.PI):P,L=(P,F,D,R)=>s.push(J0(S(P).translate(v,a,x*(A+F)),D,0,0,R));if(!t)L(new Ui(a+.075,_,0,Math.PI),.004,xn,4);else{L(new Ui(a,_),.03,K0,2);continue}if(s.push(J0(new Zt(a,a,.24,_,1,!0).rotateX(Math.PI/2).translate(v,a,x*(A-.085)),K0,0,0,2)),L(new Js(a*.62,a,_,1),.036,K0,2),e){L(new Ui(a*.64,12),.016,xn,4),L(new Js(a*.56,a*.66,_,1),.04,gs,3);for(let P=0;P<5;P++){let F=P/5*Math.PI*2;L(new bi(a*.58,a*.13).translate(a*.3,0,0).rotateZ(F),.032,gs,3)}}else L(new Ui(a*.64,_),.034,[.5,.52,.55],4)}let u=Ia(n,c[0]-.1),g=Ia(n,l[0]+.08),m=i==="vanCommuter"||i==="ambulance";for(let v of[-1,1]){d(.22,.12,.34,c[0]-.08,c[1]+.08,v*(u-.21),Fx,1,0,0,-.18),m?d(.08,.5,.16,l[0]-.02,l[1]+.12,v*(g-.13),Jf,2,0,0):d(.12,.15,.34,l[0]+.04,l[1],v*(g-.2),Jf,2,0,0,.12);let x=n.st.find(L=>L[5]==="ws"),E=x[1]+.1;if(d(.14,.12,.2,x[0]+.34,E,v*(x[3]+.06),n.livery?xn:Kl,0,r,0),!e)continue;let A=n.st.filter(L=>L[5]==="g"||L[5]==="p"),_=[A[0][0],...n.st.filter(L=>L[5]==="p").map(L=>L[0]+.04),x[0]+.45],S=.42+f;for(let L of _){let P=n.st.find(F=>F[0]>=L);d(.014,P[1]-S,.008,L,(P[1]+S)/2,v*(Ia(n,L)-.006),xn)}for(let L of _.slice(1))d(.17,.035,.035,L-.24,x[1]-.1,v*(Ia(n,L)-.002),gs,0,0,3);d(_[_.length-1]-_[0],.02,.012,(_[0]+_[_.length-1])/2,x[1]+.012,v*(h*.97),gs,0,0,3),n.rail&&d(n.rail[1]-n.rail[0],.045,.045,(n.rail[0]+n.rail[1])/2,n.rail[2]-.01,v*(h*.7),gs,0,0,3),m||d(.1,.08,.2,c[0]-.02,.4+f,v*(u-.2),[.9,.9,.84],1,0,0)}let y=n.bigGrille?.42:.17;if(d(.06,y,u*1.02,c[0]+.02,c[1]-y/2+.09,0,xn),d(.06,.12,u*1.2,c[0]+.01,.34+f,0,xn),e){if(d(.03,.03,u*1.06,c[0]+.05,c[1]+.1,0,gs,0,0,3),n.bigGrille)for(let v=0;v<4;v++)d(.03,.022,u*.94,c[0]+.05,c[1]-.02-v*.09,0,gs,0,0,3);d(.03,.11,.42,c[0]+.06,.42+f,0,Zf,0,0,0)}if(d(.03,.12,.44,l[0]-.035,Math.max(.6+f,l[1]-.16),0,Zf,0,0,0),d(.08,.14,g*1.6,l[0],.36+f,0,xn),m&&(d(.02,.62,g*1.35,l[0]-.035,1.66,0,ed,0,0,1),e&&d(.02,1.5,.02,l[0]-.045,1.2,0,xn)),i==="pickup"){for(let v of[-1,1])d(1.56,.06,.1,-1.66,1.12,v*.8,Kl,0,1,0);d(.1,.06,1.6,-2.4,1.12,0,Kl,0,1,0)}if(e&&!m&&!n.bar&&i!=="pickup"&&d(.18,.08,.04,n.st.find(v=>v[5]==="g")[0]+.1,n.st.find(v=>v[5]==="g")[2]+.06,0,xn,0,0,4,-.25),n.crown&&(d(.3,.06,.62,-.18,n.crown+.03,0,xn),d(.24,.17,.56,-.18,n.crown+.13,0,[1,.92,.7],3,0,0)),n.bar){let v=n.barX??-.2,x=n.bar,E=n.strobe===4?$f:Qf;d(.3,.07,1.22,v,x+.06,0,xn);for(let A of[-1,1])d(.24,.14,.46,v,x+.16,A*.36,E,n.strobe,0,0);if(d(.24,.12,.24,v,x+.15,0,[.9,.92,.94],0,0,0),n.livery==="ambulance")for(let A of[-1,1])d(.16,.12,.34,-2.3,2.26,A*.52,E,5,0,0),d(3.3,.5,.012,-.5,1.64,A*.89,[.5,.58,.62],0,0,1),d(4.4,.13,.012,-.2,.98,A*.946,Qf,0,0,0);if(n.livery==="police"){for(let A of[-1,1])d(.06,.07,.2,c[0]+.04,.6,A*.2,$f,4,0,0);d(.02,.6,.02,-1.5,1.35,.3,xn)}}return $e(s)}var kx=Object.keys(Mi);function td(){let i={};for(let e of kx)i[e]=Z0(e,!0),i[`_${e}Box`]=Z0(e,!1),i[`_${e}Far`]=Z0(e,!1,!0);return i}function nd(i){let{TJW:e,TJB:t,TJS:n,DK:s,CHRM:r,TRIM:a,BUMP:o,HEAD:c,TAIL:l,AMB:h,prep:f,taperZ:d,sculptBody:p,addWheelFlares:b,box:u,ext:g,cyl:m,cap:y,ball:v,wheelSet:x,vehGeo:E,boxWheels:A}=i,_=[.64,.45,.32],S=[.14,.17,.24],L=[.09,.09,.1],P=[.8,.82,.85],F=[.12,.56,1],D=[1,.1,.1],R=(w,$={})=>{let{x:oe=-.14,ySeat:k=.8,lean:V=-.18,jacketPt:ae=1,jacketCol:K=[1,1,1],helmetPt:Q=3,helmetCol:O=[1,1,1],isSport:xe=!1,hasBackpack:Me=!1,isPillion:Ae=!1,gripX:re=.36,gripY:Le=1.02,gripZ:Ie=.28,footX:ye=.14,footY:I=.34,footZ:T=.21}=$,J=xe?.38:.42,fe=k+(xe?.32:.37),le=oe+(xe?.1:Ae?.02:-.02),ve=le+Math.sin(-V)*.26+(xe?.08:.02),Te=fe+(xe?.3:.39);w.push(u(.24,.14,.32,oe,k+.06,0,S,0,0,0,0,4));for(let ue of[-1,1]){let be=xe?oe+.24:Ae?oe+.2:oe+.28,De=xe?k-.08:k-.05,Y=ue*.13,we=ue*(Ae?.19:.17),ge=be-oe,Ne=De-(k+.04);w.push(y(.068,Math.max(.14,Math.hypot(ge,Ne)-.1),(oe+be)*.5,(k+.04+De)*.5,(Y+we)*.5,S,0,0,Math.atan2(Ne,ge)-Math.PI*.5,0,4));let Fe=ye-be,Ue=I-De;w.push(y(.054,Math.max(.16,Math.hypot(Fe,Ue)-.08),(be+ye)*.5,(De+I)*.5,(we+ue*T)*.5,S,0,0,Math.atan2(Ue,Fe)-Math.PI*.5,0,4)),w.push(u(.18,.08,.095,ye+.04,I-.02,ue*T,L,0,0,0,0,4))}w.push(y(.155,J*.58,le,fe,0,K,0,ae,V,0,4)),w.push(u(.22,.14,.38,le+.02,fe+.14,0,K,0,ae,V,0,4));for(let ue of[-1,1]){let be=le+.02,De=fe+.14,Y=ue*.19,we=Ae?oe+.24:re,ge=Ae?k+.22:Le,Ne=Ae?ue*.17:ue*Ie,Fe=we-be,Ue=ge-De;w.push(y(.048,Math.max(.18,Math.hypot(Fe,Ue)-.08),(be+we)*.5,(De+ge)*.5,(Y+Ne)*.5,K,0,ae,Math.atan2(Ue,Fe)-Math.PI*.5,0,4)),w.push(v(.042,we,ge,Ne,xe?a:_,0,0,1,1,1,4))}w.push(m(.052,.058,.09,6,ve-.01,Te-.13,0,_,0,0,"y",0,4)),w.push(v(.152,ve,Te,0,O,0,Q,xe?1.16:1.06,1.02,.96,0)),w.push(u(.09,.1,.22,ve+.125,Te+.005,0,s,0,0,xe?-.18:-.05,0,1)),xe&&w.push(u(.1,.05,.16,ve-.13,Te+.04,0,a,0,0,.25,0,4)),Me&&w.push(u(.16,.32,.27,le-.19,fe+.02,0,[.13,.14,.17],0,0,V,0,4))},C=(w,$=2,oe=[1,1,1],k=!1)=>{let V=k?-.96:-.82;for(let ae of[.64,-.6])w.push(m(.28,.28,.125,10,ae,.28,0,[.05,.052,.056],0,0,"x",Math.PI*.5,2)),w.push(m(.16,.16,.135,8,ae,.28,0,r,0,0,"x",Math.PI*.5,3));for(let ae of[-1,1])w.push(m(.024,.024,.58,6,.54,.56,ae*.095,r,0,0,"z",.34,3));w.push(u(.32,.08,.16,.64,.56,0,oe,0,$,.18)),w.push(u(.68,.1,.4,.06,.34,0,a,0,0,0,0,4)),w.push(g([[.36,.34],[.66,.38],[.76,.72],[.64,1],[.46,1],[.34,.62]],.42,.03,oe,0,$,0,-1,{noseTaper:.24,tailTaper:.08,crownY:.015,swell:.06})),w.push(u(.22,.16,.36,.52,1.04,0,oe,0,$)),w.push(m(.022,.022,.64,6,.44,1.04,0,a,0,0,"x",Math.PI*.5,4));for(let ae of[-1,1])w.push(m(.012,.012,.16,5,.48,1.14,ae*.22,a,0,0,"y",0,4)),w.push(u(.06,.08,.11,.47,1.22,ae*.26,a,0,0,0,0,4));w.push(u(.07,.14,.22,.77,.84,0,c,1,0,-.18)),w.push(g([[V,.58],[-.14,.46],[-.08,.72],[V+.06,.8]],.38,.025,oe,0,$)),w.push(u(k?.86:.74,.13,.34,k?-.34:-.28,.78,0,[.09,.095,.11],0,0,.04,0,4)),w.push(m(.055,.048,.52,7,-.48,.36,.17,a,0,0,"z",Math.PI*.5+.16,4)),w.push(u(.07,.12,.22,V-.02,.72,0,l,2)),w.push(u(.04,.16,.18,V-.01,.52,0,[.08,.08,.09],0,0,.22,0,4))},z=()=>{let w=[];w.push(u(2.74,.11,1.48,0,.27,0,a)),w.push(g([[-1.44,.3],[1.44,.3],[1.52,.48],[1.5,.92],[1.24,1.06],[-1.34,1.06],[-1.5,.88],[-1.5,.44]],1.42,.06,[1,1,1],0,1,0,-1,{noseTaper:.14,tailTaper:.12,crownY:.04,swell:.04,wheelXs:[.98,-.98],wheelR:.26})),w.push(d(g([[-1.36,1],[1.22,1],[.84,1.56],[-1.24,1.56],[-1.4,1.24]],1.36,.04,s,0,0,0,1,{noseTaper:.12,tailTaper:.1,crownY:.03,swell:.015,rockerTuck:0}),1,1.58,.88)),w.push(d(g([[-1.26,1.54],[.84,1.54],[.74,1.62],[-1.18,1.62]],1.22,.03,[.09,.1,.12],0,0,0,0,{noseTaper:.09,tailTaper:.08,crownY:.035,swell:0,rockerTuck:0}),1.5,1.64,.96)),b(w,[.98,-.98],.28,.27,.74),w.push(u(.06,.065,1.36,1.53,.95,0,c,1));for(let $ of[-1,1])w.push(u(.08,.14,.24,1.54,.64,$*.48,c,1)),w.push(u(.12,.09,.12,.86,1.06,$*.78,[.09,.1,.12]));return w.push(u(.06,.075,1.32,-1.52,.96,0,l,2)),w.push(u(.07,.12,.24,-1.52,.62,.48,l,2)),w.push(u(.07,.12,.24,-1.52,.62,-.48,l,2)),x(w,[.98,-.98],.68,.26,.18,.73,[.88,.9,.92]),$e(w)},W=()=>{let w=[],$=[.95,.96,.97],oe=[.05,.18,.46],k=[.94,.78,.1];w.push(u(4.26,.14,1.82,0,.34,0,a)),w.push(g([[-2.2,.36],[2.16,.36],[2.26,.56],[2.22,.92],[1.92,1.08],[1.14,1.14],[-1.96,1.16],[-2.22,1],[-2.26,.54]],1.72,.07,$,0,0,0,-1,{noseTaper:.15,tailTaper:.12,crownY:.05,swell:.045,wheelXs:[1.4,-1.38],wheelR:.36})),b(w,[1.4,-1.38],.38,.37,.91),w.push(d(g([[-2.04,1.08],[1.12,1.08],[.46,1.68],[-1.84,1.7],[-2.06,1.44]],1.62,.04,s,0,0,0,1,{noseTaper:.12,tailTaper:.1,crownY:.035,swell:.02,rockerTuck:0}),1.08,1.72,.86)),w.push(d(g([[-1.84,1.66],[.46,1.64],[.34,1.75],[-1.76,1.76]],1.4,.03,$,0,0,0,0,{noseTaper:.1,tailTaper:.08,crownY:.04,swell:0,rockerTuck:0}),1.62,1.78,.96));for(let V of[-1,1])w.push(u(.11,.62,.055,.8,1.39,V*.75,$,0,0,.72,V*-.15)),w.push(u(.14,.54,.055,-1.92,1.4,V*.74,$,0,0,-.32,V*-.15));w.push(m(.012,.018,.78,6,-1.56,2.12,.36,a,0,0,"y",0,4));for(let V of[-1,1])w.push(u(.16,.5,.07,2.34,.68,V*.42,a)),w.push(m(.032,.032,.94,8,2.36,.86,0,a,0,0,"x",Math.PI*.5,4));w.push(m(.032,.032,.94,8,2.38,.62,0,a,0,0,"x",Math.PI*.5,4)),w.push(u(.08,.1,.22,2.38,.84,.24,F,4)),w.push(u(.08,.1,.22,2.38,.84,-.24,D,5));for(let V of[-1,1])w.push(u(.14,.09,.08,-.18,1.79,V*.52,a));w.push(u(.24,.05,1.18,-.18,1.84,0,a)),w.push(u(.22,.13,.44,-.18,1.92,-.32,F,4)),w.push(u(.22,.13,.22,-.18,1.92,0,[.95,.96,.98],0,0,0,0,1)),w.push(u(.22,.13,.44,-.18,1.92,.32,D,5));for(let V of[-1,1])w.push(u(.11,.16,.36,2.26,.88,V*.62,c,1)),w.push(u(.1,.18,.42,-2.26,.96,V*.62,l,2)),w.push(u(.15,.1,.14,.88,1.16,V*.96,$));return x(w,[1.4,-1.38],.84,.36,.24,.88,r),$e(w)},N=()=>{let w=[],$=[.97,.97,.97],oe=[.86,.08,.1],k=[.06,.56,.28];w.push(u(4.86,.16,1.86,0,.34,0,o)),w.push(g([[-2.52,.38],[2.36,.38],[2.52,.56],[2.46,1.24],[2.02,2.02],[1.74,2.22],[-2.36,2.22],[-2.52,2.04]],1.82,.06,$,0,0,0,-1,{noseTaper:.12,tailTaper:.07,crownY:.045,swell:.03,wheelXs:[1.56,-1.48],wheelR:.35})),b(w,[1.56,-1.48],.37,.36,.92),w.push(u(4.82,.22,2.02,-.06,1.02,0,oe,0,0)),w.push(u(4.8,.07,2.025,-.06,.86,0,k,0,0));for(let V of[-1,1])w.push(u(.46,.14,.04,-.55,1.56,V*1.015,oe,0,0)),w.push(u(.14,.46,.04,-.55,1.56,V*1.015,oe,0,0)),w.push(u(.14,.24,.1,2.1,1.48,V*1.08,a)),w.push(u(.12,.2,.34,2.54,.82,V*.66,c,1)),w.push(u(.1,.44,.22,-2.54,.96,V*.78,l,2));return w.push(u(.28,.08,1.66,-2.62,.4,0,P,0,0,0,0,5)),w.push(g([[2.32,1.24],[2.46,1.24],[2.04,1.98],[1.9,1.98]],1.72,0,s,0,0,0,1)),w.push(u(1.12,.66,2.02,1.58,1.58,0,s,0,0,0,0,1)),w.push(u(1.5,.56,2.02,-1.45,1.58,0,[.76,.82,.86],0,0,0,0,1)),w.push(u(.28,.07,1.28,1.52,2.27,0,a)),w.push(u(.24,.16,.48,1.52,2.38,-.34,D,5)),w.push(u(.24,.16,.48,1.52,2.38,.34,F,4)),w.push(u(.2,.12,.36,-2.28,2.32,-.52,D,5)),w.push(u(.2,.12,.36,-2.28,2.32,.52,F,4)),x(w,[1.56,-1.48],.84,.35,.24,.89,r),$e(w)},H=()=>{let w=[];w.push(u(4.94,.15,1.84,0,.34,0,o)),w.push(g([[-2.56,.38],[2.42,.38],[2.6,.58],[2.56,1.18],[2.06,1.98],[1.76,2.18],[-2.4,2.18],[-2.58,1.98]],1.8,.06,[1,1,1],0,1,0,-1,{noseTaper:.12,tailTaper:.07,crownY:.045,swell:.03,wheelXs:[1.6,-1.52],wheelR:.35})),b(w,[1.6,-1.52],.37,.36,.91),w.push(g([[2.42,1.2],[2.56,1.2],[2.08,1.94],[1.94,1.94]],1.72,0,s,0,0,0,1)),w.push(u(4.32,.68,2.02,-.22,1.56,0,s,0,0,0,0,1)),w.push(u(1.85,.18,1.1,-.35,2.28,0,[.88,.9,.92],0,0,0,0,4)),w.push(u(.1,.34,1.16,2.6,.78,0,r,0,0,0,0,3));for(let $ of[-1,1])w.push(u(.14,.22,.1,2.18,1.44,$*1.05,a)),w.push(u(.12,.18,.34,2.61,.84,$*.66,c,1)),w.push(u(.1,.42,.22,-2.58,.94,$*.76,l,2));return x(w,[1.6,-1.52],.84,.35,.24,.88,r),$e(w)},G=(w,$,oe=1,k=0,V=!1)=>{let ae=V?2.86:2.64;w.push(u(7.35,.26,.98,-.35+k,.84,0,[.1,.105,.12],0,0,0,0,4)),w.push(u(.28,.38,2.28,3.84+k,.68,0,o)),w.push(g([[1.76+k,.9],[3.76+k,.9],[3.88+k,1.12],[3.84+k,1.66],[3.66+k,ae-.12],[3.46+k,ae],[1.84+k,ae],[1.74+k,ae-.12]],2.14,.075,$,0,oe,0,-1,{noseTaper:.09,tailTaper:0,crownY:.04,swell:.015})),w.push(g([[3.68+k,1.68],[3.85+k,1.68],[3.68+k,ae-.18],[3.54+k,ae-.18]],2.02,0,s,0,0,0,1)),w.push(u(1.16,.68,2.36,2.74+k,ae-.56,0,s,0,0,0,0,1)),w.push(u(.24,.11,2.14,3.74+k,ae-.1,0,a,0,0,-.26)),w.push(u(.1,.48,1.56,3.87+k,1.28,0,a));for(let K of[1.16,1.28,1.4])w.push(u(.12,.045,1.46,3.89+k,K,0,r,0,0,0,0,3));for(let K of[-1,1])w.push(u(.14,.44,.09,3.52+k,2.04,K*1.24,a)),w.push(m(.018,.018,.34,6,3.52+k,2.26,K*1.15,r,0,0,"x",K*.42,3)),w.push(u(.52,.07,.22,2.78+k,.58,K*1.08,r,0,0,0,0,3)),w.push(u(2.42,.08,.58,-2.14+k,1.04,K*.96,a)),w.push(u(.12,.2,.36,3.9+k,.72,K*.8,c,1)),w.push(u(.08,.2,.4,-4.06+k,.86,K*.86,l,2)),w.push(m(.22,.22,.9,10,.72+k,.72,K*.78,[.22,.24,.28],0,0,"z",Math.PI*.5,4));x(w,[2.85+k],1,.46,.28,null,r,!1),x(w,[-1.55+k,-2.72+k],1,.46,.25,null,r,!0)},B=()=>{let w=[],$=[.46,.3,.15],oe=[.24,.16,.09];G(w,[1,1,1],1),w.push(u(5.6,.18,2.34,-1.24,1.04,0,oe,0,0,0,0,4)),w.push(u(5.58,.96,2.32,-1.24,1.58,0,$,0,0,0,0,4));for(let V of[-3.98,-2.62,-1.24,.14,1.5])w.push(u(.12,1.02,2.36,V,1.58,0,a));w.push(g([[-1.14,0],[1.14,0],[1.14,.86],[.88,1.24],[.36,1.42],[-.36,1.42],[-.88,1.24],[-1.14,.86]],5.42,.03,[1,1,1],0,2,0,4));let k=w.pop();k.rotateY(Math.PI*.5),k.translate(-1.24,2.02,0),w.push(k);for(let V of[-3.3,-1.95,-.6,.75])w.push(u(.07,.84,2.31,V,2.45,0,a));return $e(w)},q=()=>{let w=[],$=[.94,.95,.96];G(w,[1,1,1],1,0,!0),w.push(u(.54,1.35,1.72,1.05,1.62,0,a)),w.push(u(.62,1.68,1.88,-3.26,1.78,0,a));let oe=(K,Q)=>new Pe(K,Q),k=[oe(.02,-2.5),oe(.58,-2.42),oe(1.06,-1.55),oe(1.18,-.45),oe(1.14,.65),oe(.86,1.65),oe(.56,2.4),oe(.46,2.52)],V=new ta(k,16);V.rotateZ(Math.PI*.5-.26),V.translate(-1.08,2.34,0),w.push(f(V,$,0,0,0)),w.push(m(.36,.42,.56,10,1.12,1.88,0,[.18,.2,.24],0,0,"z",Math.PI*.5-.26,4));let ae=new Zt(1.195,1.205,.88,16);ae.rotateZ(Math.PI*.5-.26),ae.translate(-.78,2.26,0),w.push(f(ae,[1,1,1],0,1,0));for(let[K,Q,O]of[[-2.14,2.64,1.12],[.22,2,1.14]]){let xe=new Zt(O,O,.14,16);xe.rotateZ(Math.PI*.5-.26),xe.translate(K,Q,0),w.push(f(xe,r,0,0,3))}w.push(m(.28,.28,.96,12,1.02,2.48,0,[.76,.78,.82],0,0,"x",Math.PI*.5,5)),w.push(u(.68,.64,.94,-3.56,3.06,0,a)),w.push(u(1.15,.22,.42,-3.88,1.72,0,P,0,0,.42,0,5));for(let K of[.56,.84])w.push(m(.022,.022,2.15,6,-3.68,2.02,K,r,0,0,"y",0,3));return $e(w)},ne=()=>{let w=[],$=[.84,.08,.1],oe=[.96,.96,.97],k=[.06,.34,.74];G(w,$,0,0,!0);let V=new Zt(1.06,1.06,5.15,16);V.rotateZ(Math.PI*.5),V.scale(1,.86,1.08),V.translate(-1.26,2.08,0),w.push(f(V,oe,0,0,0));let ae=new Zt(1.072,1.072,1.65,16);ae.rotateZ(Math.PI*.5),ae.scale(1,.86,1.08),ae.translate(-2.98,2.08,0),w.push(f(ae,$,0,0,0));let K=new Zt(1.076,1.076,.42,16);K.rotateZ(Math.PI*.5),K.scale(1,.86,1.08),K.translate(-1.96,2.08,0),w.push(f(K,k,0,0,0));for(let Q of[-3.4,-1.8,-.2,1]){let O=new Zt(1.084,1.084,.08,16);O.rotateZ(Math.PI*.5),O.scale(1,.86,1.08),O.translate(Q,2.08,0),w.push(f(O,P,0,0,5)),w.push(u(.18,.42,1.56,Q,1.08,0,a))}for(let Q of[-3.84,1.32])w.push(v(1.02,Q,2.08,0,Q<0?$:oe,0,0,.36,.86,1.08,0));w.push(u(4.85,.08,.76,-1.26,3.04,0,P,0,0,0,0,5));for(let Q of[-2.85,-1.26,.32])w.push(m(.24,.24,.18,12,Q,3.12,0,a,0,0,"y",0,4)),w.push(m(.18,.18,.06,10,Q,3.22,0,r,0,0,"y",0,3));for(let Q of[-1,1]){w.push(u(4.8,.055,.05,-1.26,3.22,Q*.42,r,0,0,0,0,3));for(let O of[-3.5,-1.26,.98])w.push(m(.02,.02,.2,6,O,3.12,Q*.42,r,0,0,"y",0,3));w.push(m(.11,.11,4.45,10,-1.24,1.24,Q*1.08,P,0,0,"z",Math.PI*.5,5))}w.push(u(1.18,.56,.38,-.45,1.18,-.96,[.16,.18,.22]));for(let Q of[-.22,.22])w.push(m(.022,.022,2.18,6,-4.2,2,Q,r,0,0,"y",0,3));return w.push(u(.22,.24,2.18,-4.08,.64,0,$)),$e(w)},ce=()=>{let w=[],$=[.34,.3,.25];G(w,[1,1,1],1,0,!0),w.push(g([[-3.94,1.04],[1.46,1.04],[1.46,2.52],[2.42,2.94],[2.42,3.08],[1.34,2.74],[-3.82,2.66],[-4.06,1.48]],2.24,.04,[1,1,1],0,2,0,4));for(let oe of[-3.35,-2.15,-.95,.25,1.32])w.push(u(.14,1.54,2.36,oe,1.84,0,[.22,.23,.25],0,0,0,0,4));return w.push(g([[-3.55,2.56],[1.18,2.56],[.4,3.16],[-1.3,3.28],[-2.9,3.04]],1.96,.06,$,0,0,0,4)),$e(w)},ee=()=>{let w=[],$=[.95,.4,.12],oe=[.95,.95,.94];G(w,$,0,0,!1),w.push(u(4.25,1.98,2.3,-.58,2.02,0,$,0,0,0,0,0)),w.push(u(4.28,.34,2.34,-.58,2.06,0,oe,0,0,0,0,0));for(let k of[-2.4,-1.2,0,1.2])w.push(u(.12,1.92,2.36,k,2.02,0,[.78,.32,.09],0,0,0,0,4));w.push(g([[-3.98,1.02],[-2.7,1.02],[-2.7,3.02],[-3.44,2.98],[-4.06,1.92]],2.24,.04,$,0,0,0,0));for(let k of[-1,1])w.push(m(.065,.065,1.38,8,-2.74,2.38,k*1.2,r,0,0,"z",.52,3)),w.push(m(.025,.025,.92,6,-4.06,1.56,k*1.04,r,0,0,"y",0,3));return w.push(u(.28,.08,2.1,-4.1,.58,0,P,0,0,0,0,5)),w.push(u(.24,.16,.62,2.86,2.74,0,h,3)),$e(w)},ie=()=>{let w=[],$=[.8,.07,.09],oe=[.97,.97,.97],k=[.85,.68,.22];w.push(u(7.5,.26,1.04,-.3,.84,0,a)),w.push(u(.36,.42,2.34,3.86,.7,0,oe)),w.push(g([[.86,.9],[3.76,.9],[3.88,1.14],[3.84,1.72],[3.66,2.8],[3.44,2.92],[.92,2.92],[.84,2.78]],2.22,.07,$,0,0,0,-1,{noseTaper:.09,tailTaper:0,crownY:.04,swell:.015})),w.push(g([[3.68,1.72],[3.85,1.72],[3.68,2.72],[3.54,2.72]],2.08,0,s,0,0,0,1)),w.push(u(2.26,.68,2.42,2.26,2.24,0,s,0,0,0,0,1)),w.push(u(.14,.74,2.44,2.22,2.24,0,$)),w.push(u(.58,1.76,2.12,.5,1.82,0,[.16,.18,.21],0,0,0,0,4));for(let V of[-1,1]){w.push(u(.46,.94,.06,.5,1.76,V*1.08,P,0,0,0,0,5));for(let ae of[1.44,1.66])w.push(m(.08,.08,.14,8,.5,ae,V*1.14,k,0,0,"x",Math.PI*.5,3))}w.push(g([[-4.04,.94],[.22,.94],[.22,2.94],[-3.88,2.94],[-4.06,2.78]],2.26,.05,$,0,0,0,-1,{noseTaper:0,tailTaper:.04,crownY:.03,swell:.015}));for(let V of[-3.22,-1.86,-.5]){w.push(u(1.06,1.24,2.37,V,1.76,0,P,0,0,0,0,5));for(let ae=1.28;ae<=2.26;ae+=.16)w.push(u(1.02,.025,2.39,V,ae,0,[.58,.6,.64],0,0,0,0,5));w.push(u(.84,.045,2.4,V,1.22,0,r,0,0,0,0,3))}w.push(m(.18,.24,.34,10,-.45,3.14,0,$,0,0,"y",0,0)),w.push(m(.11,.11,.56,10,-.22,3.36,0,k,0,0,"z",Math.PI*.5-.32,3));for(let V of[-3.4,-1.2,.05])w.push(u(.12,.22,.96,V,3.04,.32,a));for(let V of[-.04,.68])w.push(u(5.1,.12,.07,-1.6,3.16,V,P,0,0,0,0,5));for(let V=-3.95;V<=.75;V+=.52)w.push(u(.05,.05,.72,V,3.16,.32,r,0,0,0,0,3));w.push(u(.28,.07,1.56,3.18,3,0,a)),w.push(u(.24,.18,.56,3.18,3.12,-.44,D,5)),w.push(u(.24,.18,.56,3.18,3.12,.44,F,4)),w.push(u(.1,.14,.28,3.92,1.38,-.42,D,5)),w.push(u(.1,.14,.28,3.92,1.38,.42,F,4));for(let V of[-1,1])w.push(u(.14,.44,.09,3.52,2.1,V*1.28,a)),w.push(u(.12,.22,.38,3.92,.74,V*.84,c,1)),w.push(u(.1,.24,.4,-4.08,.92,V*.88,l,2));return x(w,[2.78],1.02,.47,.28,null,r,!1),x(w,[-1.52,-2.72],1.02,.47,.26,null,r,!0),$e(w)},Ce=()=>{let w=[];w.push(u(11.3,.24,2.4,0,.42,0,o)),w.push(g([[-5.68,.44],[5.58,.44],[5.72,.72],[5.68,2.28],[-5.68,2.28]],2.42,.06,[1,1,1],0,1,0,-1,{noseTaper:.06,tailTaper:.04,crownY:.02,swell:.015})),w.push(g([[-5.68,2.22],[5.66,2.22],[5.52,3.96],[5.24,4.12],[-.5,4.12],[-.56,3.16],[-5.68,3.16]],2.4,.06,e,0,0,0,-1,{noseTaper:.06,tailTaper:.04,crownY:.05,swell:.015})),w.push(g([[.35,4.14],[3.85,4.14],[3.5,4.38],[.7,4.38]],1.66,.04,[.84,.86,.88],0,0,0,4));for(let $ of[-1,1])w.push(u(5.1,.07,.07,-3.12,3.44,$*1.18,r,0,0,0,0,3)),w.push(u(5.05,.42,.06,-3.12,3.18,$*1.18,s,0,0,0,0,1));for(let $=-5.1;$<=-1.2;$+=.92)for(let oe of[-1,1])w.push(u(.42,.14,.74,$+.08,2.74,oe*.66,[.16,.18,.22],0,0,0,0,4)),w.push(u(.12,.56,.72,$-.12,3.06,oe*.66,[1,1,1],0,1,.18,0,4)),w.push(m(.018,.018,.72,6,$-.17,3.35,oe*.66,r,0,0,"x",Math.PI*.5,3));w.push(u(10.65,.86,2.6,.08,1.62,0,s,0,0,0,0,1)),w.push(u(5.96,1.02,2.58,2.58,3.24,0,s,0,0,0,0,1)),w.push(u(.1,1.08,2.26,5.66,1.56,0,s,0,0,0,0,1)),w.push(u(.1,1.12,2.22,5.56,3.26,0,s,0,0,.08,0,1)),w.push(u(.08,.24,1.58,5.68,2.38,0,h,3));for(let $ of[-1,1])w.push(u(.12,.2,.42,5.74,.78,$*.86,c,1)),w.push(u(.1,.34,.32,-5.74,1.04,$*.92,l,2)),w.push(u(.24,.34,.1,5.84,2.08,$*1.24,a));return x(w,[3.65],1.08,.48,.28,1.14,r,!1),x(w,[-2.55,-3.8],1.08,.48,.26,1.14,r,!0),$e(w)},pe=()=>{let w=[];w.push(u(11.3,.22,2.4,0,.44,0,o)),w.push(g([[-5.66,.48],[5.52,.48],[5.72,.82],[5.64,2.38],[5.38,3.54],[5.08,3.66],[-5.46,3.66],[-5.68,3.44]],2.4,.08,[1,1,1],0,1,0,-1,{noseTaper:.07,tailTaper:.04,crownY:.05,swell:.02})),w.push(u(10.82,1.14,2.62,-.06,2.74,0,s,0,0,0,0,1)),w.push(g([[5.36,1.44],[5.66,1.44],[5.4,3.48],[5.16,3.48]],2.24,0,s,0,0,0,1)),w.push(u(.14,.16,2.36,5.56,2.66,0,[1,1,1],0,1)),w.push(u(.1,.22,1.44,5.54,2.86,0,h,3));for(let $ of[-1,1])w.push(u(2.2,.14,.06,3.95,2.56,$*1.315,r,0,0,-.34,0,3)),w.push(u(5.4,.05,.05,.2,1.54,$*1.315,r,0,0,0,0,3)),w.push(u(.14,.22,.46,5.74,.86,$*.86,c,1)),w.push(u(.1,.36,.38,-5.74,1.18,$*.88,l,2)),w.push(u(.26,.34,.1,5.84,2.2,$*1.24,a));return w.push(g([[-2.2,3.68],[2.4,3.68],[1.95,3.98],[-1.75,3.98]],1.66,.04,e,0,0,0,4)),x(w,[3.62],1.08,.49,.28,1.14,r,!1),x(w,[-2.7,-3.92],1.08,.49,.26,1.14,r,!0),$e(w)},Re=()=>{let w=[];w.push(u(11.35,.18,2.4,0,.36,0,o)),w.push(g([[-5.68,.38],[5.58,.38],[5.74,.72],[5.66,2.86],[5.44,3.16],[-5.5,3.16],[-5.7,2.94]],2.4,.06,e,0,0,0,-1,{noseTaper:.07,tailTaper:.04,crownY:.05,swell:.02})),w.push(u(11.38,.72,2.58,-.02,.92,0,[1,1,1],0,1)),w.push(u(10.88,1.14,2.59,-.02,2.26,0,s,0,0,0,0,1)),w.push(u(.1,1.38,2.26,5.68,2.12,0,s,0,0,.08,0,1)),w.push(u(.08,.26,1.72,5.68,2.94,0,h,3)),w.push(g([[-3.85,3.18],[3.55,3.18],[3.15,3.46],[-3.45,3.46]],1.86,.04,[.9,.92,.94],0,0,0,4)),w.push(u(6.9,.07,1.94,-.15,3.24,0,[1,1,1],0,1));for(let $ of[-1,1])w.push(u(.12,.2,.42,5.76,.78,$*.86,c,1)),w.push(u(.1,.34,.34,-5.74,1.06,$*.9,l,2)),w.push(u(.24,.32,.1,5.84,1.98,$*1.24,a));return x(w,[3.6,-3.15],1.08,.48,.28,1.14,r,!1),$e(w)},M=()=>{let w=[];return C(w,2,[1,1,1],!0),w.push(u(.04,.14,.08,.48,1.15,-.08,a,0,0,-.25)),R(w,{x:-.06,ySeat:.8,lean:-.14,jacketPt:1,helmetPt:1,hasBackpack:!1}),w.push(u(.46,.46,.48,-.64,1.08,0,[1,1,1],0,1,0,0,4)),w.push(u(.48,.08,.5,-.64,1.32,0,a,0,0,0,0,4)),w.push(u(.49,.06,.51,-.64,1.08,0,[.95,.96,.96],0,0,0,0,4)),$e(w)},X=()=>{let w=[];return C(w,0,[.16,.17,.2],!0),R(w,{x:.02,ySeat:.8,lean:-.14,jacketPt:1,helmetPt:3,footX:.24,footY:.34}),R(w,{x:-.44,ySeat:.84,lean:-.06,jacketPt:2,helmetPt:0,helmetCol:[.88,.88,.9],isPillion:!0,footX:-.24,footY:.36,footZ:.24}),$e(w)},Z=()=>{let w=[];for(let $ of[.72,-.66])w.push(m(.3,.3,.16,10,$,.3,0,[.05,.052,.056],0,0,"x",Math.PI*.5,2)),w.push(m(.17,.17,.17,8,$,.3,0,r,0,0,"x",Math.PI*.5,3));return w.push(g([[.36,.36],[.84,.44],[.94,.78],[.76,1.12],[.5,1.12],[.34,.64]],.54,.04,[1,1,1],0,2)),w.push(u(.06,.42,.42,.68,1.28,0,s,0,0,.36,0,1)),w.push(u(.84,.28,.44,.02,.48,0,a,0,0,0,0,4)),w.push(g([[-.94,.58],[-.14,.46],[-.08,.78],[-.88,.88]],.48,.035,[1,1,1],0,2)),w.push(u(.86,.16,.4,-.32,.84,0,[.08,.085,.1],0,0,.06,0,4)),w.push(m(.07,.058,.58,7,-.48,.4,.24,a,0,0,"z",Math.PI*.5+.18,4)),w.push(u(.08,.14,.32,.94,.86,0,c,1)),w.push(u(.08,.14,.3,-.96,.76,0,l,2)),R(w,{x:-.14,ySeat:.84,lean:-.08,jacketPt:1,helmetPt:3,gripX:.42,gripY:1.08,gripZ:.32,footX:.24,footY:.36,hasBackpack:!0}),$e(w)},me=()=>{let w=[];w.push(m(.32,.32,.14,10,.72,.32,0,[.05,.052,.056],0,0,"x",Math.PI*.5,2)),w.push(m(.2,.2,.15,8,.72,.32,0,[.76,.78,.82],0,0,"x",Math.PI*.5,3)),w.push(m(.32,.32,.18,10,-.68,.32,0,[.05,.052,.056],0,0,"x",Math.PI*.5,2)),w.push(m(.2,.2,.19,8,-.68,.32,0,[.76,.78,.82],0,0,"x",Math.PI*.5,3));for(let $ of[-1,1])w.push(m(.028,.024,.64,6,.6,.6,$*.1,[.82,.68,.22],0,0,"z",.36,3));return w.push(u(.56,.4,.34,.04,.48,0,[.14,.15,.17],0,0,0,0,4)),w.push(g([[.24,.44],[.84,.56],[.96,.86],[.68,1.06],[.34,1.02],[-.14,.86],[-.18,.56]],.44,.03,[1,1,1],0,2)),w.push(u(.22,.16,.32,.76,1.08,0,s,0,0,.62,0,1)),w.push(g([[-.98,.98],[-.42,.76],[-.14,.78],[-.88,1.06]],.3,.025,[1,1,1],0,2)),w.push(m(.06,.045,.56,7,-.52,.48,.2,r,0,0,"z",Math.PI*.5+.36,3)),w.push(u(.08,.11,.28,.96,.84,0,c,1)),w.push(u(.07,.09,.2,-.98,.98,0,l,2)),R(w,{x:-.22,ySeat:.82,lean:-.58,jacketPt:1,helmetPt:3,isSport:!0,gripX:.44,gripY:.92,gripZ:.28,footX:-.26,footY:.42,footZ:.22}),$e(w)},Ee=()=>{let w=[],$=[.16,.56,.88],oe=[.06,.28,.64],k=[.68,.52,.34],V=[.18,.24,.3];C(w,2,[1,1,1],!0),R(w,{x:-.02,ySeat:.8,lean:-.14,jacketPt:1,helmetPt:3}),w.push(u(.62,.1,.86,-.58,.84,0,V,0,0,0,0,4));for(let ae of[-1,1])w.push(u(.62,.44,.26,-.58,.72,ae*.34,V,0,0,0,0,4)),w.push(m(.135,.135,.38,8,-.56,1.04,ae*.34,$,0,0,"y",0,1)),w.push(m(.055,.075,.1,7,-.56,1.26,ae*.34,oe,0,0,"y",0,0));return w.push(u(.46,.36,.4,-.58,1.08,0,k,0,0,0,0,4)),$e(w)},se=()=>{let w=[],$=[.88,.3,.08],oe=[.14,.13,.12],k=[.88,.84,.74];w.push(g([[-1.08,.28],[.82,.28],[1.14,.44],[1.16,.96],[.72,1.02],[-1.06,.96],[-1.14,.56]],1.24,.06,$,0,0)),w.push(u(.12,.08,1.18,1.22,.46,0,r,0,0,0,0,3)),w.push(m(.24,.24,.22,8,.94,.38,0,$,0,0,"x",Math.PI*.5)),w.push(u(.08,.58,1.08,.86,1.32,0,s,0,0,.14,0,1)),w.push(u(.1,.62,.08,.84,1.32,0,$,0,0,.14)),w.push(g([[-1.12,1.66],[.78,1.66],[.64,1.84],[-1.02,1.84]],1.32,.04,oe,0,0,0,4));for(let V of[-1,1])w.push(u(.08,.78,.08,-1.04,1.3,V*.6,$)),w.push(u(.08,.76,.08,.54,1.3,V*.58,$)),w.push(u(1.52,.1,.08,-.26,1.64,V*.64,k,0,0,0,0,4)),w.push(u(.06,.12,.22,-1.16,.74,V*.44,l,2));return w.push(y(.13,.28,.24,1.12,0,[.22,.34,.52],0,0,0,0,4)),w.push(v(.11,.26,1.44,0,_,0,0,1,1.08,.96,4)),w.push(u(.08,.16,.2,1.2,.86,0,c,1)),w.push(m(.22,.22,.13,8,.94,.22,0,[.05,.05,.06],0,0,"x",Math.PI*.5,2)),x(w,[-.74],.58,.22,.13,null,r),$e(w)},_e=()=>{let w=[],$=[.96,.8,.12],oe=[.94,.95,.94];w.push(u(3.86,.14,1.56,0,.3,0,o)),w.push(g([[-1.96,.34],[1.86,.34],[2,.54],[1.96,1.12],[1.68,1.78],[1.46,1.88],[-1.84,1.88],[-1.98,1.72]],1.54,.05,[1,1,1],0,1,0,-1,{noseTaper:.12,tailTaper:.07,crownY:.035,swell:.025,wheelXs:[1.26,-1.24],wheelR:.28})),b(w,[1.26,-1.24],.3,.29,.78),w.push(u(3.38,.1,1.52,-.18,1.88,0,oe,0,0)),w.push(u(3.98,.16,1.66,-.02,.96,0,$,0,0)),w.push(u(.2,.16,.78,1.46,1.98,0,$,3)),w.push(g([[1.82,1.14],[1.96,1.14],[1.68,1.76],[1.56,1.76]],1.44,0,s,0,0,0,1)),w.push(u(3.26,.54,1.66,-.26,1.44,0,s,0,0,0,0,1)),w.push(u(.86,1.14,.08,-.22,1.1,-.8,[.05,.055,.07],0,0,0,0,4));for(let k of[-1,1])w.push(u(.1,.16,.28,2.02,.78,k*.54,c,1)),w.push(u(.08,.26,.24,-2,.84,k*.6,l,2)),w.push(u(.12,.18,.08,1.72,1.34,k*.88,a));return x(w,[1.26,-1.24],.7,.28,.18,.74,r),$e(w)};return{evMicro:z(),_evMicroBox:E([[2.96,.74,1.48,0,.66,0,[1,1,1],0,1],[2.4,.56,1.38,-.1,1.3,0,s,0,0,1],[2.04,.08,1.26,-.18,1.6,0,a],[.08,.1,1.32,1.5,.9,0,c,1],[.08,.1,1.28,-1.5,.92,0,l,2],...A([.98,-.98],.68,.26,.18)]),patwal:W(),_patwalBox:E([[4.44,.76,1.82,0,.74,0,[.95,.96,.97],0],[4.46,.24,1.85,0,.76,0,[.05,.18,.46],0],[2.66,.6,1.64,-.26,1.4,0,s,0,0,1],[.24,.14,.44,-.18,1.86,-.3,F,4],[.24,.14,.44,-.18,1.86,.3,D,5],[.09,.16,.36,2.24,.86,.6,c,1],[.09,.16,.36,2.24,.86,-.6,c,1],[.09,.18,.4,-2.24,.94,.6,l,2],[.09,.18,.4,-2.24,.94,-.6,l,2],...A([1.4,-1.38],.84,.35,.24)]),ambulance:N(),_ambulanceBox:E([[5.04,1.82,1.88,0,1.3,0,[.97,.97,.97],0],[5.06,.22,1.92,0,1.02,0,[.86,.08,.1],0],[.1,.66,1.68,2.5,1.62,0,s,0,0,1],[.24,.16,.48,1.52,2.34,-.34,D,5],[.24,.16,.48,1.52,2.34,.34,F,4],[.08,.18,.34,2.54,.82,.66,c,1],[.08,.18,.34,2.54,.82,-.66,c,1],[.08,.36,.22,-2.54,.96,.76,l,2],[.08,.36,.22,-2.54,.96,-.76,l,2],...A([1.56,-1.48],.84,.35,.24)]),vanCommuter:H(),_vanCommuterBox:E([[5.12,1.78,1.84,0,1.28,0,[1,1,1],0,1],[4.24,.64,1.88,-.22,1.56,0,s,0,0,1],[.1,.64,1.66,2.56,1.58,0,s,0,0,1],[.08,.18,.34,2.6,.84,.66,c,1],[.08,.18,.34,2.6,.84,-.66,c,1],[.08,.36,.22,-2.58,.94,.76,l,2],[.08,.36,.22,-2.58,.94,-.76,l,2],...A([1.6,-1.52],.84,.35,.24)]),truckBak:B(),_truckBakBox:E([[2.08,1.82,2.22,2.82,1.72,0,[1,1,1],0,1],[5.58,1.02,2.34,-1.24,1.58,0,[.46,.3,.15],0,0,4],[5.42,1.24,2.24,-1.24,2.66,0,[1,1,1],0,2,4],[.1,.68,1.96,3.84,2.02,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,c,1],[.08,.2,.36,3.9,.74,-.8,c,1],[.08,.22,.4,-4.06,.86,.84,l,2],[.08,.22,.4,-4.06,.86,-.84,l,2],...A([2.85,-1.55,-2.72],1.02,.46,.28)]),truckMixer:q(),_truckMixerBox:E([[2.08,1.94,2.22,2.82,1.8,0,[1,1,1],0,1],[4.6,1.9,2.06,-1.08,2.28,0,[.94,.95,.96],0],[1.1,1.96,2.1,-.8,2.28,0,[1,1,1],0,1],[.1,.72,1.96,3.84,2.12,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,c,1],[.08,.2,.36,3.9,.74,-.8,c,1],[.08,.22,.4,-4.06,.86,.84,l,2],[.08,.22,.4,-4.06,.86,-.84,l,2],...A([2.85,-1.55,-2.72],1.02,.46,.28)]),truckTank:ne(),_truckTankBox:E([[2.08,1.94,2.22,2.82,1.8,0,[.84,.08,.1],0],[3.5,1.76,2.2,-.42,2.08,0,[.96,.96,.97],0],[1.7,1.78,2.22,-3.02,2.08,0,[.84,.08,.1],0],[.1,.72,1.96,3.84,2.12,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,c,1],[.08,.2,.36,3.9,.74,-.8,c,1],[.08,.22,.4,-4.06,.86,.84,l,2],[.08,.22,.4,-4.06,.86,-.84,l,2],...A([2.85,-1.55,-2.72],1.02,.46,.28)]),truckDump:ce(),_truckDumpBox:E([[2.08,1.94,2.22,2.82,1.8,0,[1,1,1],0,1],[5.4,1.62,2.28,-1.24,1.88,0,[1,1,1],0,2,4],[4.3,.48,1.92,-1.24,2.88,0,[.34,.3,.25],0,0,4],[.1,.72,1.96,3.84,2.12,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,c,1],[.08,.2,.36,3.9,.74,-.8,c,1],[.08,.22,.4,-4.06,.86,.84,l,2],[.08,.22,.4,-4.06,.86,-.84,l,2],...A([2.85,-1.55,-2.72],1.02,.46,.28)]),truckSampah:ee(),_truckSampahBox:E([[2.08,1.82,2.22,2.82,1.72,0,[.95,.4,.12],0],[5.52,1.98,2.3,-1.2,2.02,0,[.95,.4,.12],0],[4.2,.34,2.34,-.58,2.06,0,[.95,.95,.94],0],[.24,.16,.62,2.86,2.74,0,h,3],[.1,.68,1.96,3.84,2.02,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,c,1],[.08,.2,.36,3.9,.74,-.8,c,1],[.08,.22,.4,-4.06,.86,.84,l,2],[.08,.22,.4,-4.06,.86,-.84,l,2],...A([2.85,-1.55,-2.72],1.02,.46,.28)]),truckFire:ie(),_truckFireBox:E([[7.6,2.02,2.34,-.1,1.92,0,[.8,.07,.09],0],[7.64,.16,2.38,-.1,1.24,0,[.97,.97,.97],0],[4.2,1.18,2.37,-1.72,1.96,0,P,0,0,5],[5.2,.16,.8,-1.2,3.08,0,P,0,0,5],[.24,.18,.56,3.18,3.1,-.44,D,5],[.24,.18,.56,3.18,3.1,.44,F,4],[.1,.72,2.04,3.82,2.22,0,s,0,0,1],[.1,.22,.38,3.9,.74,.84,c,1],[.1,.22,.38,3.9,.74,-.84,c,1],[.1,.24,.4,-4.08,.92,.88,l,2],[.1,.24,.4,-4.08,.92,-.88,l,2],...A([2.78,-1.52,-2.72],1.02,.47,.28)]),busDouble:Ce(),_busDoubleBox:E([[11.36,1.84,2.46,0,1.36,0,[1,1,1],0,1],[6.2,1.84,2.44,2.58,3.16,0,e,0],[5.1,.96,2.42,-3.12,2.74,0,e,0],[10.6,.84,2.52,.08,1.62,0,s,0,0,1],[5.9,1,2.5,2.58,3.24,0,s,0,0,1],[.08,.24,1.56,5.68,2.38,0,h,3],[.1,.2,.42,5.74,.78,.86,c,1],[.1,.2,.42,5.74,.78,-.86,c,1],[.1,.34,.32,-5.74,1.04,.92,l,2],[.1,.34,.32,-5.74,1.04,-.92,l,2],...A([3.65,-2.55,-3.8],1.08,.48,.28)]),busCoach:pe(),_busCoachBox:E([[11.34,3.18,2.44,0,2.06,0,[1,1,1],0,1],[10.8,1.12,2.5,-.06,2.74,0,s,0,0,1],[4.5,.26,1.64,.15,3.78,0,e,0,0,4],[.1,.22,1.44,5.58,2.86,0,h,3],[.1,.22,.44,5.72,.86,.86,c,1],[.1,.22,.44,5.72,.86,-.86,c,1],[.1,.36,.38,-5.72,1.18,.88,l,2],[.1,.36,.38,-5.72,1.18,-.88,l,2],...A([3.62,-2.7,-3.92],1.08,.49,.28)]),busSingle:Re(),_busSingleBox:E([[11.36,2.76,2.44,0,1.78,0,e,0],[11.38,.72,2.48,-.02,.92,0,[1,1,1],0,1],[10.86,1.12,2.5,-.02,2.26,0,s,0,0,1],[7.2,.26,1.88,-.15,3.28,0,[.9,.92,.94],0,0,4],[.08,.26,1.7,5.68,2.94,0,h,3],[.1,.2,.42,5.74,.78,.86,c,1],[.1,.2,.42,5.74,.78,-.86,c,1],[.1,.34,.34,-5.74,1.06,.9,l,2],[.1,.34,.34,-5.74,1.06,-.9,l,2],...A([3.6,-3.15],1.08,.48,.28)]),motoOjol:M(),_motoOjolBox:E([[1.68,.44,.36,0,.62,0,[1,1,1],0,2],...[.62,-.6].map(w=>[.56,.56,.13,w,.28,0,[.05,.05,.06],0,0,2]),[.4,.58,.4,-.06,1.2,0,[1,1,1],0,1],[.27,.27,.27,-.02,1.66,0,[1,1,1],0,1],[.46,.46,.48,-.64,1.08,0,[1,1,1],0,1],[.06,.12,.16,.82,.8,0,c,1],[.06,.1,.18,-.92,.72,0,l,2]]),motoPillion:X(),_motoPillionBox:E([[1.72,.44,.36,0,.62,0,[.16,.17,.2],0],...[.62,-.6].map(w=>[.56,.56,.13,w,.28,0,[.05,.05,.06],0,0,2]),[.38,.58,.4,.02,1.2,0,[1,1,1],0,1],[.26,.26,.26,.04,1.66,0,[1,1,1],0,3],[.38,.58,.4,-.44,1.22,0,[1,1,1],0,2],[.26,.26,.26,-.42,1.68,0,[.88,.88,.9],0],[.06,.12,.16,.82,.8,0,c,1],[.06,.1,.18,-.92,.72,0,l,2]]),motoMaxi:Z(),_motoMaxiBox:E([[1.86,.54,.48,0,.66,0,[1,1,1],0,2],[.12,.4,.4,.68,1.24,0,s,0,0,1],...[.72,-.66].map(w=>[.6,.6,.16,w,.3,0,[.05,.05,.06],0,0,2]),[.42,.6,.42,-.14,1.24,0,[1,1,1],0,1],[.28,.28,.28,-.1,1.7,0,[1,1,1],0,3],[.07,.14,.28,.94,.86,0,c,1],[.07,.14,.28,-.96,.76,0,l,2]]),motoSport:me(),_motoSportBox:E([[1.88,.52,.42,0,.68,0,[1,1,1],0,2],...[.72,-.68].map(w=>[.64,.64,.16,w,.32,0,[.05,.05,.06],0,0,2]),[.56,.44,.4,-.1,1.18,0,[1,1,1],0,1],[.28,.26,.26,.16,1.48,0,[1,1,1],0,3],[.08,.11,.26,.96,.84,0,c,1],[.07,.09,.2,-.98,.98,0,l,2]]),motoCargo:Ee(),_motoCargoBox:E([[1.72,.44,.36,0,.62,0,[1,1,1],0,2],...[.62,-.6].map(w=>[.56,.56,.13,w,.28,0,[.05,.05,.06],0,0,2]),[.4,.58,.4,-.02,1.2,0,[1,1,1],0,1],[.26,.26,.26,.02,1.66,0,[1,1,1],0,3],[.64,.56,.92,-.58,.92,0,[.16,.56,.88],0],[.06,.12,.16,.82,.8,0,c,1],[.06,.1,.18,-.92,.72,0,l,2]]),bajajOrg:se(),_bajajOrgBox:E([[2,.85,1.26,-.12,.82,0,[.88,.3,.08],0],[1.76,.14,1.32,-.18,1.76,0,[.14,.13,.12],0,0,4],[.1,.56,1.12,.84,1.32,0,s,0,0,1],[.08,.16,.2,1.2,.86,0,c,1],[.06,.12,.22,-1.16,.74,.44,l,2],[.06,.12,.22,-1.16,.74,-.44,l,2],[.44,.44,.13,.94,.22,0,[.05,.05,.06],0,0,2],...A([-.74],.58,.22,.13)]),angkot:_e(),_angkotBox:E([[3.96,1.54,1.58,0,1.12,0,[1,1,1],0,1],[3.98,.16,1.62,0,.96,0,[.96,.8,.12],0],[3.26,.52,1.62,-.26,1.44,0,s,0,0,1],[.1,.56,1.44,1.94,1.42,0,s,0,0,1],[.2,.16,.76,1.46,1.96,0,[.96,.8,.12],3],[.08,.16,.28,2,.78,.54,c,1],[.08,.16,.28,2,.78,-.54,c,1],[.08,.26,.24,-2,.84,.6,l,2],[.08,.26,.24,-2,.84,-.6,l,2],...A([1.26,-1.24],.7,.28,.18)])}}function id({colorize:i,fillAttr:e}){let t=[.95,.955,.95],n=[.06,.25,.64],s=[.14,.54,.86],r=[.065,.095,.135],a=[.78,.8,.84],o=[.1,.105,.12],c=[.145,.155,.175],l=[1,.96,.88],h=[.9,.07,.05],f=[1,.62,.14],d=(M,X)=>X>=0?X:M===r?1:M===a?3:M===o||M===c?4:0,p=(M,X,Z=0,me=0,Ee=-1)=>{let se=M.index?M.toNonIndexed():M;return se.attributes.uv&&se.deleteAttribute("uv"),se.attributes.normal||se.computeVertexNormals(),i(se,()=>X),e(se,"aLight",1,[Z]),e(se,"aPaint",1,[me]),e(se,"aMatId",1,[d(X,Ee)]),se},b=(M,X,Z,me=.84)=>{let Ee=M.attributes.position,se=Math.max(.05,Z-X);for(let _e=0;_e<Ee.count;_e++){let w=Ee.getY(_e);if(w>X){let $=Math.min(1,(w-X)/se),oe=1-(1-me)*($*$*(3-2*$));Ee.setZ(_e,Ee.getZ(_e)*oe)}}return M.computeVertexNormals(),M},u=(M,X,Z,me,Ee,se,_e,w=0,$=0,oe=0,k=0,V=-1)=>{let ae=new mn(M,X,Z);return oe&&ae.rotateZ(oe),k&&ae.rotateX(k),ae.translate(me,Ee,se),p(ae,_e,w,$,V)},g=(M,X=.28)=>{let Z=[];for(let me=0;me<M.length;me++){let Ee=M[me],se=M[(me+1)%M.length];Z.push(Ee);let _e=Math.hypot(se[0]-Ee[0],se[1]-Ee[1]);if(_e>X){let w=Math.min(10,Math.ceil(_e/X));for(let $=1;$<w;$++){let oe=$/w;Z.push([Ee[0]+(se[0]-Ee[0])*oe,Ee[1]+(se[1]-Ee[1])*oe])}}}return Z},m=(M,X={})=>{let{noseTaper:Z=.14,tailTaper:me=.11,endFrac:Ee=.22,crownY:se=.045,swell:_e=.04,rockerTuck:w=.05,wheelXs:$=null,wheelR:oe=.34,flare:k=.042}=X,V=M.attributes.position,ae=1e9,K=-1e9,Q=1e9,O=-1e9,xe=.01;for(let re=0;re<V.count;re++){let Le=V.getX(re),Ie=V.getY(re),ye=Math.abs(V.getZ(re));Le<ae&&(ae=Le),Le>K&&(K=Le),Ie<Q&&(Q=Ie),Ie>O&&(O=Ie),ye>xe&&(xe=ye)}let Me=Math.max(.2,K-ae),Ae=Math.max(.1,O-Q);for(let re=0;re<V.count;re++){let Le=V.getX(re),Ie=V.getY(re),ye=V.getZ(re),I=(Le-ae)/Me,T=(Ie-Q)/Ae,J=Math.min(1,Math.abs(ye)/xe),fe=1;if(I>1-Ee&&Z>0){let ve=(I-(1-Ee))/Ee;fe-=Z*ve*ve}else if(I<Ee&&me>0){let ve=(Ee-I)/Ee;fe-=me*ve*ve}if(fe+=_e*Math.sin(T*Math.PI)-w*(1-T)*(1-T),$&&J>.65)for(let ve=0;ve<$.length;ve++){let Te=Le-$[ve],ue=Ie-(oe+.06),be=Math.hypot(Te,ue);if(be<oe*1.48&&Ie>oe*.45){let De=Math.cos(Math.min(1,be/(oe*1.48))*Math.PI*.5);fe+=k*De*De}}let le=se*T*(1-J*J);V.setXYZ(re,Le,Ie+le,ye*fe)}return M.computeVertexNormals(),M},y=(M,X,Z,me,Ee,se=o)=>{for(let _e of X)for(let w of[-1,1]){let $=new Zs(me+.055,.038,6,10,Math.PI*1.04);$.rotateZ(-.02),$.translate(_e,Z,w*Ee),M.push(p($,se,0,0,4))}},v=(M,X,Z,me,Ee=0,se=0,_e=0,w=-1,$=null)=>{let oe=$?g(M,.34):M,k=new Oi(oe.map(([ae,K])=>new Pe(ae,K))),V=new rs(k,{depth:X,bevelEnabled:Z>0,bevelThickness:Z,bevelSize:Z,bevelSegments:Z>0?3:0,curveSegments:5});return V.translate(0,0,-X*.5+_e),$?m(V,$):V.computeVertexNormals(),p(V,me,Ee,se,w)},x=(M,X,Z,me,Ee,se,_e,w,$=0,oe=0,k="x",V=Math.PI*.5,ae=-1)=>{let K=new Zt(M,X,Z,Math.min(me,14));return k==="x"&&V?K.rotateX(V):k==="z"&&V&&K.rotateZ(V),K.translate(Ee,se,_e),p(K,w,$,oe,ae)},E=(M,X,Z,me,Ee,se,_e=0,w=0,$=0,oe=0,k=-1)=>{let V=new Xr(M,X,2,8);return $&&V.rotateZ($),oe&&V.rotateX(oe),V.translate(Z,me,Ee),p(V,se,_e,w,k)},A=(M,X,Z,me,Ee,se=0,_e=0,w=1,$=1,oe=1,k=-1)=>{let V=new as(M,10,7);return(w!==1||$!==1||oe!==1)&&V.scale(w,$,oe),V.translate(X,Z,me),p(V,Ee,se,_e,k)},_=(M,X,Z,me=.32,Ee=.22,se=null,_e=[.78,.8,.84],w=!1)=>{for(let $ of X)for(let oe of[-1,1]){se!==null&&M.push(x(me+.088,me+.088,.055,12,$,me+.02,oe*se,[.045,.048,.055],0,0,"x",Math.PI*.5,4)),M.push(x(me,me,Ee,12,$,me,oe*Z,[.045,.048,.054],0,0,"x",Math.PI*.5,2)),w&&M.push(x(me,me,Ee*.92,12,$,me,oe*(Z-Ee*1.06),[.045,.048,.054],0,0,"x",Math.PI*.5,2));let k=oe*(Z+Ee*.5+.006);M.push(x(me*.64,me*.64,.022,12,$,me,k,[.16,.17,.2],0,0,"x",Math.PI*.5,4));let V=new Zs(me*.59,me*.07,6,12);V.translate($,me,oe*(Z+Ee*.5+.012)),M.push(p(V,_e,0,0,3));for(let ae=0;ae<5;ae++){let K=ae/5*Math.PI*2;M.push(u(me*.56,me*.11,.024,$+Math.cos(K)*me*.27,me+Math.sin(K)*me*.27,oe*(Z+Ee*.5+.015),_e,0,0,K,0,3))}M.push(x(me*.19,me*.19,.032,8,$,me,oe*(Z+Ee*.5+.018),[.22,.24,.27],0,0,"x",Math.PI*.5,4))}},S=M=>$e(M.map(([X,Z,me,Ee,se,_e,w,$=0,oe=0,k=-1])=>u(X,Z,me,Ee,se,_e,w,$,oe,0,0,k))),L=(M,X,Z=.33,me=.22)=>M.flatMap(Ee=>[[Z*2,Z*2,me,Ee,Z,X,[.05,.05,.06],0,0,2],[Z*2,Z*2,me,Ee,Z,-X,[.05,.05,.06],0,0,2]]),P=()=>{let M=[];M.push(u(3.96,.13,1.72,-.02,.31,0,o)),M.push(v([[-2.1,.34],[2.04,.34],[2.16,.5],[2.14,.8],[1.86,.96],[1.14,1.05],[-1.88,1.09],[-2.12,.94],[-2.16,.52]],1.62,.075,[1,1,1],0,1,0,-1,{noseTaper:.16,tailTaper:.12,crownY:.055,swell:.05,wheelXs:[1.34,-1.32],wheelR:.32})),M.push(b(v([[-1.96,1.01],[1.12,1.01],[.46,1.54],[-1.68,1.58],[-1.96,1.38]],1.52,.04,r,0,0,0,1,{noseTaper:.12,tailTaper:.1,crownY:.04,swell:.02,rockerTuck:0}),1.01,1.6,.84)),M.push(b(v([[-1.7,1.55],[.46,1.52],[.34,1.63],[-1.62,1.66]],1.32,.035,[1,1,1],0,1,0,0,{noseTaper:.1,tailTaper:.08,crownY:.045,swell:0,rockerTuck:0}),1.5,1.68,.95)),y(M,[1.34,-1.32],.34,.33,.89);for(let X of[-1,1])M.push(u(.11,.62,.055,.82,1.29,X*.71,[1,1,1],0,1,.76,X*-.18)),M.push(u(.08,.52,.04,-.14,1.31,X*.71,o,0,0,0,X*-.18)),M.push(u(.11,.52,.055,-1.06,1.31,X*.71,o,0,0,0,X*-.18)),M.push(u(.16,.48,.055,-1.8,1.31,X*.7,[1,1,1],0,1,-.45,X*-.18)),M.push(u(1.72,.045,.045,-.66,1.67,X*.54,a)),M.push(u(.15,.095,.14,.9,1.07,X*.9,[1,1,1],0,1)),M.push(u(.08,.04,.1,.92,1.02,X*.82,o)),M.push(u(.18,.04,.035,.28,.92,X*.89,a)),M.push(u(.18,.04,.035,-.68,.93,X*.89,a));M.push(u(.18,.09,.045,-1.32,1.69,0,o,0,0,-.25)),M.push(u(.06,.24,1.06,2.21,.62,0,o)),M.push(u(.07,.045,1.12,2.22,.74,0,a)),M.push(u(.08,.11,.88,2.2,.39,0,c)),M.push(u(.05,.12,.44,2.22,.46,0,[.95,.95,.95]));for(let X of[-1,1])M.push(u(.08,.13,.38,2.18,.76,X*.6,l,1)),M.push(u(.06,.08,.16,2.18,.46,X*.64,[.95,.95,.9],1)),M.push(u(.08,.17,.44,-2.21,.88,X*.6,h,2));return M.push(u(.05,.055,.88,-2.22,.89,0,[.55,.06,.05],2)),M.push(u(.1,.16,1.56,-2.18,.41,0,c)),M.push(u(.05,.12,.42,-2.22,.66,0,[.94,.94,.94])),_(M,[1.34,-1.32],.8,.32,.22,.89),$e(M)},F=()=>{let M=[];M.push(u(3.48,.11,1.62,-.02,.28,0,o)),M.push(v([[-1.78,.31],[1.74,.31],[1.86,.46],[1.84,.74],[1.56,.88],[.96,.97],[-1.58,1.02],[-1.8,.86],[-1.84,.48]],1.54,.068,[1,1,1],0,1,0,-1,{noseTaper:.17,tailTaper:.14,crownY:.05,swell:.05,wheelXs:[1.14,-1.16],wheelR:.29})),M.push(b(v([[-1.66,.95],[.94,.95],[.34,1.44],[-1.24,1.46],[-1.66,1.24]],1.44,.038,r,0,0,0,1,{noseTaper:.13,tailTaper:.12,crownY:.035,swell:.02,rockerTuck:0}),.95,1.48,.83)),M.push(b(v([[-1.3,1.44],[.36,1.42],[.24,1.51],[-1.24,1.53]],1.24,.03,[1,1,1],0,1,0,0,{noseTaper:.1,tailTaper:.08,crownY:.04,swell:0,rockerTuck:0}),1.4,1.54,.94)),y(M,[1.14,-1.16],.31,.3,.84),M.push(u(.24,.055,1.22,-1.34,1.5,0,[1,1,1],0,1,.12));for(let X of[-1,1])M.push(u(.1,.56,.05,.65,1.21,X*.67,[1,1,1],0,1,.78,X*-.18)),M.push(u(.07,.48,.04,-.22,1.22,X*.67,o,0,0,0,X*-.18)),M.push(u(.14,.48,.05,-1.36,1.21,X*.66,[1,1,1],0,1,-.58,X*-.18)),M.push(u(.13,.085,.13,.72,1,X*.84,[1,1,1],0,1)),M.push(u(.07,.12,.34,1.88,.72,X*.55,l,1)),M.push(u(.07,.18,.36,-1.87,.84,X*.56,h,2));return M.push(u(.06,.22,.94,1.9,.56,0,o)),M.push(u(.07,.04,.98,1.91,.66,0,a)),M.push(u(.09,.14,1.44,-1.86,.38,0,c)),_(M,[1.14,-1.16],.76,.29,.2,.84),$e(M)},D=()=>{let M=[];M.push(u(4.24,.16,1.84,-.02,.38,0,o));for(let X of[-1,1])M.push(u(2.12,.06,.16,-.02,.36,X*.96,a));M.push(v([[-2.24,.42],[2.18,.42],[2.32,.6],[2.3,.98],[2,1.14],[1.16,1.2],[-2.02,1.24],[-2.26,1.08],[-2.3,.62]],1.76,.08,[1,1,1],0,1,0,-1,{noseTaper:.14,tailTaper:.11,crownY:.055,swell:.045,wheelXs:[1.44,-1.42],wheelR:.38,flare:.055})),M.push(b(v([[-2.08,1.16],[1.14,1.16],[.54,1.76],[-1.84,1.8],[-2.08,1.56]],1.62,.042,r,0,0,0,1,{noseTaper:.12,tailTaper:.1,crownY:.04,swell:.02,rockerTuck:0}),1.16,1.8,.86)),M.push(b(v([[-1.88,1.78],[.54,1.75],[.42,1.87],[-1.8,1.9]],1.44,.038,[1,1,1],0,1,0,0,{noseTaper:.1,tailTaper:.08,crownY:.045,swell:0,rockerTuck:0}),1.74,1.9,.96)),y(M,[1.44,-1.42],.4,.39,.96);for(let X of[-1,1])M.push(u(.12,.68,.06,.86,1.48,X*.77,[1,1,1],0,1,.7,X*-.15)),M.push(u(.09,.6,.045,-.12,1.5,X*.77,o,0,0,0,X*-.15)),M.push(u(.12,.6,.055,-1.08,1.5,X*.77,o,0,0,0,X*-.15)),M.push(u(.18,.56,.06,-1.94,1.5,X*.76,[1,1,1],0,1,-.35,X*-.15)),M.push(u(2.04,.055,.055,-.68,1.92,X*.6,a)),M.push(u(.16,.11,.15,.94,1.24,X*.98,[1,1,1],0,1)),M.push(u(.2,.045,.04,.28,1.06,X*.96,a)),M.push(u(.2,.045,.04,-.74,1.06,X*.96,a)),M.push(u(.09,.15,.42,2.34,.92,X*.64,l,1)),M.push(u(.09,.2,.48,-2.35,1.02,X*.64,h,2));return M.push(u(.08,.34,1.18,2.36,.78,0,o)),M.push(u(.09,.06,1.22,2.37,.9,0,a)),M.push(u(.12,.15,1.1,2.35,.48,0,a)),M.push(u(.12,.2,1.72,-2.32,.5,0,c)),M.push(u(.2,.1,.05,-1.44,1.94,0,o,0,0,-.22)),_(M,[1.44,-1.42],.87,.38,.26,.96),$e(M)},R=()=>{let M=[];M.push(u(4.42,.16,1.66,-.04,.38,0,o)),M.push(v([[.02,.42],[2.16,.42],[2.28,.58],[2.26,.96],[1.92,1.12],[1.22,1.18],[.02,1.18]],1.68,.065,[1,1,1],0,1,0,-1,{noseTaper:.14,tailTaper:0,crownY:.04,swell:.035,wheelXs:[1.46],wheelR:.35})),y(M,[1.46,-1.36],.37,.36,.92),M.push(b(v([[.08,1.14],[1.2,1.14],[.76,1.72],[.08,1.74]],1.56,.038,r,0,0,0,1),1.14,1.74,.86)),M.push(b(v([[.06,1.72],[.76,1.7],[.68,1.8],[.06,1.82]],1.4,.032,[1,1,1],0,1,0,0),1.68,1.82,.95)),M.push(u(2.26,.14,1.74,-1.16,.62,0,o));for(let X of[-1,1])M.push(u(2.26,.54,.1,-1.16,.92,X*.84,[1,1,1],0,1)),M.push(u(2.28,.05,.12,-1.16,1.2,X*.84,o)),M.push(u(.14,.1,.14,1.04,1.22,X*.92,o)),M.push(u(.08,.15,.38,2.3,.88,X*.6,l,1)),M.push(u(.08,.22,.24,-2.31,.86,X*.76,h,2));M.push(u(.1,.54,1.76,-2.26,.92,0,[1,1,1],0,1)),M.push(u(.12,.18,1.76,-2.28,.48,0,c)),M.push(u(.08,.3,1.12,2.32,.76,0,o)),M.push(u(.09,.05,1.14,2.33,.88,0,a)),M.push(v([[-2.04,.68],[-.22,.68],[-.34,1.32],[-1.92,1.26]],1.44,.06,[.22,.34,.48],0,0,0,4));for(let X of[-1,1])M.push(x(.032,.032,.62,6,-.02,1.48,X*.72,o,0,0,"x",0,4));return M.push(x(.032,.032,1.46,6,-.02,1.78,0,o,0,0,"x",Math.PI*.5,4)),_(M,[1.46,-1.36],.84,.35,.24,.92),$e(M)},C=()=>{let M=[];M.push(u(4.06,.12,1.7,-.02,.29,0,o)),M.push(v([[-2.22,.32],[2.14,.32],[2.26,.48],[2.23,.76],[1.82,.9],[1.14,.98],[-1.52,1],[-2.18,.92],[-2.26,.78],[-2.28,.46]],1.64,.065,[1,1,1],0,1,0,-1,{noseTaper:.17,tailTaper:.14,crownY:.055,swell:.05,wheelXs:[1.4,-1.36],wheelR:.31})),M.push(b(v([[-1.42,.96],[1.08,.96],[.42,1.46],[-.96,1.48]],1.5,.04,r,0,0,0,1,{noseTaper:.14,tailTaper:.12,crownY:.035,swell:.02,rockerTuck:0}),.96,1.5,.83)),M.push(b(v([[-.98,1.46],[.44,1.45],[.34,1.54],[-.9,1.55]],1.28,.03,[1,1,1],0,1,0,0,{noseTaper:.1,tailTaper:.1,crownY:.04,swell:0,rockerTuck:0}),1.44,1.56,.95)),y(M,[1.4,-1.36],.33,.32,.88);for(let X of[-1,1])M.push(u(.1,.56,.05,.76,1.23,X*.7,[1,1,1],0,1,.78,X*-.18)),M.push(u(.07,.46,.035,-.18,1.24,X*.7,o,0,0,0,X*-.18)),M.push(u(.12,.52,.05,-1.16,1.23,X*.7,[1,1,1],0,1,-.68,X*-.18)),M.push(u(.14,.085,.13,.88,1.02,X*.89,[1,1,1],0,1)),M.push(u(2.1,.04,.03,-.04,.56,X*.89,a));M.push(u(.38,.055,.64,-.18,1.58,0,o)),M.push(v([[-.32,1.6],[-.04,1.6],[-.1,1.78],[-.26,1.78]],.56,.025,[1,.94,.72],3,0,0)),M.push(u(.06,.2,1.04,2.3,.58,0,o)),M.push(u(.07,.04,1.08,2.31,.69,0,a));for(let X of[-1,1])M.push(u(.08,.12,.36,2.27,.71,X*.59,l,1)),M.push(u(.08,.15,.42,-2.31,.82,X*.58,h,2));return M.push(u(.08,.14,1.54,-2.29,.4,0,c)),_(M,[1.4,-1.36],.79,.31,.21,.88),$e(M)},z=()=>{let M=[];M.push(u(4.62,.18,1.62,-.05,.54,0,[.14,.15,.17])),M.push(v([[.88,.5],[2.26,.5],[2.42,.68],[2.4,1.18],[2.16,1.88],[1.96,2.02],[.92,2.04]],1.68,.055,[.94,.945,.94],0,0,0,-1,{noseTaper:.1,tailTaper:0,crownY:.035,swell:.025})),M.push(v([[.88,2.04],[1.92,2.02],[1.08,2.54],[.88,2.56]],1.66,.03,[.9,.91,.92])),M.push(u(.1,.68,1.56,2.31,1.56,0,r,0,0,.26));for(let X of[-1,1])M.push(u(.84,.6,.05,1.52,1.58,X*.935,r)),M.push(u(.12,.24,.07,2.28,1.5,X*1.02,o)),M.push(u(.24,.035,.16,2.22,1.56,X*.94,o));M.push(u(.08,.28,1.38,2.45,1,0,o)),M.push(u(.18,.28,1.84,2.42,.62,0,c)),M.push(u(3.32,2.02,1.94,-.82,1.66,0,[1,1,1],0,1,0,0,5)),M.push(u(3.36,.08,1.98,-.82,2.66,0,a)),M.push(u(3.36,.09,1.98,-.82,.66,0,a));for(let X=0;X<6;X++){let Z=-2.2+X*.55;for(let me of[-1,1])M.push(u(.06,1.92,.04,Z,1.66,me*.985,[.84,.86,.88],0,1,0,0,5))}M.push(u(.04,1.96,.05,-2.49,1.66,0,o)),M.push(u(.12,.22,1.92,-2.48,.56,0,c));for(let X of[-1,1])M.push(u(.08,.16,.34,2.46,.88,X*.66,l,1)),M.push(u(.08,.2,.38,-2.5,.78,X*.72,h,2)),M.push(u(.06,.1,.14,-2.5,2.58,X*.84,h,2));return _(M,[1.62,-1.36],.82,.34,.24,null,[.64,.66,.69]),$e(M)},W=()=>{let M=[],X=[.95,.72,.12];M.push(u(7.55,.3,1.96,-.25,.78,0,[.11,.12,.14]));for(let Z of[-1,1])M.push(u(2.55,.12,.07,.32,.56,Z*1.12,[.68,.7,.72])),M.push(u(2.55,.12,.07,.32,.76,Z*1.12,[.68,.7,.72]));M.push(x(.24,.24,1.18,10,.72,.64,.94,[.66,.69,.73],0,0,"z",Math.PI*.5)),M.push(u(.75,.38,.42,.88,.66,-.94,[.18,.19,.21])),M.push(x(.065,.065,1.95,7,1.72,1.75,-1.04,a,0,0,"x",0)),M.push(v([[1.82,.74],[3.84,.74],[3.96,.96],[3.94,1.56],[3.74,2.58],[3.5,2.74],[1.88,2.76]],2.18,.065,X,0,0,0,-1,{noseTaper:.08,tailTaper:0,crownY:.035,swell:.02})),M.push(u(.42,.12,2.26,3.8,2.68,0,[.14,.15,.17],0,0,-.18)),M.push(v([[1.86,2.76],[3.22,2.74],[2.04,3.38],[1.86,3.4]],2.1,.04,X)),M.push(u(.1,.9,2.04,3.86,2.1,0,r,0,0,.14));for(let Z of[-1,1])M.push(u(1.12,.78,.06,2.86,2.1,Z*1.19,r)),M.push(u(.14,.46,.08,3.92,2.04,Z*1.32,o)),M.push(u(.32,.04,.22,3.8,2.26,Z*1.22,o)),M.push(u(.32,.04,.22,3.8,1.82,Z*1.22,o)),M.push(u(.48,.08,.22,2.95,.56,Z*1.16,a));M.push(u(.1,.46,1.88,3.97,1.3,0,o)),M.push(u(.12,.06,1.76,3.99,1.42,0,a)),M.push(u(.26,.36,2.38,3.94,.74,0,[.22,.23,.26]));for(let Z of[-.55,0,.55])M.push(u(.08,.09,.14,3.66,2.78,Z,f,3));M.push(u(5.78,2.58,2.44,-1.2,2.22,0,[1,1,1],0,1,0,0,5)),M.push(u(5.84,.1,2.48,-1.2,3.5,0,a)),M.push(u(5.84,.11,2.48,-1.2,.94,0,a));for(let Z=0;Z<8;Z++){let me=-3.72+Z*.72;for(let Ee of[-1,1])M.push(u(.08,2.46,.05,me,2.22,Ee*1.23,[.82,.84,.86],0,1,0,0,5))}M.push(u(.05,2.5,.06,-4.1,2.22,0,o)),M.push(u(.14,.18,2.28,-4.08,.64,0,[.85,.2,.14]));for(let Z of[-1,1])M.push(u(.08,.22,.44,4.02,.9,Z*.84,l,1)),M.push(u(.08,.24,.48,-4.11,.96,Z*.88,h,2)),M.push(u(.06,.12,.16,-4.11,3.4,Z*1.06,h,2));return _(M,[2.85],1.04,.46,.3,null,[.68,.7,.74],!1),_(M,[-1.52,-2.74],1.08,.46,.28,null,[.64,.66,.7],!0),$e(M)},N=()=>{let M=[];M.push(v([[-4.64,.56],[4.54,.56],[4.76,.82],[4.76,1.38],[4.56,2.94],[4.32,3.2],[-4.6,3.22],[-4.66,3.04]],2.38,.065,t,0,0,0,-1,{noseTaper:.075,tailTaper:0,crownY:.05,swell:.015,rockerTuck:.02,wheelXs:[3.05,-2.75],wheelR:.5})),y(M,[3.05,-2.75],.53,.52,1.28),M.push(u(9.26,.16,2.56,-.06,.62,0,[1,1,1],0,1)),M.push(u(.14,.34,2.38,4.78,.72,0,[1,1,1],0,1));for(let X of[-1,1])M.push(u(.22,1.72,.13,4.69,2.18,X*1.15,[1,1,1],0,1,.13)),M.push(u(.24,.62,.24,4.76,1.06,X*1.11,[1,1,1],0,1,-.06));M.push(u(.1,.44,1.88,4.81,1.16,0,[.13,.14,.17],0,0,0,0,4)),M.push(u(.06,.04,1.56,4.86,.96,0,a,0,0,0,0,3)),M.push(v([[4.65,1.4],[4.84,1.4],[4.64,2.96],[4.47,2.96]],2.18,0,r,0,0,0,1)),M.push(u(.08,.38,2.16,4.68,2.86,0,[.05,.06,.08],0,0,.13));for(let X of[-1,1])M.push(u(.03,.03,.78,4.84,1.56,X*.42,o,0,0,X*.18));M.push(u(8.88,1.18,2.57,-.1,2.35,0,r,0,0,0,0,1)),M.push(u(8.92,.06,2.58,-.1,1.75,0,o)),M.push(u(8.92,.06,2.58,-.1,2.95,0,o));for(let X of[-4.25,-2.72,-1.42,-.08,1.24,2.56,3.12])for(let Z of[-1,1])M.push(u(.08,1.2,.03,X,2.35,Z*1.292,[.11,.12,.15]));for(let[X,Z]of[[3.68,1.06],[-3.48,1.44]])for(let me of[-1,1])M.push(u(Z,2.18,.04,X,1.83,me*1.292,[.08,.1,.14],0,0,0,0,1)),M.push(u(.05,2.18,.05,X,1.83,me*1.296,o)),M.push(u(Z+.08,.06,.06,X,2.95,me*1.296,[.22,.24,.28])),M.push(u(Z,.08,.07,X,.7,me*1.3,[.95,.78,.12]));for(let X of[-1.85,-.75,.65,1.75])for(let Z of[-1,1])M.push(u(.56,.26,.02,X,.8,Z*1.282,[.24,.26,.3],0,0,0,0,4));M.push(v([[-4.35,3.22],[3.65,3.22],[3.2,3.54],[-4.05,3.54]],2.02,.05,[.94,.95,.96],0,0,0,4));for(let X of[-1,1])M.push(u(7.8,.14,.1,-.35,3.32,X*1.06,[1,1,1],0,1));M.push(u(1.9,.04,1.36,-2.75,3.595,0,[.22,.25,.29],0,0,0,0,4));for(let X of[-3.22,-2.28])M.push(x(.42,.42,.03,12,X,3.605,0,[.14,.16,.19],0,0,"y",0,4));M.push(u(.76,.07,.66,2.86,3.58,0,[.96,.97,.98])),M.push(u(.3,.14,.07,3.85,3.3,0,o));for(let X of[-1,1])M.push(u(.56,.08,.12,4.78,2.66,X*1.3,[1,1,1],0,1,-.18)),M.push(u(.16,.56,.14,5.04,2.38,X*1.42,o)),M.push(u(.1,.14,.44,4.79,.92,X*.92,l,1,0,-.12)),M.push(u(.08,.07,.24,4.8,.76,X*.98,l,1)),M.push(u(.06,.08,.16,4.46,3.16,X*1.06,f,3));return M.push(u(.14,2.66,2.5,-4.64,1.9,0,[.14,.15,.18],0,0,0,0,4)),_(M,[3.05,-2.75],1.12,.5,.32,1.28,a),$e(M)},H=()=>{let M=[];M.push(v([[-4.5,.56],[4.48,.56],[4.52,.8],[4.5,3.22],[-4.3,3.22],[-4.52,3],[-4.54,.8]],2.38,.065,t,0,0,0,-1,{noseTaper:0,tailTaper:.05,crownY:.05,swell:.015,rockerTuck:.02,wheelXs:[-2.45],wheelR:.5})),y(M,[-2.45],.53,.52,1.28),M.push(u(8.98,.16,2.56,0,.62,0,[1,1,1],0,1)),M.push(u(.14,2.66,2.5,4.5,1.9,0,[.14,.15,.18],0,0,0,0,4)),M.push(u(8.48,1.18,2.57,.08,2.35,0,r,0,0,0,0,1)),M.push(u(8.52,.06,2.58,.08,1.75,0,o)),M.push(u(8.52,.06,2.58,.08,2.95,0,o));for(let X of[-3.55,-2.15,-.75,.65,2.05])for(let Z of[-1,1])M.push(u(.08,1.2,.03,X,2.35,Z*1.292,[.11,.12,.15]));for(let X of[-1,1])M.push(u(1.44,2.18,.04,3.28,1.83,X*1.292,[.08,.1,.14],0,0,0,0,1)),M.push(u(.05,2.18,.05,3.28,1.83,X*1.296,o)),M.push(u(1.52,.06,.06,3.28,2.95,X*1.296,[.22,.24,.28])),M.push(u(1.44,.08,.07,3.28,.7,X*1.3,[.95,.78,.12]));for(let X=.88;X<=1.54;X+=.13)M.push(u(.72,.045,.04,-3.96,X,1.285,[.14,.16,.2],0,0,0,0,4)),M.push(u(.72,.045,.04,-3.96,X,-1.285,[.14,.16,.2],0,0,0,0,4));M.push(v([[-3.95,3.22],[4.05,3.22],[3.65,3.54],[-3.55,3.54]],2,.05,[.94,.95,.96],0,0,0,4));for(let X of[-1,1])M.push(u(7.4,.14,.1,.05,3.32,X*1.05,[1,1,1],0,1));M.push(u(1.8,.04,1.34,-2.35,3.595,0,[.22,.25,.29],0,0,0,0,4));for(let X of[-2.78,-1.92])M.push(x(.4,.4,.03,12,X,3.605,0,[.14,.16,.19],0,0,"y",0,4));M.push(u(.74,.07,.64,3.05,3.58,0,[.96,.97,.98])),M.push(u(.08,.44,2.04,-4.58,2.84,0,[.06,.07,.09])),M.push(u(.1,.34,2.4,-4.59,.76,0,[1,1,1],0,1));for(let X of[-1,1])M.push(u(.08,.48,.28,-4.6,1.16,X*1.05,[.09,.1,.12])),M.push(u(.1,.38,.2,-4.62,1.18,X*1.05,h,2)),M.push(u(.08,.12,.18,-4.61,3.08,X*1.06,h,2));return _(M,[-2.45],1.1,.5,.3,1.28,a,!0),$e(M)},G=()=>{let M=[];M.push(v([[-.5,.58],[.5,.58],[.5,3.24],[-.5,3.24]],2.34,.03,[.11,.12,.14],0,0,0,4,{noseTaper:0,tailTaper:0,crownY:.05,swell:0,rockerTuck:0}));let X=7;for(let Z=0;Z<X;Z++){let me=-.44+Z/(X-1)*.88;M.push(v([[me-.036,.57],[me+.036,.57],[me+.036,3.27],[me-.036,3.27]],2.42,.025,[.21,.23,.26],0,0,0,4,{noseTaper:0,tailTaper:0,crownY:.055,swell:0,rockerTuck:0}))}return M.push(x(1.1,1.1,.14,12,0,.58,0,[.16,.17,.2],0,0,"y",0,4)),$e(M)},B=()=>{let M=[];M.push(v([[-.86,.4],[.74,.36],[.88,.62],[.76,1.04],[.6,1.06],[.46,.5],[.14,.46],[.06,.78],[-.72,.88],[-.94,.74]],.32,.04,[1,1,1],0,2)),M.push(u(.76,.13,.34,-.34,.88,0,[.07,.07,.08],0,0,.08)),M.push(u(.22,.05,.36,-.82,.9,0,a)),M.push(u(.32,.07,.17,.64,.55,0,[1,1,1],0,2,-.3));for(let Z of[-1,1])M.push(x(.028,.028,.58,6,.66,.56,Z*.09,a,0,0,"z",.24));M.push(u(.06,.24,.18,-.92,.56,0,o,0,0,-.35)),M.push(x(.065,.052,.58,8,-.46,.38,.22,[.18,.19,.22],0,0,"z",Math.PI*.5-.18)),M.push(x(.055,.055,.08,8,-.74,.43,.22,a,0,0,"z",Math.PI*.5-.18)),M.push(u(.14,.12,.28,.64,1.07,0,o)),M.push(x(.024,.024,.68,6,.6,1.08,0,[.1,.1,.11],0,0,"x",Math.PI*.5));for(let Z of[-1,1])M.push(x(.012,.012,.18,5,.62,1.18,Z*.26,o,0,0,"x",Z*.25)),M.push(u(.04,.07,.12,.62,1.27,Z*.3,o));for(let Z of[.64,-.62])M.push(x(.26,.26,.12,12,Z,.26,0,[.045,.048,.052],0,0,"x",Math.PI*.5,2)),M.push(x(.15,.15,.135,10,Z,.26,0,a,0,0,"x",Math.PI*.5,3));M.push(u(.07,.13,.2,.85,.86,0,l,1)),M.push(u(.07,.11,.18,-.94,.76,0,h,2));let X=$e(M);M.push(E(.16,.34,-.22,1.24,0,[1,1,1],0,1,-.22)),M.push(u(.16,.26,.26,-.4,1.26,0,[.12,.13,.16],0,0,-.22)),M.push(A(.145,-.1,1.68,0,[1,1,1],0,3,1.06,1,.96)),M.push(u(.08,.1,.22,.02,1.66,0,r));for(let Z of[-1,1])M.push(E(.068,.28,-.04,.84,Z*.17,[.11,.12,.16],0,0,1.3)),M.push(E(.055,.28,.18,.62,Z*.18,[.11,.12,.16],0,0,-.22)),M.push(u(.16,.07,.09,.26,.44,Z*.18,[.08,.08,.09])),M.push(E(.052,.22,.02,1.28,Z*.21,[1,1,1],0,1,.82)),M.push(E(.042,.26,.34,1.15,Z*.26,[1,1,1],0,1,1.32));return{moto:$e(M),motoParked:X}},q=()=>{let M=[],X=[.09,.36,.76];M.push(v([[-1.24,.28],[1.08,.28],[1.36,.52],[1.32,.98],[1.12,1.08],[.88,.88],[-1.26,.98]],1.16,.075,X)),M.push(u(2.38,.09,1.33,-.02,.68,0,[.96,.82,.18])),M.push(v([[.94,.98],[1.14,1.06],[.96,1.66],[.76,1.74],[.72,1.02]],1.08,.035,r)),M.push(v([[-1.28,1.7],[.96,1.7],[.84,1.88],[-1.22,1.9]],1.34,.055,[.08,.1,.14])),M.push(u(.46,.38,1.02,-.82,.98,0,[.22,.16,.12])),M.push(E(.13,.28,.36,1.18,0,[.24,.28,.34],0,0,-.1)),M.push(A(.11,.38,1.48,0,[.58,.42,.3]));for(let[Z,me]of[[-1.18,.61],[-1.18,-.61],[.64,.61],[.64,-.61]])M.push(u(.065,.84,.065,Z,1.34,me,X));M.push(x(.22,.22,.14,10,1.08,.22,0,[.05,.05,.06],0,0,"x",Math.PI*.5,2)),M.push(x(.11,.11,.16,8,1.08,.22,0,a,0,0,"x",Math.PI*.5,3)),_(M,[-.8],.61,.22,.14,null,a),M.push(x(.11,.11,.08,10,1.38,.82,0,l,1,0,"z",Math.PI*.5));for(let Z of[-1,1])M.push(u(.06,.12,.24,-1.32,.8,Z*.44,h,2));return $e(M)},ne=()=>{let M=[];M.push(v([[-2.24,.36],[2.14,.36],[2.28,.56],[2.25,1.02],[1.82,1.24],[1.4,1.98],[-2.14,2.02],[-2.28,1.86],[-2.3,.6]],1.62,.06,t,0,0,0,-1,{noseTaper:.12,tailTaper:.08,crownY:.04,swell:.03,wheelXs:[1.42,-1.42],wheelR:.32})),y(M,[1.42,-1.42],.34,.33,.87),M.push(v([[-2.04,1.24],[1.56,1.24],[1.3,1.82],[-2.04,1.84]],1.82,0,r)),M.push(v([[-2.28,.62],[2.26,.62],[2.24,.82],[-2.29,.82]],1.82,0,n)),M.push(v([[-2.29,.84],[2.22,.84],[2.2,.92],[-2.29,.92]],1.83,0,[.1,.62,.32])),M.push(u(1.66,.22,.96,-.22,2.13,0,[.86,.88,.9])),M.push(u(.08,.18,.88,.64,2.12,0,f,3));for(let X of[-1,1])M.push(u(.14,.14,.1,1.72,1.32,X*.94,o)),M.push(u(.08,.16,.32,2.28,.9,X*.62,l,1)),M.push(u(.08,.18,.32,-2.31,.96,X*.65,h,2));return M.push(u(.08,.22,1.16,2.29,.72,0,o)),_(M,[1.42,-1.42],.78,.32,.22,.87),$e(M)},ce=()=>{let M=[];M.push(u(4.56,.14,1.84,0,.31,0,o)),M.push(v([[-2.38,.34],[2.26,.34],[2.42,.5],[2.42,.96],[2.12,1.14],[1.46,1.2],[-2.22,1.22],[-2.42,1.06],[-2.42,.5]],1.72,.08,[1,1,1],0,1,0,-1,{noseTaper:.13,tailTaper:.09,crownY:.045,swell:.04,wheelXs:[1.5,-1.48],wheelR:.34})),M.push(b(v([[-2.18,1.18],[1.48,1.18],[1.06,1.84],[-2.08,1.86],[-2.3,1.66]],1.64,.055,[1,1,1],0,1,0,-1,{noseTaper:.1,tailTaper:.08,crownY:.04,swell:.015,rockerTuck:0}),1.22,1.86,.88)),y(M,[1.5,-1.48],.36,.35,.91),M.push(b(v([[-2.04,1.24],[1.38,1.24],[1.02,1.76],[-2.02,1.78]],1.7,0,r,0,0,0,1),1.24,1.78,.89)),M.push(u(.14,.5,1.72,.42,1.48,0,[1,1,1],0,1,-.14)),M.push(u(.08,.05,1.73,.1,1.22,0,a)),M.push(u(3.75,.045,1.74,-.32,1.21,0,a)),M.push(u(.1,.62,1.18,2.43,.74,0,a,0,0,0,0,3));for(let X=.5;X<=.96;X+=.11)M.push(u(.12,.032,1.1,2.45,X,0,[.16,.17,.2]));M.push(u(.14,.1,1.78,2.4,.34,0,a)),M.push(u(.28,.07,1.46,-2.26,1.83,0,[1,1,1],0,1,.12)),M.push(u(.06,.08,1.56,-2.44,1.16,0,a)),M.push(u(.07,.1,1.52,-2.44,1.04,0,h,2));for(let X of[-1,1])M.push(u(.12,.14,.36,2.42,.98,X*.68,l,1)),M.push(u(.12,.2,.32,-2.43,1.04,X*.72,h,2)),M.push(u(.16,.1,.14,1.06,1.22,X*.96,[1,1,1],0,1)),M.push(u(.24,.035,.04,-.35,1.06,X*.9,a));return _(M,[1.5,-1.48],.84,.34,.24,.9,a),$e(M)},ee=()=>{let M=[];M.push(u(4.28,.1,1.74,0,.26,0,o)),M.push(v([[-2.3,.29],[2.24,.29],[2.36,.44],[2.32,.74],[1.92,.88],[1.02,.96],[-1.72,.99],[-2.26,.92],[-2.36,.56]],1.68,.075,[1,1,1],0,1,0,-1,{noseTaper:.19,tailTaper:.15,crownY:.055,swell:.055,wheelXs:[1.44,-1.42],wheelR:.31})),M.push(b(v([[-1.56,.94],[.98,.94],[.34,1.41],[-.94,1.42]],1.5,.055,[1,1,1],0,1,0,-1,{noseTaper:.15,tailTaper:.13,crownY:.04,swell:.02,rockerTuck:0}),.96,1.42,.82)),y(M,[1.44,-1.42],.33,.32,.88),M.push(b(v([[-1.44,.98],[.88,.98],[.3,1.35],[-.88,1.36]],1.56,0,r,0,0,0,1),.98,1.36,.83)),M.push(u(.1,.24,1.24,2.34,.56,0,o)),M.push(u(.08,.05,1.48,2.35,.74,0,a)),M.push(u(.16,.16,1.52,-2.32,.36,0,o)),M.push(u(.06,.07,1.54,-2.35,.84,0,h,2)),M.push(u(.18,.07,.04,-.78,1.45,0,[1,1,1],0,1,-.25));for(let X of[-1,1])M.push(u(.1,.11,.38,2.33,.74,X*.62,l,1)),M.push(u(.1,.12,.36,-2.35,.84,X*.64,h,2)),M.push(u(.14,.08,.13,.68,1.02,X*.91,[1,1,1],0,1));return _(M,[1.44,-1.42],.81,.31,.23,.87,a),$e(M)},ie=()=>{let M=[],X=[.11,.12,.14];M.push(u(5.45,.26,.92,.05,.92,0,X,0,0,0,0,4)),M.push(u(.32,.44,2.42,2.74,.7,0,[.16,.17,.19],0,0,0,0,4)),M.push(v([[.48,.98],[2.76,.98],[2.88,1.24],[2.84,1.98],[2.64,2.94],[2.42,3.06],[.56,3.06],[.46,2.94]],2.26,.08,[1,1,1],0,1,0,-1,{noseTaper:.08,tailTaper:0,crownY:.035,swell:.02})),M.push(v([[.62,3.06],[2.42,3.06],[1.26,3.84],[.6,3.86]],2.18,.05,[1,1,1],0,1)),M.push(v([[2.66,2.02],[2.85,2.02],[2.66,2.86],[2.5,2.86]],2.14,0,r,0,0,0,1)),M.push(u(1.38,.74,2.42,1.66,2.42,0,r,0,0,0,0,1)),M.push(u(.28,.14,2.26,2.76,2.94,0,o,0,0,-.28));for(let Z of[-.62,0,.62])M.push(u(.08,.08,.16,2.66,3.08,Z,f,3));M.push(u(.1,.72,1.72,2.88,1.48,0,o));for(let Z of[1.26,1.46,1.66])M.push(u(.12,.07,1.62,2.9,Z,0,a,0,0,0,0,3));for(let Z of[-1,1])M.push(u(.14,.52,.1,2.52,2.28,Z*1.34,o)),M.push(x(.02,.02,.36,6,2.52,2.54,Z*1.24,a,0,0,"x",Z*.45,3)),M.push(u(.12,.22,.42,2.9,.74,Z*.86,l,1)),M.push(x(.26,.26,1.15,10,-.05,.76,Z*.88,[.72,.75,.79],0,0,"z",Math.PI*.5,5)),M.push(u(2.38,.09,.62,-1.62,1.1,Z*.96,o)),M.push(u(.08,.2,.34,-2.72,.84,Z*.84,h,2));return M.push(x(.08,.08,2.3,8,.34,2.25,-.96,a,0,0,"y",0,3)),M.push(u(.24,1.85,.26,.32,2.15,.88,o)),M.push(x(.46,.48,.14,12,-1.58,1.18,0,[.16,.17,.19],0,0,"y",0,4)),_(M,[1.82],1.06,.5,.32,null,a,!1),_(M,[-1.02,-2.18],1.06,.5,.28,null,a,!0),$e(M)},Ce=()=>{let M=[],X=[.11,.12,.14];M.push(u(12.06,.24,1.12,0,1.04,0,X,0,0,0,0,4));for(let Z of[-5.96,-2.95,0,3.05,5.96])M.push(u(.24,.22,2.4,Z,1.06,0,X,0,0,0,0,4));for(let Z of[-1,1]){M.push(u(.16,.62,.16,3.35,.62,Z*.78,X)),M.push(u(4.65,.12,.06,.2,.68,Z*1.12,[.76,.78,.8],0,0,0,0,5)),M.push(u(3.38,.09,.6,-4.18,1.1,Z*.96,o));for(let me of[-1.2,1.8,4.5])M.push(u(.22,.08,.06,me,1.02,Z*1.16,f,3));M.push(u(.08,.2,.44,-6.12,.94,Z*.86,h,2))}M.push(u(.14,.16,2.34,-6.08,.56,0,[.85,.22,.2])),M.push(u(12.16,2.86,2.44,0,2.61,0,[1,1,1],0,1,0,0,5));for(let Z of[-6.02,6.02])for(let me of[-1.18,1.18])M.push(u(.22,2.9,.16,Z,2.61,me,[.86,.88,.9],0,1,0,0,5));for(let Z=-5.2;Z<=5.2;Z+=1.3)M.push(u(.18,2.68,2.465,Z,2.61,0,[.94,.95,.96],0,1,0,0,5));return _(M,[-3.06,-4.18,-5.3],1.06,.49,.28,null,a,!0),$e(M)},pe=[[9.4,2.35,2.5,0,1.95,0,t,0],[9.44,.62,2.54,0,1,0,[1,1,1],0,1],[8.9,1.05,2.55,-.1,2.35,0,r,0],[.07,.26,1.7,4.74,2.98,0,f,3],[.08,.2,.4,4.71,.95,.85,l,1],[.08,.2,.4,4.71,.95,-.85,l,1],[.7,2.25,2.3,-5,1.85,0,[.16,.16,.18],0],...L([3,-2.8],1.13,.5,.3)],Re=[[9,2.35,2.5,0,1.95,0,t,0],[9.04,.62,2.54,0,1,0,[1,1,1],0,1],[8.4,1.05,2.55,.1,2.35,0,r,0],[.08,.28,.5,-4.51,1.1,.9,h,2],[.08,.28,.5,-4.51,1.1,-.9,h,2],...L([-2.6],1.13,.5,.3)];return{car:P(),_carBox:S([[4.3,.62,1.8,0,.72,0,[1,1,1],0,1],[2.3,.58,1.62,-.25,1.31,0,r,0,0,1],[2.1,.06,1.5,-.25,1.62,0,[1,1,1],0,1],[.08,.18,.35,2.16,.82,.55,l,1],[.08,.18,.35,2.16,.82,-.55,l,1],[.08,.16,.4,-2.16,.86,.55,h,2],[.08,.16,.4,-2.16,.86,-.55,h,2],...L([1.35,-1.35],.78)]),hatch:F(),_hatchBox:S([[3.72,.56,1.68,0,.66,0,[1,1,1],0,1],[2.05,.5,1.48,-.32,1.18,0,r,0,0,1],[1.75,.06,1.38,-.34,1.45,0,[1,1,1],0,1],[.08,.14,.32,1.88,.72,.52,l,1],[.08,.14,.32,1.88,.72,-.52,l,1],[.08,.16,.34,-1.88,.8,.52,h,2],[.08,.16,.34,-1.88,.8,-.52,h,2],...L([1.14,-1.16],.74,.29,.2)]),suv:D(),_suvBox:S([[4.6,.74,1.9,0,.84,0,[1,1,1],0,1],[2.85,.64,1.72,-.32,1.5,0,r,0,0,1],[2.55,.08,1.56,-.36,1.84,0,[1,1,1],0,1],[.09,.18,.38,2.32,.92,.62,l,1],[.09,.18,.38,2.32,.92,-.62,l,1],[.09,.2,.44,-2.32,1,.62,h,2],[.09,.2,.44,-2.32,1,-.62,h,2],...L([1.44,-1.42],.86,.38,.26)]),pickup:R(),_pickupBox:S([[2.2,.72,1.78,1.12,.82,0,[1,1,1],0,1],[1.1,.6,1.6,.64,1.44,0,r,0,0,1],[.85,.08,1.48,.44,1.76,0,[1,1,1],0,1],[2.25,.56,1.78,-1.16,.88,0,[1,1,1],0,1],[1.75,.56,1.42,-1.14,1.02,0,[.22,.34,.48],0,0,4],[.08,.16,.36,2.26,.88,.58,l,1],[.08,.16,.36,2.26,.88,-.58,l,1],[.08,.2,.28,-2.3,.86,.72,h,2],[.08,.2,.28,-2.3,.86,-.72,h,2],...L([1.46,-1.36],.84,.35,.24)]),mpvLux:ce(),_mpvLuxBox:S([[4.82,.86,1.86,0,.82,0,[1,1,1],0,1],[3.48,.62,1.72,-.34,1.54,0,r,0,0,1],[3.35,.08,1.62,-.4,1.88,0,[1,1,1],0,1],[.1,.58,1.15,2.43,.74,0,a,0,0,3],[.1,.14,.36,2.42,.98,.66,l,1],[.1,.14,.36,2.42,.98,-.66,l,1],[.08,.14,1.54,-2.42,1.04,0,h,2],...L([1.5,-1.48],.84,.34,.24)]),sedan:ee(),_sedanBox:S([[4.64,.58,1.8,0,.64,0,[1,1,1],0,1],[2.36,.44,1.54,-.26,1.16,0,r,0,0,1],[1.75,.06,1.4,-.3,1.4,0,[1,1,1],0,1],[.09,.12,.38,2.34,.74,.62,l,1],[.09,.12,.38,2.34,.74,-.62,l,1],[.08,.1,1.54,-2.34,.84,0,h,2],...L([1.44,-1.42],.81,.31,.22)]),taxi:C(),_taxiBox:S([[4.4,.58,1.72,0,.68,0,[1,1,1],0,1],[2.1,.52,1.52,-.2,1.24,0,r,0,0,1],[1.7,.07,1.46,-.2,1.52,0,[1,1,1],0,1],[.3,.18,.54,-.15,1.63,0,[1,.92,.68],3],[.08,.16,.32,2.22,.74,.55,l,1],[.08,.16,.32,2.22,.74,-.55,l,1],[.08,.16,.34,-2.22,.78,.55,h,2],[.08,.16,.34,-2.22,.78,-.55,h,2],...L([1.35,-1.35],.76)]),boxvan:z(),_boxvanBox:S([[1.45,1.45,1.76,1.62,1.18,0,[.94,.94,.93],0],[3.25,1.96,1.92,-.78,1.58,0,[1,1,1],0,1,5],[.08,.62,1.54,2.35,1.44,0,r,0,0,1],[.08,.18,.32,2.36,.78,.62,l,1],[.08,.18,.32,2.36,.78,-.62,l,1],[.08,.2,.36,-2.42,.82,.7,h,2],[.08,.2,.36,-2.42,.82,-.7,h,2],...L([1.6,-1.35],.82,.34)]),truck:W(),_truckBox:S([[2.05,2,2.26,2.82,1.66,0,[.95,.72,.12],0],[5.75,2.52,2.42,-1.18,2.14,0,[1,1,1],0,1,5],[.1,.82,2,3.86,2.02,0,r,0,0,1],[.08,.22,.4,3.9,.86,.82,l,1],[.08,.22,.4,3.9,.86,-.82,l,1],[.08,.24,.44,-4.08,.96,.86,h,2],[.08,.24,.44,-4.08,.96,-.86,h,2],...L([2.85,-1.6,-2.75],1.05,.45,.3)]),semiCab:ie(),_semiCabBox:S([[2.36,2.1,2.36,1.68,2.04,0,[1,1,1],0,1],[1.45,.62,2.16,1.3,3.38,0,[1,1,1],0,1],[5.4,.28,.98,.05,.92,0,o,0,0,4],[.1,.82,2.14,2.84,2.42,0,r,0,0,1],[.1,.22,.42,2.9,.74,.86,l,1],[.1,.22,.42,2.9,.74,-.86,l,1],...L([1.82,-1.02,-2.18],1.06,.5,.32)]),semiTrailer:Ce(),_semiTrailerBox:S([[12.06,.28,1.16,0,1.02,0,o,0,0,4],[12.16,2.86,2.44,0,2.61,0,[1,1,1],0,1,5],[.08,.2,.44,-6.12,.94,.86,h,2],[.08,.2,.44,-6.12,.94,-.86,h,2],...L([-3.06,-4.18,-5.3],1.06,.49,.32)]),bus:N(),_busBox:S(pe),busR:H(),_busRBox:S(Re),busJoint:G(),...B(),_motoParkedBox:S([[1.6,.42,.32,0,.62,0,[1,1,1],0,2],...[.62,-.62].map(M=>[.56,.56,.12,M,.28,0,[.05,.05,.06],0,0,2]),[.76,.13,.34,-.34,.88,0,o],[.24,.3,.32,.62,.96,0,o],[.08,.06,.68,.6,1.08,0,o]]),_motoBox:S([[1.6,.42,.32,0,.62,0,[.12,.12,.13],0,0,4],...[.62,-.62].map(M=>[.56,.56,.12,M,.28,0,[.05,.05,.06],0,0,2]),[.42,.62,.42,-.15,1.22,0,[1,1,1],0,1],[.5,.18,.4,.05,.86,0,[.16,.17,.2],0,0,4],[.27,.27,.27,-.08,1.72,0,[1,1,1],0,1],[.06,.12,.14,.82,.78,0,l,1],[.06,.1,.16,-.82,.72,0,h,2]]),bajaj:q(),_bajajBox:S([[2,.85,1.3,-.15,.85,0,[.1,.34,.72],0],[1.7,.08,1.36,-.25,1.78,0,[.08,.1,.14],0,0,4],[.1,.55,1.2,.8,1.5,0,r,0,0,1],[.08,.9,.08,-1.05,1.32,.64,[.1,.34,.72],0],[.08,.9,.08,-1.05,1.32,-.64,[.1,.34,.72],0],[.08,.9,.08,.6,1.32,.62,[.1,.34,.72],0],[.08,.9,.08,.6,1.32,-.62,[.1,.34,.72],0],[.7,.45,.5,1.05,.62,0,[.1,.34,.72],0],[.06,.12,.2,1.41,.85,0,l,1],[.06,.1,.25,-1.16,.8,.45,h,2],[.06,.1,.25,-1.16,.8,-.45,h,2],[.4,.4,.12,1.15,.2,0,[.06,.06,.07],0,0,2],...L([-.75],.62,.2,.12)]),mikro:ne(),_mikroBox:S([[4.5,1.25,1.72,0,1.15,0,t,0],[4.52,.22,1.74,0,.72,0,n,0],[4.52,.07,1.74,0,.88,0,[.1,.62,.32],0],[3.6,.55,1.75,-.3,1.45,0,r,0,0,1],[.06,.6,1.5,2.26,1.45,0,r,0,0,1],[1.6,.2,.9,-.2,1.88,0,[.84,.86,.88],0,0,4],[.06,.16,.85,.62,1.88,0,f,3],[.08,.16,.3,2.26,.9,.62,l,1],[.08,.16,.3,2.26,.9,-.62,l,1],[.08,.16,.3,-2.26,.95,.65,h,2],[.08,.16,.3,-2.26,.95,-.65,h,2],...L([1.4,-1.4],.74,.32)]),...nd({TJW:t,TJB:n,TJS:s,DK:r,CHRM:a,TRIM:o,BUMP:c,HEAD:l,TAIL:h,AMB:f,prep:p,taperZ:b,sculptBody:m,addWheelFlares:y,box:u,ext:v,cyl:x,cap:E,ball:A,wheelSet:_,vehGeo:S,boxWheels:L}),...td()}}function sd(){let e=[.75,.77,.8],t=[.6,.62,.66],n=[.8,.82,.85],s=[.8,.08,.09],r=[.94,.94,.93],a=[.13,.135,.155],o=[.2,.21,.24],c=[.09,.095,.11],l=[.055,.075,.115],h=[.5,.51,.54],f=[.11,.115,.13],d=[.69,.71,.74],p=[.79,.81,.85],b=[.34,.36,.39],u=[.1,.22,.45],g=[.18,.16,.44],m=[.93,.42,.14],y=[.95,.78,.12],v=[.55,.11,.33],x=[.83,.66,.24],E=[.05,.31,.65],A=[.02,.64,.9],_=[.27,.73,.24],S=[.93,.94,.96],L=[.83,.11,.14],P=[.09,.1,.12],F=[.95,.96,.97],D=[.08,.19,.39],R=[.93,.42,.14],C=[.66,.68,.72],z=(k,V,ae,K)=>{let Q=[];Q.push([k-.08,V[0]-.06]);for(let xe of V)Q.push([k,xe]);let O=.33;for(let xe of[22,48,72]){let Me=xe*Math.PI/180;Q.push([k-O+O*Math.cos(Me),ae+O*Math.sin(Me)])}return Q.push([k-O,ae+O],[k*.42,K-.025]),[...Q,[0,K],...Q.slice().reverse().map(([xe,Me])=>[-xe,Me])]},W=[.94,1.24,1.32,1.58,1.66,1.78,1.85,2.58,2.64,2.8,2.92,3,3.08],N=z(1.42,W,3.08,3.52),H=z(1.33,[.9,1.18,1.56,1.74,2.62,2.84,2.96,3.02],3.02,3.44),G=()=>{let k=[],V=[],ae=[],K=[],Q=new Ve,O=(I,T,J,fe,le,ve,Te)=>{let ue=T[0]-I[0],be=T[1]-I[1],De=T[2]-I[2],Y=J[0]-I[0],we=J[1]-I[1],ge=J[2]-I[2],Ne=be*ge-De*we,Fe=De*Y-ue*ge,Ue=ue*we-be*Y;Te&&Ne*Te[0]+Fe*Te[1]+Ue*Te[2]<0&&([T,J]=[J,T]),k.push(...I,...T,...J),Q.setRGB(fe[0],fe[1],fe[2],It);for(let Ye=0;Ye<3;Ye++)V.push(Q.r,Q.g,Q.b),ae.push(le),K.push(ve)},xe=(I,T,J,fe,le,ve,Te,ue)=>{O(I,T,J,le,ve,Te,ue),O(I,J,fe,le,ve,Te,ue)},Me=(I,T,J=0,fe=0)=>{I.index&&(I=I.toNonIndexed());let le=I.attributes.position.array;Q.setRGB(T[0],T[1],T[2],It);for(let ve=0;ve<le.length;ve+=3)k.push(le[ve],le[ve+1],le[ve+2]),V.push(Q.r,Q.g,Q.b),ae.push(J),K.push(fe)};return{tri:O,quad:xe,geo:Me,box:(I,T,J,fe,le,ve,Te,ue=0,be=0,De=0)=>{let Y=new mn(I,T,J);De&&Y.rotateZ(De),Y.translate(fe,le,ve),Me(Y,Te,ue,be)},cyl:(I,T,J,fe,le,ve,Te,ue,be=0,De=0,Y="y",we=0)=>{let ge=new Zt(T,I,J,fe);Y==="x"?ge.rotateZ(Math.PI*.5):Y==="z"&&ge.rotateX(Math.PI*.5),we&&ge.rotateZ(we),ge.translate(le,ve,Te),Me(ge,ue,be,De)},rod:(I,T,J,fe,le,ve,Te,ue,be=1)=>{let De=fe-I,Y=le-T,we=ve-J,ge=Math.hypot(De,Y,we);if(ge<1e-4)return;let Ne=new Zt(Te,Te,ge,6),Fe=new Xt().setFromUnitVectors(new j(0,1,0),new j(De/ge,Y/ge,we/ge));Ne.applyMatrix4(new at().makeRotationFromQuaternion(Fe)),Ne.translate((I+fe)*.5,(T+le)*.5,(J+ve)*.5),Me(Ne,ue,0,be)},capLoop:(I,T,J,fe)=>{for(let le=0;le<I.length;le++){let ve=I[le],Te=I[(le+1)%I.length],[ue,be,De]=fe((ve[1]+Te[1])*.5,(ve[0]+Te[0])*.5);O([T,2.1,0],[T,ve[1],ve[0]],[T,Te[1],Te[0]],ue,be,De,[J,0,0])}},build:()=>{let I=new ot;return I.setAttribute("position",new We(k,3)),I.setAttribute("color",new We(V,3)),I.setAttribute("aLight",new We(ae,1)),I.setAttribute("aMat",new We(K,1)),I.computeVertexNormals(),I}}},B=(k,V,ae=[-1.06,1.06],K=.43,Q=.96,O=!1)=>{for(let xe of V){let Me=ae.length>2?3.65:2.65;k.box(.76,.24,2.08,xe,.66,0,f);for(let Ae of[-1,1])k.cyl(.24,.24,.22,8,xe,.68,Ae*.86,c,0,0,"y"),k.box(Me,.16,.14,xe,.46,Ae*Q,[.11,.115,.135]),k.box(Me*.64,.14,.15,xe,.6,Ae*Q,[.13,.135,.16]),k.rod(xe-.56,.54,Ae*(Q+.08),xe+.56,.62,Ae*(Q+.08),.038,b,1),O&&(k.box(.86,.1,.12,xe,.34,Ae*(Q+.14),y,0,0),k.box(.32,.07,.24,xe,.28,Ae*(Q+.22),p,0,1));for(let Ae of ae){k.cyl(.085,.085,1.66,6,xe+Ae,K-.08,0,b,0,1,"z");for(let re of[-1,1])k.cyl(K,K,.12,12,xe+Ae,K-.08,re*.74,[.22,.22,.24],0,1,"z"),k.cyl(K*.68,K*.68,.14,10,xe+Ae,K-.08,re*.74,[.34,.35,.38],0,1,"z"),k.box(.26,.24,.18,xe+Ae,K-.06,re*(Q+.03),[.18,.19,.22],0,1),k.cyl(.08,.08,.2,6,xe+Ae,K+.12,re*Q,[.28,.3,.34],0,1,"y")}}},q=(k,V,ae,K,Q,O,xe,Me=3)=>{let Ae=ae*.5,re=K*.5,Le=Math.min(.68,ae*.18),Ie=Math.min(.24,K*.16),ye=Q,I=Q+O,T=[[-Ae,-re],[Ae,-re],[Ae,re],[-Ae,re]],J=[[-Ae+Le,-re+Ie],[Ae-Le,-re+Ie],[Ae-Le,re-Ie],[-Ae+Le,re-Ie]];for(let le=0;le<4;le++){let ve=(le+1)%4,Te=T[le],ue=T[ve],be=J[ve],De=J[le],Y=[Te[0]+ue[0]>0?1:Te[0]+ue[0]<0?-1:0,.35,Te[1]+ue[1]>0?1:Te[1]+ue[1]<0?-1:0];k.quad([V+Te[0],ye,Te[1]],[V+ue[0],ye,ue[1]],[V+be[0],I,be[1]],[V+De[0],I,De[1]],xe,0,1,Y)}k.quad([V+J[0][0],I,J[0][1]],[V+J[1][0],I,J[1][1]],[V+J[2][0],I,J[2][1]],[V+J[3][0],I,J[3][1]],xe,0,1,[0,1,0]);let fe=ae-Le*2.2;if(fe>1.2){k.box(fe*.92,.035,(re-Ie)*1.48,V,I+.015,0,o,0,1);let le=Math.max(2,Math.min(Me,Math.floor(fe/1.4)));for(let ve=0;ve<le;ve++){let Te=V-fe*.36+(le>1?ve/(le-1)*fe*.72:0);k.cyl(.36,.38,.05,10,Te,I+.03,0,a,0,1,"y"),k.cyl(.11,.11,.065,6,Te,I+.035,0,p,0,1,"y")}}for(let le of[-1,1])k.box(ae*.86,.04,.06,V,ye+.02,le*(re+.02),b,0,1)},ne=(k,V,ae,K,Q={})=>{let{winY0:O=1.78,winY1:xe=2.66,frameCol:Me=c,sillCol:Ae=p,fluted:re=!1,roofY:Le=3.52,carHalfL:Ie=9.8}=Q;for(let ye of[-1,1]){let I=ye*(V+.016);for(let[T,J]of ae){let fe=J-T,le=(T+J)*.5,ve=xe-O,Te=(O+xe)*.5;k.box(fe+.06,.045,.036,le,xe+.01,I,Me),k.box(fe+.08,.052,.042,le,O-.012,I,Ae,0,1),k.box(.042,ve+.04,.036,T,Te,I,Me),k.box(.042,ve+.04,.036,J,Te,I,Me),fe>1.35&&k.box(.036,ve,.032,le,Te,I,Me)}for(let T of K)k.box(.032,1.84,.032,T,1.86,I,c),k.box(1.3,.055,.055,T,2.83,ye*(V+.026),p,0,1),k.box(1.26,.075,.14,T,.9,ye*(V-.02),b,0,1),k.box(.04,.52,.04,T-.66,1.48,ye*(V+.028),p,0,1);if(re)for(let T of[1.04,1.14,1.22,2.86,2.95])k.box(Ie*1.92,.024,.026,0,T,ye*(V+.012),n,0,1)}k.box(Ie*1.88,.04,.09,0,Le+.02,.72,b,0,1)},ce=(k,V,ae=3.54,K=5.3)=>{for(let O of[-.46,.46])for(let xe of[V-.56,V+.56])k.cyl(.075,.065,.2,8,xe,ae+.09,O,[.84,.8,.74],0,0,"y"),k.cyl(.095,.095,.03,8,xe,ae+.12,O,[.9,.87,.82],0,0,"y");k.box(1.48,.075,1.06,V,ae+.2,0,a,0,1);let Q=(ae+.24+K)*.5;for(let O of[-.3,.3])k.rod(V-.46,ae+.24,O,V+.86,Q,O*.65,.034,b,1),k.rod(V+.86,Q,O*.65,V-.08,K,O*.35,.028,p,1);k.box(.14,.055,1.56,V-.08,K+.025,0,[.26,.27,.3],0,1);for(let O of[-1,1])k.rod(V-.08,K+.025,O*.78,V-.08,K-.14,O*.98,.022,m,0)},ee=(k,V=8.4)=>{k.box(V*2,.34,2.38,0,.78,0,f);for(let ae of[-3.4,-2.5])k.cyl(.18,.18,1.65,8,ae,.56,.35,b,0,1,"z");k.box(2.65,.44,1.98,.45,.52,0,[.16,.17,.19],0,1);for(let ae=-.65;ae<=1.55;ae+=.22)for(let K of[-1,1])k.box(.05,.36,.04,ae,.52,K*1.01,b,0,1);k.box(1.95,.4,1.88,3.35,.54,0,[.14,.15,.17])},ie=(k,V,ae,K)=>{for(let[Q,O,xe]of ae)for(let Me=0;Me<V.length;Me++){let Ae=V[Me],re=V[(Me+1)%V.length],Le=(Ae[1]+re[1])*.5,Ie=(Ae[0]+re[0])*.5,[ye,I,T]=Ae[1]===re[1]&&Ae[1]<.96?[f,0,0]:K(xe,Le,Ie);k.quad([Q,Ae[1],Ae[0]],[O,Ae[1],Ae[0]],[O,re[1],re[0]],[Q,re[1],re[0]],ye,I,T,[0,Le-2.2,Ie])}},Ce=(k,V,ae,K,Q,O,xe,Me,Ae)=>{let re=[0,.36,.72,1].map(ye=>V.map(([I,T])=>{let J=Math.max(0,Math.min(1,(T-.88)/2.64)),fe=Math.pow(ye,1.35),le=I*(1-(1-O)*fe*(.68+.32*J)),ve=T+.06*ye*(1-J)-xe*fe*(J*J),Te=ae+K*ye-Q*ye*Math.pow(J,1.28);return[le,ve,Te]}));for(let ye=0;ye<re.length-1;ye++){let I=re[ye],T=re[ye+1];for(let J=0;J<I.length;J++){let fe=I[J],le=I[(J+1)%I.length],ve=T[J],Te=T[(J+1)%T.length],ue=(fe[1]+le[1]+ve[1]+Te[1])*.25,be=(fe[0]+le[0]+ve[0]+Te[0])*.25,[De,Y,we]=Me(ue,be,ye);k.quad([fe[2],fe[1],fe[0]],[ve[2],ve[1],ve[0]],[Te[2],Te[1],Te[0]],[le[2],le[1],le[0]],De,Y,we,[.42,ue-2.1,be])}}let Le=re[re.length-1],Ie=ae+K-Q*.48;for(let ye=0;ye<Le.length;ye++){let I=Le[ye],T=Le[(ye+1)%Le.length],J=(I[1]+T[1])*.5,fe=(I[0]+T[0])*.5,[le,ve,Te]=Ae(J,fe);k.tri([Ie,2.02,0],[I[2],I[1],I[0]],[T[2],T[1],T[0]],le,ve,Te,[1,.28,0])}},pe=()=>{let k=G(),V=6,ae=(O,xe)=>[[O,1.02],[O,xe-.28],[O*.84,xe-.08],[O*.45,xe],[0,xe+.02],[-O*.45,xe],[-O*.84,xe-.08],[-O,xe-.28],[-O,1.02]],K=ae(1.04,3.16),Q=ae(.95,3.07);for(let O=0;O<V*2;O++){let xe=-.5+O/(V*2),Me=-.5+(O+1)/(V*2),Ae=O%2===0?K:Q,re=O%2===0?Q:K,Le=O%2===0?[.12,.125,.145]:[.075,.08,.095];for(let Ie=0;Ie<Ae.length-1;Ie++){let ye=Ae[Ie],I=Ae[Ie+1],T=re[Ie],J=re[Ie+1];k.quad([xe,ye[1],ye[0]],[Me,T[1],T[0]],[Me,J[1],J[0]],[xe,I[1],I[0]],Le,0,0,[0,(ye[1]+I[1])*.5-2,(ye[0]+I[0])*.5])}}for(let O of[-.46,.46])k.box(.08,2.22,2.14,O,2.12,0,b,0,1);k.box(1,.2,.28,0,.84,0,a,0,1),k.box(.32,.28,.42,0,.84,0,b,0,1);for(let O of[-1,1])k.rod(-.48,1.06,O*.52,0,.72,O*.62,.032,c,0),k.rod(0,.72,O*.62,.48,1.06,O*.52,.032,c,0);return k.build()},Re=()=>{let k=G();k.box(1,.24,.34,0,.86,0,[.16,.17,.19],0,1),k.box(.42,.34,.48,0,.86,0,b,0,1);for(let V of[-1,1])k.cyl(.09,.09,1,8,0,.96,V*.78,a,0,1,"x"),k.cyl(.18,.18,.08,10,-.05,.96,V*.78,b,0,1,"x"),k.cyl(.18,.18,.08,10,.05,.96,V*.78,b,0,1,"x"),k.rod(-.48,.88,V*.36,0,.54,V*.44,.036,c,0),k.rod(0,.54,V*.44,.48,.88,V*.36,.036,c,0),k.rod(-.48,1.48,V*.66,0,1.32,V*.66,.022,y,0),k.rod(0,1.32,V*.66,.48,1.48,V*.66,.022,y,0);return k.box(.96,.07,1.12,0,1.12,0,b,0,1),k.build()},M=()=>{let k=G(),V=z(1.38,[1.04,1.38,1.54,1.76,2.98,3.12],3.12,3.52);ie(k,V,[[-6.55,-5.65,"door"],[-5.65,-2.85,"body"],[-2.85,.45,"rad"],[.45,5.65,"body"],[5.65,6.55,"door"]],(K,Q)=>Q>3.12?[h,0,0]:Q<1.46?[u,0,0]:Q<1.72?[m,0,0]:K==="rad"&&Q>2.14&&Q<2.96?[o,0,1]:K==="door"&&Q>1.84&&Q<2.86?[l,4,2]:[r,0,0]),q(k,-1.15,5.2,2.02,3.5,.28,o,3);for(let K=-2.75;K<=.35;K+=.34)for(let Q of[-1,1])k.box(.1,.78,.055,K,2.54,Q*1.4,a,0,1);for(let K of[-1,1]){for(let Q of[-4.4,-3.2,1.2,2.4,3.6,4.8])k.box(.03,1.24,.025,Q,2.38,K*1.39,b);for(let Q of[-6.1,6.1])k.box(.96,.05,.04,Q,2.88,K*1.4,c),k.box(.96,.05,.04,Q,1.82,K*1.4,p,0,1),k.box(.05,.88,.05,Q-.5,1.98,K*1.41,y),k.box(.66,.08,.16,Q,.72,K*1.36,b,0,1)}k.cyl(.32,.28,.38,10,2.85,3.68,0,a,0,1,"y"),k.box(1.18,.22,1.02,2.85,3.58,0,o,0,1);for(let K of[-4.9,4.9])for(let Q of[-.18,0,.18])k.cyl(.04,.08,.36,6,K,3.64,Q,p,0,1,"x");for(let K of[1,-1]){let Q=K>0,O=(re,Le,Ie,ye,I,T,J)=>{for(let fe of[-1,1])k.quad([re,I,fe*Ie],[Le,I,fe*ye],[Le,T,fe*ye],[re,T,fe*Ie],J,0,0,[0,0,fe]);k.quad([Le,I,-ye],[Le,I,ye],[Le,T,ye],[Le,T,-ye],J,0,0,[K,0,0])};O(K*6.55,K*8.82,1.38,1.12,1.04,1.46,u),O(K*6.55,K*8.82,1.38,1.12,1.46,1.72,m),O(K*6.55,K*8.82,1.38,1.12,1.72,2.26,r),k.quad([K*6.55,2.26,-1.38],[K*8.82,2.26,-1.12],[K*8.82,2.26,1.12],[K*6.55,2.26,1.38],r,0,0,[0,1,0]);let xe=K*6.55,Me=K*8.16,Ae=K*7.64;k.quad([xe,2.26,-1.36],[Me,2.26,-1.22],[Ae,3.16,-1.14],[xe,3.16,-1.34],r,0,0,[0,0,-1]),k.quad([xe,2.26,1.36],[Me,2.26,1.22],[Ae,3.16,1.14],[xe,3.16,1.34],r,0,0,[0,0,1]),k.quad([xe,3.16,-1.34],[Ae,3.16,-1.14],[Ae,3.16,1.14],[xe,3.16,1.34],h,0,0,[0,1,0]),k.quad([Me,2.28,-1.12],[Me,2.28,1.12],[Ae,3.08,1.05],[Ae,3.08,-1.05],l,4,2,[K,.35,0]),k.box(.09,.84,.11,K*7.92,2.68,0,a,0,0,K*.52),k.box(.24,.08,2.22,K*7.72,3.16,0,o,0,1);for(let re of[-.52,.52])k.rod(K*8.06,2.34,re,K*7.82,2.86,re+.14,.018,a,0);k.box(.14,.22,.54,K*7.72,3.26,0,o,0,1),k.box(.1,.14,.42,K*7.78,3.26,0,Q?[1,.96,.82]:[.5,.1,.1],Q?1:0,2);for(let re of[-.72,.72])k.box(.12,.24,.4,K*8.8,1.56,re,p,0,1),k.box(.1,.16,.32,K*8.85,1.56,re,Q?[1,.97,.88]:[.92,.08,.06],Q?1:2,2);k.box(.46,.5,2.48,K*8.76,.66,0,u,0,0,K*.26),k.box(.32,.16,2.52,K*8.76,.98,0,y,0,0),Q&&k.box(.44,.22,.34,K*8.98,.84,0,a,0,1);for(let re of[-1.14,1.14])k.cyl(.032,.032,1.18,6,K*8.82,1.6,re,y,0,0,"y"),k.rod(K*8.82,2.16,re,K*7.9,2.16,re*1.06,.028,y,0)}k.box(16.8,.46,2.46,0,.8,0,f),k.box(4.8,.56,2.18,0,.52,0,[.14,.15,.17]);for(let K of[-1,1])k.cyl(.19,.19,2.2,8,2.6,.62,K*1.06,b,0,1,"x");return B(k,[-5.6,5.6],[-1.32,0,1.32],.46,1),k.build()},X=()=>{let k=G(),V=z(1.06,[1.14,1.48,1.72,2.94,3.06],3.06,3.38);ie(k,V,[[-7.8,-4.55,"rad"],[-4.55,3.85,"body"]],(Q,O)=>O>3.06?[h,0,0]:O<1.48?[u,0,0]:O<1.72?[m,0,0]:Q==="rad"&&O>2.08&&O<2.86?[o,0,1]:[r,0,0]),k.capLoop(V,-7.8,-1,Q=>Q<1.48?[u,0,0]:Q<1.72?[m,0,0]:[r,0,0]),k.box(16.4,.24,2.66,0,1.04,0,u,0,0);for(let Q of[-1,1]){k.cyl(.028,.028,11.4,6,-1.95,2.04,Q*1.28,y,0,0,"x"),k.cyl(.024,.024,11.4,6,-1.95,1.56,Q*1.28,y,0,0,"x");for(let O=-7.4;O<=3.6;O+=1.8)k.cyl(.026,.026,.98,6,O,1.56,Q*1.28,y,0,0,"y");for(let O=-7.3;O<=-4.7;O+=.38)k.box(.1,.76,.055,O,2.48,Q*1.08,a,0,1);for(let O=-3.8;O<=3;O+=1.15)k.box(.03,1.2,.03,O,2.34,Q*1.07,b)}q(k,-6.1,3,1.88,3.36,.2,o,2),k.cyl(.28,.24,.4,10,1.4,3.54,0,a,0,1,"y");let K=z(1.34,[1.14,1.48,1.72,3.04],3.04,3.44);ie(k,K,[[3.85,6.2,"cab"]],(Q,O)=>O>3.04?[h,0,0]:O<1.48?[u,0,0]:O<1.72?[m,0,0]:[r,0,0]),k.capLoop(K,3.85,-1,()=>[r,0,0]);for(let Q of[-1,1])k.box(1.42,.68,.05,5.15,2.48,Q*1.35,l,4,2),k.box(1.48,.045,.06,5.15,2.84,Q*1.36,c),k.box(1.48,.045,.06,5.15,2.12,Q*1.36,p,0,1);Ce(k,K,6.2,2.25,1.35,.78,.56,Q=>Q>2.95?[h,0,0]:Q<1.48?[u,0,0]:Q<1.72?[m,0,0]:[r,0,0],(Q,O)=>Q>2.14&&Q<2.96&&Math.abs(O)<.98?[l,4,2]:Q<1.48?[u,0,0]:Q<1.72?[m,0,0]:[r,0,0]),k.box(.12,.2,.48,7.12,3.14,0,o,0,1),k.box(.1,.15,.4,7.16,3.14,0,[1,.96,.84],1,2);for(let Q of[-.66,.66])k.box(.12,.22,.36,8.38,1.56,Q,p,0,1),k.box(.1,.16,.3,8.42,1.56,Q,[1,.97,.88],1,2),k.box(.08,.16,.26,-7.84,1.52,Q,[.92,.08,.06],2,2);return k.box(.42,.48,2.42,8.38,.66,0,u,0,0,.26),k.box(.46,.22,.34,8.62,.84,0,a,0,1),k.box(15.6,.44,2.38,0,.78,0,f),k.box(4.2,.52,2.04,-.4,.54,0,[.14,.15,.17]),B(k,[-5.2,5.2],[-1.26,0,1.26],.45,.98),k.build()},Z=(k="ssng",V=!1)=>{let ae=G(),K=k==="ssng"||k==="panoramic"||k==="pembangkit",Q=K?n:r,O=K?1:0,xe=[],Me=()=>{let re=[];if(re.push([-9.9,-8.95,"end"],[-8.95,-7.95,"d"],[-7.95,-7.45,"end"]),k==="pembangkit")re.push([-7.45,-4.4,"louv"],[-4.4,-3.5,"p"],[-3.5,-.4,"louv"],[-.4,.5,"p"],[.5,3.6,"louv"],[3.6,4.5,"p"],[4.5,7.45,"louv"]);else if(k==="panoramic"){re.push([-7.45,7.45,"pano"]);for(let Le=0;Le<6;Le++)xe.push([-7.35+Le*2.45,-7.35+Le*2.45+2.3])}else for(let Le=0;Le<7;Le++){let Ie=-7.45+Le*2.13;re.push([Ie,Ie+.34,"p"],[Ie+.34,Ie+1.84,"w"],[Ie+1.84,Ie+2.13,"p"]),xe.push([Ie+.34,Ie+1.84])}return re.push([7.45,7.95,"end"],[7.95,8.95,"d"],[8.95,9.9,"end"]),re},Ae=(re,Le,Ie)=>{if(k==="panoramic"&&Le>3.12&&Math.abs(Ie)<.96)return[l,4,2];if(Le>3.08)return[h,0,0];if(K){if(Le<1.24)return[t,0,1];if(k==="panoramic"){if(Le<1.48)return[g,0,0];if(Le<1.62)return[x,0,0];if(re==="pano"&&Le>1.66&&Le<2.92)return[l,4,2];if(Le>2.92)return[g,0,0]}else{if(Le<1.38)return[g,0,0];if(Le<1.54)return[m,0,0];if(re==="louv"&&Le>1.76&&Le<2.74)return[o,0,1];if(re==="w"&&Le>1.78&&Le<2.68)return[l,4,2];if(re==="p"&&Le>1.78&&Le<2.68)return[v,0,0];if(Le>2.92)return[v,0,0]}return re==="d"&&Le<2.78?Le>1.86&&Le<2.58?[l,4,2]:[t,0,1]:[Q,0,O]}else return Le<1.36?[u,0,0]:Le<1.58?[m,0,0]:Le>2.92?[u,0,0]:re==="w"&&Le>1.78&&Le<2.66?[l,4,2]:re==="d"&&Le<2.78?Le>1.86&&Le<2.58?[l,4,2]:[r,0,0]:[r,0,0]};if(ie(ae,N,Me(),Ae),ae.capLoop(N,-9.9,-1,()=>[Q,0,O]),ae.capLoop(N,9.9,1,()=>[Q,0,O]),ne(ae,1.42,xe,[-8.45,8.45],{winY0:k==="panoramic"?1.66:1.78,winY1:k==="panoramic"?2.92:2.68,frameCol:k==="panoramic"?x:c,sillCol:k==="panoramic"?x:p,fluted:K,carHalfL:9.8}),V){for(let re of[-.74,.74])ae.box(.08,.22,.3,9.93,1.5,re,p,0,1),ae.box(.08,.16,.22,9.96,1.5,re,[.94,.08,.06],2,2);ae.box(.32,.2,.3,10.08,.84,0,a,0,1)}if(k==="pembangkit"){q(ae,0,14.2,1.98,3.5,.26,o,4);for(let re of[-4.2,2.6])ae.cyl(.28,.24,.34,10,re,3.84,0,a,0,1,"y");for(let re=-7.2;re<=7.2;re+=.48)for(let Le of[-1,1])ae.box(.08,.92,.045,re,2.25,Le*(1.42+.018),a,0,1)}else if(k==="panoramic"){for(let re=-6.8;re<=6.8;re+=1.7)ae.box(.14,.08,2.04,re,3.53,0,g,0,0);for(let re of[-1,1])ae.box(14.8,.09,.12,0,3.5,re*.96,x,0,1);for(let re of[-8.4,8.4])q(ae,re,2.4,1.7,3.5,.22,d,2)}else if(K)q(ae,0,14,1.98,3.5,.25,d,4);else for(let re of[-4.6,4.6])q(ae,re,3.8,1.88,3.5,.26,d,2);return ee(ae,8.6),B(ae,[-6.8,6.8]),ae.build()},me=k=>{let V=[],ae=[],K=(xe,Me,Ae)=>{V.push([xe,Me,Ae]),Ae==="w"&&ae.push([xe,Me])},Q=(xe,Me)=>{let Ae=(Me-xe-.6)/2;K(xe,xe+.2,"p"),K(xe+.2,xe+.2+Ae,"w"),K(xe+.2+Ae,xe+.4+Ae,"p"),K(xe+.4+Ae,Me-.2,"w"),K(Me-.2,Me,"p")},O=xe=>{K(xe-.65,xe-.6,"g"),K(xe-.6,xe+.6,"d"),K(xe+.6,xe+.65,"g")};return k?K(-10,-7.55,"p"):(K(-10,-9.65,"p"),K(-9.65,-8.75,"w"),K(-8.75,-7.55,"p")),O(-6.9),Q(-6.25,-2.95),O(-2.3),Q(-1.65,1.65),O(2.3),Q(2.95,6.25),O(6.9),k?(K(7.55,8.05,"p"),K(8.05,9.05,"w"),K(9.05,9.6,"p")):K(7.55,10,"p"),{S:V,winSpans:ae}},Ee=(k,V,ae,K)=>{let Q=G(),O=k==="cli125",xe=k==="tm6000",Me=O?C:e,Ae=O?[.76,.78,.8]:t,re=(ye,I)=>{if(I>3.08)return[h,0,0];if(ye==="g"&&I<2.8)return[a,0,0];if(O)return I<1.24?[o,0,0]:I<1.56?[s,0,0]:I<1.68?[r,0,0]:I>2.92&&I<3.04?[s,0,0]:ye==="w"&&I>1.78&&I<2.64?[l,4,2]:ye==="d"&&I<2.8?I>1.85&&I<2.58?[l,4,2]:[Ae,0,1]:ye==="p"&&I>1.72&&I<2.86?[[.86,.88,.9],0,1]:[Me,0,1];let T=I<1.24?e:I<1.32?a:I<1.58?s:I<1.66?r:I>2.92&&I<3?s:null;return T?[T,0,T===e?1:0]:ye==="w"&&I>1.78&&I<2.64?[l,4,2]:ye==="d"&&I<2.8?I>1.85&&I<2.58?[l,4,2]:[Ae,0,1]:[Me,0,1]},{S:Le,winSpans:Ie}=me(V);if(V?!O&&!xe&&(Le[Le.length-1][1]=10):Le[Le.length-1][1]=10,ie(Q,N,Le,re),Q.capLoop(N,-10,-1,()=>[Me,0,1]),ne(Q,1.42,Ie,[-6.9,-2.3,2.3,6.9],{winY0:1.78,winY1:2.64,fluted:!O,carHalfL:9.8}),!V)Q.capLoop(N,10,1,()=>[Me,0,1]);else if(O){Ce(Q,N,9.6,1.08,.62,.84,.24,ye=>ye>3.04?[h,0,0]:ye<1.26?[o,0,0]:ye<1.56?[s,0,0]:ye<1.68?[r,0,0]:[C,0,1],(ye,I)=>ye>1.78&&ye<2.86&&Math.abs(I)<1.18?[l,0,2]:ye<1.34?[o,0,0]:ye<1.62?[s,0,0]:[o,0,0]),Q.box(.06,.16,1.18,10.22,2.9,0,[1,.6,.14],3);for(let ye of[-.94,.94])Q.box(.1,.2,.48,10.52,1.5,ye,p,0,1),Q.box(.08,.14,.42,10.57,1.5,ye,ae?[.94,.08,.06]:[.98,.99,1],ae?2:1,2);Q.box(.4,.42,2.54,10.28,.62,0,o,0,0,.14),Q.box(.34,.18,.32,10.62,.82,0,a,0,1)}else if(xe){Ce(Q,N,9.6,.72,.34,.94,.14,ye=>ye>3.04?[h,0,0]:ye<1.24?[o,0,0]:ye<1.58?[s,0,0]:ye<1.66?[r,0,0]:[e,0,1],(ye,I)=>ye>1.84&&ye<2.78&&I>-1.16&&I<.32?[l,0,2]:ye>1.84&&ye<2.78&&I>.5&&I<1.12?[l,0,2]:ye<1.24?[o,0,0]:ye<1.58?[s,0,0]:ye<1.66?[r,0,0]:[e,0,1]),Q.box(.06,.16,.98,10.08,2.88,-.35,[.95,.56,.14],3);for(let ye of[-1.02,1.02])Q.box(.08,.16,.32,10.25,1.48,ye,ae?[.94,.08,.06]:[1,.97,.88],ae?2:1,2);Q.box(.36,.42,2.58,10.05,.62,0,s,0,0,.12),Q.box(.32,.18,.32,10.32,.82,0,a,0,1)}else{let ye=T=>T<1.24?[o,0,0]:T<1.32?[a,0,0]:T<1.58?[s,0,0]:T<1.66?[r,0,0]:T<1.78?[o,0,0]:T<2.8?[l,0,2]:[o,0,0];for(let T=0;T<W.length-1;T++){let J=W[T],fe=W[T+1],[le,ve,Te]=ye((J+fe)*.5);Q.quad([10,J,-1.42],[10,J,1.42],[10,fe,1.42],[10,fe,-1.42],le,ve,Te,[1,0,0])}let I=N.filter(([,T])=>T>=3.08);for(let T=0;T<I.length-1;T++)Q.tri([10,3.08,0],[10,I[T][1],I[T][0]],[10,I[T+1][1],I[T+1][0]],h,0,0,[1,0,0]);for(let T of[-.47,.47])Q.box(.05,1,.075,10.025,2.28,T,o);Q.box(.05,.15,1.15,10.025,2.88,0,[.92,.55,.14],3);for(let T of[-1.05,1.05])Q.box(.05,.16,.34,10.025,1.46,T,ae?[.75,.75,.7]:[1,.97,.88],ae?0:1,2);for(let T of[-.66,.66])Q.box(.05,.12,.22,10.025,1.46,T,ae?[.92,.08,.06]:[.35,.06,.05],ae?2:0,2);Q.box(.32,.42,2.6,9.92,.62,0,s,0,0,.14),Q.box(.32,.18,.3,10.16,.82,0,a,0,1)}if(ee(Q,8.6),B(Q,[-7,7]),O)q(Q,-.4,14.6,1.98,3.5,.24,C,4);else{q(Q,0,4.6,1.92,3.5,.3,d,3);for(let ye of[-5.4,5.4])q(Q,ye,2.4,1.56,3.5,.2,h,2)}return K&&ce(Q,5.6,3.54,5.3),Q.build()},se=(k,V,ae)=>{let K=G(),Q=k?[[-9.9,-8.2,"p"],[-8.2,-5.6,"w"],[-5.6,-4.3,"d"],[-4.3,-2.5,"w"],[-2.5,-2.1,"p"],[-2.1,2.1,"w"],[2.1,2.5,"p"],[2.5,4.3,"w"],[4.3,5.6,"d"],[5.6,8.2,"w"],[8.2,9.2,"p"]]:[[-9.9,-8.2,"p"],[-8.2,-5.6,"w"],[-5.6,-4.3,"d"],[-4.3,4.3,"w"],[4.3,5.6,"d"],[5.6,8.2,"w"],[8.2,9.9,"p"]],O=Q.filter(Me=>Me[2]==="w").map(Me=>[Me[0],Me[1]]);if(ie(K,N,Q,(Me,Ae)=>Ae>3.08?[h,0,0]:Ae<1.38?[D,0,0]:Ae<1.62?[R,0,0]:Ae>2.94?[D,0,0]:Me==="w"&&Ae>1.8&&Ae<2.66?[l,4,2]:Me==="d"&&Ae<2.78?Ae>1.86&&Ae<2.58?[l,4,2]:[F,0,1]:[F,0,1]),K.capLoop(N,-9.9,-1,()=>[F,0,1]),ne(K,1.42,O,[-4.95,4.95],{winY0:1.8,winY1:2.66,carHalfL:9.7}),!k)K.capLoop(N,9.9,1,()=>[F,0,1]);else{Ce(K,N,9.2,1.55,.92,.78,.34,Me=>Me>3?[h,0,0]:Me<1.38?[D,0,0]:Me<1.62?[R,0,0]:[F,0,0],(Me,Ae)=>Me>1.9&&Me<2.86&&Math.abs(Ae)<1.06?[l,0,2]:Me<1.38?[D,0,0]:Me<1.62?[R,0,0]:[F,0,0]),K.box(.08,.16,1.12,10.02,2.92,0,R,3);for(let Me of[-.88,.88])K.box(.1,.16,.38,10.66,1.48,Me,V?[.95,.08,.06]:[1,.98,.9],V?2:1,2);K.box(.44,.44,2.48,10.3,.62,0,D,0,0,.16)}return ee(K,8.6),q(K,0,13.4,1.92,3.5,.25,d,4),B(K,[-6.8,6.8]),ae&&ce(K,4.8,3.54,5.26),K.build()},_e=(k,V,ae)=>{let K=G(),{S:Q,winSpans:O}=me(k);if(Q[0][0]=-9.95,k?Q[Q.length-1][1]=9.4:Q[Q.length-1][1]=9.95,ie(K,N,Q,(Me,Ae)=>Ae>3.08?[h,0,0]:Me==="g"&&Ae<2.8?[a,0,0]:Ae<1.42?[E,0,0]:Ae<1.56?[A,0,0]:Ae<1.62?[_,0,0]:Ae>2.94?[E,0,0]:Me==="w"&&Ae>1.78&&Ae<2.66?[l,4,2]:Me==="d"&&Ae<2.8?Ae>1.86&&Ae<2.58?[l,4,2]:[t,0,1]:[e,0,1]),K.capLoop(N,-9.95,-1,()=>[e,0,1]),ne(K,1.42,O,[-6.9,-2.3,2.3,6.9],{winY0:1.78,winY1:2.66,fluted:!0,carHalfL:9.75}),!k)K.capLoop(N,9.95,1,()=>[e,0,1]);else{Ce(K,N,9.4,1.15,.6,.84,.24,Me=>Me>3.02?[h,0,0]:Me<1.42?[E,0,0]:Me<1.58?[A,0,0]:[o,0,0],(Me,Ae)=>Me>1.84&&Me<2.88&&Math.abs(Ae)<1.14?[l,0,2]:Me<1.46?[E,0,0]:[o,0,0]),K.box(.08,.16,1.15,10.12,2.96,0,A,3);for(let Me of[-.9,.9])K.box(.1,.16,.42,10.46,1.52,Me,V?[.94,.08,.06]:[.96,.98,1],V?2:1,2);K.box(.38,.44,2.52,10.18,.62,0,E,0,0,.14)}return ee(K,8.6),q(K,0,5.4,1.9,3.5,.26,d,3),B(K,[-6.8,6.8]),ae&&ce(K,4.8,3.54,5.2),K.build()},w=(k,V)=>{let ae=G(),K=k?[[-8.92,-7.2,"p"],[-7.2,-5.9,"d"],[-5.9,-2.5,"w"],[-2.5,-1.2,"d"],[-1.2,1.2,"w"],[1.2,2.5,"d"],[2.5,5.9,"w"],[5.9,7.2,"d"],[7.2,8.3,"p"]]:[[-8.92,-7.2,"p"],[-7.2,-5.9,"d"],[-5.9,-2.5,"w"],[-2.5,-1.2,"d"],[-1.2,1.2,"w"],[1.2,2.5,"d"],[2.5,5.9,"w"],[5.9,7.2,"d"],[7.2,8.92,"p"]],Q=K.filter(xe=>xe[2]==="w").map(xe=>[xe[0],xe[1]]);if(ie(ae,H,K,(xe,Me)=>Me>3.02?[h,0,0]:Me<1.54?[L,0,0]:Me>2.86?[L,0,0]:xe==="w"&&Me>1.74&&Me<2.66?[l,4,2]:xe==="d"&&Me<2.78?Me>1.82&&Me<2.6?[l,4,2]:[S,0,1]:xe==="p"&&Me>1.54&&Me<2.86?[S,0,1]:Me>1.74&&Me<2.66?[P,0,0]:[S,0,1]),ae.capLoop(H,-8.92,-1,()=>[S,0,1]),ne(ae,1.33,Q,[-6.55,-1.85,1.85,6.55],{winY0:1.74,winY1:2.66,roofY:3.44,carHalfL:8.7}),!k)ae.capLoop(H,8.92,1,()=>[S,0,1]);else{Ce(ae,H,8.3,1.52,.94,.76,.34,xe=>xe>2.94?[L,0,0]:xe<1.54?[L,0,0]:[P,0,0],(xe,Me)=>xe>1.82&&xe<2.82&&Math.abs(Me)<1.02?[l,0,2]:xe<1.54?[L,0,0]:[P,0,0]),ae.box(.08,.16,1.08,9.12,2.86,0,[1,.62,.14],3);for(let xe of[-.82,.82])ae.box(.1,.14,.44,9.72,1.46,xe,V?[.95,.08,.06]:[1,.98,.94],V?2:1,2);ae.box(.4,.42,2.38,9.38,.6,0,L,0,0,.18)}return ee(ae,7.6),q(ae,0,12.2,1.76,3.42,.22,d,4),B(ae,[-5.8,5.8],[-.95,.95],.41,.92,!0),ae.build()},$={cc206:{front:8.82,rear:8.82},cc203:{front:8.45,rear:7.8},kai:{front:9.9,rear:9.9},krlCab:{front:10.2,rear:10},krlMid:{front:10,rear:10},arsCab:{front:10.75,rear:9.9},arsMid:{front:9.9,rear:9.9},mrtCab:{front:10.55,rear:9.95},mrtMid:{front:9.95,rear:9.95},lrtCab:{front:9.82,rear:8.92},lrtMid:{front:8.92,rear:8.92},locoGap:.66,gangGap:.54};return{G:{gangway:pe(),locoCoupler:Re(),head:Ee("jr205",!0,!1,!1),tail:Ee("jr205",!0,!0,!1),mid:Ee("jr205",!1,!1,!1),midP:Ee("jr205",!1,!1,!0),cliHead:Ee("cli125",!0,!1,!1),cliTail:Ee("cli125",!0,!0,!1),cliMid:Ee("cli125",!1,!1,!1),cliMidP:Ee("cli125",!1,!1,!0),tmHead:Ee("tm6000",!0,!1,!1),tmTail:Ee("tm6000",!0,!0,!1),tmMid:Ee("tm6000",!1,!1,!1),tmMidP:Ee("tm6000",!1,!1,!0),kaiLoco:M(),kaiLoco203:X(),kaiMid:Z("mild",!1),kaiTail:Z("mild",!0),kaiSsngMid:Z("ssng",!1),kaiSsngTail:Z("ssng",!0),kaiPembangkit:Z("pembangkit",!1),kaiPanoramic:Z("panoramic",!1),arsHead:se(!0,!1,!1),arsTail:se(!0,!0,!1),arsMid:se(!1,!1,!1),arsMidP:se(!1,!1,!0),mrtHead:_e(!0,!1,!1),mrtTail:_e(!0,!0,!1),mrtMid:_e(!1,!1,!1),mrtMidP:_e(!1,!1,!0),lrtHead:w(!0,!1),lrtTail:w(!0,!0),lrtMid:w(!1,!1)},CAR_DIMS:$}}var $0={};_p($0,{colorize:()=>Bx,fillAttr:()=>zx});function Bx(i,e){i.attributes.uv&&i.deleteAttribute("uv");let t=i.attributes.position,n=new Float32Array(t.count*3),s=new Ve;for(let r=0;r<t.count;r++){let a=e(t.getX(r),t.getY(r),t.getZ(r),r);s.setRGB(a[0],a[1],a[2],It),n[r*3]=s.r,n[r*3+1]=s.g,n[r*3+2]=s.b}return i.setAttribute("color",new nt(n,3)),i}function zx(i,e,t,n){let s=new Float32Array(i.attributes.position.count*t);for(let r=0;r<s.length;r+=t)s.set(n,r);i.setAttribute(e,new nt(s,t))}var Hx={car:["car","hatch","suv","sedan","taxi","evMicro","mpvLux","pickup","vanCommuter","truck","boxvan","truckBak","ambulance","patwal","truckMixer","truckTank","truckFire","truckSampah","truckDump"],moto:["moto","motoOjol","motoPillion","motoMaxi","motoSport","motoCargo"],bajaj:["bajaj","bajajOrg"],angkot:["angkot","mikro"],bus:["bus","busCoach","busSingle","busDouble"]};function rd(i){let e=id($0),t=new gn({vertexColors:!0});t.onBeforeCompile=a=>{a.vertexShader=`attribute float aPaint;
`+a.vertexShader.replace("#include <color_vertex>","vColor.rgb = color * mix(vec3(1.),instanceColor,aPaint);")};let n=new Map,s=new Ve,r=new at().makeScale(0,0,0);return{reset(){for(let a of n.values())a.count=0},draw(a,o){let c=Hx[a.type],l=a.type==="car"&&a.i%8?c[a.i%7]:c[a.i%c.length],h=n.get(l);return h||(h=new In(e[l],t,128),h.count=0,h.frustumCulled=!1,h.castShadow=!0,i.add(h),n.set(l,h)),h.count>=h.instanceMatrix.count?!1:(a.im.getColorAt(a.i,s),h.setColorAt(h.count,s),h.setMatrixAt(h.count++,o),a.im.setMatrixAt(a.i,r),!0)},commit(){for(let a of n.values())a.visible=a.count>0,a.visible&&(a.instanceColor.needsUpdate=a.instanceMatrix.needsUpdate=!0)}}}function ad(i){let{G:e}=sd(),t=new gn({vertexColors:!0}),n=[["head","mid","midP","tail"],["tmHead","tmMid","tmMidP","tmTail"],["cliHead","cliMid","cliMidP","cliTail"],["kaiLoco","kaiMid","kaiPanoramic","kaiTail"],["kaiLoco203","kaiSsngMid","kaiPembangkit","kaiSsngTail"],["arsHead","arsMid","arsMidP","arsTail"]],s=new Map;return(r,a,o)=>{let l=n[r%n.length][a===0?0:a===o-1?3:a===2?2:1];if(!s.has(l)){let f=new In(e[l],t,o*2);f.count=0,f.frustumCulled=!1,f.castShadow=!0,i.add(f),s.set(l,f)}let h=s.get(l);return{mesh:h,index:h.count++}}}var Jl=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var y=new Uint8Array(m.length),v=0;v<m.length;++v){var x=m.charCodeAt(v);y[v]=x>96?x-97:x>64?x-39:x+4}for(var E=0,v=0;v<m.length;++v)y[E++]=y[v]<60?n[y[v]]:(y[v]-60)*64+y[++v];return y.buffer.slice(0,E)}function c(m,y,v,x,E,A,_){var S=m.exports.sbrk,L=x+3&-4,P=S(L*E),F=S(A.length),D=new Uint8Array(m.exports.memory.buffer);D.set(A,F);var R=y(P,x,E,F,A.length);if(R==0&&_&&_(P,L,E),v.set(D.subarray(P,P+x*E)),S(P-S(0)),R!=0)throw new Error("Malformed buffer data: "+R)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],d=0;function p(m){var y={object:new Worker(m),pending:0,requests:{}};return y.object.onmessage=function(v){var x=v.data;y.pending-=x.count,y.requests[x.id][x.action](x.value),delete y.requests[x.id]},y}function b(m){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),v=new Blob([y],{type:"text/javascript"}),x=URL.createObjectURL(v),E=f.length;E<m;++E)f[E]=p(x);for(var E=m;E<f.length;++E)f[E].object.postMessage({});f.length=m,URL.revokeObjectURL(x)}function u(m,y,v,x,E){for(var A=f[0],_=1;_<f.length;++_)f[_].pending<A.pending&&(A=f[_]);return new Promise(function(S,L){var P=new Uint8Array(v),F=++d;A.pending+=m,A.requests[F]={resolve:S,reject:L},A.object.postMessage({id:F,count:m,size:y,source:P,mode:x,filter:E},[P.buffer])})}function g(m){var y=m.data;self.ready.then(function(v){if(!y.id)return self.close();try{var x=new Uint8Array(y.count*y.size);c(v,v.exports[y.mode],x,y.count,y.size,y.source,v.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:x},[x.buffer])}catch(E){self.postMessage({id:y.id,count:y.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(m){b(m)},decodeVertexBuffer:function(m,y,v,x,E){c(r,r.exports.meshopt_decodeVertexBuffer,m,y,v,x,r.exports[l[E]])},decodeIndexBuffer:function(m,y,v,x){c(r,r.exports.meshopt_decodeIndexBuffer,m,y,v,x)},decodeIndexSequence:function(m,y,v,x){c(r,r.exports.meshopt_decodeIndexSequence,m,y,v,x)},decodeGltfBuffer:function(m,y,v,x,E,A){c(r,r.exports[h[E]],m,y,v,x,r.exports[l[A]])},decodeGltfBufferAsync:function(m,y,v,x,E){return f.length>0?u(m,y,v,h[x],l[E]):a.then(function(){var A=new Uint8Array(m*y);return c(r,r.exports[h[x]],A,m,y,v,r.exports[l[E]]),A})}}})();function od(i){let e={uWallPBR:{},uTilePBR:{}},t=(o,c)=>{let l=new pn(o,c,c,en);return l.wrapS=l.wrapT=Li,l.colorSpace=Xn,l.generateMipmaps=!0,l.minFilter=dn,l.magFilter=Lt,l.anisotropy=Math.min(16,i.capabilities.getMaxAnisotropy()),l.needsUpdate=!0,l},n=(o,c)=>{let l=new Uint8Array(o*o*4);for(let h=0;h<o;h++)for(let f=0;f<o;f++){let[d,p,b,u]=c(f/o,h/o,f,h,o),g=(h*o+f)*4;l[g]=Math.max(0,Math.min(255,Math.round(d*255))),l[g+1]=Math.max(0,Math.min(255,Math.round(p*255))),l[g+2]=Math.max(0,Math.min(255,Math.round(b*255))),l[g+3]=Math.max(0,Math.min(255,Math.round(u*255)))}return t(l,o)},s=(o,c,l)=>{let h=(o%l+l)%l,f=(c%l+l)%l,d=Math.sin(h*127.1+f*311.7)*43758.5453;return d-Math.floor(d)},r=(o,c,l)=>{let h=o*l,f=c*l,d=Math.floor(h),p=Math.floor(f),b=h-d,u=f-p,g=b*b*(3-2*b),m=u*u*(3-2*u),y=s(d,p,l),v=s(d+1,p,l),x=s(d,p+1,l),E=s(d+1,p+1,l);return y+(v-y)*g+(x-y)*m+(y-v-x+E)*g*m},a=(o,c,l)=>r(o,c,l)*.5+r(o,c,l*2)*.28+r(o,c,l*4)*.14+r(o,c,l*8)*.08;return e.uWallPBR.value=n(512,(o,c)=>{let l=a(o,c,6),h=a(o*2+.3,c*2+.7,14),f=r(o,c,56)*.62+r(o,c,112)*.38,d=Math.min(Math.abs(c*4%1-.5),.5),p=Math.min(Math.abs((o*2+Math.floor(c*4)*.5)%1-.5),.5),b=d>.486||p>.492?1:0,u=o*4%1-.5,g=c*4%1-.5,m=Math.hypot(u,g)<.048?1:0,y=r(o,c*.25,24),v=Math.max(0,l*.52+h*.48-b*.28-m*.34),x=f*.74+h*.26,E=Math.max(.45,.84+.16*l-b*.2-m*.26-Math.max(0,.38-f)*.18-(1-y)*.06),A=Math.min(.98,.56+.34*(1-l)+.22*(f-.5)+b*.14+(1-y)*.08);return[v,x,E,A]}),e.uTilePBR.value=n(256,(o,c)=>{let l=Math.floor(o*10),h=Math.floor(c*8),f=o*10%1,d=c*8%1,p=.5+.5*Math.sin((f-.15)*Math.PI*2),b=Math.pow(d,.65),u=d<.09?1-d/.09:0,g=f<.07||f>.93?1:0,m=r(o,c,32),y=s(l,h,10)*.16,v=Math.max(0,(p*.48+b*.52)*(1-u*.55)*(1-g*.25)),x=r(o,c,64)*.6+m*.4,E=(.72+.28*b)*(1-u*.38)*(.88+.12*p)*(.9+y),A=.52+.34*(1-p*.5)+(m-.5)*.2+u*.2;return[v,x,E,A]}),e}var Zl=`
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
`,ld=`
float hash11(float p){ p = fract(p*0.1031); p *= p+33.33; p *= p+p; return fract(p); }
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash12(i),hash12(i+vec2(1,0)),u.x), mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*vnoise(p); p*=2.03; a*=0.5; } return s; }
float h21(vec2 p){return hash12(p);}
vec3 srgb(vec3 c){return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878);}
`;var cd=`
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
`,hd=`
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
`;var cn={uHour:{value:7.68},uWet:{value:0},uWind:{value:1},uTime:{value:0},uNight:{value:0},uHScale:{value:1},uHorizon:{value:new Ve("#d4ecfa")},uZenith:{value:new Ve("#6aaee6")},uSunDir:{value:new j(.5,.6,-.4).normalize()},uSunCol:{value:new Ve(1,1,1)},uSunAmt:{value:1}},Q0=`uniform float uHour; uniform float uWet; uniform float uWind; uniform float uTime; uniform float uNight; uniform float uHScale; uniform vec3 uHorizon; uniform vec3 uZenith;
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uSunAmt;
`,Gx=`
vec3 skyReflect(vec3 N, out float fres){
  vec3 V = normalize(vWPos - cameraPosition);
  vec3 R = reflect(V, N);
  fres = pow(1.0 - clamp(dot(-V, N), 0.0, 1.0), 4.0);
  vec3 sky = mix(uHorizon, uZenith, clamp(R.y * 1.5 + 0.1, 0.0, 1.0));
  float glint = pow(max(dot(R, uSunDir), 0.0), 160.0) * uSunAmt;
  return sky + uSunCol * glint * 5.0;
}
`;function bs(i,{vHead:e="",vBegin:t="",vBody:n="",fHead:s="",color:r="",emissive:a="",surface:o="",uniforms:c={}}){i.onBeforeCompile=f=>{Object.assign(f.uniforms,cn,c),f.vertexShader=`varying vec3 vWPos;
`+Q0+e+`
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+t).replace("#include <project_vertex>",`#include <project_vertex>
vec4 wp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
wp = instanceMatrix * wp;
#endif
vWPos = (modelMatrix * wp).xyz;
`+n),f.fragmentShader=`varying vec3 vWPos;
`+Q0+ld+Gx+s+`
`+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+r).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+o).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+a)};let l=e+t+n+s+r+a+o,h=0;for(let f=0;f<l.length;f++)h=Math.imul(h,31)+l.charCodeAt(f)|0;return i.customProgramCacheKey=()=>"p"+h,i}var Vx=`
uniform sampler2D uWallPBR, uTilePBR;
`+Zl+`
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
`;function eh(i,e,t,n,s=""){return bs(new ki({roughness:.78}),{vHead:i,vBody:e,vBegin:s,fHead:t+Vx,color:n,emissive:"totalEmissiveRadiance += illumination(normalize(vFacadeN));",surface:"roughnessFactor = clamp(mix(rough,.28,winMask),.16,1.); metalnessFactor = clamp(metal + zinc*.15,0.,1.);"})}function ud(){let i=`varying vec4 vInfo; varying float vU; varying vec3 vFacadeN;
`;return eh("attribute vec4 aInfo; attribute float aU; "+i,"vInfo = aInfo; vU = aU; vFacadeN = normal;",i,`
    float id = 1. + vInfo.w * .197;
    float H = vInfo.z * 1.5;
    float roof = abs(vFacadeN.y) < .3 ? 0. : abs(vFacadeN.y) > .97 ? 1. : 2.;
    float style = vInfo.y;
    if (style >= 4.5) style = style < 5.5 ? 6. : style < 6.5 ? 6.1 + .08 * floor(hash11(id)*3.) : style < 7.5 ? 6.33 : 6.4;
    else if (style < .5) style = roofType(hash11(id)) + (hash11(id*7.)>.88 ? 1. : 0.);
    else if (style == 1.) style = 5.;
    diffuseColor.rgb = facade(id,H,vInfo.y,vec2(vU,vWPos.y/uHScale),vFacadeN,roof,style);`)}function fd(){let i=`varying vec3 vFacadeN; varying vec4 vParcel; varying float vU;
`;return eh("attribute vec4 aParcel; attribute float aU; "+i,"vFacadeN=normal; vParcel=aParcel; vU=aU/32.;",i,`
      float style=vParcel.y/25.;
      float h=vParcel.w/128.;
      float roof=vParcel.z;
      diffuseColor.rgb=facade(vParcel.x+.1,h,0.,vec2(vU,vWPos.y/uHScale-1.17),vFacadeN,roof,style);
    `)}function dd(){let i=`varying vec3 vFacadeN; varying vec4 vBlock;
`;return eh(i,`
    float width = length(instanceMatrix[0].xyz);
    float depth = length(instanceMatrix[2].xyz);
    float h = instanceMatrix[1].y;
    vBlock = vec4(abs(normal.x) > .5 ? position.z * depth : position.x * width,
                  position.y * h, h, instanceMatrix[3].x*.213 + instanceMatrix[3].z*.171);
    vFacadeN = normalize(mat3(instanceMatrix) * (normal / vec3(width,h,depth)));
    if (normal.y > .1 && h > 11.) vFacadeN = vec3(0.,1.,0.);
    `,i,`
    float id = 1. + fract(abs(vBlock.w)) * 49.;
    float H = vBlock.z;
    float roof = vFacadeN.y > .1 ? (H <= 11. ? 2. : 1.) : 0.;
    float style = H <= 11. ? roofType(hash11(id)) : H > 38. && hash11(id*2.) > .38 ? 2. : 5.;
    diffuseColor.rgb = facade(id,H,0.,vBlock.xy,vFacadeN,roof,style);`,`
    if (position.y > 1.) {
      float hRoof = instanceMatrix[1].y;
      transformed.y = hRoof > 11. ? 1. : 1. + min(.36, length(instanceMatrix[2].xyz)*.22/hRoof);
    }`)}function pd(i,{amt:e=.12,scale:t=.08,big:n=.06,layer:s=0,grass:r=!1,plaza:a=!1}={}){let o=new gn({color:i,polygonOffset:s>0,polygonOffsetFactor:-s,polygonOffsetUnits:-s*2});return bs(o,{color:`
  {
    vec2 p = vWPos.xz;
    float n = fbm(p * ${t.toFixed(4)});
    float b = fbm(p * 0.0025);
    ${a?`
    vec2 local = abs(p - vec2(-885.,-640.));
    if (max(local.x, local.y) < 182. && min(local.x,local.y) > 24.) {
      float grass = smoothstep(48.,51.,max(local.x,local.y));
      vec3 turf = mix(vec3(.064,.128,.025),vec3(.19,.29,.067),fbm(p * .06));
      diffuseColor.rgb = mix(diffuseColor.rgb,turf,grass);
    }
    `:""}

    diffuseColor.rgb *= (1.0 - ${e.toFixed(3)}) + ${(e*2).toFixed(3)} * n;
    diffuseColor.rgb *= (1.0 - ${n.toFixed(3)}) + ${(n*2).toFixed(3)} * b;
    ${r?"diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.08, 1.12, 0.9), smoothstep(.55, .7, fbm(p * 0.03)));":""}
  }
`})}function Da(i,e="#2a5d6e",t=1,n=1){let s=new gn({color:e,polygonOffset:!0,polygonOffsetFactor:-i,polygonOffsetUnits:-i*2}),r=n===0;return bs(s,{vHead:r?"attribute vec3 aRd; varying vec3 vRd;":"",vBody:r?"vRd = aRd;":"",fHead:r?"varying vec3 vRd;":"",color:i===0?"":`
      float _wType = ${n.toFixed(1)};
      vec3 vWRoad = ${r?"vec3(2.*vRd.z,0.,0.)":"vec3(0.)"};
      vec2 vWRoad2 = ${r?"vec2(0.,1.)":"vec2(0.)"};
      vec2 vWUv = ${r?"vec2(vRd.x, .5 + vRd.y/(2.*vRd.z))":"vWPos.xz"};
      ${hd}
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
    totalEmissiveRadiance += vec3(.001, .003, .008) * (1.0 - uNight);
  }
`})}function La(i,e,t){let n=new gn({color:i,polygonOffset:!0,polygonOffsetFactor:-t,polygonOffsetUnits:-t*2}),s={minor:"diffuseColor.rgb *= 0.9 + 0.2 * fbm(vWPos.xz * 0.5);",major:`
  diffuseColor.rgb *= 0.78 + 0.36 * fbm(vWPos.xz * 0.6);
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
  }`,rail:`
  {
    float a = vRd.x, ac = abs(vRd.y);
    diffuseColor.rgb *= 0.8 + 0.4 * h21(floor(vWPos.xz * 3.0));
    float sleeper = step(fract(a / 0.65), 0.4) * step(ac, 1.35);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.33, .26, .2), sleeper);
    float rails = step(abs(ac - .72), .16);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.78, .8, .83), rails);
  }`}[e];return bs(n,{vHead:`attribute vec3 aRd;
varying vec3 vRd;
`,vBody:"vRd = aRd;",fHead:`varying vec3 vRd;
`,color:s})}function md(){let i=new Ut({uniforms:cn,side:$t,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:`varying vec3 vDir;
void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:Q0+`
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
}`}),e=new gt(new as(1,32,16),i);return e.renderOrder=-10,e.frustumCulled=!1,e}var Fa={uSurf:{value:null},uSurfXf:{value:new At(0,0,1,1)},uSurfOn:{value:0}},Wx=`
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
`;function $l(i,e,t,n=0){let s=new ki({color:e,polygonOffset:n>0,polygonOffsetFactor:-n,polygonOffsetUnits:-n*2}),r=t==="land"?`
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
  }`;return bs(s,{fHead:cd+Wx,color:r,surface:"roughnessFactor=clamp(groundRoughness-.32*uWet,.31,.98);",uniforms:{...i,...Fa}})}function gd(i){let e=bs(new ki({vertexColors:!0,side:Tn,map:i,alphaTest:.35,roughness:1}),{vHead:"attribute vec3 aWind; varying float leafU;",vBody:"leafU = uv.x;",fHead:"varying float leafU;",vBegin:`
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
    `}),t=e.onBeforeCompile;return e.onBeforeCompile=n=>{t(n),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>","if (leafU >= 0.) diffuseColor *= texture2D(map,vMapUv);").replace("#include <normal_fragment_maps>","normal = normalize(vNormal);").replace("#include <alphatest_fragment>","if (diffuseColor.a < .46-clamp(fwidth(leafU)*51.2,0.,.14)) discard;")},e}function bd(){return bs(new ki({vertexColors:!0,side:Tn,roughness:.7}),{vHead:"attribute float aRole; varying float vRole;",vBody:"vRole = aRole;",fHead:`varying float vRole;
`+Zl.slice(0,Zl.indexOf("void bldMacroBands")),color:`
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
    `})}var xd={uniforms:{tDiffuse:{value:null},uRes:{value:new Pe(1,1)},uFocus:{value:.51},uBand:{value:.18},uMaxPx:{value:10.5},uTopH:{value:.17},uAmt:{value:1}},vertexShader:`varying vec2 vUv;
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
}`};var yd="assets/landmarks/",_d=768,lr=new pn(new Uint8Array(1024),32,32,ds),th=new pn(null,4096,4096,ds),Md=new Pe;async function vd(i){let e=await fetch(yd+i+".bin.gz");if(!e.ok)throw Error("Gagal memuat petak "+i);return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Na(i){let e=i.onBeforeCompile;return i.onBeforeCompile=(t,n)=>{e.call(i,t,n),Object.assign(t.uniforms,{uOrigin:{value:Md},uResident:{value:lr},uCoverage:{value:th}}),t.vertexShader=`
      uniform vec2 uOrigin;
      uniform sampler2D uCoverage,uResident;
      #ifndef USE_INSTANCING
        attribute vec2 aCenter;
      #endif
    `+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      #ifdef USE_INSTANCING
        vec2 footprint = modelMatrix[3].xz + instanceMatrix[3].xz;
      #else
        vec2 footprint = aCenter;
      #endif
      vec2 cell = (footprint-uOrigin)/768. + 16.5;
      if (texture2D(uResident,cell/32.).r > .5 && texture2D(uCoverage,cell/32.).r > .5) transformed = vec3(0.);
    `)},i}var Ql=Na(new Qs({depthPacking:v0}));function qx(i,e){let t=new DataView(i),n=t.getUint32(0,!0),s=t.getUint32(4,!0),r=t.getUint32(8,!0),a=t.getUint32(12,!0);if(r+a+16!==i.byteLength||s%3)throw Error("Data petak tidak lengkap");let o=new Uint8Array(n*16),c=n>65535?new Uint32Array(s):new Uint16Array(s);Jl.decodeVertexBuffer(o,n,16,new Uint8Array(i,16,r)),Jl.decodeIndexBuffer(new Uint8Array(c.buffer),s,c.BYTES_PER_ELEMENT,new Uint8Array(i,16+r,a));let l=new Int16Array(o.buffer),h=new ot,f=new Float32Array(n*3),d=new Int8Array(n*3),p=e?null:new Uint8Array(n*3),b=e?null:new Uint8Array(n),u=e?new Uint16Array(n*4):null,g=e?new Int16Array(n):null;for(let m=0;m<n;m++){let y=m*8,v=m*3;f[v]=l[y]/48,f[v+1]=l[y+1]/64,f[v+2]=l[y+2]/48;for(let x=0;x<3;x++)d[v+x]=o[y*2+6+x];if(e){for(let x=0;x<3;x++)u[m*4+x]=o[y*2+9+x];u[m*4+3]=l[y+6],g[m]=l[y+7]}else{for(let x=0;x<3;x++)p[v+x]=o[y*2+9+x];b[m]=o[y*2+12]}}return h.setAttribute("position",new nt(f,3)),h.setAttribute("normal",new nt(d,3,!0)),e?(h.setAttribute("aParcel",new nt(u,4)),h.setAttribute("aU",new nt(g,1))):(h.setAttribute("color",new nt(p,3,!0)),h.setAttribute("aRole",new nt(b,1))),h.setIndex(new nt(c,1)),h.computeBoundingSphere(),h}async function Sd(i,e,t){let[n,s]=await Promise.all([fetch(yd+"tiles.json").then(f=>f.json()),vd("coverage"),Jl.ready]);if(s.byteLength!==4096*4096)throw Error("Ukuran peta tapak salah");th.image.data=new Uint8Array(s),th.needsUpdate=lr.needsUpdate=!0;let r=e(106.82752125,-6.1836195);Md.set(r.x,r.z);let a={m:bd(),b:fd()};a.d=a.m;let o=n.map(([f,d,p])=>({x:f,z:d,layers:p,center:new j(r.x+f*_d,0,r.z+d*_d),key:(d+16)*32+f+16,meshes:{},pending:!1,retry:0})),c=0;function l(f,d){let p=f.meshes[d];p&&(i.remove(p),p.geometry.dispose(),delete f.meshes[d],d!=="d"&&(lr.image.data[f.key]=0),lr.needsUpdate=!0,t())}async function h(f,d){f.pending=!0,c++;try{let p=await Promise.all([...d].map(u=>vd(u+f.x+"_"+f.z)));if(!f.wanted||d==="d"&&!f.near)return;p.map((u,g)=>new gt(qx(u,d[g]==="b"),a[d[g]])).forEach((u,g)=>{let m=d[g];u.position.copy(f.center),u.castShadow=m!=="d",u.receiveShadow=!0,u.name="jakarta/"+m+"/"+f.x+"/"+f.z,f.meshes[m]=u,i.add(u)}),d!=="d"&&(lr.image.data[f.key]=255),lr.needsUpdate=!0,t()}catch(p){f.retry=performance.now()+3e4,console.warn("Petak belum tersedia",f.x,f.z,p)}finally{c--,f.pending=!1}}return Xx(i,e),(f,d,p)=>{let b=[],u=Math.min(2400,d*Math.max(1.25,innerWidth/innerHeight*.75)+500);for(let g of o){let m=g.center.distanceTo(f);if(g.wanted=d<3400&&m<u&&!p,g.near=g.wanted&&d<910&&m<d+520,!g.wanted&&(p||d>=3500||m>u+160))for(let v of Object.keys(g.meshes))l(g,v);else g.near||l(g,"d");if(!g.wanted||g.pending||g.retry>performance.now())continue;let y=g.layers.replace("d","");y&&!g.meshes[y[0]]?b.push({t:g,keys:y,d:m}):g.near&&g.layers.includes("d")&&!g.meshes.d&&b.push({t:g,keys:"d",d:m+500})}b.sort((g,m)=>g.d-m.d);for(let{t:g,keys:m}of b){if(c>=3)break;h(g,m)}}}function Xx(i,e){let t=[];for(let s of[16,25,34]){let r=Math.round(s*1.4);for(let a=0;a<r;a++){let o=new is(new j(s,1.8,0),new j(s-2,26-s*.46,0),new j(s-7,1.8,0));t.push(new na(o,10,.25,4).rotateY(a*2*Math.PI/r))}}let n=new gt($e(t),new Fi({color:"#deefff",transparent:!0,opacity:.74,depthWrite:!1}));n.position.copy(e(106.82752125-492.038/110672.31794,-6.1836195-1256.34/110574)),i.add(n)}async function wd(){let i=await fetch("data/dki.bin.gz");if(!i.ok)throw Error("Gagal memuat data DKI Jakarta");let e=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s=4+t;for(let r of n.tiles)r.blocks=new Int16Array(e,s,r.count*6),s+=r.blocks.byteLength;if(s!==e.byteLength)throw Error("Ukuran data DKI tidak sesuai");return n}function jx(){let i=[],e=[-.5,1,-.5],t=[-.5,1,.5],n=[.5,1,.5],s=[.5,1,-.5],r=[-.26,1.34,0],a=[.26,1.34,0];for(let[c,l]of[[e,t],[t,n],[n,s],[s,e]]){let h=[c[0],0,c[2]],f=[l[0],0,l[2]];i.push(...c,...h,...f,...c,...f,...l)}i.push(...e,...t,...r,...t,...n,...a,...t,...a,...r,...n,...s,...a,...s,...e,...r,...s,...r,...a);let o=new ot;return o.setAttribute("position",new We(i,3)),o.computeVertexNormals(),o}function Yx(i,e,t,n){let s=e.y>12e3,r=s?i.land.filter(h=>Math.abs(h[0]-e.x)<4e3&&Math.abs(h[1]-e.y)<4e3):e.green,a=new Set,o=(h,f)=>Math.floor(h/7)*1e5+Math.floor(f/7),c=e.x+e.y>>>0,l=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;if(s)for(let h=0;h<e.blocks.length;h+=6){let f=e.x+e.blocks[h]/2,d=e.y+e.blocks[h+1]/2,p=Math.hypot(e.blocks[h+2],e.blocks[h+3])/8;for(let b=-p;b<p+7;b+=7)for(let u=-p;u<p+7;u+=7)a.add(o(f+b,d+u))}for(let h of r){let f=1/0,d=1/0,p=-1/0,b=-1/0;for(let g=0;g<h.length;g+=2)f=Math.min(f,h[g]),p=Math.max(p,h[g]),d=Math.min(d,h[g+1]),b=Math.max(b,h[g+1]);let u=Math.min(3200,(p-f)*(b-d)/(s?290:640));for(let g=0;g<u;g++){let m=f+l()*(p-f),y=d+l()*(b-d);if(s&&(m<e.bounds[0]||y<e.bounds[1]||m>e.bounds[2]||y>e.bounds[3]))continue;let v=o(m,y);!a.has(v)&&n(h,m,y)&&(t.push([m,y]),a.add(v))}}}function Td(i,e,t,n,s,r,a,o,c){let l=jx(),h=Na(dd()),f=a(),d=[],p=[],b=0,u=new j,g=new at,m=[22,20,16,12,9,6,4.5,4.2,9],y=[];for(let v of i.tiles){let{blocks:x,count:E,x:A,y:_}=v,S=new Pn;S.position.set(A,0,-_),e.add(S);let L=(N,H)=>{let G=new gt(N.translate(-A,0,_),H);G.receiveShadow=!0,S.add(G)},P=[[],[],[],[]],F=[];for(let[N,H]of v.roads){let G=N<=4?0:N<=6?1:N-5;if(P[G].push({pts:H,w:m[N]}),N<5&&d.push({pts:H,cls:N}),N===7&&p.push({pts:H,cls:0}),N>0&&N<5)for(let B=2;B<H.length;B+=2){let q=H[B]-H[B-2],ne=H[B+1]-H[B-1],ce=Math.hypot(q,ne),ee=m[N]/2+3;for(let ie=10;ie<ce;ie+=31)F.push([H[B-2]+(ie*q-ee*ne)/ce,H[B-1]+(ie*ne+ee*q)/ce])}}let D=[n.major,n.minor,f,n.river];P.forEach((N,H)=>{N.length&&L(s(N,[1.1,.9,1.3,.65][H]),D[H])}),v.green.length&&L(r(v.green.map(N=>[N]),.3),n.park),v.water.length&&L(r(v.water.map(N=>[N]),.6),n.water),Yx(i,v,F,c);let R=new In(n.variants[Math.abs(Math.floor(A/1e3)+Math.floor(_/1e3))%4],o,F.length);F.forEach(([N,H],G)=>{let B=.8+G%7*.08;R.setMatrixAt(G,g.makeScale(B,B,B).setPosition(N-A,0,_-H))}),S.add(R);let C=new In(l,h,E);C.position.copy(S.position),C.customDepthMaterial=Ql,C.receiveShadow=R.receiveShadow=!0;let z=0,W=E;for(let N=0;N<x.length;N+=6){let H=x[N+2]/4,G=x[N+3]/4,B=x[N+4]/1e3;G>H&&([H,G]=[G,H],B+=Math.PI/2);let q=x[N+5]/10,ne=q>14||H*G>480||N%24===0?z++:--W;g.makeRotationY(B).scale(u.set(H,q,G)).setPosition(x[N]/2,0,-x[N+1]/2),C.setMatrixAt(ne,g)}C.computeBoundingSphere(),b+=E,t.add(C),y.push({mesh:C,group:S,forest:R,front:z,count:E})}return{buildings:b,roads:d,rails:p,update(v,x,E){for(let{mesh:A,group:_,forest:S,front:L,count:P}of y){let F=v.distanceTo(A.position),D=F<3200+x;A.visible=_.visible=F<3800+x*Math.max(3.4,innerWidth/innerHeight),A.count=x>11500||E?L:P,S.visible=D&&x<6200&&!E,A.castShadow=S.castShadow=D&&x<6e3}}}}var Mt=i=>document.getElementById(i),Kx={down:"M6 9l6 6 6-6",play:"M7 4l12 8-12 8z",pause:"M7 5h3v14H7zM14 5h3v14h-3z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",auto:"M5 13a4 4 0 1 1 7-5M3 5l1 1m4-5v2M1 10h2m11-6-1 1M7 20a4 4 0 0 1 0-8 5 5 0 0 1 10 1 3.5 3.5 0 0 1 0 7z",rain:"M6 15a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7H6M7 18l-1 3m6-3-1 3m6-3-1 3",storm:"M8 15H6a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7h-2m-3-4-4 6h5l-3 5",cube:"M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10",spark:"M12 2q0 10 10 10-10 0-10 10 0-10-10-10Q12 12 12 2zM19 2v5m-2.5-2.5h5",left:"M3 5v6h6M3 11a9 9 0 1 1 3 8",right:"M21 5v6h-6m6 0a9 9 0 1 0-3 8",plus:"M4 12h16M12 4v16",minus:"M4 12h16",layers:"M12 3l10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5",tag:"M3 3h9l10 10-9 9L3 12zM7 7h1v1H7z",pointer:"M3 3l18 8-8 2-2 8z",wind:"M2 8h12a3 3 0 1 0-3-3M2 12h17a2.5 2.5 0 1 0-2-4M2 16h12a3 3 0 1 1-3 3",sound:"M3 9h4l6-5v16l-6-5H3zM16 8q4 4 0 8M19 5q6 7 0 14"};function Ed(i,e){i.querySelector("svg")?.remove();let t=["play","pause"].includes(e)?"currentColor":"none";i.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 24 24"><path fill="'+t+'" d="'+Kx[e]+'"/></svg>'),i.textContent.trim()||i.setAttribute("aria-label",i.title)}function Ad(i){document.querySelectorAll("[data-icon]").forEach(l=>Ed(l,l.dataset.icon));function e(l){Mt("options").hidden=!l,Mt("layers").classList.toggle("on",l),Mt("layers").setAttribute("aria-expanded",l)}Mt("layers").onclick=()=>e(Mt("options").hidden),Mt("closeOptions").onclick=()=>e(!1),Mt("c").addEventListener("pointerdown",()=>e(!1));for(let l of["home","hi","overview"])Mt(l).addEventListener("click",()=>e(!1));Mt("collapse").onclick=()=>{e(!1),Mt("collapse").setAttribute("aria-expanded",!Mt("ui").classList.toggle("min"))};function t(l,h){Mt(l).onclick=f=>{let d=f.target.closest("button");if(d){for(let p of Mt(l).children)p.classList.toggle("on",p===d);h(d.dataset)}}}function n(l){i.clock=l,Mt("live").classList.toggle("on",l==="live"),Mt("play").title=l==="paused"?"Jalankan waktu":"Jeda waktu",Ed(Mt("play"),l==="paused"?"play":"pause")}Mt("play").onclick=()=>n(i.clock==="paused"?"play":"paused"),Mt("live").onclick=()=>n(i.clock==="live"?"paused":"live"),Mt("time").addEventListener("input",()=>n("paused")),t("speeds",({speed:l})=>{i.speed=+l,n("play")}),t("weather",({mode:l})=>{i.weather=l}),t("days",({mode:l})=>{i.day=l});for(let l of["wind","pointer","ortho","sound"])Mt(l).onclick=()=>{i[l]=Mt(l).classList.toggle("on")};let s,r,a,o;function c(){if(!i.sound||!window.AudioContext)return;s=new AudioContext;let l=s.createBuffer(1,s.sampleRate*4,s.sampleRate),h=l.getChannelData(0);for(let d=0;d<h.length;d++)h[d]=Math.random()*2-1;let f=s.createBufferSource();f.buffer=l,f.loop=!0,a=s.createBiquadFilter(),r=s.createGain(),r.gain.value=0,f.connect(a).connect(r).connect(s.destination),f.start(),document.removeEventListener("click",c)}return document.addEventListener("click",c),l=>{if(!s||o===l+i.sound)return;o=l+i.sound;let h=l==="rain"||l==="storm";a.frequency.setTargetAtTime(h?3800:300,s.currentTime,.3),r.gain.setTargetAtTime(i.sound?l==="storm"?.076:.034:0,s.currentTime,.12)}}function Rd(i,e,t,n,s,r){let a=Mt("map"),o=document.createElement("canvas"),c=o.width=a.width,l=o.height=a.height,h=o.getContext("2d"),f=a.getContext("2d"),d,p,b,u=null;function g(_){_.setTransform(d,0,0,-d,c/2-p*d,l/2-b*d)}function m(_){u=_,d=_?l/106e3:c/34800,p=_?-22300:-640,b=_?-59400:4900,h.resetTransform(),h.fillStyle="#1d2d33",h.fillRect(0,0,c,l),g(h);for(let S of i.land){h.beginPath();for(let L=0;L<S.length;L+=2)h.lineTo(S[L],S[L+1]);h.closePath(),h.fillStyle="#3d4c38",h.fill(),h.strokeStyle="#acbf8d",h.lineWidth=(_?5:1)/d,h.stroke()}if(!_){for(let S of i.roads)if(!(S.cls>4)){h.beginPath();for(let L=0;L<S.pts.length;L+=2)h.lineTo(S.pts[L],S.pts[L+1]);h.strokeStyle=S.cls<3?"#dbd3af":"#a7a58b",h.lineWidth=S.cls<3?130:54,h.stroke()}}}a.onclick=_=>r(new j((_.offsetX/a.clientWidth-.5)*c/d+p,0,(_.offsetY/a.clientHeight-.5)*l/d+b));let y=new Pe,v=new os,x=new j,E=new Jt(new j(0,1,0),0);Mt("c").addEventListener("pointermove",_=>y.set(2*_.clientX/innerWidth-1,1-2*_.clientY/innerHeight));let A="";return(_,S)=>{let{x:L,z:P}=t.target,F=t.getAzimuthalAngle(),D=t.getPolarAngle(),R=[L,P,F,D,S,innerWidth,innerHeight,n.pointer,n.pointer&&y.x,n.pointer&&y.y].join();if(R===A)return;A=R;let C=S*innerWidth/innerHeight,z=S/Math.max(.1,Math.cos(D));u!==P<-12e3&&m(P<-12e3),f.resetTransform(),f.clearRect(0,0,c,l),f.drawImage(o,0,0),g(f),f.translate(L,-P),f.rotate(F),f.fillStyle="#deff5744",f.strokeStyle="#deff57",f.lineWidth=6/d,f.fillRect(-C/2,-z/2,C,z),f.strokeRect(-C/2,-z/2,C,z),Mt("needle").style.transform="rotate("+F+"rad)";let W=S*105/innerHeight,N=[5,10,20,50,100,200,500,1e3,2e3,5e3,1e4].find(q=>q>=W*.66)||1e4;Mt("bar").style.width=N*innerHeight/S+"px",Mt("metres").textContent=N>=1e3?N/1e3+" km":N+" m",v.setFromCamera(y,_);let H=n.pointer&&v.ray.intersectPlane(E,x)||t.target;Mt("coords").textContent=s(H);let G=u?"Kepulauan Seribu":"DKI Jakarta",B=1500;for(let[q,ne]of e){let ce=Math.hypot(ne.x-L,ne.z-P);ce<B&&(B=ce,G=q)}Mt("area").textContent=S>5200?u&&S<11e4?"Kepulauan Seribu":"DKI Jakarta":Math.hypot(L+561,P+1002)<240?"Gambir  \u203A  Medan Merdeka":Math.hypot(L+4975,P+440)<1300?"Barat  \u203A  Tanjung Duren":G==="Bundaran HI"?"Thamrin  \u203A  Bundaran HI":G}}function Cd(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Pd(i){let t=Math.min(128,Math.floor((i.capabilities.maxTextureSize||4096)/10)),n=256,s=(()=>{let l=document.createElement("canvas");l.width=t*10,l.height=t;let h=l.getContext("2d",{willReadFrequently:!0}),f=Cd(4242);h.scale(t/n,t/n);let d=(P,F,D,R=1)=>`hsla(${P},${F}%,${D}%,${R})`,p=(P,F,D,R,C,z,W,N,H={})=>{let G=f()<(H.under??.24),B=f()<.035,q=B?z-34:z,ne=G?W*.65:W,ce=G?N+5:N;h.save(),h.translate(P,F),h.rotate(C),h.beginPath(),h.ellipse(0,D*.5,R*.9,D*.54,0,0,Math.PI*2),h.fillStyle=d(q,ne,ce),h.fill(),h.lineWidth=1.2,h.strokeStyle=d(q,ne*.9,Math.max(8,ce-8),.42),h.stroke(),h.restore()},b=(P,F,D,R,C)=>{h.strokeStyle="rgba(54,42,30,0.92)",h.lineCap="round",h.lineWidth=C,h.beginPath(),h.moveTo(P,F),h.lineTo(D,R),h.stroke()},u=(P,F,D)=>{let R=f()*6.283,C=D*Math.sqrt(f());return[P+Math.cos(R)*C,F+Math.sin(R)*C*.9]},g=(P,F)=>{h.save(),h.beginPath(),h.rect(P+8,8,n-16,n-16),h.clip(),h.translate(P+n*.5,n*.5),h.scale(.92,.92),h.translate(-(P+n*.5),-n*.5),F(),h.restore()};g(0,()=>{for(let F=0;F<4;F++){let D=-Math.PI/2+(F/3-.5)*1.9;b(128,250,128+Math.cos(D)*95,250+Math.sin(D)*135,2.4)}for(let F=0;F<2;F++)for(let D=0;D<24;D++){let[R,C]=u(128,118,102-F*14),z=Math.atan2(C-118,R-0-128)-Math.PI/2+(f()-.5)*.9;p(R,C,30+f()*16,13+f()*5,z,94+f()*16,34+f()*12,F?27+f()*7:18+f()*5,{under:F?.18:.05})}}),g(n,()=>{let P=n;for(let F=0;F<4;F++)b(P+128,250,P+52+F*50,88+f()*40,1.8);for(let F=0;F<46;F++){let[D,R]=u(P+128,118,100);p(D,R,26+f()*14,14+f()*5,f()*6.28,88+f()*16,26+f()*10,15+F/46*13+f()*4,{under:.14})}}),g(n*2,()=>{let P=n*2;for(let F=0;F<36;F++){let D=F/36,R=P+40+f()*176,C=18+f()*145;p(R,C,54+f()*26,10.5+f()*4,(f()-.5)*.35,104+f()*12,28+f()*8,15+D*12,{under:.1})}}),g(n*3,()=>{let P=n*3;h.strokeStyle="rgb(102,92,54)",h.lineWidth=4,h.beginPath(),h.moveTo(P+128,252),h.quadraticCurveTo(P+138,130,P+128,8),h.stroke();for(let F=0;F<28;F++){let D=F/28,R=246-D*236,C=P+128+Math.sin(D*1.2)*6,z=74*Math.sin(Math.PI*(.15+D*.85))+12;for(let W of[-1,1])p(C,R,z,6+f()*1.4,W*(1.92-D*.42),90+f()*12,28+f()*8,17+f()*9,{under:.1})}});for(let[P,F,D]of[[4,336,36],[5,284,26]])g(n*P,()=>{let R=n*P;for(let C=0;C<30;C++){let[z,W]=u(R+128,122,100);p(z,W,28+f()*14,13+f()*5,f()*6.28,96,28,17+f()*7,{under:.14})}for(let C=0;C<40;C++){let[z,W]=u(R+128,116,98),N=11+f()*5;h.fillStyle=d(F+f()*10-5,D,46+C/40*18),h.beginPath(),h.arc(z,W,N,0,Math.PI*2),h.fill()}});g(n*6,()=>{let P=n*6;for(let F=0;F<42;F++){let[D,R]=u(P+128,128,104),C=Math.atan2(R-128,D-P-128);p(D,R,26+f()*12,12+f()*4,C,98+f()*14,36+f()*10,19+F/42*12,{under:.14})}}),g(n*7,()=>{let P=n*7;for(let F=0;F<38;F++){let[D,R]=u(P+128,120,100),C=-Math.PI*.5+(f()-.5)*2.1;p(D,R,46+f()*20,8.2+f()*3,C,76+f()*14,34+f()*10,21+F/38*13,{under:.12})}}),g(n*8,()=>{let P=n*8;for(let F=0;F<30;F++){let[D,R]=u(P+128,122,100);p(D,R,28+f()*14,13+f()*5,f()*6.28,92,28,17+f()*7,{under:.14})}for(let F=0;F<42;F++){let[D,R]=u(P+128,116,98),C=11+f()*5;h.fillStyle=d(44+f()*8,54+f()*8,44+F/42*18),h.beginPath(),h.arc(D,R,C,0,Math.PI*2),h.fill()}}),g(n*9,()=>{let P=n*9;for(let F=0;F<32;F++){let[D,R]=u(P+128,120,102);p(D,R,26+f()*12,11+f()*4,f()*6.28,96,30,17+f()*7,{under:.12})}for(let F=0;F<38;F++){let[D,R]=u(P+128,112,96),C=10.5+f()*4.5;h.fillStyle=d(10+f()*14,60+f()*8,38+F/38*14),h.beginPath(),h.arc(D,R,C,0,Math.PI*2),h.fill()}});let m=l.width,y=l.height,v=new Uint8Array(h.getImageData(0,0,m,y).data.buffer);l.width=l.height=0;let x=new Uint8Array(v),E=new Uint8Array(m*y);for(let P=0,F=0;P<m*y;P++,F+=4)v[F+3]>8&&(E[P]=1);let A=new Uint8Array(x),_=new Uint8Array(E),S=4;for(let P=0;P<S;P++){for(let F=0;F<10;F++){let D=F*t,R=D+t;for(let C=0;C<y;C++){let z=C*m;for(let W=D;W<R;W++){let N=z+W;if(E[N])continue;let H=0,G=0,B=0,q=0;if(W>D&&E[N-1]){let ne=(N-1)*4;H+=x[ne],G+=x[ne+1],B+=x[ne+2],q++}if(W+1<R&&E[N+1]){let ne=(N+1)*4;H+=x[ne],G+=x[ne+1],B+=x[ne+2],q++}if(C>0&&E[N-m]){let ne=(N-m)*4;H+=x[ne],G+=x[ne+1],B+=x[ne+2],q++}if(C+1<y&&E[N+m]){let ne=(N+m)*4;H+=x[ne],G+=x[ne+1],B+=x[ne+2],q++}if(q>0){let ne=N*4;A[ne]=H/q|0,A[ne+1]=G/q|0,A[ne+2]=B/q|0,_[N]=1}}}}x.set(A),E.set(_)}for(let P=0;P<10;P++){let F=P*t,D=F+t,R=0,C=0,z=0,W=0;for(let B=0;B<y;B++)for(let q=F;q<D;q++){let ne=(B*m+q)*4,ce=v[ne+3];ce>8&&(R+=v[ne]*ce,C+=v[ne+1]*ce,z+=v[ne+2]*ce,W+=ce)}let N=W>0?R/W|0:64,H=W>0?C/W|0:88,G=W>0?z/W|0:48;for(let B=0;B<y;B++)for(let q=F;q<D;q++){let ne=B*m+q;if(!E[ne]){let ce=ne*4;x[ce]=N,x[ce+1]=H,x[ce+2]=G}x[ne*4+3]=v[ne*4+3]}}let L=new pn(x,m,y,en);return L.flipY=!0,L.generateMipmaps=!0,L.colorSpace=It,L.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),L.minFilter=dn,L.magFilter=Lt,L.needsUpdate=!0,L})(),r=[{name:"angsana",H:11,r:.34,trunk:.38,nP:6,pElev:.62,pLen:.5,droop:.42,nS:4,sLen:.55,nT:3,cl:1.55,cell:0,flex:1,bark:[.4,.35,.3],tint:[1,1,1]},{name:"trembesi",H:12.5,r:.55,trunk:.3,nP:6,pElev:.32,pLen:.85,droop:.12,nS:5,sLen:.5,nT:3,cl:1.75,cell:1,flex:.75,bark:[.3,.25,.21],tint:[.95,1,.95]},{name:"glodokan",H:13,r:.22,trunk:.1,nP:16,pElev:-.35,pLen:.17,droop:.9,nS:2,sLen:.6,nT:0,cl:1.05,cell:2,flex:.65,bark:[.36,.31,.26],tint:[.92,.98,.9],column:!0},{name:"palem",H:10,r:.24,palm:!0,cell:3,flex:1.2,bark:[.55,.49,.4]},{name:"tabebuya",H:9,r:.28,trunk:.4,nP:4,pElev:.85,pLen:.48,droop:.15,nS:3,sLen:.55,nT:2,cl:1.35,cell:4,flex:1,bark:[.42,.38,.33],tint:[1,1,1]},{name:"bungur",H:9.5,r:.3,trunk:.38,nP:4,pElev:.75,pLen:.5,droop:.2,nS:3,sLen:.55,nT:2,cl:1.4,cell:5,flex:1,bark:[.4,.36,.32],tint:[1,1,1]},{name:"beringin",H:13.5,r:.75,trunk:.24,nP:8,pElev:.38,pLen:.78,droop:.22,nS:5,sLen:.5,nT:3,cl:2,cell:1,flex:.6,bark:[.42,.39,.35],tint:[.82,.92,.8]},{name:"mahoni",H:14,r:.36,trunk:.42,nP:6,pElev:.95,pLen:.42,droop:.08,nS:4,sLen:.5,nT:2,cl:1.5,cell:0,flex:.9,bark:[.36,.28,.22],tint:[.88,.96,.86]},{name:"ketapang",H:10,r:.3,trunk:.1,nP:12,pElev:.06,pLen:.42,droop:.04,nS:3,sLen:.45,nT:1,cl:1.3,cell:0,flex:.9,bark:[.38,.34,.3],tint:[1.02,1.04,.92],column:!0},{name:"pisang",H:3.6,r:.16,palm:!0,nF:[9,7,5],fl:2.3,fw:.42,el0:1.05,cell:3,flex:1.6,bark:[.5,.56,.36]},{name:"trembesi_agung",H:17.5,r:.88,trunk:.28,nP:8,pElev:.3,pLen:.56,droop:.22,nS:5,sLen:.52,nT:3,cl:2.35,cell:1,flex:.52,bark:[.34,.29,.24],tint:[.8,.94,.78]},{name:"ketapang_tier",H:10.8,r:.26,trunk:.36,tiered:!0,nP:4,pElev:.06,pLen:.44,droop:.04,nS:3,sLen:.42,nT:0,cl:1.18,cell:6,flex:.85,bark:[.39,.35,.3],tint:[.96,1.04,.9]},{name:"bambu",H:7.4,r:.075,trunk:.14,bamboo:!0,nP:6,pElev:.88,pLen:.75,droop:.28,nS:3,sLen:.35,nT:0,cl:1.28,cell:7,flex:1.25,bark:[.42,.56,.24],tint:[1.02,1.04,.86]},{name:"tabebuya_yel",H:9.4,r:.28,trunk:.4,nP:5,pElev:.78,pLen:.5,droop:.18,nS:3,sLen:.54,nT:2,cl:1.38,cell:8,flex:1,bark:[.4,.36,.31],tint:[1,.99,.94]},{name:"flamboyan",H:11.4,r:.44,trunk:.34,nP:7,pElev:.34,pLen:.78,droop:.14,nS:4,sLen:.52,nT:2,cl:1.65,cell:9,flex:.82,bark:[.38,.34,.3],tint:[1,.96,.92]},{name:"semak_tropis",H:3.5,r:.12,trunk:.12,shrub:!0,nP:5,pElev:.62,pLen:.72,droop:.22,nS:3,sLen:.55,nT:0,cl:1.05,cell:6,flex:1.25,bark:[.35,.3,.24],tint:[.9,1.02,.84]}],a=[5,7,1.6,3,3.5,3.8,8,4.5,4.5,1.8,10.5,4.2,3.4,3.8,6.4,2.3],o=[.38,.3,.1,.9,.4,.38,.24,.42,.1,.5,.28,.36,.15,.4,.34,.12];function c(l,h,f){let d=Cd(h*7919+17),p=(S,L,P)=>new j(S,L,P),b={P:[],N:[],C:[],UV:[],WI:[],PH:[],LF:[],I:[]},u={P:[],N:[],C:[],UV:[],WI:[],PH:[],LF:[],I:[]},g=new Ve().setRGB(...l.bark,It),m=l.H*(.85+d()*.3);function y(S,L,P,F,D,R,C){let z=b.P.length/3,W=0;for(let N=0;N<S.length;N++){let H=S[N],G=(N<S.length-1?S[N+1].clone().sub(H):H.clone().sub(S[N-1])).normalize(),B=new j().crossVectors(G,Math.abs(G.y)<.95?p(0,1,0):p(1,0,0)).normalize(),q=new j().crossVectors(G,B);N&&(W+=H.distanceTo(S[N-1]));for(let ne=0;ne<=P;ne++){let ce=ne/P*Math.PI*2,ee=L[N];C&&N===0&&(ee*=1+.55*Math.max(0,Math.cos(ce*5+h))),C&&N===1&&(ee*=1+.18*Math.max(0,Math.cos(ce*5+h)));let ie=B.clone().multiplyScalar(Math.cos(ce)).addScaledVector(q,Math.sin(ce));b.P.push(H.x+ie.x*ee,H.y+ie.y*ee,H.z+ie.z*ee),b.N.push(ie.x,ie.y,ie.z);let Ce=.82+d()*.3;b.C.push(g.r*Ce,g.g*Ce,g.b*Ce),b.UV.push(ce*L[N]*2,W),b.WI.push(...F[N]),b.PH.push(D,R),b.LF.push(S[0].x,S[0].y,S[0].z,-1)}if(N){let ne=z+(N-1)*(P+1),ce=z+N*(P+1);for(let ee=0;ee<P;ee++)b.I.push(ne+ee,ne+ee+1,ce+ee,ne+ee+1,ce+ee+1,ce+ee)}}}function v(S,L,P,F,D,R){let C=[S.clone()],z=S.clone(),W=L.clone().normalize();for(let N=1;N<=F;N++)W.y-=D/F*1.3,W.x+=(d()-.5)*R,W.z+=(d()-.5)*R,W.normalize(),z=z.clone().addScaledVector(W,P/F),C.push(z);return C}let x=(S,L)=>{let P=L*(S.length-1),F=Math.min(S.length-2,Math.floor(P)),D=P-F;return{p:S[F].clone().lerp(S[F+1],D),d:S[F+1].clone().sub(S[F]).normalize()}},E=[],A=[[7,5,4,3],[4,3,3,3],[3,3,3,3]][f];if(l.palm){let S=f===2?3:f===1?4:6,L=v(p(0,0,0),p((d()-.5)*.3,1,(d()-.5)*.3),m,S,-.25,.08),P=L[L.length-1];y(L,L.map((R,C)=>l.r*(1.15-.4*C/S)),A[0],L.map(R=>[.08*l.flex*(R.y/m)**2,0,0]),0,0,!0);let F=(l.nF||[10,7,5])[f],D=f===2?2:f===1?3:5;for(let R=0;R<F;R++){let C=R/F*6.283+d()*.3,z=(l.el0??.55)-R%3*.35+d()*.2,W=(l.fl||4.6)+d()*(l.fl?.5:1.2),N=d()*6.28,H=p(Math.cos(z)*Math.cos(C),Math.sin(z),Math.cos(z)*Math.sin(C)),G=P.clone(),B=p(-Math.sin(C),0,Math.cos(C)),q=u.P.length/3,ne=f===2?.68:f===1?.62:.32;for(let ee=0;ee<=D;ee++){let ie=ee/D,Ce=(l.fw||.9)*Math.sin(Math.PI*(.12+.88*ie))+.08;for(let pe of[-1,1]){let Re=G.clone().addScaledVector(B,pe*Ce);u.P.push(Re.x,Re.y,Re.z);let M=p(0,1,0).addScaledVector(H,-.3).normalize();u.N.push(M.x,M.y,M.z),u.C.push(1,1,1),u.UV.push((3+(pe<0?.04:.96))/10,ie),u.WI.push(.08*l.flex,.08+.34*ie*ie,.28*ie,0),u.PH.push(N,N*1.7),u.LF.push(P.x,P.y,P.z,-2)}if(ee<D&&(H.y-=ne,H.normalize(),G=G.clone().addScaledVector(H,W/D),ee)){let pe=q+(ee-1)*2;u.I.push(pe,pe+1,pe+2,pe+1,pe+3,pe+2)}}let ce=q+(D-1)*2;u.I.push(ce,ce+1,ce+2,ce+1,ce+3,ce+2)}}else if(l.bamboo){let S=f===2?3:f===1?4:6;for(let N=0;N<S;N++){let H=N/S*6.283+d()*.45,G=.09+d()*.12,B=p(Math.cos(H)*(.2+d()*.24),0,Math.sin(H)*(.2+d()*.24)),q=m*(.78+d()*.28),ne=d()*6.28,ce=v(B,p(Math.cos(H)*G,1,Math.sin(H)*G),q,f===2?2:f===1?4:6,.22+d()*.14,.05),ee=ce.map((pe,Re)=>l.r*(1.12-.62*Re/(ce.length-1))),ie=ce.map(pe=>[.14*l.flex*(pe.y/m)**2,.16*l.flex*(pe.y/m),0]);y(ce,ee,f>=1?3:4,ie,ne,0,!1);let Ce=f===2?2:f===1?4:5;for(let pe=0;pe<Ce;pe++){let Re=x(ce,.38+.6*(pe/Math.max(1,Ce-1)));E.push({c:Re.p.clone().add(p((d()-.5)*.65,.18,(d()-.5)*.65)),w:[.14*l.flex,.24*l.flex,.18],ph1:ne,ph2:ne+pe*1.4,r:l.cl*(.88+d()*.34)})}}let L=E.reduce((N,H)=>N.add(H.c),p(0,0,0)).multiplyScalar(1/Math.max(1,E.length)),P=1;E.forEach(N=>P=Math.max(P,N.c.distanceTo(L)));let F=u,D=[3,2,2][f],R=l.cell/10,C=(l.cell+1)/10,z=6/(n*10),W=6/n;for(let N of E){let H=N.c.clone().sub(L).normalize(),G=N.c.distanceTo(L)/P,B=.68+.32*Tt.clamp(G*.72+(N.c.y-L.y)/P*.38+.24,0,1);for(let q=0;q<D;q++){let ne=f===2?q===0?p(H.x*.55,.72,H.z*.55).normalize():p(-H.z,.28,H.x).normalize():H.clone().lerp(p(d()-.5,.45+d()*.4,d()-.5).normalize(),.55).normalize(),ce=Math.abs(ne.y)>.9?p(1,0,0):p(0,1,0),ee=new j().crossVectors(ne,ce).normalize().applyAxisAngle(ne,d()*6.28),ie=new j().crossVectors(ne,ee).normalize(),Ce=N.r*[2.1,2.45,2.25][f],pe=N.c.clone(),Re=F.P.length/3,M=H.clone().lerp(p(0,.5,0),.32).normalize(),X=d(),Z=.88+d()*.24;[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]].forEach(([me,Ee,se,_e])=>{let w=pe.clone().addScaledVector(ee,me*Ce/2).addScaledVector(ie,Ee*Ce/2);F.P.push(w.x,w.y,w.z),F.N.push(M.x,M.y,M.z);let $=f===2?1.08:1;F.C.push(B*Z*l.tint[0]*$,B*Z*l.tint[1]*$,B*Z*l.tint[2]*$),F.UV.push(Tt.lerp(R+z,C-z,se),Tt.lerp(W,1-W,_e)),F.WI.push(...N.w),F.PH.push(N.ph1,N.ph2),F.LF.push(pe.x,pe.y,pe.z,X)}),F.I.push(Re,Re+1,Re+2,Re,Re+2,Re+3)}}}else if(l.tiered){let S=f===2?2:f===1?4:6,L=v(p(0,0,0),p((d()-.5)*.08,1,(d()-.5)*.08),m*.96,S,.02,.04),P=B=>.1*l.flex*(B/m)**2;y(L,L.map((B,q)=>l.r*(1.25-.72*q/S)),A[0],L.map(B=>[P(B.y),0,0]),0,0,!0);let F=f===2?[[.46,.98],[.7,.88],[.92,.56]]:[[.44,.96],[.62,1.05],[.79,.78],[.95,.46]];for(let B=0;B<F.length;B++){let[q,ne]=F[B],ce=x(L,q),ee=f===2?2:f===1?5:7,ie=d()*6.28;for(let Ce=0;Ce<ee;Ce++){let pe=Ce/ee*6.283+B*.68+(d()-.5)*.22,Re=m*l.pLen*ne*(.86+d()*.24),M=p(Math.cos(pe),.06+d()*.06,Math.sin(pe)).normalize(),X=v(ce.p,M,Re,f===1?2:3,.03,.08),Z=X.length-1;f<2&&(f===0||B<3)&&y(X,X.map((me,Ee)=>l.r*.34*(1-.65*Ee/Z)),A[1],X.map((me,Ee)=>[P(ce.p.y),.18*l.flex*Ee/Z,0]),ie,0,!1),E.push({c:X[Z].clone().add(p(0,.15,0)),w:[P(ce.p.y),.22*l.flex,.1],ph1:ie,ph2:ie+Ce,r:l.cl*(.78+.32*ne)}),f===0&&E.push({c:X[2].clone().add(p(0,.12,0)),w:[P(ce.p.y),.14*l.flex,.06],ph1:ie,ph2:ie+Ce*1.7,r:l.cl*.85*ne})}E.push({c:ce.p.clone().add(p(0,.28,0)),w:[P(ce.p.y),.1*l.flex,.06],ph1:ie,ph2:ie*1.3,r:l.cl*(f===2?1.24:1.18)*ne})}let D=E.reduce((B,q)=>B.add(q.c),p(0,0,0)).multiplyScalar(1/Math.max(1,E.length)),R=1;E.forEach(B=>R=Math.max(R,B.c.distanceTo(D)));let C=u,z=[3,2,2][f],W=l.cell/10,N=(l.cell+1)/10,H=6/(n*10),G=6/n;for(let B of E){let q=B.c.clone().sub(D).normalize(),ne=B.c.distanceTo(D)/R,ce=.62+.38*Tt.clamp(ne*.68+(B.c.y-D.y)/R*.48+.26,0,1);for(let ee=0;ee<z;ee++){let ie=ee===0?p((d()-.5)*.22,.94,(d()-.5)*.22).normalize():q.clone().lerp(p(0,.42,0),.45).normalize(),Ce=Math.abs(ie.y)>.9?p(1,0,0):p(0,1,0),pe=new j().crossVectors(ie,Ce).normalize().applyAxisAngle(ie,d()*6.28),Re=new j().crossVectors(ie,pe).normalize(),M=B.r*[2.05,2.38,1.92][f],X=B.c.clone(),Z=C.P.length/3,me=q.clone().lerp(p(0,1,0),.45).normalize(),Ee=d(),se=.88+d()*.24;[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]].forEach(([_e,w,$,oe])=>{let k=X.clone().addScaledVector(pe,_e*M/2).addScaledVector(Re,w*M/2);C.P.push(k.x,k.y,k.z),C.N.push(me.x,me.y,me.z);let V=f===2?1.08:1;C.C.push(ce*se*l.tint[0]*V,ce*se*l.tint[1]*V,ce*se*l.tint[2]*V),C.UV.push(Tt.lerp(W+H,N-H,$),Tt.lerp(G,1-G,oe)),C.WI.push(...B.w),C.PH.push(B.ph1,B.ph2),C.LF.push(X.x,X.y,X.z,Ee)}),C.I.push(Z,Z+1,Z+2,Z,Z+2,Z+3)}}}else{let S=m*(l.column?.92:l.trunk+.15),L=[],P=p(0,0,0),F=p((d()-.5)*.18,1,(d()-.5)*.18).normalize();for(let pe=0;pe<=6;pe++)L.push(P.clone()),F.x+=(d()-.5)*.14,F.z+=(d()-.5)*.14,F.normalize(),P=P.clone().addScaledVector(F,S/6);let D=L.map((pe,Re)=>l.r*(1.25-.75*Re/6)*(Re===0?1.3:1)),R=pe=>.11*l.flex*(pe/m)**2,C=pe=>f===2?[pe[0],pe[pe.length-1]]:f===1&&pe.length>=5?[pe[0],pe[Math.floor(pe.length*.35)],pe[Math.floor(pe.length*.7)],pe[pe.length-1]]:pe,z=pe=>f===1&&pe.length>=5?[pe[0],pe[2],pe[4]]:C(pe);y(C(L),C(D),A[0],C(L).map(pe=>[R(pe.y),0,0]),0,0,!0);let W=f===1?Math.min(5,Math.ceil(l.nP*.65)):l.nP,N=f===1?Math.min(l.nP,l.column?8:5):l.nP,H=f===1?Math.min(l.nS,2):l.nS;for(let pe=0;pe<N;pe++){let Re=l.column?.12+.86*pe/N:l.trunk+(1-l.trunk)*(pe+d()*.7)/N,M=x(L,Math.min(.98,Re)),X=pe*2.39996+d()*.7,Z=l.pElev+(d()-.5)*.3,me=p(Math.cos(Z)*Math.cos(X),Math.sin(Z),Math.cos(Z)*Math.sin(X)).lerp(M.d,l.column?0:.15),Ee=m*l.pLen*(.75+d()*.5)*(l.column?1-.5*Re:1),se=d()*6.28,_e=l.r*(l.column?.22:.55)*(1-.4*Re),w=R(M.p.y),$=v(M.p,me,Ee,4,l.droop,.3),oe=k=>.26*l.flex*(k/4)*(Ee/5);if(f<2&&pe<W&&y(z($),z($.map((k,V)=>_e*(1-.7*V/4))),A[1],z($.map((k,V)=>[w,oe(V),0])),se,0,!1),!(f===2&&l.column&&pe%2)){for(let k=0;k<H;k++){let V=.35+.65*(k+d()*.6)/H,ae=x($,Math.min(.99,V)),K=d()*6.28,Q=ae.d.clone().applyAxisAngle(p(d()-.5,1,d()-.5).normalize(),(d()-.5)*2.2);Q.y+=l.column?-.4:.25,Q.normalize();let O=Ee*l.sLen*(.7+d()*.5),xe=oe(V*4),Me=_e*.45*(1-.5*V),Ae=v(ae.p,Q,O,3,l.droop*1.4,.4),re=Ie=>.32*l.flex*(Ie/3)*(O/3);f===0&&y(Ae,Ae.map((Ie,ye)=>Me*(1-.65*ye/3)),A[2],Ae.map((Ie,ye)=>[w,xe,re(ye)]),se,K,!1);let Le=[];if(f===2)Le.push([Ae[2].clone().lerp(Ae[3],.88),re(3)]);else if(f===0&&l.nT){for(let Ie=0;Ie<l.nT;Ie++){let ye=.4+.6*(Ie+d()*.5)/l.nT,I=x(Ae,Math.min(.99,ye)),T=I.d.clone().applyAxisAngle(p(d()-.5,1,d()-.5).normalize(),(d()-.5)*2.4);T.y+=.15,T.normalize();let J=O*.5*(.7+d()*.6),fe=v(I.p,T,J,2,l.droop*1.6,.5),le=re(ye*3);y(fe,fe.map((ve,Te)=>Me*.35*(1-.6*Te/2)),A[3],fe.map((ve,Te)=>[w,xe,le+.12*l.flex*Te/2]),se,K,!1),Le.push([fe[2],le+.12*l.flex])}Le.push([Ae[3],re(3)])}else Le.push([Ae[3],re(3)]);for(let[Ie,ye]of Le)E.push({c:Ie,w:[w,xe,ye+.05],ph1:se,ph2:K,r:l.cl*(.75+d()*.5)})}if(l.column||E.push({c:$[4].clone().lerp($[3],.4).add(p(0,l.cl*.4,0)),w:[w,oe(3.6),.04],ph1:se,ph2:se*1.3,r:l.cl*1.25}),l.name==="beringin"&&f<2&&pe<5&&d()<.68){let k=$[2].clone().lerp($[3],.4),V=p(k.x+(d()-.5)*.4,.05,k.z+(d()-.5)*.4),ae=[k,k.clone().lerp(V,.5).add(p((d()-.5)*.22,0,(d()-.5)*.22)),V];y(ae,[.065,.045,.055],3,[[w*.5,.06,0],[w*.25,.03,0],[0,0,0]],se,0,!1)}}}let G=E.reduce((pe,Re)=>pe.add(Re.c),p(0,0,0)).multiplyScalar(1/Math.max(1,E.length)),B=0;if(E.forEach(pe=>B=Math.max(B,pe.c.distanceTo(G))),B=Math.max(B,1),f===2&&E.length){let pe=Math.min(E.length,l.column?4:l.shrub?3:4),Re=E[0];for(let me of E)me.c.y>Re.c.y&&(Re=me);let M=[Re];for(;M.length<pe;){let me=null,Ee=-1;for(let se of E){let _e=1e9;for(let w of M)_e=Math.min(_e,se.c.distanceTo(w.c));_e>Ee&&(Ee=_e,me=se)}M.push(me)}let X=M.map(()=>[]);for(let me of E){let Ee=0,se=1e9;M.forEach((_e,w)=>{let $=me.c.distanceTo(_e.c);$<se&&(se=$,Ee=w)}),X[Ee].push(me)}let Z=[];X.forEach(me=>{if(!me.length)return;let Ee=me.reduce((oe,k)=>oe.add(k.c),p(0,0,0)).multiplyScalar(1/me.length),se=0,_e=0,w=0,$=0;for(let oe of me)se=Math.max(se,oe.c.distanceTo(Ee)+oe.r*.72),_e=Math.max(_e,oe.w[0]),w+=oe.w[1],$=Math.max($,oe.w[2]);w/=me.length,Z.push({c:Ee,w:[_e,w,$],ph1:me[0].ph1,ph2:me[0].ph2,r:Math.max(se,l.cl*1.08)})}),E.length=0,E.push(...Z)}let q=u,ne=[4,2,2][f],ce=l.cell/10,ee=(l.cell+1)/10,ie=6/(n*10),Ce=6/n;for(let pe of E){let Re=pe.c.clone().sub(G).normalize(),M=pe.c.distanceTo(G)/B,X=f===2?.56+.44*Tt.clamp(M*.62+(pe.c.y-G.y)/B*.56+.34,0,1):.66+.34*Tt.clamp(M*.8+(pe.c.y-G.y)/B*.35+.2,0,1),Z=Math.atan2(Re.z,Re.x)+(d()-.5)*.35;for(let me=0;me<ne;me++){let Ee;if(f===2){let Q=Z+(me===0?.7854:-.7854)+(d()-.5)*.22,O=me===0?.62+d()*.1:.44+d()*.12,xe=Math.sqrt(Math.max(.05,1-O*O));Ee=p(Math.cos(Q)*xe,O,Math.sin(Q)*xe).normalize()}else Ee=Re.clone().lerp(p(d()-.5,d()-.2,d()-.5).normalize(),.55).normalize();let se=Math.abs(Ee.y)>.9?p(1,0,0):p(0,1,0),_e=new j().crossVectors(Ee,se).normalize().applyAxisAngle(Ee,d()*6.28),w=new j().crossVectors(Ee,_e).normalize(),$=pe.r*[2,3.05,1.82][f]*(.9+d()*.2),oe=pe.c.clone().addScaledVector(Ee,(d()-.35)*pe.r*(f===2?.16:.6)).addScaledVector(Re,f===2?pe.r*.08:0),k=q.P.length/3,V=f===2?Re.clone().lerp(p(0,.48,0),.28).lerp(Ee,.18).normalize():Re.clone().lerp(Ee,.3).normalize(),ae=d(),K=.85+d()*.28;[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]].forEach(([Q,O,xe,Me])=>{let Ae=oe.clone().addScaledVector(_e,Q*$/2).addScaledVector(w,O*$/2);q.P.push(Ae.x,Ae.y,Ae.z),q.N.push(V.x,V.y,V.z);let re=f===2?1.1:1;q.C.push(X*K*l.tint[0]*re,X*K*l.tint[1]*re,X*K*l.tint[2]*re),q.UV.push(Tt.lerp(ce+ie,ee-ie,xe),Tt.lerp(Ce,1-Ce,Me)),q.WI.push(...pe.w),q.PH.push(pe.ph1,pe.ph2),q.LF.push(oe.x,oe.y,oe.z,ae)}),q.I.push(k,k+1,k+2,k,k+2,k+3)}}}let _=S=>{let L=new ot;return L.setAttribute("position",new We(S.P,3)),L.setAttribute("normal",new We(S.N,3)),L.setAttribute("color",new We(S.C,3)),L.setAttribute("uv",new We(S.UV,2)),L.setAttribute("aWind",new We(S.WI,3)),L.setAttribute("aPh",new We(S.PH,2)),L.setAttribute("aLeaf",new We(S.LF,4)),L.setIndex(S.I),L.computeBoundingSphere(),L};return{wood:_(b),leaf:u.P.length?_(u):null}}return{leafAtlas:s,tree:(l,h)=>c(r[l],17+l,h)}}var Id={type:"change"},ih={type:"start"},Ld={type:"end"},ec=new mi,Dd=new Jt,Jx=Math.cos(70*Tt.DEG2RAD),Ht=new j,_n=2*Math.PI,bt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nh=1e-6,tc=class extends ua{constructor(e,t=null){super(e,t),this.state=bt.NONE,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Dn.ROTATE,MIDDLE:Dn.DOLLY,RIGHT:Dn.PAN},this.touches={ONE:Wn.ROTATE,TWO:Wn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new Xt,this._lastTargetPosition=new j,this._quat=new Xt().setFromUnitVectors(e.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new tr,this._sphericalDelta=new tr,this._scale=1,this._panOffset=new j,this._rotateStart=new Pe,this._rotateEnd=new Pe,this._rotateDelta=new Pe,this._panStart=new Pe,this._panEnd=new Pe,this._panDelta=new Pe,this._dollyStart=new Pe,this._dollyEnd=new Pe,this._dollyDelta=new Pe,this._dollyDirection=new j,this._mouse=new Pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$x.bind(this),this._onPointerDown=Zx.bind(this),this._onPointerUp=Qx.bind(this),this._onContextMenu=a_.bind(this),this._onMouseWheel=n_.bind(this),this._onKeyDown=i_.bind(this),this._onTouchStart=s_.bind(this),this._onTouchMove=r_.bind(this),this._onMouseDown=e_.bind(this),this._onMouseMove=t_.bind(this),this._interceptControlDown=o_.bind(this),this._interceptControlUp=l_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=bt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Id),this.update(),this.state=bt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Ht.copy(t).sub(this.target),Ht.applyQuaternion(this._quat),this._spherical.setFromVector3(Ht),this.autoRotate&&this.state===bt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=_n:n>Math.PI&&(n-=_n),s<-Math.PI?s+=_n:s>Math.PI&&(s-=_n),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ht.setFromSpherical(this._spherical),Ht.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ht),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ht.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new j(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new j(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Ht.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ec.origin.copy(this.object.position),ec.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ec.direction))<Jx?this.object.lookAt(this.target):(Dd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ec.intersectPlane(Dd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>nh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nh||this._lastTargetPosition.distanceToSquared(this.target)>nh?(this.dispatchEvent(Id),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?_n/60*this.autoRotateSpeed*e:_n/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ht.setFromMatrixColumn(t,0),Ht.multiplyScalar(-e),this._panOffset.add(Ht)}_panUp(e,t){this.screenSpacePanning===!0?Ht.setFromMatrixColumn(t,1):(Ht.setFromMatrixColumn(t,0),Ht.crossVectors(this.object.up,Ht)),Ht.multiplyScalar(e),this._panOffset.add(Ht)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ht.copy(s).sub(this.target);let r=Ht.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/t.clientHeight),this._rotateUp(_n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/t.clientHeight),this._rotateUp(_n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Pe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Zx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $x(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Qx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ld),this.state=bt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function e_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Dn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=bt.DOLLY;break;case Dn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=bt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=bt.ROTATE}break;case Dn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=bt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=bt.PAN}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(ih)}function t_(i){switch(this.state){case bt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case bt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case bt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function n_(i){this.enabled===!1||this.enableZoom===!1||this.state!==bt.NONE||(i.preventDefault(),this.dispatchEvent(ih),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Ld))}function i_(i){this.enabled!==!1&&this._handleKeyDown(i)}function s_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Wn.ROTATE:if(this.enableRotate===!1){this.state=bt.NONE;break}this._handleTouchStartRotate(i),this.state=bt.TOUCH_ROTATE;break;case Wn.PAN:if(this.enablePan===!1){this.state=bt.NONE;break}this._handleTouchStartPan(i),this.state=bt.TOUCH_PAN;break;default:this.state=bt.NONE}break;case 2:switch(this.touches.TWO){case Wn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=bt.TOUCH_DOLLY_PAN;break;case Wn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=bt.TOUCH_DOLLY_ROTATE;break;default:this.state=bt.NONE}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(ih)}function r_(i){switch(this._trackPointer(i),this.state){case bt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case bt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case bt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case bt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=bt.NONE}}function a_(i){this.enabled!==!1&&i.preventDefault()}function o_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function l_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var sh=new Jt,nc=new os,cr=new Pe,rh=new j,ic=class extends tc{constructor(e,t){super(e,t),this.screenSpacePanning=!1,this.mouseButtons={LEFT:Dn.PAN,MIDDLE:Dn.DOLLY,RIGHT:Dn.ROTATE},this.touches={ONE:Wn.PAN,TWO:Wn.DOLLY_ROTATE},this._panWorldStart=new j}_handleMouseDownPan(e){if(super._handleMouseDownPan(e),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;sh.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();cr.x=(e.clientX-n.left)/n.width*2-1,cr.y=-((e.clientY-n.top)/n.height)*2+1,nc.setFromCamera(cr,this.object),nc.ray.intersectPlane(sh,this._panWorldStart)}_handleMouseMovePan(e){if(this.screenSpacePanning===!0){super._handleMouseMovePan(e);return}let n=this.domElement.getBoundingClientRect();cr.x=(e.clientX-n.left)/n.width*2-1,cr.y=-((e.clientY-n.top)/n.height)*2+1,nc.setFromCamera(cr,this.object),nc.ray.intersectPlane(sh,rh)&&(rh.sub(this._panWorldStart),this._panOffset.copy(rh).negate(),this.update())}};var hr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var An=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},c_=new xi(-1,1,1,-1,0,1),ah=class extends ot{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}},h_=new ah,qi=class{constructor(e){this._mesh=new gt(h_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,c_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ur=class extends An{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ut?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=yi.clone(e.uniforms),this.material=new Ut({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new qi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ua=class extends An{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},sc=class extends An{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var rc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Pe);this._width=n.width,this._height=n.height,t=new kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ur(hr),this.copyPass.material.blending=_i,this.timer=new ha}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ua!==void 0&&(a instanceof Ua?n=!0:a instanceof sc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ac=class extends An{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ve}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Fd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var fr=class i extends An{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Pe(e.x,e.y):new Pe(256,256),this.clearColor=new Ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new kt(r,a,{type:Qt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new kt(r,a,{type:Qt,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new kt(r,a,{type:Qt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Fd;this.highPassUniforms=yi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ut({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Pe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=yi.clone(hr.uniforms),this.blendMaterial=new Ut({uniforms:this.copyUniforms,vertexShader:hr.vertexShader,fragmentShader:hr.fragmentShader,premultipliedAlpha:!0,blending:Vi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ve,this._oldClearAlpha=1,this._basic=new Fi,this._fsQuad=new qi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Pe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new Ut({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Pe(.5,.5)},direction:{value:new Pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Ut({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};fr.BlurDirectionX=new Pe(1,0);fr.BlurDirectionY=new Pe(0,1);var Oa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var oc=class extends An{constructor(){super(),this.isOutputPass=!0,this.uniforms=yi.clone(Oa.uniforms),this.material=new $s({name:Oa.name,uniforms:this.uniforms,vertexShader:Oa.vertexShader,fragmentShader:Oa.fragmentShader}),this._fsQuad=new qi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===da?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===pa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===hs?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ba?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ga&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Hd=106.83514670871315,Gd=-6.181184035345233,Vd=110672.82753326274,Wd=110540,qd=(i,e)=>[(i-Hd)*Vd,(e-Gd)*Wd],lc=260,St=i=>document.getElementById(i),ji=i=>{St("loadtxt").textContent=i},xs=()=>new Promise(i=>requestAnimationFrame(i)),Nd=7,Rt=()=>(Nd=Nd*1664525+1013904223>>>0)/4294967296,jn=i=>{let e=Math.imul(i^2654435769,2246822507);return e^=e>>>13,e=Math.imul(e,3266489909),e^=e>>>16,(e>>>0)/4294967296},Ot=(i,e,t)=>i<e?e:i>t?t:i,Ud=i=>new Ve(i);async function u_(i){let e=await fetch(i);if(!e.ok)throw new Error("Gagal memuat "+i);let t=new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),n=0,s=0,r=0,a=()=>{let h=0,f=1,d;do d=t[n++],h+=(d&127)*f,f*=128;while(d&128);return h%2?-(h+1)/2:h/2},o=()=>{let h=a(),f=new Float32Array(h*2);for(let d=0;d<h;d++)s+=a(),r+=a(),f[d*2]=s/2,f[d*2+1]=r/2;return f},c={};c.boundary=o();let l=a();c.buildings=new Array(l);for(let h=0;h<l;h++){let f=a(),d=a()/10,p=a(),b=[o()];for(let u=0;u<p;u++)b.push(o());c.buildings[h]={kind:f,h:d,rings:b}}for(let h of["roads","rails"]){l=a(),c[h]=[];for(let f=0;f<l;f++)c[h].push({cls:a(),pts:o()})}l=a(),c.waterPolys=[];for(let h=0;h<l;h++){let f=a(),d=[o()];for(let p=0;p<f;p++)d.push(o());c.waterPolys.push(d)}l=a(),c.waterLines=[];for(let h=0;h<l;h++)c.waterLines.push({cls:a(),pts:o()});l=a(),c.greens=[];for(let h=0;h<l;h++){let f=a(),d=a(),p=[o()];for(let b=0;b<d;b++)p.push(o());c.greens.push({cls:f,rings:p})}return c.trees=o(),c}var uh=(i,e)=>new Pe(i[e*2],i[e*2+1]);function Xd(i){let e=i[0],t=e.length/2;if(i.length===1&&t===3)return{flat:e,idx:[0,1,2]};if(i.length===1&&t===4)return{flat:e,idx:[0,1,2,0,2,3]};let n=[],s=[];for(let c=0;c<t;c++)n.push(uh(e,c));for(let c=1;c<i.length;c++){let l=[];for(let h=0;h<i[c].length/2;h++)l.push(uh(i[c],h));s.push(l)}let r=fi.triangulateShape(n,s),a=[...n,...s.flat()],o=new Float32Array(a.length*2);return a.forEach((c,l)=>{o[l*2]=c.x,o[l*2+1]=c.y}),{flat:o,idx:r.flat()}}function oh(i,e){let t=[],n=[];for(let r of i){let{flat:a,idx:o}=Xd(r),c=t.length/3;for(let l=0;l<a.length/2;l++)t.push(a[l*2],e,-a[l*2+1]);for(let l=0;l<o.length;l+=3){let h=o[l],f=o[l+1],d=o[l+2];(a[f*2]-a[h*2])*(a[d*2+1]-a[h*2+1])-(a[f*2+1]-a[h*2+1])*(a[d*2]-a[h*2])>=0?n.push(c+h,c+f,c+d):n.push(c+h,c+d,c+f)}}let s=new ot;return s.setAttribute("position",new We(t,3)),s.setAttribute("normal",new We(new Float32Array(t.length).map((r,a)=>a%3===1?1:0),3)),s.setIndex(n),s}function dc(i,e){let t=Math.min(Tt.smoothstep(e,280,480),1-Tt.smoothstep(e,1840,2120));return 1.3+(i>-790&&i<-410?10*t:0)}function ka(i,e){let t=0;for(let h of i)t+=h.pts.length/2-1;let n=new Float32Array(t*12),s=new Float32Array(t*12),r=new Uint32Array(t*6),a=0,o=0;for(let{pts:h,w:f}of i){let d=f/2,p=0;for(let b=0;b<h.length/2-1;b++){let u=h[b*2],g=h[b*2+1],m=h[b*2+2],y=h[b*2+3],v=Math.hypot(m-u,y-g)||1,x=(m-u)/v,E=(y-g)/v,A=-E*d,_=x*d,S=Math.min(d*.9,6);u-=x*S,g-=E*S,m+=x*S,y+=E*S;let L=[u-A,g-_,m-A,y-_,m+A,y+_,u+A,g+_],P=[p-S,p+v+S,p+v+S,p-S],F=[-d,-d,d,d];for(let D=0;D<4;D++)n[a*3+D*3]=L[D*2],n[a*3+D*3+1]=typeof e=="function"?e(L[D*2],L[D*2+1]):e,n[a*3+D*3+2]=-L[D*2+1],s[a*3+D*3]=P[D],s[a*3+D*3+1]=F[D],s[a*3+D*3+2]=d;r.set([a,a+1,a+2,a,a+2,a+3],o),a+=4,o+=6,p+=v}}let c=new ot;c.setAttribute("position",new nt(n,3)),c.setAttribute("aRd",new nt(s,3));let l=new Float32Array(n.length);for(let h=1;h<l.length;h+=3)l[h]=1;return c.setAttribute("normal",new nt(l,3)),c.setIndex(new nt(r,1)),c}function f_(i){let e=i.length/2,t=null;for(let d=0;d<e;d++){let p=(d+1)%e,b=i[p*2]-i[d*2],u=i[p*2+1]-i[d*2+1],g=Math.hypot(b,u);if(g<.5)continue;b/=g,u/=g;let m=1e9,y=-1e9,v=1e9,x=-1e9;for(let A=0;A<e;A++){let _=i[A*2],S=i[A*2+1],L=_*b+S*u,P=-_*u+S*b;L<m&&(m=L),L>y&&(y=L),P<v&&(v=P),P>x&&(x=P)}let E=(y-m)*(x-v);(!t||E<t.ar)&&(t={ar:E,dx:b,dy:u,a0:m,a1:y,b0:v,b1:x})}if(!t)return null;let{dx:n,dy:s,a0:r,a1:a,b0:o,b1:c}=t,l=(r+a)/2,h=(o+c)/2,f={cx:l*n-h*s,cy:l*s+h*n,ux:n,uy:s,a:(a-r)/2,b:(c-o)/2,ar:t.ar};return f.b>f.a&&(f={...f,ux:-s,uy:n,a:f.b,b:f.a}),f}function d_(i){let e=0,t=i.length/2;for(let n=0;n<t;n++){let s=(n+1)%t;e+=i[n*2]*i[s*2+1]-i[s*2]*i[n*2+1]}return e/2}function pc(i,e,t){let n=!1,s=i.length/2;for(let r=0,a=s-1;r<s;a=r++){let o=i[r*2],c=i[r*2+1],l=i[a*2],h=i[a*2+1];c>t!=h>t&&e<(l-o)*(t-c)/(h-c)+o&&(n=!n)}return n}function p_(i,e,t){let n=i===0&&e<90;return i===3||t<(n?.38:.08)?7:t<(n?.72:.2)?8:t<.72?5:t<.92?6:7}function m_(i){let e=1048576,t=1<<21,n=new Float32Array(e*3),s=new Int8Array(e*3),r=new Int16Array(e*2),a=new Uint8Array(e*4),o=new Float32Array(e),c=new Uint32Array(t),l=()=>{e*=2;let R=(C,z)=>{let W=new C.constructor(e*z);return W.set(C),W};n=R(n,3),s=R(s,3),r=R(r,2),a=R(a,4),o=R(o,1)},h=0,f=0,d=(...R)=>{if(f+R.length>c.length){let C=new Uint32Array(c.length*2);C.set(c),c=C}for(let C of R)c[f++]=C},p={style:0,H:0,sd:0},b=0,u=(R,C,z,W,N,H)=>(h>=e&&l(),n[h*3]=R,n[h*3+1]=C,n[h*3+2]=-z,s[h*3]=W*127,s[h*3+1]=N*127,s[h*3+2]=-H*127,r[h*2]=p.x,r[h*2+1]=p.z,a[h*4+1]=p.style,a[h*4+2]=Math.min(255,Math.round(p.H/1.5)),a[h*4+3]=p.sd,o[h]=b,h++),g=(R,C,z,W)=>d(R,C,z,R,z,W),m=(R,C,z,W=1)=>{let N=R.length/2;for(let H=0;H<N;H++){let G=(H+1)%N,B=R[H*2],q=R[H*2+1],ne=R[G*2],ce=R[G*2+1],ee=Math.hypot(ne-B,ce-q)||1,ie=(ce-q)/ee*W,Ce=-(ne-B)/ee*W,pe=u(B,C,q,ie,0,Ce);b+=ee;let Re=u(ne,C,ce,ie,0,Ce),M=u(ne,z,ce,ie,0,Ce);b-=ee;let X=u(B,z,q,ie,0,Ce);b+=ee,W>0?g(pe,Re,M,X):g(pe,X,M,Re)}},y=(R,C)=>{let{flat:z,idx:W}=Xd(R),N=h;for(let H=0;H<z.length/2;H++)u(z[H*2],C,z[H*2+1],0,1,0);for(let H=0;H<W.length;H+=3){let G=W[H],B=W[H+1],q=W[H+2];(z[B*2]-z[G*2])*(z[q*2+1]-z[G*2+1])-(z[B*2+1]-z[G*2+1])*(z[q*2]-z[G*2])>=0?d(N+G,N+B,N+q):d(N+G,N+q,N+B)}},v=(R,C)=>{let z=R.length/2,W=new Array(z*2);for(let N=0;N<z;N++){let H=(N+z-1)%z,G=(N+1)%z,B=R[N*2]-R[H*2],q=R[N*2+1]-R[H*2+1],ne=Math.hypot(B,q)||1,ce=R[G*2]-R[N*2],ee=R[G*2+1]-R[N*2+1],ie=Math.hypot(ce,ee)||1,Ce=q/ne,pe=-B/ne,Re=ee/ie,M=-ce/ie,X=Ce+Re,Z=pe+M,me=1+Ce*Re+pe*M;me<.3?(X=Re,Z=M):(X/=me,Z/=me),W[N*2]=R[N*2]-X*C,W[N*2+1]=R[N*2+1]-Z*C}return W},x=(R,C,z)=>{if(z>0){let W=C+z;for(let N of R){let H=v(N,.35);m(H,C,W,-1);let G=N.length/2,B=h;for(let q=0;q<G;q++)u(N[q*2],W,N[q*2+1],0,1,0),u(H[q*2],W,H[q*2+1],0,1,0);for(let q=0;q<G;q++){let ne=(q+1)%G;g(B+q*2,B+q*2+1,B+ne*2+1,B+ne*2)}}}y(R,C)},E=(R,C,z,W,N,H,G,B,q)=>{let ne=W-R,ce=N-C,ee=H-z,ie=G-R,Ce=B-C,pe=q-z,Re=ce*pe-ee*Ce,M=ee*ie-ne*pe,X=ne*Ce-ce*ie,Z=Math.hypot(Re,M,X)||1;return M<0&&(Re=-Re,M=-M,X=-X),[Re/Z,M/Z,X/Z]},A=R=>{let[C,z,W]=E(...R[0],...R[1],...R[2]),N=R[1][0]-R[0][0],H=R[1][2]-R[0][2],G=Math.hypot(N,H)||1;N/=G,H/=G;let B=h;for(let Ce of R)b=(Ce[0]-R[0][0])*N+(Ce[2]-R[0][2])*H,u(Ce[0],Ce[1],Ce[2],C,z,W);let q=R[1][0]-R[0][0],ne=-(R[1][2]-R[0][2]),ce=R[2][0]-R[0][0],ee=-(R[2][2]-R[0][2]),ie=ne*ce-q*ee>0;for(let Ce=1;Ce+1<R.length;Ce++)ie?d(B,B+Ce,B+Ce+1):d(B,B+Ce+1,B+Ce)},_=R=>{let[C,z,W]=R,N=z[2]-C[2],H=-(z[0]-C[0]),G=Math.hypot(N,H)||1;N/=G,H/=G;let B=h;u(C[0],C[1],C[2],N,0,H),u(z[0],z[1],z[2],N,0,H),u(W[0],W[1],W[2],N,0,H),d(B,B+1,B+2,B,B+2,B+1)},S=(R,C,z)=>{let N=R.a+.45,H=R.b+.45,G=Ot(R.b*.62,1.1,4.2),B=(ce,ee,ie)=>[R.cx+R.ux*ce-R.uy*ee,ie,R.cy+R.uy*ce+R.ux*ee],q=C-.15,ne=C+G;if(z){let ce=R.a+.25;A([B(-ce,-H,q),B(ce,-H,q),B(ce,0,ne),B(-ce,0,ne)]),A([B(ce,H,q),B(-ce,H,q),B(-ce,0,ne),B(ce,0,ne)]),p.style=4,_([B(R.a,-R.b,C),B(R.a,R.b,C),B(R.a,0,C+G*R.b/H)]),_([B(-R.a,R.b,C),B(-R.a,-R.b,C),B(-R.a,0,C+G*R.b/H)])}else{let ce=Math.max(0,N-H);A([B(-N,-H,q),B(N,-H,q),B(ce,0,ne),B(-ce,0,ne)]),A([B(N,H,q),B(-N,H,q),B(-ce,0,ne),B(ce,0,ne)]),A([B(N,-H,q),B(N,H,q),B(ce,0,ne)]),A([B(-N,H,q),B(-N,-H,q),B(-ce,0,ne)])}},L=(R,C,z,W,N,H,G,B,q)=>{let ne=[];for(let[ce,ee]of[[-1,-1],[1,-1],[1,1],[-1,1]])ne.push(R+N*z*ce-H*W*ee,C+H*z*ce+N*W*ee);return m(ne,G,B),q&&y([ne],B),ne},P=0,F=0;i.forEach((R,C)=>{let z=jn(C),W=jn(C+7777),N=jn(C+31337),H=jn(C+4242),G=jn(C+999),B=R.h,q=R.rings[0],ne=q.length/2,ce=R.kind===0?0:R.kind===2?N<.6?2:N<.8?1:3:R.kind===1?B<12?N<.5?0:1:N<.55?1:N<.8?3:2:R.kind===4?3:0;p={style:ce,H:B,sd:N*9973*255&255},b=0;let ee=Math.abs(d_(q)),ie=ne<=80?f_(q):null,Ce=ie?ee/(4*ie.a*ie.b):0;p.x=Math.round(ie?.cx??q[0]),p.z=-Math.round(ie?.cy??q[1]);let pe=ie&&R.rings.length===1&&Ce>.72,Re=R.kind===0||R.kind===1&&B<10&&ee<900&&H<.55||R.kind===3&&ee<1500;if(pe&&Re&&ie.b>=1.6&&ie.b<14&&G>(R.kind===0?.12:0)){m(q,0,B);let X=p_(R.kind,ee,jn(C+555));p.style=X,S(ie,B,R.kind!==3&&H>.62),P++;return}if(pe&&R.kind===2&&ee>900&&B>45&&ie.b>14){let Z=Ot(Math.round(B*.22/4)*4,12,24);p.style=1,p.H=Z+1.1,m(q,0,Z+1.1),x(R.rings,Z,1.1);let me=.5+.3*G,Ee=.6+.3*z,se=ie.a*me,_e=ie.b*Ee,w=(ie.a-se)*(W*2-1)*.8;p.style=ce,p.H=B+1.2;let $=L(ie.cx+ie.ux*w,ie.cy+ie.uy*w,se,_e,ie.ux,ie.uy,Z,B+1.2,null);x([$],B,1.2),p.style=4,p.H=0,L(ie.cx+ie.ux*w,ie.cy+ie.uy*w,se*.45,_e*.5,ie.ux,ie.uy,B,B+3.5+2*N,!0),F++;return}let M=B>=6||R.kind!==0?B>40?1.3:1:.6;p.H=B+M;for(let X of R.rings)m(X,0,B+M);if(R.kind===4){y(R.rings,B+M);return}if(x(R.rings,B,M),ie&&B>=9&&ee>220){p.style=4,p.H=0;let X=ee>2500?3:ee>800?2:1;for(let Z=0;Z<X;Z++){let me=jn(C*7+Z*3+1)*2-1,Ee=jn(C*11+Z*5+2)*2-1,se=ie.cx+ie.ux*me*ie.a*.55-ie.uy*Ee*ie.b*.55,_e=ie.cy+ie.uy*me*ie.a*.55+ie.ux*Ee*ie.b*.55,w=Ot(ie.a*(.12+.12*jn(C+Z*17)),1.5,9),$=Ot(ie.b*(.14+.14*jn(C+Z*29)),1.5,7);!pc(q,se,_e)||!pc(q,se+ie.ux*w,_e+ie.uy*w)||!pc(q,se-ie.ux*w,_e-ie.uy*w)||L(se,_e,w,$,ie.ux,ie.uy,B,B+2.2+2*jn(C+Z*13),!0)}}}),console.log("gedung: verts",h,"tris",f/3,"atap miring",P,"podium",F);let D=new ot;return D.setAttribute("position",new nt(n.slice(0,h*3),3)),D.setAttribute("normal",new nt(s.slice(0,h*3),3,!0)),D.setAttribute("aCenter",new nt(r.slice(0,h*2),2)),D.setAttribute("aInfo",new nt(a.slice(0,h*4),4)),D.setAttribute("aU",new nt(o.slice(0,h),1)),D.setIndex(new nt(c.slice(0,f),1)),D.computeBoundingSphere(),D}var Ba=cn;function g_(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Vr(i)}var _h=St("c"),nn=new Xl({canvas:_h,antialias:!0,powerPreference:"high-performance"});nn.toneMapping=hs;nn.toneMappingExposure=1.26;var ri=!1,jd=()=>nn.setPixelRatio(ri?1:Ot(devicePixelRatio,1.25,1.75));jd();nn.setSize(innerWidth,innerHeight,!1);nn.shadowMap.enabled=!0;nn.shadowMap.type=ls;nn.shadowMap.autoUpdate=!1;var Kn=new kr;Kn.fog=new Or(12573166,8e3,3e4);var vh=9,Si=Math.tan(Tt.degToRad(17.5))/Math.tan(Tt.degToRad(vh/2)),_t=new un(vh,innerWidth/innerHeight,5,16e4);function b_(){tn=null;let i=Si;Si=Math.tan(Tt.degToRad(17.5))/Math.tan(Tt.degToRad(_t.fov/2)),_t.position.sub(xt.target).multiplyScalar(Si/i).add(xt.target),xt.minDistance=170*Si,xt.maxDistance=235e3*Si}var Sc=()=>_t.position.distanceTo(xt.target)/Si,xt=new ic(_t,_h);xt.enableDamping=!0;xt.dampingFactor=.08;xt.maxPolarAngle=1.38;xt.minDistance=170*Si;xt.maxDistance=235e3*Si;xt.zoomToCursor=!0;function Ga(i,e,t,n,s,r=0,a=!0){let o=new j(i,r,e),c=t/(2*Math.tan(Tt.degToRad(_t.fov/2)))*(a?Math.max(1,1.35/_t.aspect):1);return{pos:new j().setFromSphericalCoords(c,Tt.degToRad(90-s),Tt.degToRad(n)).add(o),tgt:o}}var fh=()=>Ga(-540,-940,840,48,35),Od=()=>Ga(-1370,1480,765,45,32,72),kd=()=>Ga(-630,4900,34800,0,64),x_={gbk:[106.8026,-6.2185,865],scbd:[106.8092,-6.22585,950],dukuh:[106.8228,-6.201,850],grogol:[106.79,-6.167,1120],banteng:[106.8352,-6.1701,600],senayan:[106.7991,-6.226,920],pusat:[106.83008,-6.17212,880],barat:[106.7902,-6.1772,2400],utara:[106.851,-6.127,2850],timur:[106.8992,-6.2238,2100],selatan:[106.8012,-6.2445,990],seribu:[106.614,-5.746,1350],tidung:[106.502,-5.799,2100],pari:[106.619,-5.858,1800],sebira:[106.46094,-5.20471,1250]},Yd=fh();_t.position.copy(Yd.pos);xt.target.copy(Yd.tgt);var dh=md();Kn.add(dh);var vs=new rc(nn),Fn=new xi,Kd=new ac(Kn,_t);vs.addPass(Kd);var ph=new fr(new Pe(innerWidth/2,innerHeight/2),.4,.35,.92);vs.addPass(ph);var yh=new ur(xd);vs.addPass(yh);vs.addPass(new oc);var _s=!0,Mh=()=>{nn.setSize(innerWidth,innerHeight,!1),vs.setPixelRatio(nn.getPixelRatio()),vs.setSize(innerWidth,innerHeight),yh.uniforms.uRes.value.set(innerWidth*nn.getPixelRatio(),innerHeight*nn.getPixelRatio())};Mh();addEventListener("resize",()=>{Mh(),_t.aspect=innerWidth/innerHeight,_t.updateProjectionMatrix()});var pr=new oa(13624053,7037004,1.3),Yt=new ca(16777215,2.2);Yt.castShadow=!0;Yt.shadow.mapSize.set(2048,2048);Yt.shadow.radius=1.1;Yt.shadow.bias=-55e-6;Yt.shadow.normalBias=.55;Kn.add(pr,Yt,Yt.target);var Yn=new Pn,On=new Pn;Kn.add(Yn);Yn.add(On);var yt={},__=(i,e=0,t={})=>new gn({color:i,polygonOffset:e>0,polygonOffsetFactor:-e,polygonOffsetUnits:-e*2,...t}),pt,za,mr,Jd,Zd,xc,mh=0,cc,Ha=[],gr=[],$d=[],Sh={},_r,lh,si,mc;async function v_(){var A;ji("Memuat peta DKI Jakarta\u2026"),Object.assign(cn,od(nn)),[pt,za,cc,Jd]=await Promise.all([u_("data/jakpus.bin.gz"),wd(),S_(),Sd(On,br,()=>{Mc=null})]),await xs(),ji("Membangun alas diorama\u2026");let i=za.land.map(_=>{let S=[];for(let L=0;L<_.length/2;L++)S.push(uh(_,L));return new Oi(S)}),e=new rs(i,{depth:lc,bevelEnabled:!1,curveSegments:1});e.rotateX(-Math.PI/2),e.translate(0,-lc,0);let t=e.attributes.position,n=new Float32Array(t.count*3),s=Ud("#7a5a3c"),r=Ud("#3b2a1d"),a=new Ve;for(let _=0;_<t.count;_++)a.copy(r).lerp(s,Ot((t.getY(_)+lc)/lc,0,1)),n.set([a.r,a.g,a.b],_*3);e.setAttribute("color",new nt(n,3)),yt.land=$l(cc,"#8f8a80","land"),yt.soil=new gn({vertexColors:!0});let o=new gt(e,[yt.land,yt.soil]);o.receiveShadow=!0,Yn.add(o);let c=new gt(new bi(6e5,6e5),Da(0,"#0e2830",.45));c.rotation.x=-Math.PI/2,c.position.y=-5,c.receiveShadow=!0,Yn.add(c),await xs(),ji("Menggambar taman, sungai, dan jalan\u2026");let l=["#c4d0a8","#d2dcb4","#c8d8a8","#b8bca4","#9aa888","#d8d2c2"];yt.park=$l(cc,l[0],"green",1);let h={};for(let _ of pt.greens)(h[A=_.cls]||(h[A]=[])).push(_.rings);for(let _ in h){let S=new gt(oh(h[_],.3+_*.05),_==5?pd("#a5a7a4",{amt:.24,scale:.24,layer:1,plaza:!0}):$l(cc,l[_],"green",1));S.receiveShadow=!0,Yn.add(S)}yt.water=Da(2,"#123444",.4,1),yt.river=Da(2,"#284239",.35,0),yt.pond=Da(2,"#183828",.32,2);let f=new gt(oh(pt.waterPolys,.6),yt.pond);f.receiveShadow=!0,Yn.add(f);let d=[16,10,3.5],p=new gt(ka(pt.waterLines.map(_=>({pts:_.pts,w:d[_.cls]})),.65),yt.river);p.receiveShadow=!0,Yn.add(p);let b=[22,20,16,12,9,6,4.5],u=pt.roads.filter(_=>_.cls>=5).map(_=>({pts:_.pts,w:b[_.cls]})),g=pt.roads.filter(_=>_.cls<5).map(_=>({pts:_.pts,w:b[_.cls]}));yt.minor=La("#66686a","minor",3),yt.major=La("#45484c","major",4);for(let[_,S,L]of[[u,yt.minor,.9],[g,yt.major,1.1]]){let P=new gt(ka(_,L),S);P.receiveShadow=!0,Yn.add(P)}let m=pt.rails.map(_=>({pts:_.pts,w:4.2})),y=m.filter(_=>_.pts.some((S,L,P)=>!(L%2)&&dc(S,P[L+1])>1.3)),v=new gt(ka(y.map(_=>({pts:_.pts,w:6.2})),(_,S)=>dc(_,S)-.18),__("#b2b5b6",2));v.castShadow=v.receiveShadow=!0,Yn.add(v);let x=new gt(ka(m,dc),La("#645a51","rail",5));x.receiveShadow=!0,Yn.add(x),await xs(),ji(`Membangun ${pt.buildings.length.toLocaleString("id-ID")} gedung\u2026`),await xs(),mh=pt.buildings.length;let E=new gt(m_(pt.buildings),Na(ud()));E.customDepthMaterial=Ql,E.castShadow=E.receiveShadow=!0,On.add(E),await xs(),ji("Menanam pohon\u2026"),y_(),ji("Menyusun kawasan DKI Jakarta\u2026"),await xs(),mr=Td(za,Yn,On,yt,ka,oh,()=>La("#8a7c6d","rail",5),yt.tree,pc),mh+=mr.buildings,pt.roads.push(...mr.roads),pt.rails.push(...mr.rails),w_(),T_(),await xs(),ji("Menjalankan lalu lintas\u2026"),Zd=Bd(pt.roads,_=>_.cls<=6),xc=Bd(pt.rails.filter(_=>_.cls===0),()=>!0),A_(),C_(),D_()}function y_(){let i=1e9,e=1e9,t=-1e9,n=-1e9,s=pt.boundary;for(let D=0;D<s.length;D+=2)i=Math.min(i,s[D]),t=Math.max(t,s[D]),e=Math.min(e,s[D+1]),n=Math.max(n,s[D+1]);let r=(D,R,C)=>{let z=!1;for(let W=0,N=D.length/2-1;W<D.length/2;N=W++){let H=D[W*2],G=D[W*2+1],B=D[N*2],q=D[N*2+1];G>C!=q>C&&R<(B-H)*(C-G)/(q-G)+H&&(z=!z)}return z},a=4,o=Math.ceil((t-i)/a)+1,c=Math.ceil((n-e)/a)+1,l=new Uint8Array(o*c),h=(D,R)=>((R-e)/a|0)*o+((D-i)/a|0),f=(D,R,C,z)=>{let W=Ot((D-i)/a|0,0,o-1),N=Ot((C-i)/a|0,0,o-1),H=Ot((R-e)/a|0,0,c-1),G=Ot((z-e)/a|0,0,c-1);for(let B=H;B<=G;B++)l.fill(1,B*o+W,B*o+N+1)};for(let D of pt.buildings){let R=D.rings[0],C=1e9,z=1e9,W=-1e9,N=-1e9;for(let H=0;H<R.length;H+=2)C=Math.min(C,R[H]),W=Math.max(W,R[H]),z=Math.min(z,R[H+1]),N=Math.max(N,R[H+1]);f(C,z,W,N)}let d=[22,20,16,12,9,6,4.5],p=(D,R)=>{for(let C=0;C<D.length/2-1;C++){let z=D[C*2],W=D[C*2+1],N=D[C*2+2],H=D[C*2+3],G=Math.hypot(N-z,H-W),B=Math.ceil(G/3);for(let q=0;q<=B;q++){let ne=z+(N-z)*q/B,ce=W+(H-W)*q/B;f(ne-R,ce-R,ne+R,ce+R)}}};for(let D of pt.roads)p(D.pts,d[D.cls]/2);for(let D of pt.rails)p(D.pts,4);for(let D of pt.waterLines)p(D.pts,8);let b=D=>{let R=D[0],C=1e9,z=1e9,W=-1e9,N=-1e9;for(let H=0;H<R.length;H+=2)C=Math.min(C,R[H]),W=Math.max(W,R[H]),z=Math.min(z,R[H+1]),N=Math.max(N,R[H+1]);for(let H=z;H<N;H+=a)for(let G=C;G<W;G+=a)r(R,G,H)&&f(G,H,G,H)};for(let D of pt.greens)(D.cls===5||D.cls===1)&&b(D.rings);for(let D of pt.waterPolys)b(D);{let[D,R]=qd(106.82715,-6.17539);f(D-75,R-75,D+75,R+75)}let u=(D,R)=>D>i&&D<t&&R>e&&R<n&&!l[h(D,R)],g=(D,R)=>{l[h(D,R)]=1},m=[],y=(D,R,C)=>{u(D,R)&&r(s,D,R)&&Math.hypot(D+1341,R+1522)>44&&!(Math.max(Math.abs(D+885),Math.abs(R-640))<215&&(Math.min(Math.abs(D+885),Math.abs(R-640))<29||Math.hypot(D+885,R-640)<155))&&(g(D,R),m.push([D,R,C]))};for(let D=0;D<pt.trees.length/2;D++)y(pt.trees[D*2],pt.trees[D*2+1],1.1);for(let D of pt.greens){if(![0,2,3,4].includes(D.cls))continue;let R=D.rings[0],C=1e9,z=1e9,W=-1e9,N=-1e9;for(let G=0;G<R.length;G+=2)C=Math.min(C,R[G]),W=Math.max(W,R[G]),z=Math.min(z,R[G+1]),N=Math.max(N,R[G+1]);let H=Math.min(3e3,(W-C)*(N-z)/(D.cls===4?75:150));for(let G=0;G<H;G++){let B=C+Rt()*(W-C),q=z+Rt()*(N-z);r(R,B,q)&&y(B,q,1.15)}}for(let D of pt.roads){if(D.cls>5)continue;let R=D.pts,C=d[D.cls]/2+2.2,z=D.cls<=2?10:13,W=Rt()*z;for(let N=0;N<R.length/2-1;N++){let H=R[N*2],G=R[N*2+1],B=R[N*2+2],q=R[N*2+3],ne=Math.hypot(B-H,q-G);if(!ne)continue;let ce=(B-H)/ne,ee=(q-G)/ne;for(let ie=W;ie<ne;ie+=z){let Ce=H+ce*ie,pe=G+ee*ie;Rt()<.8&&y(Ce-ee*C,pe+ce*C,.95),Rt()<.8&&y(Ce+ee*C,pe-ce*C,.95)}W=((W-ne)%z+z)%z}}for(let D=0;D<9e4;D++)y(i+Rt()*(t-i),e+Rt()*(n-e),.8);M_(i,e,t,n,m,d,r);for(let D=m.length-1;D>0;D--){let R=Rt()*(D+1)|0;[m[D],m[R]]=[m[R],m[D]]}let v=Pd(nn),x=gd(v.leafAtlas),E=[0,1,7,6,4,5,11,2,8,9,10,12,13,14,15,3].map(D=>{let{wood:R,leaf:C}=v.tree(D,2);for(let z=0;z<R.attributes.uv.count;z++)R.attributes.uv.setXY(z,-1,0);return C?$e([R,C]):R}),A=new Map,_=new j(0,1,0),S=new Xt,L=new j,P=new j,F=new at;m.forEach(([D,R,C])=>{let z=Math.floor(D/1100)*1e4+Math.floor(R/1100),W=Rt(),N=W<.5?0:W<.86?1:W<.97?2+Math.abs(z)%2:4+Math.abs(z)%12,H=z*E.length+N;A.has(H)||A.set(H,[]),A.get(H).push([D,R,C])}),yt.forests=[];for(let[D,R]of A){let C=new In(E[(D%E.length+E.length)%E.length],x,R.length);R.forEach(([z,W,N],H)=>{let G=N*(.65+Rt()*.65);S.setFromAxisAngle(_,Rt()*6.28),F.compose(P.set(z,0,-W),S,L.set(G,G*(.85+Rt()*.32),G)),C.setMatrixAt(H,F)}),C.castShadow=C.receiveShadow=!0,C.userData.full=R.length,yt.forests.push(C),On.add(C)}yt.tree=x,yt.variants=E}function M_(i,e,t,n,s,r,a){let c=Math.ceil((t-i)/6)+2,l=Math.ceil((n-e)/6)+2,h=c*l,f=[0,1,2,3].map(()=>new Float32Array(h)),d=(m,y,v,x)=>{let E=Math.max(0,Math.floor((y-x-i)/6)),A=Math.min(c-1,Math.floor((y+x-i)/6)),_=Math.max(0,Math.floor((v-x-e)/6)),S=Math.min(l-1,Math.floor((v+x-e)/6));for(let L=_;L<=S;L++)for(let P=E;P<=A;P++){let F=i+(P+.5)*6,D=e+(L+.5)*6,R=Math.hypot(F-y,D-v),C=Ot((x+6*.5-R)/6,0,1);C>m[L*c+P]&&(m[L*c+P]=C)}},p=(m,y,v)=>{for(let x=0;x<y.length/2-1;x++){let E=y[x*2],A=y[x*2+1],_=y[x*2+2],S=y[x*2+3],L=Math.hypot(_-E,S-A),P=Math.ceil(L/3);for(let F=0;F<=P;F++)d(m,E+(_-E)*F/P,A+(S-A)*F/P,v)}};for(let m of pt.roads)p(f[0],m.pts,r[m.cls]/2+2.4);for(let m of pt.rails)p(f[3],m.pts,5);for(let m of s)d(f[2],m[0],m[1],3.2*m[2]);for(let m of pt.buildings){let y=m.rings[0],v=1e9,x=1e9,E=-1e9,A=-1e9;for(let S=0;S<y.length;S+=2)v=Math.min(v,y[S]),E=Math.max(E,y[S]),x=Math.min(x,y[S+1]),A=Math.max(A,y[S+1]);let _=!1;for(let S=Math.floor((x-e)/6);S<=Math.floor((A-e)/6);S++)for(let L=Math.floor((v-i)/6);L<=Math.floor((E-i)/6);L++)L<0||S<0||L>=c||S>=l||a(y,i+(L+.5)*6,e+(S+.5)*6)&&(f[1][S*c+L]=1,_=!0);if(!_){let S=Math.floor(((v+E)/2-i)/6),L=Math.floor(((x+A)/2-e)/6);S>=0&&L>=0&&S<c&&L<l&&(f[1][L*c+S]=Math.max(f[1][L*c+S],.6))}}let b=m=>{let y=new Float32Array(h);for(let v=0;v<l;v++)for(let x=0;x<c;x++){let E=0;for(let A=-1;A<=1;A++)E+=m[v*c+Ot(x+A,0,c-1)];y[v*c+x]=E/3}for(let v=0;v<l;v++)for(let x=0;x<c;x++){let E=0;for(let A=-1;A<=1;A++)E+=y[Ot(v+A,0,l-1)*c+x];m[v*c+x]=E/3}};b(f[0]),b(f[1]),b(f[1]),b(f[2]),b(f[3]);let u=new Uint8Array(h*4);for(let m=0;m<h;m++)for(let y=0;y<4;y++)u[m*4+y]=Math.min(255,f[y][m]*255);let g=new pn(u,c,l,en);g.magFilter=g.minFilter=Lt,g.needsUpdate=!0,Fa.uSurf.value=g,Fa.uSurfXf.value.set(i,e,c*6,l*6),Fa.uSurfOn.value=1}async function S_(){let i=async(n,s)=>{let r=await new ra().loadAsync("assets/terrain/ground_"+n+".webp"),a=document.createElement("canvas");a.width=r.width,a.height=r.height;let o=a.getContext("2d");o.drawImage(r,0,0);let c=new ts(new Uint8Array(o.getImageData(0,0,a.width,a.height).data.buffer),a.width,a.height/4,4);return s&&(c.colorSpace=It),c.wrapS=c.wrapT=Li,c.generateMipmaps=!0,c.minFilter=dn,c.magFilter=Lt,c.anisotropy=4,c.needsUpdate=!0,{value:c}},[e,t]=await Promise.all([i("albedo",!0),i("data",!1)]);return{uGndA:e,uGndD:t}}function br(i,e){let[t,n]=qd(i,e);return new j(t,0,-n)}function w_(){Ha.push(["Monas",br(106.82715,-6.17539).setY(140),1200],["Masjid Istiqlal",new j(-467,70,-1260),1250],["Bundaran HI",br(106.82303,-6.19495).setY(40),1150]),Ha.push(["Gelora Bung Karno",br(106.8026,-6.2185).setY(60),1600]);let i=[["SCBD",106.8092,-6.22585,1300],["Dukuh Atas",106.8228,-6.201,950],["Grogol",106.79,-6.167,1180],["Senayan",106.7991,-6.226,1100],["Lapangan Banteng",106.8352,-6.1701,800],["Tanjung Duren",106.7902,-6.1772,2100],["Kota Tua",106.8133,-6.1352,1600],["Ancol",106.842,-6.124,2400],["Blok M",106.8034,-6.2446,1850],["Jatinegara",106.8992,-6.2238,2e3],["Taman Mini",106.894,-6.302,2700],["Ragunan",106.82,-6.311,2900],["Pulau Pramuka",106.614,-5.746,1800],["Pulau Tidung",106.502,-5.799,2300],["Pulau Pari",106.619,-5.858,2100],["Pulau Sebira",106.46094,-5.20471,1600],["Stasiun Gambir",106.83066,-6.17656,1200],["Katedral Jakarta",106.83326,-6.16926,900],["Pasar Tanah Abang",106.81343,-6.18596,1500],["Jl. M.H. Thamrin",106.8229,-6.1866,1700],["Pasar Senen",106.84183,-6.17432,1500],["Taman Suropati \xB7 Menteng",106.83248,-6.19953,1500],["Kemayoran",106.846,-6.153,2500],["Gedung DPR/MPR",106.8,-6.21,1500],["Dukuh Atas",106.8227,-6.2005,1200],["Lapangan Banteng",106.835,-6.1709,1e3]];for(let[e,t,n,s]of i)Ha.push([e,br(t,n).setY(60),s])}var Qd=g_();function T_(){let i=[];for(let t of pt.roads){if(t.cls>4)continue;let n=t.pts,s=[9,9,8,6,5][t.cls],r=0;for(let a=0;a<n.length/2-1;a++){let o=n[a*2],c=n[a*2+1],l=n[a*2+2],h=n[a*2+3],f=Math.hypot(l-o,h-c);if(!f)continue;let d=(l-o)/f,p=(h-c)/f;for(let b=r;b<f;b+=34){let u=(b*7|0)%2?1:-1;i.push(o+d*b-p*s*u,7,-(c+p*b+d*s*u))}r=(r-f)%34,r<0&&(r+=34)}}let e=new ot;e.setAttribute("position",new We(i,3)),yt.street=new ns({size:26,map:Qd,color:16762489,transparent:!0,opacity:0,depthWrite:!1,blending:Vi}),lh=new js(e,yt.street),lh.frustumCulled=!1,On.add(lh)}function Bd(i,e){let t=new Map,n=[],s=(a,o)=>Math.round(a)*1e5+Math.round(o),r=(a,o)=>{let c=s(a,o),l=t.get(c);return l||t.set(c,l=[]),l};for(let a of i){if(!e(a))continue;let o=a.pts,c=o.length/2,l=new Float32Array(c);for(let f=1;f<c;f++)l[f]=l[f-1]+Math.hypot(o[f*2]-o[f*2-2],o[f*2+1]-o[f*2-1]);if(l[c-1]<1)continue;let h={pts:o,cum:l,len:l[c-1],cls:a.cls,w:[22,20,16,12,9,6,4.5][a.cls]??7};h.n0=r(o[0],o[1]),h.n1=r(o[c*2-2],o[c*2-1]),h.n0.push(h),h.n1.push(h),n.push(h)}return{edges:n,nodes:t}}function E_(i,e,t){let n=i.cum,s=i.pts,r=0,a=n.length-1;for(;a-r>1;){let l=r+a>>1;n[l]<=e?r=l:a=l}let o=n[a]-n[r]||1,c=Ot((e-n[r])/o,0,1);return t[0]=s[r*2]+(s[a*2]-s[r*2])*c,t[1]=s[r*2+1]+(s[a*2+1]-s[r*2+1])*c,t[2]=(s[a*2]-s[r*2])/o,t[3]=(s[a*2+1]-s[r*2+1])/o,t}var gh=[9,8,7,5,3,1,.4];function ep(i,e,t){let n=e.filter(a=>a!==i);if(!n.length)return i;if(t){let a=n.filter(o=>o.cls<=4);a.length&&(n=a)}let s=0;for(let a of n)s+=gh[a.cls];let r=Rt()*s;for(let a of n)if(r-=gh[a.cls],r<=0)return a;return n[0]}function Xi(i,e,t,n=0,s=0){return new mn(t,e,i).translate(s,n+e/2,0)}var ch=1.5,tp={car:{geo:()=>$e([Xi(1.8,1,4.4,.3),Xi(1.6,.7,2.3,1.3,-.2)]),n:1400,speed:[11,16],colors:["#e9ecef","#22262b","#9aa3ab","#c0392b","#2e86de","#f1f2f6","#7f8c8d","#1f3a5f","#3a9ad9","#111"]},moto:{geo:()=>$e([Xi(.5,.7,1.9,.3),Xi(.5,.9,.5,1,-.1)]),n:2200,speed:[12,18],colors:["#2fa84f","#2fa84f","#1d1d1d","#c0392b","#e9c46a","#3a6ea5","#00aa13"]},bajaj:{geo:()=>Xi(1.4,1.7,2.6,.3),n:120,speed:[8,10],colors:["#e67e22","#2e86de"]},angkot:{geo:()=>Xi(1.7,1.8,4.2,.3),n:160,speed:[9,12],colors:["#2a9fd6","#e8c21c","#d8452f","#3aa55b"]},bus:{geo:()=>$e([Xi(2.6,2.7,12,.4),Xi(2.62,.9,11.6,1.9)]),n:90,speed:[9,12],colors:["#2d6cb5","#1f5aa6","#e9762b"],major:!0}},vn={day:"work",weather:"auto",clock:"paused",speed:4,wind:!0,sound:!0,ortho:!1,pointer:!1},np=.6;function A_(){mc=rd(On);let i=Zd.edges,e=a=>{for(let o=0;o<50;o++){let c=i[Rt()*i.length|0];if((!a||c.cls<=4)&&Rt()<gh[c.cls]/9)return c}return i[Rt()*i.length|0]},t=new Ve;for(let[a,o]of Object.entries(tp)){let c=o.geo();c.scale(ch,ch,ch);let l=new In(c,new gn,o.n);l.instanceMatrix.setUsage(Ea),l.frustumCulled=!1;for(let h=0;h<o.n;h++){let f=e(o.major);gr.push({im:l,i:h,e:f,dir:Rt()<.5?1:-1,s:Rt()*f.len,v:o.speed[0]+Rt()*(o.speed[1]-o.speed[0]),major:o.major,type:a}),l.setColorAt(h,t.set(o.colors[Rt()*o.colors.length|0]))}Sh[a]=l,On.add(l)}let n=new Float32Array(gr.length*2*3),s=new Float32Array(gr.length*2*3),r=new ot;r.setAttribute("position",new nt(n,3).setUsage(Ea)),r.setAttribute("color",new nt(s,3));for(let a=0;a<gr.length;a++)s.set([1,.93,.75],a*6),s.set([1,.15,.1],a*6+3);yt.head=new ns({size:9,map:Qd,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:Vi}),_r=new js(r,yt.head),_r.frustumCulled=!1,On.add(_r),bh()}function bh(){for(let[i,e]of Object.entries(tp))Sh[i].count=Math.round(e.n*np*(vn.day==="cfd"?.55:vn.day==="friday"?.83:1))}var Nn=[0,0,0,0],xr=new at,_c=new Xt,ip=new j(1,1,1),sp=new j,wh=new j(0,1,0),rp=1;function R_(i){let e=!ri&&Sc()<1900;mc.reset();let t=_r.geometry.attributes.position.array,n=0;for(let s of gr){if(s.i>=s.im.count)continue;for(s.s+=s.v*rp*i;s.s>s.e.len;){s.s-=s.e.len;let d=s.dir>0?s.e.n1:s.e.n0,p=ep(s.e,d,s.major);p===s.e?s.dir=-s.dir:(s.dir=p.n0===d?1:-1,s.e=p)}let r=s.e,a=s.dir>0?s.s:r.len-s.s;E_(r,a,Nn);let o=Nn[2]*s.dir,c=Nn[3]*s.dir,l=r.w*(s.type==="moto"?.38:.25),h=Nn[0]-c*l,f=Nn[1]+o*l;if(_c.setFromAxisAngle(wh,Math.atan2(c,o)),vn.day==="cfd"&&Math.abs(h+1340)<75&&f<250&&f>-3300){s.im.setMatrixAt(s.i,xr.makeScale(0,0,0));continue}xr.compose(sp.set(h,1.12,-f),_c,ip),(!e||Math.hypot(h-xt.target.x,f+xt.target.z)>850||!mc.draw(s,xr))&&s.im.setMatrixAt(s.i,xr),(s.type!=="moto"||s.i&1)&&(t[n++]=h+o*4,t[n++]=1.6,t[n++]=-(f+c*4),t[n++]=h-o*4,t[n++]=1.6,t[n++]=-(f-c*4))}mc.commit(),_r.geometry.setDrawRange(0,n/3),_r.geometry.attributes.position.needsUpdate=!0;for(let s of Object.values(Sh))s.instanceMatrix.needsUpdate=!0}var xh=20.25,vc=8;function C_(){if(!xc.edges.length)return;let i=ad(On);for(let e=0;e<10;e++){let n={cars:Array.from({length:vc},(s,r)=>i(e,r,vc)),path:[],cum:[0],S:0,v:14+Rt()*6};ap(n),$d.push(n)}}function ap(i){let e=xc.edges[Rt()*xc.edges.length|0];i.path=[],i.cum=[0],i.S=xh*vc,i.last=e,i.end=Rt()<.5?1:0,op(i,e,i.end===1)}function op(i,e,t){let n=e.pts,s=n.length/2;for(let r=0;r<s;r++){let a=t?r:s-1-r,o=n[a*2],c=n[a*2+1];if(i.path.length){let[l,h]=i.path[i.path.length-1],f=Math.hypot(o-l,c-h);if(f<.01)continue;i.cum.push(i.cum[i.cum.length-1]+f)}i.path.push([o,c])}i.last=e,i.endNode=t?e.n1:e.n0}function P_(i,e,t){let n=i.cum;e=Ot(e,0,n[n.length-1]);let s=0,r=n.length-1;for(;r-s>1;){let d=s+r>>1;n[d]<=e?s=d:r=d}let[a,o]=i.path[s],[c,l]=i.path[r],h=n[r]-n[s]||1,f=(e-n[s])/h;t[0]=a+(c-a)*f,t[1]=o+(l-o)*f,t[2]=(c-a)/h,t[3]=(l-o)/h}function I_(i){for(let e of $d){e.S+=e.v*i;let t=0;for(;e.S+50>e.cum[e.cum.length-1]&&t++<20;){let n=ep(e.last,e.endNode,!1);if(n===e.last){ap(e);break}op(e,n,n.n0===e.endNode)}if(e.path.length>400){let s=e.cum[200];e.path=e.path.slice(200),e.cum=e.cum.slice(200).map(r=>r-s),e.S-=s}for(let n=0;n<vc;n++){P_(e,e.S-n*xh-xh/2,Nn),_c.setFromAxisAngle(wh,Math.atan2(Nn[3],Nn[2])),xr.compose(sp.set(Nn[0],dc(Nn[0],Nn[1]),-Nn[1]),_c,ip);let{mesh:s,index:r}=e.cars[n];s.setMatrixAt(r,xr),s.instanceMatrix.needsUpdate=!0}}}var yc=5e3;function D_(){let i=new ot,e=new Float32Array(yc*6);i.setAttribute("position",new nt(e,3).setUsage(Ea)),si=new Hr(i,new Xs({color:13622506,transparent:!0,opacity:.45})),si.frustumCulled=!1,si.visible=!1,si.userData.d=Array.from({length:yc},()=>[Rt(),Rt(),Rt()]),Kn.add(si)}function L_(i){let e=Sc(),t=Ot(e*.7,150,5e3),n=t*1.2,s=t*.035,r=si.geometry.attributes.position.array,a=xt.target;si.userData.d.forEach(([o,c,l],h)=>{let f=a.x+(o-.5)*2*t,d=a.z+(c-.5)*2*t,p=n-(i*(n*.9)*(.8+l*.4)+l*n)%n;r.set([f,p,d,f-s*.15*cn.uWind.value,p-s,d],h*6)}),si.geometry.attributes.position.needsUpdate=!0}var hc=[[0,"#060a1c","#141a3a"],[4.6,"#070b20","#1a2046"],[5.4,"#2a2f5e","#c9826a"],[6.2,"#6f9bd0","#f6c08a"],[7.5,"#6aaee6","#d4ecfa"],[15.5,"#5fa5e0","#d7edfa"],[17.3,"#5476b0","#f5b27a"],[18.1,"#3a3d73","#e0785a"],[18.9,"#141a3e","#3b3360"],[20,"#060a1c","#141a3a"],[24,"#060a1c","#141a3a"]],F_=new Ve,N_=new Ve;function U_(i){let e=0;for(;e<hc.length-2&&hc[e+1][0]<=i;)e++;let[t,n,s]=hc[e],[r,a,o]=hc[e+1],c=(i-t)/(r-t);return[F_.set(n).lerp(N_.set(a),c).getHexString(),new Ve(s).lerp(new Ve(o),c)]}var O_=i=>i<5?1:i<6.4?1-(i-5)/1.4:i<17.6?0:i<19?(i-17.6)/1.4:1,k_=[[4,"Dini hari"],[5.5,"Subuh"],[10,"Pagi"],[15,"Siang"],[18,"Sore"],[24,"Malam"]],B_=i=>k_.find(([e])=>i<e)[1],Un=461,wi=!1,gc=!0,uc=!0,bc=-99,Mc=null;function z_(){let i=Un/60,e=O_(i),t=1-e;if(Ba.uNight.value=e,Ba.uHour.value=i,Ba.uWet.value=wi?1:0,Math.abs(Un-bc)>.5){bc=Un;let[c,l]=U_(i);cn.uZenith.value.set("#"+c),cn.uHorizon.value.copy(l),Kn.fog.color.copy(l)}let n=(i-6)/12*Math.PI,s=Math.sin(n),r=s>-.05,a=r?new j(Math.cos(n),Math.max(.12,s*1.25),-.26):new j(-.4,.8,.5);Yt.position.copy(xt.target).addScaledVector(a.normalize(),6e3),Yt.target.position.copy(xt.target);let o=Ot(1-s*1.45,0,1);Yt.color.setRGB(1,1-o*.25,1-o*.5),Yt.intensity=r?.8+4.1*Ot(s*2.4,0,1):.22,r||Yt.color.setRGB(.6,.7,1),pr.intensity=.12+.57*t,pr.color.setRGB(.46,.64,1),pr.groundColor.setRGB(.22,.29,.48),cn.uSunDir.value.copy(a),cn.uSunCol.value.copy(Yt.color),cn.uSunAmt.value=r?Ot(s*4,0,1)*(wi?.1:1):0,wi&&(Yt.intensity*=.35,pr.intensity*=.8,cn.uZenith.value.lerp(new Ve("#7d8b99"),.6),cn.uHorizon.value.lerp(new Ve("#a6b0ba"),.5),bc=-99),yt.street.opacity=e*.9,yt.major.emissive.setRGB(.2*e,.12*e,.05*e),yt.minor.emissive.setRGB(.07*e,.05*e,.03*e),yt.head.opacity=Math.min(1,e*1.2+(wi?.3:0))}var lp=[];function H_(){let i=St("labels-layer");for(let[e,t,n]of Ha){let s=document.createElement("button");s.className="tag",s.textContent=e,s.onclick=()=>cp(t.clone().setY(0),n),i.appendChild(s),lp.push([s,t])}}var dr=new j;function G_(i){let e=Ba.uHScale.value,t=[];for(let[n,s]of lp){dr.set(s.x,s.y*e,s.z).project(i);let r=gc&&dr.z<1&&Math.abs(dr.x)<1.1&&Math.abs(dr.y)<1.1,a=(dr.x+1)/2*innerWidth,o=(1-dr.y)/2*innerHeight,c=n.textContent.length*7+20;(a<c/2||a>innerWidth-c/2||o<36||o<80&&(a<330||a>innerWidth-225))&&(r=!1),r&&t.some(l=>Math.abs(l[0]-a)<(l[2]+c)/2&&Math.abs(l[1]-o)<24)&&(r=!1),r&&t.push([a,o,c]),n.style.display=r?"":"none",r&&(n.style.transform=`translate(-50%,-100%) translate(${a}px,${o}px)`)}}var tn=null;function cp(i,e){let t=_t.position.clone().sub(xt.target).normalize();tn={t:0,p0:_t.position.clone(),t0:xt.target.clone(),t1:i,p1:i.clone().addScaledVector(t,e*Si)}}var hp,up;function V_(){St("time").addEventListener("input",e=>{Un=+e.target.value}),hp=Ad(vn),St("days").addEventListener("click",bh),St("real").onclick=()=>{let e=St("real").classList.toggle("on");_s=!e,St("tilt").classList.toggle("on",_s),_t.fov=e?29:vh,b_()};for(let[e,t,n]of[["left",-.32,1],["right",.32,1],["plus",0,.72],["minus",0,1.39]])St(e).onclick=()=>{tn=null;let s=_t.position.clone().sub(xt.target);_t.position.copy(xt.target).add(s.applyAxisAngle(wh,t).multiplyScalar(n))};St("density").addEventListener("input",e=>{np=e.target.value/100,bh()}),St("hscale").addEventListener("input",e=>{Ba.uHScale.value=+e.target.value,On.scale.y=+e.target.value,St("hval").textContent=(+e.target.value).toFixed(1)+"\xD7",Mc=null}),St("labels").onclick=e=>{gc=!gc,e.currentTarget.classList.toggle("on",gc)},St("shadow").onclick=e=>{uc=!uc,Yt.castShadow=uc,nn.shadowMap.needsUpdate=!0,Kn.traverse(t=>t.material&&(t.material.needsUpdate=!0)),e.currentTarget.classList.toggle("on",uc)},St("eco").onclick=e=>{ri=!ri,jd(),Mh();for(let t of yt.forests)t.count=Math.ceil(t.userData.full*(ri?.28:1));e.currentTarget.classList.toggle("on",ri)},St("tilt").onclick=e=>{_s=!_s,e.currentTarget.classList.toggle("on",_s)};function i({pos:e,tgt:t}){tn={t:0,p0:_t.position.clone(),t0:xt.target.clone(),t1:t,p1:e}}St("home").onclick=()=>i(fh()),St("hi").onclick=()=>i(Od()),St("overview").onclick=()=>i(kd()),St("region").onchange=e=>{let t=e.target.value;if(t){if(t==="all")i(Ga(-18900,-43500,144e3,0,78,0,!1));else if(t==="main")i(kd());else if(t==="hi")i(Od());else if(t==="pusat")i(fh());else{let[n,s,r]=x_[t],a=br(n,s);i(Ga(a.x,a.z,r,31,41))}e.target.value=""}},xt.addEventListener("start",()=>{tn=null}),up=Rd({land:za.land,roads:pt.roads},Ha,xt,vn,e=>(Gd-e.z/Wd).toFixed(5)+"\xB0  "+(Hd+e.x/Vd).toFixed(5)+"\xB0",e=>cp(e,Math.min(2400,Sc()))),_h.addEventListener("dblclick",()=>St("home").onclick())}var W_=St("fps"),zd=performance.now(),hh=0,fc=0;function q_(){let i=Sc(),e=Ot(i*.56*Math.max(1,_t.aspect/1.55),260,7e3),t=[Math.round(xt.target.x/(e*.1)),Math.round(xt.target.z/(e*.1)),Math.round(Math.log(e)*8),Math.round(Un/4),Yt.castShadow,On.scale.y].join();if(t===Mc)return;Mc=t;let n=Yt.shadow.camera;n.left=-e,n.right=e,n.top=e,n.bottom=-e,n.near=100,n.far=14e3,n.updateProjectionMatrix(),nn.shadowMap.needsUpdate=!0}function fp(i){requestAnimationFrame(fp);let e=i-zd;if(ri&&e<31)return;zd=i;let t=Math.min(e/1e3,.1);vn.clock==="live"&&(Un=(Date.now()/6e4+420)%1440),vn.clock==="play"&&(Un=(Un+vn.speed*t)%1440);let n=vn.weather==="auto"?Un>=840&&Un<970?"rain":"sun":vn.weather;hp(n);let s=n==="storm";if(wi!==(n!=="sun")&&(bc=-99),wi=si.visible=n!=="sun",rp=s?.32:wi?.55:1,si.geometry.setDrawRange(0,s?yc*2:yc),cn.uWind.value=vn.wind?s?3:1:0,tn){tn.t=Math.min(1,tn.t+t/1.6);let h=tn.t*tn.t*(3-2*tn.t);xt.target.lerpVectors(tn.t0,tn.t1,h),_t.position.lerpVectors(tn.p0,tn.p1,h),tn.t>=1&&(tn=null)}xt.update();let r=_t.position.distanceTo(xt.target);_t.near=Math.max(3,r*.19),_t.far=r*6+2e4,_t.updateProjectionMatrix(),Kn.fog.near=r*1.4+2e3,Kn.fog.far=r*4+16e3,z_(),s&&(Yt.intensity*=.32,pr.intensity*=.56),R_(t),I_(t),wi&&L_(i/(s?580:1e3)),q_(),cn.uTime.value=i/1e3,dh.position.copy(_t.position),dh.scale.setScalar(_t.far*.9);let a=r*2*Math.tan(Tt.degToRad(_t.fov/2)),o=vn.ortho?Fn:_t;vn.ortho&&(Fn.position.copy(_t.position),Fn.quaternion.copy(_t.quaternion),Fn.top=a/2,Fn.bottom=-Fn.top,Fn.right=Fn.top*_t.aspect,Fn.left=-Fn.right,Fn.far=_t.far,Fn.updateProjectionMatrix()),Jd(xt.target,a,ri),mr.update(xt.target,a,ri),Kd.camera=o;let c=cn.uNight.value;!ri&&(_s||c>.05)?(ph.enabled=c>.05,ph.strength=.5*c,yh.uniforms.uAmt.value=_s?1-Tt.smoothstep(a,4e3,32e3):0,vs.render()):nn.render(Kn,o),up(o,a),G_(o);let l=Math.floor(Un);St("clock").textContent=String(l/60|0).padStart(2,"0")+":"+String(l%60).padStart(2,"0"),St("phase").textContent=s?"Badai":wi?"Hujan":B_(Un/60),(vn.clock!=="paused"||+St("time").value!==l)&&(St("time").value=l),hh++,fc+=e,fc>500&&(W_.textContent=Math.round(hh*1e3/fc)+" fps",hh=0,fc=0)}v_().then(()=>{H_(),V_();let i=pt.roads.length-mr.roads.length+za.tiles.reduce((e,t)=>e+t.roads.filter(([n])=>n<7).length,0);St("stats").textContent=`${mh.toLocaleString("id-ID")} gedung \xB7 ${i.toLocaleString("id-ID")} ruas jalan \xB7 ${gr.length.toLocaleString("id-ID")} kendaraan`,St("loading").classList.add("done"),requestAnimationFrame(fp)}).catch(i=>{console.error(i),ji("Gagal: "+i.message)});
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
