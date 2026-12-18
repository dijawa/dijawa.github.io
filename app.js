var mf=Object.defineProperty;var B1=(i,e,t)=>e in i?mf(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var O1=(i,e)=>{for(var t in e)mf(i,t,{get:e[t],enumerable:!0})};var as=(i,e,t)=>B1(i,typeof e!="symbol"?e+"":e,t);var ii={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},gi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},id=0,vh=1,sd=2;var Ys=1,rd=2,qr=3,Ms=0,bn=1,Ln=2,Ki=0,Xr=1,Ji=2,_h=3,yh=4,ad=5;var Ks=100,od=101,cd=102,ld=103,hd=104,ud=200,fd=201,dd=202,pd=203,Mh=204,Sh=205,md=206,gd=207,bd=208,xd=209,vd=210,_d=211,yd=212,Md=213,Sd=214,Cc=0,Pc=1,Ic=2,Pr=3,Lc=4,Dc=5,Fc=6,Nc=7,ul=0,wd=1,Ed=2,Ai=0,so=1,ro=2,ao=3,oo=4,co=5,Js=6,lo=7;var wh=300,Zs=301,jr=302,fl=303,dl=304,ds=1e3,jn=1001,Uc=1002,Vt=1003,Td=1004;var ho=1005;var kt=1006,pl=1007;var Dn=1008;var Hn=1009,Eh=1010,Th=1011,Yr=1012,ml=1013,bi=1014,si=1015,tn=1016,gl=1017,bl=1018,$s=1020,Ah=35902,Rh=35899,Ch=1021,Ph=1022,Jt=1023,Wi=1026,Zi=1027,Qs=1028,xl=1029,Ss=1030,vl=1031;var _l=1033,uo=33776,fo=33777,po=33778,mo=33779,yl=35840,Ml=35841,Sl=35842,wl=35843,El=36196,Tl=37492,Al=37496,Rl=37488,Cl=37489,go=37490,Pl=37491,Il=37808,Ll=37809,Dl=37810,Fl=37811,Nl=37812,Ul=37813,kl=37814,Bl=37815,Ol=37816,zl=37817,Hl=37818,Gl=37819,Vl=37820,Wl=37821,ql=36492,Xl=36494,jl=36495,Yl=36283,Kl=36284,bo=36285,Jl=36286;var Ta=2300,kc=2301,Tc=2302,oh=2303,ch=2400,lh=2401,hh=2402;var Ad=3200,xo=3201;var vo=0,Rd=1,Gn="",Ut="srgb",Aa="srgb-linear",Ra="linear",_t="srgb";var Ac=7680;var Cd=519,Pd=512,Id=513,Ld=514,Ih=515,Dd=516,Fd=517,Lh=518,Dh=519,Nd=35044,xi=35048;var Fh="300 es",ti=2e3,Ir=2001;function z1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function H1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ud(){let i=Lr("canvas");return i.style.display="block",i}var gf={},Dr=null;function Nh(...i){let e="THREE."+i.shift();Dr?Dr("log",e,...i):console.log(e,...i)}function kd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=kd(i);let e="THREE."+i.shift();if(Dr)Dr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=kd(i);let e="THREE."+i.shift();if(Dr)Dr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ya(...i){let e=i.join(" ");e in gf||(gf[e]=!0,Ze(...i))}function Bd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Od={[Cc]:Cc,[Ic]:Fc,[Lc]:Lc,[Pr]:Dc,[Pc]:Pc,[Fc]:Ic,[Nc]:Nc,[Dc]:Pr},di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bf=1234567,Ma=Math.PI/180,Fr=180/Math.PI;function er(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Uh(i,e){return(i%e+e)%e}function G1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function V1(i,e,t){return i!==e?(t-i)/(e-i):0}function Sa(i,e,t){return(1-t)*i+t*e}function W1(i,e,t,n){return Sa(i,e,1-Math.exp(-t*n))}function q1(i,e=1){return e-Math.abs(Uh(i,e*2)-e)}function X1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function j1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Y1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function K1(i,e){return i+Math.random()*(e-i)}function J1(i){return i*(.5-Math.random())}function Z1(i){i!==void 0&&(bf=i);let e=bf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $1(i){return i*Ma}function Q1(i){return i*Fr}function eg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function tg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ng(i,e,t,n,s){let r=Math.cos,a=Math.sin,c=r(t/2),l=a(t/2),o=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),p=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(c*h,l*f,l*p,c*o);break;case"YZY":i.set(l*p,c*h,l*f,c*o);break;case"ZXZ":i.set(l*f,l*p,c*h,c*o);break;case"XZX":i.set(c*h,l*m,l*d,c*o);break;case"YXY":i.set(l*d,c*h,l*m,c*o);break;case"ZYZ":i.set(l*m,l*d,c*h,c*o);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zd(i,e){if(e.constructor===Float32Array)return i;let t=Bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Hd(i,e){if(e.constructor===Float32Array)return i;let t=Bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var bt={DEG2RAD:Ma,RAD2DEG:Fr,generateUUID:er,clamp:at,euclideanModulo:Uh,mapLinear:G1,inverseLerp:V1,lerp:Sa,damp:W1,pingpong:q1,smoothstep:X1,smootherstep:j1,randInt:Y1,randFloat:K1,randFloatSpread:J1,seededRandom:Z1,degToRad:$1,radToDeg:Q1,isPowerOfTwo:eg,ceilPowerOfTwo:tg,floorPowerOfTwo:kh,setQuaternionFromProperEuler:ng,normalize:Hd,denormalize:zd},Wh=class Wh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wh.prototype.isVector2=!0;var Pe=Wh,mn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,c){let l=n[s+0],o=n[s+1],h=n[s+2],f=n[s+3],p=r[a+0],d=r[a+1],m=r[a+2],u=r[a+3];if(f!==u||l!==p||o!==d||h!==m){let b=l*p+o*d+h*m+f*u;b<0&&(p=-p,d=-d,m=-m,u=-u,b=-b);let g=1-c;if(b<.9995){let v=Math.acos(b),_=Math.sin(v);g=Math.sin(g*v)/_,c=Math.sin(c*v)/_,l=l*g+p*c,o=o*g+d*c,h=h*g+m*c,f=f*g+u*c}else{l=l*g+p*c,o=o*g+d*c,h=h*g+m*c,f=f*g+u*c;let v=1/Math.sqrt(l*l+o*o+h*h+f*f);l*=v,o*=v,h*=v,f*=v}}e[t]=l,e[t+1]=o,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let c=n[s],l=n[s+1],o=n[s+2],h=n[s+3],f=r[a],p=r[a+1],d=r[a+2],m=r[a+3];return e[t]=c*m+h*f+l*d-o*p,e[t+1]=l*m+h*p+o*f-c*d,e[t+2]=o*m+h*d+c*p-l*f,e[t+3]=h*m-c*f-l*p-o*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,c=Math.cos,l=Math.sin,o=c(n/2),h=c(s/2),f=c(r/2),p=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=p*h*f+o*d*m,this._y=o*d*f-p*h*m,this._z=o*h*m+p*d*f,this._w=o*h*f-p*d*m;break;case"YXZ":this._x=p*h*f+o*d*m,this._y=o*d*f-p*h*m,this._z=o*h*m-p*d*f,this._w=o*h*f+p*d*m;break;case"ZXY":this._x=p*h*f-o*d*m,this._y=o*d*f+p*h*m,this._z=o*h*m+p*d*f,this._w=o*h*f-p*d*m;break;case"ZYX":this._x=p*h*f-o*d*m,this._y=o*d*f+p*h*m,this._z=o*h*m-p*d*f,this._w=o*h*f+p*d*m;break;case"YZX":this._x=p*h*f+o*d*m,this._y=o*d*f+p*h*m,this._z=o*h*m-p*d*f,this._w=o*h*f-p*d*m;break;case"XZY":this._x=p*h*f-o*d*m,this._y=o*d*f-p*h*m,this._z=o*h*m+p*d*f,this._w=o*h*f+p*d*m;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],c=t[5],l=t[9],o=t[2],h=t[6],f=t[10],p=n+c+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-o)*d,this._z=(a-s)*d}else if(n>c&&n>f){let d=2*Math.sqrt(1+n-c-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+o)/d}else if(c>f){let d=2*Math.sqrt(1+c-n-f);this._w=(r-o)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-c);this._w=(a-s)/d,this._x=(r+o)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=t._x,l=t._y,o=t._z,h=t._w;return this._x=n*h+a*c+s*o-r*l,this._y=s*h+a*l+r*c-n*o,this._z=r*h+a*o+n*l-s*c,this._w=a*h-n*c-s*l-r*o,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let l=1-t;if(c<.9995){let o=Math.acos(c),h=Math.sin(o);l=Math.sin(l*o)/h,t=Math.sin(t*o)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qh=class qh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,c=e.z,l=e.w,o=2*(a*s-c*n),h=2*(c*t-r*s),f=2*(r*n-a*t);return this.x=t+l*o+a*f-c*h,this.y=n+l*h+c*o-r*f,this.z=s+l*f+r*h-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,c=t.y,l=t.z;return this.x=s*l-r*c,this.y=r*a-n*l,this.z=n*c-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return k0.copy(this).projectOnVector(e),this.sub(k0)}reflect(e){return this.sub(k0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qh.prototype.isVector3=!0;var V=qh,k0=new V,xf=new mn,Xh=class Xh{constructor(e,t,n,s,r,a,c,l,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,l,o)}set(e,t,n,s,r,a,c,l,o){let h=this.elements;return h[0]=e,h[1]=s,h[2]=c,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[3],l=n[6],o=n[1],h=n[4],f=n[7],p=n[2],d=n[5],m=n[8],u=s[0],b=s[3],g=s[6],v=s[1],_=s[4],x=s[7],S=s[2],E=s[5],y=s[8];return r[0]=a*u+c*v+l*S,r[3]=a*b+c*_+l*E,r[6]=a*g+c*x+l*y,r[1]=o*u+h*v+f*S,r[4]=o*b+h*_+f*E,r[7]=o*g+h*x+f*y,r[2]=p*u+d*v+m*S,r[5]=p*b+d*_+m*E,r[8]=p*g+d*x+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],l=e[6],o=e[7],h=e[8];return t*a*h-t*c*o-n*r*h+n*c*l+s*r*o-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],l=e[6],o=e[7],h=e[8],f=h*a-c*o,p=c*l-h*r,d=o*r-a*l,m=t*f+n*p+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let u=1/m;return e[0]=f*u,e[1]=(s*o-h*n)*u,e[2]=(c*n-s*a)*u,e[3]=p*u,e[4]=(h*t-s*l)*u,e[5]=(s*r-c*t)*u,e[6]=d*u,e[7]=(n*l-o*t)*u,e[8]=(a*t-n*r)*u,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,c){let l=Math.cos(r),o=Math.sin(r);return this.set(n*l,n*o,-n*(l*a+o*c)+a+e,-s*o,s*l,-s*(-o*a+l*c)+c+t,0,0,1),this}scale(e,t){return ya("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(B0.makeScale(e,t)),this}rotate(e){return ya("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(B0.makeRotation(-e)),this}translate(e,t){return ya("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(B0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xh.prototype.isMatrix3=!0;var it=Xh,B0=new it,vf=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_f=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ig(){let i={enabled:!0,workingColorSpace:Aa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?Ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Aa]:{primaries:e,whitePoint:n,transfer:Ra,toXYZ:vf,fromXYZ:_f,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:vf,fromXYZ:_f,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var ut=ig();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pr,Bc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=Lr("canvas")),pr.width=e.width,pr.height=e.height;let s=pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sg=0,Nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=er(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(O0(s[a].image)):r.push(O0(s[a]))}else r=O0(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function O0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var rg=0,z0=new V,Cn=class i extends di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=kt,a=Dn,c=Jt,l=Hn,o=i.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=er(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=c,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(z0).x}get height(){return this.source.getSize(z0).y}get depth(){return this.source.getSize(z0).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ds:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case Uc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ds:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case Uc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=wh;Cn.DEFAULT_ANISOTROPY=1;var jh=class jh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,o=l[0],h=l[4],f=l[8],p=l[1],d=l[5],m=l[9],u=l[2],b=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-u)<.01&&Math.abs(m-b)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+u)<.1&&Math.abs(m+b)<.1&&Math.abs(o+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(o+1)/2,x=(d+1)/2,S=(g+1)/2,E=(h+p)/4,y=(f+u)/4,w=(m+b)/4;return _>x&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=y/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=y/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((b-m)*(b-m)+(f-u)*(f-u)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(b-m)/v,this.y=(f-u)/v,this.z=(p-h)/v,this.w=Math.acos((o+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jh.prototype.isVector4=!0;var Dt=jh,Oc=class extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends Oc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Os=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zc=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var hl=class hl{constructor(e,t,n,s,r,a,c,l,o,h,f,p,d,m,u,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,l,o,h,f,p,d,m,u,b)}set(e,t,n,s,r,a,c,l,o,h,f,p,d,m,u,b){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=c,g[13]=l,g[2]=o,g[6]=h,g[10]=f,g[14]=p,g[3]=d,g[7]=m,g[11]=u,g[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/mr.setFromMatrixColumn(e,0).length(),r=1/mr.setFromMatrixColumn(e,1).length(),a=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),c=Math.sin(n),l=Math.cos(s),o=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=a*h,d=a*f,m=c*h,u=c*f;t[0]=l*h,t[4]=-l*f,t[8]=o,t[1]=d+m*o,t[5]=p-u*o,t[9]=-c*l,t[2]=u-p*o,t[6]=m+d*o,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,d=l*f,m=o*h,u=o*f;t[0]=p+u*c,t[4]=m*c-d,t[8]=a*o,t[1]=a*f,t[5]=a*h,t[9]=-c,t[2]=d*c-m,t[6]=u+p*c,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,d=l*f,m=o*h,u=o*f;t[0]=p-u*c,t[4]=-a*f,t[8]=m+d*c,t[1]=d+m*c,t[5]=a*h,t[9]=u-p*c,t[2]=-a*o,t[6]=c,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,d=a*f,m=c*h,u=c*f;t[0]=l*h,t[4]=m*o-d,t[8]=p*o+u,t[1]=l*f,t[5]=u*o+p,t[9]=d*o-m,t[2]=-o,t[6]=c*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,d=a*o,m=c*l,u=c*o;t[0]=l*h,t[4]=u-p*f,t[8]=m*f+d,t[1]=f,t[5]=a*h,t[9]=-c*h,t[2]=-o*h,t[6]=d*f+m,t[10]=p-u*f}else if(e.order==="XZY"){let p=a*l,d=a*o,m=c*l,u=c*o;t[0]=l*h,t[4]=-f,t[8]=o*h,t[1]=p*f+u,t[5]=a*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=c*h,t[10]=u*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ag,e,og)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),os.crossVectors(n,qn),os.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),os.crossVectors(n,qn)),os.normalize(),Qo.crossVectors(qn,os),s[0]=os.x,s[4]=Qo.x,s[8]=qn.x,s[1]=os.y,s[5]=Qo.y,s[9]=qn.y,s[2]=os.z,s[6]=Qo.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[4],l=n[8],o=n[12],h=n[1],f=n[5],p=n[9],d=n[13],m=n[2],u=n[6],b=n[10],g=n[14],v=n[3],_=n[7],x=n[11],S=n[15],E=s[0],y=s[4],w=s[8],C=s[12],T=s[1],M=s[5],D=s[9],P=s[13],A=s[2],U=s[6],k=s[10],N=s[14],G=s[3],O=s[7],W=s[11],j=s[15];return r[0]=a*E+c*T+l*A+o*G,r[4]=a*y+c*M+l*U+o*O,r[8]=a*w+c*D+l*k+o*W,r[12]=a*C+c*P+l*N+o*j,r[1]=h*E+f*T+p*A+d*G,r[5]=h*y+f*M+p*U+d*O,r[9]=h*w+f*D+p*k+d*W,r[13]=h*C+f*P+p*N+d*j,r[2]=m*E+u*T+b*A+g*G,r[6]=m*y+u*M+b*U+g*O,r[10]=m*w+u*D+b*k+g*W,r[14]=m*C+u*P+b*N+g*j,r[3]=v*E+_*T+x*A+S*G,r[7]=v*y+_*M+x*U+S*O,r[11]=v*w+_*D+x*k+S*W,r[15]=v*C+_*P+x*N+S*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],c=e[5],l=e[9],o=e[13],h=e[2],f=e[6],p=e[10],d=e[14],m=e[3],u=e[7],b=e[11],g=e[15],v=l*d-o*p,_=c*d-o*f,x=c*p-l*f,S=a*d-o*h,E=a*p-l*h,y=a*f-c*h;return t*(u*v-b*_+g*x)-n*(m*v-b*S+g*E)+s*(m*_-u*S+g*y)-r*(m*x-u*E+b*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],c=e[9],l=e[2],o=e[6],h=e[10];return t*(a*h-c*o)-n*(r*h-c*l)+s*(r*o-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],l=e[6],o=e[7],h=e[8],f=e[9],p=e[10],d=e[11],m=e[12],u=e[13],b=e[14],g=e[15],v=t*c-n*a,_=t*l-s*a,x=t*o-r*a,S=n*l-s*c,E=n*o-r*c,y=s*o-r*l,w=h*u-f*m,C=h*b-p*m,T=h*g-d*m,M=f*b-p*u,D=f*g-d*u,P=p*g-d*b,A=v*P-_*D+x*M+S*T-E*C+y*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/A;return e[0]=(c*P-l*D+o*M)*U,e[1]=(s*D-n*P-r*M)*U,e[2]=(u*y-b*E+g*S)*U,e[3]=(p*E-f*y-d*S)*U,e[4]=(l*T-a*P-o*C)*U,e[5]=(t*P-s*T+r*C)*U,e[6]=(b*x-m*y-g*_)*U,e[7]=(h*y-p*x+d*_)*U,e[8]=(a*D-c*T+o*w)*U,e[9]=(n*T-t*D-r*w)*U,e[10]=(m*E-u*x+g*v)*U,e[11]=(f*x-h*E-d*v)*U,e[12]=(c*C-a*M-l*w)*U,e[13]=(t*M-n*C+s*w)*U,e[14]=(u*_-m*S-b*v)*U,e[15]=(h*S-f*_+p*v)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,c=e.y,l=e.z,o=r*a,h=r*c;return this.set(o*a+n,o*c-s*l,o*l+s*c,0,o*c+s*l,h*c+n,h*l-s*a,0,o*l-s*c,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,c=t._z,l=t._w,o=r+r,h=a+a,f=c+c,p=r*o,d=r*h,m=r*f,u=a*h,b=a*f,g=c*f,v=l*o,_=l*h,x=l*f,S=n.x,E=n.y,y=n.z;return s[0]=(1-(u+g))*S,s[1]=(d+x)*S,s[2]=(m-_)*S,s[3]=0,s[4]=(d-x)*E,s[5]=(1-(p+g))*E,s[6]=(b+v)*E,s[7]=0,s[8]=(m+_)*y,s[9]=(b-v)*y,s[10]=(1-(p+u))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=mr.set(s[0],s[1],s[2]).length(),c=mr.set(s[4],s[5],s[6]).length(),l=mr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let o=1/a,h=1/c,f=1/l;return hi.elements[0]*=o,hi.elements[1]*=o,hi.elements[2]*=o,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=f,hi.elements[9]*=f,hi.elements[10]*=f,t.setFromRotationMatrix(hi),n.x=a,n.y=c,n.z=l,this}makePerspective(e,t,n,s,r,a,c=ti,l=!1){let o=this.elements,h=2*r/(t-e),f=2*r/(n-s),p=(t+e)/(t-e),d=(n+s)/(n-s),m,u;if(l)m=r/(a-r),u=a*r/(a-r);else if(c===ti)m=-(a+r)/(a-r),u=-2*a*r/(a-r);else if(c===Ir)m=-a/(a-r),u=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return o[0]=h,o[4]=0,o[8]=p,o[12]=0,o[1]=0,o[5]=f,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=m,o[14]=u,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,s,r,a,c=ti,l=!1){let o=this.elements,h=2/(t-e),f=2/(n-s),p=-(t+e)/(t-e),d=-(n+s)/(n-s),m,u;if(l)m=1/(a-r),u=a/(a-r);else if(c===ti)m=-2/(a-r),u=-(a+r)/(a-r);else if(c===Ir)m=-1/(a-r),u=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return o[0]=h,o[4]=0,o[8]=0,o[12]=p,o[1]=0,o[5]=f,o[9]=0,o[13]=d,o[2]=0,o[6]=0,o[10]=m,o[14]=u,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};hl.prototype.isMatrix4=!0;var et=hl,mr=new V,hi=new et,ag=new V(0,0,0),og=new V(1,1,1),os=new V,Qo=new V,qn=new V,yf=new et,Mf=new mn,Ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],c=s[8],l=s[1],o=s[5],h=s[9],f=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,o),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(l,o)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,o),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mf.setFromEuler(this),this.setFromQuaternion(Mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cg=0,Sf=new V,gr=new mn,Ui=new et,ec=new V,da=new V,lg=new V,hg=new mn,wf=new V(1,0,0),Ef=new V(0,1,0),Tf=new V(0,0,1),Af={type:"added"},ug={type:"removed"},br={type:"childadded",child:null},H0={type:"childremoved",child:null},Yt=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Ei,n=new mn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new it}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(wf,e)}rotateY(e){return this.rotateOnAxis(Ef,e)}rotateZ(e){return this.rotateOnAxis(Tf,e)}translateOnAxis(e,t){return Sf.copy(e).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wf,e)}translateY(e){return this.translateOnAxis(Ef,e)}translateZ(e){return this.translateOnAxis(Tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ec.copy(e):ec.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(da,ec,this.up):Ui.lookAt(ec,da,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(Ui),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Af),br.child=e,this.dispatchEvent(br),br.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ug),H0.child=e,this.dispatchEvent(H0),H0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Af),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,e,lg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let o=0,h=l.length;o<h;o++){let f=l[o];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,o=this.material.length;l<o;l++)c.push(r(e.materials,this.material[l]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];s.animations.push(r(e.animations,l))}}if(t){let c=a(e.geometries),l=a(e.materials),o=a(e.textures),h=a(e.images),f=a(e.shapes),p=a(e.skeletons),d=a(e.animations),m=a(e.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(c){let l=[];for(let o in c){let h=c[o];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new V(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},fg={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,c=this._targetRay,l=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let u of e.hand.values()){let b=t.getJointPose(u,n),g=this._getHandJoint(o,u);b!==null&&(g.matrix.fromArray(b.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=b.radius),g.visible=b!==null}let h=o.joints["index-finger-tip"],f=o.joints["thumb-tip"],p=h.position.distanceTo(f.position),d=.02,m=.005;o.inputState.pinching&&p>d+m?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&p<=d-m&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(fg)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},tc={h:0,s:0,l:0};function G0(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Uh(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=G0(a,r,e+1/3),this.g=G0(a,r,e),this.b=G0(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Gd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return ut.workingToColorSpace(wn.copy(this),e),Math.round(at(wn.r*255,0,255))*65536+Math.round(at(wn.g*255,0,255))*256+Math.round(at(wn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(wn.copy(this),t);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),c=Math.min(n,s,r),l,o,h=(c+a)/2;if(c===a)l=0,o=0;else{let f=a-c;switch(o=h<=.5?f/(a+c):f/(2-a-c),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=o,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=Ut){ut.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,s=wn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(tc);let n=Sa(cs.h,tc.h,t),s=Sa(cs.s,tc.s,t),r=Sa(cs.l,tc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new ze;ze.NAMES=Gd;var Ca=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pa=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new V,ki=new V,V0=new V,Bi=new V,xr=new V,vr=new V,Rf=new V,W0=new V,q0=new V,X0=new V,j0=new Dt,Y0=new Dt,K0=new Dt,fs=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),ki.subVectors(n,t),V0.subVectors(e,t);let a=ui.dot(ui),c=ui.dot(ki),l=ui.dot(V0),o=ki.dot(ki),h=ki.dot(V0),f=a*o-c*c;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(o*l-c*h)*p,m=(a*h-c*l)*p;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,s,r,a,c,l){return this.getBarycoord(e,t,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(a,Bi.y),l.addScaledVector(c,Bi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return j0.setScalar(0),Y0.setScalar(0),K0.setScalar(0),j0.fromBufferAttribute(e,t),Y0.fromBufferAttribute(e,n),K0.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(j0,r.x),a.addScaledVector(Y0,r.y),a.addScaledVector(K0,r.z),a}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),ki.subVectors(e,t),ui.cross(ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ui.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,c;xr.subVectors(s,n),vr.subVectors(r,n),W0.subVectors(e,n);let l=xr.dot(W0),o=vr.dot(W0);if(l<=0&&o<=0)return t.copy(n);q0.subVectors(e,s);let h=xr.dot(q0),f=vr.dot(q0);if(h>=0&&f<=h)return t.copy(s);let p=l*f-h*o;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(xr,a);X0.subVectors(e,r);let d=xr.dot(X0),m=vr.dot(X0);if(m>=0&&d<=m)return t.copy(r);let u=d*o-l*m;if(u<=0&&o>=0&&m<=0)return c=o/(o-m),t.copy(n).addScaledVector(vr,c);let b=h*m-d*f;if(b<=0&&f-h>=0&&d-m>=0)return Rf.subVectors(r,s),c=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(Rf,c);let g=1/(b+u+p);return a=u*g,c=p*g,t.copy(n).addScaledVector(xr,a).addScaledVector(vr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},At=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nc.copy(n.boundingBox)),nc.applyMatrix4(e.matrixWorld),this.union(nc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pa),ic.subVectors(this.max,pa),_r.subVectors(e.a,pa),yr.subVectors(e.b,pa),Mr.subVectors(e.c,pa),ls.subVectors(yr,_r),hs.subVectors(Mr,yr),Ns.subVectors(_r,Mr);let t=[0,-ls.z,ls.y,0,-hs.z,hs.y,0,-Ns.z,Ns.y,ls.z,0,-ls.x,hs.z,0,-hs.x,Ns.z,0,-Ns.x,-ls.y,ls.x,0,-hs.y,hs.x,0,-Ns.y,Ns.x,0];return!J0(t,_r,yr,Mr,ic)||(t=[1,0,0,0,1,0,0,0,1],!J0(t,_r,yr,Mr,ic))?!1:(sc.crossVectors(ls,hs),t=[sc.x,sc.y,sc.z],J0(t,_r,yr,Mr,ic))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new V,new V,new V,new V,new V,new V,new V,new V],fi=new V,nc=new At,_r=new V,yr=new V,Mr=new V,ls=new V,hs=new V,Ns=new V,pa=new V,ic=new V,sc=new V,Us=new V;function J0(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Us.fromArray(i,r);let c=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=e.dot(Us),o=t.dot(Us),h=n.dot(Us);if(Math.max(-Math.max(l,o,h),Math.min(l,o,h))>c)return!1}return!0}var Hi=dg();function dg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let o=l-127;o<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):o<-14?(n[l]=1024>>-o-14,n[l|256]=1024>>-o-14|32768,s[l]=-o-1,s[l|256]=-o-1):o<=15?(n[l]=o+15<<10,n[l|256]=o+15<<10|32768,s[l]=13,s[l|256]=13):o<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),c=new Uint32Array(64);for(let l=1;l<1024;++l){let o=l<<13,h=0;for(;(o&8388608)===0;)o<<=1,h-=8388608;o&=-8388609,h+=947912704,r[l]=o|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(c[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:c}}function pg(i){Math.abs(i)>65504&&Ze("DataUtils.toHalfFloat(): Value out of range."),i=at(i,-65504,65504),Hi.floatView[0]=i;let e=Hi.uint32View[0],t=e>>23&511;return Hi.baseTable[t]+((e&8388607)>>Hi.shiftTable[t])}function mg(i){let e=i>>10;return Hi.uint32View[0]=Hi.mantissaTable[Hi.offsetTable[e]+(i&1023)]+Hi.exponentTable[e],Hi.floatView[0]}var Ia=class{static toHalfFloat(e){return pg(e)}static fromHalfFloat(e){return mg(e)}},jt=new V,rc=new Pe,gg=0,$e=class extends di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nd,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=e!==void 0?Bh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix3(e),this.setXY(t,rc.x,rc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hd(e,this.array)}};var La=class extends $e{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var Da=class extends $e{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fa=class extends $e{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends $e{constructor(e,t,n){super(new Float32Array(e),t,n)}},bg=new At,ma=new V,Z0=new V,ni=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);let t=ma.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ma,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Z0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(Z0)),this.expandByPoint(ma.copy(e.center).sub(Z0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xg=0,ei=new et,$0=new Yt,Sr=new V,Xn=new At,ga=new At,ln=new V,nt=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(z1(e)?Fa:Da)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return $0.lookAt(e),$0.updateMatrix(),this.applyMatrix4($0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new At);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let c=t[r];ga.setFromBufferAttribute(c),this.morphTargetsRelative?(ln.addVectors(Xn.min,ga.min),Xn.expandByPoint(ln),ln.addVectors(Xn.max,ga.max),Xn.expandByPoint(ln)):(Xn.expandByPoint(ga.min),Xn.expandByPoint(ga.max))}Xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let r=0,a=t.length;r<a;r++){let c=t[r],l=this.morphTargetsRelative;for(let o=0,h=c.count;o<h;o++)ln.fromBufferAttribute(c,o),l&&(Sr.fromBufferAttribute(e,o),ln.add(Sr)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],l=[],o=new Uint8Array(n.count);for(let C=0;C<n.count;C++)c[C]=new V,l[C]=new V;let h=new V,f=new V,p=new V,d=new Pe,m=new Pe,u=new Pe,b=new V,g=new V;function v(C,T,M){o[C]=o[T]=o[M]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,T),p.fromBufferAttribute(n,M),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,T),u.fromBufferAttribute(r,M),f.sub(h),p.sub(h),m.sub(d),u.sub(d);let D=1/(m.x*u.y-u.x*m.y);isFinite(D)&&(b.copy(f).multiplyScalar(u.y).addScaledVector(p,-m.y).multiplyScalar(D),g.copy(p).multiplyScalar(m.x).addScaledVector(f,-u.x).multiplyScalar(D),c[C].add(b),c[T].add(b),c[M].add(b),l[C].add(g),l[T].add(g),l[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,T=_.length;C<T;++C){let M=_[C],D=M.start,P=M.count;for(let A=D,U=D+P;A<U;A+=3)v(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let x=new V,S=new V,E=new V,y=new V;function w(C){E.fromBufferAttribute(s,C),y.copy(E);let T=c[C];x.copy(T),x.sub(E.multiplyScalar(E.dot(T))).normalize(),S.crossVectors(y,T);let D=S.dot(l[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,D)}for(let C=0,T=n.count;C<T;++C)o[C]&&w(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $e(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new V,r=new V,a=new V,c=new V,l=new V,o=new V,h=new V,f=new V;if(e)for(let p=0,d=e.count;p<d;p+=3){let m=e.getX(p+0),u=e.getX(p+1),b=e.getX(p+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,u),a.fromBufferAttribute(t,b),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,u),o.fromBufferAttribute(n,b),c.add(h),l.add(h),o.add(h),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(u,l.x,l.y,l.z),n.setXYZ(b,o.x,o.y,o.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(c,l){let o=c.array,h=c.itemSize,f=c.normalized,p=new o.constructor(l.length*h),d=0,m=0;for(let u=0,b=l.length;u<b;u++){c.isInterleavedBufferAttribute?d=l[u]*c.data.stride+c.offset:d=l[u]*h;for(let g=0;g<h;g++)p[m++]=o[d++]}return new $e(p,h,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let l=s[c],o=e(l,n);t.setAttribute(c,o)}let r=this.morphAttributes;for(let c in r){let l=[],o=r[c];for(let h=0,f=o.length;h<f;h++){let p=o[h],d=e(p,n);l.push(d)}t.morphAttributes[c]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,l=a.length;c<l;c++){let o=a[c];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let o in l)l[o]!==void 0&&(e[o]=l[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let o=n[l];e.data.attributes[l]=o.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let o=this.morphAttributes[l],h=[];for(let f=0,p=o.length;f<p;f++){let d=o[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let o in s){let h=s[o];this.setAttribute(o,h.clone(t))}let r=e.morphAttributes;for(let o in r){let h=[],f=r[o];for(let p=0,d=f.length;p<d;p++)h.push(f[p].clone(t));this.morphAttributes[o]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,h=a.length;o<h;o++){let f=a[o];this.addGroup(f.start,f.count,f.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Q0=new V,vg=new V,_g=new it,pn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Q0.subVectors(n,t).cross(vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Q0),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_g.getNormalMatrix(e),s=this.coplanarPoint(Q0).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yg=0,pi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=er(),this.name="",this.type="Material",this.blending=Xr,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=Sh,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ac,this.stencilZFail=Ac,this.stencilZPass=Ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let c in r){let l=r[c];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zi=new V,eh=new V,ac=new V,oc=new V,qi=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){eh.copy(e).add(t).multiplyScalar(.5),ac.copy(t).sub(e).normalize(),oc.copy(this.origin).sub(eh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ac),c=oc.dot(this.direction),l=-oc.dot(ac),o=oc.lengthSq(),h=Math.abs(1-a*a),f,p,d,m;if(h>0)if(f=a*l-c,p=a*c-l,m=r*h,f>=0)if(p>=-m)if(p<=m){let u=1/h;f*=u,p*=u,d=f*(f+a*p+2*c)+p*(a*f+p+2*l)+o}else p=r,f=Math.max(0,-(a*p+c)),d=-f*f+p*(p+2*l)+o;else p=-r,f=Math.max(0,-(a*p+c)),d=-f*f+p*(p+2*l)+o;else p<=-m?(f=Math.max(0,-(-a*r+c)),p=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+o):p<=m?(f=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+o):(f=Math.max(0,-(a*r+c)),p=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+o);else p=a>0?-r:r,f=Math.max(0,-(a*p+c)),d=-f*f+p*(p+2*l)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(eh).addScaledVector(ac,p),d}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=n-a,l=n+a;return l<0?null:c<0?this.at(l,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,c,l,o=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return o>=0?(n=(e.min.x-p.x)*o,s=(e.max.x-p.x)*o):(n=(e.max.x-p.x)*o,s=(e.min.x-p.x)*o),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(c=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(c=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),n>l||c>s)||((c>n||n!==n)&&(n=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,c=this.direction,l=c.x,o=c.y,h=c.z,f=e.x-a.x,p=e.y-a.y,d=e.z-a.z,m=t.x-a.x,u=t.y-a.y,b=t.z-a.z,g=n.x-a.x,v=n.y-a.y,_=n.z-a.z,x=Math.abs(l),S=Math.abs(o),E=Math.abs(h),y,w,C,T,M,D,P,A,U,k,N,G;if(x>=S&&x>=E?(C=l,D=f,U=m,G=g,l>=0?(y=o,w=h,T=p,M=d,P=u,A=b,k=v,N=_):(y=h,w=o,T=d,M=p,P=b,A=u,k=_,N=v)):S>=E?(C=o,D=p,U=u,G=v,o>=0?(y=h,w=l,T=d,M=f,P=b,A=m,k=_,N=g):(y=l,w=h,T=f,M=d,P=m,A=b,k=g,N=_)):(C=h,D=d,U=b,G=_,h>=0?(y=l,w=o,T=f,M=p,P=m,A=u,k=g,N=v):(y=o,w=l,T=p,M=f,P=u,A=m,k=v,N=g)),C===0)return null;let O=y/C,W=w/C,j=1/C,q=T-O*D,Q=M-W*D,K=P-O*U,le=A-W*U,ye=k-O*G,he=N-W*G,ue=ye*le-he*K,R=q*he-Q*ye,Y=K*Q-le*q;if(s){if(ue<0||R<0||Y<0)return null}else if((ue<0||R<0||Y<0)&&(ue>0||R>0||Y>0))return null;let te=ue+R+Y;if(te===0)return null;let pe=j*(ue*D+R*U+Y*G);return(te>0?pe<0:pe>0)?null:this.at(pe/te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cf=new et,ks=new qi,cc=new ni,Pf=new V,lc=new V,hc=new V,uc=new V,th=new V,fc=new V,If=new V,dc=new V,Mt=class extends Yt{constructor(e=new nt,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(r&&c){fc.set(0,0,0);for(let l=0,o=r.length;l<o;l++){let h=c[l],f=r[l];h!==0&&(th.fromBufferAttribute(f,e),a?fc.addScaledVector(th,h):fc.addScaledVector(th.sub(t),h))}t.add(fc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(cc.containsPoint(ks.origin)===!1&&(ks.intersectSphere(cc,Pf)===null||ks.origin.distanceToSquared(Pf)>(e.far-e.near)**2))&&(Cf.copy(r).invert(),ks.copy(e.ray).applyMatrix4(Cf),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,c=r.index,l=r.attributes.position,o=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(c!==null)if(Array.isArray(a))for(let m=0,u=p.length;m<u;m++){let b=p[m],g=a[b.materialIndex],v=Math.max(b.start,d.start),_=Math.min(c.count,Math.min(b.start+b.count,d.start+d.count));for(let x=v,S=_;x<S;x+=3){let E=c.getX(x),y=c.getX(x+1),w=c.getX(x+2);s=pc(this,g,e,n,o,h,f,E,y,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=b.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),u=Math.min(c.count,d.start+d.count);for(let b=m,g=u;b<g;b+=3){let v=c.getX(b),_=c.getX(b+1),x=c.getX(b+2);s=pc(this,a,e,n,o,h,f,v,_,x),s&&(s.faceIndex=Math.floor(b/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,u=p.length;m<u;m++){let b=p[m],g=a[b.materialIndex],v=Math.max(b.start,d.start),_=Math.min(l.count,Math.min(b.start+b.count,d.start+d.count));for(let x=v,S=_;x<S;x+=3){let E=x,y=x+1,w=x+2;s=pc(this,g,e,n,o,h,f,E,y,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=b.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),u=Math.min(l.count,d.start+d.count);for(let b=m,g=u;b<g;b+=3){let v=b,_=b+1,x=b+2;s=pc(this,a,e,n,o,h,f,v,_,x),s&&(s.faceIndex=Math.floor(b/3),t.push(s))}}}};function Mg(i,e,t,n,s,r,a,c){let l;if(e.side===bn?l=n.intersectTriangle(a,r,s,!0,c):l=n.intersectTriangle(s,r,a,e.side===Ms,c),l===null)return null;dc.copy(c),dc.applyMatrix4(i.matrixWorld);let o=t.ray.origin.distanceTo(dc);return o<t.near||o>t.far?null:{distance:o,point:dc.clone(),object:i}}function pc(i,e,t,n,s,r,a,c,l,o){i.getVertexPosition(c,lc),i.getVertexPosition(l,hc),i.getVertexPosition(o,uc);let h=Mg(i,e,t,n,lc,hc,uc,If);if(h){let f=new V;fs.getBarycoord(If,lc,hc,uc,f),s&&(h.uv=fs.getInterpolatedAttribute(s,c,l,o,f,new Pe)),r&&(h.uv1=fs.getInterpolatedAttribute(r,c,l,o,f,new Pe)),a&&(h.normal=fs.getInterpolatedAttribute(a,c,l,o,f,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:c,b:l,c:o,normal:new V,materialIndex:0};fs.getNormal(lc,hc,uc,p.normal),h.face=p,h.barycoord=f}return h}var gn=class extends Cn{constructor(e=null,t=1,n=1,s,r,a,c,l,o=Vt,h=Vt,f,p){super(null,a,c,l,o,h,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ps=class extends $e{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wr=new et,Lf=new et,mc=[],Df=new At,Sg=new et,ba=new Mt,xa=new ni,Wt=class extends Mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new At),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),Df.copy(e.boundingBox).applyMatrix4(wr),this.boundingBox.union(Df)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),xa.copy(e.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(xa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let c=0;c<n.length;c++)n[c]=s[a+c]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(n),e.ray.intersectsSphere(xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wr),Lf.multiplyMatrices(n,wr),ba.matrixWorld=Lf,ba.raycast(e,mc);for(let a=0,c=mc.length;a<c;a++){let l=mc[a];l.instanceId=r,l.object=this,t.push(l)}mc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gn(new Float32Array(s*this.count),s,this.count,Qs,si));let r=this.morphTexture.source.data.data,a=0;for(let o=0;o<n.length;o++)a+=n[o];let c=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=c,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bs=new ni,wg=new Pe(.5,.5),gc=new V,mi=class{constructor(e=new pn,t=new pn,n=new pn,s=new pn,r=new pn,a=new pn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let s=this.planes,r=e.elements,a=r[0],c=r[1],l=r[2],o=r[3],h=r[4],f=r[5],p=r[6],d=r[7],m=r[8],u=r[9],b=r[10],g=r[11],v=r[12],_=r[13],x=r[14],S=r[15];if(s[0].setComponents(o-a,d-h,g-m,S-v).normalize(),s[1].setComponents(o+a,d+h,g+m,S+v).normalize(),s[2].setComponents(o+c,d+f,g+u,S+_).normalize(),s[3].setComponents(o-c,d-f,g-u,S-_).normalize(),n)s[4].setComponents(l,p,b,x).normalize(),s[5].setComponents(o-l,d-p,g-b,S-x).normalize();else if(s[4].setComponents(o-l,d-p,g-b,S-x).normalize(),t===ti)s[5].setComponents(o+l,d+p,g+b,S+x).normalize();else if(t===Ir)s[5].setComponents(l,p,b,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=wg.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(gc.x=s.normal.x>0?e.max.x:e.min.x,gc.y=s.normal.y>0?e.max.y:e.min.y,gc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ff=new et,Hc=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ff.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new mi),n[s].setFromProjectionMatrix(Ff,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new mi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Br=class extends pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gc=new V,Vc=new V,Nf=new et,va=new qi,bc=new ni,nh=new V,Uf=new V,Wc=class extends Yt{constructor(e=new nt,t=new Br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Gc.fromBufferAttribute(t,s-1),Vc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Gc.distanceTo(Vc);e.setAttribute("lineDistance",new He(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(s),bc.radius+=r,e.ray.intersectsSphere(bc)===!1)return;Nf.copy(s).invert(),va.copy(e.ray).applyMatrix4(Nf);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,o=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let u=d,b=m-1;u<b;u+=o){let g=h.getX(u),v=h.getX(u+1),_=xc(this,e,va,l,g,v,u);_&&t.push(_)}if(this.isLineLoop){let u=h.getX(m-1),b=h.getX(d),g=xc(this,e,va,l,u,b,m-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let u=d,b=m-1;u<b;u+=o){let g=xc(this,e,va,l,u,u+1,u);g&&t.push(g)}if(this.isLineLoop){let u=xc(this,e,va,l,m-1,d,m-1);u&&t.push(u)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function xc(i,e,t,n,s,r,a){let c=i.geometry.attributes.position;if(Gc.fromBufferAttribute(c,s),Vc.fromBufferAttribute(c,r),t.distanceSqToSegment(Gc,Vc,nh,Uf)>n)return;nh.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(nh);if(!(o<e.near||o>e.far))return{distance:o,point:Uf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var kf=new V,Bf=new V,Na=class extends Wc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)kf.fromBufferAttribute(t,s),Bf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kf.distanceTo(Bf);e.setAttribute("lineDistance",new He(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ms=class extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Of=new et,uh=new qi,vc=new ni,_c=new V,zs=class extends Yt{constructor(e=new nt,t=new ms){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,e.ray.intersectsSphere(vc)===!1)return;Of.copy(s).invert(),uh.copy(e.ray).applyMatrix4(Of);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,o=n.index,f=n.attributes.position;if(o!==null){let p=Math.max(0,a.start),d=Math.min(o.count,a.start+a.count);for(let m=p,u=d;m<u;m++){let b=o.getX(m);_c.fromBufferAttribute(f,b),zf(_c,b,l,s,e,t,this)}}else{let p=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=p,u=d;m<u;m++)_c.fromBufferAttribute(f,m),zf(_c,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function zf(i,e,t,n,s,r,a){let c=uh.distanceSqToPoint(i);if(c<t){let l=new V;uh.closestPointToPoint(i,l),l.applyMatrix4(n);let o=s.ray.origin.distanceTo(l);if(o<s.near||o>s.far)return;r.push({distance:o,distanceToRay:Math.sqrt(c),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ua=class extends Cn{constructor(e=[],t=Zs,n,s,r,a,c,l,o,h){super(e,t,n,s,r,a,c,l,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hs=class extends Cn{constructor(e,t,n,s,r,a,c,l,o){super(e,t,n,s,r,a,c,l,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends Cn{constructor(e,t,n=bi,s,r,a,c=Vt,l=Vt,o,h=Wi,f=1){if(h!==Wi&&h!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,s,r,a,c,l,h,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ka=class extends Xi{constructor(e,t=bi,n=Zs,s,r,a=Vt,c=Vt,l,o=Wi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,c,l,o),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ba=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$t=class i extends nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],o=[],h=[],f=[],p=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(f,2));function m(u,b,g,v,_,x,S,E,y,w,C){let T=x/y,M=S/w,D=x/2,P=S/2,A=E/2,U=y+1,k=w+1,N=0,G=0,O=new V;for(let W=0;W<k;W++){let j=W*M-P;for(let q=0;q<U;q++){let Q=q*T-D;O[u]=Q*v,O[b]=j*_,O[g]=A,o.push(O.x,O.y,O.z),O[u]=0,O[b]=0,O[g]=E>0?1:-1,h.push(O.x,O.y,O.z),f.push(q/y),f.push(1-W/w),N+=1}}for(let W=0;W<w;W++)for(let j=0;j<y;j++){let q=p+j+U*W,Q=p+j+U*(W+1),K=p+(j+1)+U*(W+1),le=p+(j+1)+U*W;l.push(q,Q,le),l.push(Q,K,le),G+=6}c.addGroup(d,G,C),d+=G,p+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Oa=class i extends nt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],c=[],l=[],o=[],h=t/2,f=Math.PI/2*e,p=t,d=2*f+p,m=n*2+r,u=s+1,b=new V,g=new V;for(let v=0;v<=m;v++){let _=0,x=0,S=0,E=0;if(v<=n){let C=v/n,T=C*Math.PI/2;x=-h-e*Math.cos(T),S=e*Math.sin(T),E=-e*Math.cos(T),_=C*f}else if(v<=n+r){let C=(v-n)/r;x=-h+C*t,S=e,E=0,_=f+C*p}else{let C=(v-n-r)/n,T=C*Math.PI/2;x=h+e*Math.sin(T),S=e*Math.cos(T),E=e*Math.sin(T),_=f+p+C*f}let y=Math.max(0,Math.min(1,_/d)),w=0;v===0?w=.5/s:v===m&&(w=-.5/s);for(let C=0;C<=s;C++){let T=C/s,M=T*Math.PI*2,D=Math.sin(M),P=Math.cos(M);g.x=-S*P,g.y=x,g.z=S*D,c.push(g.x,g.y,g.z),b.set(-S*P,E,S*D),b.normalize(),l.push(b.x,b.y,b.z),o.push(T+w,y)}if(v>0){let C=(v-1)*u;for(let T=0;T<s;T++){let M=C+T,D=C+T+1,P=v*u+T,A=v*u+T+1;a.push(M,D,P),a.push(D,A,P)}}}this.setIndex(a),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},gs=class i extends nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],c=[],l=[],o=new V,h=new Pe;a.push(0,0,0),c.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){let d=n+f/t*s;o.x=e*Math.cos(d),o.y=e*Math.sin(d),a.push(o.x,o.y,o.z),c.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Qt=class i extends nt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:c,thetaLength:l};let o=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],d=[],m=0,u=[],b=n/2,g=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(p,3)),this.setAttribute("uv",new He(d,2));function v(){let x=new V,S=new V,E=0,y=(t-e)/n;for(let w=0;w<=r;w++){let C=[],T=w/r,M=T*(t-e)+e;for(let D=0;D<=s;D++){let P=D/s,A=P*l+c,U=Math.sin(A),k=Math.cos(A);S.x=M*U,S.y=-T*n+b,S.z=M*k,f.push(S.x,S.y,S.z),x.set(U,y,k).normalize(),p.push(x.x,x.y,x.z),d.push(P,1-T),C.push(m++)}u.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let T=u[C][w],M=u[C+1][w],D=u[C+1][w+1],P=u[C][w+1];(e>0||C!==0)&&(h.push(T,M,P),E+=3),(t>0||C!==r-1)&&(h.push(M,D,P),E+=3)}o.addGroup(g,E,0),g+=E}function _(x){let S=m,E=new Pe,y=new V,w=0,C=x===!0?e:t,T=x===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,b*T,0),p.push(0,T,0),d.push(.5,.5),m++;let M=m;for(let D=0;D<=s;D++){let A=D/s*l+c,U=Math.cos(A),k=Math.sin(A);y.x=C*k,y.y=b*T,y.z=C*U,f.push(y.x,y.y,y.z),p.push(0,T,0),E.x=U*.5+.5,E.y=k*.5*T+.5,d.push(E.x,E.y),m++}for(let D=0;D<s;D++){let P=S+D,A=M+D;x===!0?h.push(A,A+1,P):h.push(A+1,A,P),w+=3}o.addGroup(g,w,x===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qc=class i extends nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];c(s),o(n),h(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(v){let _=new V,x=new V,S=new V;for(let E=0;E<t.length;E+=3)d(t[E+0],_),d(t[E+1],x),d(t[E+2],S),l(_,x,S,v)}function l(v,_,x,S){let E=S+1,y=[];for(let w=0;w<=E;w++){y[w]=[];let C=v.clone().lerp(x,w/E),T=_.clone().lerp(x,w/E),M=E-w;for(let D=0;D<=M;D++)D===0&&w===E?y[w][D]=C:y[w][D]=C.clone().lerp(T,D/M)}for(let w=0;w<E;w++)for(let C=0;C<2*(E-w)-1;C++){let T=Math.floor(C/2);C%2===0?(p(y[w][T+1]),p(y[w+1][T]),p(y[w][T])):(p(y[w][T+1]),p(y[w+1][T+1]),p(y[w+1][T]))}}function o(v){let _=new V;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(v),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){let v=new V;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let x=b(v)/2/Math.PI+.5,S=g(v)/Math.PI+.5;a.push(x,1-S)}m(),f()}function f(){for(let v=0;v<a.length;v+=6){let _=a[v+0],x=a[v+2],S=a[v+4],E=Math.max(_,x,S),y=Math.min(_,x,S);E>.9&&y<.1&&(_<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function d(v,_){let x=v*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function m(){let v=new V,_=new V,x=new V,S=new V,E=new Pe,y=new Pe,w=new Pe;for(let C=0,T=0;C<r.length;C+=9,T+=6){v.set(r[C+0],r[C+1],r[C+2]),_.set(r[C+3],r[C+4],r[C+5]),x.set(r[C+6],r[C+7],r[C+8]),E.set(a[T+0],a[T+1]),y.set(a[T+2],a[T+3]),w.set(a[T+4],a[T+5]),S.copy(v).add(_).add(x).divideScalar(3);let M=b(S);u(E,T+0,v,M),u(y,T+2,_,M),u(w,T+4,x,M)}}function u(v,_,x,S){S<0&&v.x===1&&(a[_]=v.x-1),x.x===0&&x.z===0&&(a[_]=S/2/Math.PI+.5)}function b(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let c=0,l=r-1,o;for(;c<=l;)if(s=Math.floor(c+(l-c)/2),o=n[s]-a,o<0)c=s+1;else if(o>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,d=(a-h)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),c=this.getPoint(r),l=t||(a.isVector2?new Pe:new V);return l.copy(c).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],a=[],c=new V,l=new et;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new V)}r[0]=new V,a[0]=new V;let o=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=o&&(o=h,n.set(1,0,0)),f<=o&&(o=f,n.set(0,1,0)),p<=o&&n.set(0,0,1),c.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],c),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),c.crossVectors(s[d-1],s[d]),c.length()>Number.EPSILON){c.normalize();let m=Math.acos(at(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(c,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(at(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(c.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},bs=class extends Yn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,c=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=c,this.aRotation=l}getPoint(e,t=new Pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let c=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(c),o=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,d=o-this.aY;l=p*h-d*f+this.aX,o=p*f+d*h+this.aY}return n.set(l,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xc=class extends bs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oh(){let i=0,e=0,t=0,n=0;function s(r,a,c,l){i=r,e=c,t=-3*r+3*a-2*c-l,n=2*r-2*a+c+l}return{initCatmullRom:function(r,a,c,l,o){s(a,c,o*(c-r),o*(l-a))},initNonuniformCatmullRom:function(r,a,c,l,o,h,f){let p=(a-r)/o-(c-r)/(o+h)+(c-a)/h,d=(c-a)/h-(l-a)/(h+f)+(l-c)/f;p*=h,d*=h,s(a,c,p,d)},calc:function(r){let a=r*r,c=a*r;return i+e*r+t*a+n*c}}}var Hf=new V,Gf=new V,ih=new Oh,sh=new Oh,rh=new Oh,jc=class extends Yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,c=Math.floor(a),l=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:l===0&&c===r-1&&(c=r-2,l=1);let o,h;this.closed||c>0?o=s[(c-1)%r]:(Gf.subVectors(s[0],s[1]).add(s[0]),o=Gf);let f=s[c%r],p=s[(c+1)%r];if(this.closed||c+2<r?h=s[(c+2)%r]:(Hf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(f),d),u=Math.pow(f.distanceToSquared(p),d),b=Math.pow(p.distanceToSquared(h),d);u<1e-4&&(u=1),m<1e-4&&(m=u),b<1e-4&&(b=u),ih.initNonuniformCatmullRom(o.x,f.x,p.x,h.x,m,u,b),sh.initNonuniformCatmullRom(o.y,f.y,p.y,h.y,m,u,b),rh.initNonuniformCatmullRom(o.z,f.z,p.z,h.z,m,u,b)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(o.x,f.x,p.x,h.x,this.tension),sh.initCatmullRom(o.y,f.y,p.y,h.y,this.tension),rh.initCatmullRom(o.z,f.z,p.z,h.z,this.tension));return n.set(ih.calc(l),sh.calc(l),rh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,c=i*i,l=i*c;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*c+r*i+t}function Eg(i,e){let t=1-i;return t*t*e}function Tg(i,e){return 2*(1-i)*i*e}function Ag(i,e){return i*i*e}function wa(i,e,t,n){return Eg(i,e)+Tg(i,t)+Ag(i,n)}function Rg(i,e){let t=1-i;return t*t*t*e}function Cg(i,e){let t=1-i;return 3*t*t*i*e}function Pg(i,e){return 3*(1-i)*i*i*e}function Ig(i,e){return i*i*i*e}function Ea(i,e,t,n,s){return Rg(i,e)+Cg(i,t)+Pg(i,n)+Ig(i,s)}var za=class extends Yn{constructor(e=new Pe,t=new Pe,n=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(Ea(e,s.x,r.x,a.x,c.x),Ea(e,s.y,r.y,a.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yc=class extends Yn{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(Ea(e,s.x,r.x,a.x,c.x),Ea(e,s.y,r.y,a.y,c.y),Ea(e,s.z,r.z,a.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ha=class extends Yn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kc=class extends Yn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends Yn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(wa(e,s.x,r.x,a.x),wa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gs=class extends Yn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(wa(e,s.x,r.x,a.x),wa(e,s.y,r.y,a.y),wa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),c=r-a,l=s[a===0?a:a-1],o=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Vf(c,l.x,o.x,h.x,f.x),Vf(c,l.y,o.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},Jc=Object.freeze({__proto__:null,ArcCurve:Xc,CatmullRomCurve3:jc,CubicBezierCurve:za,CubicBezierCurve3:Yc,EllipseCurve:bs,LineCurve:Ha,LineCurve3:Kc,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:Gs,SplineCurve:Va}),Zc=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,c=this.curves[r],l=c.getLength(),o=l===0?0:1-a/l;return c.getPointAt(o,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],c=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(c);for(let o=0;o<l.length;o++){let h=l[o];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Jc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Vs=class extends Zc{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ha(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ga(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let c=new za(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s),new Pe(r,a));return this.curves.push(c),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Va(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+c,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,c,l){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+o,t+h,n,s,r,a,c,l),this}absellipse(e,t,n,s,r,a,c,l){let o=new bs(e,t,n,s,r,a,c,l);if(this.curves.length>0){let f=o.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(o);let h=o.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ti=class extends Vs{constructor(e){super(e),this.uuid=er(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Vs().fromJSON(s))}return this}};function Lg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Vd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let c,l,o;if(n&&(r=kg(i,e,r,t)),i.length>80*t){c=i[0],l=i[1];let h=c,f=l;for(let p=t;p<s;p+=t){let d=i[p],m=i[p+1];d<c&&(c=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}o=Math.max(h-c,f-l),o=o!==0?32767/o:0}return Wa(r,a,t,c,l,o,0),a}function Vd(i,e,t,n,s){let r;if(s===Yg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Wf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Wf(a/n|0,i[a],i[a+1],r);return r&&Or(r,r.next)&&(Xa(r),r=r.next),r}function Ws(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Or(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Xa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Wa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Gg(i,n,s,r);let c=i;for(;i.prev!==i.next;){let l=i.prev,o=i.next;if(r?Fg(i,n,s,r):Dg(i)){e.push(l.i,i.i,o.i),Xa(i),i=o.next,c=o.next;continue}if(i=o,i===c){a?a===1?(i=Ng(Ws(i),e),Wa(i,e,t,n,s,r,2)):a===2&&Ug(i,e,t,n,s,r):Wa(Ws(i),e,t,n,s,r,1);break}}}function Dg(i){let e=i.prev,t=i,n=i.next;if(Ht(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,c=e.y,l=t.y,o=n.y,h=Math.min(s,r,a),f=Math.min(c,l,o),p=Math.max(s,r,a),d=Math.max(c,l,o),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=p&&m.y>=f&&m.y<=d&&_a(s,c,r,l,a,o,m.x,m.y)&&Ht(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Fg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ht(s,r,a)>=0)return!1;let c=s.x,l=r.x,o=a.x,h=s.y,f=r.y,p=a.y,d=Math.min(c,l,o),m=Math.min(h,f,p),u=Math.max(c,l,o),b=Math.max(h,f,p),g=fh(d,m,e,t,n),v=fh(u,b,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=g&&x&&x.z<=v;){if(_.x>=d&&_.x<=u&&_.y>=m&&_.y<=b&&_!==s&&_!==a&&_a(c,h,l,f,o,p,_.x,_.y)&&Ht(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=u&&x.y>=m&&x.y<=b&&x!==s&&x!==a&&_a(c,h,l,f,o,p,x.x,x.y)&&Ht(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=u&&_.y>=m&&_.y<=b&&_!==s&&_!==a&&_a(c,h,l,f,o,p,_.x,_.y)&&Ht(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=u&&x.y>=m&&x.y<=b&&x!==s&&x!==a&&_a(c,h,l,f,o,p,x.x,x.y)&&Ht(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Ng(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Or(n,s)&&qd(n,t,t.next,s)&&qa(n,s)&&qa(s,n)&&(e.push(n.i,t.i,s.i),Xa(t),Xa(t.next),t=i=s),t=t.next}while(t!==i);return Ws(t)}function Ug(i,e,t,n,s,r){let a=i;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&qg(a,c)){let l=Xd(a,c);a=Ws(a,a.next),l=Ws(l,l.next),Wa(a,e,t,n,s,r,0),Wa(l,e,t,n,s,r,0);return}c=c.next}a=a.next}while(a!==i)}function kg(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let c=e[r]*n,l=r<a-1?e[r+1]*n:i.length,o=Vd(i,c,l,n,!1);o===o.next&&(o.steiner=!0),s.push(Wg(o))}s.sort(Bg);for(let r=0;r<s.length;r++)t=Og(s[r],t);return t}function Bg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Og(i,e){let t=zg(i,e);if(!t)return e;let n=Xd(t,i);return Ws(n,n.next),Ws(t,t.next)}function zg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Or(i,t))return t;do{if(Or(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let c=a,l=a.x,o=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Wd(s<o?n:r,s,l,o,s<o?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);qa(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&Hg(a,t)))&&(a=t,h=f)}t=t.next}while(t!==c);return a}function Hg(i,e){return Ht(i.prev,i,e.prev)<0&&Ht(e.next,i,i.next)<0}function Gg(i,e,t,n){let s=i;do s.z===0&&(s.z=fh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vg(s)}function Vg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,c=0;for(let o=0;o<t&&(c++,a=a.nextZ,!!a);o++);let l=t;for(;c>0||l>0&&a;)c!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,c--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function fh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Wg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Wd(i,e,t,n,s,r,a,c){return(s-a)*(e-c)>=(i-a)*(r-c)&&(i-a)*(n-c)>=(t-a)*(e-c)&&(t-a)*(r-c)>=(s-a)*(n-c)}function _a(i,e,t,n,s,r,a,c){return!(i===a&&e===c)&&Wd(i,e,t,n,s,r,a,c)}function qg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Xg(i,e)&&(qa(i,e)&&qa(e,i)&&jg(i,e)&&(Ht(i.prev,i,e.prev)||Ht(i,e.prev,e))||Or(i,e)&&Ht(i.prev,i,i.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Or(i,e){return i.x===e.x&&i.y===e.y}function qd(i,e,t,n){let s=Mc(Ht(i,e,t)),r=Mc(Ht(i,e,n)),a=Mc(Ht(t,n,i)),c=Mc(Ht(t,n,e));return!!(s!==r&&a!==c||s===0&&yc(i,t,e)||r===0&&yc(i,n,e)||a===0&&yc(t,i,n)||c===0&&yc(t,e,n))}function yc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Mc(i){return i>0?1:i<0?-1:0}function Xg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&qd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function qa(i,e){return Ht(i.prev,i,i.next)<0?Ht(i,e,i.next)>=0&&Ht(i,i.prev,e)>=0:Ht(i,e,i.prev)<0||Ht(i,i.next,e)<0}function jg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Xd(i,e){let t=dh(i.i,i.x,i.y),n=dh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Wf(i,e,t,n){let s=dh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ph=class{static triangulate(e,t,n=2){return Lg(e,t,n)}},Gi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];qf(e),Xf(n,e);let a=e.length;t.forEach(qf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Xf(n,t[l]);let c=ph.triangulate(n,s);for(let l=0;l<c.length;l+=3)r.push(c.slice(l,l+3));return r}};function qf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ji=class i extends nt{constructor(e=new Ti([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let c=0,l=e.length;c<l;c++){let o=e[c];a(o)}this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(r,2)),this.computeVertexNormals();function a(c){let l=[],o=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,u=t.bevelOffset!==void 0?t.bevelOffset:0,b=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Kg,_,x=!1,S,E,y,w;if(g){_=g.getSpacedPoints(h),x=!0,p=!1;let se=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,se),E=new V,y=new V,w=new V}p||(b=0,d=0,m=0,u=0);let C=c.extractPoints(o),T=C.shape,M=C.holes;if(!Gi.isClockWise(T)){T=T.reverse();for(let se=0,Ee=M.length;se<Ee;se++){let I=M[se];Gi.isClockWise(I)&&(M[se]=I.reverse())}}function P(se){let I=10000000000000001e-36,ne=se[0];for(let oe=1;oe<=se.length;oe++){let H=oe%se.length,X=se[H],ae=X.x-ne.x,Z=X.y-ne.y,ee=ae*ae+Z*Z,z=Math.max(Math.abs(X.x),Math.abs(X.y),Math.abs(ne.x),Math.abs(ne.y)),be=I*z*z;if(ee<=be){se.splice(H,1),oe--;continue}ne=X}}P(T),M.forEach(P);let A=M.length,U=T;for(let se=0;se<A;se++){let Ee=M[se];T=T.concat(Ee)}function k(se,Ee,I){return Ee||Qe("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(Ee,I)}let N=T.length;function G(se,Ee,I){let ne,oe,H,X=se.x-Ee.x,ae=se.y-Ee.y,Z=I.x-se.x,ee=I.y-se.y,z=X*X+ae*ae,be=X*ee-ae*Z;if(Math.abs(be)>Number.EPSILON){let Se=Math.sqrt(z),Re=Math.sqrt(Z*Z+ee*ee),re=Ee.x-ae/Se,Le=Ee.y+X/Se,Ie=I.x-ee/Re,ve=I.y+Z/Re,F=((Ie-re)*ee-(ve-Le)*Z)/(X*ee-ae*Z);ne=re+X*F-se.x,oe=Le+ae*F-se.y;let L=ne*ne+oe*oe;if(L<=2)return new Pe(ne,oe);H=Math.sqrt(L/2)}else{let Se=!1;X>Number.EPSILON?Z>Number.EPSILON&&(Se=!0):X<-Number.EPSILON?Z<-Number.EPSILON&&(Se=!0):Math.sign(ae)===Math.sign(ee)&&(Se=!0),Se?(ne=-ae,oe=X,H=Math.sqrt(z)):(ne=X,oe=ae,H=Math.sqrt(z/2))}return new Pe(ne/H,oe/H)}let O=[];for(let se=0,Ee=U.length,I=Ee-1,ne=se+1;se<Ee;se++,I++,ne++)I===Ee&&(I=0),ne===Ee&&(ne=0),O[se]=G(U[se],U[I],U[ne]);let W=[],j,q=O.concat();for(let se=0,Ee=A;se<Ee;se++){let I=M[se];j=[];for(let ne=0,oe=I.length,H=oe-1,X=ne+1;ne<oe;ne++,H++,X++)H===oe&&(H=0),X===oe&&(X=0),j[ne]=G(I[ne],I[H],I[X]);W.push(j),q=q.concat(j)}let Q;if(b===0)Q=Gi.triangulateShape(U,M);else{let se=[],Ee=[];for(let I=0;I<b;I++){let ne=I/b,oe=d*Math.cos(ne*Math.PI/2),H=m*Math.sin(ne*Math.PI/2)+u;for(let X=0,ae=U.length;X<ae;X++){let Z=k(U[X],O[X],H);R(Z.x,Z.y,-oe),ne===0&&se.push(Z)}for(let X=0,ae=A;X<ae;X++){let Z=M[X];j=W[X];let ee=[];for(let z=0,be=Z.length;z<be;z++){let Se=k(Z[z],j[z],H);R(Se.x,Se.y,-oe),ne===0&&ee.push(Se)}ne===0&&Ee.push(ee)}}Q=Gi.triangulateShape(se,Ee)}let K=Q.length,le=m+u;for(let se=0;se<N;se++){let Ee=p?k(T[se],q[se],le):T[se];x?(y.copy(S.normals[0]).multiplyScalar(Ee.x),E.copy(S.binormals[0]).multiplyScalar(Ee.y),w.copy(_[0]).add(y).add(E),R(w.x,w.y,w.z)):R(Ee.x,Ee.y,0)}for(let se=1;se<=h;se++)for(let Ee=0;Ee<N;Ee++){let I=p?k(T[Ee],q[Ee],le):T[Ee];x?(y.copy(S.normals[se]).multiplyScalar(I.x),E.copy(S.binormals[se]).multiplyScalar(I.y),w.copy(_[se]).add(y).add(E),R(w.x,w.y,w.z)):R(I.x,I.y,f/h*se)}for(let se=b-1;se>=0;se--){let Ee=se/b,I=d*Math.cos(Ee*Math.PI/2),ne=m*Math.sin(Ee*Math.PI/2)+u;for(let oe=0,H=U.length;oe<H;oe++){let X=k(U[oe],O[oe],ne);R(X.x,X.y,f+I)}for(let oe=0,H=M.length;oe<H;oe++){let X=M[oe];j=W[oe];for(let ae=0,Z=X.length;ae<Z;ae++){let ee=k(X[ae],j[ae],ne);x?R(ee.x,ee.y+_[h-1].y,_[h-1].x+I):R(ee.x,ee.y,f+I)}}}ye(),he();function ye(){let se=s.length/3;if(p){let Ee=0,I=N*Ee;for(let ne=0;ne<K;ne++){let oe=Q[ne];Y(oe[2]+I,oe[1]+I,oe[0]+I)}Ee=h+b*2,I=N*Ee;for(let ne=0;ne<K;ne++){let oe=Q[ne];Y(oe[0]+I,oe[1]+I,oe[2]+I)}}else{for(let Ee=0;Ee<K;Ee++){let I=Q[Ee];Y(I[2],I[1],I[0])}for(let Ee=0;Ee<K;Ee++){let I=Q[Ee];Y(I[0]+N*h,I[1]+N*h,I[2]+N*h)}}n.addGroup(se,s.length/3-se,0)}function he(){let se=s.length/3,Ee=0;ue(U,Ee),Ee+=U.length;for(let I=0,ne=M.length;I<ne;I++){let oe=M[I];ue(oe,Ee),Ee+=oe.length}n.addGroup(se,s.length/3-se,1)}function ue(se,Ee){let I=se.length;for(;--I>=0;){let ne=I,oe=I-1;oe<0&&(oe=se.length-1);for(let H=0,X=h+b*2;H<X;H++){let ae=N*H,Z=N*(H+1),ee=Ee+ne+ae,z=Ee+oe+ae,be=Ee+oe+Z,Se=Ee+ne+Z;te(ee,z,be,Se)}}}function R(se,Ee,I){l.push(se),l.push(Ee),l.push(I)}function Y(se,Ee,I){pe(se),pe(Ee),pe(I);let ne=s.length/3,oe=v.generateTopUV(n,s,ne-3,ne-2,ne-1);Me(oe[0]),Me(oe[1]),Me(oe[2])}function te(se,Ee,I,ne){pe(se),pe(Ee),pe(ne),pe(Ee),pe(I),pe(ne);let oe=s.length/3,H=v.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);Me(H[0]),Me(H[1]),Me(H[3]),Me(H[1]),Me(H[2]),Me(H[3])}function pe(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function Me(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Jg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let c=t[e.shapes[r]];n.push(c)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Jc[s.type]().fromJSON(s)),new i(n,e.options)}},Kg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],c=e[n*3],l=e[n*3+1],o=e[s*3],h=e[s*3+1];return[new Pe(r,a),new Pe(c,l),new Pe(o,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],c=e[t*3+1],l=e[t*3+2],o=e[n*3],h=e[n*3+1],f=e[n*3+2],p=e[s*3],d=e[s*3+1],m=e[s*3+2],u=e[r*3],b=e[r*3+1],g=e[r*3+2];return Math.abs(c-h)<Math.abs(a-o)?[new Pe(a,1-l),new Pe(o,1-f),new Pe(p,1-m),new Pe(u,1-g)]:[new Pe(c,1-l),new Pe(h,1-f),new Pe(d,1-m),new Pe(b,1-g)]}};function Jg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ja=class i extends qc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ya=class i extends nt{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=at(s,0,Math.PI*2);let r=[],a=[],c=[],l=[],o=[],h=1/t,f=new V,p=new Pe,d=new V,m=new V,u=new V,b=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:b=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-b,d.z=g*0,u.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:u.normalize(),l.push(u.x,u.y,u.z);break;default:b=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-b,d.z=g*0,m.copy(d),d.x+=u.x,d.y+=u.y,d.z+=u.z,d.normalize(),l.push(d.x,d.y,d.z),u.copy(m)}for(let v=0;v<=t;v++){let _=n+v*h*s,x=Math.sin(_),S=Math.cos(_);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*x,f.y=e[E].y,f.z=e[E].x*S,a.push(f.x,f.y,f.z),p.x=v/t,p.y=E/(e.length-1),c.push(p.x,p.y);let y=l[3*E+0]*x,w=l[3*E+1],C=l[3*E+0]*S;o.push(y,w,C)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let x=_+v*e.length,S=x,E=x+e.length,y=x+e.length+1,w=x+1;r.push(S,E,w),r.push(y,w,E)}this.setIndex(r),this.setAttribute("position",new He(a,3)),this.setAttribute("uv",new He(c,2)),this.setAttribute("normal",new He(o,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Kn=class i extends nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,c=Math.floor(n),l=Math.floor(s),o=c+1,h=l+1,f=e/c,p=t/l,d=[],m=[],u=[],b=[];for(let g=0;g<h;g++){let v=g*p-a;for(let _=0;_<o;_++){let x=_*f-r;m.push(x,-v,0),u.push(0,0,1),b.push(_/c),b.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<c;v++){let _=v+o*g,x=v+o*(g+1),S=v+1+o*(g+1),E=v+1+o*g;d.push(_,x,E),d.push(x,S,E)}this.setIndex(d),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},zr=class i extends nt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let c=[],l=[],o=[],h=[],f=e,p=(t-e)/s,d=new V,m=new Pe;for(let u=0;u<=s;u++){for(let b=0;b<=n;b++){let g=r+b/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),o.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}f+=p}for(let u=0;u<s;u++){let b=u*(n+1);for(let g=0;g<n;g++){let v=g+b,_=v,x=v+n+1,S=v+n+2,E=v+1;c.push(_,x,E),c.push(x,S,E)}}this.setIndex(c),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(o,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var qs=class i extends nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+c,Math.PI),o=0,h=[],f=new V,p=new V,d=[],m=[],u=[],b=[];for(let g=0;g<=n;g++){let v=[],_=g/n,x=a+_*c,S=e*Math.cos(x),E=Math.sqrt(e*e-S*S),y=0;g===0&&a===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let C=w/t,T=s+C*r;f.x=-E*Math.cos(T),f.y=S,f.z=E*Math.sin(T),m.push(f.x,f.y,f.z),p.copy(f).normalize(),u.push(p.x,p.y,p.z),b.push(C+y,1-_),v.push(o++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let _=h[g][v+1],x=h[g][v],S=h[g+1][v],E=h[g+1][v+1];(g!==0||a>0)&&d.push(_,x,E),(g!==n-1||l<Math.PI)&&d.push(x,S,E)}this.setIndex(d),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hr=class i extends nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:c},n=Math.floor(n),s=Math.floor(s);let l=[],o=[],h=[],f=[],p=new V,d=new V,m=new V;for(let u=0;u<=n;u++){let b=a+u/n*c;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(e+t*Math.cos(b))*Math.cos(v),d.y=(e+t*Math.cos(b))*Math.sin(v),d.z=t*Math.sin(b),o.push(d.x,d.y,d.z),p.x=e*Math.cos(v),p.y=e*Math.sin(v),m.subVectors(d,p).normalize(),h.push(m.x,m.y,m.z),f.push(g/s),f.push(u/n)}}for(let u=1;u<=n;u++)for(let b=1;b<=s;b++){let g=(s+1)*u+b-1,v=(s+1)*(u-1)+b-1,_=(s+1)*(u-1)+b,x=(s+1)*u+b;l.push(g,v,x),l.push(v,_,x)}this.setIndex(l),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ka=class i extends nt{constructor(e=new Gs(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let c=new V,l=new V,o=new Pe,h=new V,f=[],p=[],d=[],m=[];u(),this.setIndex(m),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(p,3)),this.setAttribute("uv",new He(d,2));function u(){for(let _=0;_<t;_++)b(_);b(r===!1?t:0),v(),g()}function b(_){h=e.getPointAt(_/t,h);let x=a.normals[_],S=a.binormals[_];for(let E=0;E<=s;E++){let y=E/s*Math.PI*2,w=Math.sin(y),C=-Math.cos(y);l.x=C*x.x+w*S.x,l.y=C*x.y+w*S.y,l.z=C*x.z+w*S.z,l.normalize(),p.push(l.x,l.y,l.z),c.x=h.x+n*l.x,c.y=h.y+n*l.y,c.z=h.z+n*l.z,f.push(c.x,c.y,c.z)}}function g(){for(let _=1;_<=t;_++)for(let x=1;x<=s;x++){let S=(s+1)*(_-1)+(x-1),E=(s+1)*_+(x-1),y=(s+1)*_+x,w=(s+1)*(_-1)+x;m.push(S,E,w),m.push(E,y,w)}}function v(){for(let _=0;_<=t;_++)for(let x=0;x<=s;x++)o.x=_/t,o.y=x/s,d.push(o.x,o.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Jc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(jf(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(jf(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=tr(i[t]);for(let s in n)e[s]=n[s]}return e}function jf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var $i={clone:tr,merge:En},$g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$g,this.fragmentShader=Qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=Zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Gr=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},In=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var en=class extends pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xs=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$c=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Er(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let c=n+a>>>1;e<t[c]?a=c:n=c+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qc=class extends vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ch,endingEnd:ch}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,c=s[r],l=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case lh:r=e,c=2*t-n;break;case hh:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lh:a=e,l=2*n-t;break;case hh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let o=(n-t)*.5,h=this.valueSize;this._weightPrev=o/(t-c),this._weightNext=o/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=e*c,o=l-c,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),u=m*m,b=u*m,g=-p*b+2*p*u-p*m,v=(1+p)*b+(-1.5-2*p)*u+(-.5+p)*m+1,_=(-1-d)*b+(1.5+d)*u+.5*m,x=d*b-d*u;for(let S=0;S!==c;++S)r[S]=g*a[h+S]+v*a[o+S]+_*a[l+S]+x*a[f+S];return r}},el=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=e*c,o=l-c,h=(n-t)/(s-t),f=1-h;for(let p=0;p!==c;++p)r[p]=a[o+p]*f+a[l+p]*h;return r}},tl=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nl=class extends vs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=e*c,o=l-c,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-t)/(s-t),u=1-m;for(let b=0;b!==c;++b)r[b]=a[o+b]*u+a[l+b]*m;return r}let p=c*2,d=e-1;for(let m=0;m!==c;++m){let u=a[o+m],b=a[l+m],g=d*p+m*2,v=f[g],_=f[g+1],x=e*p+m*2,S=h[x],E=h[x+1],y=t2(n,t,v,S,s);r[m]=jd(y,u,_,E,b)}return r}};function jd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function e2(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function t2(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let c=jd(r,e,t,n,s)-i;if(Math.abs(c)<1e-10)break;let l=e2(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-c/l))}return r}var Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Er(t,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Er(e.times,Array),values:Er(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Sc(e.settings)&&(n.settings={inTangents:Er(e.settings.inTangents,Array),outTangents:Er(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ta:t=this.InterpolantFactoryMethodDiscrete;break;case kc:t=this.InterpolantFactoryMethodLinear;break;case Tc:t=this.InterpolantFactoryMethodSmooth;break;case oh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return kc;case this.InterpolantFactoryMethodSmooth:return Tc;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Sc(this.settings)&&(Yf(this.settings.inTangents,e),Yf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Sc(this.settings)&&(Kf(this.settings.inTangents,e),Kf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==r;c++){let l=n[c];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,c,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,c,l,a),e=!1;break}a=l}if(s!==void 0&&H1(s))for(let c=0,l=s.length;c!==l;++c){let o=s[c];if(isNaN(o)){Qe("KeyframeTrack: Value is not a valid number.",this,c,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Tc,r=e.length-1,a=1;for(let c=1;c<r;++c){let l=!1,o=e[c],h=e[c+1];if(o!==h&&(c!==1||o!==e[0]))if(s)l=!0;else{let f=c*n,p=f-n,d=f+n;for(let m=0;m!==n;++m){let u=t[f+m];if(u!==t[p+m]||u!==t[d+m]){l=!0;break}}}if(l){if(c!==a){e[a]=e[c];let f=c*n,p=a*n;for(let d=0;d!==n;++d)t[p+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let c=r*n,l=a*n,o=0;o!==n;++o)t[l+o]=t[c+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Kf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=kc;var _s=class extends Jn{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Ta;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};il.prototype.ValueTypeName="color";var sl=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};sl.prototype.ValueTypeName="number";var rl=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=(n-t)/(s-t),o=e*c;for(let h=o+c;o!==h;o+=4)mn.slerpFlat(r,0,a,o-c,a,o,l);return r}},Ja=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Jn{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Ta;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};al.prototype.ValueTypeName="vector";var Rc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Jf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Jf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Jf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ol=class{constructor(e,t,n){let s=this,r=!1,a=0,c=0,l,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){c++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,c),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return o.push(h,f),this},this.removeHandler=function(h){let f=o.indexOf(h);return f!==-1&&o.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=o.length;f<p;f+=2){let d=o[f],m=o[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yd=new ol,Za=class{constructor(e){this.manager=e!==void 0?e:Yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Za.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=new WeakMap,Xs=class extends Za{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Rc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Tr.get(a);f===void 0&&(f=[],Tr.set(a,f)),f.push({onLoad:t,onError:s})}return a}let c=Lr("img");function l(){h(),t&&t(this);let f=Tr.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onLoad&&d.onLoad(this)}Tr.delete(this),r.manager.itemEnd(e)}function o(f){h(),s&&s(f),Rc.remove(`image:${e}`);let p=Tr.get(this)||[];for(let d=0;d<p.length;d++){let m=p[d];m.onError&&m.onError(f)}Tr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){c.removeEventListener("load",l,!1),c.removeEventListener("error",o,!1)}return c.addEventListener("load",l,!1),c.addEventListener("error",o,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Rc.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var $a=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qa=class extends $a{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ah=new et,Zf=new V,$f=new V,cl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mi,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zf),$f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($f),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ah,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,c=s?s.w/r.y:1,l=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===Ir||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*c,0,.5*c+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*c,0,.5*c+o,0,0,.5,.5,0,0,0,1),t.multiply(ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wc=new V,Ec=new mn,wi=new V,eo=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wc,Ec,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Ec,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(wc,Ec,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Ec,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new V,Qf=new Pe,ed=new Pe,Rn=class extends eo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,Qf,ed),t.subVectors(ed,Qf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ma*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/o,s*=a.width/l,n*=a.height/o}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yi=class extends eo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,c=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,c-=h*this.view.offsetY,l=c-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mh=class extends cl{constructor(){super(new Yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},to=class extends $a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ar=-90,Rr=1,Vr=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Ar,Rr,e,t);s.layers=this.layers,this.add(s);let r=new Rn(Ar,Rr,e,t);r.layers=this.layers,this.add(r);let a=new Rn(Ar,Rr,e,t);a.layers=this.layers,this.add(a);let c=new Rn(Ar,Rr,e,t);c.layers=this.layers,this.add(c);let l=new Rn(Ar,Rr,e,t);l.layers=this.layers,this.add(l);let o=new Rn(Ar,Rr,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,c,l]=t;for(let o of t)this.remove(o);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,l,o,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let u=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;e.isWebGLRenderer===!0?b=e.state.buffers.depth.getReversed():b=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),n.texture.mipmapsAutoUpdate=u,e.setRenderTarget(n,5,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,p,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ll=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},no=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=n2.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function n2(){this._document.hidden===!1&&this.reset()}var Hh="\\[\\]\\.:\\/",i2=new RegExp("["+Hh+"]","g"),Gh="[^"+Hh+"]",s2="[^"+Hh.replace("\\.","")+"]",r2=/((?:WC+[\/:])*)/.source.replace("WC",Gh),a2=/(WCOD+)?/.source.replace("WCOD",s2),o2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),c2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),l2=new RegExp("^"+r2+a2+o2+c2+"$"),h2=["material","materials","bones","map"],gh=class{constructor(e,t,n){let s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(i2,"")}static parseTrackName(e){let t=l2.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);h2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===t||c.uuid===t)return c;let l=n(c.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===o){o=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(o!==void 0){if(e[o]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let a=e[s];if(a===void 0){let o=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=gh;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mM=new Float32Array(1);var td=new et,js=class{constructor(e,t,n=0,s=1/0){this.ray=new qi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return td.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(td),this}intersectObject(e,t=!0,n=[]){return bh(e,this,n,t),n.sort(nd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)bh(e[s],this,n,t);return n.sort(nd),n}};function nd(i,e){return i.distance-e.distance}function bh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,c=r.length;a<c;a++)bh(r[a],e,t,!0)}}var Wr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Yh=class Yh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Yh.prototype.isMatrix2=!0;var xh=Yh;var io=class extends di{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Vh(i,e,t,n){let s=u2(n);switch(t){case Ch:return i*e;case Qs:return i*e/s.components*s.byteLength;case xl:return i*e/s.components*s.byteLength;case Ss:return i*e*2/s.components*s.byteLength;case vl:return i*e*2/s.components*s.byteLength;case Ph:return i*e*3/s.components*s.byteLength;case Jt:return i*e*4/s.components*s.byteLength;case _l:return i*e*4/s.components*s.byteLength;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:case wl:return Math.max(i,16)*Math.max(e,8)/4;case yl:case Sl:return Math.max(i,8)*Math.max(e,8)/2;case El:case Tl:case Rl:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Al:case go:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ql:case Xl:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yl:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bo:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function u2(i){switch(i){case Hn:case Eh:return{byteLength:1,components:1};case Yr:case Th:case tn:return{byteLength:2,components:1};case gl:case bl:return{byteLength:2,components:4};case bi:case ml:case si:return{byteLength:4,components:1};case Ah:case Rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function gp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function x2(i){let e=new WeakMap;function t(c,l){let o=c.array,h=c.usage,f=o.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,o,h),c.onUploadCallback();let d;if(o instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)d=i.HALF_FLOAT;else if(o instanceof Uint16Array)c.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=i.SHORT;else if(o instanceof Uint32Array)d=i.UNSIGNED_INT;else if(o instanceof Int32Array)d=i.INT;else if(o instanceof Int8Array)d=i.BYTE;else if(o instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:p,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,o){let h=l.array,f=l.updateRanges;if(i.bindBuffer(o,c),f.length===0)i.bufferSubData(o,0,h);else{f.sort((d,m)=>d.start-m.start);let p=0;for(let d=1;d<f.length;d++){let m=f[p],u=f[d];u.start<=m.start+m.count+1?m.count=Math.max(m.count,u.start+u.count-m.start):(++p,f[p]=u)}f.length=p+1;for(let d=0,m=f.length;d<m;d++){let u=f[d];i.bufferSubData(o,u.start*h.BYTES_PER_ELEMENT,h,u.start,u.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let o=e.get(c);if(o===void 0)e.set(c,t(c,l));else if(o.version<c.version){if(o.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(o.buffer,c,l),o.version=c.version}}return{get:s,remove:r,update:a}}var v2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_2=`#ifdef USE_ALPHAHASH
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
#endif`,y2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E2=`#ifdef USE_AOMAP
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
#endif`,T2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A2=`#ifdef USE_BATCHING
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
#endif`,R2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,L2=`#ifdef USE_IRIDESCENCE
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
#endif`,D2=`#ifdef USE_BUMPMAP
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
#endif`,F2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,z2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,G2=`#define PI 3.141592653589793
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
} // validated`,V2=`vec3 transformedNormal = objectNormal;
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
#endif`,W2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y2="gl_FragColor = linearToOutputTexel( gl_FragColor );",K2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J2=`#ifdef USE_ENVMAP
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
#endif`,Z2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$2=`#ifdef USE_ENVMAP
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
#endif`,Q2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eb=`#ifdef USE_ENVMAP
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
#endif`,tb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ib=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rb=`#ifdef USE_GRADIENTMAP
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
}`,ab=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ob=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hb=`#ifdef USE_ENVMAP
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
#endif`,ub=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,db=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mb=`PhysicalMaterial material;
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
#endif`,gb=`uniform sampler2D dfgLUT;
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
}`,bb=`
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
#endif`,xb=`#if defined( RE_IndirectDiffuse )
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
#endif`,vb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_b=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ab=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rb=`#if defined( USE_POINTS_UV )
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
#endif`,Cb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ib=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Db=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fb=`#ifdef USE_MORPHTARGETS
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
#endif`,Nb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ub=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ob=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hb=`#ifdef USE_NORMALMAP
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
#endif`,Gb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$b=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ix=`float getShadowMask() {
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
}`,sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rx=`#ifdef USE_SKINNING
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
#endif`,ax=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ux=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vx=`uniform sampler2D t2D;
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform float backgroundBlurriness;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`#include <common>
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
}`,Ex=`#if DEPTH_PACKING == 3200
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
}`,Tx=`#define DISTANCE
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
}`,Ax=`#define DISTANCE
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`uniform float scale;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Fx=`#define LAMBERT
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
}`,Nx=`#define LAMBERT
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
}`,Ux=`#define MATCAP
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
}`,kx=`#define MATCAP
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
}`,Bx=`#define NORMAL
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
}`,Ox=`#define NORMAL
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
}`,zx=`#define PHONG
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
}`,Hx=`#define PHONG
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
}`,Gx=`#define STANDARD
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
}`,Vx=`#define STANDARD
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
}`,Wx=`#define TOON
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
}`,qx=`#define TOON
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
}`,Xx=`uniform float size;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Kx=`uniform vec3 color;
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
}`,Jx=`uniform float rotation;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:v2,alphahash_pars_fragment:_2,alphamap_fragment:y2,alphamap_pars_fragment:M2,alphatest_fragment:S2,alphatest_pars_fragment:w2,aomap_fragment:E2,aomap_pars_fragment:T2,batching_pars_vertex:A2,batching_vertex:R2,begin_vertex:C2,beginnormal_vertex:P2,bsdfs:I2,iridescence_fragment:L2,bumpmap_pars_fragment:D2,clipping_planes_fragment:F2,clipping_planes_pars_fragment:N2,clipping_planes_pars_vertex:U2,clipping_planes_vertex:k2,color_fragment:B2,color_pars_fragment:O2,color_pars_vertex:z2,color_vertex:H2,common:G2,defaultnormal_vertex:V2,displacementmap_pars_vertex:W2,displacementmap_vertex:q2,emissivemap_fragment:X2,emissivemap_pars_fragment:j2,colorspace_fragment:Y2,colorspace_pars_fragment:K2,envmap_fragment:J2,envmap_common_pars_fragment:Z2,envmap_pars_fragment:$2,envmap_pars_vertex:Q2,envmap_physical_pars_fragment:hb,envmap_vertex:eb,fog_vertex:tb,fog_pars_vertex:nb,fog_fragment:ib,fog_pars_fragment:sb,gradientmap_pars_fragment:rb,lightmap_pars_fragment:ab,lights_lambert_fragment:ob,lights_lambert_pars_fragment:cb,lights_pars_begin:lb,lights_toon_fragment:ub,lights_toon_pars_fragment:fb,lights_phong_fragment:db,lights_phong_pars_fragment:pb,lights_physical_fragment:mb,lights_physical_pars_fragment:gb,lights_fragment_begin:bb,lights_fragment_maps:xb,lights_fragment_end:vb,lightprobes_pars_fragment:_b,logdepthbuf_fragment:yb,logdepthbuf_pars_fragment:Mb,logdepthbuf_pars_vertex:Sb,logdepthbuf_vertex:wb,map_fragment:Eb,map_pars_fragment:Tb,map_particle_fragment:Ab,map_particle_pars_fragment:Rb,metalnessmap_fragment:Cb,metalnessmap_pars_fragment:Pb,morphinstance_vertex:Ib,morphcolor_vertex:Lb,morphnormal_vertex:Db,morphtarget_pars_vertex:Fb,morphtarget_vertex:Nb,normal_fragment_begin:Ub,normal_fragment_maps:kb,normal_pars_fragment:Bb,normal_pars_vertex:Ob,normal_vertex:zb,normalmap_pars_fragment:Hb,clearcoat_normal_fragment_begin:Gb,clearcoat_normal_fragment_maps:Vb,clearcoat_pars_fragment:Wb,iridescence_pars_fragment:qb,opaque_fragment:Xb,packing:jb,premultiplied_alpha_fragment:Yb,project_vertex:Kb,dithering_fragment:Jb,dithering_pars_fragment:Zb,roughnessmap_fragment:$b,roughnessmap_pars_fragment:Qb,shadowmap_pars_fragment:ex,shadowmap_pars_vertex:tx,shadowmap_vertex:nx,shadowmask_pars_fragment:ix,skinbase_vertex:sx,skinning_pars_vertex:rx,skinning_vertex:ax,skinnormal_vertex:ox,specularmap_fragment:cx,specularmap_pars_fragment:lx,tonemapping_fragment:hx,tonemapping_pars_fragment:ux,transmission_fragment:fx,transmission_pars_fragment:dx,uv_pars_fragment:px,uv_pars_vertex:mx,uv_vertex:gx,worldpos_vertex:bx,background_vert:xx,background_frag:vx,backgroundCube_vert:_x,backgroundCube_frag:yx,cube_vert:Mx,cube_frag:Sx,depth_vert:wx,depth_frag:Ex,distance_vert:Tx,distance_frag:Ax,equirect_vert:Rx,equirect_frag:Cx,linedashed_vert:Px,linedashed_frag:Ix,meshbasic_vert:Lx,meshbasic_frag:Dx,meshlambert_vert:Fx,meshlambert_frag:Nx,meshmatcap_vert:Ux,meshmatcap_frag:kx,meshnormal_vert:Bx,meshnormal_frag:Ox,meshphong_vert:zx,meshphong_frag:Hx,meshphysical_vert:Gx,meshphysical_frag:Vx,meshtoon_vert:Wx,meshtoon_frag:qx,points_vert:Xx,points_frag:jx,shadow_vert:Yx,shadow_frag:Kx,sprite_vert:Jx,sprite_frag:Zx},Ve={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Ci={basic:{uniforms:En([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:En([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:En([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:En([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:En([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:En([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:En([Ve.points,Ve.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:En([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:En([Ve.common,Ve.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:En([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:En([Ve.sprite,Ve.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:En([Ve.common,Ve.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:En([Ve.lights,Ve.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Ci.physical={uniforms:En([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Zl={r:0,b:0,g:0},$x=new et,bp=new it;bp.set(-1,0,0,0,1,0,0,0,1);function Qx(i,e,t,n,s,r){let a=new ze(0),c=s===!0?0:1,l,o,h=null,f=0,p=null;function d(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){let x=v.backgroundBlurriness>0;_=e.get(_,x)}return _}function m(v){let _=!1,x=d(v);x===null?b(a,c):x&&x.isColor&&(b(x,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function u(v,_){let x=d(_);x&&x.isCubeTexture?(o===void 0&&(o=new Mt(new $t(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:tr(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(S,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=x,o.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4($x.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(bp),o.material.toneMapped=ut.getTransfer(x.colorSpace)!==_t,(h!==x||f!==x.version||p!==i.toneMapping)&&(o.material.needsUpdate=!0,h=x,f=x.version,p=i.toneMapping),o.layers.enableAll(),v.unshift(o,o.geometry,o.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Mt(new Kn(2,2),new Kt({name:"BackgroundMaterial",uniforms:tr(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ut.getTransfer(x.colorSpace)!==_t,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function b(v,_){v.getRGB(Zl,zh(i)),t.buffers.color.setClear(Zl.r,Zl.g,Zl.b,_,r)}function g(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,b(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,b(a,c)},render:m,addToRenderList:u,dispose:g}}function ev(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function c(M,D,P,A,U){let k=!1,N=f(M,A,P,D);r!==N&&(r=N,o(r.object)),k=d(M,A,P,U),k&&m(M,A,P,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(M,D,P,A),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function o(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,D,P,A){let U=A.wireframe===!0,k=n[D.id];k===void 0&&(k={},n[D.id]=k);let N=M.isInstancedMesh===!0?M.id:0,G=k[N];G===void 0&&(G={},k[N]=G);let O=G[P.id];O===void 0&&(O={},G[P.id]=O);let W=O[U];return W===void 0&&(W=p(l()),O[U]=W),W}function p(M){let D=[],P=[],A=[];for(let U=0;U<t;U++)D[U]=0,P[U]=0,A[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:A,object:M,attributes:{},index:null}}function d(M,D,P,A){let U=r.attributes,k=D.attributes,N=0,G=P.getAttributes();for(let O in G)if(G[O].location>=0){let j=U[O],q=k[O];if(q===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),j===void 0||j.attribute!==q||q&&j.data!==q.data)return!0;N++}return r.attributesNum!==N||r.index!==A}function m(M,D,P,A){let U={},k=D.attributes,N=0,G=P.getAttributes();for(let O in G)if(G[O].location>=0){let j=k[O];j===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(j=M.instanceColor));let q={};q.attribute=j,j&&j.data&&(q.data=j.data),U[O]=q,N++}r.attributes=U,r.attributesNum=N,r.index=A}function u(){let M=r.newAttributes;for(let D=0,P=M.length;D<P;D++)M[D]=0}function b(M){g(M,0)}function g(M,D){let P=r.newAttributes,A=r.enabledAttributes,U=r.attributeDivisors;P[M]=1,A[M]===0&&(i.enableVertexAttribArray(M),A[M]=1),U[M]!==D&&(i.vertexAttribDivisor(M,D),U[M]=D)}function v(){let M=r.newAttributes,D=r.enabledAttributes;for(let P=0,A=D.length;P<A;P++)D[P]!==M[P]&&(i.disableVertexAttribArray(P),D[P]=0)}function _(M,D,P,A,U,k,N){N===!0?i.vertexAttribIPointer(M,D,P,U,k):i.vertexAttribPointer(M,D,P,A,U,k)}function x(M,D,P,A){u();let U=A.attributes,k=P.getAttributes(),N=D.defaultAttributeValues;for(let G in k){let O=k[G];if(O.location>=0){let W=U[G];if(W===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){let j=W.normalized,q=W.itemSize,Q=e.get(W);if(Q===void 0)continue;let K=Q.buffer,le=Q.type,ye=Q.bytesPerElement,he=le===i.INT||le===i.UNSIGNED_INT||W.gpuType===ml;if(W.isInterleavedBufferAttribute){let ue=W.data,R=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,Y=W.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let te=0;te<O.locationSize;te++)g(O.location+te,ue.meshPerAttribute);M.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let te=0;te<O.locationSize;te++)b(O.location+te);i.bindBuffer(i.ARRAY_BUFFER,K);for(let te=0;te<O.locationSize;te++)_(O.location+te,q/O.locationSize,le,j,R*ye,(Y+q/O.locationSize*te)*ye,he)}else{if(W.isInstancedBufferAttribute){for(let ue=0;ue<O.locationSize;ue++)g(O.location+ue,W.meshPerAttribute);M.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ue=0;ue<O.locationSize;ue++)b(O.location+ue);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ue=0;ue<O.locationSize;ue++)_(O.location+ue,q/O.locationSize,le,j,q*ye,q/O.locationSize*ue*ye,he)}}else if(N!==void 0){let j=N[G];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(O.location,j);break;case 3:i.vertexAttrib3fv(O.location,j);break;case 4:i.vertexAttrib4fv(O.location,j);break;default:i.vertexAttrib1fv(O.location,j)}}}}v()}function S(){C();for(let M in n){let D=n[M];for(let P in D){let A=D[P];for(let U in A){let k=A[U];for(let N in k)h(k[N].object),delete k[N];delete A[U]}}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let D=n[M.id];for(let P in D){let A=D[P];for(let U in A){let k=A[U];for(let N in k)h(k[N].object),delete k[N];delete A[U]}}delete n[M.id]}function y(M){for(let D in n){let P=n[D];for(let A in P){let U=P[A];if(U[M.id]===void 0)continue;let k=U[M.id];for(let N in k)h(k[N].object),delete k[N];delete U[M.id]}}}function w(M){for(let D in n){let P=n[D],A=M.isInstancedMesh===!0?M.id:0,U=P[A];if(U!==void 0){for(let k in U){let N=U[k];for(let G in N)h(N[G].object),delete N[G];delete U[k]}delete P[A],Object.keys(P).length===0&&delete n[D]}}}function C(){T(),a=!0,r!==s&&(r=s,o(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:C,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:u,enableAttribute:b,disableUnusedAttributes:v}}function tv(i,e,t){let n;function s(l){n=l}function r(l,o){i.drawArrays(n,l,o),t.update(o,n,1)}function a(l,o,h){h!==0&&(i.drawArraysInstanced(n,l,o,h),t.update(o,n,h))}function c(l,o,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,o,0,h);let p=0;for(let d=0;d<h;d++)p+=o[d];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function nv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Jt&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(y){let w=y===tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Hn&&y!==si&&!w&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",h=l(o);h!==o&&(Ze("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:c,precision:o,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:u,maxCubemapSize:b,maxAttributes:g,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:x,maxSamples:S,samples:E}}function iv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new pn,c=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=h(f,p,0)},this.setState=function(f,p,d){let m=f.clippingPlanes,u=f.clipIntersection,b=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!b)r?h(null):o();else{let v=r?0:n,_=v*4,x=g.clippingState||null;l.value=x,x=h(m,p,_,d);for(let S=0;S!==_;++S)x[S]=t[S];g.clippingState=x,this.numIntersection=u?this.numPlanes:0,this.numPlanes+=v}};function o(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,p,d,m){let u=f!==null?f.length:0,b=null;if(u!==0){if(b=l.value,m!==!0||b===null){let g=d+u*4,v=p.matrixWorldInverse;c.getNormalMatrix(v),(b===null||b.length<g)&&(b=new Float32Array(g));for(let _=0,x=d;_!==u;++_,x+=4)a.copy(f[_]).applyMatrix4(v,c),a.normal.toArray(b,x),b[x+3]=a.constant}l.value=b,l.needsUpdate=!0}return e.numPlanes=u,e.numIntersection=0,b}}var Mo=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ua(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $t(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Ki});r.uniforms.tEquirect.value=t;let a=new Mt(s,r),c=t.minFilter;return t.minFilter===Dn&&(t.minFilter=kt),new Vr(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Kd=256,sv=3,rv=20,xp=256,vp=16,av=3,ov=new V,cv=new ze,Ql=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vr(1,10,null),this._boxMesh=new Mt(new $t(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:c=ov}=r,l=this._renderer;this._setSize(a);let o=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,u=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,u===null&&(e.background=l.getClearColor(cv));let b=new Vr(n,s,h);return b.position.copy(c),b.update(l,e),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=d,l.autoClearStencil=m,e.background=u,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kd,kh(e))}_fromTexture(e,t){e.mapping===Zs||e.mapping===jr?this._setSize(e.image.length===0?Kd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Jd(e,!1,!1),n=Math.log2(e)-sv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Zs||e.mapping===jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=lv(),this._integrationMaterial=hv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vp);for(let a=0;a<=n;a++){let c=i.lodToRoughness(a,n);if(a>n-av)r.roughness.value=c,this._renderCube(e,a,this._integrationMaterial);else{let l=c>0?Math.log2(t)+.5*Math.log2(6/(xp*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Jd(i,e,t){return new Mo(i,{minFilter:Dn,generateMipmaps:e,type:tn,colorSpace:Aa,depthBuffer:t})}function So(i,e,t){return new Kt({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:bn,blending:Ki,depthTest:!1,depthWrite:!1})}function lv(){return So("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xp}u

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
	`)}function hv(){return So("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vp}},`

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
	`)}function uv(){return So("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rv}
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
	`)}function Zd(){return So("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $d(){return So("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,d=!1){return p==null?null:d?a(p):r(p)}function r(p){if(p&&p.isTexture){let d=p.mapping;if(d===fl||d===dl)if(e.has(p)){let m=e.get(p).texture;return c(m,p.mapping)}else{let m=p.image;if(m&&m.height>0){let u=new Mo(m.height);return u.fromEquirectangularTexture(i,p),e.set(p,u),p.addEventListener("dispose",o),c(u.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let d=p.mapping,m=d===fl||d===dl,u=d===Zs||d===jr;if(m||u){let b=t.get(p),g=b!==void 0?b.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return n===null&&(n=new Ql(i)),b=m?n.fromEquirectangular(p,b):n.fromCubemap(p,b),b.texture.pmremVersion=p.pmremVersion,t.set(p,b),b.texture;if(b!==void 0)return b.texture;{let v=p.image;return m&&v&&v.height>0||u&&v&&l(v)?(n===null&&(n=new Ql(i)),b=m?n.fromEquirectangular(p):n.fromCubemap(p),b.texture.pmremVersion=p.pmremVersion,t.set(p,b),p.addEventListener("dispose",h),b.texture):null}}}return p}function c(p,d){return d===fl?p.mapping=Zs:d===dl&&(p.mapping=jr),p}function l(p){let d=0,m=6;for(let u=0;u<m;u++)p[u]!==void 0&&d++;return d===m}function o(p){let d=p.target;d.removeEventListener("dispose",o);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(p){let d=p.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function dv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ya("WebGLRenderer: "+n+" extension not supported."),s}}}function pv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function c(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let b in m.attributes)e.remove(m.attributes[b]);m.removeEventListener("dispose",c),delete s[m.id],a.unregister(m);let u=r.get(m);u&&(e.remove(u),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(m,u){return s[u.id]!==void 0||(u.addEventListener("dispose",c),s[u.id]=new WeakRef(u),a.register(u,u.id,u),t.memory.geometries++),u}function h(m){let u=m.attributes;for(let b in u)e.update(u[b],i.ARRAY_BUFFER)}function f(m){let u=m.index,b=m.attributes.position,g=0;if(b===void 0)return;let v=u!==null?u.array.length:b.array.length/3-1,_=b.count>=65535?Fa:Da,x=new _(Math.ceil(v/3)*6,1),S=x.array;if(u!==null){let y=u.array;g=u.version;for(let w=0,C=0;w<v;w+=3){let T=y[w+0],M=y[w+1],D=y[w+2];S[C++]=T,S[C++]=M,S[C++]=M,S[C++]=D,S[C++]=D,S[C++]=T}}else{g=b.version;for(let y=0,w=0;y<v;y+=3){let C=y+0,T=y+1,M=y+2;S[w++]=C,S[w++]=T,S[w++]=T,S[w++]=M,S[w++]=M,S[w++]=C}}x.version=g;let E=r.get(m);E&&e.remove(E),r.set(m,x)}function p(m){let u=r.get(m);if(u){let b=m.index;b!==null&&u.version<b.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let u=s[m].deref();u!==void 0&&l(u)}}return{get:o,update:h,getWireframeAttribute:p,dispose:d}}function mv(i,e,t){let n;function s(f){n=f}let r,a;function c(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function o(f,p,d){d!==0&&(i.drawElementsInstanced(n,p,r,f*a,d),t.update(p,n,d))}function h(f,p,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,d);let u=0;for(let b=0;b<d;b++)u+=p[b];t.update(u,n,1)}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=o,this.renderMultiDraw=h}function gv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bv(i,e,t){let n=new WeakMap,s=new Dt;function r(a,c,l){let o=a.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(c);if(p===void 0||p.count!==f){let C=function(){y.dispose(),n.delete(c),c.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let d=c.morphAttributes.position!==void 0,m=c.morphAttributes.normal!==void 0,u=c.morphAttributes.color!==void 0,b=c.morphAttributes.position||[],g=c.morphAttributes.normal||[],v=c.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),u===!0&&(_=3);let x=c.attributes.position.count*_,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*S*4*f),y=new Os(E,x,S,f);y.type=si,y.needsUpdate=!0;let w=_*4;for(let T=0;T<f;T++){let M=b[T],D=g[T],P=v[T],A=x*S*4*T;for(let U=0;U<M.count;U++){let k=U*w;d===!0&&(s.fromBufferAttribute(M,U),E[A+k+0]=s.x,E[A+k+1]=s.y,E[A+k+2]=s.z,E[A+k+3]=0),m===!0&&(s.fromBufferAttribute(D,U),E[A+k+4]=s.x,E[A+k+5]=s.y,E[A+k+6]=s.z,E[A+k+7]=0),u===!0&&(s.fromBufferAttribute(P,U),E[A+k+8]=s.x,E[A+k+9]=s.y,E[A+k+10]=s.z,E[A+k+11]=P.itemSize===4?s.w:1)}}p={count:f,texture:y,size:new Pe(x,S)},n.set(c,p),c.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let u=0;u<o.length;u++)d+=o[u];let m=c.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",o)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function xv(i,e,t,n,s){let r=new WeakMap;function a(o){let h=s.render.frame,f=o.geometry,p=e.get(o,f);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",l)===!1&&o.addEventListener("dispose",l),r.get(o)!==h&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,h))),o.isSkinnedMesh){let d=o.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return p}function c(){r=new WeakMap}function l(o){let h=o.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:c}}var vv={[so]:"LINEAR_TONE_MAPPING",[ro]:"REINHARD_TONE_MAPPING",[ao]:"CINEON_TONE_MAPPING",[oo]:"ACES_FILMIC_TONE_MAPPING",[Js]:"AGX_TONE_MAPPING",[lo]:"NEUTRAL_TONE_MAPPING",[co]:"CUSTOM_TONE_MAPPING"};function _v(i,e,t,n,s,r){let a=new Zt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,o=null,h=new nt;h.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new He([0,2,0,0,2,0],2));let f=new Gr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Mt(h,f),d=new Yi(-1,1,1,-1,0,1),m=null,u=null,b=!1,g,v=null,_=[],x=!1;this.setSize=function(S,E){a.setSize(S,E),c!==null&&c.setSize(S,E),l!==null&&l.setSize(S,E);for(let y=0;y<_.length;y++){let w=_[y];w.setSize&&w.setSize(S,E)}},this.setEffects=function(S){_=S,x=_.length>0&&_[0].isRenderPass===!0;let E=a.width,y=a.height;_.length>0&&c===null&&(c=new Zt(E,y,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new Zt(E,y,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&_.some(C=>C.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&o===null&&(o=new Xi(E,y),r===!0&&(o.format=Zi,o.type=$s)),a.dispose(),a.depthTexture=w?o:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let C=0;C<_.length;C++){let T=_[C];T.setSize&&T.setSize(E,y),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(o)}},this.begin=function(S,E){if(b||S.toneMapping===Ai&&_.length===0)return!1;if(v=E,E!==null){let y=E.width,w=E.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return x===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Ai,!0},this.hasRenderPass=function(){return x},this.end=function(S,E){S.toneMapping=g,b=!0;let y=a,w=c;for(let C=0;C<_.length;C++){let T=_[C];T.enabled!==!1&&(T.render(S,w,y,E),T.needsSwap!==!1&&(y=w,w=w===c?l:c))}if(m!==S.outputColorSpace||u!==S.toneMapping){m=S.outputColorSpace,u=S.toneMapping,f.defines={},ut.getTransfer(m)===_t&&(f.defines.SRGB_TRANSFER="");let C=vv[u];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(v),S.render(p,d),v=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var _p=new Cn,yp=new Xi(1,1),Mp=new ka(1),Sp=new Os,wp=new zc,Ep=new Ua,Qd=[],ep=[],tp=new Float32Array(16),np=new Float32Array(9),ip=new Float32Array(4);function Jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qd[s];if(r===void 0&&(r=new Float32Array(s),Qd[s]=r),e!==0){n.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,i[a].toArray(r,c)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function t0(i,e){let t=ep[e];t===void 0&&(t=new Int32Array(e),ep[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function Ev(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;ip.set(n),i.uniformMatrix2fv(this.addr,!1,ip),sn(t,n)}}function Tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;np.set(n),i.uniformMatrix3fv(this.addr,!1,np),sn(t,n)}}function Av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;tp.set(n),i.uniformMatrix4fv(this.addr,!1,tp),sn(t,n)}}function Rv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function Lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function n0(i){return i.version===0&&(i.compareFunction=Dh,i.needsUpdate=!0),i}function Uv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=n0(yp):r=_p,t.setTexture2D(e||r,s)}function kv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wp,s)}function Bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=n0(Mp):r=Ep,t.setTextureCube(e||r,s)}function Ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sp,s)}function zv(i){switch(i){case 5126:return yv;case 35664:return Mv;case 35665:return Sv;case 35666:return wv;case 35674:return Ev;case 35675:return Tv;case 35676:return Av;case 5124:case 35670:return Rv;case 35667:case 35671:return Cv;case 35668:case 35672:return Pv;case 35669:case 35673:return Iv;case 5125:return Lv;case 36294:return Dv;case 36295:return Fv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return Ov}}function Hv(i,e){i.uniform1fv(this.addr,e)}function Gv(i,e){let t=Jr(e,this.size,2);i.uniform2fv(this.addr,t)}function Vv(i,e){let t=Jr(e,this.size,3);i.uniform3fv(this.addr,t)}function Wv(i,e){let t=Jr(e,this.size,4);i.uniform4fv(this.addr,t)}function qv(i,e){let t=Jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xv(i,e){let t=Jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jv(i,e){let t=Jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yv(i,e){i.uniform1iv(this.addr,e)}function Kv(i,e){i.uniform2iv(this.addr,e)}function Jv(i,e){i.uniform3iv(this.addr,e)}function Zv(i,e){i.uniform4iv(this.addr,e)}function $v(i,e){i.uniform1uiv(this.addr,e)}function Qv(i,e){i.uniform2uiv(this.addr,e)}function e_(i,e){i.uniform3uiv(this.addr,e)}function t_(i,e){i.uniform4uiv(this.addr,e)}function n_(i,e,t){let n=this.cache,s=e.length,r=t0(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=n0(yp):a=_p;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||a,r[c])}function i_(i,e,t){let n=this.cache,s=e.length,r=t0(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wp,r[a])}function s_(i,e,t){let n=this.cache,s=e.length,r=t0(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=n0(Mp):a=Ep;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||a,r[c])}function r_(i,e,t){let n=this.cache,s=e.length,r=t0(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sp,r[a])}function a_(i){switch(i){case 5126:return Hv;case 35664:return Gv;case 35665:return Vv;case 35666:return Wv;case 35674:return qv;case 35675:return Xv;case 35676:return jv;case 5124:case 35670:return Yv;case 35667:case 35671:return Kv;case 35668:case 35672:return Jv;case 35669:case 35673:return Zv;case 5125:return $v;case 36294:return Qv;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}var Zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zv(t.type)}},$h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a_(t.type)}},Qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(e,t[c.id],n)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function sp(i,e){i.seq.push(e),i.map[e.id]=e}function o_(i,e,t){let n=i.name,s=n.length;for(Kh.lastIndex=0;;){let r=Kh.exec(n),a=Kh.lastIndex,c=r[1],l=r[2]==="]",o=r[3];if(l&&(c=c|0),o===void 0||o==="["&&a+2===s){sp(t,o===void 0?new Zh(c,i,e):new $h(c,i,e));break}else{let f=t.map[c];f===void 0&&(f=new Qh(c),sp(t,f)),t=f}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=e.getActiveUniform(t,a),l=e.getUniformLocation(t,c.name);o_(c,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let c=t[r],l=n[c.id];l.needsUpdate!==!1&&c.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function rp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var c_=37297,l_=0;function h_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}var ap=new it;function u_(i){ut._getMatrix(ap,ut.workingColorSpace,i);let e=`mat3( ${ap.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Ra:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function op(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+h_(i.getShaderSource(e),c)}else return r}function f_(i,e){let t=u_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var d_={[so]:"Linear",[ro]:"Reinhard",[ao]:"Cineon",[oo]:"ACESFilmic",[Js]:"AgX",[lo]:"Neutral",[co]:"Custom"};function p_(i,e){let t=d_[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $l=new V;function m_(){ut.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),e=$l.y.toFixed(4),t=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function b_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:c}}return t}function yo(i){return i!==""}function cp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(i){return i.replace(v_,__)}function __(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return eu(t)}var y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hp(i){return i.replace(y_,M_)}function M_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function up(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var S_={[Ys]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function w_(i){return S_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var E_={[jr]:"ENVMAP_MODE_REFRACTION"};function T_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":E_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var A_={[ul]:"ENVMAP_BLENDING_MULTIPLY",[wd]:"ENVMAP_BLENDING_MIX",[Ed]:"ENVMAP_BLENDING_ADD"};function R_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":A_[i.combine]||"ENVMAP_BLENDING_NONE"}function C_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,c=t.fragmentShader,l=w_(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=T_(t),f=R_(t),p=g_(t),d=b_(r),m=s.createProgram(),u,b,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yo).join(`
`),u.length>0&&(u+=`
`),b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yo).join(`
`),b.length>0&&(b+=`
`)):(u=[up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),b=[up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?lt.tonemapping_pars_fragment:"",t.toneMapping!==Ai?p_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,f_("linearToOutputTexel",t.outputColorSpace),m_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yo).join(`
`)),a=eu(a),a=cp(a,t),a=lp(a,t),c=eu(c),c=cp(c,t),c=lp(c,t),a=hp(a),c=hp(c),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,u=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,b=["#define varying in",t.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let v=g+u+a,_=g+b+c,x=rp(s,s.VERTEX_SHADER,v),S=rp(s,s.FRAGMENT_SHADER,_);s.attachShader(m,x),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(T){if(i.debug.checkShaderErrors){let M=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(x)||"",P=s.getShaderInfoLog(S)||"",A=M.trim(),U=D.trim(),k=P.trim(),N=!0,G=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,x,S);else{let O=op(s,x,"vertex"),W=op(s,S,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+O+`
`+W)}else A!==""?Ze("WebGLProgram: Program Info Log:",A):(U===""||k==="")&&(G=!1);G&&(T.diagnostics={runnable:N,programLog:A,vertexShader:{log:U,prefix:u},fragmentShader:{log:k,prefix:b}})}s.deleteShader(x),s.deleteShader(S),y=new Kr(s,m),w=x_(s,m)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,c_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var P_=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nu(e),t.set(e,n)),n}},nu=class{constructor(e){this.id=P_++,this.code=e,this.usedTimes=0}};function I_(i){return i===Ss||i===go||i===bo}function L_(i,e,t,n,s,r){let a=new Ur,c=new tu,l=new Set,o=[],h=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,w,C,T,M,D){let P=T.fog,A=M.geometry,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,N=e.get(y.envMap||U,k),G=p[y.type],O=n.precision;y.precision!==null&&(O=n.getMaxPrecision(y.precision),O!==y.precision&&Ze("WebGLProgram.getParameters:",y.precision,"not supported, using",O,"instead."));let W=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,j=W!==void 0?W.length:0,q=0;A.morphAttributes.position!==void 0&&(q=1),A.morphAttributes.normal!==void 0&&(q=2),A.morphAttributes.color!==void 0&&(q=3);let Q,K,le,ye;if(G){let Ge=Ci[G];Q=Ge.vertexShader,K=Ge.fragmentShader}else{Q=y.vertexShader,K=y.fragmentShader;let Ge=c.getVertexShaderStage(y),Ct=c.getFragmentShaderStage(y);c.update(y,Ge,Ct),le=Ge.id,ye=Ct.id}let he=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),R=M.isInstancedMesh===!0,Y=M.isBatchedMesh===!0,te=!!y.map,pe=!!y.matcap,Me=!!N,se=Me&&N.isPMREMTexture===!0,Ee=!!y.aoMap,I=!!y.lightMap,ne=!!y.bumpMap&&y.wireframe===!1,oe=!!y.normalMap,H=!!y.displacementMap,X=!!y.emissiveMap,ae=!!y.metalnessMap,Z=!!y.roughnessMap,ee=y.anisotropy>0,z=y.clearcoat>0,be=y.diffuseRoughness>0,Se=y.dispersion>0,Re=y.retroreflectivity>0,re=y.iridescence>0,Le=y.sheen>0,Ie=y.transmission>0,ve=ee&&!!y.anisotropyMap,F=z&&!!y.clearcoatMap,L=z&&!!y.clearcoatNormalMap,$=z&&!!y.clearcoatRoughnessMap,fe=be&&!!y.diffuseRoughnessMap,ce=re&&!!y.iridescenceMap,we=re&&!!y.iridescenceThicknessMap,Ce=Le&&!!y.sheenColorMap,me=Le&&!!y.sheenRoughnessMap,_e=!!y.specularMap,De=!!y.specularColorMap,J=!!y.specularIntensityMap,Ae=Ie&&!!y.transmissionMap,xe=Ie&&!!y.thicknessMap,Ne=!!y.gradientMap,Fe=!!y.alphaMap,Ue=y.alphaTest>0,Ye=!!y.alphaHash,ct=!!y.extensions,ke=Ai;y.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(ke=i.toneMapping);let Je=se?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,ot={shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:Q,fragmentShader:K,defines:y.defines,customVertexShaderID:le,customFragmentShaderID:ye,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:O,batching:Y,batchingColor:Y&&M._colorsTexture!==null,instancing:R,instancingColor:R&&M.instanceColor!==null,instancingMorph:R&&M.morphTexture!==null,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:te,matcap:pe,envMap:Me,envMapMode:Me&&N.mapping,envMapPMREM:se,envMapMaxLod:se?Je.length-1:null,envMapSize:se?Je[0].width:null,aoMap:Ee,lightMap:I,bumpMap:ne,normalMap:oe,displacementMap:H,emissiveMap:X,normalMapObjectSpace:oe&&y.normalMapType===Rd,normalMapTangentSpace:oe&&y.normalMapType===vo,packedNormalMap:oe&&y.normalMapType===vo&&I_(y.normalMap.format),metalnessMap:ae,roughnessMap:Z,anisotropy:ee,anisotropyMap:ve,clearcoat:z,clearcoatMap:F,clearcoatNormalMap:L,clearcoatRoughnessMap:$,diffuseRoughness:be,diffuseRoughnessMap:fe,dispersion:Se,retroreflection:Re,iridescence:re,iridescenceMap:ce,iridescenceThicknessMap:we,sheen:Le,sheenColorMap:Ce,sheenRoughnessMap:me,specularMap:_e,specularColorMap:De,specularIntensityMap:J,transmission:Ie,transmissionMap:Ae,thicknessMap:xe,gradientMap:Ne,opaque:y.transparent===!1&&y.blending===Xr&&y.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Ue,alphaHash:Ye,combine:y.combine,mapUv:te&&d(y.map.channel),aoMapUv:Ee&&d(y.aoMap.channel),lightMapUv:I&&d(y.lightMap.channel),bumpMapUv:ne&&d(y.bumpMap.channel),normalMapUv:oe&&d(y.normalMap.channel),displacementMapUv:H&&d(y.displacementMap.channel),emissiveMapUv:X&&d(y.emissiveMap.channel),metalnessMapUv:ae&&d(y.metalnessMap.channel),roughnessMapUv:Z&&d(y.roughnessMap.channel),anisotropyMapUv:ve&&d(y.anisotropyMap.channel),clearcoatMapUv:F&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:L&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:we&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:me&&d(y.sheenRoughnessMap.channel),specularMapUv:_e&&d(y.specularMap.channel),specularColorMapUv:De&&d(y.specularColorMap.channel),specularIntensityMapUv:J&&d(y.specularIntensityMap.channel),transmissionMapUv:Ae&&d(y.transmissionMap.channel),thicknessMapUv:xe&&d(y.thicknessMap.channel),alphaMapUv:Fe&&d(y.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(oe||ee),vertexNormals:!!A.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!A.attributes.uv&&(te||Fe),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||A.attributes.normal===void 0&&oe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ue,skinning:M.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:q,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:D.filter(Ge=>Ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:te&&y.map.isVideoTexture===!0&&ut.getTransfer(y.map.colorSpace)===_t,decodeVideoTextureEmissive:X&&y.emissiveMap.isVideoTexture===!0&&ut.getTransfer(y.emissiveMap.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ln,flipSided:y.side===bn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ct&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&y.extensions.multiDraw===!0||Y)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function u(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)w.push(C),w.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(b(w,y),g(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function b(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function g(y,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let w=p[y.type],C;if(w){let T=Ci[w];C=$i.clone(T.uniforms)}else C=y.uniforms;return C}function _(y,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new C_(i,w,y,s),o.push(C),h.set(w,C)),C}function x(y){if(--y.usedTimes===0){let w=o.indexOf(y);o[w]=o[o.length-1],o.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){c.remove(y)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:v,acquireProgram:_,releaseProgram:x,releaseShaderCache:S,programs:o,dispose:E}}function D_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,l){i.get(a)[c]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function F_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function fp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function c(p,d,m,u,b,g){let v=i[e];return v===void 0?(v={id:p.id,object:p,geometry:d,material:m,materialVariant:a(p),groupOrder:u,renderOrder:p.renderOrder,z:b,group:g},i[e]=v):(v.id=p.id,v.object=p,v.geometry=d,v.material=m,v.materialVariant=a(p),v.groupOrder=u,v.renderOrder=p.renderOrder,v.z=b,v.group=g),e++,v}function l(p,d,m,u,b,g,v){v.reversedDepth===!0&&(b=-b);let _=c(p,d,m,u,b,g);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):t.push(_)}function o(p,d,m,u,b,g){let v=c(p,d,m,u,b,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(p,d){t.length>1&&t.sort(p||F_),n.length>1&&n.sort(d||fp),s.length>1&&s.sort(d||fp)}function f(){for(let p=e,d=i.length;p<d;p++){let m=i[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:o,finish:f,sort:h}}function N_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new dp,i.set(n,[a])):s>=r.length?(a=new dp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function U_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new ze};break;case"SpotLight":t={position:new V,direction:new V,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function k_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var B_=0;function O_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function z_(i){let e=new U_,t=k_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new V);let s=new V,r=new et,a=new et;function c(o){let h=0,f=0,p=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let d=0,m=0,u=0,b=0,g=0,v=0,_=0,x=0,S=0,E=0,y=0,w=0,C=0,T=0;o.sort(O_);for(let D=0,P=o.length;D<P;D++){let A=o[D],U=A.color,k=A.intensity,N=A.distance,G=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Ss?G=A.shadow.map.texture:G=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=U.r*k,f+=U.g*k,p+=U.b*k;else if(A.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(A.sh.coefficients[O],k);T++}else if(A.isSunLight){let O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,j=t.get(A);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=j,n.sunShadowMap[m]=G;let q=W.getViewportCount();for(let Q=0;Q<q;Q++)n.sunShadowMatrix[u+Q]=W.getMatrix(Q),n.sunShadowCascade[u+Q]=W._cascadeData[Q];u+=q,m++}n.sun[d]=O,d++}else if(A.isDirectionalLight){let O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,j=t.get(A);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[b]=j,n.directionalShadowMap[b]=G,n.directionalShadowMatrix[b]=A.shadow.matrix,S++}n.directional[b]=O,b++}else if(A.isSpotLight){let O=e.get(A);O.position.setFromMatrixPosition(A.matrixWorld),O.color.copy(U).multiplyScalar(k),O.distance=N,O.coneCos=Math.cos(A.angle),O.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),O.decay=A.decay,n.spot[v]=O;let W=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,W.updateMatrices(A),A.castShadow&&C++),n.spotLightMatrix[v]=W.matrix,A.castShadow){let j=t.get(A);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=G,y++}v++}else if(A.isRectAreaLight){let O=e.get(A);O.color.copy(U).multiplyScalar(k),O.halfWidth.set(A.width*.5,0,0),O.halfHeight.set(0,A.height*.5,0),n.rectArea[_]=O,_++}else if(A.isPointLight){let O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),O.distance=A.distance,O.decay=A.decay,A.castShadow){let W=A.shadow,j=t.get(A);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=A.shadow.matrix,E++}n.point[g]=O,g++}else if(A.isHemisphereLight){let O=e.get(A);O.skyColor.copy(A.color).multiplyScalar(k),O.groundColor.copy(A.groundColor).multiplyScalar(k),n.hemi[x]=O,x++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let M=n.hash;(M.sunLength!==d||M.directionalLength!==b||M.pointLength!==g||M.spotLength!==v||M.rectAreaLength!==_||M.hemiLength!==x||M.numSunShadows!==m||M.numDirectionalShadows!==S||M.numPointShadows!==E||M.numSpotShadows!==y||M.numSpotMaps!==w||M.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=b,n.spot.length=v,n.rectArea.length=_,n.point.length=g,n.hemi.length=x,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=u,n.sunShadowCascade.length=u,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,M.sunLength=d,M.directionalLength=b,M.pointLength=g,M.spotLength=v,M.rectAreaLength=_,M.hemiLength=x,M.numSunShadows=m,M.numDirectionalShadows=S,M.numPointShadows=E,M.numSpotShadows=y,M.numSpotMaps=w,M.numLightProbes=T,n.version=B_++)}function l(o,h){let f=0,p=0,d=0,m=0,u=0,b=0,g=h.matrixWorldInverse;for(let v=0,_=o.length;v<_;v++){let x=o[v];if(x.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(g),f++}else if(x.isDirectionalLight){let S=n.directional[p];S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(x.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(x.isRectAreaLight){let S=n.rectArea[u];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),u++}else if(x.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let S=n.hemi[b];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(g),b++}}}return{setup:c,setupView:l,state:n}}function pp(i){let e=new z_(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function c(f){n.push(f)}function l(){e.setup(t),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function o(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:o,pushLight:a,pushShadow:c}}function H_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),c;return a===void 0?(c=new pp(i),e.set(s,[c])):r>=a.length?(c=new pp(i),a.push(c)):c=a[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var G_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V_=`uniform sampler2D shadow_pass;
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
}`,W_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],q_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],mp=new et,_o=new V,Jh=new V;function X_(i,e,t){let n=new mi,s=new Pe,r=new Pe,a=new Dt,c=new xs,l=new $c,o={},h=t.maxTextureSize,f={[Ms]:bn,[bn]:Ms,[Ln]:Ln},p=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:G_,fragmentShader:V_}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let m=new nt;m.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let u=new Mt(m,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let g=this.type;this.render=function(E,y,w){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||E.length===0)return;this.type===rd&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ki),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=g!==this.type;P&&y.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(U=>U.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,U=E.length;A<U;A++){let k=E[A],N=k.shadow;if(N===void 0){Ze("WebGLShadowMap:",k,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let G=N.getFrameExtents();s.multiply(G),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,N.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=O,N.map===null||P===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===qr){if(k.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Zt(s.x,s.y,{format:Ss,type:tn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),N.map.texture.name=k.name+".shadowMap",N.map.depthTexture=new Xi(s.x,s.y,si),N.map.depthTexture.name=k.name+".shadowMapDepth",N.map.depthTexture.format=Wi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Vt,N.map.depthTexture.magFilter=Vt}else k.isPointLight?(N.map=new Mo(s.x),N.map.depthTexture=new ka(s.x,bi)):(N.map=new Zt(s.x,s.y),N.map.depthTexture=new Xi(s.x,s.y,bi)),N.map.depthTexture.name=k.name+".shadowMap",N.map.depthTexture.format=Wi,this.type===Ys?(N.map.depthTexture.compareFunction=O?Lh:Ih,N.map.depthTexture.minFilter=kt,N.map.depthTexture.magFilter=kt):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Vt,N.map.depthTexture.magFilter=Vt);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let W=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();k.isPointLight!==!0&&N.updateMatrices(k,w);let j=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:w.layers;for(let q=0;q<W;q++){let Q=N.getCamera(q);if(k.isPointLight){let K=N.camera,le=N.matrix,ye=k.distance||K.far;ye!==K.far&&(K.far=ye,K.updateProjectionMatrix()),_o.setFromMatrixPosition(k.matrixWorld),K.position.copy(_o),Jh.copy(K.position),Jh.add(W_[q]),K.up.copy(q_[q]),K.lookAt(Jh),K.updateMatrixWorld(),le.makeTranslation(-_o.x,-_o.y,-_o.z),mp.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),N._frustum.setFromProjectionMatrix(mp,K.coordinateSystem,K.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,q),i.clear();else{q===0&&(i.setRenderTarget(N.map),i.clear());let K=N.getViewport(q);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),D.viewport(a)}n=N.getFrustum(q),x(y,w,Q,k,j,this.type)}N.isPointLightShadow!==!0&&this.type===qr&&v(N,w),N.needsUpdate=!1}g=this.type,b.needsUpdate=!1,i.setRenderTarget(C,T,M)};function v(E,y){let w=e.update(u);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Zt(s.x,s.y,{format:Ss,type:tn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),p.uniforms.shadow_pass.value=E.map.depthTexture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(y,null,w,p,u,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(y,null,w,d,u,null)}function _(E,y,w,C){let T=null,M=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(M!==void 0)T=M;else if(T=w.isPointLight===!0?l:c,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let D=T.uuid,P=y.uuid,A=o[D];A===void 0&&(A={},o[D]=A);let U=A[P];U===void 0&&(U=T.clone(),A[P]=U,y.addEventListener("dispose",S)),T=U}if(T.visible=y.visible,T.wireframe=y.wireframe,C===qr?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:f[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=i.properties.get(T);D.light=w}return T}function x(E,y,w,C,T,M){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===qr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let A=e.update(E),U=E.material;if(Array.isArray(U)){let k=A.groups;for(let N=0,G=k.length;N<G;N++){let O=k[N],W=U[O.materialIndex];if(W&&W.visible){let j=_(E,W,C,M);E.onBeforeShadow(i,E,y,w,A,j,O),i.renderBufferDirect(w,null,A,j,E,O),E.onAfterShadow(i,E,y,w,A,j,O)}}}else if(U.visible){let k=_(E,U,C,M);E.onBeforeShadow(i,E,y,w,A,k,null),i.renderBufferDirect(w,null,A,k,E,null),E.onAfterShadow(i,E,y,w,A,k,null)}}let P=E.children;for(let A=0,U=P.length;A<U;A++)x(P[A],y,w,C,T,M)}function S(E){E.target.removeEventListener("dispose",S);for(let w in o){let C=o[w],T=E.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function j_(i,e){function t(){let J=!1,Ae=new Dt,xe=null,Ne=new Dt(0,0,0,0);return{setMask:function(Fe){xe!==Fe&&!J&&(i.colorMask(Fe,Fe,Fe,Fe),xe=Fe)},setLocked:function(Fe){J=Fe},setClear:function(Fe,Ue,Ye,ct,ke){ke===!0&&(Fe*=ct,Ue*=ct,Ye*=ct),Ae.set(Fe,Ue,Ye,ct),Ne.equals(Ae)===!1&&(i.clearColor(Fe,Ue,Ye,ct),Ne.copy(Ae))},reset:function(){J=!1,xe=null,Ne.set(-1,0,0,0)}}}function n(){let J=!1,Ae=!1,xe=null,Ne=null,Fe=null;return{setReversed:function(Ue){if(Ae!==Ue){let Ye=e.get("EXT_clip_control");Ue?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),Ae=Ue;let ct=Fe;Fe=null,this.setClear(ct)}},getReversed:function(){return Ae},setTest:function(Ue){Ue?ue(i.DEPTH_TEST):R(i.DEPTH_TEST)},setMask:function(Ue){xe!==Ue&&!J&&(i.depthMask(Ue),xe=Ue)},setFunc:function(Ue){if(Ae&&(Ue=Od[Ue]),Ne!==Ue){switch(Ue){case Cc:i.depthFunc(i.NEVER);break;case Pc:i.depthFunc(i.ALWAYS);break;case Ic:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case Lc:i.depthFunc(i.EQUAL);break;case Dc:i.depthFunc(i.GEQUAL);break;case Fc:i.depthFunc(i.GREATER);break;case Nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=Ue}},setLocked:function(Ue){J=Ue},setClear:function(Ue){Fe!==Ue&&(Fe=Ue,Ae&&(Ue=1-Ue),i.clearDepth(Ue))},reset:function(){J=!1,xe=null,Ne=null,Fe=null,Ae=!1}}}function s(){let J=!1,Ae=null,xe=null,Ne=null,Fe=null,Ue=null,Ye=null,ct=null,ke=null;return{setTest:function(Je){J||(Je?ue(i.STENCIL_TEST):R(i.STENCIL_TEST))},setMask:function(Je){Ae!==Je&&!J&&(i.stencilMask(Je),Ae=Je)},setFunc:function(Je,ot,Ge){(xe!==Je||Ne!==ot||Fe!==Ge)&&(i.stencilFunc(Je,ot,Ge),xe=Je,Ne=ot,Fe=Ge)},setOp:function(Je,ot,Ge){(Ue!==Je||Ye!==ot||ct!==Ge)&&(i.stencilOp(Je,ot,Ge),Ue=Je,Ye=ot,ct=Ge)},setLocked:function(Je){J=Je},setClear:function(Je){ke!==Je&&(i.clearStencil(Je),ke=Je)},reset:function(){J=!1,Ae=null,xe=null,Ne=null,Fe=null,Ue=null,Ye=null,ct=null,ke=null}}}let r=new t,a=new n,c=new s,l={},o=new WeakMap,h={},f={},p={},d=new WeakMap,m=[],u=null,b=!1,g=null,v=null,_=null,x=null,S=null,E=null,y=null,w=new ze(0,0,0),C=0,T=!1,M=null,D=null,P=null,A=null,U=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,G=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),N=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),N=G>=2);let W=null,j={},q=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),K=new Dt().fromArray(q),le=new Dt().fromArray(Q);function ye(J,Ae,xe,Ne){let Fe=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(J,Ue),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<xe;Ye++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(Ae,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(Ae+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return Ue}let he={};he[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),ue(i.DEPTH_TEST),a.setFunc(Pr),ne(!1),oe(vh),ue(i.CULL_FACE),Ee(Ki);function ue(J){h[J]!==!0&&(i.enable(J),h[J]=!0)}function R(J){h[J]!==!1&&(i.disable(J),h[J]=!1)}function Y(J,Ae){return p[J]!==Ae?(i.bindFramebuffer(J,Ae),p[J]=Ae,J===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=Ae),J===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=Ae),!0):!1}function te(J,Ae){let xe=m,Ne=!1;if(J){xe=d.get(Ae),xe===void 0&&(xe=[],d.set(Ae,xe));let Fe=J.textures;if(xe.length!==Fe.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,Ye=Fe.length;Ue<Ye;Ue++)xe[Ue]=i.COLOR_ATTACHMENT0+Ue;xe.length=Fe.length,Ne=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(xe)}function pe(J){return u!==J?(i.useProgram(J),u=J,!0):!1}let Me={[Ks]:i.FUNC_ADD,[od]:i.FUNC_SUBTRACT,[cd]:i.FUNC_REVERSE_SUBTRACT};Me[ld]=i.MIN,Me[hd]=i.MAX;let se={[ud]:i.ZERO,[fd]:i.ONE,[dd]:i.SRC_COLOR,[Mh]:i.SRC_ALPHA,[vd]:i.SRC_ALPHA_SATURATE,[bd]:i.DST_COLOR,[md]:i.DST_ALPHA,[pd]:i.ONE_MINUS_SRC_COLOR,[Sh]:i.ONE_MINUS_SRC_ALPHA,[xd]:i.ONE_MINUS_DST_COLOR,[gd]:i.ONE_MINUS_DST_ALPHA,[_d]:i.CONSTANT_COLOR,[yd]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[Sd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(J,Ae,xe,Ne,Fe,Ue,Ye,ct,ke,Je){if(J===Ki){b===!0&&(R(i.BLEND),b=!1);return}if(b===!1&&(ue(i.BLEND),b=!0),J!==ad){if(J!==g||Je!==T){if((v!==Ks||S!==Ks)&&(i.blendEquation(i.FUNC_ADD),v=Ks,S=Ks),Je)switch(J){case Xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.ONE,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",J);break}else switch(J){case Xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _h:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",J);break}_=null,x=null,E=null,y=null,w.set(0,0,0),C=0,g=J,T=Je}return}Fe=Fe||Ae,Ue=Ue||xe,Ye=Ye||Ne,(Ae!==v||Fe!==S)&&(i.blendEquationSeparate(Me[Ae],Me[Fe]),v=Ae,S=Fe),(xe!==_||Ne!==x||Ue!==E||Ye!==y)&&(i.blendFuncSeparate(se[xe],se[Ne],se[Ue],se[Ye]),_=xe,x=Ne,E=Ue,y=Ye),(ct.equals(w)===!1||ke!==C)&&(i.blendColor(ct.r,ct.g,ct.b,ke),w.copy(ct),C=ke),g=J,T=!1}function I(J,Ae){J.side===Ln?R(i.CULL_FACE):ue(i.CULL_FACE);let xe=J.side===bn;Ae&&(xe=!xe),ne(xe),J.blending===Xr&&J.transparent===!1?Ee(Ki):Ee(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),a.setFunc(J.depthFunc),a.setTest(J.depthTest),a.setMask(J.depthWrite),r.setMask(J.colorWrite);let Ne=J.stencilWrite;c.setTest(Ne),Ne&&(c.setMask(J.stencilWriteMask),c.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),c.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),X(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):R(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(J){M!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),M=J)}function oe(J){J!==id?(ue(i.CULL_FACE),J!==D&&(J===vh?i.cullFace(i.BACK):J===sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):R(i.CULL_FACE),D=J}function H(J){J!==P&&(N&&i.lineWidth(J),P=J)}function X(J,Ae,xe){J?(ue(i.POLYGON_OFFSET_FILL),(A!==Ae||U!==xe)&&(A=Ae,U=xe,a.getReversed()&&(Ae=-Ae,xe=-xe),i.polygonOffset(Ae,xe))):R(i.POLYGON_OFFSET_FILL)}function ae(J){J?ue(i.SCISSOR_TEST):R(i.SCISSOR_TEST)}function Z(J){J===void 0&&(J=i.TEXTURE0+k-1),W!==J&&(i.activeTexture(J),W=J)}function ee(J,Ae,xe){xe===void 0&&(W===null?xe=i.TEXTURE0+k-1:xe=W);let Ne=j[xe];Ne===void 0&&(Ne={type:void 0,texture:void 0},j[xe]=Ne),(Ne.type!==J||Ne.texture!==Ae)&&(W!==xe&&(i.activeTexture(xe),W=xe),i.bindTexture(J,Ae||he[J]),Ne.type=J,Ne.texture=Ae)}function z(){let J=j[W];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(J){Qe("WebGLState:",J)}}function Se(){try{i.compressedTexImage3D(...arguments)}catch(J){Qe("WebGLState:",J)}}function Re(){try{i.texSubImage2D(...arguments)}catch(J){Qe("WebGLState:",J)}}function re(){try{i.texSubImage3D(...arguments)}catch(J){Qe("WebGLState:",J)}}function Le(){try{i.compressedTexSubImage2D(...arguments)}catch(J){Qe("WebGLState:",J)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(J){Qe("WebGLState:",J)}}function ve(){try{i.texStorage2D(...arguments)}catch(J){Qe("WebGLState:",J)}}function F(){try{i.texStorage3D(...arguments)}catch(J){Qe("WebGLState:",J)}}function L(){try{i.texImage2D(...arguments)}catch(J){Qe("WebGLState:",J)}}function $(){try{i.texImage3D(...arguments)}catch(J){Qe("WebGLState:",J)}}function fe(J){return f[J]!==void 0?f[J]:i.getParameter(J)}function ce(J,Ae){f[J]!==Ae&&(i.pixelStorei(J,Ae),f[J]=Ae)}function we(J){K.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),K.copy(J))}function Ce(J){le.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),le.copy(J))}function me(J,Ae){let xe=o.get(Ae);xe===void 0&&(xe=new WeakMap,o.set(Ae,xe));let Ne=xe.get(J);Ne===void 0&&(Ne=i.getUniformBlockIndex(Ae,J.name),i.uniformBlockBinding(Ae,Ne,Ne),xe.set(J,Ne))}function _e(J,Ae,xe){let Fe=o.get(Ae).get(J);l[Fe]!==xe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Fe,xe),l[Fe]=xe)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},W=null,j={},p={},l={},d=new WeakMap,m=[],u=null,b=!1,g=null,v=null,_=null,x=null,S=null,E=null,y=null,w=new ze(0,0,0),C=0,T=!1,M=null,D=null,P=null,A=null,U=null,K.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:ue,disable:R,bindFramebuffer:Y,drawBuffers:te,useProgram:pe,setBlending:Ee,setMaterial:I,setFlipSided:ne,setCullFace:oe,setLineWidth:H,setPolygonOffset:X,setScissorTest:ae,activeTexture:Z,bindTexture:ee,unbindTexture:z,compressedTexImage2D:be,compressedTexImage3D:Se,texImage2D:L,texImage3D:$,pixelStorei:ce,getParameter:fe,updateUBOMapping:me,uniformBlockBinding:_e,texStorage2D:ve,texStorage3D:F,texSubImage2D:Re,texSubImage3D:re,compressedTexSubImage2D:Le,compressedTexSubImage3D:Ie,scissor:we,viewport:Ce,reset:De}}function Y_(i,e,t,n,s,r,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new Pe,h=new WeakMap,f=new Set,p,d=new WeakMap,m=new Set,u=new FinalizationRegistry(F=>m.delete(F)),b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,L){return b?new OffscreenCanvas(F,L):Lr("canvas")}function v(F,L,$){let fe=1,ce=ve(F);if((ce.width>$||ce.height>$)&&(fe=$/Math.max(ce.width,ce.height)),fe<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let we=Math.floor(fe*ce.width),Ce=Math.floor(fe*ce.height);p===void 0&&(p=g(we,Ce));let me=L?g(we,Ce):p;return me.width=we,me.height=Ce,me.getContext("2d").drawImage(F,0,0,we,Ce),Ze("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+we+"x"+Ce+")."),me}else return"data"in F&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),F;return F}function _(F){return F.generateMipmaps}function x(F){i.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(F,L,$,fe,ce,we=!1){if(F!==null){if(i[F]!==void 0)return i[F];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ce;fe&&(Ce=e.get("EXT_texture_norm16"),Ce||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=L;if(L===i.RED&&($===i.FLOAT&&(me=i.R32F),$===i.HALF_FLOAT&&(me=i.R16F),$===i.UNSIGNED_BYTE&&(me=i.R8),$===i.UNSIGNED_SHORT&&Ce&&(me=Ce.R16_EXT),$===i.SHORT&&Ce&&(me=Ce.R16_SNORM_EXT)),L===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(me=i.R8UI),$===i.UNSIGNED_SHORT&&(me=i.R16UI),$===i.UNSIGNED_INT&&(me=i.R32UI),$===i.BYTE&&(me=i.R8I),$===i.SHORT&&(me=i.R16I),$===i.INT&&(me=i.R32I)),L===i.RG&&($===i.FLOAT&&(me=i.RG32F),$===i.HALF_FLOAT&&(me=i.RG16F),$===i.UNSIGNED_BYTE&&(me=i.RG8),$===i.UNSIGNED_SHORT&&Ce&&(me=Ce.RG16_EXT),$===i.SHORT&&Ce&&(me=Ce.RG16_SNORM_EXT)),L===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(me=i.RG8UI),$===i.UNSIGNED_SHORT&&(me=i.RG16UI),$===i.UNSIGNED_INT&&(me=i.RG32UI),$===i.BYTE&&(me=i.RG8I),$===i.SHORT&&(me=i.RG16I),$===i.INT&&(me=i.RG32I)),L===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(me=i.RGB8UI),$===i.UNSIGNED_SHORT&&(me=i.RGB16UI),$===i.UNSIGNED_INT&&(me=i.RGB32UI),$===i.BYTE&&(me=i.RGB8I),$===i.SHORT&&(me=i.RGB16I),$===i.INT&&(me=i.RGB32I)),L===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),$===i.UNSIGNED_INT&&(me=i.RGBA32UI),$===i.BYTE&&(me=i.RGBA8I),$===i.SHORT&&(me=i.RGBA16I),$===i.INT&&(me=i.RGBA32I)),L===i.RGB&&($===i.UNSIGNED_SHORT&&Ce&&(me=Ce.RGB16_EXT),$===i.SHORT&&Ce&&(me=Ce.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(me=i.R11F_G11F_B10F)),L===i.RGBA){let _e=we?Ra:ut.getTransfer(ce);$===i.FLOAT&&(me=i.RGBA32F),$===i.HALF_FLOAT&&(me=i.RGBA16F),$===i.UNSIGNED_BYTE&&(me=_e===_t?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Ce&&(me=Ce.RGBA16_EXT),$===i.SHORT&&Ce&&(me=Ce.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function y(F,L){let $;return F?L===null||L===bi||L===$s?$=i.DEPTH24_STENCIL8:L===si?$=i.DEPTH32F_STENCIL8:L===Yr&&($=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===bi||L===$s?$=i.DEPTH_COMPONENT24:L===si?$=i.DEPTH_COMPONENT32F:L===Yr&&($=i.DEPTH_COMPONENT16),$}function w(F,L){return _(F)===!0||F.isFramebufferTexture&&F.minFilter!==Vt&&F.minFilter!==kt?Math.log2(Math.max(L.width,L.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?L.mipmaps.length:1}function C(F){let L=new WeakRef(F);n.get(F).__ref=L,m.add(L),u.register(F,L,L)}function T(F){let L=n.get(F).__ref;L!==void 0&&(m.delete(L),u.unregister(L))}function M(F){P(F.target)}function D(F){A(F.target)}function P(F){F.removeEventListener("dispose",M),T(F),k(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&f.delete(F)}function A(F){F.removeEventListener("dispose",D),T(F),G(F)}function U(){for(let F of m){let L=F.deref();L!==void 0&&(L.isRenderTarget===!0?A(L):P(L))}m.clear(),f.clear()}function k(F){let L=n.get(F);if(L.__webglInit===void 0)return;let $=F.source,fe=d.get($);if(fe){let ce=fe[L.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&N(F),Object.keys(fe).length===0&&d.delete($)}n.remove(F)}function N(F){let L=n.get(F);i.deleteTexture(L.__webglTexture);let $=F.source,fe=d.get($);delete fe[L.__cacheKey],a.memory.textures--}function G(F){let L=n.get(F);L.__depthDisposeCallback&&L.__depthDisposeCallback();let $=F.depthTexture;if($&&$.renderTarget===F&&P($),F.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(L.__webglFramebuffer[ce]))for(let we=0;we<L.__webglFramebuffer[ce].length;we++)i.deleteFramebuffer(L.__webglFramebuffer[ce][we]);else i.deleteFramebuffer(L.__webglFramebuffer[ce]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[ce])}else{if(Array.isArray(L.__webglFramebuffer))for(let ce=0;ce<L.__webglFramebuffer.length;ce++)i.deleteFramebuffer(L.__webglFramebuffer[ce]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let ce=0;ce<L.__webglColorRenderbuffer.length;ce++)L.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[ce]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let fe=F.textures;for(let ce=0,we=fe.length;ce<we;ce++){let Ce=n.get(fe[ce]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),a.memory.textures--),n.remove(fe[ce])}n.remove(F)}let O=0;function W(){O=0}function j(){return O}function q(F){O=F}function Q(){let F=O;return F>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,F}function K(F){let L=[];return L.push(F.wrapS),L.push(F.wrapT),L.push(F.wrapR||0),L.push(F.magFilter),L.push(F.minFilter),L.push(F.anisotropy),L.push(F.internalFormat),L.push(F.format),L.push(F.type),L.push(F.generateMipmaps),L.push(F.mipmapsAutoUpdate),L.push(F.premultiplyAlpha),L.push(F.flipY),L.push(F.unpackAlignment),L.push(F.colorSpace),L.join()}function le(F,L){let $=n.get(F);if(F.isVideoTexture&&Le(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&$.__version!==F.version){let fe=F.image;if(fe===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{I($,F,L);return}}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+L)}function ye(F,L){let $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){I($,F,L);return}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+L)}function he(F,L){let $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){I($,F,L);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+L)}function ue(F,L){let $=n.get(F);if(F.version>0&&$.__version!==F.version){ne($,F,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+L)}let R={[ds]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Uc]:i.MIRRORED_REPEAT},Y={[Vt]:i.NEAREST,[Td]:i.NEAREST_MIPMAP_NEAREST,[ho]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[pl]:i.LINEAR_MIPMAP_NEAREST,[Dn]:i.LINEAR_MIPMAP_LINEAR},te={[Pd]:i.NEVER,[Dh]:i.ALWAYS,[Id]:i.LESS,[Ih]:i.LEQUAL,[Ld]:i.EQUAL,[Lh]:i.GEQUAL,[Dd]:i.GREATER,[Fd]:i.NOTEQUAL};function pe(F,L){if(L.type===si&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===kt||L.magFilter===pl||L.magFilter===ho||L.magFilter===Dn||L.minFilter===kt||L.minFilter===pl||L.minFilter===ho||L.minFilter===Dn)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,R[L.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,R[L.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,R[L.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Y[L.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Y[L.minFilter]),L.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,te[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Vt||L.minFilter!==ho&&L.minFilter!==Dn||L.type===si&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function Me(F,L){let $=!1;F.__webglInit===void 0&&(F.__webglInit=!0,L.addEventListener("dispose",M),C(L));let fe=L.source,ce=d.get(fe);ce===void 0&&(ce={},d.set(fe,ce));let we=K(L);if(we!==F.__cacheKey){ce[we]===void 0&&(ce[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ce[we].usedTimes++;let Ce=ce[F.__cacheKey];Ce!==void 0&&(ce[F.__cacheKey].usedTimes--,Ce.usedTimes===0&&N(L)),F.__cacheKey=we,F.__webglTexture=ce[we].texture}return $}function se(F,L,$){return Math.floor(Math.floor(F/$)/L)}function Ee(F,L,$,fe){let we=F.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,$,fe,L.data);else{we.sort((J,Ae)=>J.start-Ae.start);let Ce=0;for(let J=1;J<we.length;J++){let Ae=we[Ce],xe=we[J],Ne=Ae.start+Ae.count,Fe=se(xe.start,L.width,4),Ue=se(Ae.start,L.width,4);xe.start<=Ne+1&&Fe===Ue&&se(xe.start+xe.count-1,L.width,4)===Fe?Ae.count=Math.max(Ae.count,xe.start+xe.count-Ae.start):(++Ce,we[Ce]=xe)}we.length=Ce+1;let me=t.getParameter(i.UNPACK_ROW_LENGTH),_e=t.getParameter(i.UNPACK_SKIP_PIXELS),De=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let J=0,Ae=we.length;J<Ae;J++){let xe=we[J],Ne=Math.floor(xe.start/4),Fe=Math.ceil(xe.count/4),Ue=Ne%L.width,Ye=Math.floor(Ne/L.width),ct=Fe,ke=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,Ue,Ye,ct,ke,$,fe,L.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,me),t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function I(F,L,$){let fe=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(fe=i.TEXTURE_3D);let ce=Me(F,L),we=L.source;t.bindTexture(fe,F.__webglTexture,i.TEXTURE0+$);let Ce=n.get(we);if(we.version!==Ce.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let ke=ut.getPrimaries(ut.workingColorSpace),Je=L.colorSpace===Gn?null:ut.getPrimaries(L.colorSpace),ot=L.colorSpace===Gn||ke===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment);let _e=v(L.image,!1,s.maxTextureSize);_e=Ie(L,_e);let De=r.convert(L.format,L.colorSpace),J=r.convert(L.type),Ae=E(L.internalFormat,De,J,L.normalized,L.colorSpace,L.isVideoTexture);pe(fe,L);let xe,Ne=L.mipmaps,Fe=L.isVideoTexture!==!0,Ue=Ce.__version===void 0||ce===!0,Ye=we.dataReady,ct=w(L,_e);if(L.isDepthTexture)Ae=y(L.format===Zi,L.type),Ue&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,Ae,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,Ae,_e.width,_e.height,0,De,J,null));else if(L.isDataTexture)if(Ne.length>0){Fe&&Ue&&t.texStorage2D(i.TEXTURE_2D,ct,Ae,Ne[0].width,Ne[0].height);for(let ke=0,Je=Ne.length;ke<Je;ke++)xe=Ne[ke],Fe?Ye&&t.texSubImage2D(i.TEXTURE_2D,ke,0,0,xe.width,xe.height,De,J,xe.data):t.texImage2D(i.TEXTURE_2D,ke,Ae,xe.width,xe.height,0,De,J,xe.data);L.generateMipmaps=!1}else Fe?(Ue&&t.texStorage2D(i.TEXTURE_2D,ct,Ae,_e.width,_e.height),Ye&&Ee(L,_e,De,J)):t.texImage2D(i.TEXTURE_2D,0,Ae,_e.width,_e.height,0,De,J,_e.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Fe&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Ae,Ne[0].width,Ne[0].height,_e.depth);for(let ke=0,Je=Ne.length;ke<Je;ke++)if(xe=Ne[ke],L.format!==Jt)if(De!==null)if(Fe){if(Ye)if(L.layerUpdates.size>0){let ot=Vh(xe.width,xe.height,L.format,L.type);for(let Ge of L.layerUpdates){let Ct=xe.data.subarray(Ge*ot/xe.data.BYTES_PER_ELEMENT,(Ge+1)*ot/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ke,0,0,Ge,xe.width,xe.height,1,De,Ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ke,0,0,0,xe.width,xe.height,_e.depth,De,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ke,Ae,xe.width,xe.height,_e.depth,0,xe.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ke,0,0,0,xe.width,xe.height,_e.depth,De,J,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ke,Ae,xe.width,xe.height,_e.depth,0,De,J,xe.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{Fe&&Ue&&t.texStorage2D(i.TEXTURE_2D,ct,Ae,Ne[0].width,Ne[0].height);for(let ke=0,Je=Ne.length;ke<Je;ke++)xe=Ne[ke],L.format!==Jt?De!==null?Fe?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,ke,0,0,xe.width,xe.height,De,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,ke,Ae,xe.width,xe.height,0,xe.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?Ye&&t.texSubImage2D(i.TEXTURE_2D,ke,0,0,xe.width,xe.height,De,J,xe.data):t.texImage2D(i.TEXTURE_2D,ke,Ae,xe.width,xe.height,0,De,J,xe.data)}else if(L.isDataArrayTexture)if(Fe){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Ae,_e.width,_e.height,_e.depth),Ye)if(L.layerUpdates.size>0){let ke=Vh(_e.width,_e.height,L.format,L.type);for(let Je of L.layerUpdates){let ot=_e.data.subarray(Je*ke/_e.data.BYTES_PER_ELEMENT,(Je+1)*ke/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,_e.width,_e.height,1,De,J,ot)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,De,J,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,_e.width,_e.height,_e.depth,0,De,J,_e.data);else if(L.isData3DTexture)Fe?(Ue&&t.texStorage3D(i.TEXTURE_3D,ct,Ae,_e.width,_e.height,_e.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,De,J,_e.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,_e.width,_e.height,_e.depth,0,De,J,_e.data);else if(L.isFramebufferTexture){if(Ue)if(Fe)t.texStorage2D(i.TEXTURE_2D,ct,Ae,_e.width,_e.height);else{let ke=_e.width,Je=_e.height;for(let ot=0;ot<ct;ot++)t.texImage2D(i.TEXTURE_2D,ot,Ae,ke,Je,0,De,J,null),ke>>=1,Je>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in i){let ke=i.canvas;if(ke.hasAttribute("layoutsubtree")||ke.setAttribute("layoutsubtree","true"),_e.parentNode!==ke){ke.appendChild(_e),f.add(L),ke.onpaint=Je=>{let ot=Je.changedElements;for(let Ge of f)ot.includes(Ge.image)&&(Ge.needsUpdate=!0)},ke.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,_e);else{let ot=i.RGBA,Ge=i.RGBA,Ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ot,Ge,Ct,_e)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Fe&&Ue){let ke=ve(Ne[0]);t.texStorage2D(i.TEXTURE_2D,ct,Ae,ke.width,ke.height)}for(let ke=0,Je=Ne.length;ke<Je;ke++)xe=Ne[ke],Fe?Ye&&t.texSubImage2D(i.TEXTURE_2D,ke,0,0,De,J,xe):t.texImage2D(i.TEXTURE_2D,ke,Ae,De,J,xe);L.generateMipmaps=!1}else if(Fe){if(Ue){let ke=ve(_e);t.texStorage2D(i.TEXTURE_2D,ct,Ae,ke.width,ke.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,J,_e)}else t.texImage2D(i.TEXTURE_2D,0,Ae,De,J,_e);_(L)&&L.mipmapsAutoUpdate===!0&&x(fe),Ce.__version=we.version,L.onUpdate&&L.onUpdate(L)}F.__version=L.version}function ne(F,L,$){if(L.image.length!==6)return;let fe=Me(F,L),ce=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+$);let we=n.get(ce);if(ce.version!==we.__version||fe===!0){t.activeTexture(i.TEXTURE0+$);let Ce=ut.getPrimaries(ut.workingColorSpace),me=L.colorSpace===Gn?null:ut.getPrimaries(L.colorSpace),_e=L.colorSpace===Gn||Ce===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let De=L.isCompressedTexture||L.image[0].isCompressedTexture,J=L.image[0]&&L.image[0].isDataTexture,Ae=[];for(let Ge=0;Ge<6;Ge++)!De&&!J?Ae[Ge]=v(L.image[Ge],!0,s.maxCubemapSize):Ae[Ge]=J?L.image[Ge].image:L.image[Ge],Ae[Ge]=Ie(L,Ae[Ge]);let xe=Ae[0],Ne=r.convert(L.format,L.colorSpace),Fe=r.convert(L.type),Ue=E(L.internalFormat,Ne,Fe,L.normalized,L.colorSpace),Ye=L.isVideoTexture!==!0,ct=we.__version===void 0||fe===!0,ke=ce.dataReady,Je=w(L,xe);pe(i.TEXTURE_CUBE_MAP,L);let ot;if(L.isDepthTexture){if(Ue=y(L.format===Zi,L.type),ct)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ue,xe.width,xe.height);else for(let Ge=0;Ge<6;Ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ue,xe.width,xe.height,0,Ne,Fe,null)}else if(De){Ye&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Ue,xe.width,xe.height);for(let Ge=0;Ge<6;Ge++){ot=Ae[Ge].mipmaps;for(let Ct=0;Ct<ot.length;Ct++){let on=ot[Ct];L.format!==Jt?Ne!==null?Ye?ke&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ct,0,0,on.width,on.height,Ne,on.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ct,Ue,on.width,on.height,0,on.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ct,0,0,on.width,on.height,Ne,Fe,on.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ct,Ue,on.width,on.height,0,Ne,Fe,on.data)}}}else{if(ot=L.mipmaps,Ye&&ct){ot.length>0&&Je++;let Ge=ve(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Ue,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(J){Ye?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,Ae[Ge].width,Ae[Ge].height,Ne,Fe,Ae[Ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ue,Ae[Ge].width,Ae[Ge].height,0,Ne,Fe,Ae[Ge].data);for(let Ct=0;Ct<ot.length;Ct++){let ss=ot[Ct].image[Ge].image;Ye?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ct+1,0,0,ss.width,ss.height,Ne,Fe,ss.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ct+1,Ue,ss.width,ss.height,0,Ne,Fe,ss.data)}}else{Ye?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,Ne,Fe,Ae[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ue,Ne,Fe,Ae[Ge]);for(let Ct=0;Ct<ot.length;Ct++){let on=ot[Ct];Ye?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ct+1,0,0,Ne,Fe,on.image[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ct+1,Ue,Ne,Fe,on.image[Ge])}}}_(L)&&L.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),we.__version=ce.version,L.onUpdate&&L.onUpdate(L)}F.__version=L.version}function oe(F,L,$,fe,ce,we){let Ce=r.convert($.format,$.colorSpace),me=r.convert($.type),_e=E($.internalFormat,Ce,me,$.normalized,$.colorSpace),De=n.get(L),J=n.get($);if(J.__renderTarget=L,!De.__hasExternalTextures){let Ae=Math.max(1,L.width>>we),xe=Math.max(1,L.height>>we);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,we,_e,Ae,xe,L.depth,0,Ce,me,null):t.texImage2D(ce,we,_e,Ae,xe,0,Ce,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),re(L)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ce,J.__webglTexture,0,Re(L)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,ce,J.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function H(F,L,$){if(i.bindRenderbuffer(i.RENDERBUFFER,F),L.depthBuffer){let fe=L.depthTexture,ce=fe&&fe.isDepthTexture?fe.type:null,we=y(L.stencilBuffer,ce),Ce=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(L)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(L),we,L.width,L.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(L),we,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,we,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,F)}else{let fe=L.textures;for(let ce=0;ce<fe.length;ce++){let we=fe[ce],Ce=r.convert(we.format,we.colorSpace),me=r.convert(we.type),_e=E(we.internalFormat,Ce,me,we.normalized,we.colorSpace);re(L)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(L),_e,L.width,L.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(L),_e,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,_e,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function X(F,L,$){let fe=L.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(L.depthTexture);ce.__renderTarget=L;let we=fe?L.depthTexture.image[0]:L.depthTexture.image;(!ce.__webglTexture||we.width!==L.width||we.height!==L.height)&&(we.width=L.width,we.height=L.height,L.depthTexture.needsUpdate=!0),fe?ue(L.depthTexture,0):le(L.depthTexture,0);let Ce=ce.__webglTexture,me=Re(L),_e=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,De=L.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(L.depthTexture.format===Wi)re(L)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,_e,Ce,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,De,_e,Ce,0);else if(L.depthTexture.format===Zi)re(L)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,_e,Ce,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,De,_e,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(F){let L=n.get(F),$=F.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==F.depthTexture){let fe=F.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),fe){let ce=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,fe.removeEventListener("dispose",ce)};fe.addEventListener("dispose",ce),L.__depthDisposeCallback=ce}L.__boundDepthTexture=fe}if(F.depthTexture&&!L.__autoAllocateDepthBuffer)if($)for(let fe=0;fe<6;fe++)X(L.__webglFramebuffer[fe],F,fe);else F.texture.mipmaps.length>0?X(L.__webglFramebuffer[0],F,0):X(L.__webglFramebuffer,F,0);else if($){L.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[fe]),L.__webglDepthbuffer[fe]===void 0)L.__webglDepthbuffer[fe]=i.createRenderbuffer(),H(L.__webglDepthbuffer[fe],F,!1);else{let ce=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=L.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,we)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),H(L.__webglDepthbuffer,F,!1);else{let ce=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(F,L,$){let fe=n.get(F);L!==void 0&&oe(fe.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&ae(F)}function ee(F){let L=F.texture,$=n.get(F),fe=n.get(L);F.addEventListener("dispose",D),C(F);let ce=F.textures,we=F.isWebGLCubeRenderTarget===!0,Ce=ce.length>1;if(Ce||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=L.version,a.memory.textures++),we){$.__webglFramebuffer=[];for(let me=0;me<6;me++)if(L.mipmaps.length>0){$.__webglFramebuffer[me]=[];for(let _e=0;_e<L.mipmaps.length;_e++)$.__webglFramebuffer[me][_e]=i.createFramebuffer()}else $.__webglFramebuffer[me]=i.createFramebuffer()}else{if(L.mipmaps.length>0){$.__webglFramebuffer=[];for(let me=0;me<L.mipmaps.length;me++)$.__webglFramebuffer[me]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let me=0,_e=ce.length;me<_e;me++){let De=n.get(ce[me]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&re(F)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let me=0;me<ce.length;me++){let _e=ce[me];$.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[me]);let De=r.convert(_e.format,_e.colorSpace),J=r.convert(_e.type),Ae=E(_e.internalFormat,De,J,_e.normalized,_e.colorSpace,F.isXRRenderTarget===!0),xe=Re(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,Ae,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,$.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),H($.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),pe(i.TEXTURE_CUBE_MAP,L);for(let me=0;me<6;me++)if(L.mipmaps.length>0)for(let _e=0;_e<L.mipmaps.length;_e++)oe($.__webglFramebuffer[me][_e],F,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,_e);else oe($.__webglFramebuffer[me],F,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);_(L)?x(i.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let me=0,_e=ce.length;me<_e;me++){let De=ce[me],J=n.get(De),Ae=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Ae=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,J.__webglTexture),pe(Ae,De),oe($.__webglFramebuffer,F,De,i.COLOR_ATTACHMENT0+me,Ae,0),_(De)&&x(Ae)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(me=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,fe.__webglTexture),pe(me,L),L.mipmaps.length>0)for(let _e=0;_e<L.mipmaps.length;_e++)oe($.__webglFramebuffer[_e],F,L,i.COLOR_ATTACHMENT0,me,_e);else oe($.__webglFramebuffer,F,L,i.COLOR_ATTACHMENT0,me,0);_(L)?x(me):L.mipmaps.length>0&&i.texParameteri(me,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&ae(F)}function z(F){let L=F.textures;for(let $=0,fe=L.length;$<fe;$++){let ce=L[$];if(_(ce)&&ce.mipmapsAutoUpdate===!0){let we=S(F),Ce=n.get(ce).__webglTexture;t.bindTexture(we,Ce),x(we),t.unbindTexture()}}}let be=[];function Se(F){if(F.samples>0){if(re(F)===!1){let L=F.textures,$=F.width,fe=F.height,ce=i.COLOR_BUFFER_BIT,we=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(F),me=L.length>1;if(me)for(let De=0;De<L.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let De=0;De<L.length;De++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[De]);let J=n.get(L[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,$,fe,0,0,$,fe,ce,i.NEAREST),l===!0&&(be.length=0,be.push(i.COLOR_ATTACHMENT0+De),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&be.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let De=0;De<L.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[De]);let J=n.get(L[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,J,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let L=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function Re(F){return Math.min(s.maxSamples,F.samples)}function re(F){let L=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Le(F){let L=a.render.frame;h.get(F)!==L&&(h.set(F,L),F.update())}function Ie(F,L){let $=F.colorSpace,fe=F.format,ce=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||$!==Aa&&$!==Gn&&(ut.getTransfer($)===_t?(fe!==Jt||ce!==Hn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",$)),L}function ve(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(o.width=F.naturalWidth||F.width,o.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(o.width=F.displayWidth,o.height=F.displayHeight):(o.width=F.width,o.height=F.height),o}this.allocateTextureUnit=Q,this.resetTextureUnits=W,this.getTextureUnits=j,this.setTextureUnits=q,this.setTexture2D=le,this.setTexture2DArray=ye,this.setTexture3D=he,this.setTextureCube=ue,this.rebindTextures=Z,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=re,this.dispose=U}function K_(i,e){function t(n,s=Gn){let r,a=ut.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eh)return i.BYTE;if(n===Th)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===Ch)return i.ALPHA;if(n===Ph)return i.RGB;if(n===Jt)return i.RGBA;if(n===Wi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Qs)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===Ml||n===Sl||n===wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Tl||n===Al||n===Rl||n===Cl||n===go||n===Pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===El||n===Tl)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Al)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rl)return r.COMPRESSED_R11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===go)return r.COMPRESSED_RG11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Il||n===Ll||n===Dl||n===Fl||n===Nl||n===Ul||n===kl||n===Bl||n===Ol||n===zl||n===Hl||n===Gl||n===Vl||n===Wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Il)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ql||n===Xl||n===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ql)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Kl||n===bo||n===Jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var J_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z_=`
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

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ba(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:J_,fragmentShader:Z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends di{constructor(e,t){super();let n=this,s=null,r=1,a=null,c="local-floor",l=1,o=null,h=null,f=null,p=null,d=null,m=null,u=typeof XRWebGLBinding<"u",b=new iu,g={},v=t.getContextAttributes(),_=null,x=null,S=[],E=[],y=new Pe,w=null,C=null,T=new Rn;T.viewport=new Dt;let M=new Rn;M.viewport=new Dt;let D=[T,M],P=new ll,A=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let le=S[K];return le===void 0&&(le=new kr,S[K]=le),le.getTargetRaySpace()},this.getControllerGrip=function(K){let le=S[K];return le===void 0&&(le=new kr,S[K]=le),le.getGripSpace()},this.getHand=function(K){let le=S[K];return le===void 0&&(le=new kr,S[K]=le),le.getHandSpace()};function k(K){let le=E.indexOf(K.inputSource);if(le===-1)return;let ye=S[le];ye!==void 0&&(ye.update(K.inputSource,K.frame,o||a),ye.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",G);for(let K=0;K<S.length;K++){let le=E[K];le!==null&&(E[K]=null,S[K].disconnect(le))}A=null,U=null,b.reset();for(let K in g)delete g[K];if(e.setRenderTarget(_),d=null,p=null,f=null,s=null,x=null,Q.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){c=K,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(K){o=K},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&u&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",N),s.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),u&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,he=null,ue=null;v.depth&&(ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=v.stencil?Zi:Wi,he=v.stencil?$s:bi);let R={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(R),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new Zt(p.textureWidth,p.textureHeight,{format:Jt,type:Hn,depthTexture:new Xi(p.textureWidth,p.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ye={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Zt(d.framebufferWidth,d.framebufferHeight,{format:Jt,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),o=null,a=await s.requestReferenceSpace(c),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function G(K){for(let le=0;le<K.removed.length;le++){let ye=K.removed[le],he=E.indexOf(ye);he>=0&&(E[he]=null,S[he].disconnect(ye))}for(let le=0;le<K.added.length;le++){let ye=K.added[le],he=E.indexOf(ye);if(he===-1){for(let R=0;R<S.length;R++)if(R>=E.length){E.push(ye),he=R;break}else if(E[R]===null){E[R]=ye,he=R;break}if(he===-1)break}let ue=S[he];ue&&ue.connect(ye)}}function O(K,le){le===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(le.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let le=K.near,ye=K.far;b.texture!==null&&(b.depthNear>0&&(le=b.depthNear),b.depthFar>0&&(ye=b.depthFar)),P.near=M.near=T.near=le,P.far=M.far=T.far=ye,(A!==P.near||U!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),A=P.near,U=P.far),P.layers.mask=K.layers.mask|6,T.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let he=K.parent,ue=P.cameras;O(P,he);for(let R=0;R<ue.length;R++)O(ue[R],he);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),W(K,P,he)};function W(K,le,ye){ye===null?K.matrix.copy(le.matrixWorld):(K.matrix.copy(ye.matrixWorld),K.matrix.invert(),K.matrix.multiply(le.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Fr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(P)},this.getCameraTexture=function(K){return g[K]};let j=null;function q(K,le){if(h=le.getViewerPose(o||a),m=le,h!==null){let ye=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let he=!1;ye.length!==P.cameras.length&&(P.cameras.length=0,he=!0);for(let te=0;te<ye.length;te++){let pe=ye[te],Me=null;if(d!==null)Me=d.getViewport(pe);else{let Ee=f.getViewSubImage(p,pe);Me=Ee.viewport,te===0&&(e.setRenderTargetTextures(x,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(x))}let se=D[te];se===void 0&&(se=new Rn,se.layers.enable(te),se.viewport=new Dt,D[te]=se),se.matrix.fromArray(pe.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(pe.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Me.x,Me.y,Me.width,Me.height),te===0&&(P.matrix.copy(se.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),he===!0&&P.cameras.push(se)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){f=n.getBinding();let te=f.getDepthInformation(ye[0]);te&&te.isValid&&te.texture&&b.init(te,s.renderState)}if(ue&&ue.includes("camera-access")&&u){e.state.unbindTexture(),f=n.getBinding();for(let te=0;te<ye.length;te++){let pe=ye[te].camera;if(pe){let Me=g[pe];Me||(Me=new Ba,g[pe]=Me);let se=f.getCameraImage(pe);Me.sourceTexture=se}}}}for(let ye=0;ye<S.length;ye++){let he=E[ye],ue=S[ye];he!==null&&ue!==void 0&&ue.update(he,le,o||a)}j&&j(K,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),m=null}let Q=new gp;Q.setAnimationLoop(q),this.setAnimationLoop=function(K){j=K},this.dispose=function(){}}},$_=new et,Tp=new it;Tp.set(-1,0,0,0,1,0,0,0,1);function Q_(i,e){function t(b,g){b.matrixAutoUpdate===!0&&b.updateMatrix(),g.value.copy(b.matrix)}function n(b,g){g.color.getRGB(b.fogColor.value,zh(i)),g.isFog?(b.fogNear.value=g.near,b.fogFar.value=g.far):g.isFogExp2&&(b.fogDensity.value=g.density)}function s(b,g,v,_,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(b,g):g.isMeshLambertMaterial?(r(b,g),g.envMap&&(b.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(b,g),f(b,g)):g.isMeshPhongMaterial?(r(b,g),h(b,g),g.envMap&&(b.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(b,g),p(b,g),g.isMeshPhysicalMaterial&&d(b,g,x)):g.isMeshMatcapMaterial?(r(b,g),m(b,g)):g.isMeshDepthMaterial?r(b,g):g.isMeshDistanceMaterial?(r(b,g),u(b,g)):g.isMeshNormalMaterial?r(b,g):g.isLineBasicMaterial?(a(b,g),g.isLineDashedMaterial&&c(b,g)):g.isPointsMaterial?l(b,g,v,_):g.isSpriteMaterial?o(b,g):g.isShadowMaterial?(b.color.value.copy(g.color),b.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(b,g){b.opacity.value=g.opacity,g.color&&b.diffuse.value.copy(g.color),g.emissive&&b.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(b.map.value=g.map,t(g.map,b.mapTransform)),g.alphaMap&&(b.alphaMap.value=g.alphaMap,t(g.alphaMap,b.alphaMapTransform)),g.bumpMap&&(b.bumpMap.value=g.bumpMap,t(g.bumpMap,b.bumpMapTransform),b.bumpScale.value=g.bumpScale,g.side===bn&&(b.bumpScale.value*=-1)),g.normalMap&&(b.normalMap.value=g.normalMap,t(g.normalMap,b.normalMapTransform),b.normalScale.value.copy(g.normalScale),g.side===bn&&b.normalScale.value.negate()),g.displacementMap&&(b.displacementMap.value=g.displacementMap,t(g.displacementMap,b.displacementMapTransform),b.displacementScale.value=g.displacementScale,b.displacementBias.value=g.displacementBias),g.emissiveMap&&(b.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,b.emissiveMapTransform)),g.specularMap&&(b.specularMap.value=g.specularMap,t(g.specularMap,b.specularMapTransform)),g.alphaTest>0&&(b.alphaTest.value=g.alphaTest);let v=e.get(g),_=v.envMap,x=v.envMapRotation;_&&(b.envMap.value=_,b.envMapRotation.value.setFromMatrix4($_.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(Tp),b.reflectivity.value=g.reflectivity,b.ior.value=g.ior,b.refractionRatio.value=g.refractionRatio),g.lightMap&&(b.lightMap.value=g.lightMap,b.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,b.lightMapTransform)),g.aoMap&&(b.aoMap.value=g.aoMap,b.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,b.aoMapTransform))}function a(b,g){b.diffuse.value.copy(g.color),b.opacity.value=g.opacity,g.map&&(b.map.value=g.map,t(g.map,b.mapTransform))}function c(b,g){b.dashSize.value=g.dashSize,b.totalSize.value=g.dashSize+g.gapSize,b.scale.value=g.scale}function l(b,g,v,_){b.diffuse.value.copy(g.color),b.opacity.value=g.opacity,b.size.value=g.size*v,b.scale.value=_*.5,g.map&&(b.map.value=g.map,t(g.map,b.uvTransform)),g.alphaMap&&(b.alphaMap.value=g.alphaMap,t(g.alphaMap,b.alphaMapTransform)),g.alphaTest>0&&(b.alphaTest.value=g.alphaTest)}function o(b,g){b.diffuse.value.copy(g.color),b.opacity.value=g.opacity,b.rotation.value=g.rotation,g.map&&(b.map.value=g.map,t(g.map,b.mapTransform)),g.alphaMap&&(b.alphaMap.value=g.alphaMap,t(g.alphaMap,b.alphaMapTransform)),g.alphaTest>0&&(b.alphaTest.value=g.alphaTest)}function h(b,g){b.specular.value.copy(g.specular),b.shininess.value=Math.max(g.shininess,1e-4)}function f(b,g){g.gradientMap&&(b.gradientMap.value=g.gradientMap)}function p(b,g){b.metalness.value=g.metalness,g.metalnessMap&&(b.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,b.metalnessMapTransform)),b.roughness.value=g.roughness,g.roughnessMap&&(b.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,b.roughnessMapTransform)),g.envMap&&(b.envMapIntensity.value=g.envMapIntensity)}function d(b,g,v){b.ior.value=g.ior,g.diffuseRoughness>0&&(b.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),g.sheen>0&&(b.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),b.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(b.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,b.sheenColorMapTransform)),g.sheenRoughnessMap&&(b.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,b.sheenRoughnessMapTransform))),g.clearcoat>0&&(b.clearcoat.value=g.clearcoat,b.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(b.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,b.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(b.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bn&&b.clearcoatNormalScale.value.negate())),g.dispersion>0&&(b.dispersion.value=g.dispersion),g.retroreflectivity>0&&(b.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(b.iridescence.value=g.iridescence,b.iridescenceIOR.value=g.iridescenceIOR,b.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(b.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,b.iridescenceMapTransform)),g.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),g.transmission>0&&(b.transmission.value=g.transmission,b.transmissionSamplerMap.value=v.texture,b.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(b.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,b.transmissionMapTransform)),b.thickness.value=g.thickness,g.thicknessMap&&(b.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=g.attenuationDistance,b.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(b.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(b.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=g.specularIntensity,b.specularColor.value.copy(g.specularColor),g.specularColorMap&&(b.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,b.specularColorMapTransform)),g.specularIntensityMap&&(b.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,b.specularIntensityMapTransform))}function m(b,g){g.matcap&&(b.matcap.value=g.matcap)}function u(b,g){let v=e.get(g).light;b.referencePosition.value.setFromMatrixPosition(v.matrixWorld),b.nearDistance.value=v.shadow.camera.near,b.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ey(i,e,t,n){let s={},r={};function a(v,_){let x=_.program;n.uniformBlockBinding(v,x,s[v.id])}function c(v,_){let x=s[v.id];x===void 0&&(m(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",b));let S=_.program;n.updateUBOMapping(v,S);let E=e.render.frame;r[v.id]!==E&&(o(v),r[v.id]=E)}function l(v){let _=i.createBuffer(),x=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,x,S),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function o(v){let _=s[v.id],x=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,y=x.length;E<y;E++){let w=x[E];if(Array.isArray(w))for(let C=0,T=w.length;C<T;C++)h(w[C],E,C,S);else h(w,E,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,_,x,S){if(p(v,_,x,S)===!0){let E=v.__offset,y=v.value;if(Array.isArray(y)){let w=0;for(let C=0;C<y.length;C++){let T=y[C],M=u(T,!0);f(T,v.__data,w),w+=M.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function f(v,_,x){typeof v=="number"||typeof v=="boolean"?_[x]=v:v.isMatrix3?(_[x]=v.elements[0],_[x+1]=v.elements[1],_[x+2]=v.elements[2],_[x+3]=0,_[x+4]=v.elements[3],_[x+5]=v.elements[4],_[x+6]=v.elements[5],_[x+7]=0,_[x+8]=v.elements[6],_[x+9]=v.elements[7],_[x+10]=v.elements[8],_[x+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-x),x):v.toArray(_,x)}function p(v,_,x,S){let E=v.value,y=_+"_"+x;if(Array.isArray(E)){S[y]===void 0&&(S[y]=[]);let w=S[y],C=!1;for(let T=0;T<E.length;T++)d(E[T],w,T)===!0&&(C=!0);return C}return d(E,S,y)}function d(v,_,x){if(_[x]===void 0)return typeof v=="number"||typeof v=="boolean"?_[x]=v:ArrayBuffer.isView(v)?_[x]=v.slice():_[x]=v.clone(),!0;{let S=_[x];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return _[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function m(v){let _=v.uniforms,x=0,S=16;for(let y=0,w=_.length;y<w;y++){let C=Array.isArray(_[y])?_[y]:[_[y]];for(let T=0,M=C.length;T<M;T++){let D=C[T],P=Array.isArray(D.value)?D.value:[D.value],A=Array.isArray(_[y])||Array.isArray(D.value),U=x;for(let N=0,G=P.length;N<G;N++){let O=P[N],W=u(O,A),j=x%S,q=j%W.boundary,Q=j+q;x+=q,Q!==0&&S-Q<W.storage&&(x+=S-Q),N===0&&(U=x),x+=W.storage}let k=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new k((x-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let E=x%S;return E>0&&(x+=S-E),v.__size=x,v.__cache={},this}function u(v,_){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function b(v){let _=v.target;_.removeEventListener("dispose",b),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:c,dispose:g}}var ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function ny(){return Ri===null&&(Ri=new gn(ty,16,16,Ss,tn),Ri.name="DFG_LUT",Ri.minFilter=kt,Ri.magFilter=kt,Ri.wrapS=jn,Ri.wrapT=jn,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var e0=class{constructor(e={}){let{canvas:t=Ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:d=Hn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let u=d,b=new Set([_l,vl,xl]),g=new Set([Hn,bi,Yr,$s,gl,bl]),v=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,E=null,y=[],w=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,M=!1,D=null,P=null,A=null,U=null;this._outputColorSpace=Ut;let k=0,N=0,G=null,O=-1,W=null,j=new Dt,q=new Dt,Q=null,K=new ze(0),le=0,ye=t.width,he=t.height,ue=1,R=null,Y=null,te=new Dt(0,0,ye,he),pe=new Dt(0,0,ye,he),Me=!1,se=new mi,Ee=new Hc,I=!1,ne=!1,oe=new et,H=new V,X=new Dt,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function ee(){return G===null?ue:1}let z=n;function be(B,ie){return t.getContext(B,ie)}let Se,Re,re,Le,Ie,ve,F,L,$,fe,ce,we,Ce,me,_e,De,J,Ae,xe,Ne,Fe,Ue,Ye;try{let B={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),z===null){let ie="webgl2";if(z=be(ie,B),z===null)throw be(ie)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(B){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),Qe("WebGLRenderer: "+B.message),B}function ct(){Se=new dv(z),Se.init(),Fe=new K_(z,Se),Re=new nv(z,Se,e,Fe),re=new j_(z,Se),Re.reversedDepthBuffer&&p&&re.buffers.depth.setReversed(!0),P=z.createFramebuffer(),A=z.createFramebuffer(),U=z.createFramebuffer(),Le=new gv(z),Ie=new D_,ve=new Y_(z,Se,re,Ie,Re,Fe,Le),F=new fv(T),L=new x2(z),Ue=new ev(z,L),$=new pv(z,L,Le,Ue),fe=new xv(z,$,L,Ue,Le),Ae=new bv(z,Re,ve),_e=new iv(Ie),ce=new L_(T,F,Se,Re,Ue,_e),we=new Q_(T,Ie),Ce=new N_,me=new H_(Se),J=new Qx(T,F,re,fe,m,l),De=new X_(T,fe,Re),Ye=new ey(z,Le,Re,re),xe=new tv(z,Se,Le),Ne=new mv(z,Se,Le),Le.programs=ce.programs,T.capabilities=Re,T.extensions=Se,T.properties=Ie,T.renderLists=Ce,T.shadowMap=De,T.state=re,T.info=Le}u!==Hn&&(C=new _v(u,t.width,t.height,c,s,r));let ke=new su(T,z);this.xr=ke,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let B=Se.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=Se.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(B){B!==void 0&&(ue=B,this.setSize(ye,he,!1))},this.getSize=function(B){return B.set(ye,he)},this.setSize=function(B,ie,Te=!0){if(ke.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=B,he=ie,t.width=Math.floor(B*ue),t.height=Math.floor(ie*ue),Te===!0&&(t.style.width=B+"px",t.style.height=ie+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,B,ie)},this.getDrawingBufferSize=function(B){return B.set(ye*ue,he*ue).floor()},this.setDrawingBufferSize=function(B,ie,Te){ye=B,he=ie,ue=Te,t.width=Math.floor(B*Te),t.height=Math.floor(ie*Te),this.setViewport(0,0,B,ie)},this.setEffects=function(B){if(u===Hn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let ie=0;ie<B.length;ie++)if(B[ie].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(j)},this.getViewport=function(B){return B.copy(te)},this.setViewport=function(B,ie,Te,de){B.isVector4?te.set(B.x,B.y,B.z,B.w):te.set(B,ie,Te,de),re.viewport(j.copy(te).multiplyScalar(ee()).round())},this.getScissor=function(B){return B.copy(pe)},this.setScissor=function(B,ie,Te,de){B.isVector4?pe.set(B.x,B.y,B.z,B.w):pe.set(B,ie,Te,de),re.scissor(q.copy(pe).multiplyScalar(ee()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(B){re.setScissorTest(Me=B)},this.setOpaqueSort=function(B){R=B},this.setTransparentSort=function(B){Y=B},this.getClearColor=function(B){return B.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor(...arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha(...arguments)},this.clear=function(B=!0,ie=!0,Te=!0){let de=0;if(B){let ge=!1;if(G!==null){let Oe=G.texture.format;ge=b.has(Oe)}if(ge){let Oe=G.texture.type,qe=g.has(Oe),Be=J.getClearColor(),We=J.getClearAlpha(),Ke=Be.r,st=Be.g,mt=Be.b;qe?(v[0]=Ke,v[1]=st,v[2]=mt,v[3]=We,z.clearBufferuiv(z.COLOR,0,v)):(_[0]=Ke,_[1]=st,_[2]=mt,_[3]=We,z.clearBufferiv(z.COLOR,0,_))}else de|=z.COLOR_BUFFER_BIT}ie&&(de|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Te&&(de|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),de!==0&&z.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),D=B},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),J.dispose(),Ce.dispose(),me.dispose(),ve.dispose(),Ie.dispose(),F.dispose(),fe.dispose(),$.dispose(),Ue.dispose(),Ye.dispose(),ce.dispose(),ke.dispose(),ke.removeEventListener("sessionstart",rf),ke.removeEventListener("sessionend",af),Ls.stop()};function Je(B){B.preventDefault(),Nh("WebGLRenderer: Context Lost."),M=!0}function ot(){Nh("WebGLRenderer: Context Restored."),M=!1;let B=Le.autoReset,ie=De.enabled,Te=De.autoUpdate,de=De.needsUpdate,ge=De.type;ct(),Le.autoReset=B,De.enabled=ie,De.autoUpdate=Te,De.needsUpdate=de,De.type=ge}function Ge(B){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Ct(B){let ie=B.target;ie.removeEventListener("dispose",Ct),on(ie)}function on(B){ss(B),Ie.remove(B)}function ss(B){let ie=Ie.get(B).programs;ie!==void 0&&(ie.forEach(function(Te){ce.releaseProgram(Te)}),B.isShaderMaterial&&ce.releaseShaderCache(B))}this.renderBufferDirect=function(B,ie,Te,de,ge,Oe){ie===null&&(ie=ae);let qe=ge.isMesh&&ge.matrixWorld.determinantAffine()<0,Be=N1(B,ie,Te,de,ge);re.setMaterial(de,qe);let We=Te.index,Ke=1;if(de.wireframe===!0){if(We=$.getWireframeAttribute(Te),We===void 0)return;Ke=2}let st=Te.drawRange,mt=Te.attributes.position,Xe=st.start*Ke,gt=(st.start+st.count)*Ke;Oe!==null&&(Xe=Math.max(Xe,Oe.start*Ke),gt=Math.min(gt,(Oe.start+Oe.count)*Ke)),We!==null?(Xe=Math.max(Xe,0),gt=Math.min(gt,We.count)):mt!=null&&(Xe=Math.max(Xe,0),gt=Math.min(gt,mt.count));let Xt=gt-Xe;if(Xt<0||Xt===1/0)return;Ue.setup(ge,de,Be,Te,We);let Lt,It=xe;if(We!==null&&(Lt=L.get(We),It=Ne,It.setIndex(Lt)),ge.isMesh)de.wireframe===!0?(re.setLineWidth(de.wireframeLinewidth*ee()),It.setMode(z.LINES)):It.setMode(z.TRIANGLES);else if(ge.isLine){let yn=de.linewidth;yn===void 0&&(yn=1),re.setLineWidth(yn*ee()),ge.isLineSegments?It.setMode(z.LINES):ge.isLineLoop?It.setMode(z.LINE_LOOP):It.setMode(z.LINE_STRIP)}else ge.isPoints?It.setMode(z.POINTS):ge.isSprite&&It.setMode(z.TRIANGLES);if(ge.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))It.renderMultiDraw(ge._multiDrawStarts,ge._multiDrawCounts,ge._multiDrawCount);else{let yn=ge._multiDrawStarts,je=ge._multiDrawCounts,An=ge._multiDrawCount,yt=We?L.get(We).bytesPerElement:1,Ds=Ie.get(de).currentProgram.getUniforms();for(let Mn=0;Mn<An;Mn++)Ds.setValue(z,"_gl_DrawID",Mn),It.render(yn[Mn]/yt,je[Mn])}else if(ge.isInstancedMesh)It.renderInstances(Xe,Xt,ge.count);else if(Te.isInstancedBufferGeometry){let yn=Te._maxInstanceCount!==void 0?Te._maxInstanceCount:1/0,je=Math.min(Te.instanceCount,yn);It.renderInstances(Xe,Xt,je)}else It.render(Xe,Xt)};function sf(B,ie,Te,de){D!==null&&B.isNodeMaterial&&D.setObject(de,B),I===!0&&_e.setState(B,Te,!1),B.transparent===!0&&B.side===Ln&&B.forceSinglePass===!1?(B.side=bn,B.needsUpdate=!0,fa(B,ie,de),B.side=Ms,B.needsUpdate=!0,fa(B,ie,de),B.side=Ln):fa(B,ie,de)}this.compile=function(B,ie,Te=null){Te===null&&(Te=B),D!==null&&D.renderStart(B,ie,Te),E=me.get(Te),E.init(ie),w.push(E),Te.traverseVisible(function(ge){ge.isLight&&ge.layers.test(ie.layers)&&(E.pushLight(ge),ge.castShadow&&E.pushShadow(ge))}),B!==Te&&B.traverseVisible(function(ge){ge.isLight&&ge.layers.test(ie.layers)&&(E.pushLight(ge),ge.castShadow&&E.pushShadow(ge))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),ne=this.localClippingEnabled,I=_e.init(this.clippingPlanes,ne),I===!0&&_e.setGlobalState(this.clippingPlanes,ie),D!==null&&De.render(E.state.shadowsArray,Te,ie);let de=new Set;return B.traverse(function(ge){if(!(ge.isMesh||ge.isPoints||ge.isLine||ge.isSprite))return;let Oe=ge.material;if(Oe)if(Array.isArray(Oe))for(let qe=0;qe<Oe.length;qe++){let Be=Oe[qe];sf(Be,Te,ie,ge),de.add(Be)}else sf(Oe,Te,ie,ge),de.add(Oe)}),E=w.pop(),D!==null&&D.renderEnd(),de},this.compileAsync=function(B,ie,Te=null){let de=this.compile(B,ie,Te);return new Promise(ge=>{function Oe(){if(de.forEach(function(qe){let We=Ie.get(qe).currentProgram;(We===void 0||We.isReady())&&de.delete(qe)}),de.size===0){ge(B);return}setTimeout(Oe,10)}Se.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let N0=null;function D1(B){N0&&N0(B)}function rf(){Ls.stop()}function af(){Ls.start()}let Ls=new gp;Ls.setAnimationLoop(D1),typeof self<"u"&&Ls.setContext(self),this.setAnimationLoop=function(B){N0=B,ke.setAnimationLoop(B),B===null?Ls.stop():Ls.start()},ke.addEventListener("sessionstart",rf),ke.addEventListener("sessionend",af),this.render=function(B,ie){if(ie!==void 0&&ie.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;D!==null&&D.renderStart(B,ie);let Te=ke.enabled===!0&&ke.isPresenting===!0,de=C!==null&&(G===null||Te)&&C.begin(T,G);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),ke.enabled===!0&&ke.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ke.cameraAutoUpdate===!0&&ke.updateCamera(ie),ie=ke.getCamera()),B.isScene===!0&&B.onBeforeRender(T,B,ie,G),E=me.get(B,w.length),E.init(ie),E.state.textureUnits=ve.getTextureUnits(),w.push(E),oe.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),ie.isArrayCamera?Ee.setFromArrayCamera(ie):se.setFromProjectionMatrix(oe,ti,ie.reversedDepth),ne=this.localClippingEnabled,I=_e.init(this.clippingPlanes,ne),S=Ce.get(B,y.length),S.init(),y.push(S),this.info.render.frame++,ke.enabled===!0&&ke.isPresenting===!0){let qe=T.xr.getDepthSensingMesh();qe!==null&&U0(qe,ie,-1/0,T.sortObjects)}U0(B,ie,0,T.sortObjects),S.finish(),D!==null&&D.updateLights(E.state.lightsArray),T.sortObjects===!0&&S.sort(R,Y),Z=ke.enabled===!1||ke.isPresenting===!1||ke.hasDepthSensing()===!1,Z&&J.addToRenderList(S,B),this.info.autoReset===!0&&this.info.reset(),I===!0&&_e.beginShadows();let ge=E.state.shadowsArray;if(De.render(ge,B,ie),I===!0&&_e.endShadows(),(de&&C.hasRenderPass())===!1){let qe=S.opaque,Be=S.transmissive;if(E.setupLights(),ie.isArrayCamera){let We=ie.cameras;if(Be.length>0)for(let Ke=0,st=We.length;Ke<st;Ke++){let mt=We[Ke];cf(qe,Be,B,mt)}Z&&J.render(B);for(let Ke=0,st=We.length;Ke<st;Ke++){let mt=We[Ke];of(S,B,mt,mt.viewport)}}else Be.length>0&&cf(qe,Be,B,ie),Z&&J.render(B),of(S,B,ie)}G!==null&&N===0&&(ve.updateMultisampleRenderTarget(G),ve.updateRenderTargetMipmap(G)),de&&C.end(T),B.isScene===!0&&B.onAfterRender(T,B,ie),Ue.resetDefaultState(),O=-1,W=null,w.pop(),w.length>0?(E=w[w.length-1],ve.setTextureUnits(E.state.textureUnits),I===!0&&_e.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,D!==null&&D.renderEnd()};function U0(B,ie,Te,de){if(B.visible===!1)return;if(B.layers.test(ie.layers)){if(B.isGroup)Te=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(ie);else if(B.isLight)E.pushLight(B),B.castShadow&&E.pushShadow(B);else if(B.isSprite){let qe=ie.isArrayCamera?Ee:se;if(!B.frustumCulled||B.intersectsFrustum(qe)){de&&X.setFromMatrixPosition(B.matrixWorld).applyMatrix4(oe);let Be=fe.update(B),We=B.material;We.visible&&S.push(B,Be,We,Te,X.z,null,ie)}}else if(B.isMesh||B.isLine||B.isPoints){let qe=ie.isArrayCamera?Ee:se;if(!B.frustumCulled||B.intersectsFrustum(qe)){let Be=fe.update(B),We=B.material;if(de&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),X.copy(B.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),X.copy(Be.boundingSphere.center)),X.applyMatrix4(B.matrixWorld).applyMatrix4(oe)),Array.isArray(We)){let Ke=Be.groups;for(let st=0,mt=Ke.length;st<mt;st++){let Xe=Ke[st],gt=We[Xe.materialIndex];gt&&gt.visible&&S.push(B,Be,gt,Te,X.z,Xe,ie)}}else We.visible&&S.push(B,Be,We,Te,X.z,null,ie)}}}let Oe=B.children;for(let qe=0,Be=Oe.length;qe<Be;qe++)U0(Oe[qe],ie,Te,de)}function of(B,ie,Te,de){let{opaque:ge,transmissive:Oe,transparent:qe}=B;E.setupLightsView(Te),I===!0&&_e.setGlobalState(T.clippingPlanes,Te),de&&re.viewport(j.copy(de)),ge.length>0&&Zo(ge,ie,Te),Oe.length>0&&Zo(Oe,ie,Te),qe.length>0&&Zo(qe,ie,Te),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function cf(B,ie,Te,de){if((Te.isScene===!0?Te.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[de.id]===void 0){let Xe=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[de.id]=new Zt(1,1,{generateMipmaps:!0,type:Xe?tn:Hn,minFilter:Dn,samples:Math.max(4,Re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Oe=E.state.transmissionRenderTarget[de.id],qe=de.viewport||j;Oe.setSize(qe.z*T.transmissionResolutionScale,qe.w*T.transmissionResolutionScale);let Be=T.getRenderTarget(),We=T.getActiveCubeFace(),Ke=T.getActiveMipmapLevel();T.setRenderTarget(Oe),T.getClearColor(K),le=T.getClearAlpha(),le<1&&T.setClearColor(16777215,.5),T.clear(),Z&&J.render(Te);let st=T.toneMapping;T.toneMapping=Ai;let mt=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),E.setupLightsView(de),I===!0&&_e.setGlobalState(T.clippingPlanes,de),Zo(B,Te,de),ve.updateMultisampleRenderTarget(Oe),ve.updateRenderTargetMipmap(Oe),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let gt=0,Xt=ie.length;gt<Xt;gt++){let Lt=ie[gt],{object:It,geometry:yn,material:je,group:An}=Lt;if(je.side===Ln&&It.layers.test(de.layers)){let yt=je.side;je.side=bn,je.needsUpdate=!0,lf(It,Te,de,yn,je,An),je.side=yt,je.needsUpdate=!0,Xe=!0}}Xe===!0&&(ve.updateMultisampleRenderTarget(Oe),ve.updateRenderTargetMipmap(Oe))}T.setRenderTarget(Be,We,Ke),T.setClearColor(K,le),mt!==void 0&&(de.viewport=mt),T.toneMapping=st}function Zo(B,ie,Te){let de=ie.isScene===!0?ie.overrideMaterial:null;for(let ge=0,Oe=B.length;ge<Oe;ge++){let qe=B[ge],{object:Be,geometry:We,group:Ke}=qe,st=qe.material;st.allowOverride===!0&&de!==null&&(st=de),Be.layers.test(Te.layers)&&lf(Be,ie,Te,We,st,Ke)}}function lf(B,ie,Te,de,ge,Oe){D!==null&&ge.isNodeMaterial&&D.setObject(B,ge),B.onBeforeRender(T,ie,Te,de,ge,Oe),B.modelViewMatrix.multiplyMatrices(Te.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),ge.onBeforeRender(T,ie,Te,de,B,Oe),ge.transparent===!0&&ge.side===Ln&&ge.forceSinglePass===!1?(ge.side=bn,ge.needsUpdate=!0,T.renderBufferDirect(Te,ie,de,ge,B,Oe),ge.side=Ms,ge.needsUpdate=!0,T.renderBufferDirect(Te,ie,de,ge,B,Oe),ge.side=Ln):T.renderBufferDirect(Te,ie,de,ge,B,Oe),B.onAfterRender(T,ie,Te,de,ge,Oe)}function hf(B){let ie=0;for(let Te of B)Te.texture!==null&&ie++;return ie}function fa(B,ie,Te){ie.isScene!==!0&&(ie=ae);let de=Ie.get(B),ge=E.state.lights,Oe=E.state.shadowsArray,qe=ge.state.version,Be=ce.getParameters(B,ge.state,Oe,ie,Te,E.state.lightProbeGridArray),We=ce.getProgramCacheKey(Be),Ke=de.programs;de.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?ie.environment:null,de.fog=ie.fog;let st=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;de.envMap=F.get(B.envMap||de.environment,st),de.envMapRotation=de.environment!==null&&B.envMap===null?ie.environmentRotation:B.envMapRotation,Ke===void 0&&(B.addEventListener("dispose",Ct),Ke=new Map,de.programs=Ke,de.programVariants=new Map);let mt=Ke.get(We);if(mt!==void 0){if(de.currentProgram===mt&&de.lightsStateVersion===qe)return ff(B,Be),mt}else Be.uniforms=ce.getUniforms(B),D!==null&&B.isNodeMaterial&&D.build(B,Te,Be),B.onBeforeCompile(Be,T),mt=ce.acquireProgram(Be,We),Ke.set(We,mt),de.uniforms=Be.uniforms;let Xe=de.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Xe.clippingPlanes=_e.uniform),ff(B,Be),de.needsLights=k1(B),de.lightsStateVersion=qe,de.needsLights&&(Xe.ambientLightColor.value=ge.state.ambient,Xe.lightProbe.value=ge.state.probe,Xe.sunLights.value=ge.state.sun,Xe.sunLightShadows.value=ge.state.sunShadow,Xe.directionalLights.value=ge.state.directional,Xe.directionalLightShadows.value=ge.state.directionalShadow,Xe.spotLights.value=ge.state.spot,Xe.spotLightShadows.value=ge.state.spotShadow,Xe.rectAreaLights.value=ge.state.rectArea,Xe.ltc_1.value=ge.state.rectAreaLTC1,Xe.ltc_2.value=ge.state.rectAreaLTC2,Xe.pointLights.value=ge.state.point,Xe.pointLightShadows.value=ge.state.pointShadow,Xe.hemisphereLights.value=ge.state.hemi,Xe.sunShadowMatrix.value=ge.state.sunShadowMatrix,Xe.sunShadowCascade.value=ge.state.sunShadowCascade,Xe.directionalShadowMatrix.value=ge.state.directionalShadowMatrix,Xe.spotLightMatrix.value=ge.state.spotLightMatrix,Xe.spotLightMap.value=ge.state.spotLightMap,Xe.pointShadowMatrix.value=ge.state.pointShadowMatrix),de.numLightProbeGrids=hf(E.state.lightProbeGridArray),de.currentProgram=mt,de.uniformsList=null,mt}function F1(B,ie,Te,de,ge){let Oe=Ie.get(B),qe=Oe.currentProgram.id+","+de+","+ge,Be=Oe.programVariants.get(qe);return Be===void 0?(Be=fa(B,ie,Te),Oe.programVariants.set(qe,Be)):(Oe.currentProgram=Be,Oe.uniformsList=null,Oe.outputColorSpace=de,Oe.toneMapping=ge),Be}function uf(B){if(B.uniformsList===null){let ie=B.currentProgram.getUniforms();B.uniformsList=Kr.seqWithValue(ie.seq,B.uniforms)}return B.uniformsList}function ff(B,ie){let Te=Ie.get(B);Te.outputColorSpace=ie.outputColorSpace,Te.batching=ie.batching,Te.batchingColor=ie.batchingColor,Te.instancing=ie.instancing,Te.instancingColor=ie.instancingColor,Te.instancingMorph=ie.instancingMorph,Te.skinning=ie.skinning,Te.morphTargets=ie.morphTargets,Te.morphNormals=ie.morphNormals,Te.morphColors=ie.morphColors,Te.morphTargetsCount=ie.morphTargetsCount,Te.numClippingPlanes=ie.numClippingPlanes,Te.numIntersection=ie.numClipIntersection,Te.vertexAlphas=ie.vertexAlphas,Te.vertexTangents=ie.vertexTangents,Te.toneMapping=ie.toneMapping}function N1(B,ie,Te,de,ge){ie.isScene!==!0&&(ie=ae),ve.resetTextureUnits();let Oe=ie.fog,qe=de.isMeshStandardMaterial||de.isMeshLambertMaterial||de.isMeshPhongMaterial?ie.environment:null,Be=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ut.workingColorSpace,We=de.isMeshStandardMaterial||de.isMeshLambertMaterial&&!de.envMap||de.isMeshPhongMaterial&&!de.envMap,Ke=F.get(de.envMap||qe,We),st=de.vertexColors===!0&&!!Te.attributes.color&&Te.attributes.color.itemSize===4,mt=!!Te.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),Xe=!!Te.morphAttributes.position,gt=!!Te.morphAttributes.normal,Xt=!!Te.morphAttributes.color,Lt=Ai;de.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Lt=T.toneMapping);let It=Te.morphAttributes.position||Te.morphAttributes.normal||Te.morphAttributes.color,yn=It!==void 0?It.length:0,je=Ie.get(de),An=E.state.lights;if(I===!0&&(ne===!0||B!==W)){let zt=B===W&&de.id===O;_e.setState(de,B,zt)}let yt=!1,Ds=!1;de.version===je.__version?je.needsLights&&je.lightsStateVersion!==An.state.version||ge.isBatchedMesh&&je.batching===!1||!ge.isBatchedMesh&&je.batching===!0||ge.isBatchedMesh&&je.batchingColor===!0&&ge._colorsTexture===null||ge.isBatchedMesh&&je.batchingColor===!1&&ge._colorsTexture!==null||ge.isInstancedMesh&&je.instancing===!1||!ge.isInstancedMesh&&je.instancing===!0||ge.isSkinnedMesh&&je.skinning===!1||!ge.isSkinnedMesh&&je.skinning===!0||ge.isInstancedMesh&&je.instancingColor===!0&&ge.instanceColor===null||ge.isInstancedMesh&&je.instancingColor===!1&&ge.instanceColor!==null||ge.isInstancedMesh&&je.instancingMorph===!0&&ge.morphTexture===null||ge.isInstancedMesh&&je.instancingMorph===!1&&ge.morphTexture!==null||je.envMap!==Ke||de.fog===!0&&je.fog!==Oe||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==_e.numPlanes||je.numIntersection!==_e.numIntersection)||je.vertexAlphas!==st||je.vertexTangents!==mt||je.morphTargets!==Xe||je.morphNormals!==gt||je.morphColors!==Xt||je.morphTargetsCount!==yn||je.numLightProbeGrids!==hf(E.state.lightProbeGridArray)?yt=!0:(je.outputColorSpace!==Be||je.toneMapping!==Lt)&&(Ds=!0):(yt=!0,je.__version=de.version);let Mn=je.currentProgram;(yt===!0||Ds===!0)&&(Mn=Ds===!0?F1(de,ie,ge,Be,Lt):fa(de,ie,ge),D&&de.isNodeMaterial&&D.onUpdateProgram(de,Mn,je));let $o=!1,rs=!1,Fs=!1,vt=Mn.getUniforms(),dn=je.uniforms;if(re.useProgram(Mn.program)&&($o=!0,rs=!0,Fs=!0),de.id!==O&&(O=de.id,rs=!0),$o||W!==B){re.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),vt.setValue(z,"projectionMatrix",B.projectionMatrix),vt.setValue(z,"viewMatrix",B.matrixWorldInverse);let cn=vt.map.cameraPosition;cn!==void 0&&cn.setValue(z,H.setFromMatrixPosition(B.matrixWorld)),Re.logarithmicDepthBuffer&&vt.setValue(z,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&vt.setValue(z,"isOrthographic",B.isOrthographicCamera===!0),W!==B&&(W=B,rs=!0,Fs=!0)}if(je.needsLights&&(An.state.sunShadowMap.length>0&&vt.setValue(z,"sunShadowMap",An.state.sunShadowMap,ve),An.state.directionalShadowMap.length>0&&vt.setValue(z,"directionalShadowMap",An.state.directionalShadowMap,ve),An.state.spotShadowMap.length>0&&vt.setValue(z,"spotShadowMap",An.state.spotShadowMap,ve),An.state.pointShadowMap.length>0&&vt.setValue(z,"pointShadowMap",An.state.pointShadowMap,ve)),ge.isSkinnedMesh){vt.setOptional(z,ge,"bindMatrix"),vt.setOptional(z,ge,"bindMatrixInverse");let zt=ge.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),vt.setValue(z,"boneTexture",zt.boneTexture,ve))}ge.isBatchedMesh&&(vt.setOptional(z,ge,"batchingTexture"),vt.setValue(z,"batchingTexture",ge._matricesTexture,ve),vt.setOptional(z,ge,"batchingIdTexture"),vt.setValue(z,"batchingIdTexture",ge._indirectTexture,ve),vt.setOptional(z,ge,"batchingColorTexture"),ge._colorsTexture!==null&&vt.setValue(z,"batchingColorTexture",ge._colorsTexture,ve));let li=Te.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&Ae.update(ge,Te,Mn),(rs||je.receiveShadow!==ge.receiveShadow)&&(je.receiveShadow=ge.receiveShadow,vt.setValue(z,"receiveShadow",ge.receiveShadow)),(de.isMeshStandardMaterial||de.isMeshLambertMaterial||de.isMeshPhongMaterial)&&de.envMap===null&&ie.environment!==null&&(dn.envMapIntensity.value=ie.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=ny()),rs){if(vt.setValue(z,"toneMappingExposure",T.toneMappingExposure),je.needsLights&&U1(dn,Fs),Oe&&de.fog===!0&&we.refreshFogUniforms(dn,Oe),we.refreshMaterialUniforms(dn,de,ue,he,E.state.transmissionRenderTarget[B.id]),je.needsLights&&je.numLightProbeGrids>0){let zt=x,cn=0;for(let Ni of E.state.lightProbeGridArray)Ni.texture!==null&&(zt.textures[cn]=Ni.texture,zt.min[cn]=Ni.boundingBox.min,zt.max[cn]=Ni.boundingBox.max,zt.resolution[cn]=Ni.resolution,cn++);for(let Ni in zt)zt[Ni].length=cn;dn.probesSH.value=zt.textures,dn.probesMin.value=zt.min,dn.probesMax.value=zt.max,dn.probesResolution.value=zt.resolution}Kr.upload(z,uf(je),dn,ve)}if(de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(Kr.upload(z,uf(je),dn,ve),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&vt.setValue(z,"center",ge.center),vt.setValue(z,"modelViewMatrix",ge.modelViewMatrix),vt.setValue(z,"normalMatrix",ge.normalMatrix),vt.setValue(z,"modelMatrix",ge.matrixWorld),de.uniformsGroups!==void 0){let zt=de.uniformsGroups;for(let cn=0,Ni=zt.length;cn<Ni;cn++){let pf=zt[cn];Ye.update(pf,Mn),Ye.bind(pf,Mn)}}return Mn}function U1(B,ie){B.ambientLightColor.needsUpdate=ie,B.lightProbe.needsUpdate=ie,B.sunLights.needsUpdate=ie,B.sunLightShadows.needsUpdate=ie,B.directionalLights.needsUpdate=ie,B.directionalLightShadows.needsUpdate=ie,B.pointLights.needsUpdate=ie,B.pointLightShadows.needsUpdate=ie,B.spotLights.needsUpdate=ie,B.spotLightShadows.needsUpdate=ie,B.rectAreaLights.needsUpdate=ie,B.hemisphereLights.needsUpdate=ie}function k1(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(B,ie,Te){let de=Ie.get(B);de.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),Ie.get(B.texture).__webglTexture=ie,Ie.get(B.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:Te,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,ie){let Te=Ie.get(B);Te.__webglFramebuffer=ie,Te.__useDefaultFramebuffer=ie===void 0},this.setRenderTarget=function(B,ie=0,Te=0){G=B,k=ie,N=Te;let de=null,ge=!1,Oe=!1;if(B){let Be=Ie.get(B);if(Be.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(z.FRAMEBUFFER,Be.__webglFramebuffer),j.copy(B.viewport),q.copy(B.scissor),Q=B.scissorTest,re.viewport(j),re.scissor(q),re.setScissorTest(Q),O=-1;return}else if(Be.__webglFramebuffer===void 0)ve.setupRenderTarget(B);else if(Be.__hasExternalTextures)ve.rebindTextures(B,Ie.get(B.texture).__webglTexture,Ie.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let st=B.depthTexture;if(Be.__boundDepthTexture!==st){if(st!==null&&Ie.has(st)&&(B.width!==st.image.width||B.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(B)}}let We=B.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Oe=!0);let Ke=Ie.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Ke[ie])?de=Ke[ie][Te]:de=Ke[ie],ge=!0):B.samples>0&&ve.useMultisampledRTT(B)===!1?de=Ie.get(B).__webglMultisampledFramebuffer:Array.isArray(Ke)?de=Ke[Te]:de=Ke,j.copy(B.viewport),q.copy(B.scissor),Q=B.scissorTest}else j.copy(te).multiplyScalar(ue).floor(),q.copy(pe).multiplyScalar(ue).floor(),Q=Me;if(Te!==0&&(de=P),re.bindFramebuffer(z.FRAMEBUFFER,de)&&re.drawBuffers(B,de),re.viewport(j),re.scissor(q),re.setScissorTest(Q),ge){let Be=Ie.get(B.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Be.__webglTexture,Te)}else if(Oe){let Be=ie;for(let We=0;We<B.textures.length;We++){let Ke=Ie.get(B.textures[We]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+We,Ke.__webglTexture,Te,Be)}}else if(B!==null&&Te!==0){let Be=Ie.get(B.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Be.__webglTexture,Te)}O=-1};function df(B){let ie=Ie.get(B);return(ie.__readFormat!==B.format||ie.__readType!==B.type)&&(ie.__readFormat=B.format,ie.__readType=B.type,ie.__formatReadable=Re.textureFormatReadable(B.format),ie.__typeReadable=Re.textureTypeReadable(B.type)),ie}this.readRenderTargetPixels=function(B,ie,Te,de,ge,Oe,qe,Be=0){if(!(B&&B.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ie.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&qe!==void 0&&(We=We[qe],Array.isArray(We)&&(We=We[0])),We){re.bindFramebuffer(z.FRAMEBUFFER,We);try{let Ke=B.textures[Be],st=Ke.format,mt=Ke.type;B.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Be);let Xe=df(Ke);if(Xe.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=B.width-de&&Te>=0&&Te<=B.height-ge&&z.readPixels(ie,Te,de,ge,Fe.convert(st),Fe.convert(mt),Oe)}finally{let Ke=G!==null?Ie.get(G).__webglFramebuffer:null;re.bindFramebuffer(z.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(B,ie,Te,de,ge,Oe,qe,Be=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ie.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&qe!==void 0&&(We=We[qe],Array.isArray(We)&&(We=We[0])),We)if(ie>=0&&ie<=B.width-de&&Te>=0&&Te<=B.height-ge){re.bindFramebuffer(z.FRAMEBUFFER,We);let Ke=B.textures[Be],st=Ke.format,mt=Ke.type;B.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Be);let Xe=df(Ke);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,gt),z.bufferData(z.PIXEL_PACK_BUFFER,Oe.byteLength,z.STREAM_READ),z.readPixels(ie,Te,de,ge,Fe.convert(st),Fe.convert(mt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Xt=G!==null?Ie.get(G).__webglFramebuffer:null;re.bindFramebuffer(z.FRAMEBUFFER,Xt);let Lt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Bd(z,Lt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,gt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Oe),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(gt),z.deleteSync(Lt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,ie=null,Te=0){let de=Math.pow(2,-Te),ge=Math.floor(B.image.width*de),Oe=Math.floor(B.image.height*de),qe=ie!==null?ie.x:0,Be=ie!==null?ie.y:0;ve.setTexture2D(B,0),z.copyTexSubImage2D(z.TEXTURE_2D,Te,0,0,qe,Be,ge,Oe),re.unbindTexture()},this.copyTextureToTexture=function(B,ie,Te=null,de=null,ge=0,Oe=0){let qe,Be,We,Ke,st,mt,Xe,gt,Xt,Lt=B.isCompressedTexture?B.mipmaps[Oe]:B.image;if(Te!==null)qe=Te.max.x-Te.min.x,Be=Te.max.y-Te.min.y,We=Te.isBox3?Te.max.z-Te.min.z:1,Ke=Te.min.x,st=Te.min.y,mt=Te.isBox3?Te.min.z:0;else{let vt=Math.pow(2,-ge);qe=Math.floor(Lt.width*vt),Be=Math.floor(Lt.height*vt),B.isDataArrayTexture?We=Lt.depth:B.isData3DTexture?We=Math.floor(Lt.depth*vt):We=1,Ke=0,st=0,mt=0}de!==null?(Xe=de.x,gt=de.y,Xt=de.z):(Xe=0,gt=0,Xt=0);let It=Fe.convert(ie.format),yn=Fe.convert(ie.type),je;ie.isData3DTexture?(ve.setTexture3D(ie,0),je=z.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(ve.setTexture2DArray(ie,0),je=z.TEXTURE_2D_ARRAY):(ve.setTexture2D(ie,0),je=z.TEXTURE_2D),re.activeTexture(z.TEXTURE0),re.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,ie.flipY),re.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),re.pixelStorei(z.UNPACK_ALIGNMENT,ie.unpackAlignment);let An=re.getParameter(z.UNPACK_ROW_LENGTH),yt=re.getParameter(z.UNPACK_IMAGE_HEIGHT),Ds=re.getParameter(z.UNPACK_SKIP_PIXELS),Mn=re.getParameter(z.UNPACK_SKIP_ROWS),$o=re.getParameter(z.UNPACK_SKIP_IMAGES);re.pixelStorei(z.UNPACK_ROW_LENGTH,Lt.width),re.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Lt.height),re.pixelStorei(z.UNPACK_SKIP_PIXELS,Ke),re.pixelStorei(z.UNPACK_SKIP_ROWS,st),re.pixelStorei(z.UNPACK_SKIP_IMAGES,mt);let rs=B.isDataArrayTexture||B.isData3DTexture,Fs=ie.isDataArrayTexture||ie.isData3DTexture;if(B.isDepthTexture){let vt=Ie.get(B),dn=Ie.get(ie),li=Ie.get(vt.__renderTarget),zt=Ie.get(dn.__renderTarget);re.bindFramebuffer(z.READ_FRAMEBUFFER,li.__webglFramebuffer),re.bindFramebuffer(z.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let cn=0;cn<We;cn++)rs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ie.get(B).__webglTexture,ge,mt+cn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ie.get(ie).__webglTexture,Oe,Xt+cn)),z.blitFramebuffer(Ke,st,Ke+qe,st+Be,Xe,gt,Xe+qe,gt+Be,z.DEPTH_BUFFER_BIT,z.NEAREST);re.bindFramebuffer(z.READ_FRAMEBUFFER,null),re.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ge!==0||B.isRenderTargetTexture||Ie.has(B)){let vt=Ie.get(B),dn=Ie.get(ie);re.bindFramebuffer(z.READ_FRAMEBUFFER,A),re.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let li=0;li<We;li++)rs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,vt.__webglTexture,ge,mt+li):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vt.__webglTexture,ge),Fs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,dn.__webglTexture,Oe,Xt+li):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,dn.__webglTexture,Oe),ge!==0?z.blitFramebuffer(Ke,st,Ke+qe,st+Be,Xe,gt,Xe+qe,gt+Be,z.COLOR_BUFFER_BIT,z.NEAREST):Fs?z.copyTexSubImage3D(je,Oe,Xe,gt,Xt+li,Ke,st,qe,Be):z.copyTexSubImage2D(je,Oe,Xe,gt,Ke,st,qe,Be);re.bindFramebuffer(z.READ_FRAMEBUFFER,null),re.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Fs?B.isDataTexture||B.isData3DTexture?z.texSubImage3D(je,Oe,Xe,gt,Xt,qe,Be,We,It,yn,Lt.data):ie.isCompressedArrayTexture?z.compressedTexSubImage3D(je,Oe,Xe,gt,Xt,qe,Be,We,It,Lt.data):z.texSubImage3D(je,Oe,Xe,gt,Xt,qe,Be,We,It,yn,Lt):B.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Oe,Xe,gt,qe,Be,It,yn,Lt.data):B.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Oe,Xe,gt,Lt.width,Lt.height,It,Lt.data):z.texSubImage2D(z.TEXTURE_2D,Oe,Xe,gt,qe,Be,It,yn,Lt);re.pixelStorei(z.UNPACK_ROW_LENGTH,An),re.pixelStorei(z.UNPACK_IMAGE_HEIGHT,yt),re.pixelStorei(z.UNPACK_SKIP_PIXELS,Ds),re.pixelStorei(z.UNPACK_SKIP_ROWS,Mn),re.pixelStorei(z.UNPACK_SKIP_IMAGES,$o),Oe===0&&ie.generateMipmaps===!0&&ie.mipmapsAutoUpdate===!0&&z.generateMipmap(je),re.unbindTexture()},this.initRenderTarget=function(B){Ie.get(B).__webglFramebuffer===void 0&&ve.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?ve.setTextureCube(B,0):B.isData3DTexture?ve.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?ve.setTexture2DArray(B,0):ve.setTexture2D(B,0),re.unbindTexture()},this.resetState=function(){k=0,N=0,G=null,re.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Zr=(i,e)=>Math.round(i[e]*2)*1e6+Math.round(i[e+1]*2);function i0(i){let e=new Map,t=new Uint8Array(i.length),n=[];for(let s=0;s<i.length;s++){let r=i[s].pts;if(!(r.length<4))for(let a of[0,r.length-2]){let c=Zr(r,a),l=e.get(c);l===void 0?e.set(c,s):typeof l=="number"&&l!==s&&i[l].w===i[s].w?e.set(c,[l,s]):e.set(c,null)}}for(let s=0;s<i.length;s++){let a=function(h){let f=[],p=s,d=Zr(r.pts,h?0:r.pts.length-2);for(;Array.isArray(e.get(d));){let m=e.get(d),u=m[0]===p?m[1]:m[0];if(t[u])break;let b=i[u].pts,g=Zr(b,0)===d?2:-2;for(let v=g>0?2:b.length-4;v>=0&&v<b.length;v+=g)f.push(b[v],b[v+1]);d=Zr(b,g>0?b.length-2:0),p=u,t[u]=1}return f};if(t[s]||i[s].pts.length<4)continue;let r=i[s];t[s]=1;let c=a(!1),l=a(!0);if(!l.length&&!c.length){n.push(r);continue}let o=new Float32Array(l.length+r.pts.length+c.length);for(let h=0;h<l.length;h+=2)o[l.length-2-h]=l[h],o[l.length-1-h]=l[h+1];o.set(r.pts,l.length),o.set(c,l.length+r.pts.length),n.push({pts:o,w:r.w})}return n}function iy(i,e,t,n){let s=e.x-i.x,r=e.y-i.y,a=(s*e.v-r*e.u)/t,c=(s*i.v-r*i.u)/t,l=(e.r+i.r*n)/Math.abs(t),o=(i.r+e.r*n)/Math.abs(t);if(a<-l||a>i.len+l||c<-o||c>e.len+o)return;function h(f,p,d){var b;let m=f.start+bt.clamp(p,0,f.len),u=Math.min(d,f.r*2.5)+.6;((b=f.row).gaps??(b.gaps=[])).push([m-u,m+u])}h(i,a,l),h(e,c,o)}function Ap(i){let e=new Map;for(let t of i){let n=t.pts,s=t.w/2,r=0;for(let a=2;a<n.length;a+=2){let c=n[a-2],l=n[a-1],o=n[a]-c,h=n[a+1]-l,f=Math.hypot(o,h);if(!f)continue;let p={row:t,x:c,y:l,r:s,len:f,start:r,u:o/f,v:h/f};r+=f;let d=Math.floor((Math.min(c,n[a])-s)/64),m=Math.floor((Math.max(c,n[a])+s)/64),u=Math.floor((Math.min(l,n[a+1])-s)/64),b=Math.floor((Math.max(l,n[a+1])+s)/64);for(let g=d;g<=m;g++)for(let v=u;v<=b;v++){let _=g*1e4+v,x=e.get(_);x||e.set(_,x=[]);for(let S of x){if(S.seen===p||S.row===t)continue;S.seen=p;let E=p.u*S.v-p.v*S.u;Math.abs(E)<.2||iy(p,S,E,Math.abs(p.u*S.u+p.v*S.v))}x.push(p)}}}for(let t of i){if(!t.gaps)continue;let n=[];for(let s of t.gaps.sort((r,a)=>r[0]-a[0])){let r=n.at(-1);r&&s[0]<r[1]+2?r[1]=Math.max(r[1],s[1]):n.push(s)}t.gaps=n}}function nr(i,e=900){let t=[];for(let n of i){let s=n.pts,r=0,a=0,c=0;for(let l=2;l<s.length;l+=2){let o=Math.hypot(s[l]-s[l-2],s[l+1]-s[l-1]);c-a>=e&&o>0&&l<s.length-2&&Zr(s,0)!==Zr(s,s.length-2)&&(t.push({...n,pts:s.slice(r,l+2),offset:a,cutStart:r>0,cutEnd:!0}),r=l-2,a=c),c+=o}t.push(r?{...n,pts:s.slice(r),offset:a,cutStart:!0}:n)}return t}function sy({pts:i,offset:e=0,cutStart:t,cutEnd:n},s,r,a){let c=[],l=e;for(let p=0;p<i.length;p+=2){let d=i[p],m=i[p+1],u=c.at(-1);if(u){let b=Math.hypot(d-u.x,m-u.y);if(b<.01)continue;u.len=b,u.u=(d-u.x)/b,u.v=(m-u.y)/b,l+=b}c.push({x:d,y:m,dist:l})}if(c.length<2)return;let o=c[0],h=c.at(-1),f=h.x===o.x&&h.y===o.y&&c.length>3;f&&Object.assign(h,{u:o.u,v:o.v,len:o.len});for(let p=0;p<c.length;p++){let d=c[p],m=p===0?f?c.at(-2):null:c[p-1],{x:u,y:b,dist:g}=d;if(!m||!d.len){let{u:N,v:G}=m||d,O=m?1:-1;if(m?n:t){let j=-O*(m||d).len/2;a(g+j,u+N*j,b+G*j,-G*s,N*s);continue}let W=r==="rail"?0:s*.7;m&&a(g,u,b,-G*s,N*s),W&&a(g+O*W,u+O*N*W,b+O*G*W,-G*s*.7,N*s*.7),m||a(g,u,b,-G*s,N*s);continue}let v=Math.atan2(m.u*d.v-m.v*d.u,m.u*d.u+m.v*d.v),_=Math.abs(v),x=Math.tan(_/2),S=.47*Math.min(m.len,d.len),E=f&&(d===o||d===h);if(_<(r==="minor"?.52:.2)&&x*s<=S){let N=s/(1+Math.cos(v));a(g,u,b,-(m.v+d.v)*N,(m.u+d.u)*N);continue}let y=Math.min(S,s*(r==="river"?3:1.8)*x),w=y/x,C=Math.sign(v),T=u-m.u*y-m.v*C*w,M=b-m.v*y+m.u*C*w,D=Math.max(0,w-s),P=w+s,A=(D+P)/2,U=(P-D)/2,k=Math.ceil(_/(r==="minor"?.48:.25));E&&(k+=k%2);for(let N=0;N<=k;N++){let G=N/k;if(f&&(d===o&&G<.5||d===h&&G>.5))continue;let O=Math.cos(v*G),W=Math.sin(v*G),j=-m.v*O-m.u*W,q=m.u*O-m.v*W;a(g+y*(2*G-1),T-j*C*A,M-q*C*A,j*U,q*U)}}}function $r(i,e,t){let n=[],s=[],r=[],a=[],c=t==="major",l=typeof e=="function",o=c?.1:t==="river"?.035:0,h=o?[-1,0,1]:[-1,1];for(let d of i){let g=function(x,S,E,y,w,C){let T=n.length/3;for(let M of h){let D=S+M*y,P=E+M*w,A=l?e(D,P):e;n.push(D,M===0?A+o:A,-P),t!=="minor"&&s.push(x,M*m,m),c&&a.push(C)}if(u)for(let M=T;M<T+h.length-1;M++){let D=M-h.length;r.push(D,M,M+1,D,M+1,D+1)}},m=d.w/2,u,b=0,v=d.gaps?.flatMap(([x,S])=>[x-.25,x,S,S+.25])??[],_=x=>x%4===0||x%4===1?255:0;sy(d,m,t,(x,S,E,y,w)=>{for(;b<v.length&&v[b]<=x;){let C=v[b];if(u&&C>u.t&&C<x){let T=(C-u.t)/(x-u.t),M=(D,P)=>D+(P-D)*T;g(C,M(u.x,S),M(u.y,E),M(u.nx,y),M(u.ny,w),_(b+1))}b++}g(x,S,E,y,w,_(b)),u={t:x,x:S,y:E,nx:y,ny:w}})}let f=new nt;f.setAttribute("position",new He(n,3)),t!=="minor"&&f.setAttribute("aRd",new He(s,3)),c&&f.setAttribute("aPaint",new La(a,1,!0));let p=new Int8Array(n.length);for(let d=1;d<p.length;d+=3)p[d]=127;return f.setAttribute("normal",new $e(p,3,!0)),f.setIndex(r),f}function ri(i,e,t=0){let n=new At;for(let s=0;s<i.length;s+=2){let r=i[s],a=-i[s+1];n.min.x=Math.min(n.min.x,r),n.max.x=Math.max(n.max.x,r),n.min.z=Math.min(n.min.z,a),n.max.z=Math.max(n.max.z,a)}return n.min.y=0,n.max.y=e,n.expandByScalar(t)}function ry(i){i.removeFromParent(),i.traverse(e=>{e.isInstancedMesh?e.dispose():e.geometry?.dispose()})}var s0=class{constructor(){as(this,"world",new mi);as(this,"tall",new mi);as(this,"matrix",new et);as(this,"previous",new et);as(this,"stretch",new V);as(this,"sphere",new ni);as(this,"layers",[])}sync(e,t,n,s,r){return e.updateMatrixWorld(),this.matrix.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.previous.equals(this.matrix)&&this.scale===t&&this.height===n&&this.eco===s&&this.lights===r?!1:(this.previous.copy(this.matrix),this.world.setFromProjectionMatrix(this.matrix),this.matrix.scale(this.stretch.set(1,t,1)),this.tall.setFromProjectionMatrix(this.matrix),Object.assign(this,{scale:t,height:n,eco:s,lights:r}),!0)}contains(e){for(let t of this.tall.planes){let n=t.normal;if(n.x*(n.x>0?e.min.x:e.max.x)+n.y*(n.y>0?e.min.y:e.max.y)+n.z*(n.z>0?e.min.z:e.max.z)+t.constant<0)return!1}return!0}visible(e,t,n,s,r=!0){return this.sphere.center.set(e,t,n),this.sphere.radius=s,(r?this.tall:this.world).intersectsSphere(this.sphere)}add(e,t,n,{scaled:s=!1,level:r=()=>1,update:a}={}){this.layers.push({parent:e,bounds:t,create:n,scaled:s,level:r,update:a,object:null,mode:0})}batch(e,t,n,s,r,a=600){let c=new Map;for(let l of t){let o=n(l);if(o.isEmpty())continue;let h=Math.floor((o.min.x+o.max.x)/(2*a))+","+Math.floor((o.min.z+o.max.z)/(2*a));c.has(h)||c.set(h,{bounds:new At,items:[]});let f=c.get(h);f.bounds.union(o),f.items.push(l)}for(let{bounds:l,items:o}of c.values())this.add(e,l,h=>s(o,h),r)}update(){let e=!1;for(let t of this.layers){let s=(t.scaled?this.tall:this.world).intersectsBox(t.bounds)?t.level(this):0;t.mode!==s&&(t.object&&ry(t.object),t.object=s?t.create(s):null,t.object&&t.parent.add(t.object),t.mode=s,e=!0),t.object&&t.update?.(t.object,this)}return e}};function Fn(i){if(i.visible=i.count>0,!!i.visible){i.frustumCulled=!1;for(let e of[i.instanceMatrix,i.instanceColor])e&&(e.clearUpdateRanges(),e.addUpdateRange(0,i.count*e.itemSize),e.needsUpdate=!0)}}function tt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},c=i[0].morphTargetsRelative,l=new nt;l.morphTargetsRelative=c;let o=0;for(let h=0;h<i.length;++h){let f=i[h],p=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(o,m,h),o+=m}}if(t){let h=0,f=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Rp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let d=[];for(let u=0;u<a[h].length;++u)d.push(a[h][u][p]);let m=Rp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Rp(i){let e,t,n,s=-1,r=0;for(let o=0;o<i.length;++o){let h=i[o];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),c=new $e(a,t,n),l=0;for(let o=0;o<i.length;++o){let h=i[o];if(h.isInterleavedBufferAttribute){let f=l/t;for(let p=0,d=h.count;p<d;p++)for(let m=0;m<t;m++){let u=h.getComponent(p,m);c.setComponent(p+f,m,u)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(c.gpuType=s),c}function Cp(i,e=Math.PI/3){let t=i.index?i.toNonIndexed():i,n=t.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let x=0;x<s;x++)r[3*x+0]=n.getX(x),r[3*x+1]=n.getY(x),r[3*x+2]=n.getZ(x)}let a=Math.cos(e),c=(1+1e-10)*100,l=s/3,o=new Float64Array(l*3);for(let x=0;x<l;x++){let S=9*x,E=r[S+0],y=r[S+1],w=r[S+2],C=r[S+3],T=r[S+4],M=r[S+5],D=r[S+6],P=r[S+7],A=r[S+8],U=D-C,k=P-T,N=A-M,G=E-C,O=y-T,W=w-M,j=k*W-N*O,q=N*G-U*W,Q=U*O-k*G,K=1/(Math.sqrt(j*j+q*q+Q*Q)||1);o[3*x+0]=j*K,o[3*x+1]=q*K,o[3*x+2]=Q*K}let h=new Int32Array(s),f=new Float64Array(s*3),p=1;for(;p<s*2;)p<<=1;let d=p-1,m=new Int32Array(p),u=0;for(let x=0;x<s;x++){let S=3*x,E=Math.trunc(r[S+0]*c),y=Math.trunc(r[S+1]*c),w=Math.trunc(r[S+2]*c),C=(Math.imul(E,73856093)^Math.imul(y,19349663)^Math.imul(w,83492791))&d;for(;;){let T=m[C];if(T===0){let D=3*u;f[D+0]=E,f[D+1]=y,f[D+2]=w,m[C]=u+1,h[x]=u++;break}let M=3*(T-1);if(f[M+0]===E&&f[M+1]===y&&f[M+2]===w){h[x]=T-1;break}C=C+1&d}}let b=new Int32Array(u+1);for(let x=0;x<s;x++)b[h[x]+1]++;for(let x=0;x<u;x++)b[x+1]+=b[x];let g=new Int32Array(s),v=b.slice(0,u);for(let x=0;x<l;x++){let S=3*x;g[v[h[S+0]]++]=x,g[v[h[S+1]]++]=x,g[v[h[S+2]]++]=x}let _=new Float32Array(s*3);for(let x=0;x<l;x++){let S=3*x,E=o[S+0],y=o[S+1],w=o[S+2];for(let C=0;C<3;C++){let T=S+C,M=h[T],D=0,P=0,A=0;for(let k=b[M],N=b[M+1];k<N;k++){let G=3*g[k],O=o[G+0],W=o[G+1],j=o[G+2];E*O+y*W+w*j>a&&(D+=O,P+=W,A+=j)}let U=1/(Math.sqrt(D*D+P*P+A*A)||1);_[3*T+0]=D*U,_[3*T+1]=P*U,_[3*T+2]=A*U}}return t.setAttribute("normal",new $e(_,3,!1)),t}var r0=[1,1,1],Fp=[.045,.065,.09],Vn=[.075,.078,.088],ru=[.04,.042,.048],ir=[.72,.74,.78],ay=[.95,.94,.9],Pp=[.72,.035,.03],Ip=[.92,.92,.9];var Lp=[.08,.3,.95],Dp=[.9,.06,.07],oy=[.018,.075,.26],Qi={car:{wx:[1.36,-1.3],r:.32,side:.88,rail:[-1.5,.3,1.71],nose:[2.16,.7],tail:[-2.14,.86],st:[[-2.16,.72,.8,.7,.56,"b"],[-2.1,.9,.96,.83,.7,"b"],[-2.02,.98,1.08,.87,.72,"rg"],[-1.74,1.01,1.6,.88,.66,"q"],[-1.54,1.01,1.65,.88,.67,"g"],[-.64,.99,1.68,.88,.67,"p"],[-.54,.99,1.68,.88,.67,"g"],[.3,.97,1.67,.88,.66,"p"],[.38,.97,1.66,.88,.66,"g"],[.6,.97,1.62,.88,.65,"ws"],[1.3,.96,1.05,.87,.74,"b"],[1.78,.9,.99,.85,.72,"b"],[2.08,.8,.87,.8,.66,"b"],[2.2,.62,.68,.68,.55]]},hatch:{wx:[1.16,-1.16],r:.29,side:.83,nose:[1.82,.66],tail:[-1.8,.86],st:[[-1.83,.7,.78,.68,.54,"b"],[-1.78,.9,.97,.78,.66,"rg"],[-1.36,.99,1.44,.82,.6,"q"],[-1.16,.97,1.5,.83,.62,"g"],[-.36,.94,1.54,.83,.62,"p"],[-.28,.94,1.54,.83,.62,"g"],[.34,.92,1.5,.83,.61,"ws"],[1.02,.9,.99,.82,.7,"b"],[1.46,.84,.92,.8,.68,"b"],[1.74,.74,.81,.75,.62,"b"],[1.86,.58,.64,.64,.52]]},suv:{wx:[1.46,-1.36],r:.38,side:.94,lift:.1,clad:!0,rail:[-1.6,.3,1.87],nose:[2.34,.86],tail:[-2.3,1.02],st:[[-2.32,.84,.92,.78,.6,"b"],[-2.26,1.06,1.12,.9,.76,"rg"],[-1.92,1.16,1.74,.93,.7,"q"],[-1.66,1.14,1.81,.94,.72,"g"],[-.72,1.11,1.84,.94,.72,"p"],[-.6,1.11,1.84,.94,.72,"g"],[.28,1.08,1.82,.94,.71,"p"],[.38,1.08,1.8,.94,.71,"g"],[.58,1.08,1.77,.94,.7,"ws"],[1.24,1.07,1.17,.93,.82,"b"],[1.86,1.03,1.12,.92,.8,"b"],[2.24,.94,1.02,.87,.74,"b"],[2.38,.72,.8,.76,.62]]},mpvLux:{wx:[1.52,-1.5],r:.34,side:.92,bigGrille:!0,nose:[2.44,.74],tail:[-2.42,1.06],st:[[-2.44,.8,.9,.8,.64,"b"],[-2.4,1.02,1.1,.88,.74,"rg"],[-2.16,1.06,1.8,.91,.72,"q"],[-1.9,1.06,1.88,.92,.75,"g"],[-.76,1.04,1.91,.92,.75,"p"],[-.66,1.04,1.91,.92,.75,"g"],[.5,1.02,1.89,.92,.74,"p"],[.6,1.02,1.88,.92,.74,"g"],[.98,1.02,1.8,.92,.72,"ws"],[1.72,1,1.1,.91,.8,"b"],[2.18,.95,1.03,.89,.76,"b"],[2.4,.84,.92,.84,.7,"b"],[2.48,.6,.68,.76,.62]]},sedan:{wx:[1.44,-1.4],r:.32,side:.91,nose:[2.36,.66],tail:[-2.36,.86],st:[[-2.38,.7,.78,.74,.58,"b"],[-2.32,.88,.95,.84,.7,"b"],[-1.78,.93,1.03,.89,.72,"rg"],[-1.06,.93,1.39,.91,.62,"g"],[-.5,.92,1.45,.91,.64,"p"],[-.4,.92,1.46,.91,.64,"g"],[.22,.9,1.42,.91,.63,"ws"],[1.06,.88,.97,.9,.74,"b"],[1.72,.82,.91,.88,.72,"b"],[2.22,.72,.79,.82,.66,"b"],[2.4,.56,.62,.68,.54]]},evMicro:{wx:[.98,-.98],r:.27,side:.75,blackRoof:!0,nose:[1.46,.78],tail:[-1.46,.92],st:[[-1.48,.72,.8,.62,.5,"b"],[-1.44,.96,1.04,.7,.58,"rg"],[-1.2,1,1.5,.74,.55,"q"],[-.96,.98,1.59,.75,.57,"g"],[.02,.95,1.63,.75,.58,"p"],[.1,.95,1.63,.75,.58,"g"],[.42,.95,1.57,.75,.56,"ws"],[1.08,.94,1.04,.74,.62,"b"],[1.36,.84,.93,.7,.58,"b"],[1.48,.62,.7,.62,.5]]},pickup:{wx:[1.5,-1.36],r:.37,side:.9,lift:.1,clad:!0,nose:[2.4,.86],tail:[-2.46,.86],st:[[-2.48,.96,1,.86,.8,"bed"],[-2.4,1.04,1.08,.9,.84,"bed"],[-.92,1.04,1.08,.9,.84,"b"],[-.84,1.04,1.1,.9,.78,"rg"],[-.66,1.04,1.66,.9,.67,"g"],[-.02,1.04,1.74,.9,.69,"p"],[.08,1.04,1.74,.9,.69,"g"],[.62,1.04,1.7,.9,.68,"ws"],[1.22,1.03,1.12,.89,.78,"b"],[1.9,1,1.08,.88,.76,"b"],[2.3,.92,.99,.84,.7,"b"],[2.44,.72,.78,.74,.6]]},vanCommuter:{wx:[1.56,-1.5],r:.35,side:.94,nose:[2.56,.7],tail:[-2.54,.98],st:[[-2.56,1.1,2.06,.86,.74,"q"],[-2.48,1.14,2.16,.93,.8,"q"],[-2.22,1.14,2.22,.94,.82,"g"],[-1.02,1.13,2.25,.94,.83,"p"],[-.92,1.13,2.25,.94,.83,"g"],[.5,1.12,2.24,.94,.82,"p"],[.62,1.12,2.23,.94,.82,"g"],[1.24,1.12,2.12,.94,.79,"ws"],[2.02,1.1,1.22,.93,.8,"b"],[2.46,.92,1.02,.89,.74,"b"],[2.6,.6,.68,.78,.64]]}};Qi.taxi={...Qi.car,rail:null,crown:1.68};Qi.patwal={...Qi.sedan,livery:"police",bar:1.46,strobe:4};Qi.ambulance={...Qi.vanCommuter,livery:"ambulance",bar:2.18,barX:.95,strobe:5,st:Qi.vanCommuter.st.map((i,e)=>e===2||e===4?[...i.slice(0,5),"q"]:e===3?[...i.slice(0,5),"q"]:i)};function au(i,e,t,n,s){let r=i.index?i.toNonIndexed():i,a=r.attributes.position.count,c=new Float32Array(a*3);r.deleteAttribute("uv");for(let l=0;l<a;l++)c.set(e,l*3);r.setAttribute("color",new $e(c,3));for(let[l,o]of[["aLight",t],["aPaint",n],["aMatId",s]])r.setAttribute(l,new $e(new Float32Array(a).fill(o),1));return r}var cy=(i,[e,t,n,s,r])=>{let a=i.lift||0,c=n-t>.3;return[[e,.2+a,s*.93],[e,.36+a,s*.985],[e,.36+a+(t-.36-a)*.5,s],[e,t,s*.97],c?[e,n-.1,s*.97+(r-s*.97)*.84]:[e,t+(n-t)*.5,(s*.97+r)/2],[e,n-.015,r],[e,n+.035,0]]};function ly(i,e){let t=i.livery?[.9,.91,.91]:r0,n=i.livery?0:1,s=[],r=[],a=[],c=[],l=[],o=(_,x,S,E,[y,w,C])=>{for(let T of E?[[_,x,S],[_,S,E]]:[[_,x,S]])for(let M of T)s.push(...M),r.push(...y),a.push(0),c.push(w),l.push(C)},h=[t,n,0],f=[Fp,0,1],p=[Vn,0,4],d=[oy,0,0],m=i.blackRoof?p:h,u=e?i.st.filter((_,x,S)=>x===0||_[5]!=="g"||S[x-1][5]!=="p"):i.st,b=u.map(_=>cy(i,_)),g=(_,x,S)=>_===0?p:_===1?i.clad&&x!=="x"?i.livery?d:h:i.livery==="police"?d:h:_===2?i.livery==="police"&&S>1.2?d:h:_===3?x==="g"||x==="ws"?f:x==="p"?p:h:_===4?m:x==="ws"||x==="rg"?f:x==="bed"?p:x==="b"?h:m;for(let _=0;_+1<b.length;_++){let x=e&&u[_][5]==="p"?"g":u[_][5],S=u[_][0];for(let E=0;E<6;E++){let y=b[_][E],w=b[_+1][E],C=b[_+1][E+1],T=b[_][E+1],M=g(E,x,S);o(y,w,C,T,M);let D=P=>[P[0],P[1],-P[2]];o(D(y),D(T),D(C),D(w),M)}}for(let[_,x]of[[b[0],-1],[b[b.length-1],1]])for(let S=0;S<6;S++){let E=T=>[T[0],T[1],-T[2]],y=_[S],w=_[S+1],C=S===0?p:h;x>0?o(y,E(y),E(w),w,C):o(y,w,E(w),E(y),C)}let v=new nt;v.setAttribute("position",new He(s,3)),v.computeVertexNormals(),v=Cp(v,.62),v.setAttribute("color",new He(r,3));for(let[_,x]of[["aLight",a],["aPaint",c],["aMatId",l]])v.setAttribute(_,new He(x,1));return v}function wo(i,e){let t=i.st;for(let n=0;n+1<t.length;n++)if(e<=t[n+1][0]){let s=Math.max(0,(e-t[n][0])/(t[n+1][0]-t[n][0]));return t[n][3]+(t[n+1][3]-t[n][3])*s}return t[t.length-1][3]}function ou(i,e=!0,t=!1){let n=Qi[i],s=[ly(n,t)],r=n.livery?0:1,{r:a,wx:c,nose:l,tail:o,side:h}=n,f=n.lift||0,p=(_,x,S,E,y,w,C,T=0,M=0,D=4,P=0)=>{let A=new $t(_,x,S);P&&A.rotateZ(P),s.push(au(A.translate(E,y,w),C,T,M,D))},d=l[0]-o[0],m=(l[0]+o[0])/2;p(d*.94,.16,h*1.7,m,.24+f,0,Vn);for(let _ of c)for(let x of[-1,1]){let S=wo(n,_),E=S+.004,y=e?16:t?6:8,w=T=>x<0?T.rotateY(Math.PI):T,C=(T,M,D,P)=>s.push(au(w(T).translate(_,a,x*(E+M)),D,0,0,P));if(!t)C(new gs(a+.075,y,0,Math.PI),.004,Vn,4);else{C(new gs(a,y),.03,ru,2);continue}if(s.push(au(new Qt(a,a,.24,y,1,!0).rotateX(Math.PI/2).translate(_,a,x*(E-.085)),ru,0,0,2)),C(new zr(a*.62,a,y,1),.036,ru,2),e){C(new gs(a*.64,12),.016,Vn,4),C(new zr(a*.56,a*.66,y,1),.04,ir,3);for(let T=0;T<5;T++){let M=T/5*Math.PI*2;C(new Kn(a*.58,a*.13).translate(a*.3,0,0).rotateZ(M),.032,ir,3)}}else C(new gs(a*.64,y),.034,[.5,.52,.55],4)}let u=wo(n,l[0]-.1),b=wo(n,o[0]+.08),g=i==="vanCommuter"||i==="ambulance";for(let _ of[-1,1]){p(.22,.12,.34,l[0]-.08,l[1]+.08,_*(u-.21),ay,1,0,0,-.18),g?p(.08,.5,.16,o[0]-.02,o[1]+.12,_*(b-.13),Pp,2,0,0):p(.12,.15,.34,o[0]+.04,o[1],_*(b-.2),Pp,2,0,0,.12);let x=n.st.find(C=>C[5]==="ws"),S=x[1]+.1;if(p(.14,.12,.2,x[0]+.34,S,_*(x[3]+.06),n.livery?Vn:r0,0,r,0),!e)continue;let E=n.st.filter(C=>C[5]==="g"||C[5]==="p"),y=[E[0][0],...n.st.filter(C=>C[5]==="p").map(C=>C[0]+.04),x[0]+.45],w=.42+f;for(let C of y){let T=n.st.find(M=>M[0]>=C);p(.014,T[1]-w,.008,C,(T[1]+w)/2,_*(wo(n,C)-.006),Vn)}for(let C of y.slice(1))p(.17,.035,.035,C-.24,x[1]-.1,_*(wo(n,C)-.002),ir,0,0,3);p(y[y.length-1]-y[0],.02,.012,(y[0]+y[y.length-1])/2,x[1]+.012,_*(h*.97),ir,0,0,3),n.rail&&p(n.rail[1]-n.rail[0],.045,.045,(n.rail[0]+n.rail[1])/2,n.rail[2]-.01,_*(h*.7),ir,0,0,3),g||p(.1,.08,.2,l[0]-.02,.4+f,_*(u-.2),[.9,.9,.84],1,0,0)}let v=n.bigGrille?.42:.17;if(p(.06,v,u*1.02,l[0]+.02,l[1]-v/2+.09,0,Vn),p(.06,.12,u*1.2,l[0]+.01,.34+f,0,Vn),e){if(p(.03,.03,u*1.06,l[0]+.05,l[1]+.1,0,ir,0,0,3),n.bigGrille)for(let _=0;_<4;_++)p(.03,.022,u*.94,l[0]+.05,l[1]-.02-_*.09,0,ir,0,0,3);p(.03,.11,.42,l[0]+.06,.42+f,0,Ip,0,0,0)}if(p(.03,.12,.44,o[0]-.035,Math.max(.6+f,o[1]-.16),0,Ip,0,0,0),p(.08,.14,b*1.6,o[0],.36+f,0,Vn),g&&(p(.02,.62,b*1.35,o[0]-.035,1.66,0,Fp,0,0,1),e&&p(.02,1.5,.02,o[0]-.045,1.2,0,Vn)),i==="pickup"){for(let _ of[-1,1])p(1.56,.06,.1,-1.66,1.12,_*.8,r0,0,1,0);p(.1,.06,1.6,-2.4,1.12,0,r0,0,1,0)}if(e&&!g&&!n.bar&&i!=="pickup"&&p(.18,.08,.04,n.st.find(_=>_[5]==="g")[0]+.1,n.st.find(_=>_[5]==="g")[2]+.06,0,Vn,0,0,4,-.25),n.crown&&(p(.3,.06,.62,-.18,n.crown+.03,0,Vn),p(.24,.17,.56,-.18,n.crown+.13,0,[1,.92,.7],3,0,0)),n.bar){let _=n.barX??-.2,x=n.bar,S=n.strobe===4?Lp:Dp;p(.3,.07,1.22,_,x+.06,0,Vn);for(let E of[-1,1])p(.24,.14,.46,_,x+.16,E*.36,S,n.strobe,0,0);if(p(.24,.12,.24,_,x+.15,0,[.9,.92,.94],0,0,0),n.livery==="ambulance")for(let E of[-1,1])p(.16,.12,.34,-2.3,2.26,E*.52,S,5,0,0),p(3.3,.5,.012,-.5,1.64,E*.89,[.5,.58,.62],0,0,1),p(4.4,.13,.012,-.2,.98,E*.946,Dp,0,0,0);if(n.livery==="police"){for(let E of[-1,1])p(.06,.07,.2,l[0]+.04,.6,E*.2,Lp,4,0,0);p(.02,.6,.02,-1.5,1.35,.3,Vn)}}return tt(s)}var hy=Object.keys(Qi);function Np(){let i={};for(let e of hy)i[e]=ou(e,!0),i[`_${e}Box`]=ou(e,!1),i[`_${e}Far`]=ou(e,!1,!0);return i}function Up(i){let{TJW:e,TJB:t,TJS:n,DK:s,CHRM:r,TRIM:a,BUMP:c,HEAD:l,TAIL:o,AMB:h,prep:f,taperZ:p,sculptBody:d,addWheelFlares:m,box:u,ext:b,cyl:g,cap:v,ball:_,wheelSet:x,vehGeo:S,boxWheels:E}=i,y=[.64,.45,.32],w=[.14,.17,.24],C=[.09,.09,.1],T=[.8,.82,.85],M=[.12,.56,1],D=[1,.1,.1],P=(I,ne={})=>{let{x:oe=-.14,ySeat:H=.8,lean:X=-.18,jacketPt:ae=1,jacketCol:Z=[1,1,1],helmetPt:ee=3,helmetCol:z=[1,1,1],isSport:be=!1,hasBackpack:Se=!1,isPillion:Re=!1,gripX:re=.36,gripY:Le=1.02,gripZ:Ie=.28,footX:ve=.14,footY:F=.34,footZ:L=.21}=ne,$=be?.38:.42,fe=H+(be?.32:.37),ce=oe+(be?.1:Re?.02:-.02),we=ce+Math.sin(-X)*.26+(be?.08:.02),Ce=fe+(be?.3:.39);I.push(u(.24,.14,.32,oe,H+.06,0,w,0,0,0,0,4));for(let me of[-1,1]){let _e=be?oe+.24:Re?oe+.2:oe+.28,De=be?H-.08:H-.05,J=me*.13,Ae=me*(Re?.19:.17),xe=_e-oe,Ne=De-(H+.04);I.push(v(.068,Math.max(.14,Math.hypot(xe,Ne)-.1),(oe+_e)*.5,(H+.04+De)*.5,(J+Ae)*.5,w,0,0,Math.atan2(Ne,xe)-Math.PI*.5,0,4));let Fe=ve-_e,Ue=F-De;I.push(v(.054,Math.max(.16,Math.hypot(Fe,Ue)-.08),(_e+ve)*.5,(De+F)*.5,(Ae+me*L)*.5,w,0,0,Math.atan2(Ue,Fe)-Math.PI*.5,0,4)),I.push(u(.18,.08,.095,ve+.04,F-.02,me*L,C,0,0,0,0,4))}I.push(v(.155,$*.58,ce,fe,0,Z,0,ae,X,0,4)),I.push(u(.22,.14,.38,ce+.02,fe+.14,0,Z,0,ae,X,0,4));for(let me of[-1,1]){let _e=ce+.02,De=fe+.14,J=me*.19,Ae=Re?oe+.24:re,xe=Re?H+.22:Le,Ne=Re?me*.17:me*Ie,Fe=Ae-_e,Ue=xe-De;I.push(v(.048,Math.max(.18,Math.hypot(Fe,Ue)-.08),(_e+Ae)*.5,(De+xe)*.5,(J+Ne)*.5,Z,0,ae,Math.atan2(Ue,Fe)-Math.PI*.5,0,4)),I.push(_(.042,Ae,xe,Ne,be?a:y,0,0,1,1,1,4))}I.push(g(.052,.058,.09,6,we-.01,Ce-.13,0,y,0,0,"y",0,4)),I.push(_(.152,we,Ce,0,z,0,ee,be?1.16:1.06,1.02,.96,0)),I.push(u(.09,.1,.22,we+.125,Ce+.005,0,s,0,0,be?-.18:-.05,0,1)),be&&I.push(u(.1,.05,.16,we-.13,Ce+.04,0,a,0,0,.25,0,4)),Se&&I.push(u(.16,.32,.27,ce-.19,fe+.02,0,[.13,.14,.17],0,0,X,0,4))},A=(I,ne=2,oe=[1,1,1],H=!1)=>{let X=H?-.96:-.82;for(let ae of[.64,-.6])I.push(g(.28,.28,.125,10,ae,.28,0,[.05,.052,.056],0,0,"x",Math.PI*.5,2)),I.push(g(.16,.16,.135,8,ae,.28,0,r,0,0,"x",Math.PI*.5,3));for(let ae of[-1,1])I.push(g(.024,.024,.58,6,.54,.56,ae*.095,r,0,0,"z",.34,3));I.push(u(.32,.08,.16,.64,.56,0,oe,0,ne,.18)),I.push(u(.68,.1,.4,.06,.34,0,a,0,0,0,0,4)),I.push(b([[.36,.34],[.66,.38],[.76,.72],[.64,1],[.46,1],[.34,.62]],.42,.03,oe,0,ne,0,-1,{noseTaper:.24,tailTaper:.08,crownY:.015,swell:.06})),I.push(u(.22,.16,.36,.52,1.04,0,oe,0,ne)),I.push(g(.022,.022,.64,6,.44,1.04,0,a,0,0,"x",Math.PI*.5,4));for(let ae of[-1,1])I.push(g(.012,.012,.16,5,.48,1.14,ae*.22,a,0,0,"y",0,4)),I.push(u(.06,.08,.11,.47,1.22,ae*.26,a,0,0,0,0,4));I.push(u(.07,.14,.22,.77,.84,0,l,1,0,-.18)),I.push(b([[X,.58],[-.14,.46],[-.08,.72],[X+.06,.8]],.38,.025,oe,0,ne)),I.push(u(H?.86:.74,.13,.34,H?-.34:-.28,.78,0,[.09,.095,.11],0,0,.04,0,4)),I.push(g(.055,.048,.52,7,-.48,.36,.17,a,0,0,"z",Math.PI*.5+.16,4)),I.push(u(.07,.12,.22,X-.02,.72,0,o,2)),I.push(u(.04,.16,.18,X-.01,.52,0,[.08,.08,.09],0,0,.22,0,4))},U=()=>{let I=[];I.push(u(2.74,.11,1.48,0,.27,0,a)),I.push(b([[-1.44,.3],[1.44,.3],[1.52,.48],[1.5,.92],[1.24,1.06],[-1.34,1.06],[-1.5,.88],[-1.5,.44]],1.42,.06,[1,1,1],0,1,0,-1,{noseTaper:.14,tailTaper:.12,crownY:.04,swell:.04,wheelXs:[.98,-.98],wheelR:.26})),I.push(p(b([[-1.36,1],[1.22,1],[.84,1.56],[-1.24,1.56],[-1.4,1.24]],1.36,.04,s,0,0,0,1,{noseTaper:.12,tailTaper:.1,crownY:.03,swell:.015,rockerTuck:0}),1,1.58,.88)),I.push(p(b([[-1.26,1.54],[.84,1.54],[.74,1.62],[-1.18,1.62]],1.22,.03,[.09,.1,.12],0,0,0,0,{noseTaper:.09,tailTaper:.08,crownY:.035,swell:0,rockerTuck:0}),1.5,1.64,.96)),m(I,[.98,-.98],.28,.27,.74),I.push(u(.06,.065,1.36,1.53,.95,0,l,1));for(let ne of[-1,1])I.push(u(.08,.14,.24,1.54,.64,ne*.48,l,1)),I.push(u(.12,.09,.12,.86,1.06,ne*.78,[.09,.1,.12]));return I.push(u(.06,.075,1.32,-1.52,.96,0,o,2)),I.push(u(.07,.12,.24,-1.52,.62,.48,o,2)),I.push(u(.07,.12,.24,-1.52,.62,-.48,o,2)),x(I,[.98,-.98],.68,.26,.18,.73,[.88,.9,.92]),tt(I)},k=()=>{let I=[],ne=[.95,.96,.97],oe=[.05,.18,.46],H=[.94,.78,.1];I.push(u(4.26,.14,1.82,0,.34,0,a)),I.push(b([[-2.2,.36],[2.16,.36],[2.26,.56],[2.22,.92],[1.92,1.08],[1.14,1.14],[-1.96,1.16],[-2.22,1],[-2.26,.54]],1.72,.07,ne,0,0,0,-1,{noseTaper:.15,tailTaper:.12,crownY:.05,swell:.045,wheelXs:[1.4,-1.38],wheelR:.36})),m(I,[1.4,-1.38],.38,.37,.91),I.push(p(b([[-2.04,1.08],[1.12,1.08],[.46,1.68],[-1.84,1.7],[-2.06,1.44]],1.62,.04,s,0,0,0,1,{noseTaper:.12,tailTaper:.1,crownY:.035,swell:.02,rockerTuck:0}),1.08,1.72,.86)),I.push(p(b([[-1.84,1.66],[.46,1.64],[.34,1.75],[-1.76,1.76]],1.4,.03,ne,0,0,0,0,{noseTaper:.1,tailTaper:.08,crownY:.04,swell:0,rockerTuck:0}),1.62,1.78,.96));for(let X of[-1,1])I.push(u(.11,.62,.055,.8,1.39,X*.75,ne,0,0,.72,X*-.15)),I.push(u(.14,.54,.055,-1.92,1.4,X*.74,ne,0,0,-.32,X*-.15));I.push(g(.012,.018,.78,6,-1.56,2.12,.36,a,0,0,"y",0,4));for(let X of[-1,1])I.push(u(.16,.5,.07,2.34,.68,X*.42,a)),I.push(g(.032,.032,.94,8,2.36,.86,0,a,0,0,"x",Math.PI*.5,4));I.push(g(.032,.032,.94,8,2.38,.62,0,a,0,0,"x",Math.PI*.5,4)),I.push(u(.08,.1,.22,2.38,.84,.24,M,4)),I.push(u(.08,.1,.22,2.38,.84,-.24,D,5));for(let X of[-1,1])I.push(u(.14,.09,.08,-.18,1.79,X*.52,a));I.push(u(.24,.05,1.18,-.18,1.84,0,a)),I.push(u(.22,.13,.44,-.18,1.92,-.32,M,4)),I.push(u(.22,.13,.22,-.18,1.92,0,[.95,.96,.98],0,0,0,0,1)),I.push(u(.22,.13,.44,-.18,1.92,.32,D,5));for(let X of[-1,1])I.push(u(.11,.16,.36,2.26,.88,X*.62,l,1)),I.push(u(.1,.18,.42,-2.26,.96,X*.62,o,2)),I.push(u(.15,.1,.14,.88,1.16,X*.96,ne));return x(I,[1.4,-1.38],.84,.36,.24,.88,r),tt(I)},N=()=>{let I=[],ne=[.97,.97,.97],oe=[.86,.08,.1],H=[.06,.56,.28];I.push(u(4.86,.16,1.86,0,.34,0,c)),I.push(b([[-2.52,.38],[2.36,.38],[2.52,.56],[2.46,1.24],[2.02,2.02],[1.74,2.22],[-2.36,2.22],[-2.52,2.04]],1.82,.06,ne,0,0,0,-1,{noseTaper:.12,tailTaper:.07,crownY:.045,swell:.03,wheelXs:[1.56,-1.48],wheelR:.35})),m(I,[1.56,-1.48],.37,.36,.92),I.push(u(4.82,.22,2.02,-.06,1.02,0,oe,0,0)),I.push(u(4.8,.07,2.025,-.06,.86,0,H,0,0));for(let X of[-1,1])I.push(u(.46,.14,.04,-.55,1.56,X*1.015,oe,0,0)),I.push(u(.14,.46,.04,-.55,1.56,X*1.015,oe,0,0)),I.push(u(.14,.24,.1,2.1,1.48,X*1.08,a)),I.push(u(.12,.2,.34,2.54,.82,X*.66,l,1)),I.push(u(.1,.44,.22,-2.54,.96,X*.78,o,2));return I.push(u(.28,.08,1.66,-2.62,.4,0,T,0,0,0,0,5)),I.push(b([[2.32,1.24],[2.46,1.24],[2.04,1.98],[1.9,1.98]],1.72,0,s,0,0,0,1)),I.push(u(1.12,.66,2.02,1.58,1.58,0,s,0,0,0,0,1)),I.push(u(1.5,.56,2.02,-1.45,1.58,0,[.76,.82,.86],0,0,0,0,1)),I.push(u(.28,.07,1.28,1.52,2.27,0,a)),I.push(u(.24,.16,.48,1.52,2.38,-.34,D,5)),I.push(u(.24,.16,.48,1.52,2.38,.34,M,4)),I.push(u(.2,.12,.36,-2.28,2.32,-.52,D,5)),I.push(u(.2,.12,.36,-2.28,2.32,.52,M,4)),x(I,[1.56,-1.48],.84,.35,.24,.89,r),tt(I)},G=()=>{let I=[];I.push(u(4.94,.15,1.84,0,.34,0,c)),I.push(b([[-2.56,.38],[2.42,.38],[2.6,.58],[2.56,1.18],[2.06,1.98],[1.76,2.18],[-2.4,2.18],[-2.58,1.98]],1.8,.06,[1,1,1],0,1,0,-1,{noseTaper:.12,tailTaper:.07,crownY:.045,swell:.03,wheelXs:[1.6,-1.52],wheelR:.35})),m(I,[1.6,-1.52],.37,.36,.91),I.push(b([[2.42,1.2],[2.56,1.2],[2.08,1.94],[1.94,1.94]],1.72,0,s,0,0,0,1)),I.push(u(4.32,.68,2.02,-.22,1.56,0,s,0,0,0,0,1)),I.push(u(1.85,.18,1.1,-.35,2.28,0,[.88,.9,.92],0,0,0,0,4)),I.push(u(.1,.34,1.16,2.6,.78,0,r,0,0,0,0,3));for(let ne of[-1,1])I.push(u(.14,.22,.1,2.18,1.44,ne*1.05,a)),I.push(u(.12,.18,.34,2.61,.84,ne*.66,l,1)),I.push(u(.1,.42,.22,-2.58,.94,ne*.76,o,2));return x(I,[1.6,-1.52],.84,.35,.24,.88,r),tt(I)},O=(I,ne,oe=1,H=0,X=!1)=>{let ae=X?2.86:2.64;I.push(u(7.35,.26,.98,-.35+H,.84,0,[.1,.105,.12],0,0,0,0,4)),I.push(u(.28,.38,2.28,3.84+H,.68,0,c)),I.push(b([[1.76+H,.9],[3.76+H,.9],[3.88+H,1.12],[3.84+H,1.66],[3.66+H,ae-.12],[3.46+H,ae],[1.84+H,ae],[1.74+H,ae-.12]],2.14,.075,ne,0,oe,0,-1,{noseTaper:.09,tailTaper:0,crownY:.04,swell:.015})),I.push(b([[3.68+H,1.68],[3.85+H,1.68],[3.68+H,ae-.18],[3.54+H,ae-.18]],2.02,0,s,0,0,0,1)),I.push(u(1.16,.68,2.36,2.74+H,ae-.56,0,s,0,0,0,0,1)),I.push(u(.24,.11,2.14,3.74+H,ae-.1,0,a,0,0,-.26)),I.push(u(.1,.48,1.56,3.87+H,1.28,0,a));for(let Z of[1.16,1.28,1.4])I.push(u(.12,.045,1.46,3.89+H,Z,0,r,0,0,0,0,3));for(let Z of[-1,1])I.push(u(.14,.44,.09,3.52+H,2.04,Z*1.24,a)),I.push(g(.018,.018,.34,6,3.52+H,2.26,Z*1.15,r,0,0,"x",Z*.42,3)),I.push(u(.52,.07,.22,2.78+H,.58,Z*1.08,r,0,0,0,0,3)),I.push(u(2.42,.08,.58,-2.14+H,1.04,Z*.96,a)),I.push(u(.12,.2,.36,3.9+H,.72,Z*.8,l,1)),I.push(u(.08,.2,.4,-4.06+H,.86,Z*.86,o,2)),I.push(g(.22,.22,.9,10,.72+H,.72,Z*.78,[.22,.24,.28],0,0,"z",Math.PI*.5,4));x(I,[2.85+H],1,.46,.28,null,r,!1),x(I,[-1.55+H,-2.72+H],1,.46,.25,null,r,!0)},W=()=>{let I=[],ne=[.46,.3,.15],oe=[.24,.16,.09];O(I,[1,1,1],1),I.push(u(5.6,.18,2.34,-1.24,1.04,0,oe,0,0,0,0,4)),I.push(u(5.58,.96,2.32,-1.24,1.58,0,ne,0,0,0,0,4));for(let X of[-3.98,-2.62,-1.24,.14,1.5])I.push(u(.12,1.02,2.36,X,1.58,0,a));I.push(b([[-1.14,0],[1.14,0],[1.14,.86],[.88,1.24],[.36,1.42],[-.36,1.42],[-.88,1.24],[-1.14,.86]],5.42,.03,[1,1,1],0,2,0,4));let H=I.pop();H.rotateY(Math.PI*.5),H.translate(-1.24,2.02,0),I.push(H);for(let X of[-3.3,-1.95,-.6,.75])I.push(u(.07,.84,2.31,X,2.45,0,a));return tt(I)},j=()=>{let I=[],ne=[.94,.95,.96];O(I,[1,1,1],1,0,!0),I.push(u(.54,1.35,1.72,1.05,1.62,0,a)),I.push(u(.62,1.68,1.88,-3.26,1.78,0,a));let oe=(Z,ee)=>new Pe(Z,ee),H=[oe(.02,-2.5),oe(.58,-2.42),oe(1.06,-1.55),oe(1.18,-.45),oe(1.14,.65),oe(.86,1.65),oe(.56,2.4),oe(.46,2.52)],X=new Ya(H,16);X.rotateZ(Math.PI*.5-.26),X.translate(-1.08,2.34,0),I.push(f(X,ne,0,0,0)),I.push(g(.36,.42,.56,10,1.12,1.88,0,[.18,.2,.24],0,0,"z",Math.PI*.5-.26,4));let ae=new Qt(1.195,1.205,.88,16);ae.rotateZ(Math.PI*.5-.26),ae.translate(-.78,2.26,0),I.push(f(ae,[1,1,1],0,1,0));for(let[Z,ee,z]of[[-2.14,2.64,1.12],[.22,2,1.14]]){let be=new Qt(z,z,.14,16);be.rotateZ(Math.PI*.5-.26),be.translate(Z,ee,0),I.push(f(be,r,0,0,3))}I.push(g(.28,.28,.96,12,1.02,2.48,0,[.76,.78,.82],0,0,"x",Math.PI*.5,5)),I.push(u(.68,.64,.94,-3.56,3.06,0,a)),I.push(u(1.15,.22,.42,-3.88,1.72,0,T,0,0,.42,0,5));for(let Z of[.56,.84])I.push(g(.022,.022,2.15,6,-3.68,2.02,Z,r,0,0,"y",0,3));return tt(I)},q=()=>{let I=[],ne=[.84,.08,.1],oe=[.96,.96,.97],H=[.06,.34,.74];O(I,ne,0,0,!0);let X=new Qt(1.06,1.06,5.15,16);X.rotateZ(Math.PI*.5),X.scale(1,.86,1.08),X.translate(-1.26,2.08,0),I.push(f(X,oe,0,0,0));let ae=new Qt(1.072,1.072,1.65,16);ae.rotateZ(Math.PI*.5),ae.scale(1,.86,1.08),ae.translate(-2.98,2.08,0),I.push(f(ae,ne,0,0,0));let Z=new Qt(1.076,1.076,.42,16);Z.rotateZ(Math.PI*.5),Z.scale(1,.86,1.08),Z.translate(-1.96,2.08,0),I.push(f(Z,H,0,0,0));for(let ee of[-3.4,-1.8,-.2,1]){let z=new Qt(1.084,1.084,.08,16);z.rotateZ(Math.PI*.5),z.scale(1,.86,1.08),z.translate(ee,2.08,0),I.push(f(z,T,0,0,5)),I.push(u(.18,.42,1.56,ee,1.08,0,a))}for(let ee of[-3.84,1.32])I.push(_(1.02,ee,2.08,0,ee<0?ne:oe,0,0,.36,.86,1.08,0));I.push(u(4.85,.08,.76,-1.26,3.04,0,T,0,0,0,0,5));for(let ee of[-2.85,-1.26,.32])I.push(g(.24,.24,.18,12,ee,3.12,0,a,0,0,"y",0,4)),I.push(g(.18,.18,.06,10,ee,3.22,0,r,0,0,"y",0,3));for(let ee of[-1,1]){I.push(u(4.8,.055,.05,-1.26,3.22,ee*.42,r,0,0,0,0,3));for(let z of[-3.5,-1.26,.98])I.push(g(.02,.02,.2,6,z,3.12,ee*.42,r,0,0,"y",0,3));I.push(g(.11,.11,4.45,10,-1.24,1.24,ee*1.08,T,0,0,"z",Math.PI*.5,5))}I.push(u(1.18,.56,.38,-.45,1.18,-.96,[.16,.18,.22]));for(let ee of[-.22,.22])I.push(g(.022,.022,2.18,6,-4.2,2,ee,r,0,0,"y",0,3));return I.push(u(.22,.24,2.18,-4.08,.64,0,ne)),tt(I)},Q=()=>{let I=[],ne=[.34,.3,.25];O(I,[1,1,1],1,0,!0),I.push(b([[-3.94,1.04],[1.46,1.04],[1.46,2.52],[2.42,2.94],[2.42,3.08],[1.34,2.74],[-3.82,2.66],[-4.06,1.48]],2.24,.04,[1,1,1],0,2,0,4));for(let oe of[-3.35,-2.15,-.95,.25,1.32])I.push(u(.14,1.54,2.36,oe,1.84,0,[.22,.23,.25],0,0,0,0,4));return I.push(b([[-3.55,2.56],[1.18,2.56],[.4,3.16],[-1.3,3.28],[-2.9,3.04]],1.96,.06,ne,0,0,0,4)),tt(I)},K=()=>{let I=[],ne=[.95,.4,.12],oe=[.95,.95,.94];O(I,ne,0,0,!1),I.push(u(4.25,1.98,2.3,-.58,2.02,0,ne,0,0,0,0,0)),I.push(u(4.28,.34,2.34,-.58,2.06,0,oe,0,0,0,0,0));for(let H of[-2.4,-1.2,0,1.2])I.push(u(.12,1.92,2.36,H,2.02,0,[.78,.32,.09],0,0,0,0,4));I.push(b([[-3.98,1.02],[-2.7,1.02],[-2.7,3.02],[-3.44,2.98],[-4.06,1.92]],2.24,.04,ne,0,0,0,0));for(let H of[-1,1])I.push(g(.065,.065,1.38,8,-2.74,2.38,H*1.2,r,0,0,"z",.52,3)),I.push(g(.025,.025,.92,6,-4.06,1.56,H*1.04,r,0,0,"y",0,3));return I.push(u(.28,.08,2.1,-4.1,.58,0,T,0,0,0,0,5)),I.push(u(.24,.16,.62,2.86,2.74,0,h,3)),tt(I)},le=()=>{let I=[],ne=[.8,.07,.09],oe=[.97,.97,.97],H=[.85,.68,.22];I.push(u(7.5,.26,1.04,-.3,.84,0,a)),I.push(u(.36,.42,2.34,3.86,.7,0,oe)),I.push(b([[.86,.9],[3.76,.9],[3.88,1.14],[3.84,1.72],[3.66,2.8],[3.44,2.92],[.92,2.92],[.84,2.78]],2.22,.07,ne,0,0,0,-1,{noseTaper:.09,tailTaper:0,crownY:.04,swell:.015})),I.push(b([[3.68,1.72],[3.85,1.72],[3.68,2.72],[3.54,2.72]],2.08,0,s,0,0,0,1)),I.push(u(2.26,.68,2.42,2.26,2.24,0,s,0,0,0,0,1)),I.push(u(.14,.74,2.44,2.22,2.24,0,ne)),I.push(u(.58,1.76,2.12,.5,1.82,0,[.16,.18,.21],0,0,0,0,4));for(let X of[-1,1]){I.push(u(.46,.94,.06,.5,1.76,X*1.08,T,0,0,0,0,5));for(let ae of[1.44,1.66])I.push(g(.08,.08,.14,8,.5,ae,X*1.14,H,0,0,"x",Math.PI*.5,3))}I.push(b([[-4.04,.94],[.22,.94],[.22,2.94],[-3.88,2.94],[-4.06,2.78]],2.26,.05,ne,0,0,0,-1,{noseTaper:0,tailTaper:.04,crownY:.03,swell:.015}));for(let X of[-3.22,-1.86,-.5]){I.push(u(1.06,1.24,2.37,X,1.76,0,T,0,0,0,0,5));for(let ae=1.28;ae<=2.26;ae+=.16)I.push(u(1.02,.025,2.39,X,ae,0,[.58,.6,.64],0,0,0,0,5));I.push(u(.84,.045,2.4,X,1.22,0,r,0,0,0,0,3))}I.push(g(.18,.24,.34,10,-.45,3.14,0,ne,0,0,"y",0,0)),I.push(g(.11,.11,.56,10,-.22,3.36,0,H,0,0,"z",Math.PI*.5-.32,3));for(let X of[-3.4,-1.2,.05])I.push(u(.12,.22,.96,X,3.04,.32,a));for(let X of[-.04,.68])I.push(u(5.1,.12,.07,-1.6,3.16,X,T,0,0,0,0,5));for(let X=-3.95;X<=.75;X+=.52)I.push(u(.05,.05,.72,X,3.16,.32,r,0,0,0,0,3));I.push(u(.28,.07,1.56,3.18,3,0,a)),I.push(u(.24,.18,.56,3.18,3.12,-.44,D,5)),I.push(u(.24,.18,.56,3.18,3.12,.44,M,4)),I.push(u(.1,.14,.28,3.92,1.38,-.42,D,5)),I.push(u(.1,.14,.28,3.92,1.38,.42,M,4));for(let X of[-1,1])I.push(u(.14,.44,.09,3.52,2.1,X*1.28,a)),I.push(u(.12,.22,.38,3.92,.74,X*.84,l,1)),I.push(u(.1,.24,.4,-4.08,.92,X*.88,o,2));return x(I,[2.78],1.02,.47,.28,null,r,!1),x(I,[-1.52,-2.72],1.02,.47,.26,null,r,!0),tt(I)},ye=()=>{let I=[];I.push(u(11.3,.24,2.4,0,.42,0,c)),I.push(b([[-5.68,.44],[5.58,.44],[5.72,.72],[5.68,2.28],[-5.68,2.28]],2.42,.06,[1,1,1],0,1,0,-1,{noseTaper:.06,tailTaper:.04,crownY:.02,swell:.015})),I.push(b([[-5.68,2.22],[5.66,2.22],[5.52,3.96],[5.24,4.12],[-.5,4.12],[-.56,3.16],[-5.68,3.16]],2.4,.06,e,0,0,0,-1,{noseTaper:.06,tailTaper:.04,crownY:.05,swell:.015})),I.push(b([[.35,4.14],[3.85,4.14],[3.5,4.38],[.7,4.38]],1.66,.04,[.84,.86,.88],0,0,0,4));for(let ne of[-1,1])I.push(u(5.1,.07,.07,-3.12,3.44,ne*1.18,r,0,0,0,0,3)),I.push(u(5.05,.42,.06,-3.12,3.18,ne*1.18,s,0,0,0,0,1));for(let ne=-5.1;ne<=-1.2;ne+=.92)for(let oe of[-1,1])I.push(u(.42,.14,.74,ne+.08,2.74,oe*.66,[.16,.18,.22],0,0,0,0,4)),I.push(u(.12,.56,.72,ne-.12,3.06,oe*.66,[1,1,1],0,1,.18,0,4)),I.push(g(.018,.018,.72,6,ne-.17,3.35,oe*.66,r,0,0,"x",Math.PI*.5,3));I.push(u(10.65,.86,2.6,.08,1.62,0,s,0,0,0,0,1)),I.push(u(5.96,1.02,2.58,2.58,3.24,0,s,0,0,0,0,1)),I.push(u(.1,1.08,2.26,5.66,1.56,0,s,0,0,0,0,1)),I.push(u(.1,1.12,2.22,5.56,3.26,0,s,0,0,.08,0,1)),I.push(u(.08,.24,1.58,5.68,2.38,0,h,3));for(let ne of[-1,1])I.push(u(.12,.2,.42,5.74,.78,ne*.86,l,1)),I.push(u(.1,.34,.32,-5.74,1.04,ne*.92,o,2)),I.push(u(.24,.34,.1,5.84,2.08,ne*1.24,a));return x(I,[3.65],1.08,.48,.28,1.14,r,!1),x(I,[-2.55,-3.8],1.08,.48,.26,1.14,r,!0),tt(I)},he=()=>{let I=[];I.push(u(11.3,.22,2.4,0,.44,0,c)),I.push(b([[-5.66,.48],[5.52,.48],[5.72,.82],[5.64,2.38],[5.38,3.54],[5.08,3.66],[-5.46,3.66],[-5.68,3.44]],2.4,.08,[1,1,1],0,1,0,-1,{noseTaper:.07,tailTaper:.04,crownY:.05,swell:.02})),I.push(u(10.82,1.14,2.62,-.06,2.74,0,s,0,0,0,0,1)),I.push(b([[5.36,1.44],[5.66,1.44],[5.4,3.48],[5.16,3.48]],2.24,0,s,0,0,0,1)),I.push(u(.14,.16,2.36,5.56,2.66,0,[1,1,1],0,1)),I.push(u(.1,.22,1.44,5.54,2.86,0,h,3));for(let ne of[-1,1])I.push(u(2.2,.14,.06,3.95,2.56,ne*1.315,r,0,0,-.34,0,3)),I.push(u(5.4,.05,.05,.2,1.54,ne*1.315,r,0,0,0,0,3)),I.push(u(.14,.22,.46,5.74,.86,ne*.86,l,1)),I.push(u(.1,.36,.38,-5.74,1.18,ne*.88,o,2)),I.push(u(.26,.34,.1,5.84,2.2,ne*1.24,a));return I.push(b([[-2.2,3.68],[2.4,3.68],[1.95,3.98],[-1.75,3.98]],1.66,.04,e,0,0,0,4)),x(I,[3.62],1.08,.49,.28,1.14,r,!1),x(I,[-2.7,-3.92],1.08,.49,.26,1.14,r,!0),tt(I)},ue=()=>{let I=[];I.push(u(11.35,.18,2.4,0,.36,0,c)),I.push(b([[-5.68,.38],[5.58,.38],[5.74,.72],[5.66,2.86],[5.44,3.16],[-5.5,3.16],[-5.7,2.94]],2.4,.06,e,0,0,0,-1,{noseTaper:.07,tailTaper:.04,crownY:.05,swell:.02})),I.push(u(11.38,.72,2.58,-.02,.92,0,[1,1,1],0,1)),I.push(u(10.88,1.14,2.59,-.02,2.26,0,s,0,0,0,0,1)),I.push(u(.1,1.38,2.26,5.68,2.12,0,s,0,0,.08,0,1)),I.push(u(.08,.26,1.72,5.68,2.94,0,h,3)),I.push(b([[-3.85,3.18],[3.55,3.18],[3.15,3.46],[-3.45,3.46]],1.86,.04,[.9,.92,.94],0,0,0,4)),I.push(u(6.9,.07,1.94,-.15,3.24,0,[1,1,1],0,1));for(let ne of[-1,1])I.push(u(.12,.2,.42,5.76,.78,ne*.86,l,1)),I.push(u(.1,.34,.34,-5.74,1.06,ne*.9,o,2)),I.push(u(.24,.32,.1,5.84,1.98,ne*1.24,a));return x(I,[3.6,-3.15],1.08,.48,.28,1.14,r,!1),tt(I)},R=()=>{let I=[];return A(I,2,[1,1,1],!0),I.push(u(.04,.14,.08,.48,1.15,-.08,a,0,0,-.25)),P(I,{x:-.06,ySeat:.8,lean:-.14,jacketPt:1,helmetPt:1,hasBackpack:!1}),I.push(u(.46,.46,.48,-.64,1.08,0,[1,1,1],0,1,0,0,4)),I.push(u(.48,.08,.5,-.64,1.32,0,a,0,0,0,0,4)),I.push(u(.49,.06,.51,-.64,1.08,0,[.95,.96,.96],0,0,0,0,4)),tt(I)},Y=()=>{let I=[];return A(I,0,[.16,.17,.2],!0),P(I,{x:.02,ySeat:.8,lean:-.14,jacketPt:1,helmetPt:3,footX:.24,footY:.34}),P(I,{x:-.44,ySeat:.84,lean:-.06,jacketPt:2,helmetPt:0,helmetCol:[.88,.88,.9],isPillion:!0,footX:-.24,footY:.36,footZ:.24}),tt(I)},te=()=>{let I=[];for(let ne of[.72,-.66])I.push(g(.3,.3,.16,10,ne,.3,0,[.05,.052,.056],0,0,"x",Math.PI*.5,2)),I.push(g(.17,.17,.17,8,ne,.3,0,r,0,0,"x",Math.PI*.5,3));return I.push(b([[.36,.36],[.84,.44],[.94,.78],[.76,1.12],[.5,1.12],[.34,.64]],.54,.04,[1,1,1],0,2)),I.push(u(.06,.42,.42,.68,1.28,0,s,0,0,.36,0,1)),I.push(u(.84,.28,.44,.02,.48,0,a,0,0,0,0,4)),I.push(b([[-.94,.58],[-.14,.46],[-.08,.78],[-.88,.88]],.48,.035,[1,1,1],0,2)),I.push(u(.86,.16,.4,-.32,.84,0,[.08,.085,.1],0,0,.06,0,4)),I.push(g(.07,.058,.58,7,-.48,.4,.24,a,0,0,"z",Math.PI*.5+.18,4)),I.push(u(.08,.14,.32,.94,.86,0,l,1)),I.push(u(.08,.14,.3,-.96,.76,0,o,2)),P(I,{x:-.14,ySeat:.84,lean:-.08,jacketPt:1,helmetPt:3,gripX:.42,gripY:1.08,gripZ:.32,footX:.24,footY:.36,hasBackpack:!0}),tt(I)},pe=()=>{let I=[];I.push(g(.32,.32,.14,10,.72,.32,0,[.05,.052,.056],0,0,"x",Math.PI*.5,2)),I.push(g(.2,.2,.15,8,.72,.32,0,[.76,.78,.82],0,0,"x",Math.PI*.5,3)),I.push(g(.32,.32,.18,10,-.68,.32,0,[.05,.052,.056],0,0,"x",Math.PI*.5,2)),I.push(g(.2,.2,.19,8,-.68,.32,0,[.76,.78,.82],0,0,"x",Math.PI*.5,3));for(let ne of[-1,1])I.push(g(.028,.024,.64,6,.6,.6,ne*.1,[.82,.68,.22],0,0,"z",.36,3));return I.push(u(.56,.4,.34,.04,.48,0,[.14,.15,.17],0,0,0,0,4)),I.push(b([[.24,.44],[.84,.56],[.96,.86],[.68,1.06],[.34,1.02],[-.14,.86],[-.18,.56]],.44,.03,[1,1,1],0,2)),I.push(u(.22,.16,.32,.76,1.08,0,s,0,0,.62,0,1)),I.push(b([[-.98,.98],[-.42,.76],[-.14,.78],[-.88,1.06]],.3,.025,[1,1,1],0,2)),I.push(g(.06,.045,.56,7,-.52,.48,.2,r,0,0,"z",Math.PI*.5+.36,3)),I.push(u(.08,.11,.28,.96,.84,0,l,1)),I.push(u(.07,.09,.2,-.98,.98,0,o,2)),P(I,{x:-.22,ySeat:.82,lean:-.58,jacketPt:1,helmetPt:3,isSport:!0,gripX:.44,gripY:.92,gripZ:.28,footX:-.26,footY:.42,footZ:.22}),tt(I)},Me=()=>{let I=[],ne=[.16,.56,.88],oe=[.06,.28,.64],H=[.68,.52,.34],X=[.18,.24,.3];A(I,2,[1,1,1],!0),P(I,{x:-.02,ySeat:.8,lean:-.14,jacketPt:1,helmetPt:3}),I.push(u(.62,.1,.86,-.58,.84,0,X,0,0,0,0,4));for(let ae of[-1,1])I.push(u(.62,.44,.26,-.58,.72,ae*.34,X,0,0,0,0,4)),I.push(g(.135,.135,.38,8,-.56,1.04,ae*.34,ne,0,0,"y",0,1)),I.push(g(.055,.075,.1,7,-.56,1.26,ae*.34,oe,0,0,"y",0,0));return I.push(u(.46,.36,.4,-.58,1.08,0,H,0,0,0,0,4)),tt(I)},se=()=>{let I=[],ne=[.88,.3,.08],oe=[.14,.13,.12],H=[.88,.84,.74];I.push(b([[-1.08,.28],[.82,.28],[1.14,.44],[1.16,.96],[.72,1.02],[-1.06,.96],[-1.14,.56]],1.24,.06,ne,0,0)),I.push(u(.12,.08,1.18,1.22,.46,0,r,0,0,0,0,3)),I.push(g(.24,.24,.22,8,.94,.38,0,ne,0,0,"x",Math.PI*.5)),I.push(u(.08,.58,1.08,.86,1.32,0,s,0,0,.14,0,1)),I.push(u(.1,.62,.08,.84,1.32,0,ne,0,0,.14)),I.push(b([[-1.12,1.66],[.78,1.66],[.64,1.84],[-1.02,1.84]],1.32,.04,oe,0,0,0,4));for(let X of[-1,1])I.push(u(.08,.78,.08,-1.04,1.3,X*.6,ne)),I.push(u(.08,.76,.08,.54,1.3,X*.58,ne)),I.push(u(1.52,.1,.08,-.26,1.64,X*.64,H,0,0,0,0,4)),I.push(u(.06,.12,.22,-1.16,.74,X*.44,o,2));return I.push(v(.13,.28,.24,1.12,0,[.22,.34,.52],0,0,0,0,4)),I.push(_(.11,.26,1.44,0,y,0,0,1,1.08,.96,4)),I.push(u(.08,.16,.2,1.2,.86,0,l,1)),I.push(g(.22,.22,.13,8,.94,.22,0,[.05,.05,.06],0,0,"x",Math.PI*.5,2)),x(I,[-.74],.58,.22,.13,null,r),tt(I)},Ee=()=>{let I=[],ne=[.96,.8,.12],oe=[.94,.95,.94];I.push(u(3.86,.14,1.56,0,.3,0,c)),I.push(b([[-1.96,.34],[1.86,.34],[2,.54],[1.96,1.12],[1.68,1.78],[1.46,1.88],[-1.84,1.88],[-1.98,1.72]],1.54,.05,[1,1,1],0,1,0,-1,{noseTaper:.12,tailTaper:.07,crownY:.035,swell:.025,wheelXs:[1.26,-1.24],wheelR:.28})),m(I,[1.26,-1.24],.3,.29,.78),I.push(u(3.38,.1,1.52,-.18,1.88,0,oe,0,0)),I.push(u(3.98,.16,1.66,-.02,.96,0,ne,0,0)),I.push(u(.2,.16,.78,1.46,1.98,0,ne,3)),I.push(b([[1.82,1.14],[1.96,1.14],[1.68,1.76],[1.56,1.76]],1.44,0,s,0,0,0,1)),I.push(u(3.26,.54,1.66,-.26,1.44,0,s,0,0,0,0,1)),I.push(u(.86,1.14,.08,-.22,1.1,-.8,[.05,.055,.07],0,0,0,0,4));for(let H of[-1,1])I.push(u(.1,.16,.28,2.02,.78,H*.54,l,1)),I.push(u(.08,.26,.24,-2,.84,H*.6,o,2)),I.push(u(.12,.18,.08,1.72,1.34,H*.88,a));return x(I,[1.26,-1.24],.7,.28,.18,.74,r),tt(I)};return{evMicro:U(),_evMicroBox:S([[2.96,.74,1.48,0,.66,0,[1,1,1],0,1],[2.4,.56,1.38,-.1,1.3,0,s,0,0,1],[2.04,.08,1.26,-.18,1.6,0,a],[.08,.1,1.32,1.5,.9,0,l,1],[.08,.1,1.28,-1.5,.92,0,o,2],...E([.98,-.98],.68,.26,.18)]),patwal:k(),_patwalBox:S([[4.44,.76,1.82,0,.74,0,[.95,.96,.97],0],[4.46,.24,1.85,0,.76,0,[.05,.18,.46],0],[2.66,.6,1.64,-.26,1.4,0,s,0,0,1],[.24,.14,.44,-.18,1.86,-.3,M,4],[.24,.14,.44,-.18,1.86,.3,D,5],[.09,.16,.36,2.24,.86,.6,l,1],[.09,.16,.36,2.24,.86,-.6,l,1],[.09,.18,.4,-2.24,.94,.6,o,2],[.09,.18,.4,-2.24,.94,-.6,o,2],...E([1.4,-1.38],.84,.35,.24)]),ambulance:N(),_ambulanceBox:S([[5.04,1.82,1.88,0,1.3,0,[.97,.97,.97],0],[5.06,.22,1.92,0,1.02,0,[.86,.08,.1],0],[.1,.66,1.68,2.5,1.62,0,s,0,0,1],[.24,.16,.48,1.52,2.34,-.34,D,5],[.24,.16,.48,1.52,2.34,.34,M,4],[.08,.18,.34,2.54,.82,.66,l,1],[.08,.18,.34,2.54,.82,-.66,l,1],[.08,.36,.22,-2.54,.96,.76,o,2],[.08,.36,.22,-2.54,.96,-.76,o,2],...E([1.56,-1.48],.84,.35,.24)]),vanCommuter:G(),_vanCommuterBox:S([[5.12,1.78,1.84,0,1.28,0,[1,1,1],0,1],[4.24,.64,1.88,-.22,1.56,0,s,0,0,1],[.1,.64,1.66,2.56,1.58,0,s,0,0,1],[.08,.18,.34,2.6,.84,.66,l,1],[.08,.18,.34,2.6,.84,-.66,l,1],[.08,.36,.22,-2.58,.94,.76,o,2],[.08,.36,.22,-2.58,.94,-.76,o,2],...E([1.6,-1.52],.84,.35,.24)]),truckBak:W(),_truckBakBox:S([[2.08,1.82,2.22,2.82,1.72,0,[1,1,1],0,1],[5.58,1.02,2.34,-1.24,1.58,0,[.46,.3,.15],0,0,4],[5.42,1.24,2.24,-1.24,2.66,0,[1,1,1],0,2,4],[.1,.68,1.96,3.84,2.02,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,l,1],[.08,.2,.36,3.9,.74,-.8,l,1],[.08,.22,.4,-4.06,.86,.84,o,2],[.08,.22,.4,-4.06,.86,-.84,o,2],...E([2.85,-1.55,-2.72],1.02,.46,.28)]),truckMixer:j(),_truckMixerBox:S([[2.08,1.94,2.22,2.82,1.8,0,[1,1,1],0,1],[4.6,1.9,2.06,-1.08,2.28,0,[.94,.95,.96],0],[1.1,1.96,2.1,-.8,2.28,0,[1,1,1],0,1],[.1,.72,1.96,3.84,2.12,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,l,1],[.08,.2,.36,3.9,.74,-.8,l,1],[.08,.22,.4,-4.06,.86,.84,o,2],[.08,.22,.4,-4.06,.86,-.84,o,2],...E([2.85,-1.55,-2.72],1.02,.46,.28)]),truckTank:q(),_truckTankBox:S([[2.08,1.94,2.22,2.82,1.8,0,[.84,.08,.1],0],[3.5,1.76,2.2,-.42,2.08,0,[.96,.96,.97],0],[1.7,1.78,2.22,-3.02,2.08,0,[.84,.08,.1],0],[.1,.72,1.96,3.84,2.12,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,l,1],[.08,.2,.36,3.9,.74,-.8,l,1],[.08,.22,.4,-4.06,.86,.84,o,2],[.08,.22,.4,-4.06,.86,-.84,o,2],...E([2.85,-1.55,-2.72],1.02,.46,.28)]),truckDump:Q(),_truckDumpBox:S([[2.08,1.94,2.22,2.82,1.8,0,[1,1,1],0,1],[5.4,1.62,2.28,-1.24,1.88,0,[1,1,1],0,2,4],[4.3,.48,1.92,-1.24,2.88,0,[.34,.3,.25],0,0,4],[.1,.72,1.96,3.84,2.12,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,l,1],[.08,.2,.36,3.9,.74,-.8,l,1],[.08,.22,.4,-4.06,.86,.84,o,2],[.08,.22,.4,-4.06,.86,-.84,o,2],...E([2.85,-1.55,-2.72],1.02,.46,.28)]),truckSampah:K(),_truckSampahBox:S([[2.08,1.82,2.22,2.82,1.72,0,[.95,.4,.12],0],[5.52,1.98,2.3,-1.2,2.02,0,[.95,.4,.12],0],[4.2,.34,2.34,-.58,2.06,0,[.95,.95,.94],0],[.24,.16,.62,2.86,2.74,0,h,3],[.1,.68,1.96,3.84,2.02,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,l,1],[.08,.2,.36,3.9,.74,-.8,l,1],[.08,.22,.4,-4.06,.86,.84,o,2],[.08,.22,.4,-4.06,.86,-.84,o,2],...E([2.85,-1.55,-2.72],1.02,.46,.28)]),truckFire:le(),_truckFireBox:S([[7.6,2.02,2.34,-.1,1.92,0,[.8,.07,.09],0],[7.64,.16,2.38,-.1,1.24,0,[.97,.97,.97],0],[4.2,1.18,2.37,-1.72,1.96,0,T,0,0,5],[5.2,.16,.8,-1.2,3.08,0,T,0,0,5],[.24,.18,.56,3.18,3.1,-.44,D,5],[.24,.18,.56,3.18,3.1,.44,M,4],[.1,.72,2.04,3.82,2.22,0,s,0,0,1],[.1,.22,.38,3.9,.74,.84,l,1],[.1,.22,.38,3.9,.74,-.84,l,1],[.1,.24,.4,-4.08,.92,.88,o,2],[.1,.24,.4,-4.08,.92,-.88,o,2],...E([2.78,-1.52,-2.72],1.02,.47,.28)]),busDouble:ye(),_busDoubleBox:S([[11.36,1.84,2.46,0,1.36,0,[1,1,1],0,1],[6.2,1.84,2.44,2.58,3.16,0,e,0],[5.1,.96,2.42,-3.12,2.74,0,e,0],[10.6,.84,2.52,.08,1.62,0,s,0,0,1],[5.9,1,2.5,2.58,3.24,0,s,0,0,1],[.08,.24,1.56,5.68,2.38,0,h,3],[.1,.2,.42,5.74,.78,.86,l,1],[.1,.2,.42,5.74,.78,-.86,l,1],[.1,.34,.32,-5.74,1.04,.92,o,2],[.1,.34,.32,-5.74,1.04,-.92,o,2],...E([3.65,-2.55,-3.8],1.08,.48,.28)]),busCoach:he(),_busCoachBox:S([[11.34,3.18,2.44,0,2.06,0,[1,1,1],0,1],[10.8,1.12,2.5,-.06,2.74,0,s,0,0,1],[4.5,.26,1.64,.15,3.78,0,e,0,0,4],[.1,.22,1.44,5.58,2.86,0,h,3],[.1,.22,.44,5.72,.86,.86,l,1],[.1,.22,.44,5.72,.86,-.86,l,1],[.1,.36,.38,-5.72,1.18,.88,o,2],[.1,.36,.38,-5.72,1.18,-.88,o,2],...E([3.62,-2.7,-3.92],1.08,.49,.28)]),busSingle:ue(),_busSingleBox:S([[11.36,2.76,2.44,0,1.78,0,e,0],[11.38,.72,2.48,-.02,.92,0,[1,1,1],0,1],[10.86,1.12,2.5,-.02,2.26,0,s,0,0,1],[7.2,.26,1.88,-.15,3.28,0,[.9,.92,.94],0,0,4],[.08,.26,1.7,5.68,2.94,0,h,3],[.1,.2,.42,5.74,.78,.86,l,1],[.1,.2,.42,5.74,.78,-.86,l,1],[.1,.34,.34,-5.74,1.06,.9,o,2],[.1,.34,.34,-5.74,1.06,-.9,o,2],...E([3.6,-3.15],1.08,.48,.28)]),motoOjol:R(),_motoOjolBox:S([[1.68,.44,.36,0,.62,0,[1,1,1],0,2],...[.62,-.6].map(I=>[.56,.56,.13,I,.28,0,[.05,.05,.06],0,0,2]),[.4,.58,.4,-.06,1.2,0,[1,1,1],0,1],[.27,.27,.27,-.02,1.66,0,[1,1,1],0,1],[.46,.46,.48,-.64,1.08,0,[1,1,1],0,1],[.06,.12,.16,.82,.8,0,l,1],[.06,.1,.18,-.92,.72,0,o,2]]),motoPillion:Y(),_motoPillionBox:S([[1.72,.44,.36,0,.62,0,[.16,.17,.2],0],...[.62,-.6].map(I=>[.56,.56,.13,I,.28,0,[.05,.05,.06],0,0,2]),[.38,.58,.4,.02,1.2,0,[1,1,1],0,1],[.26,.26,.26,.04,1.66,0,[1,1,1],0,3],[.38,.58,.4,-.44,1.22,0,[1,1,1],0,2],[.26,.26,.26,-.42,1.68,0,[.88,.88,.9],0],[.06,.12,.16,.82,.8,0,l,1],[.06,.1,.18,-.92,.72,0,o,2]]),motoMaxi:te(),_motoMaxiBox:S([[1.86,.54,.48,0,.66,0,[1,1,1],0,2],[.12,.4,.4,.68,1.24,0,s,0,0,1],...[.72,-.66].map(I=>[.6,.6,.16,I,.3,0,[.05,.05,.06],0,0,2]),[.42,.6,.42,-.14,1.24,0,[1,1,1],0,1],[.28,.28,.28,-.1,1.7,0,[1,1,1],0,3],[.07,.14,.28,.94,.86,0,l,1],[.07,.14,.28,-.96,.76,0,o,2]]),motoSport:pe(),_motoSportBox:S([[1.88,.52,.42,0,.68,0,[1,1,1],0,2],...[.72,-.68].map(I=>[.64,.64,.16,I,.32,0,[.05,.05,.06],0,0,2]),[.56,.44,.4,-.1,1.18,0,[1,1,1],0,1],[.28,.26,.26,.16,1.48,0,[1,1,1],0,3],[.08,.11,.26,.96,.84,0,l,1],[.07,.09,.2,-.98,.98,0,o,2]]),motoCargo:Me(),_motoCargoBox:S([[1.72,.44,.36,0,.62,0,[1,1,1],0,2],...[.62,-.6].map(I=>[.56,.56,.13,I,.28,0,[.05,.05,.06],0,0,2]),[.4,.58,.4,-.02,1.2,0,[1,1,1],0,1],[.26,.26,.26,.02,1.66,0,[1,1,1],0,3],[.64,.56,.92,-.58,.92,0,[.16,.56,.88],0],[.06,.12,.16,.82,.8,0,l,1],[.06,.1,.18,-.92,.72,0,o,2]]),bajajOrg:se(),_bajajOrgBox:S([[2,.85,1.26,-.12,.82,0,[.88,.3,.08],0],[1.76,.14,1.32,-.18,1.76,0,[.14,.13,.12],0,0,4],[.1,.56,1.12,.84,1.32,0,s,0,0,1],[.08,.16,.2,1.2,.86,0,l,1],[.06,.12,.22,-1.16,.74,.44,o,2],[.06,.12,.22,-1.16,.74,-.44,o,2],[.44,.44,.13,.94,.22,0,[.05,.05,.06],0,0,2],...E([-.74],.58,.22,.13)]),angkot:Ee(),_angkotBox:S([[3.96,1.54,1.58,0,1.12,0,[1,1,1],0,1],[3.98,.16,1.62,0,.96,0,[.96,.8,.12],0],[3.26,.52,1.62,-.26,1.44,0,s,0,0,1],[.1,.56,1.44,1.94,1.42,0,s,0,0,1],[.2,.16,.76,1.46,1.96,0,[.96,.8,.12],3],[.08,.16,.28,2,.78,.54,l,1],[.08,.16,.28,2,.78,-.54,l,1],[.08,.26,.24,-2,.84,.6,o,2],[.08,.26,.24,-2,.84,-.6,o,2],...E([1.26,-1.24],.7,.28,.18)])}}function kp({colorize:i,fillAttr:e}){let t=[.95,.955,.95],n=[.06,.25,.64],s=[.14,.54,.86],r=[.065,.095,.135],a=[.78,.8,.84],c=[.1,.105,.12],l=[.145,.155,.175],o=[1,.96,.88],h=[.9,.07,.05],f=[1,.62,.14],p=(R,Y)=>Y>=0?Y:R===r?1:R===a?3:R===c||R===l?4:0,d=(R,Y,te=0,pe=0,Me=-1)=>{let se=R.index?R.toNonIndexed():R;return se.attributes.uv&&se.deleteAttribute("uv"),se.attributes.normal||se.computeVertexNormals(),i(se,()=>Y),e(se,"aLight",1,[te]),e(se,"aPaint",1,[pe]),e(se,"aMatId",1,[p(Y,Me)]),se},m=(R,Y,te,pe=.84)=>{let Me=R.attributes.position,se=Math.max(.05,te-Y);for(let Ee=0;Ee<Me.count;Ee++){let I=Me.getY(Ee);if(I>Y){let ne=Math.min(1,(I-Y)/se),oe=1-(1-pe)*(ne*ne*(3-2*ne));Me.setZ(Ee,Me.getZ(Ee)*oe)}}return R.computeVertexNormals(),R},u=(R,Y,te,pe,Me,se,Ee,I=0,ne=0,oe=0,H=0,X=-1)=>{let ae=new $t(R,Y,te);return oe&&ae.rotateZ(oe),H&&ae.rotateX(H),ae.translate(pe,Me,se),d(ae,Ee,I,ne,X)},b=(R,Y=.28)=>{let te=[];for(let pe=0;pe<R.length;pe++){let Me=R[pe],se=R[(pe+1)%R.length];te.push(Me);let Ee=Math.hypot(se[0]-Me[0],se[1]-Me[1]);if(Ee>Y){let I=Math.min(10,Math.ceil(Ee/Y));for(let ne=1;ne<I;ne++){let oe=ne/I;te.push([Me[0]+(se[0]-Me[0])*oe,Me[1]+(se[1]-Me[1])*oe])}}}return te},g=(R,Y={})=>{let{noseTaper:te=.14,tailTaper:pe=.11,endFrac:Me=.22,crownY:se=.045,swell:Ee=.04,rockerTuck:I=.05,wheelXs:ne=null,wheelR:oe=.34,flare:H=.042}=Y,X=R.attributes.position,ae=1e9,Z=-1e9,ee=1e9,z=-1e9,be=.01;for(let re=0;re<X.count;re++){let Le=X.getX(re),Ie=X.getY(re),ve=Math.abs(X.getZ(re));Le<ae&&(ae=Le),Le>Z&&(Z=Le),Ie<ee&&(ee=Ie),Ie>z&&(z=Ie),ve>be&&(be=ve)}let Se=Math.max(.2,Z-ae),Re=Math.max(.1,z-ee);for(let re=0;re<X.count;re++){let Le=X.getX(re),Ie=X.getY(re),ve=X.getZ(re),F=(Le-ae)/Se,L=(Ie-ee)/Re,$=Math.min(1,Math.abs(ve)/be),fe=1;if(F>1-Me&&te>0){let we=(F-(1-Me))/Me;fe-=te*we*we}else if(F<Me&&pe>0){let we=(Me-F)/Me;fe-=pe*we*we}if(fe+=Ee*Math.sin(L*Math.PI)-I*(1-L)*(1-L),ne&&$>.65)for(let we=0;we<ne.length;we++){let Ce=Le-ne[we],me=Ie-(oe+.06),_e=Math.hypot(Ce,me);if(_e<oe*1.48&&Ie>oe*.45){let De=Math.cos(Math.min(1,_e/(oe*1.48))*Math.PI*.5);fe+=H*De*De}}let ce=se*L*(1-$*$);X.setXYZ(re,Le,Ie+ce,ve*fe)}return R.computeVertexNormals(),R},v=(R,Y,te,pe,Me,se=c)=>{for(let Ee of Y)for(let I of[-1,1]){let ne=new Hr(pe+.055,.038,6,10,Math.PI*1.04);ne.rotateZ(-.02),ne.translate(Ee,te,I*Me),R.push(d(ne,se,0,0,4))}},_=(R,Y,te,pe,Me=0,se=0,Ee=0,I=-1,ne=null)=>{let oe=ne?b(R,.34):R,H=new Ti(oe.map(([ae,Z])=>new Pe(ae,Z))),X=new ji(H,{depth:Y,bevelEnabled:te>0,bevelThickness:te,bevelSize:te,bevelSegments:te>0?3:0,curveSegments:5});return X.translate(0,0,-Y*.5+Ee),ne?g(X,ne):X.computeVertexNormals(),d(X,pe,Me,se,I)},x=(R,Y,te,pe,Me,se,Ee,I,ne=0,oe=0,H="x",X=Math.PI*.5,ae=-1)=>{let Z=new Qt(R,Y,te,Math.min(pe,14));return H==="x"&&X?Z.rotateX(X):H==="z"&&X&&Z.rotateZ(X),Z.translate(Me,se,Ee),d(Z,I,ne,oe,ae)},S=(R,Y,te,pe,Me,se,Ee=0,I=0,ne=0,oe=0,H=-1)=>{let X=new Oa(R,Y,2,8);return ne&&X.rotateZ(ne),oe&&X.rotateX(oe),X.translate(te,pe,Me),d(X,se,Ee,I,H)},E=(R,Y,te,pe,Me,se=0,Ee=0,I=1,ne=1,oe=1,H=-1)=>{let X=new qs(R,10,7);return(I!==1||ne!==1||oe!==1)&&X.scale(I,ne,oe),X.translate(Y,te,pe),d(X,Me,se,Ee,H)},y=(R,Y,te,pe=.32,Me=.22,se=null,Ee=[.78,.8,.84],I=!1)=>{for(let ne of Y)for(let oe of[-1,1]){se!==null&&R.push(x(pe+.088,pe+.088,.055,12,ne,pe+.02,oe*se,[.045,.048,.055],0,0,"x",Math.PI*.5,4)),R.push(x(pe,pe,Me,12,ne,pe,oe*te,[.045,.048,.054],0,0,"x",Math.PI*.5,2)),I&&R.push(x(pe,pe,Me*.92,12,ne,pe,oe*(te-Me*1.06),[.045,.048,.054],0,0,"x",Math.PI*.5,2));let H=oe*(te+Me*.5+.006);R.push(x(pe*.64,pe*.64,.022,12,ne,pe,H,[.16,.17,.2],0,0,"x",Math.PI*.5,4));let X=new Hr(pe*.59,pe*.07,6,12);X.translate(ne,pe,oe*(te+Me*.5+.012)),R.push(d(X,Ee,0,0,3));for(let ae=0;ae<5;ae++){let Z=ae/5*Math.PI*2;R.push(u(pe*.56,pe*.11,.024,ne+Math.cos(Z)*pe*.27,pe+Math.sin(Z)*pe*.27,oe*(te+Me*.5+.015),Ee,0,0,Z,0,3))}R.push(x(pe*.19,pe*.19,.032,8,ne,pe,oe*(te+Me*.5+.018),[.22,.24,.27],0,0,"x",Math.PI*.5,4))}},w=R=>tt(R.map(([Y,te,pe,Me,se,Ee,I,ne=0,oe=0,H=-1])=>u(Y,te,pe,Me,se,Ee,I,ne,oe,0,0,H))),C=(R,Y,te=.33,pe=.22)=>R.flatMap(Me=>[[te*2,te*2,pe,Me,te,Y,[.05,.05,.06],0,0,2],[te*2,te*2,pe,Me,te,-Y,[.05,.05,.06],0,0,2]]),T=()=>{let R=[];R.push(u(3.96,.13,1.72,-.02,.31,0,c)),R.push(_([[-2.1,.34],[2.04,.34],[2.16,.5],[2.14,.8],[1.86,.96],[1.14,1.05],[-1.88,1.09],[-2.12,.94],[-2.16,.52]],1.62,.075,[1,1,1],0,1,0,-1,{noseTaper:.16,tailTaper:.12,crownY:.055,swell:.05,wheelXs:[1.34,-1.32],wheelR:.32})),R.push(m(_([[-1.96,1.01],[1.12,1.01],[.46,1.54],[-1.68,1.58],[-1.96,1.38]],1.52,.04,r,0,0,0,1,{noseTaper:.12,tailTaper:.1,crownY:.04,swell:.02,rockerTuck:0}),1.01,1.6,.84)),R.push(m(_([[-1.7,1.55],[.46,1.52],[.34,1.63],[-1.62,1.66]],1.32,.035,[1,1,1],0,1,0,0,{noseTaper:.1,tailTaper:.08,crownY:.045,swell:0,rockerTuck:0}),1.5,1.68,.95)),v(R,[1.34,-1.32],.34,.33,.89);for(let Y of[-1,1])R.push(u(.11,.62,.055,.82,1.29,Y*.71,[1,1,1],0,1,.76,Y*-.18)),R.push(u(.08,.52,.04,-.14,1.31,Y*.71,c,0,0,0,Y*-.18)),R.push(u(.11,.52,.055,-1.06,1.31,Y*.71,c,0,0,0,Y*-.18)),R.push(u(.16,.48,.055,-1.8,1.31,Y*.7,[1,1,1],0,1,-.45,Y*-.18)),R.push(u(1.72,.045,.045,-.66,1.67,Y*.54,a)),R.push(u(.15,.095,.14,.9,1.07,Y*.9,[1,1,1],0,1)),R.push(u(.08,.04,.1,.92,1.02,Y*.82,c)),R.push(u(.18,.04,.035,.28,.92,Y*.89,a)),R.push(u(.18,.04,.035,-.68,.93,Y*.89,a));R.push(u(.18,.09,.045,-1.32,1.69,0,c,0,0,-.25)),R.push(u(.06,.24,1.06,2.21,.62,0,c)),R.push(u(.07,.045,1.12,2.22,.74,0,a)),R.push(u(.08,.11,.88,2.2,.39,0,l)),R.push(u(.05,.12,.44,2.22,.46,0,[.95,.95,.95]));for(let Y of[-1,1])R.push(u(.08,.13,.38,2.18,.76,Y*.6,o,1)),R.push(u(.06,.08,.16,2.18,.46,Y*.64,[.95,.95,.9],1)),R.push(u(.08,.17,.44,-2.21,.88,Y*.6,h,2));return R.push(u(.05,.055,.88,-2.22,.89,0,[.55,.06,.05],2)),R.push(u(.1,.16,1.56,-2.18,.41,0,l)),R.push(u(.05,.12,.42,-2.22,.66,0,[.94,.94,.94])),y(R,[1.34,-1.32],.8,.32,.22,.89),tt(R)},M=()=>{let R=[];R.push(u(3.48,.11,1.62,-.02,.28,0,c)),R.push(_([[-1.78,.31],[1.74,.31],[1.86,.46],[1.84,.74],[1.56,.88],[.96,.97],[-1.58,1.02],[-1.8,.86],[-1.84,.48]],1.54,.068,[1,1,1],0,1,0,-1,{noseTaper:.17,tailTaper:.14,crownY:.05,swell:.05,wheelXs:[1.14,-1.16],wheelR:.29})),R.push(m(_([[-1.66,.95],[.94,.95],[.34,1.44],[-1.24,1.46],[-1.66,1.24]],1.44,.038,r,0,0,0,1,{noseTaper:.13,tailTaper:.12,crownY:.035,swell:.02,rockerTuck:0}),.95,1.48,.83)),R.push(m(_([[-1.3,1.44],[.36,1.42],[.24,1.51],[-1.24,1.53]],1.24,.03,[1,1,1],0,1,0,0,{noseTaper:.1,tailTaper:.08,crownY:.04,swell:0,rockerTuck:0}),1.4,1.54,.94)),v(R,[1.14,-1.16],.31,.3,.84),R.push(u(.24,.055,1.22,-1.34,1.5,0,[1,1,1],0,1,.12));for(let Y of[-1,1])R.push(u(.1,.56,.05,.65,1.21,Y*.67,[1,1,1],0,1,.78,Y*-.18)),R.push(u(.07,.48,.04,-.22,1.22,Y*.67,c,0,0,0,Y*-.18)),R.push(u(.14,.48,.05,-1.36,1.21,Y*.66,[1,1,1],0,1,-.58,Y*-.18)),R.push(u(.13,.085,.13,.72,1,Y*.84,[1,1,1],0,1)),R.push(u(.07,.12,.34,1.88,.72,Y*.55,o,1)),R.push(u(.07,.18,.36,-1.87,.84,Y*.56,h,2));return R.push(u(.06,.22,.94,1.9,.56,0,c)),R.push(u(.07,.04,.98,1.91,.66,0,a)),R.push(u(.09,.14,1.44,-1.86,.38,0,l)),y(R,[1.14,-1.16],.76,.29,.2,.84),tt(R)},D=()=>{let R=[];R.push(u(4.24,.16,1.84,-.02,.38,0,c));for(let Y of[-1,1])R.push(u(2.12,.06,.16,-.02,.36,Y*.96,a));R.push(_([[-2.24,.42],[2.18,.42],[2.32,.6],[2.3,.98],[2,1.14],[1.16,1.2],[-2.02,1.24],[-2.26,1.08],[-2.3,.62]],1.76,.08,[1,1,1],0,1,0,-1,{noseTaper:.14,tailTaper:.11,crownY:.055,swell:.045,wheelXs:[1.44,-1.42],wheelR:.38,flare:.055})),R.push(m(_([[-2.08,1.16],[1.14,1.16],[.54,1.76],[-1.84,1.8],[-2.08,1.56]],1.62,.042,r,0,0,0,1,{noseTaper:.12,tailTaper:.1,crownY:.04,swell:.02,rockerTuck:0}),1.16,1.8,.86)),R.push(m(_([[-1.88,1.78],[.54,1.75],[.42,1.87],[-1.8,1.9]],1.44,.038,[1,1,1],0,1,0,0,{noseTaper:.1,tailTaper:.08,crownY:.045,swell:0,rockerTuck:0}),1.74,1.9,.96)),v(R,[1.44,-1.42],.4,.39,.96);for(let Y of[-1,1])R.push(u(.12,.68,.06,.86,1.48,Y*.77,[1,1,1],0,1,.7,Y*-.15)),R.push(u(.09,.6,.045,-.12,1.5,Y*.77,c,0,0,0,Y*-.15)),R.push(u(.12,.6,.055,-1.08,1.5,Y*.77,c,0,0,0,Y*-.15)),R.push(u(.18,.56,.06,-1.94,1.5,Y*.76,[1,1,1],0,1,-.35,Y*-.15)),R.push(u(2.04,.055,.055,-.68,1.92,Y*.6,a)),R.push(u(.16,.11,.15,.94,1.24,Y*.98,[1,1,1],0,1)),R.push(u(.2,.045,.04,.28,1.06,Y*.96,a)),R.push(u(.2,.045,.04,-.74,1.06,Y*.96,a)),R.push(u(.09,.15,.42,2.34,.92,Y*.64,o,1)),R.push(u(.09,.2,.48,-2.35,1.02,Y*.64,h,2));return R.push(u(.08,.34,1.18,2.36,.78,0,c)),R.push(u(.09,.06,1.22,2.37,.9,0,a)),R.push(u(.12,.15,1.1,2.35,.48,0,a)),R.push(u(.12,.2,1.72,-2.32,.5,0,l)),R.push(u(.2,.1,.05,-1.44,1.94,0,c,0,0,-.22)),y(R,[1.44,-1.42],.87,.38,.26,.96),tt(R)},P=()=>{let R=[];R.push(u(4.42,.16,1.66,-.04,.38,0,c)),R.push(_([[.02,.42],[2.16,.42],[2.28,.58],[2.26,.96],[1.92,1.12],[1.22,1.18],[.02,1.18]],1.68,.065,[1,1,1],0,1,0,-1,{noseTaper:.14,tailTaper:0,crownY:.04,swell:.035,wheelXs:[1.46],wheelR:.35})),v(R,[1.46,-1.36],.37,.36,.92),R.push(m(_([[.08,1.14],[1.2,1.14],[.76,1.72],[.08,1.74]],1.56,.038,r,0,0,0,1),1.14,1.74,.86)),R.push(m(_([[.06,1.72],[.76,1.7],[.68,1.8],[.06,1.82]],1.4,.032,[1,1,1],0,1,0,0),1.68,1.82,.95)),R.push(u(2.26,.14,1.74,-1.16,.62,0,c));for(let Y of[-1,1])R.push(u(2.26,.54,.1,-1.16,.92,Y*.84,[1,1,1],0,1)),R.push(u(2.28,.05,.12,-1.16,1.2,Y*.84,c)),R.push(u(.14,.1,.14,1.04,1.22,Y*.92,c)),R.push(u(.08,.15,.38,2.3,.88,Y*.6,o,1)),R.push(u(.08,.22,.24,-2.31,.86,Y*.76,h,2));R.push(u(.1,.54,1.76,-2.26,.92,0,[1,1,1],0,1)),R.push(u(.12,.18,1.76,-2.28,.48,0,l)),R.push(u(.08,.3,1.12,2.32,.76,0,c)),R.push(u(.09,.05,1.14,2.33,.88,0,a)),R.push(_([[-2.04,.68],[-.22,.68],[-.34,1.32],[-1.92,1.26]],1.44,.06,[.22,.34,.48],0,0,0,4));for(let Y of[-1,1])R.push(x(.032,.032,.62,6,-.02,1.48,Y*.72,c,0,0,"x",0,4));return R.push(x(.032,.032,1.46,6,-.02,1.78,0,c,0,0,"x",Math.PI*.5,4)),y(R,[1.46,-1.36],.84,.35,.24,.92),tt(R)},A=()=>{let R=[];R.push(u(4.06,.12,1.7,-.02,.29,0,c)),R.push(_([[-2.22,.32],[2.14,.32],[2.26,.48],[2.23,.76],[1.82,.9],[1.14,.98],[-1.52,1],[-2.18,.92],[-2.26,.78],[-2.28,.46]],1.64,.065,[1,1,1],0,1,0,-1,{noseTaper:.17,tailTaper:.14,crownY:.055,swell:.05,wheelXs:[1.4,-1.36],wheelR:.31})),R.push(m(_([[-1.42,.96],[1.08,.96],[.42,1.46],[-.96,1.48]],1.5,.04,r,0,0,0,1,{noseTaper:.14,tailTaper:.12,crownY:.035,swell:.02,rockerTuck:0}),.96,1.5,.83)),R.push(m(_([[-.98,1.46],[.44,1.45],[.34,1.54],[-.9,1.55]],1.28,.03,[1,1,1],0,1,0,0,{noseTaper:.1,tailTaper:.1,crownY:.04,swell:0,rockerTuck:0}),1.44,1.56,.95)),v(R,[1.4,-1.36],.33,.32,.88);for(let Y of[-1,1])R.push(u(.1,.56,.05,.76,1.23,Y*.7,[1,1,1],0,1,.78,Y*-.18)),R.push(u(.07,.46,.035,-.18,1.24,Y*.7,c,0,0,0,Y*-.18)),R.push(u(.12,.52,.05,-1.16,1.23,Y*.7,[1,1,1],0,1,-.68,Y*-.18)),R.push(u(.14,.085,.13,.88,1.02,Y*.89,[1,1,1],0,1)),R.push(u(2.1,.04,.03,-.04,.56,Y*.89,a));R.push(u(.38,.055,.64,-.18,1.58,0,c)),R.push(_([[-.32,1.6],[-.04,1.6],[-.1,1.78],[-.26,1.78]],.56,.025,[1,.94,.72],3,0,0)),R.push(u(.06,.2,1.04,2.3,.58,0,c)),R.push(u(.07,.04,1.08,2.31,.69,0,a));for(let Y of[-1,1])R.push(u(.08,.12,.36,2.27,.71,Y*.59,o,1)),R.push(u(.08,.15,.42,-2.31,.82,Y*.58,h,2));return R.push(u(.08,.14,1.54,-2.29,.4,0,l)),y(R,[1.4,-1.36],.79,.31,.21,.88),tt(R)},U=()=>{let R=[];R.push(u(4.62,.18,1.62,-.05,.54,0,[.14,.15,.17])),R.push(_([[.88,.5],[2.26,.5],[2.42,.68],[2.4,1.18],[2.16,1.88],[1.96,2.02],[.92,2.04]],1.68,.055,[.94,.945,.94],0,0,0,-1,{noseTaper:.1,tailTaper:0,crownY:.035,swell:.025})),R.push(_([[.88,2.04],[1.92,2.02],[1.08,2.54],[.88,2.56]],1.66,.03,[.9,.91,.92])),R.push(u(.1,.68,1.56,2.31,1.56,0,r,0,0,.26));for(let Y of[-1,1])R.push(u(.84,.6,.05,1.52,1.58,Y*.935,r)),R.push(u(.12,.24,.07,2.28,1.5,Y*1.02,c)),R.push(u(.24,.035,.16,2.22,1.56,Y*.94,c));R.push(u(.08,.28,1.38,2.45,1,0,c)),R.push(u(.18,.28,1.84,2.42,.62,0,l)),R.push(u(3.32,2.02,1.94,-.82,1.66,0,[1,1,1],0,1,0,0,5)),R.push(u(3.36,.08,1.98,-.82,2.66,0,a)),R.push(u(3.36,.09,1.98,-.82,.66,0,a));for(let Y=0;Y<6;Y++){let te=-2.2+Y*.55;for(let pe of[-1,1])R.push(u(.06,1.92,.04,te,1.66,pe*.985,[.84,.86,.88],0,1,0,0,5))}R.push(u(.04,1.96,.05,-2.49,1.66,0,c)),R.push(u(.12,.22,1.92,-2.48,.56,0,l));for(let Y of[-1,1])R.push(u(.08,.16,.34,2.46,.88,Y*.66,o,1)),R.push(u(.08,.2,.38,-2.5,.78,Y*.72,h,2)),R.push(u(.06,.1,.14,-2.5,2.58,Y*.84,h,2));return y(R,[1.62,-1.36],.82,.34,.24,null,[.64,.66,.69]),tt(R)},k=()=>{let R=[],Y=[.95,.72,.12];R.push(u(7.55,.3,1.96,-.25,.78,0,[.11,.12,.14]));for(let te of[-1,1])R.push(u(2.55,.12,.07,.32,.56,te*1.12,[.68,.7,.72])),R.push(u(2.55,.12,.07,.32,.76,te*1.12,[.68,.7,.72]));R.push(x(.24,.24,1.18,10,.72,.64,.94,[.66,.69,.73],0,0,"z",Math.PI*.5)),R.push(u(.75,.38,.42,.88,.66,-.94,[.18,.19,.21])),R.push(x(.065,.065,1.95,7,1.72,1.75,-1.04,a,0,0,"x",0)),R.push(_([[1.82,.74],[3.84,.74],[3.96,.96],[3.94,1.56],[3.74,2.58],[3.5,2.74],[1.88,2.76]],2.18,.065,Y,0,0,0,-1,{noseTaper:.08,tailTaper:0,crownY:.035,swell:.02})),R.push(u(.42,.12,2.26,3.8,2.68,0,[.14,.15,.17],0,0,-.18)),R.push(_([[1.86,2.76],[3.22,2.74],[2.04,3.38],[1.86,3.4]],2.1,.04,Y)),R.push(u(.1,.9,2.04,3.86,2.1,0,r,0,0,.14));for(let te of[-1,1])R.push(u(1.12,.78,.06,2.86,2.1,te*1.19,r)),R.push(u(.14,.46,.08,3.92,2.04,te*1.32,c)),R.push(u(.32,.04,.22,3.8,2.26,te*1.22,c)),R.push(u(.32,.04,.22,3.8,1.82,te*1.22,c)),R.push(u(.48,.08,.22,2.95,.56,te*1.16,a));R.push(u(.1,.46,1.88,3.97,1.3,0,c)),R.push(u(.12,.06,1.76,3.99,1.42,0,a)),R.push(u(.26,.36,2.38,3.94,.74,0,[.22,.23,.26]));for(let te of[-.55,0,.55])R.push(u(.08,.09,.14,3.66,2.78,te,f,3));R.push(u(5.78,2.58,2.44,-1.2,2.22,0,[1,1,1],0,1,0,0,5)),R.push(u(5.84,.1,2.48,-1.2,3.5,0,a)),R.push(u(5.84,.11,2.48,-1.2,.94,0,a));for(let te=0;te<8;te++){let pe=-3.72+te*.72;for(let Me of[-1,1])R.push(u(.08,2.46,.05,pe,2.22,Me*1.23,[.82,.84,.86],0,1,0,0,5))}R.push(u(.05,2.5,.06,-4.1,2.22,0,c)),R.push(u(.14,.18,2.28,-4.08,.64,0,[.85,.2,.14]));for(let te of[-1,1])R.push(u(.08,.22,.44,4.02,.9,te*.84,o,1)),R.push(u(.08,.24,.48,-4.11,.96,te*.88,h,2)),R.push(u(.06,.12,.16,-4.11,3.4,te*1.06,h,2));return y(R,[2.85],1.04,.46,.3,null,[.68,.7,.74],!1),y(R,[-1.52,-2.74],1.08,.46,.28,null,[.64,.66,.7],!0),tt(R)},N=()=>{let R=[];R.push(_([[-4.64,.56],[4.54,.56],[4.76,.82],[4.76,1.38],[4.56,2.94],[4.32,3.2],[-4.6,3.22],[-4.66,3.04]],2.38,.065,t,0,0,0,-1,{noseTaper:.075,tailTaper:0,crownY:.05,swell:.015,rockerTuck:.02,wheelXs:[3.05,-2.75],wheelR:.5})),v(R,[3.05,-2.75],.53,.52,1.28),R.push(u(9.26,.16,2.56,-.06,.62,0,[1,1,1],0,1)),R.push(u(.14,.34,2.38,4.78,.72,0,[1,1,1],0,1));for(let Y of[-1,1])R.push(u(.22,1.72,.13,4.69,2.18,Y*1.15,[1,1,1],0,1,.13)),R.push(u(.24,.62,.24,4.76,1.06,Y*1.11,[1,1,1],0,1,-.06));R.push(u(.1,.44,1.88,4.81,1.16,0,[.13,.14,.17],0,0,0,0,4)),R.push(u(.06,.04,1.56,4.86,.96,0,a,0,0,0,0,3)),R.push(_([[4.65,1.4],[4.84,1.4],[4.64,2.96],[4.47,2.96]],2.18,0,r,0,0,0,1)),R.push(u(.08,.38,2.16,4.68,2.86,0,[.05,.06,.08],0,0,.13));for(let Y of[-1,1])R.push(u(.03,.03,.78,4.84,1.56,Y*.42,c,0,0,Y*.18));R.push(u(8.88,1.18,2.57,-.1,2.35,0,r,0,0,0,0,1)),R.push(u(8.92,.06,2.58,-.1,1.75,0,c)),R.push(u(8.92,.06,2.58,-.1,2.95,0,c));for(let Y of[-4.25,-2.72,-1.42,-.08,1.24,2.56,3.12])for(let te of[-1,1])R.push(u(.08,1.2,.03,Y,2.35,te*1.292,[.11,.12,.15]));for(let[Y,te]of[[3.68,1.06],[-3.48,1.44]])for(let pe of[-1,1])R.push(u(te,2.18,.04,Y,1.83,pe*1.292,[.08,.1,.14],0,0,0,0,1)),R.push(u(.05,2.18,.05,Y,1.83,pe*1.296,c)),R.push(u(te+.08,.06,.06,Y,2.95,pe*1.296,[.22,.24,.28])),R.push(u(te,.08,.07,Y,.7,pe*1.3,[.95,.78,.12]));for(let Y of[-1.85,-.75,.65,1.75])for(let te of[-1,1])R.push(u(.56,.26,.02,Y,.8,te*1.282,[.24,.26,.3],0,0,0,0,4));R.push(_([[-4.35,3.22],[3.65,3.22],[3.2,3.54],[-4.05,3.54]],2.02,.05,[.94,.95,.96],0,0,0,4));for(let Y of[-1,1])R.push(u(7.8,.14,.1,-.35,3.32,Y*1.06,[1,1,1],0,1));R.push(u(1.9,.04,1.36,-2.75,3.595,0,[.22,.25,.29],0,0,0,0,4));for(let Y of[-3.22,-2.28])R.push(x(.42,.42,.03,12,Y,3.605,0,[.14,.16,.19],0,0,"y",0,4));R.push(u(.76,.07,.66,2.86,3.58,0,[.96,.97,.98])),R.push(u(.3,.14,.07,3.85,3.3,0,c));for(let Y of[-1,1])R.push(u(.56,.08,.12,4.78,2.66,Y*1.3,[1,1,1],0,1,-.18)),R.push(u(.16,.56,.14,5.04,2.38,Y*1.42,c)),R.push(u(.1,.14,.44,4.79,.92,Y*.92,o,1,0,-.12)),R.push(u(.08,.07,.24,4.8,.76,Y*.98,o,1)),R.push(u(.06,.08,.16,4.46,3.16,Y*1.06,f,3));return R.push(u(.14,2.66,2.5,-4.64,1.9,0,[.14,.15,.18],0,0,0,0,4)),y(R,[3.05,-2.75],1.12,.5,.32,1.28,a),tt(R)},G=()=>{let R=[];R.push(_([[-4.5,.56],[4.48,.56],[4.52,.8],[4.5,3.22],[-4.3,3.22],[-4.52,3],[-4.54,.8]],2.38,.065,t,0,0,0,-1,{noseTaper:0,tailTaper:.05,crownY:.05,swell:.015,rockerTuck:.02,wheelXs:[-2.45],wheelR:.5})),v(R,[-2.45],.53,.52,1.28),R.push(u(8.98,.16,2.56,0,.62,0,[1,1,1],0,1)),R.push(u(.14,2.66,2.5,4.5,1.9,0,[.14,.15,.18],0,0,0,0,4)),R.push(u(8.48,1.18,2.57,.08,2.35,0,r,0,0,0,0,1)),R.push(u(8.52,.06,2.58,.08,1.75,0,c)),R.push(u(8.52,.06,2.58,.08,2.95,0,c));for(let Y of[-3.55,-2.15,-.75,.65,2.05])for(let te of[-1,1])R.push(u(.08,1.2,.03,Y,2.35,te*1.292,[.11,.12,.15]));for(let Y of[-1,1])R.push(u(1.44,2.18,.04,3.28,1.83,Y*1.292,[.08,.1,.14],0,0,0,0,1)),R.push(u(.05,2.18,.05,3.28,1.83,Y*1.296,c)),R.push(u(1.52,.06,.06,3.28,2.95,Y*1.296,[.22,.24,.28])),R.push(u(1.44,.08,.07,3.28,.7,Y*1.3,[.95,.78,.12]));for(let Y=.88;Y<=1.54;Y+=.13)R.push(u(.72,.045,.04,-3.96,Y,1.285,[.14,.16,.2],0,0,0,0,4)),R.push(u(.72,.045,.04,-3.96,Y,-1.285,[.14,.16,.2],0,0,0,0,4));R.push(_([[-3.95,3.22],[4.05,3.22],[3.65,3.54],[-3.55,3.54]],2,.05,[.94,.95,.96],0,0,0,4));for(let Y of[-1,1])R.push(u(7.4,.14,.1,.05,3.32,Y*1.05,[1,1,1],0,1));R.push(u(1.8,.04,1.34,-2.35,3.595,0,[.22,.25,.29],0,0,0,0,4));for(let Y of[-2.78,-1.92])R.push(x(.4,.4,.03,12,Y,3.605,0,[.14,.16,.19],0,0,"y",0,4));R.push(u(.74,.07,.64,3.05,3.58,0,[.96,.97,.98])),R.push(u(.08,.44,2.04,-4.58,2.84,0,[.06,.07,.09])),R.push(u(.1,.34,2.4,-4.59,.76,0,[1,1,1],0,1));for(let Y of[-1,1])R.push(u(.08,.48,.28,-4.6,1.16,Y*1.05,[.09,.1,.12])),R.push(u(.1,.38,.2,-4.62,1.18,Y*1.05,h,2)),R.push(u(.08,.12,.18,-4.61,3.08,Y*1.06,h,2));return y(R,[-2.45],1.1,.5,.3,1.28,a,!0),tt(R)},O=()=>{let R=[];R.push(_([[-.5,.58],[.5,.58],[.5,3.24],[-.5,3.24]],2.34,.03,[.11,.12,.14],0,0,0,4,{noseTaper:0,tailTaper:0,crownY:.05,swell:0,rockerTuck:0}));let Y=7;for(let te=0;te<Y;te++){let pe=-.44+te/(Y-1)*.88;R.push(_([[pe-.036,.57],[pe+.036,.57],[pe+.036,3.27],[pe-.036,3.27]],2.42,.025,[.21,.23,.26],0,0,0,4,{noseTaper:0,tailTaper:0,crownY:.055,swell:0,rockerTuck:0}))}return R.push(x(1.1,1.1,.14,12,0,.58,0,[.16,.17,.2],0,0,"y",0,4)),tt(R)},W=()=>{let R=[];R.push(_([[-.86,.4],[.74,.36],[.88,.62],[.76,1.04],[.6,1.06],[.46,.5],[.14,.46],[.06,.78],[-.72,.88],[-.94,.74]],.32,.04,[1,1,1],0,2)),R.push(u(.76,.13,.34,-.34,.88,0,[.07,.07,.08],0,0,.08)),R.push(u(.22,.05,.36,-.82,.9,0,a)),R.push(u(.32,.07,.17,.64,.55,0,[1,1,1],0,2,-.3));for(let te of[-1,1])R.push(x(.028,.028,.58,6,.66,.56,te*.09,a,0,0,"z",.24));R.push(u(.06,.24,.18,-.92,.56,0,c,0,0,-.35)),R.push(x(.065,.052,.58,8,-.46,.38,.22,[.18,.19,.22],0,0,"z",Math.PI*.5-.18)),R.push(x(.055,.055,.08,8,-.74,.43,.22,a,0,0,"z",Math.PI*.5-.18)),R.push(u(.14,.12,.28,.64,1.07,0,c)),R.push(x(.024,.024,.68,6,.6,1.08,0,[.1,.1,.11],0,0,"x",Math.PI*.5));for(let te of[-1,1])R.push(x(.012,.012,.18,5,.62,1.18,te*.26,c,0,0,"x",te*.25)),R.push(u(.04,.07,.12,.62,1.27,te*.3,c));for(let te of[.64,-.62])R.push(x(.26,.26,.12,12,te,.26,0,[.045,.048,.052],0,0,"x",Math.PI*.5,2)),R.push(x(.15,.15,.135,10,te,.26,0,a,0,0,"x",Math.PI*.5,3));R.push(u(.07,.13,.2,.85,.86,0,o,1)),R.push(u(.07,.11,.18,-.94,.76,0,h,2));let Y=tt(R);R.push(S(.16,.34,-.22,1.24,0,[1,1,1],0,1,-.22)),R.push(u(.16,.26,.26,-.4,1.26,0,[.12,.13,.16],0,0,-.22)),R.push(E(.145,-.1,1.68,0,[1,1,1],0,3,1.06,1,.96)),R.push(u(.08,.1,.22,.02,1.66,0,r));for(let te of[-1,1])R.push(S(.068,.28,-.04,.84,te*.17,[.11,.12,.16],0,0,1.3)),R.push(S(.055,.28,.18,.62,te*.18,[.11,.12,.16],0,0,-.22)),R.push(u(.16,.07,.09,.26,.44,te*.18,[.08,.08,.09])),R.push(S(.052,.22,.02,1.28,te*.21,[1,1,1],0,1,.82)),R.push(S(.042,.26,.34,1.15,te*.26,[1,1,1],0,1,1.32));return{moto:tt(R),motoParked:Y}},j=()=>{let R=[],Y=[.09,.36,.76];R.push(_([[-1.24,.28],[1.08,.28],[1.36,.52],[1.32,.98],[1.12,1.08],[.88,.88],[-1.26,.98]],1.16,.075,Y)),R.push(u(2.38,.09,1.33,-.02,.68,0,[.96,.82,.18])),R.push(_([[.94,.98],[1.14,1.06],[.96,1.66],[.76,1.74],[.72,1.02]],1.08,.035,r)),R.push(_([[-1.28,1.7],[.96,1.7],[.84,1.88],[-1.22,1.9]],1.34,.055,[.08,.1,.14])),R.push(u(.46,.38,1.02,-.82,.98,0,[.22,.16,.12])),R.push(S(.13,.28,.36,1.18,0,[.24,.28,.34],0,0,-.1)),R.push(E(.11,.38,1.48,0,[.58,.42,.3]));for(let[te,pe]of[[-1.18,.61],[-1.18,-.61],[.64,.61],[.64,-.61]])R.push(u(.065,.84,.065,te,1.34,pe,Y));R.push(x(.22,.22,.14,10,1.08,.22,0,[.05,.05,.06],0,0,"x",Math.PI*.5,2)),R.push(x(.11,.11,.16,8,1.08,.22,0,a,0,0,"x",Math.PI*.5,3)),y(R,[-.8],.61,.22,.14,null,a),R.push(x(.11,.11,.08,10,1.38,.82,0,o,1,0,"z",Math.PI*.5));for(let te of[-1,1])R.push(u(.06,.12,.24,-1.32,.8,te*.44,h,2));return tt(R)},q=()=>{let R=[];R.push(_([[-2.24,.36],[2.14,.36],[2.28,.56],[2.25,1.02],[1.82,1.24],[1.4,1.98],[-2.14,2.02],[-2.28,1.86],[-2.3,.6]],1.62,.06,t,0,0,0,-1,{noseTaper:.12,tailTaper:.08,crownY:.04,swell:.03,wheelXs:[1.42,-1.42],wheelR:.32})),v(R,[1.42,-1.42],.34,.33,.87),R.push(_([[-2.04,1.24],[1.56,1.24],[1.3,1.82],[-2.04,1.84]],1.82,0,r)),R.push(_([[-2.28,.62],[2.26,.62],[2.24,.82],[-2.29,.82]],1.82,0,n)),R.push(_([[-2.29,.84],[2.22,.84],[2.2,.92],[-2.29,.92]],1.83,0,[.1,.62,.32])),R.push(u(1.66,.22,.96,-.22,2.13,0,[.86,.88,.9])),R.push(u(.08,.18,.88,.64,2.12,0,f,3));for(let Y of[-1,1])R.push(u(.14,.14,.1,1.72,1.32,Y*.94,c)),R.push(u(.08,.16,.32,2.28,.9,Y*.62,o,1)),R.push(u(.08,.18,.32,-2.31,.96,Y*.65,h,2));return R.push(u(.08,.22,1.16,2.29,.72,0,c)),y(R,[1.42,-1.42],.78,.32,.22,.87),tt(R)},Q=()=>{let R=[];R.push(u(4.56,.14,1.84,0,.31,0,c)),R.push(_([[-2.38,.34],[2.26,.34],[2.42,.5],[2.42,.96],[2.12,1.14],[1.46,1.2],[-2.22,1.22],[-2.42,1.06],[-2.42,.5]],1.72,.08,[1,1,1],0,1,0,-1,{noseTaper:.13,tailTaper:.09,crownY:.045,swell:.04,wheelXs:[1.5,-1.48],wheelR:.34})),R.push(m(_([[-2.18,1.18],[1.48,1.18],[1.06,1.84],[-2.08,1.86],[-2.3,1.66]],1.64,.055,[1,1,1],0,1,0,-1,{noseTaper:.1,tailTaper:.08,crownY:.04,swell:.015,rockerTuck:0}),1.22,1.86,.88)),v(R,[1.5,-1.48],.36,.35,.91),R.push(m(_([[-2.04,1.24],[1.38,1.24],[1.02,1.76],[-2.02,1.78]],1.7,0,r,0,0,0,1),1.24,1.78,.89)),R.push(u(.14,.5,1.72,.42,1.48,0,[1,1,1],0,1,-.14)),R.push(u(.08,.05,1.73,.1,1.22,0,a)),R.push(u(3.75,.045,1.74,-.32,1.21,0,a)),R.push(u(.1,.62,1.18,2.43,.74,0,a,0,0,0,0,3));for(let Y=.5;Y<=.96;Y+=.11)R.push(u(.12,.032,1.1,2.45,Y,0,[.16,.17,.2]));R.push(u(.14,.1,1.78,2.4,.34,0,a)),R.push(u(.28,.07,1.46,-2.26,1.83,0,[1,1,1],0,1,.12)),R.push(u(.06,.08,1.56,-2.44,1.16,0,a)),R.push(u(.07,.1,1.52,-2.44,1.04,0,h,2));for(let Y of[-1,1])R.push(u(.12,.14,.36,2.42,.98,Y*.68,o,1)),R.push(u(.12,.2,.32,-2.43,1.04,Y*.72,h,2)),R.push(u(.16,.1,.14,1.06,1.22,Y*.96,[1,1,1],0,1)),R.push(u(.24,.035,.04,-.35,1.06,Y*.9,a));return y(R,[1.5,-1.48],.84,.34,.24,.9,a),tt(R)},K=()=>{let R=[];R.push(u(4.28,.1,1.74,0,.26,0,c)),R.push(_([[-2.3,.29],[2.24,.29],[2.36,.44],[2.32,.74],[1.92,.88],[1.02,.96],[-1.72,.99],[-2.26,.92],[-2.36,.56]],1.68,.075,[1,1,1],0,1,0,-1,{noseTaper:.19,tailTaper:.15,crownY:.055,swell:.055,wheelXs:[1.44,-1.42],wheelR:.31})),R.push(m(_([[-1.56,.94],[.98,.94],[.34,1.41],[-.94,1.42]],1.5,.055,[1,1,1],0,1,0,-1,{noseTaper:.15,tailTaper:.13,crownY:.04,swell:.02,rockerTuck:0}),.96,1.42,.82)),v(R,[1.44,-1.42],.33,.32,.88),R.push(m(_([[-1.44,.98],[.88,.98],[.3,1.35],[-.88,1.36]],1.56,0,r,0,0,0,1),.98,1.36,.83)),R.push(u(.1,.24,1.24,2.34,.56,0,c)),R.push(u(.08,.05,1.48,2.35,.74,0,a)),R.push(u(.16,.16,1.52,-2.32,.36,0,c)),R.push(u(.06,.07,1.54,-2.35,.84,0,h,2)),R.push(u(.18,.07,.04,-.78,1.45,0,[1,1,1],0,1,-.25));for(let Y of[-1,1])R.push(u(.1,.11,.38,2.33,.74,Y*.62,o,1)),R.push(u(.1,.12,.36,-2.35,.84,Y*.64,h,2)),R.push(u(.14,.08,.13,.68,1.02,Y*.91,[1,1,1],0,1));return y(R,[1.44,-1.42],.81,.31,.23,.87,a),tt(R)},le=()=>{let R=[],Y=[.11,.12,.14];R.push(u(5.45,.26,.92,.05,.92,0,Y,0,0,0,0,4)),R.push(u(.32,.44,2.42,2.74,.7,0,[.16,.17,.19],0,0,0,0,4)),R.push(_([[.48,.98],[2.76,.98],[2.88,1.24],[2.84,1.98],[2.64,2.94],[2.42,3.06],[.56,3.06],[.46,2.94]],2.26,.08,[1,1,1],0,1,0,-1,{noseTaper:.08,tailTaper:0,crownY:.035,swell:.02})),R.push(_([[.62,3.06],[2.42,3.06],[1.26,3.84],[.6,3.86]],2.18,.05,[1,1,1],0,1)),R.push(_([[2.66,2.02],[2.85,2.02],[2.66,2.86],[2.5,2.86]],2.14,0,r,0,0,0,1)),R.push(u(1.38,.74,2.42,1.66,2.42,0,r,0,0,0,0,1)),R.push(u(.28,.14,2.26,2.76,2.94,0,c,0,0,-.28));for(let te of[-.62,0,.62])R.push(u(.08,.08,.16,2.66,3.08,te,f,3));R.push(u(.1,.72,1.72,2.88,1.48,0,c));for(let te of[1.26,1.46,1.66])R.push(u(.12,.07,1.62,2.9,te,0,a,0,0,0,0,3));for(let te of[-1,1])R.push(u(.14,.52,.1,2.52,2.28,te*1.34,c)),R.push(x(.02,.02,.36,6,2.52,2.54,te*1.24,a,0,0,"x",te*.45,3)),R.push(u(.12,.22,.42,2.9,.74,te*.86,o,1)),R.push(x(.26,.26,1.15,10,-.05,.76,te*.88,[.72,.75,.79],0,0,"z",Math.PI*.5,5)),R.push(u(2.38,.09,.62,-1.62,1.1,te*.96,c)),R.push(u(.08,.2,.34,-2.72,.84,te*.84,h,2));return R.push(x(.08,.08,2.3,8,.34,2.25,-.96,a,0,0,"y",0,3)),R.push(u(.24,1.85,.26,.32,2.15,.88,c)),R.push(x(.46,.48,.14,12,-1.58,1.18,0,[.16,.17,.19],0,0,"y",0,4)),y(R,[1.82],1.06,.5,.32,null,a,!1),y(R,[-1.02,-2.18],1.06,.5,.28,null,a,!0),tt(R)},ye=()=>{let R=[],Y=[.11,.12,.14];R.push(u(12.06,.24,1.12,0,1.04,0,Y,0,0,0,0,4));for(let te of[-5.96,-2.95,0,3.05,5.96])R.push(u(.24,.22,2.4,te,1.06,0,Y,0,0,0,0,4));for(let te of[-1,1]){R.push(u(.16,.62,.16,3.35,.62,te*.78,Y)),R.push(u(4.65,.12,.06,.2,.68,te*1.12,[.76,.78,.8],0,0,0,0,5)),R.push(u(3.38,.09,.6,-4.18,1.1,te*.96,c));for(let pe of[-1.2,1.8,4.5])R.push(u(.22,.08,.06,pe,1.02,te*1.16,f,3));R.push(u(.08,.2,.44,-6.12,.94,te*.86,h,2))}R.push(u(.14,.16,2.34,-6.08,.56,0,[.85,.22,.2])),R.push(u(12.16,2.86,2.44,0,2.61,0,[1,1,1],0,1,0,0,5));for(let te of[-6.02,6.02])for(let pe of[-1.18,1.18])R.push(u(.22,2.9,.16,te,2.61,pe,[.86,.88,.9],0,1,0,0,5));for(let te=-5.2;te<=5.2;te+=1.3)R.push(u(.18,2.68,2.465,te,2.61,0,[.94,.95,.96],0,1,0,0,5));return y(R,[-3.06,-4.18,-5.3],1.06,.49,.28,null,a,!0),tt(R)},he=[[9.4,2.35,2.5,0,1.95,0,t,0],[9.44,.62,2.54,0,1,0,[1,1,1],0,1],[8.9,1.05,2.55,-.1,2.35,0,r,0],[.07,.26,1.7,4.74,2.98,0,f,3],[.08,.2,.4,4.71,.95,.85,o,1],[.08,.2,.4,4.71,.95,-.85,o,1],[.7,2.25,2.3,-5,1.85,0,[.16,.16,.18],0],...C([3,-2.8],1.13,.5,.3)],ue=[[9,2.35,2.5,0,1.95,0,t,0],[9.04,.62,2.54,0,1,0,[1,1,1],0,1],[8.4,1.05,2.55,.1,2.35,0,r,0],[.08,.28,.5,-4.51,1.1,.9,h,2],[.08,.28,.5,-4.51,1.1,-.9,h,2],...C([-2.6],1.13,.5,.3)];return{car:T(),_carBox:w([[4.3,.62,1.8,0,.72,0,[1,1,1],0,1],[2.3,.58,1.62,-.25,1.31,0,r,0,0,1],[2.1,.06,1.5,-.25,1.62,0,[1,1,1],0,1],[.08,.18,.35,2.16,.82,.55,o,1],[.08,.18,.35,2.16,.82,-.55,o,1],[.08,.16,.4,-2.16,.86,.55,h,2],[.08,.16,.4,-2.16,.86,-.55,h,2],...C([1.35,-1.35],.78)]),hatch:M(),_hatchBox:w([[3.72,.56,1.68,0,.66,0,[1,1,1],0,1],[2.05,.5,1.48,-.32,1.18,0,r,0,0,1],[1.75,.06,1.38,-.34,1.45,0,[1,1,1],0,1],[.08,.14,.32,1.88,.72,.52,o,1],[.08,.14,.32,1.88,.72,-.52,o,1],[.08,.16,.34,-1.88,.8,.52,h,2],[.08,.16,.34,-1.88,.8,-.52,h,2],...C([1.14,-1.16],.74,.29,.2)]),suv:D(),_suvBox:w([[4.6,.74,1.9,0,.84,0,[1,1,1],0,1],[2.85,.64,1.72,-.32,1.5,0,r,0,0,1],[2.55,.08,1.56,-.36,1.84,0,[1,1,1],0,1],[.09,.18,.38,2.32,.92,.62,o,1],[.09,.18,.38,2.32,.92,-.62,o,1],[.09,.2,.44,-2.32,1,.62,h,2],[.09,.2,.44,-2.32,1,-.62,h,2],...C([1.44,-1.42],.86,.38,.26)]),pickup:P(),_pickupBox:w([[2.2,.72,1.78,1.12,.82,0,[1,1,1],0,1],[1.1,.6,1.6,.64,1.44,0,r,0,0,1],[.85,.08,1.48,.44,1.76,0,[1,1,1],0,1],[2.25,.56,1.78,-1.16,.88,0,[1,1,1],0,1],[1.75,.56,1.42,-1.14,1.02,0,[.22,.34,.48],0,0,4],[.08,.16,.36,2.26,.88,.58,o,1],[.08,.16,.36,2.26,.88,-.58,o,1],[.08,.2,.28,-2.3,.86,.72,h,2],[.08,.2,.28,-2.3,.86,-.72,h,2],...C([1.46,-1.36],.84,.35,.24)]),mpvLux:Q(),_mpvLuxBox:w([[4.82,.86,1.86,0,.82,0,[1,1,1],0,1],[3.48,.62,1.72,-.34,1.54,0,r,0,0,1],[3.35,.08,1.62,-.4,1.88,0,[1,1,1],0,1],[.1,.58,1.15,2.43,.74,0,a,0,0,3],[.1,.14,.36,2.42,.98,.66,o,1],[.1,.14,.36,2.42,.98,-.66,o,1],[.08,.14,1.54,-2.42,1.04,0,h,2],...C([1.5,-1.48],.84,.34,.24)]),sedan:K(),_sedanBox:w([[4.64,.58,1.8,0,.64,0,[1,1,1],0,1],[2.36,.44,1.54,-.26,1.16,0,r,0,0,1],[1.75,.06,1.4,-.3,1.4,0,[1,1,1],0,1],[.09,.12,.38,2.34,.74,.62,o,1],[.09,.12,.38,2.34,.74,-.62,o,1],[.08,.1,1.54,-2.34,.84,0,h,2],...C([1.44,-1.42],.81,.31,.22)]),taxi:A(),_taxiBox:w([[4.4,.58,1.72,0,.68,0,[1,1,1],0,1],[2.1,.52,1.52,-.2,1.24,0,r,0,0,1],[1.7,.07,1.46,-.2,1.52,0,[1,1,1],0,1],[.3,.18,.54,-.15,1.63,0,[1,.92,.68],3],[.08,.16,.32,2.22,.74,.55,o,1],[.08,.16,.32,2.22,.74,-.55,o,1],[.08,.16,.34,-2.22,.78,.55,h,2],[.08,.16,.34,-2.22,.78,-.55,h,2],...C([1.35,-1.35],.76)]),boxvan:U(),_boxvanBox:w([[1.45,1.45,1.76,1.62,1.18,0,[.94,.94,.93],0],[3.25,1.96,1.92,-.78,1.58,0,[1,1,1],0,1,5],[.08,.62,1.54,2.35,1.44,0,r,0,0,1],[.08,.18,.32,2.36,.78,.62,o,1],[.08,.18,.32,2.36,.78,-.62,o,1],[.08,.2,.36,-2.42,.82,.7,h,2],[.08,.2,.36,-2.42,.82,-.7,h,2],...C([1.6,-1.35],.82,.34)]),truck:k(),_truckBox:w([[2.05,2,2.26,2.82,1.66,0,[.95,.72,.12],0],[5.75,2.52,2.42,-1.18,2.14,0,[1,1,1],0,1,5],[.1,.82,2,3.86,2.02,0,r,0,0,1],[.08,.22,.4,3.9,.86,.82,o,1],[.08,.22,.4,3.9,.86,-.82,o,1],[.08,.24,.44,-4.08,.96,.86,h,2],[.08,.24,.44,-4.08,.96,-.86,h,2],...C([2.85,-1.6,-2.75],1.05,.45,.3)]),semiCab:le(),_semiCabBox:w([[2.36,2.1,2.36,1.68,2.04,0,[1,1,1],0,1],[1.45,.62,2.16,1.3,3.38,0,[1,1,1],0,1],[5.4,.28,.98,.05,.92,0,c,0,0,4],[.1,.82,2.14,2.84,2.42,0,r,0,0,1],[.1,.22,.42,2.9,.74,.86,o,1],[.1,.22,.42,2.9,.74,-.86,o,1],...C([1.82,-1.02,-2.18],1.06,.5,.32)]),semiTrailer:ye(),_semiTrailerBox:w([[12.06,.28,1.16,0,1.02,0,c,0,0,4],[12.16,2.86,2.44,0,2.61,0,[1,1,1],0,1,5],[.08,.2,.44,-6.12,.94,.86,h,2],[.08,.2,.44,-6.12,.94,-.86,h,2],...C([-3.06,-4.18,-5.3],1.06,.49,.32)]),bus:N(),_busBox:w(he),busR:G(),_busRBox:w(ue),busJoint:O(),...W(),_motoParkedBox:w([[1.6,.42,.32,0,.62,0,[1,1,1],0,2],...[.62,-.62].map(R=>[.56,.56,.12,R,.28,0,[.05,.05,.06],0,0,2]),[.76,.13,.34,-.34,.88,0,c],[.24,.3,.32,.62,.96,0,c],[.08,.06,.68,.6,1.08,0,c]]),_motoBox:w([[1.6,.42,.32,0,.62,0,[.12,.12,.13],0,0,4],...[.62,-.62].map(R=>[.56,.56,.12,R,.28,0,[.05,.05,.06],0,0,2]),[.42,.62,.42,-.15,1.22,0,[1,1,1],0,1],[.5,.18,.4,.05,.86,0,[.16,.17,.2],0,0,4],[.27,.27,.27,-.08,1.72,0,[1,1,1],0,1],[.06,.12,.14,.82,.78,0,o,1],[.06,.1,.16,-.82,.72,0,h,2]]),bajaj:j(),_bajajBox:w([[2,.85,1.3,-.15,.85,0,[.1,.34,.72],0],[1.7,.08,1.36,-.25,1.78,0,[.08,.1,.14],0,0,4],[.1,.55,1.2,.8,1.5,0,r,0,0,1],[.08,.9,.08,-1.05,1.32,.64,[.1,.34,.72],0],[.08,.9,.08,-1.05,1.32,-.64,[.1,.34,.72],0],[.08,.9,.08,.6,1.32,.62,[.1,.34,.72],0],[.08,.9,.08,.6,1.32,-.62,[.1,.34,.72],0],[.7,.45,.5,1.05,.62,0,[.1,.34,.72],0],[.06,.12,.2,1.41,.85,0,o,1],[.06,.1,.25,-1.16,.8,.45,h,2],[.06,.1,.25,-1.16,.8,-.45,h,2],[.4,.4,.12,1.15,.2,0,[.06,.06,.07],0,0,2],...C([-.75],.62,.2,.12)]),mikro:q(),_mikroBox:w([[4.5,1.25,1.72,0,1.15,0,t,0],[4.52,.22,1.74,0,.72,0,n,0],[4.52,.07,1.74,0,.88,0,[.1,.62,.32],0],[3.6,.55,1.75,-.3,1.45,0,r,0,0,1],[.06,.6,1.5,2.26,1.45,0,r,0,0,1],[1.6,.2,.9,-.2,1.88,0,[.84,.86,.88],0,0,4],[.06,.16,.85,.62,1.88,0,f,3],[.08,.16,.3,2.26,.9,.62,o,1],[.08,.16,.3,2.26,.9,-.62,o,1],[.08,.16,.3,-2.26,.95,.65,h,2],[.08,.16,.3,-2.26,.95,-.65,h,2],...C([1.4,-1.4],.74,.32)]),...Up({TJW:t,TJB:n,TJS:s,DK:r,CHRM:a,TRIM:c,BUMP:l,HEAD:o,TAIL:h,AMB:f,prep:d,taperZ:m,sculptBody:g,addWheelFlares:v,box:u,ext:_,cyl:x,cap:S,ball:E,wheelSet:y,vehGeo:w,boxWheels:C}),...Np()}}function Bp(){let e=[.75,.77,.8],t=[.6,.62,.66],n=[.8,.82,.85],s=[.8,.08,.09],r=[.94,.94,.93],a=[.13,.135,.155],c=[.2,.21,.24],l=[.09,.095,.11],o=[.055,.075,.115],h=[.5,.51,.54],f=[.11,.115,.13],p=[.69,.71,.74],d=[.79,.81,.85],m=[.34,.36,.39],u=[.1,.22,.45],b=[.18,.16,.44],g=[.93,.42,.14],v=[.95,.78,.12],_=[.55,.11,.33],x=[.83,.66,.24],S=[.05,.31,.65],E=[.02,.64,.9],y=[.27,.73,.24],w=[.93,.94,.96],C=[.83,.11,.14],T=[.09,.1,.12],M=[.95,.96,.97],D=[.08,.19,.39],P=[.93,.42,.14],A=[.66,.68,.72],U=(H,X,ae,Z)=>{let ee=[];ee.push([H-.08,X[0]-.06]);for(let be of X)ee.push([H,be]);let z=.33;for(let be of[22,48,72]){let Se=be*Math.PI/180;ee.push([H-z+z*Math.cos(Se),ae+z*Math.sin(Se)])}return ee.push([H-z,ae+z],[H*.42,Z-.025]),[...ee,[0,Z],...ee.slice().reverse().map(([be,Se])=>[-be,Se])]},k=[.94,1.24,1.32,1.58,1.66,1.78,1.85,2.58,2.64,2.8,2.92,3,3.08],N=U(1.42,k,3.08,3.52),G=U(1.33,[.9,1.18,1.56,1.74,2.62,2.84,2.96,3.02],3.02,3.44),O=()=>{let H=[],X=[],ae=[],Z=[],ee=new ze,z=(F,L,$,fe,ce,we,Ce)=>{let me=L[0]-F[0],_e=L[1]-F[1],De=L[2]-F[2],J=$[0]-F[0],Ae=$[1]-F[1],xe=$[2]-F[2],Ne=_e*xe-De*Ae,Fe=De*J-me*xe,Ue=me*Ae-_e*J;Ce&&Ne*Ce[0]+Fe*Ce[1]+Ue*Ce[2]<0&&([L,$]=[$,L]),H.push(...F,...L,...$),ee.setRGB(fe[0],fe[1],fe[2],Ut);for(let Ye=0;Ye<3;Ye++)X.push(ee.r,ee.g,ee.b),ae.push(ce),Z.push(we)},be=(F,L,$,fe,ce,we,Ce,me)=>{z(F,L,$,ce,we,Ce,me),z(F,$,fe,ce,we,Ce,me)},Se=(F,L,$=0,fe=0)=>{F.index&&(F=F.toNonIndexed());let ce=F.attributes.position.array;ee.setRGB(L[0],L[1],L[2],Ut);for(let we=0;we<ce.length;we+=3)H.push(ce[we],ce[we+1],ce[we+2]),X.push(ee.r,ee.g,ee.b),ae.push($),Z.push(fe)};return{tri:z,quad:be,geo:Se,box:(F,L,$,fe,ce,we,Ce,me=0,_e=0,De=0)=>{let J=new $t(F,L,$);De&&J.rotateZ(De),J.translate(fe,ce,we),Se(J,Ce,me,_e)},cyl:(F,L,$,fe,ce,we,Ce,me,_e=0,De=0,J="y",Ae=0)=>{let xe=new Qt(L,F,$,fe);J==="x"?xe.rotateZ(Math.PI*.5):J==="z"&&xe.rotateX(Math.PI*.5),Ae&&xe.rotateZ(Ae),xe.translate(ce,we,Ce),Se(xe,me,_e,De)},rod:(F,L,$,fe,ce,we,Ce,me,_e=1)=>{let De=fe-F,J=ce-L,Ae=we-$,xe=Math.hypot(De,J,Ae);if(xe<1e-4)return;let Ne=new Qt(Ce,Ce,xe,6),Fe=new mn().setFromUnitVectors(new V(0,1,0),new V(De/xe,J/xe,Ae/xe));Ne.applyMatrix4(new et().makeRotationFromQuaternion(Fe)),Ne.translate((F+fe)*.5,(L+ce)*.5,($+we)*.5),Se(Ne,me,0,_e)},capLoop:(F,L,$,fe)=>{for(let ce=0;ce<F.length;ce++){let we=F[ce],Ce=F[(ce+1)%F.length],[me,_e,De]=fe((we[1]+Ce[1])*.5,(we[0]+Ce[0])*.5);z([L,2.1,0],[L,we[1],we[0]],[L,Ce[1],Ce[0]],me,_e,De,[$,0,0])}},build:()=>{let F=new nt;return F.setAttribute("position",new He(H,3)),F.setAttribute("color",new He(X,3)),F.setAttribute("aLight",new He(ae,1)),F.setAttribute("aMat",new He(Z,1)),F.computeVertexNormals(),F}}},W=(H,X,ae=[-1.06,1.06],Z=.43,ee=.96,z=!1)=>{for(let be of X){let Se=ae.length>2?3.65:2.65;H.box(.76,.24,2.08,be,.66,0,f);for(let Re of[-1,1])H.cyl(.24,.24,.22,8,be,.68,Re*.86,l,0,0,"y"),H.box(Se,.16,.14,be,.46,Re*ee,[.11,.115,.135]),H.box(Se*.64,.14,.15,be,.6,Re*ee,[.13,.135,.16]),H.rod(be-.56,.54,Re*(ee+.08),be+.56,.62,Re*(ee+.08),.038,m,1),z&&(H.box(.86,.1,.12,be,.34,Re*(ee+.14),v,0,0),H.box(.32,.07,.24,be,.28,Re*(ee+.22),d,0,1));for(let Re of ae){H.cyl(.085,.085,1.66,6,be+Re,Z-.08,0,m,0,1,"z");for(let re of[-1,1])H.cyl(Z,Z,.12,12,be+Re,Z-.08,re*.74,[.22,.22,.24],0,1,"z"),H.cyl(Z*.68,Z*.68,.14,10,be+Re,Z-.08,re*.74,[.34,.35,.38],0,1,"z"),H.box(.26,.24,.18,be+Re,Z-.06,re*(ee+.03),[.18,.19,.22],0,1),H.cyl(.08,.08,.2,6,be+Re,Z+.12,re*ee,[.28,.3,.34],0,1,"y")}}},j=(H,X,ae,Z,ee,z,be,Se=3)=>{let Re=ae*.5,re=Z*.5,Le=Math.min(.68,ae*.18),Ie=Math.min(.24,Z*.16),ve=ee,F=ee+z,L=[[-Re,-re],[Re,-re],[Re,re],[-Re,re]],$=[[-Re+Le,-re+Ie],[Re-Le,-re+Ie],[Re-Le,re-Ie],[-Re+Le,re-Ie]];for(let ce=0;ce<4;ce++){let we=(ce+1)%4,Ce=L[ce],me=L[we],_e=$[we],De=$[ce],J=[Ce[0]+me[0]>0?1:Ce[0]+me[0]<0?-1:0,.35,Ce[1]+me[1]>0?1:Ce[1]+me[1]<0?-1:0];H.quad([X+Ce[0],ve,Ce[1]],[X+me[0],ve,me[1]],[X+_e[0],F,_e[1]],[X+De[0],F,De[1]],be,0,1,J)}H.quad([X+$[0][0],F,$[0][1]],[X+$[1][0],F,$[1][1]],[X+$[2][0],F,$[2][1]],[X+$[3][0],F,$[3][1]],be,0,1,[0,1,0]);let fe=ae-Le*2.2;if(fe>1.2){H.box(fe*.92,.035,(re-Ie)*1.48,X,F+.015,0,c,0,1);let ce=Math.max(2,Math.min(Se,Math.floor(fe/1.4)));for(let we=0;we<ce;we++){let Ce=X-fe*.36+(ce>1?we/(ce-1)*fe*.72:0);H.cyl(.36,.38,.05,10,Ce,F+.03,0,a,0,1,"y"),H.cyl(.11,.11,.065,6,Ce,F+.035,0,d,0,1,"y")}}for(let ce of[-1,1])H.box(ae*.86,.04,.06,X,ve+.02,ce*(re+.02),m,0,1)},q=(H,X,ae,Z,ee={})=>{let{winY0:z=1.78,winY1:be=2.66,frameCol:Se=l,sillCol:Re=d,fluted:re=!1,roofY:Le=3.52,carHalfL:Ie=9.8}=ee;for(let ve of[-1,1]){let F=ve*(X+.016);for(let[L,$]of ae){let fe=$-L,ce=(L+$)*.5,we=be-z,Ce=(z+be)*.5;H.box(fe+.06,.045,.036,ce,be+.01,F,Se),H.box(fe+.08,.052,.042,ce,z-.012,F,Re,0,1),H.box(.042,we+.04,.036,L,Ce,F,Se),H.box(.042,we+.04,.036,$,Ce,F,Se),fe>1.35&&H.box(.036,we,.032,ce,Ce,F,Se)}for(let L of Z)H.box(.032,1.84,.032,L,1.86,F,l),H.box(1.3,.055,.055,L,2.83,ve*(X+.026),d,0,1),H.box(1.26,.075,.14,L,.9,ve*(X-.02),m,0,1),H.box(.04,.52,.04,L-.66,1.48,ve*(X+.028),d,0,1);if(re)for(let L of[1.04,1.14,1.22,2.86,2.95])H.box(Ie*1.92,.024,.026,0,L,ve*(X+.012),n,0,1)}H.box(Ie*1.88,.04,.09,0,Le+.02,.72,m,0,1)},Q=(H,X,ae=3.54,Z=5.3)=>{for(let z of[-.46,.46])for(let be of[X-.56,X+.56])H.cyl(.075,.065,.2,8,be,ae+.09,z,[.84,.8,.74],0,0,"y"),H.cyl(.095,.095,.03,8,be,ae+.12,z,[.9,.87,.82],0,0,"y");H.box(1.48,.075,1.06,X,ae+.2,0,a,0,1);let ee=(ae+.24+Z)*.5;for(let z of[-.3,.3])H.rod(X-.46,ae+.24,z,X+.86,ee,z*.65,.034,m,1),H.rod(X+.86,ee,z*.65,X-.08,Z,z*.35,.028,d,1);H.box(.14,.055,1.56,X-.08,Z+.025,0,[.26,.27,.3],0,1);for(let z of[-1,1])H.rod(X-.08,Z+.025,z*.78,X-.08,Z-.14,z*.98,.022,g,0)},K=(H,X=8.4)=>{H.box(X*2,.34,2.38,0,.78,0,f);for(let ae of[-3.4,-2.5])H.cyl(.18,.18,1.65,8,ae,.56,.35,m,0,1,"z");H.box(2.65,.44,1.98,.45,.52,0,[.16,.17,.19],0,1);for(let ae=-.65;ae<=1.55;ae+=.22)for(let Z of[-1,1])H.box(.05,.36,.04,ae,.52,Z*1.01,m,0,1);H.box(1.95,.4,1.88,3.35,.54,0,[.14,.15,.17])},le=(H,X,ae,Z)=>{for(let[ee,z,be]of ae)for(let Se=0;Se<X.length;Se++){let Re=X[Se],re=X[(Se+1)%X.length],Le=(Re[1]+re[1])*.5,Ie=(Re[0]+re[0])*.5,[ve,F,L]=Re[1]===re[1]&&Re[1]<.96?[f,0,0]:Z(be,Le,Ie);H.quad([ee,Re[1],Re[0]],[z,Re[1],Re[0]],[z,re[1],re[0]],[ee,re[1],re[0]],ve,F,L,[0,Le-2.2,Ie])}},ye=(H,X,ae,Z,ee,z,be,Se,Re)=>{let re=[0,.36,.72,1].map(ve=>X.map(([F,L])=>{let $=Math.max(0,Math.min(1,(L-.88)/2.64)),fe=Math.pow(ve,1.35),ce=F*(1-(1-z)*fe*(.68+.32*$)),we=L+.06*ve*(1-$)-be*fe*($*$),Ce=ae+Z*ve-ee*ve*Math.pow($,1.28);return[ce,we,Ce]}));for(let ve=0;ve<re.length-1;ve++){let F=re[ve],L=re[ve+1];for(let $=0;$<F.length;$++){let fe=F[$],ce=F[($+1)%F.length],we=L[$],Ce=L[($+1)%L.length],me=(fe[1]+ce[1]+we[1]+Ce[1])*.25,_e=(fe[0]+ce[0]+we[0]+Ce[0])*.25,[De,J,Ae]=Se(me,_e,ve);H.quad([fe[2],fe[1],fe[0]],[we[2],we[1],we[0]],[Ce[2],Ce[1],Ce[0]],[ce[2],ce[1],ce[0]],De,J,Ae,[.42,me-2.1,_e])}}let Le=re[re.length-1],Ie=ae+Z-ee*.48;for(let ve=0;ve<Le.length;ve++){let F=Le[ve],L=Le[(ve+1)%Le.length],$=(F[1]+L[1])*.5,fe=(F[0]+L[0])*.5,[ce,we,Ce]=Re($,fe);H.tri([Ie,2.02,0],[F[2],F[1],F[0]],[L[2],L[1],L[0]],ce,we,Ce,[1,.28,0])}},he=()=>{let H=O(),X=6,ae=(z,be)=>[[z,1.02],[z,be-.28],[z*.84,be-.08],[z*.45,be],[0,be+.02],[-z*.45,be],[-z*.84,be-.08],[-z,be-.28],[-z,1.02]],Z=ae(1.04,3.16),ee=ae(.95,3.07);for(let z=0;z<X*2;z++){let be=-.5+z/(X*2),Se=-.5+(z+1)/(X*2),Re=z%2===0?Z:ee,re=z%2===0?ee:Z,Le=z%2===0?[.12,.125,.145]:[.075,.08,.095];for(let Ie=0;Ie<Re.length-1;Ie++){let ve=Re[Ie],F=Re[Ie+1],L=re[Ie],$=re[Ie+1];H.quad([be,ve[1],ve[0]],[Se,L[1],L[0]],[Se,$[1],$[0]],[be,F[1],F[0]],Le,0,0,[0,(ve[1]+F[1])*.5-2,(ve[0]+F[0])*.5])}}for(let z of[-.46,.46])H.box(.08,2.22,2.14,z,2.12,0,m,0,1);H.box(1,.2,.28,0,.84,0,a,0,1),H.box(.32,.28,.42,0,.84,0,m,0,1);for(let z of[-1,1])H.rod(-.48,1.06,z*.52,0,.72,z*.62,.032,l,0),H.rod(0,.72,z*.62,.48,1.06,z*.52,.032,l,0);return H.build()},ue=()=>{let H=O();H.box(1,.24,.34,0,.86,0,[.16,.17,.19],0,1),H.box(.42,.34,.48,0,.86,0,m,0,1);for(let X of[-1,1])H.cyl(.09,.09,1,8,0,.96,X*.78,a,0,1,"x"),H.cyl(.18,.18,.08,10,-.05,.96,X*.78,m,0,1,"x"),H.cyl(.18,.18,.08,10,.05,.96,X*.78,m,0,1,"x"),H.rod(-.48,.88,X*.36,0,.54,X*.44,.036,l,0),H.rod(0,.54,X*.44,.48,.88,X*.36,.036,l,0),H.rod(-.48,1.48,X*.66,0,1.32,X*.66,.022,v,0),H.rod(0,1.32,X*.66,.48,1.48,X*.66,.022,v,0);return H.box(.96,.07,1.12,0,1.12,0,m,0,1),H.build()},R=()=>{let H=O(),X=U(1.38,[1.04,1.38,1.54,1.76,2.98,3.12],3.12,3.52);le(H,X,[[-6.55,-5.65,"door"],[-5.65,-2.85,"body"],[-2.85,.45,"rad"],[.45,5.65,"body"],[5.65,6.55,"door"]],(Z,ee)=>ee>3.12?[h,0,0]:ee<1.46?[u,0,0]:ee<1.72?[g,0,0]:Z==="rad"&&ee>2.14&&ee<2.96?[c,0,1]:Z==="door"&&ee>1.84&&ee<2.86?[o,4,2]:[r,0,0]),j(H,-1.15,5.2,2.02,3.5,.28,c,3);for(let Z=-2.75;Z<=.35;Z+=.34)for(let ee of[-1,1])H.box(.1,.78,.055,Z,2.54,ee*1.4,a,0,1);for(let Z of[-1,1]){for(let ee of[-4.4,-3.2,1.2,2.4,3.6,4.8])H.box(.03,1.24,.025,ee,2.38,Z*1.39,m);for(let ee of[-6.1,6.1])H.box(.96,.05,.04,ee,2.88,Z*1.4,l),H.box(.96,.05,.04,ee,1.82,Z*1.4,d,0,1),H.box(.05,.88,.05,ee-.5,1.98,Z*1.41,v),H.box(.66,.08,.16,ee,.72,Z*1.36,m,0,1)}H.cyl(.32,.28,.38,10,2.85,3.68,0,a,0,1,"y"),H.box(1.18,.22,1.02,2.85,3.58,0,c,0,1);for(let Z of[-4.9,4.9])for(let ee of[-.18,0,.18])H.cyl(.04,.08,.36,6,Z,3.64,ee,d,0,1,"x");for(let Z of[1,-1]){let ee=Z>0,z=(re,Le,Ie,ve,F,L,$)=>{for(let fe of[-1,1])H.quad([re,F,fe*Ie],[Le,F,fe*ve],[Le,L,fe*ve],[re,L,fe*Ie],$,0,0,[0,0,fe]);H.quad([Le,F,-ve],[Le,F,ve],[Le,L,ve],[Le,L,-ve],$,0,0,[Z,0,0])};z(Z*6.55,Z*8.82,1.38,1.12,1.04,1.46,u),z(Z*6.55,Z*8.82,1.38,1.12,1.46,1.72,g),z(Z*6.55,Z*8.82,1.38,1.12,1.72,2.26,r),H.quad([Z*6.55,2.26,-1.38],[Z*8.82,2.26,-1.12],[Z*8.82,2.26,1.12],[Z*6.55,2.26,1.38],r,0,0,[0,1,0]);let be=Z*6.55,Se=Z*8.16,Re=Z*7.64;H.quad([be,2.26,-1.36],[Se,2.26,-1.22],[Re,3.16,-1.14],[be,3.16,-1.34],r,0,0,[0,0,-1]),H.quad([be,2.26,1.36],[Se,2.26,1.22],[Re,3.16,1.14],[be,3.16,1.34],r,0,0,[0,0,1]),H.quad([be,3.16,-1.34],[Re,3.16,-1.14],[Re,3.16,1.14],[be,3.16,1.34],h,0,0,[0,1,0]),H.quad([Se,2.28,-1.12],[Se,2.28,1.12],[Re,3.08,1.05],[Re,3.08,-1.05],o,4,2,[Z,.35,0]),H.box(.09,.84,.11,Z*7.92,2.68,0,a,0,0,Z*.52),H.box(.24,.08,2.22,Z*7.72,3.16,0,c,0,1);for(let re of[-.52,.52])H.rod(Z*8.06,2.34,re,Z*7.82,2.86,re+.14,.018,a,0);H.box(.14,.22,.54,Z*7.72,3.26,0,c,0,1),H.box(.1,.14,.42,Z*7.78,3.26,0,ee?[1,.96,.82]:[.5,.1,.1],ee?1:0,2);for(let re of[-.72,.72])H.box(.12,.24,.4,Z*8.8,1.56,re,d,0,1),H.box(.1,.16,.32,Z*8.85,1.56,re,ee?[1,.97,.88]:[.92,.08,.06],ee?1:2,2);H.box(.46,.5,2.48,Z*8.76,.66,0,u,0,0,Z*.26),H.box(.32,.16,2.52,Z*8.76,.98,0,v,0,0),ee&&H.box(.44,.22,.34,Z*8.98,.84,0,a,0,1);for(let re of[-1.14,1.14])H.cyl(.032,.032,1.18,6,Z*8.82,1.6,re,v,0,0,"y"),H.rod(Z*8.82,2.16,re,Z*7.9,2.16,re*1.06,.028,v,0)}H.box(16.8,.46,2.46,0,.8,0,f),H.box(4.8,.56,2.18,0,.52,0,[.14,.15,.17]);for(let Z of[-1,1])H.cyl(.19,.19,2.2,8,2.6,.62,Z*1.06,m,0,1,"x");return W(H,[-5.6,5.6],[-1.32,0,1.32],.46,1),H.build()},Y=()=>{let H=O(),X=U(1.06,[1.14,1.48,1.72,2.94,3.06],3.06,3.38);le(H,X,[[-7.8,-4.55,"rad"],[-4.55,3.85,"body"]],(ee,z)=>z>3.06?[h,0,0]:z<1.48?[u,0,0]:z<1.72?[g,0,0]:ee==="rad"&&z>2.08&&z<2.86?[c,0,1]:[r,0,0]),H.capLoop(X,-7.8,-1,ee=>ee<1.48?[u,0,0]:ee<1.72?[g,0,0]:[r,0,0]),H.box(16.4,.24,2.66,0,1.04,0,u,0,0);for(let ee of[-1,1]){H.cyl(.028,.028,11.4,6,-1.95,2.04,ee*1.28,v,0,0,"x"),H.cyl(.024,.024,11.4,6,-1.95,1.56,ee*1.28,v,0,0,"x");for(let z=-7.4;z<=3.6;z+=1.8)H.cyl(.026,.026,.98,6,z,1.56,ee*1.28,v,0,0,"y");for(let z=-7.3;z<=-4.7;z+=.38)H.box(.1,.76,.055,z,2.48,ee*1.08,a,0,1);for(let z=-3.8;z<=3;z+=1.15)H.box(.03,1.2,.03,z,2.34,ee*1.07,m)}j(H,-6.1,3,1.88,3.36,.2,c,2),H.cyl(.28,.24,.4,10,1.4,3.54,0,a,0,1,"y");let Z=U(1.34,[1.14,1.48,1.72,3.04],3.04,3.44);le(H,Z,[[3.85,6.2,"cab"]],(ee,z)=>z>3.04?[h,0,0]:z<1.48?[u,0,0]:z<1.72?[g,0,0]:[r,0,0]),H.capLoop(Z,3.85,-1,()=>[r,0,0]);for(let ee of[-1,1])H.box(1.42,.68,.05,5.15,2.48,ee*1.35,o,4,2),H.box(1.48,.045,.06,5.15,2.84,ee*1.36,l),H.box(1.48,.045,.06,5.15,2.12,ee*1.36,d,0,1);ye(H,Z,6.2,2.25,1.35,.78,.56,ee=>ee>2.95?[h,0,0]:ee<1.48?[u,0,0]:ee<1.72?[g,0,0]:[r,0,0],(ee,z)=>ee>2.14&&ee<2.96&&Math.abs(z)<.98?[o,4,2]:ee<1.48?[u,0,0]:ee<1.72?[g,0,0]:[r,0,0]),H.box(.12,.2,.48,7.12,3.14,0,c,0,1),H.box(.1,.15,.4,7.16,3.14,0,[1,.96,.84],1,2);for(let ee of[-.66,.66])H.box(.12,.22,.36,8.38,1.56,ee,d,0,1),H.box(.1,.16,.3,8.42,1.56,ee,[1,.97,.88],1,2),H.box(.08,.16,.26,-7.84,1.52,ee,[.92,.08,.06],2,2);return H.box(.42,.48,2.42,8.38,.66,0,u,0,0,.26),H.box(.46,.22,.34,8.62,.84,0,a,0,1),H.box(15.6,.44,2.38,0,.78,0,f),H.box(4.2,.52,2.04,-.4,.54,0,[.14,.15,.17]),W(H,[-5.2,5.2],[-1.26,0,1.26],.45,.98),H.build()},te=(H="ssng",X=!1)=>{let ae=O(),Z=H==="ssng"||H==="panoramic"||H==="pembangkit",ee=Z?n:r,z=Z?1:0,be=[],Se=()=>{let re=[];if(re.push([-9.9,-8.95,"end"],[-8.95,-7.95,"d"],[-7.95,-7.45,"end"]),H==="pembangkit")re.push([-7.45,-4.4,"louv"],[-4.4,-3.5,"p"],[-3.5,-.4,"louv"],[-.4,.5,"p"],[.5,3.6,"louv"],[3.6,4.5,"p"],[4.5,7.45,"louv"]);else if(H==="panoramic"){re.push([-7.45,7.45,"pano"]);for(let Le=0;Le<6;Le++)be.push([-7.35+Le*2.45,-7.35+Le*2.45+2.3])}else for(let Le=0;Le<7;Le++){let Ie=-7.45+Le*2.13;re.push([Ie,Ie+.34,"p"],[Ie+.34,Ie+1.84,"w"],[Ie+1.84,Ie+2.13,"p"]),be.push([Ie+.34,Ie+1.84])}return re.push([7.45,7.95,"end"],[7.95,8.95,"d"],[8.95,9.9,"end"]),re},Re=(re,Le,Ie)=>{if(H==="panoramic"&&Le>3.12&&Math.abs(Ie)<.96)return[o,4,2];if(Le>3.08)return[h,0,0];if(Z){if(Le<1.24)return[t,0,1];if(H==="panoramic"){if(Le<1.48)return[b,0,0];if(Le<1.62)return[x,0,0];if(re==="pano"&&Le>1.66&&Le<2.92)return[o,4,2];if(Le>2.92)return[b,0,0]}else{if(Le<1.38)return[b,0,0];if(Le<1.54)return[g,0,0];if(re==="louv"&&Le>1.76&&Le<2.74)return[c,0,1];if(re==="w"&&Le>1.78&&Le<2.68)return[o,4,2];if(re==="p"&&Le>1.78&&Le<2.68)return[_,0,0];if(Le>2.92)return[_,0,0]}return re==="d"&&Le<2.78?Le>1.86&&Le<2.58?[o,4,2]:[t,0,1]:[ee,0,z]}else return Le<1.36?[u,0,0]:Le<1.58?[g,0,0]:Le>2.92?[u,0,0]:re==="w"&&Le>1.78&&Le<2.66?[o,4,2]:re==="d"&&Le<2.78?Le>1.86&&Le<2.58?[o,4,2]:[r,0,0]:[r,0,0]};if(le(ae,N,Se(),Re),ae.capLoop(N,-9.9,-1,()=>[ee,0,z]),ae.capLoop(N,9.9,1,()=>[ee,0,z]),q(ae,1.42,be,[-8.45,8.45],{winY0:H==="panoramic"?1.66:1.78,winY1:H==="panoramic"?2.92:2.68,frameCol:H==="panoramic"?x:l,sillCol:H==="panoramic"?x:d,fluted:Z,carHalfL:9.8}),X){for(let re of[-.74,.74])ae.box(.08,.22,.3,9.93,1.5,re,d,0,1),ae.box(.08,.16,.22,9.96,1.5,re,[.94,.08,.06],2,2);ae.box(.32,.2,.3,10.08,.84,0,a,0,1)}if(H==="pembangkit"){j(ae,0,14.2,1.98,3.5,.26,c,4);for(let re of[-4.2,2.6])ae.cyl(.28,.24,.34,10,re,3.84,0,a,0,1,"y");for(let re=-7.2;re<=7.2;re+=.48)for(let Le of[-1,1])ae.box(.08,.92,.045,re,2.25,Le*(1.42+.018),a,0,1)}else if(H==="panoramic"){for(let re=-6.8;re<=6.8;re+=1.7)ae.box(.14,.08,2.04,re,3.53,0,b,0,0);for(let re of[-1,1])ae.box(14.8,.09,.12,0,3.5,re*.96,x,0,1);for(let re of[-8.4,8.4])j(ae,re,2.4,1.7,3.5,.22,p,2)}else if(Z)j(ae,0,14,1.98,3.5,.25,p,4);else for(let re of[-4.6,4.6])j(ae,re,3.8,1.88,3.5,.26,p,2);return K(ae,8.6),W(ae,[-6.8,6.8]),ae.build()},pe=H=>{let X=[],ae=[],Z=(be,Se,Re)=>{X.push([be,Se,Re]),Re==="w"&&ae.push([be,Se])},ee=(be,Se)=>{let Re=(Se-be-.6)/2;Z(be,be+.2,"p"),Z(be+.2,be+.2+Re,"w"),Z(be+.2+Re,be+.4+Re,"p"),Z(be+.4+Re,Se-.2,"w"),Z(Se-.2,Se,"p")},z=be=>{Z(be-.65,be-.6,"g"),Z(be-.6,be+.6,"d"),Z(be+.6,be+.65,"g")};return H?Z(-10,-7.55,"p"):(Z(-10,-9.65,"p"),Z(-9.65,-8.75,"w"),Z(-8.75,-7.55,"p")),z(-6.9),ee(-6.25,-2.95),z(-2.3),ee(-1.65,1.65),z(2.3),ee(2.95,6.25),z(6.9),H?(Z(7.55,8.05,"p"),Z(8.05,9.05,"w"),Z(9.05,9.6,"p")):Z(7.55,10,"p"),{S:X,winSpans:ae}},Me=(H,X,ae,Z)=>{let ee=O(),z=H==="cli125",be=H==="tm6000",Se=z?A:e,Re=z?[.76,.78,.8]:t,re=(ve,F)=>{if(F>3.08)return[h,0,0];if(ve==="g"&&F<2.8)return[a,0,0];if(z)return F<1.24?[c,0,0]:F<1.56?[s,0,0]:F<1.68?[r,0,0]:F>2.92&&F<3.04?[s,0,0]:ve==="w"&&F>1.78&&F<2.64?[o,4,2]:ve==="d"&&F<2.8?F>1.85&&F<2.58?[o,4,2]:[Re,0,1]:ve==="p"&&F>1.72&&F<2.86?[[.86,.88,.9],0,1]:[Se,0,1];let L=F<1.24?e:F<1.32?a:F<1.58?s:F<1.66?r:F>2.92&&F<3?s:null;return L?[L,0,L===e?1:0]:ve==="w"&&F>1.78&&F<2.64?[o,4,2]:ve==="d"&&F<2.8?F>1.85&&F<2.58?[o,4,2]:[Re,0,1]:[Se,0,1]},{S:Le,winSpans:Ie}=pe(X);if(X?!z&&!be&&(Le[Le.length-1][1]=10):Le[Le.length-1][1]=10,le(ee,N,Le,re),ee.capLoop(N,-10,-1,()=>[Se,0,1]),q(ee,1.42,Ie,[-6.9,-2.3,2.3,6.9],{winY0:1.78,winY1:2.64,fluted:!z,carHalfL:9.8}),!X)ee.capLoop(N,10,1,()=>[Se,0,1]);else if(z){ye(ee,N,9.6,1.08,.62,.84,.24,ve=>ve>3.04?[h,0,0]:ve<1.26?[c,0,0]:ve<1.56?[s,0,0]:ve<1.68?[r,0,0]:[A,0,1],(ve,F)=>ve>1.78&&ve<2.86&&Math.abs(F)<1.18?[o,0,2]:ve<1.34?[c,0,0]:ve<1.62?[s,0,0]:[c,0,0]),ee.box(.06,.16,1.18,10.22,2.9,0,[1,.6,.14],3);for(let ve of[-.94,.94])ee.box(.1,.2,.48,10.52,1.5,ve,d,0,1),ee.box(.08,.14,.42,10.57,1.5,ve,ae?[.94,.08,.06]:[.98,.99,1],ae?2:1,2);ee.box(.4,.42,2.54,10.28,.62,0,c,0,0,.14),ee.box(.34,.18,.32,10.62,.82,0,a,0,1)}else if(be){ye(ee,N,9.6,.72,.34,.94,.14,ve=>ve>3.04?[h,0,0]:ve<1.24?[c,0,0]:ve<1.58?[s,0,0]:ve<1.66?[r,0,0]:[e,0,1],(ve,F)=>ve>1.84&&ve<2.78&&F>-1.16&&F<.32?[o,0,2]:ve>1.84&&ve<2.78&&F>.5&&F<1.12?[o,0,2]:ve<1.24?[c,0,0]:ve<1.58?[s,0,0]:ve<1.66?[r,0,0]:[e,0,1]),ee.box(.06,.16,.98,10.08,2.88,-.35,[.95,.56,.14],3);for(let ve of[-1.02,1.02])ee.box(.08,.16,.32,10.25,1.48,ve,ae?[.94,.08,.06]:[1,.97,.88],ae?2:1,2);ee.box(.36,.42,2.58,10.05,.62,0,s,0,0,.12),ee.box(.32,.18,.32,10.32,.82,0,a,0,1)}else{let ve=L=>L<1.24?[c,0,0]:L<1.32?[a,0,0]:L<1.58?[s,0,0]:L<1.66?[r,0,0]:L<1.78?[c,0,0]:L<2.8?[o,0,2]:[c,0,0];for(let L=0;L<k.length-1;L++){let $=k[L],fe=k[L+1],[ce,we,Ce]=ve(($+fe)*.5);ee.quad([10,$,-1.42],[10,$,1.42],[10,fe,1.42],[10,fe,-1.42],ce,we,Ce,[1,0,0])}let F=N.filter(([,L])=>L>=3.08);for(let L=0;L<F.length-1;L++)ee.tri([10,3.08,0],[10,F[L][1],F[L][0]],[10,F[L+1][1],F[L+1][0]],h,0,0,[1,0,0]);for(let L of[-.47,.47])ee.box(.05,1,.075,10.025,2.28,L,c);ee.box(.05,.15,1.15,10.025,2.88,0,[.92,.55,.14],3);for(let L of[-1.05,1.05])ee.box(.05,.16,.34,10.025,1.46,L,ae?[.75,.75,.7]:[1,.97,.88],ae?0:1,2);for(let L of[-.66,.66])ee.box(.05,.12,.22,10.025,1.46,L,ae?[.92,.08,.06]:[.35,.06,.05],ae?2:0,2);ee.box(.32,.42,2.6,9.92,.62,0,s,0,0,.14),ee.box(.32,.18,.3,10.16,.82,0,a,0,1)}if(K(ee,8.6),W(ee,[-7,7]),z)j(ee,-.4,14.6,1.98,3.5,.24,A,4);else{j(ee,0,4.6,1.92,3.5,.3,p,3);for(let ve of[-5.4,5.4])j(ee,ve,2.4,1.56,3.5,.2,h,2)}return Z&&Q(ee,5.6,3.54,5.3),ee.build()},se=(H,X,ae)=>{let Z=O(),ee=H?[[-9.9,-8.2,"p"],[-8.2,-5.6,"w"],[-5.6,-4.3,"d"],[-4.3,-2.5,"w"],[-2.5,-2.1,"p"],[-2.1,2.1,"w"],[2.1,2.5,"p"],[2.5,4.3,"w"],[4.3,5.6,"d"],[5.6,8.2,"w"],[8.2,9.2,"p"]]:[[-9.9,-8.2,"p"],[-8.2,-5.6,"w"],[-5.6,-4.3,"d"],[-4.3,4.3,"w"],[4.3,5.6,"d"],[5.6,8.2,"w"],[8.2,9.9,"p"]],z=ee.filter(Se=>Se[2]==="w").map(Se=>[Se[0],Se[1]]);if(le(Z,N,ee,(Se,Re)=>Re>3.08?[h,0,0]:Re<1.38?[D,0,0]:Re<1.62?[P,0,0]:Re>2.94?[D,0,0]:Se==="w"&&Re>1.8&&Re<2.66?[o,4,2]:Se==="d"&&Re<2.78?Re>1.86&&Re<2.58?[o,4,2]:[M,0,1]:[M,0,1]),Z.capLoop(N,-9.9,-1,()=>[M,0,1]),q(Z,1.42,z,[-4.95,4.95],{winY0:1.8,winY1:2.66,carHalfL:9.7}),!H)Z.capLoop(N,9.9,1,()=>[M,0,1]);else{ye(Z,N,9.2,1.55,.92,.78,.34,Se=>Se>3?[h,0,0]:Se<1.38?[D,0,0]:Se<1.62?[P,0,0]:[M,0,0],(Se,Re)=>Se>1.9&&Se<2.86&&Math.abs(Re)<1.06?[o,0,2]:Se<1.38?[D,0,0]:Se<1.62?[P,0,0]:[M,0,0]),Z.box(.08,.16,1.12,10.02,2.92,0,P,3);for(let Se of[-.88,.88])Z.box(.1,.16,.38,10.66,1.48,Se,X?[.95,.08,.06]:[1,.98,.9],X?2:1,2);Z.box(.44,.44,2.48,10.3,.62,0,D,0,0,.16)}return K(Z,8.6),j(Z,0,13.4,1.92,3.5,.25,p,4),W(Z,[-6.8,6.8]),ae&&Q(Z,4.8,3.54,5.26),Z.build()},Ee=(H,X,ae)=>{let Z=O(),{S:ee,winSpans:z}=pe(H);if(ee[0][0]=-9.95,H?ee[ee.length-1][1]=9.4:ee[ee.length-1][1]=9.95,le(Z,N,ee,(Se,Re)=>Re>3.08?[h,0,0]:Se==="g"&&Re<2.8?[a,0,0]:Re<1.42?[S,0,0]:Re<1.56?[E,0,0]:Re<1.62?[y,0,0]:Re>2.94?[S,0,0]:Se==="w"&&Re>1.78&&Re<2.66?[o,4,2]:Se==="d"&&Re<2.8?Re>1.86&&Re<2.58?[o,4,2]:[t,0,1]:[e,0,1]),Z.capLoop(N,-9.95,-1,()=>[e,0,1]),q(Z,1.42,z,[-6.9,-2.3,2.3,6.9],{winY0:1.78,winY1:2.66,fluted:!0,carHalfL:9.75}),!H)Z.capLoop(N,9.95,1,()=>[e,0,1]);else{ye(Z,N,9.4,1.15,.6,.84,.24,Se=>Se>3.02?[h,0,0]:Se<1.42?[S,0,0]:Se<1.58?[E,0,0]:[c,0,0],(Se,Re)=>Se>1.84&&Se<2.88&&Math.abs(Re)<1.14?[o,0,2]:Se<1.46?[S,0,0]:[c,0,0]),Z.box(.08,.16,1.15,10.12,2.96,0,E,3);for(let Se of[-.9,.9])Z.box(.1,.16,.42,10.46,1.52,Se,X?[.94,.08,.06]:[.96,.98,1],X?2:1,2);Z.box(.38,.44,2.52,10.18,.62,0,S,0,0,.14)}return K(Z,8.6),j(Z,0,5.4,1.9,3.5,.26,p,3),W(Z,[-6.8,6.8]),ae&&Q(Z,4.8,3.54,5.2),Z.build()},I=(H,X)=>{let ae=O(),Z=H?[[-8.92,-7.2,"p"],[-7.2,-5.9,"d"],[-5.9,-2.5,"w"],[-2.5,-1.2,"d"],[-1.2,1.2,"w"],[1.2,2.5,"d"],[2.5,5.9,"w"],[5.9,7.2,"d"],[7.2,8.3,"p"]]:[[-8.92,-7.2,"p"],[-7.2,-5.9,"d"],[-5.9,-2.5,"w"],[-2.5,-1.2,"d"],[-1.2,1.2,"w"],[1.2,2.5,"d"],[2.5,5.9,"w"],[5.9,7.2,"d"],[7.2,8.92,"p"]],ee=Z.filter(be=>be[2]==="w").map(be=>[be[0],be[1]]);if(le(ae,G,Z,(be,Se)=>Se>3.02?[h,0,0]:Se<1.54?[C,0,0]:Se>2.86?[C,0,0]:be==="w"&&Se>1.74&&Se<2.66?[o,4,2]:be==="d"&&Se<2.78?Se>1.82&&Se<2.6?[o,4,2]:[w,0,1]:be==="p"&&Se>1.54&&Se<2.86?[w,0,1]:Se>1.74&&Se<2.66?[T,0,0]:[w,0,1]),ae.capLoop(G,-8.92,-1,()=>[w,0,1]),q(ae,1.33,ee,[-6.55,-1.85,1.85,6.55],{winY0:1.74,winY1:2.66,roofY:3.44,carHalfL:8.7}),!H)ae.capLoop(G,8.92,1,()=>[w,0,1]);else{ye(ae,G,8.3,1.52,.94,.76,.34,be=>be>2.94?[C,0,0]:be<1.54?[C,0,0]:[T,0,0],(be,Se)=>be>1.82&&be<2.82&&Math.abs(Se)<1.02?[o,0,2]:be<1.54?[C,0,0]:[T,0,0]),ae.box(.08,.16,1.08,9.12,2.86,0,[1,.62,.14],3);for(let be of[-.82,.82])ae.box(.1,.14,.44,9.72,1.46,be,X?[.95,.08,.06]:[1,.98,.94],X?2:1,2);ae.box(.4,.42,2.38,9.38,.6,0,C,0,0,.18)}return K(ae,7.6),j(ae,0,12.2,1.76,3.42,.22,p,4),W(ae,[-5.8,5.8],[-.95,.95],.41,.92,!0),ae.build()},ne={cc206:{front:8.82,rear:8.82},cc203:{front:8.45,rear:7.8},kai:{front:9.9,rear:9.9},krlCab:{front:10.2,rear:10},krlMid:{front:10,rear:10},arsCab:{front:10.75,rear:9.9},arsMid:{front:9.9,rear:9.9},mrtCab:{front:10.55,rear:9.95},mrtMid:{front:9.95,rear:9.95},lrtCab:{front:9.82,rear:8.92},lrtMid:{front:8.92,rear:8.92},locoGap:.66,gangGap:.54};return{G:{gangway:he(),locoCoupler:ue(),head:Me("jr205",!0,!1,!1),tail:Me("jr205",!0,!0,!1),mid:Me("jr205",!1,!1,!1),midP:Me("jr205",!1,!1,!0),cliHead:Me("cli125",!0,!1,!1),cliTail:Me("cli125",!0,!0,!1),cliMid:Me("cli125",!1,!1,!1),cliMidP:Me("cli125",!1,!1,!0),tmHead:Me("tm6000",!0,!1,!1),tmTail:Me("tm6000",!0,!0,!1),tmMid:Me("tm6000",!1,!1,!1),tmMidP:Me("tm6000",!1,!1,!0),kaiLoco:R(),kaiLoco203:Y(),kaiMid:te("mild",!1),kaiTail:te("mild",!0),kaiSsngMid:te("ssng",!1),kaiSsngTail:te("ssng",!0),kaiPembangkit:te("pembangkit",!1),kaiPanoramic:te("panoramic",!1),arsHead:se(!0,!1,!1),arsTail:se(!0,!0,!1),arsMid:se(!1,!1,!1),arsMidP:se(!1,!1,!0),mrtHead:Ee(!0,!1,!1),mrtTail:Ee(!0,!0,!1),mrtMid:Ee(!1,!1,!1),mrtMidP:Ee(!1,!1,!0),lrtHead:I(!0,!1),lrtTail:I(!0,!0),lrtMid:I(!1,!1)},CAR_DIMS:ne}}var cu={};O1(cu,{colorize:()=>uy,fillAttr:()=>fy});function uy(i,e){i.attributes.uv&&i.deleteAttribute("uv");let t=i.attributes.position,n=new Float32Array(t.count*3),s=new ze;for(let r=0;r<t.count;r++){let a=e(t.getX(r),t.getY(r),t.getZ(r),r);s.setRGB(a[0],a[1],a[2],Ut),n[r*3]=s.r,n[r*3+1]=s.g,n[r*3+2]=s.b}return i.setAttribute("color",new $e(n,3)),i}function fy(i,e,t,n){let s=new Float32Array(i.attributes.position.count*t);for(let r=0;r<s.length;r+=t)s.set(n,r);i.setAttribute(e,new $e(s,t))}var dy={car:["car","hatch","suv","sedan","taxi","evMicro","mpvLux","pickup","vanCommuter","truck","boxvan","truckBak","ambulance","patwal","truckMixer","truckTank","truckFire","truckSampah","truckDump"],moto:["moto","motoOjol","motoPillion","motoMaxi","motoSport","motoCargo"],bajaj:["bajaj","bajajOrg"],angkot:["angkot","mikro"],bus:["bus","busCoach","busSingle","busDouble"]};function Op(i){let e=kp(cu),t=new en({vertexColors:!0});t.onBeforeCompile=s=>{s.vertexShader=`attribute float aPaint;
`+s.vertexShader.replace("#include <color_vertex>","vColor = vec4(color * mix(vec3(1.),instanceColor,aPaint),1.);")};let n=new Map;for(let s of Object.keys(e))s.startsWith("_")&&delete e[s];return{reset(){for(let s of n.values())s.count=0},draw(s,r){let a=dy[s.type],c=s.type==="car"&&s.i%8?a[s.i%7]:a[s.i%a.length],l=n.get(c);return l||(l=new Wt(e[c],t,128),l.count=0,l.frustumCulled=!1,l.castShadow=!0,i.add(l),n.set(c,l)),l.count>=l.instanceMatrix.count?!1:(l.setColorAt(l.count,s.color),l.setMatrixAt(l.count++,r),!0)},commit(){for(let s of n.values())Fn(s)}}}function zp(i){let{G:e}=Bp(),t=new en({vertexColors:!0}),n=[["head","mid","midP","tail"],["tmHead","tmMid","tmMidP","tmTail"],["cliHead","cliMid","cliMidP","cliTail"],["kaiLoco","kaiMid","kaiPanoramic","kaiTail"],["kaiLoco203","kaiSsngMid","kaiPembangkit","kaiSsngTail"],["arsHead","arsMid","arsMidP","arsTail"],["mrtHead","mrtMid","mrtMidP","mrtTail"],["lrtHead","lrtMid","lrtMid","lrtTail"]],s=new Map;return(r,a,c)=>{let o=n[r%n.length][a===0?0:a===c-1?3:a===2?2:1];if(!s.has(o)){let h=new Wt(e[o],t,256);h.count=0,h.frustumCulled=!1,h.castShadow=!0,i.add(h),s.set(o,h)}return s.get(o)}}function Hp(i){let e={uWallPBR:{},uTilePBR:{}},t=(c,l)=>{let o=new gn(c,l,l,Jt);return o.wrapS=o.wrapT=ds,o.colorSpace=Gn,o.generateMipmaps=!0,o.minFilter=Dn,o.magFilter=kt,o.anisotropy=Math.min(16,i.capabilities.getMaxAnisotropy()),o.needsUpdate=!0,o},n=(c,l)=>{let o=new Uint8Array(c*c*4);for(let h=0;h<c;h++)for(let f=0;f<c;f++){let[p,d,m,u]=l(f/c,h/c,f,h,c),b=(h*c+f)*4;o[b]=Math.max(0,Math.min(255,Math.round(p*255))),o[b+1]=Math.max(0,Math.min(255,Math.round(d*255))),o[b+2]=Math.max(0,Math.min(255,Math.round(m*255))),o[b+3]=Math.max(0,Math.min(255,Math.round(u*255)))}return t(o,c)},s=(c,l,o)=>{let h=(c%o+o)%o,f=(l%o+o)%o,p=Math.sin(h*127.1+f*311.7)*43758.5453;return p-Math.floor(p)},r=(c,l,o)=>{let h=c*o,f=l*o,p=Math.floor(h),d=Math.floor(f),m=h-p,u=f-d,b=m*m*(3-2*m),g=u*u*(3-2*u),v=s(p,d,o),_=s(p+1,d,o),x=s(p,d+1,o),S=s(p+1,d+1,o);return v+(_-v)*b+(x-v)*g+(v-_-x+S)*b*g},a=(c,l,o)=>r(c,l,o)*.5+r(c,l,o*2)*.28+r(c,l,o*4)*.14+r(c,l,o*8)*.08;return e.uWallPBR.value=n(512,(c,l)=>{let o=a(c,l,6),h=a(c*2+.3,l*2+.7,14),f=r(c,l,56)*.62+r(c,l,112)*.38,p=Math.min(Math.abs(l*4%1-.5),.5),d=Math.min(Math.abs((c*2+Math.floor(l*4)*.5)%1-.5),.5),m=p>.486||d>.492?1:0,u=c*4%1-.5,b=l*4%1-.5,g=Math.hypot(u,b)<.048?1:0,v=r(c,l*.25,24),_=Math.max(0,o*.52+h*.48-m*.28-g*.34),x=f*.74+h*.26,S=Math.max(.45,.84+.16*o-m*.2-g*.26-Math.max(0,.38-f)*.18-(1-v)*.06),E=Math.min(.98,.56+.34*(1-o)+.22*(f-.5)+m*.14+(1-v)*.08);return[_,x,S,E]}),e.uTilePBR.value=n(256,(c,l)=>{let o=Math.floor(c*10),h=Math.floor(l*8),f=c*10%1,p=l*8%1,d=.5+.5*Math.sin((f-.15)*Math.PI*2),m=Math.pow(p,.65),u=p<.09?1-p/.09:0,b=f<.07||f>.93?1:0,g=r(c,l,32),v=s(o,h,10)*.16,_=Math.max(0,(d*.48+m*.52)*(1-u*.55)*(1-b*.25)),x=r(c,l,64)*.6+g*.4,S=(.72+.28*m)*(1-u*.38)*(.88+.12*d)*(.9+v),E=.52+.34*(1-d*.5)+(g-.5)*.2+u*.2;return[_,x,S,E]}),e}var a0=`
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
`,Gp=`
float hash11(float p){ p = fract(p*0.1031); p *= p+33.33; p *= p+p; return fract(p); }
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash12(i),hash12(i+vec2(1,0)),u.x), mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*vnoise(p); p*=2.03; a*=0.5; } return s; }
float h21(vec2 p){return hash12(p);}
vec3 srgb(vec3 c){return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878);}
`;var Vp=`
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
`,Wp=`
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
`;var Gt={uHour:{value:7.68},uWet:{value:0},uWind:{value:1},uTime:{value:0},uNight:{value:0},uHScale:{value:1},uHorizon:{value:new ze("#d4ecfa")},uZenith:{value:new ze("#6aaee6")},uSunDir:{value:new V(.5,.6,-.4).normalize()},uSunCol:{value:new ze(1,1,1)},uSunAmt:{value:1}},lu=`uniform float uHour; uniform float uWet; uniform float uWind; uniform float uTime; uniform float uNight; uniform float uHScale; uniform vec3 uHorizon; uniform vec3 uZenith;
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uSunAmt;
`,py=`
vec3 skyReflect(vec3 N, out float fres){
  vec3 V = normalize(vWPos - cameraPosition);
  vec3 R = reflect(V, N);
  fres = pow(1.0 - clamp(dot(-V, N), 0.0, 1.0), 4.0);
  vec3 sky = mix(uHorizon, uZenith, clamp(R.y * 1.5 + 0.1, 0.0, 1.0));
  float glint = pow(max(dot(R, uSunDir), 0.0), 160.0) * uSunAmt;
  return sky + uSunCol * glint * 5.0;
}
`;function ws(i,{vHead:e="",vBegin:t="",vBody:n="",fHead:s="",color:r="",emissive:a="",surface:c="",uniforms:l={}}){i.onBeforeCompile=f=>{Object.assign(f.uniforms,Gt,l),f.vertexShader=`varying vec3 vWPos;
`+lu+e+`
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+t).replace("#include <project_vertex>",`#include <project_vertex>
vec4 wp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
wp = instanceMatrix * wp;
#endif
vWPos = (modelMatrix * wp).xyz;
`+n),f.fragmentShader=`varying vec3 vWPos;
`+lu+Gp+py+s+`
`+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+r).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+c).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+a)};let o=e+t+n+s+r+a+c,h=0;for(let f=0;f<o.length;f++)h=Math.imul(h,31)+o.charCodeAt(f)|0;return i.customProgramCacheKey=()=>"p"+h,i}var my=`
uniform sampler2D uWallPBR, uTilePBR;
`+a0+`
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
`;function hu(i,e,t,n,s=""){return ws(new In({roughness:.78}),{vHead:i,vBody:e,vBegin:s,fHead:t+my,color:n,emissive:"totalEmissiveRadiance += illumination(normalize(vFacadeN));",surface:"roughnessFactor = clamp(mix(rough,.28,winMask),.16,1.); metalnessFactor = clamp(metal + zinc*.15,0.,1.);"})}function qp(){let i=`flat varying vec4 vInfo; varying float vU; varying vec3 vFacadeN;
`;return hu("attribute vec4 aInfo; attribute float aU; "+i,"vInfo = aInfo; vU = aU; vFacadeN = normal;",i,`
    float id = 1. + vInfo.w * .197;
    float H = vInfo.z * 1.5;
    float roof = abs(vFacadeN.y) < .3 ? 0. : abs(vFacadeN.y) > .97 ? 1. : 2.;
    float style = vInfo.y;
    if (style >= 4.5) style = style < 5.5 ? 6. : style < 6.5 ? 6.1 + .08 * floor(hash11(id)*3.) : style < 7.5 ? 6.33 : 6.4;
    else if (style < .5) style = roofType(hash11(id)) + (hash11(id*7.)>.88 ? 1. : 0.);
    else if (style == 1.) style = 5.;
    diffuseColor.rgb = facade(id,H,vInfo.y,vec2(vU,vWPos.y/uHScale),vFacadeN,roof,style);`)}function Xp(){let i=`varying vec3 vFacadeN; flat varying vec4 vParcel; varying float vU;
`;return hu("attribute vec4 aParcel; attribute float aU; "+i,"vFacadeN=normal; vParcel=aParcel; vU=aU/32.;",i,`
      float style=vParcel.y/25.;
      float h=vParcel.w/128.;
      float roof=vParcel.z;
      diffuseColor.rgb=facade(vParcel.x+.1,h,0.,vec2(vU,vWPos.y/uHScale-1.17),vFacadeN,roof,style);
    `)}function jp(){let i=`varying vec3 vFacadeN; varying vec2 vWall; flat varying vec2 vBlock;
`;return hu(i,`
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
    }`)}function Yp(i,{amt:e=.12,scale:t=.08,big:n=.06,layer:s=0,grass:r=!1,plaza:a=!1}={}){let c=new en({color:i,polygonOffset:s>0,polygonOffsetFactor:-s,polygonOffsetUnits:-s*2});return ws(c,{color:`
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
`})}function Eo(i,e="#2a5d6e",t=1,n=1){let s=new en({color:e,polygonOffset:!0,polygonOffsetFactor:-i,polygonOffsetUnits:-i*2}),r=n===0;return ws(s,{vHead:r?"attribute vec3 aRd; varying vec3 vRd;":"",vBody:r?"vRd = aRd;":"",fHead:r?"varying vec3 vRd;":"",color:i===0?"":`
      float _wType = ${n.toFixed(1)};
      vec3 vWRoad = ${r?"vec3(2.*vRd.z,0.,0.)":"vec3(0.)"};
      vec2 vWRoad2 = ${r?"vec2(0.,1.)":"vec2(0.)"};
      vec2 vWUv = ${r?"vec2(vRd.x, .5 + vRd.y/(2.*vRd.z))":"vWPos.xz"};
      ${Wp}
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
`})}function es(i,e,t){let n=new en({color:i,polygonOffset:!0,polygonOffsetFactor:-t,polygonOffsetUnits:-t*2}),s={minor:"diffuseColor.rgb *= 0.9 + 0.2 * fbm(vWPos.xz * 0.5);",flyover:`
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
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.82), paint * .75);
      }`,major:`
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
    float a = vRd.x, ac = ${e==="dualRail"?"abs(abs(vRd.y)-2.05)":"abs(vRd.y)"};
    diffuseColor.rgb *= 0.8 + 0.4 * h21(floor(vWPos.xz * 3.0));
    float sleeper = step(fract(a / 0.65), 0.4) * step(ac, 1.35);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.33, .26, .2), sleeper);
    float rails = step(abs(ac - .72), .16);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.78, .8, .83), rails);
  }`}[e==="dualRail"?"rail":e];if(e==="minor")return ws(n,{color:s});let r=e==="major",a="varying vec3 vRd;"+(r?"varying float vPaint;":"");return ws(n,{vHead:"attribute vec3 aRd;"+(r?"attribute float aPaint;":"")+a,vBody:"vRd = aRd;"+(r?"vPaint = aPaint;":""),fHead:a,color:s})}function Kp(){let i=new Kt({uniforms:Gt,side:bn,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:`varying vec3 vDir;
void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:lu+`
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
}`}),e=new Mt(new qs(1,32,16),i);return e.renderOrder=-10,e.frustumCulled=!1,e}var To={uSurf:{value:null},uSurfXf:{value:new Dt(0,0,1,1)},uSurfOn:{value:0}},gy=`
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
`;function o0(i,e,t,n=0){let s=new In({color:e,polygonOffset:n>0,polygonOffsetFactor:-n,polygonOffsetUnits:-n*2}),r=t==="land"?`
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
  }`;return ws(s,{fHead:Vp+gy,color:r,surface:"roughnessFactor=clamp(groundRoughness-.32*uWet,.31,.98);",uniforms:{...i,...To}})}function Jp(i){let e=ws(new In({vertexColors:!0,side:Ln,map:i,alphaTest:.35,roughness:1}),{vHead:"attribute vec3 aWind; varying float leafU;",vBody:"leafU = uv.x;",fHead:"varying float leafU;",vBegin:`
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
    `}),t=e.onBeforeCompile;return e.onBeforeCompile=n=>{t(n),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>","if (leafU >= 0.) diffuseColor *= texture2D(map,vMapUv);").replace("#include <normal_fragment_maps>","normal = normalize(vNormal);").replace("#include <alphatest_fragment>","if (diffuseColor.a < .46-clamp(fwidth(leafU)*51.2,0.,.14)) discard;")},e}function Zp(){return ws(new In({vertexColors:!0,side:Ln,roughness:.7}),{vHead:"attribute float aRole; varying float vRole;",vBody:"vRole = aRole;",fHead:`varying float vRole;
`+a0.slice(0,a0.indexOf("void bldMacroBands")),color:`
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
    `})}var $p={uniforms:{tDiffuse:{value:null},uRes:{value:new Pe(1,1)},uFocus:{value:.51},uBand:{value:.18},uMaxPx:{value:10.5},uTopH:{value:.17},uAmt:{value:1}},vertexShader:`varying vec2 vUv;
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
}`};var Ao=1.2;function Es(i,e){return Ao+i*e+Ao*(e-1)*Math.min(1,i/2)}async function Qp(){let i=await fetch("data/flyovers.bin.gz");if(!i.ok)throw Error("Gagal memuat jalan layang");return new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).json()}var uu=[[-1,0],[1,0],[1,0],[.84,-1],[.84,-1],[-.84,-1],[-.84,-1],[-1,0]],by=[...uu,[.96,0],[.96,.68],[.96,.68],[1,.68],[1,.68],[1,0],[-1,0],[-1,.68],[-1,.68],[-.96,.68],[-.96,.68],[-.96,0]],xy=uu.slice(0,2);function vy(i,e=1,t=!0){let n=[],s=[],r=[];function a(l,o,h){let f=n.length/3;for(let[p,d]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(l+p,0,-o+d,l+p,h-.5,-o+d),s.push(0,0,0,0,0,0);for(let p=0;p<8;p+=2){let d=f+p,m=f+(p+2)%8;r.push(d,d+1,m,m,d+1,m+1)}}for(let{sections:l,lanes:o,regional:h}of i){let f=0,p,d=20,m,u=t?h?by:uu:xy;for(let b of l){let[g,v,_,x,S]=b,E=Es(_,e);p&&(f+=Math.hypot(g-p[0],v-p[1]));let y=n.length/3;for(let w=0;w<u.length;w++){let[C,T]=u[w];n.push(g+C*x,E+T,-v-C*S),s.push(f,C,w<2?Math.max(1,o):0),p&&w%2===0&&r.push(m+w,y+w,y+w+1,m+w,y+w+1,m+w+1)}t&&h&&_>3&&f>=d&&(a(g,v,E),d=f+36),m=y,p=b}}let c=new nt;return c.setAttribute("position",new He(n,3)),c.setAttribute("aRd",new He(s,3)),c.setIndex(r),c.computeVertexNormals(),c}function em(i){let e=new Map,t=(n,s)=>Math.floor(n/32)*1e4+Math.floor(s/32);for(let{sections:n,busOnly:s}of i)for(let r=1;r<n.length;r++){let[a,c,,l,o]=n[r-1],[h,f,,p,d]=n[r],m=Math.hypot(h-a,f-c);if(!m)continue;let u=Math.max(Math.hypot(l,o),Math.hypot(p,d)),b={x:a,n:c,r:u,len:m,dx:(h-a)/m,dn:(f-c)/m,busOnly:s};for(let g=Math.min(a,h)-u-5;g<=Math.max(a,h)+u+37;g+=32)for(let v=Math.min(c,f)-u-5;v<=Math.max(c,f)+u+37;v+=32){let _=t(g,v);e.has(_)||e.set(_,[]),e.get(_).push(b)}}return(n,s,r,a)=>{let c=e.get(t(n,s));if(!c)return!1;let l=r===void 0;for(let o of c){let h=n-o.x,f=s-o.n,p=h*o.dx+f*o.dn;if(!(p<-1||p>o.len+1||Math.abs(h*o.dn-f*o.dx)>o.r+(l?4:0))&&(l||!o.busOnly&&Math.abs(r*o.dx+a*o.dn)>.9))return!0}return!1}}function tm(i,e,t){let n=es("#484b50","flyover",2),s=({sections:r})=>{let a=new At,c=new V;for(let[l,o,h,f,p]of r)a.expandByPoint(c.set(l+f,h,-o-p)),a.expandByPoint(c.set(l-f,h,-o+p));return a.min.y=0,a.expandByScalar(3)};e.batch(i,t,s,(r,a)=>{let c=new Mt(vy(r,Math.abs(a),a>0),n);return c.castShadow=c.receiveShadow=!0,c},{scaled:!0,level:r=>r.height>=12e3?0:r.height>3400?-r.scale:r.scale},800)}var nm=[22,20,16,12,9,6,4.5],fu=12e3,_y=[.98,1,1,.84,.62,.23],yy=["#e9ecef","#22262b","#9aa3ab","#c0392b","#2e86de","#f1f2f6","#7f8c8d","#1f3a5f","#3a9ad9","#111","#2fa84f","#2fa84f","#1d1d1d","#c0392b","#e9c46a","#3a6ea5","#00aa13"].map(i=>new ze(i));function My(i,e,t){let n=Math.max(0,1-Math.abs(e-8)/3,1-Math.abs(e-17.5)/3),s=e<5||e>=23?.42:.78+.22*n;return i*(1-(1-s*(t==="cfd"?.58:t==="friday"?.91:1))*(1-i*i))}function Sy(i,e,t){let n=bt.smoothstep(Math.sin(e*.48+t),-.22,.8);return(1-i)**1.45*14+2.6*n}function*wy({sections:i,lanes:e,twoWay:t}){if(!e)return;let n=Float32Array.from(i,s=>s[2]);for(let s=0;s<e;s++){let r=1-(2*s+1)/e,a=new Float32Array(i.length*2);i.forEach(([l,o,,h,f],p)=>{a[p*2]=l+r*h,a[p*2+1]=o+r*f});let c=(Math.imul(Math.round(a[0]),73856093)^Math.imul(Math.round(a[1]),19349663)^Math.imul(s,3812015801))>>>0;yield{p:a,heights:n,seed:c,dir:t&&s>=e/2?-1:1}}}function Ey(i,e){let t=i0(i.filter(s=>s.cls<=5).map(s=>({pts:s.pts,w:nm[s.cls]})));for(let s of t)s.seed=(Math.imul(Math.round(s.pts[0]),73856093)^Math.imul(Math.round(s.pts[1]),19349663))>>>0;let n=new Map;for(let s of nr(t,320)){let r=s.pts,a=nm.indexOf(s.w),c=ri(r,4,14),l=Math.floor(c.min.x/360)+","+Math.floor(c.min.z/360);n.has(l)||n.set(l,{box:new At,rows:[]});let o=n.get(l);o.box.union(c);let h=s.cutStart?2:0,f=(s.offset||0)+(h?Math.hypot(r[2]-r[0],r[3]-r[1]):0),p=s.seed;o.rows.push({p:r,start:h,cls:a,w:s.w,offset:f,seed:p,box:c})}for(let s of e)for(let{p:r,heights:a,seed:c,dir:l}of wy(s)){let o=0,h=0,f=0;for(let p=2;p<r.length;p+=2){if(h+=Math.hypot(r[p]-r[p-2],r[p+1]-r[p-1]),h-f<320&&p<r.length-2)continue;let d=r.subarray(o,p+2),m=a.subarray(o/2,p/2+1),u=ri(d,Math.max(...m)+Ao,4),b="deck"+Math.floor(u.min.x/360)+","+Math.floor(u.min.z/360);n.has(b)||n.set(b,{box:new At,rows:[],scaled:!0});let g=n.get(b);g.box.union(u),g.rows.push({p:d,heights:m,dir:l,box:u,seed:c,start:0,offset:f,cls:0}),o=p,f=h}}return[...n.values()]}function im(i){let e=(s,r,a,c)=>new $t(s,r,a).translate(0,c,0),t=i?[e(2,.8,.65,.54),e(.65,1,.55,1.28)]:[e(4.6,1.05,1.95,.73),e(2.7,.67,1.75,1.52)],n=new Wt(tt(t),new en,fu);return n.instanceMatrix.setUsage(xi),n.count=0,n}function Ty(i){let e=new Map,t=(n,s)=>Math.floor(n/60)*1e4+Math.floor(s/60);for(let n of i)if(!(n.mode!=="tj"||n.id==="tj:13"))for(let{points:s}of n.paths)for(let r=2;r<s.length;r+=2){let a=s[r-2],c=s[r-1],l=s[r]-a,o=s[r+1]-c,h=Math.hypot(l,o);if(!h)continue;let f={x:a,n:c,dx:l/h,dn:o/h,length:h};for(let p=Math.min(a,s[r])-3;p<Math.max(a,s[r])+63;p+=60)for(let d=Math.min(c,s[r+1])-3;d<Math.max(c,s[r+1])+63;d+=60){let m=t(p,d);e.has(m)||e.set(m,[]),e.get(m).push(f)}}return(n,s,r,a)=>{let c=e.get(t(n,s));if(!c)return!1;for(let l of c){if(Math.abs(r*l.dx+a*l.dn)<.9)continue;let o=n-l.x,h=s-l.n,f=o*l.dx+h*l.dn;if(f>=-1&&f<=l.length+1&&Math.abs(o*l.dn-h*l.dx)<2.5)return!0}return!1}}function sm(i,e,t,n,s=[],r){let a=Ty(n),c=Ey(e,s),l=[],o=Op(i),h=im(!1),f=im(!0),p=new nt,d=new Float32Array(fu*6),m=new Float32Array(d.length);for(let y=0;y<m.length;y+=6)m.set([1,.93,.75,1,.12,.06],y);p.setAttribute("position",new $e(d,3).setUsage(xi)),p.setAttribute("color",new $e(m,3));let u=new ms({size:6,map:t,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:Ji}),b=new zs(p,u);b.frustumCulled=!1,i.add(b,h,f);let g=new et,v=new et,_={type:"car",color:null,i:0},x=new Float64Array(16),S=0;function E(y,w,C,T,M,D,P,A,U){S+=T;let k=My(M,D,P);for(let q=0;q<x.length;q++)x[q]+=T*A*Sy(k,S,q*.87);if(w){l.length=0;for(let q of c){let Q=q.scaled?y.tall:y.world;if(Q.intersectsBox(q.box))for(let K of q.rows)Q.intersectsBox(K.box)&&(K.dist=K.box.distanceToPoint(C),l.push(K))}l.sort((q,Q)=>+!!Q.heights-+!!q.heights||q.dist-Q.dist)}h.count=f.count=0,o.reset();let N=0,G=0,O=0,W=y.eco?2600:fu,j=Math.max(1,Math.floor(y.height/1800));if(k>0&&y.height<12e3)e:for(let{p:q,start:Q,cls:K,w:le,offset:ye,seed:he,heights:ue,dir:R}of l){if(y.height>3600&&K>2)continue;let Y=k*_y[K],te=ue?1:K===0?4:K<=2?6:K<=4?4:2,pe=ye;for(let Me=Q;Me<q.length-2;Me+=2){let se=q[Me],Ee=q[Me+1],I=q[Me+2]-se,ne=q[Me+3]-Ee,oe=Math.hypot(I,ne);if(!oe)continue;let H=I/oe,X=ne/oe,ae=ue?Es(ue[Me/2],y.scale):K===5?.92:Ao,Z=ue?(Es(ue[Me/2+1],y.scale)-ae)/oe:0;for(let ee=0;ee<te;ee++){let z=R??(ee%2?-1:1),be=K!==0&&ee>=2&&ee<4,Se=be?3.25:6.9,Re=ue?0:z*le*(ee>=4?.087:be?.424:K<=2?.267:.215),re=x[(he+ee*3)%16]*(be?1.16:1)*z+he%67+ee*1.91,Le=Math.ceil((pe-re)/Se/j)*j;for(let Ie=Le,ve=Ie*Se+re-pe;ve<oe;Ie+=j,ve+=Se*j){let F=(Math.imul(Ie,1597334677)^he^Math.imul(ee,3812015801))>>>0;if(((F^F>>>16)>>>0)/4294967296>Y)continue;let L=se+H*ve-X*Re,$=-(Ee+X*ve+H*Re),fe=ae+ve*Z;if(y.visible(L,fe+.8,$,4,!1)&&!(!ue&&(a(L,-$,H,X)||r?.(L,-$,H,X)))&&!(P==="cfd"&&Math.abs(L+1340)<75&&$>-250&&$<3300)){if(g.makeRotationY(Math.atan2(X*z,H*z)).setPosition(L,fe,$),Z&&g.multiply(v.makeRotationZ(Math.atan(Z*z))),_.i=F%100003,_.color=yy[be?10+_.i%7:_.i%10],_.type=be?"moto":K>=3&&F%39===1?"bajaj":K>=2&&F%29===3?"angkot":"car",!y.eco&&y.height<1050&&G<620&&o.draw(_,g))G++;else{let ce=be?f:h;ce.setColorAt(ce.count,_.color),ce.setMatrixAt(ce.count++,g)}if(u.opacity>0&&(!be||F%2)){let ce=z*(be?1:2.32)/Math.sqrt(1+Z*Z);d[O++]=L+H*ce,d[O++]=fe+.8+Z*ce,d[O++]=$-X*ce,d[O++]=L-H*ce,d[O++]=fe+.8-Z*ce,d[O++]=$+X*ce}if(++N>=W)break e}}}pe+=oe}}if(U.update(T,o),o.commit(),Fn(h),Fn(f),p.setDrawRange(0,O/3),b.visible=O>0,O){let q=p.attributes.position;q.clearUpdateRanges(),q.addUpdateRange(0,O),q.needsUpdate=!0}return N}return{head:u,update:E}}var Ay=new $t,Ry=new en({color:16777215});function Cy(i,e){let{x:t,n,dx:s,dn:r,y:a,mode:c,color:l}=e,o=c==="tj",h=a<0,f=Math.atan2(r,s),p=Math.max(1.38,a);function d(v,_,x,S,E,y,w){i.push([new et().makeRotationY(f).scale(new V(v,_,x)).setPosition(t+S*s-y*r,p+E,-n-S*r-y*s),w])}if(e.pier){d(1.5,a,1.65,0,-a/2-1,0,9608610),d(2.4,1.05,8,0,-1.4,0,12042437);return}let m=o?23:h?15:c==="lrt"?70:115,u=o?3.8:h?5:3.4,b=o||h?3.7:6.1,g=o?[e.side]:h?[10]:[-5.65,5.65];for(let v of g){d(m,1.05,u,0,-.08,v,12831173),d(m,.13,.25,0,.5,v-Math.sign(v)*(u/2-.18),16763733),d(m+.6,.43,u+.55,0,b,v,14936551),d(m+.7,.35,u+.62,0,b-.31,v,l);let _=Math.ceil(m/8);for(let x=0;x<=_;x++)d(.27,b,.29,(x/_-.5)*(m-1),b/2,v,3559778);o||h?(d(m*.84,2.45,.14,0,1.84,v+Math.sign(v)*1.54,5013652),d(m*.48,.44,.7,0,.88,v+.7,2573132),d(3.6,.9,.14,0,b-.95,v-1.32,l)):(d(m,1.12,.18,0,1,v+Math.sign(v)*1.54,5400694),d(m*.42,2.1,.26,0,2.1,v+Math.sign(v)*1.54,7639970))}if(!o&&!h){d(m*.44,1.1,8.2,0,b,0,12109261),d(m*.39,.5,4.8,0,b+.73,0,5403787);for(let v of[-m*.38,m*.38])d(1.1,.5,14,v,b-.36,0,6977153);if(a>5)for(let v of[-6,6])d(7,a+1,3.9,m*.29,-a/2,v,8887205)}}function Py(i){let e=[];for(let s of i)Cy(e,s);let t=new Wt(Ay.clone(),Ry,e.length),n=new ze;return e.forEach(([s,r],a)=>{t.setMatrixAt(a,s),t.setColorAt(a,n.set(r))}),t.castShadow=t.receiveShadow=!0,t}function rm(i,e,t,n,s,r){let a=es("#827f7a","dualRail",4),c=new en({color:8884633}),l=new en({color:9913409}),o=[];for(let{routes:d,anchor:m,x:u,n:b}of Object.values(t.stops)){let g=d[0],v=(b-m.n)*m.dx-(u-m.x)*m.dn;o.push({...m,side:v<0?-3.8:3.8,mode:g.mode,color:g.color,routes:d,elevated:d.find(_=>_.deck)})}let h=new Set,f={"lrt:bekasi":"osm:12260707174","krl:nambo":"krl:CTA","krl:cikarang-n":t.routes.find(d=>d.id==="krl:priok").paths[0].calls[1][0]},p={"krl:cikarang-n":"osm:4797813240"};for(let d of t.routes){let m=d.mode==="tj",u=new Pn({color:d.color,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.83}),b=new Pn({color:d.color,transparent:!0,depthTest:d.mode!=="mrt",depthWrite:!1,opacity:.48});for(let g of d.paths){let v=g.calls.find(M=>M[0]===f[d.id])?.[1]??0,_=g.calls.find(M=>M[0]===p[d.id])?.[1]??1/0,x=g.points,S=(M,D)=>r(d,M,D,e.scale),E=[],y;for(let M=2;M<x.length;M+=2){if(d.mode==="kai"||g.dist[M/2]<v||g.dist[M/2-1]>=_)continue;let D=x[M-2],P=x[M-1],A=x[M]-D,U=x[M+1]-P,k=Math.hypot(A,U);if(!k)continue;let N=d.deck;if(N&&D+A/2>=N[0][0]&&D+A/2<=N.at(-1)[0]){y=null;continue}let G=[Math.round(D+A/2),Math.round(P+U/2),Math.round(S(D,P)),Math.round(k)].join("/");if(h.has(G)){y=null;continue}h.add(G),y||(y={pts:[D,P],w:m?3.3:8.45},E.push(y)),y.pts.push(D+A,P+U)}let w=19;for(let M=1;M<g.dist.length;M++){let D=g.dist[M]-g.dist[M-1],P=(x[M*2]-x[M*2-2])/D,A=(x[M*2+1]-x[M*2-1])/D;for(;w<g.dist[M];){let U=x[M*2]-P*(g.dist[M]-w),k=x[M*2+1]-A*(g.dist[M]-w),N=S(U,k);N>6&&w>=v&&w<_&&d.mode!=="kai"&&g===d.paths[0]&&o.push({x:U,n:k,y:N,dx:P,dn:A,pier:!0,routes:[d],elevated:d.deck&&d}),w+=36}}let C=M=>ri(M.pts,18,36);e.batch(i,nr(E),C,M=>{let D=new zn,P=new Mt($r(M,(A,U)=>S(A,U)-(m?.035:.48),"rail"),m?l:c);if(P.receiveShadow=!0,D.add(P),!m){let A=new Mt($r(M,S,"rail"),a);A.receiveShadow=!0,D.add(A)}return D},{level:M=>M.height<8500?d.deck?M.scale:1:0});let T=nr([{pts:x,w:6}]);e.batch(i,T,C,(M,D)=>{let P=$r(M.map(U=>({...U,w:D===1?1.25:D===2?14:65})),(U,k)=>Math.max(2,S(U,k)+.4),"rail"),A=new Mt(P,D===1?b:u);return A.renderOrder=8,A},{level:M=>(s.mode||s.route)&&n(d)?M.height<1400?1:M.height<6500?2:3:0})}}e.batch(i,o,d=>ri([d.x,d.n],24,d.pier?7:65),(d,m)=>Py(d.map(u=>u.elevated?{...u,y:r(u.elevated,u.x,u.n,m)}:u)),{level:d=>d.height<5200?d.scale:0},650)}function Ro(i){let e=Math.floor((i%86400+86400)%86400/60);return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}function am(i,e,t,n=Date.now()){return e?[0,1].map(s=>{let r=new Date(n+(7-s*24)*36e5),a=r.toISOString().slice(0,10).replaceAll("-","");return r.getUTCDay()%6===0||t.includes(a)?"weekend":"weekday"}):i==="cfd"?["weekend","weekend"]:["weekday","weekday"]}function om(i,e,t){let n=[];for(let[s,r,a]of e.trips){let p=function(d){n.push({route:i,path:e,id:s,day:r,calls:c,dir:h,direction:f,shift:d,start:l.arrive+d,end:o.depart+d,from:l.name,to:o.name})},c=a.map(([d,m,u],b)=>{let[g,v]=e.calls[d],_=m;return b&&b<a.length-1&&m===u&&(m-=Math.min(18,(m-a[b-1][2])*.1)),{index:d,at:v,name:t[g].name,scheduledArrival:_,arrive:m,depart:u}}),l=c[0],o=c.at(-1),h=o.at>l.at?1:-1,f=i.mode==="tj"?i.paths.indexOf(e):+(h<0);if(e.frequencies)for(let[d,m,u]of e.frequencies)for(let b=d;b<m;b+=u)p(b-l.depart);else p(0)}return n}function cm(i){let e=Array.from({length:96},()=>[]);for(let t of i)for(let n of t.runs)for(let s=Math.floor(n.start/900);s<=Math.floor(n.end/900);s++)e[(s+96)%96].push({run:n,offset:Math.floor(s/96)*86400});return(t,n,s)=>{for(let{run:r,offset:a}of e[Math.floor(t/900)]){if(r.day!=="daily"&&r.day!==n[a>0?1:0])continue;let c=t+a;c>=r.start&&c<=r.end&&s(r,c)}}}function lm(i,e,t={}){let n=e-i.shift,s=i.calls;for(let r=0;r<s.length;r++){let a=s[r];if(!(n>a.depart&&r<s.length-1)){if(t.call=a,!r||n>=a.arrive)t.distance=a.at,t.speed=0,t.stopped=!0;else{let c=s[r-1],l=a.arrive-c.depart,o=(n-c.depart)/l,h=Math.min(.15,20/l),f=o<h?o*o/(2*h):o>1-h?1-h-(1-o)**2/(2*h):o-h/2,p=a.at-c.at;t.distance=c.at+p*f/(1-h),t.speed=3.6*Math.abs(p)/l/(1-h)*Math.min(1,o/h,(1-o)/h),t.stopped=!1}return t}}}function c0(i){switch(i.route.mode){case"tj":return"TJ "+i.route.routeId;case"krl":return"KRL "+i.id.slice(4);case"mrt":return"MRT";case"lrt":return i.route.id==="lrt:jakarta"?"LRT Jakarta":"LRT Jabodebek"}}var Po={krl:"KRL",mrt:"MRT",lrt:"LRT",kai:"KA jarak jauh",tj:"TransJakarta"};async function hm(){let i=await fetch("data/transit.bin.gz");if(!i.ok)throw Error("Gagal memuat jaringan transportasi");return new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).json()}function Iy(i,e){let t=i.points,n=e[0][0],s=e.at(-1)[0],r=t.findIndex((d,m)=>m%2===0&&d>n&&d<s);if(r<2)return;let a=r;for(;a<t.length&&t[a]>n&&t[a]<s;)a+=2;let c=t[r-2]<n?1:-1,l=e.map(([d,m,,u,b])=>[d+c*u*.45,m+c*b*.45]);c<0&&l.reverse(),i.points=[...t.slice(0,r),...l.flat(),...t.slice(a)];let o=d=>{let m=0;for(let u=2;u<d.length;u+=2)m+=Math.hypot(d[u]-d[u-2],d[u+1]-d[u-1]);return m},h=o(t.slice(0,r)),f=o(t.slice(r-2,a+2)),p=o(i.points)-o(t);for(let d of i.calls)d[1]+=p*bt.clamp((d[1]-h)/f,0,1)}function um(i,e=[]){if(i.version!==2)throw Error("Versi jaringan transportasi tidak didukung");for(let[t,n]of Object.entries(i.stops))Object.assign(n,{id:t,routes:[]});for(let t of i.routes){t.runs=[],t.deck=e.find(n=>n.corridor===t.id)?.sections;for(let n of t.paths){t.deck&&Iy(n,t.deck);let s=n.points,r=new Float64Array(s.length/2);for(let h=2;h<s.length;h+=2)r[h/2]=r[h/2-1]+Math.hypot(s[h]-s[h-2],s[h+1]-s[h-1]);n.dist=r,n.length=r.at(-1);for(let[h,f]of n.calls){let p=i.stops[h];p.routes.includes(t)||p.routes.push(t);let d=Co(n,f,{}),m=Qr(t,d.x,d.n);(!p.anchor||t.mode==="tj"&&m>p.anchor.y)&&(p.anchor={...d,y:m})}if(t.mode!=="kai"){t.runs.push(...om(t,n,i.stops));continue}let a=22,c=24,l=0,o=0;n.legs=[];for(let[h,f,p]of n.calls){let d=Math.min(n.length,f);o+=(d-l)/a,n.legs.push({id:h,gate:p,at:d,arrive:o,depart:o+c}),o+=c,l=d}n.length-l>1&&(o+=(n.length-l)/a,n.legs.push({at:n.length,arrive:o,depart:o})),n.duration=o}}return i}function Ly(i,e){let t=0,n=0;for(let s of i.legs){if(e<s.arrive){let r=(e-n)/(s.arrive-n),a=r<.15?r*r/.3:r>.85?.85-(1-r)**2/.3:r-.075;return Math.min(s.at,t+(s.at-t)*(a/.85))}if(e<=s.depart)return s.at;n=s.depart,t=s.at}return i.length}function Co(i,e,t){let{points:n,dist:s}=i,r=0,a=s.length-1;for(;a-r>1;){let l=r+a>>1;s[l]<=e?r=l:a=l}let c=s[a]-s[r]||1;return t.dx=(n[a*2]-n[r*2])/c,t.dn=(n[a*2+1]-n[r*2+1])/c,t.x=n[r*2]+t.dx*(e-s[r]),t.n=n[r*2+1]+t.dn*(e-s[r]),t}function Qr(i,e,t,n=1){let s=bt.smoothstep;if(i.mode==="tj"){if(i.deck){let r=i.deck;if(e<r[0][0])return 1.32+s(e,-12300,-11800)*(10+(Es(r[0][2],n)-11.2)*s(e,r[0][0]-230,r[0][0]));if(e>r.at(-1)[0])return 1.32;let a=0,c=r.length-1;for(;c-a>1;){let o=a+c>>1;r[o][0]<e?a=o:c=o}let l=(e-r[a][0])/(r[c][0]-r[a][0]);return bt.lerp(Es(r[a][2],n),Es(r[c][2],n),l)+.12}return i.id==="tj:13"?1.32+10*s(e,-12300,-11800)*(1-s(e,-520,-120)):1.32}return i.mode==="lrt"?13.8:i.mode==="mrt"?13-25*s(t,-6140,-5560):i.id==="krl:bogor"||i.id==="krl:nambo"||i.id==="kai:gambir"?1.53+10*s(t,-2980,-2570)*(1-s(t,3870,4260)):1.53}function fm(i,e,t){let n={mode:"",route:"",revision:0},s=T=>n.route?T.id===n.route:!n.mode||T.mode===n.mode,r=(T,M="")=>{n.tracked=null,n.mode=T,n.route=M,n.revision++,n.dirty=!0},a=Object.values(t.stops).map(T=>{let M=T.routes[0].mode==="tj",D=T.anchor;return{name:(M?"Halte":[...new Set(T.routes.map(A=>A.mode==="kai"?"KA":Po[A.mode]))].join(" \xB7 "))+" "+T.name,kind:M?"busway":"station",rank:M?2:1,x:T.x,y:Math.max(1,D.y)+(M?6:12),z:-T.n,stop:T}});rm(i,e,t,s,n,Qr);let c=zp(i),l=new Set,o=[],h=[],f=[],p=cm(t.routes),d={},m=new et,u={type:"bus",i:2,color:new ze("#228bcc")};function b(T,M){return Array.from({length:M},(D,P)=>{let A=c(T,P,M);return l.add(A),A})}for(let T of t.routes){let M=T.mode==="lrt",D=T.mode==="tj",P=M?T.id==="lrt:jakarta"?2:6:T.mode==="mrt"?6:8,A={mrt:6,lrt:7,kai:T.id==="kai:gambir"?3:4}[T.mode],U=D?[]:A===void 0?[0,1,2].map(k=>b(k,P)):[b(A,P)];if(T.runs.forEach((k,N)=>{k.cars=D?null:U[N%U.length],k.spacing=M?18.5:20.5}),T.mode==="kai")for(let k of T.paths){let N=Math.max(2,Math.round(k.duration/510));for(let G=0;G<N;G++)o.push({route:T,path:k,cars:U[0],spacing:20.5,shift:G/N})}}let g=0,v,_;function x(T,M,D){let P=Date.now(),A=D?Math.floor((P+7*36e5)/864e5):M;A!==_&&(_=A,v=am(M,D,t.holidays,P)),g=T*60,h.length=0,p(g,v,(U,k)=>{lm(U,k,U),h.push(U)});for(let U of o){let k=g/U.path.duration+U.shift*2;U.dir=k%2<1?1:-1,U.distance=Ly(U.path,(U.dir===1?k%1:1-k%1)*U.path.duration),h.push(U)}n.tracked&&!h.includes(n.tracked)&&(n.tracked=null),C.tick?.(Math.floor(g),v[0])}function S(T,M){let D=n.tracked;if(D?.route===T&&D.direction===M)return D;let P=null,A=-1/0;for(let U of h){if(U.route!==T||U.calls&&U.direction!==M)continue;Co(U.path,U.distance,d);let N=(Qr(T,d.x,d.n,e.scale)<1?-1e5:0)+(U.stopped?-5e3:0)-Math.hypot(d.x,d.n);N>A&&(A=N,P=U)}return P}function E(T){return T?(Co(T.path,T.distance,d),{...d,y:Math.max(1,Qr(T.route,d.x,d.n,e.scale)),bus:!T.cars}):null}function y(T,M){let D;for(let P of T.runs)P.direction!==M||P.day!=="daily"&&P.day!==v[0]||P.start>g&&(!D||P.start<D.start)&&(D=P);return D}function w(T,M){f.length=0;for(let D of l)D.count=0;for(let D of h){let{path:P,route:A,cars:U,spacing:k,dir:N,distance:G}=D,O=!U;if(!s(A)||e.height>(O?5500:16e3))continue;Co(P,G,d);let W=Qr(A,d.x,d.n,e.scale);if(!e.visible(d.x,Math.max(2,W),-d.n,O?15:110,!1))continue;D.calls&&(W>=1||n.mode==="mrt")&&(D.x=d.x-d.dn*(O?0:N*2.05),D.z=-d.n-d.dx*(O?0:N*2.05),D.y=Math.max(1,W)+5,f.push(D));let j=O?1:U.length;for(let q=0;q<j;q++){let Q=G+N*((j-1)/2-q)*k;Co(P,Q,d);let K=O?0:N*2.05,le=d.x-d.dn*K,ye=d.n+d.dx*K,he=Qr(A,le,ye,e.scale);if(!(he<1||!e.visible(le,he+2,-ye,12,!1)))if(m.makeRotationY(Math.atan2(N*d.dn,N*d.dx)).setPosition(le,he,-ye),O)M.draw(u,m);else{let ue=U[q];ue.count<ue.instanceMatrix.count&&ue.setMatrixAt(ue.count++,m)}}}for(let D of l)Fn(D)}let C={data:t,labels:a,markers:f,state:n,filter:r,active:s,setClock:x,update:w,locate:E,current:S,nextRun:y};return C}var qt=i=>document.getElementById(i);function dm(i,e,t){let{data:n,filter:s,state:r}=i,a=qt("route"),c=qt("stopList"),l=qt("reverseRoute"),o=0,h=()=>n.routes.find(E=>E.id===r.route),f=qt("serviceSummary"),p=qt("scheduleInfo"),d=qt("findVehicle"),m,u,b;function g(E){if(!E?.runs.length)return;let y=i.current(E,o),w=y||i.nextRun(E,o);d.disabled=!y;let C=b==="weekend"?"Akhir pekan/libur":"Hari kerja";if(p.textContent=(E.mode==="tj"?"Estimasi interval GTFS":C)+" \xB7 WIB \xB7 Posisi dan kecepatan simulasi, tanpa GPS.",!w)f.textContent="Tidak ada perjalanan lagi hari ini ke arah ini.";else{let T=Ro(w.calls[0].depart+w.shift);f.textContent=(y?"":"Berikutnya \xB7 ")+c0(w)+" \xB7 "+T+" "+w.from+" \u2192 "+w.to+(y?" \xB7 "+Math.round(w.speed)+" km/jam":"")}if(m!==w){m=w;for(let T of c.children){let M=w?.calls.find(D=>D.index===Number(T.dataset.index));T.querySelector("time").textContent=M?Ro(M.depart+w.shift):"\u2014"}}}i.tick=(E,y)=>{u===E&&b===y||(u=E,b=y,qt("transitSheet").hidden||g(h()))},qt("network").addEventListener("click",()=>g(h()));function v(E){let{x:y,n:w,y:C}=E.anchor;e(t(y,-w,E.routes[0].mode==="tj"?154:275,30,48,Math.max(3,C))),qt("transitSheet").hidden||qt("network").click()}function _(E,y="",w=!1){o=0,s(E,y);let C=qt("exitTransit"),T=h();C.hidden=!E,C.firstElementChild.textContent=T?(E==="tj"?"TJ "+T.routeId:Po[E])+" \xB7 "+T.name:Po[E]||"";for(let M of qt("modes").children)M.classList.toggle("on",E===M.dataset.mode);a.replaceChildren(new Option("Pilih rute\u2026",""));for(let M of n.routes)if(!E||M.mode===E){let D=M.mode==="tj"?"TJ "+M.routeId:Po[M.mode];a.add(new Option(D+" \xB7 "+M.name,M.id))}if(a.value=y,x(),w){let M=1/0,D=-1/0,P=-1/0,A=1/0;for(let k of T.paths)for(let N=0;N<k.points.length;N+=2){let G=k.points[N],O=k.points[N+1];M=Math.min(M,G),D=Math.max(D,G),P=Math.max(P,O),A=Math.min(A,O)}let U=Math.max(600,P-A,(D-M)*innerHeight/innerWidth)*1.35;e(t((M+D)/2,-(P+A)/2,U,0,68,0,!1))}}function x(){let E=h();if(c.replaceChildren(),m=null,f.textContent="",d.disabled=!1,p.textContent=E?.mode==="kai"?"KA jarak jauh memakai waktu simulasi.":"Simulasi jadwal WIB untuk KRL, MRT, LRT dan 14 koridor TransJakarta. Posisi bukan data GPS.",qt("routeDestination").textContent="",l.hidden=qt("findVehicle").hidden=!E,!E){let C=Object.values(n.stops).filter(M=>M.routes.some(i.active)).length,T=n.routes.filter(i.active).length;qt("stopCount").textContent=T+" rute \xB7 "+C+" pemberhentian";return}c.style.setProperty("--route",E.color);let y=E.paths[o]||E.paths[0],w=o&&E.paths.length===1?[...y.calls].reverse():y.calls;qt("stopCount").textContent=w.length+(E.mode==="tj"?" halte":" stasiun")+" \xB7 "+(y.length/1e3).toLocaleString("id-ID",{maximumFractionDigits:1})+" km",qt("routeDestination").textContent="Ke "+n.stops[w.at(-1)[0]].name;for(let[C,[T,,M]]of w.entries()){let D=n.stops[T],P=document.createElement("button");P.textContent=D.name,P.title=D.name+(D.code?" \xB7 "+D.code:""),P.dataset.stopId=T,P.dataset.routeId=E.id,E.runs.length&&(P.dataset.index=o&&E.paths.length===1?w.length-1-C:C,P.append(document.createElement("time"))),M&&(P.dataset.platformId=M),P.onclick=()=>{S(T),v(D)},c.append(P)}c.scrollTop=0,g(E)}function S(E){for(let y of c.children)y.dataset.stopId===E?(y.setAttribute("aria-current","true"),c.scrollTop=y.offsetTop-c.firstElementChild.offsetTop-60):y.removeAttribute("aria-current")}qt("modes").onclick=E=>{let y=E.target.closest("button");y&&_(y.dataset.mode)},qt("exitTransit").onclick=()=>_(""),a.onchange=()=>{let E=n.routes.find(y=>y.id===a.value);_(E?.mode??r.mode,E?.id,!!E)},qt("findVehicle").onclick=()=>{let E=i.current(h(),o),y=i.locate(E);if(!y)return;let w=Math.atan2(-y.dn,-y.dx)*180/Math.PI+22;e(t(y.x,-y.n,y.bus?135:190,w,y.bus?64:50,y.y)),E.calls&&(r.tracked=E),qt("network").click()},l.onclick=()=>{o=1-o,x()},i.selectStop=E=>{if(!r.mode)return v(E);let y=E.routes.find(i.active)||E.routes[0];_(y.mode,y.id),y.paths[0].calls.some(([w])=>w===E.id)||(o=1,x()),S(E.id),v(E)},_("")}var mu=[[-2222.5,-2372],[-2183,-2416.5],[-2220.5,-2414],[-2148.5,-2375.5],[-2161.5,-2421.5],[-2275.5,-2366]],Io=new At(new V(-2320,0,-2450),new V(-2118,64,-2305));function bm(i){let[e,t,n,s]=i.bounds;if(n<Io.min.x||e>Io.max.x||-t<Io.min.z||-s>Io.max.z)return;let r=new Set,{blocks:a,x:c,y:l}=i;for(let o=0;o<a.length;o+=6){let h=c+a[o]/2,f=-l-a[o+1]/2;mu.some(([p,d])=>p===h&&d===f)&&r.add(o)}r.size&&(i.blocks=a.filter((o,h)=>!r.has(h-h%6)),i.count-=r.size)}function xm(i,e){i.add(e,Io,Ny,{scaled:!0,level:t=>t.height>2400?2:1})}var hn=14078923,ai=10661306,oi=3556948,du=1517627,pm=new $t,Dy=new Qt(.5,.5,1,40),mm=new ja(.5,0),Fy=new In({color:hn}),Lo=new In({roughness:.8}),vm=new In({roughness:.26,metalness:.23});function _m(i,e){i.customProgramCacheKey=()=>e,i.onBeforeCompile=t=>{t.uniforms.uNight=Gt.uNight,t.vertexShader=`varying vec3 vSite;
`+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSite=(instanceMatrix*vec4(transformed,1.)).xyz;
    `),t.fragmentShader=`uniform float uNight; varying vec3 vSite;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+e)}}_m(vm,`
  float u=vSite.x+vSite.z;
  float sky=1.-abs(dot(normal,normalize(vViewPosition)));
  float sheen=.36+.48*sky+.11*sin(u*.31+vSite.y*.22)+.06*cos(u*.89);
  totalEmissiveRadiance+=diffuseColor.rgb*sheen*(1.-uNight);
  vec2 room=floor(vec2(u/3.3,(vSite.y-9.)/4.15));
  float lamp=fract(sin(dot(room,vec2(11.73,57.32)))*2145.72);
  totalEmissiveRadiance+=vec3(.77,.54,.31)*smoothstep(.55,.84,lamp)*uNight;
`);_m(Lo,`
  if (diffuseColor.r>.45 && abs(normal.y)<.99) {
    vec2 panel=vec2(vSite.x+vSite.z,vSite.y)/1.38;
    vec2 edge=abs(fract(panel)-.5);
    float seam=max(edge.x,edge.y);
    diffuseColor.rgb*=1.-.12*smoothstep(.46,.5,seam);
    totalEmissiveRadiance+=diffuseColor.rgb*.085*(1.-uNight);
  }
`);var pu;function gm(i){if(!pu){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#f5f6ef",t.fillRect(0,0,512,512);let n=new Hs(e);n.colorSpace=Ut,n.anisotropy=4,pu=new Pn({map:n}),new Xs().load("assets/pertamina-gas-negara.png",s=>{t.drawImage(s,0,0,416,324,48,14,416,324),t.drawImage(s,472,130,808,246,20,350,472,144),n.needsUpdate=!0})}return new Mt(new Kn(i,i),pu)}function Ny(i){let e=new zn,t=new Map,n=new Yt;e.name="PGN Pusat",e.position.set(mu[0][0],0,mu[0][1]),e.rotation.y=.091;let s=i===2;function r(m,u,b,g,v,_,x,S,E,y=0,w=0){let C=m.id+","+u.id;t.has(C)||t.set(C,{shape:m,mat:u,parts:[]}),n.position.set(g,v,_),n.scale.set(x,S,E),n.rotation.set(w,y,0,"YXZ"),n.updateMatrix(),t.get(C).parts.push([n.matrix.clone(),b])}let a=(...m)=>r(pm,Lo,...m),c=(...m)=>r(pm,vm,...m),l=(m,u,b,g,v,_)=>r(Dy,Lo,m,u,b,g,v,_,v);function o(m,u,b,g,v){for(let _=0;_<4;_++){let x=_*Math.PI/2,S=Math.cos(x),E=Math.sin(x),y=(_%2?b:g)/2;v((C,T,M,D,P,A,U,k=!1)=>(k?c:a)(C,m+S*T+E*(y+D),M,u-E*T+S*(y+D),P,A,U,x),_%2?g:b,_)}}function h(m,u,b,g,v){if(a(oi,m,4.9,u,b-3,8.2,g-3),c(3430532,m,(9+42.2)/2,u,b-1,42.2-9,g-1),a(hn,m,9-.5,u,b+1,1.6,g+1),a(hn,m,42.2+.6,u,b+.85,1.35,g+.85),a(du,m,42.2+2,u,b-.3,1.9,g-.3),a(hn,m,42.2+3.1,u,b+.4,.52,g+.4),o(m,u,b,g,(y,w,C)=>{let T=C%2?5:3,M=(w-1.1)/T;for(let A=0;A<=T;A++){let U=-w/2+.55+A*M;y(hn,U,25.6,0,1.16,33.6,1.08),!s&&(y(hn,U,5.5,0,1.55,6.5,1.6),y(oi,U,1.8,0,1.58,1.7,1.62),A<T&&y(hn,U+M/2,5.2,0,1.1,7,1.25))}let D=v&&C===0;if(D&&y(12963284,M,25.7,.12,M,33.7,.75),s)return;for(let A=0;A<(D?T-1:T);A++){let U=(A-(T-1)/2)*M,k=Math.round(M/1.58);for(let N=0;N<8;N++){let G=9+(N+.5)*4.15,O=[3167624,3761817,4419492,3299719][(N*3+A+C)%4];y(O,U,G,-.22,M-.86,4.15-.16,.51,!0),y(du,U,G+4.15/2,.06,M-.9,.28,.28);for(let W of[-.82,.64])y(oi,U,G+W,.08,M-.9,.078,.11)}for(let N=1;N<k;N++)y(oi,U+M*(N/k-.5),25.75,.09,.095,33,.13)}let P=v?19:9;for(let A=0;A<=P;A++)y(ai,(w-1)*(A/P-.5),42.2+2,0,v?.23:.62,1.82,.54);y(oi,0,42.2+3.45,0,w+.55,.18,.68),y(hn,0,42.2+3.81,-.37,w,.71,.41)}),s)return;a(hn,m-3,5.45,u+g/2+2,14,.65,5.6),a(v?1532068:oi,m-3,5.33,u+g/2+4.85,14,.4,.18);for(let y of[-9,3])a(ai,m+y,3,u+g/2+4,.58,5,.58);let E=42.2+3.5;if(a(ai,m-3,E+1,u-6,b-11,2.1,g-16),a(hn,m-3,E+2.15,u-6,b-10,.25,g-15),v){for(let w=-7;w<=7;w++)a(ai,m+w*1.12,E+1.1,u+15,.78,2.45,.45);a(oi,m+4,E+6,u-8,.15,12,.15);let y=gm(7.1);y.position.set(m+(b-1.1)/3,37,u+g/2+.57),e.add(y)}else for(let y=0;y<8;y++)for(let w=0;w<5;w++)a(2309725,m-5+2.37*w,E+2.55,u-15+y*2.79,2.22,.19,2.55,0,-.14);for(let y=0;y<4;y++)a(ai,m+8,E+.8,u-12+5*y,3.6,1.6,4.4),l(oi,m+8,E+1.67,u-12+5*y,2.5,.16)}function f(m,u,b,g,v){a(oi,m,v*1.6,u,b-1,v*3.2,g-1);for(let _=1;_<=v;_++)a(_===v?12303279:ai,m,_*3.2,u,b,.98,g);s||(o(m,u,b,g,(_,x)=>{for(let S=0;S<=Math.floor(x/6);S++)_(hn,(x-1)*(S/Math.floor(x/6)-.5),v*1.6,-.4,.84,v*3.2,1);for(let S=1;S<v;S++)_(ai,0,S*3.2+1,-.15,x,.15,.22)}),a(hn,m,v*3.2+2,u-4,12,3.4,7))}function p(){a(hn,74,8.3,3.2,30,15,53);let b=new Ti;b.moveTo(-15,0),b.lineTo(15,0),b.lineTo(0,3.2);let g=new Mt(new ji(b,{depth:53,bevelEnabled:!1}),Fy);g.position.set(74,15.75,3.2-26.5),g.castShadow=g.receiveShadow=!0,e.add(g);for(let v of[-1,1])if(a(9785917,74+v*7.5,17.35,3.2,54,.45,15.6,Math.PI/2,v*.21),!s){for(let _=0;_<3;_++){for(let x=-3;x<=3;x++)c(3164265,74+x*3.9,5+_*3.8,3.2+v*26.5,3.25,2.55,.2);a(ai,74,6.7+_*3.8,3.2+v*26.5,30.3,.3,.55)}for(let _=0;_<3;_++)for(let x=-6;x<=6;x++)c(3494522,74+v*15,5+_*3.8,3.2+x*3.87,.21,2.65,3.28);a(ai,74+v*15,8.9,3.2,1.25,16,7),c(3032936,74+v*15.7,9,3.2,.3,13,4.6),a(oi,74+v*16.6,4.7,3.2,5,.42,11)}}function d(){a(9605772,5,1,-5,172,.4,102);let m=[3357510,13027787,7613991,3621972,14539471];for(let v=0;v<22;v++){let _=-78+v*2.7;if(a(hn,_,1.24,32,.12,.06,5.2),v*7%11<4||v===21)continue;let x=m[v%m.length];a(x,_+1.35,1.81,32,1.86,.95,4.25),a(du,_+1.35,2.43,32,1.7,.55,2.6),a(x,_+1.35,2.75,32,1.65,.13,2.14)}for(let[v,_,x]of[[-8,24,8],[7,24,7],[41,-17,9],[-41,15,24]]){a(4547121,v,1.49,_,x,.58,2.3);for(let S=0;S<x;S++)r(mm,Lo,S%2?5337140:6521923,v+S-x/2+.5,2,_,1.8,1.2+.42*Math.sin(S),2.25,S)}a(6777712,40,1.22,12,39,.04,68);let u=41,b=20;l(hn,u,1.35,b,29,.25),l(5206063,u,1.52,b,28.4,.14),l(12694946,u,1.6,b,23,.15),l(ai,u,1.85,b,14,.45),l(3565173,u,2.09,b,13,.14),l(5338171,u,2.3,b,6,.6);for(let v=0;v<10;v++){let _=v*Math.PI/5,x=u+13*Math.cos(_),S=b+13*Math.sin(_),E=4.6+.65*Math.sin(v*4);l(6902075,x,1.55+E/2,S,.34,E);for(let y=0;y<9;y++){let w=y*2.4+v;r(mm,Lo,y%2?4683058:7574852,x+Math.sin(w),E+1.5,S+Math.cos(w),1.21,.65,3.44,w,.3*y/9)}}for(let v=0;v<5;v++)l(4547881,u,3+v*1.15,b,5-v*.65,1.2);let g=gm(4.65);g.position.set(u,11,b+.22),e.add(g),a(hn,u,11,b,4.65,4.65,.35);for(let v of[-1,1])a(oi,u+v*2.2,6,b,.14,9,.14,0,0),a(ai,u+v*16,5,34,.13,8,.13),a(11937573,u+v*16+1.1,8.6,34,2.2,.7,.08),a(16184551,u+v*16+1.1,7.9,34,2.2,.7,.08);a(hn,55,3,40,7,3.8,5),a(oi,55,4,40,7.1,1.35,5.1),a(hn,51,5.1,40,17,.45,6.3)}h(0,0,33,40,!1),h(43.4,-40.7,26.5,39,!0),f(5.8,-41.6,45,33,6),f(-53.3,1.2,54.5,20.5,3),a(ai,65.3,5,-43.7,11.8,10,38.5),p(),s||d();for(let{shape:m,mat:u,parts:b}of t.values()){let g=new Wt(m,u,b.length),v=new ze;b.forEach(([_,x],S)=>{g.setMatrixAt(S,_),g.setColorAt(S,v.setHex(x))}),g.castShadow=g.receiveShadow=!0,e.add(g)}return e}var l0=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?c(e):c(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function c(g){for(var v=new Uint8Array(g.length),_=0;_<g.length;++_){var x=g.charCodeAt(_);v[_]=x>96?x-97:x>64?x-39:x+4}for(var S=0,_=0;_<g.length;++_)v[S++]=v[_]<60?n[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,S)}function l(g,v,_,x,S,E,y){var w=g.exports.sbrk,C=x+3&-4,T=w(C*S),M=w(E.length),D=new Uint8Array(g.exports.memory.buffer);D.set(E,M);var P=v(T,x,S,M,E.length);if(P==0&&y&&y(T,C,S),_.set(D.subarray(T,T+x*S)),w(T-w(0)),P!=0)throw new Error("Malformed buffer data: "+P)}var o={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],p=0;function d(g){var v={object:new Worker(g),pending:0,requests:{}};return v.object.onmessage=function(_){var x=_.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function m(g){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+b.name+";"+l.toString()+b.toString(),_=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(_),S=f.length;S<g;++S)f[S]=d(x);for(var S=g;S<f.length;++S)f[S].object.postMessage({});f.length=g,URL.revokeObjectURL(x)}function u(g,v,_,x,S){for(var E=f[0],y=1;y<f.length;++y)f[y].pending<E.pending&&(E=f[y]);return new Promise(function(w,C){var T=new Uint8Array(_),M=++p;E.pending+=g,E.requests[M]={resolve:w,reject:C},E.object.postMessage({id:M,count:g,size:v,source:T,mode:x,filter:S},[T.buffer])})}function b(g){var v=g.data;self.ready.then(function(_){if(!v.id)return self.close();try{var x=new Uint8Array(v.count*v.size);l(_,_.exports[v.mode],x,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(S){self.postMessage({id:v.id,count:v.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(g){m(g)},decodeVertexBuffer:function(g,v,_,x,S){l(r,r.exports.meshopt_decodeVertexBuffer,g,v,_,x,r.exports[o[S]])},decodeIndexBuffer:function(g,v,_,x){l(r,r.exports.meshopt_decodeIndexBuffer,g,v,_,x)},decodeIndexSequence:function(g,v,_,x){l(r,r.exports.meshopt_decodeIndexSequence,g,v,_,x)},decodeGltfBuffer:function(g,v,_,x,S,E){l(r,r.exports[h[S]],g,v,_,x,r.exports[o[E]])},decodeGltfBufferAsync:function(g,v,_,x,S){return f.length>0?u(g,v,_,h[x],o[S]):a.then(function(){var E=new Uint8Array(g*v);return l(r,r.exports[h[x]],E,g,v,_,r.exports[o[S]]),E})}}})();var Em="assets/landmarks/",ym=768,Do=new gn(new Uint8Array(1024),32,32,Qs),gu=new gn(null,512,4096,Qs),Tm=new Pe;async function Mm(i,e){let t=await fetch(Em+i+".bin.gz",{signal:e});if(!t.ok)throw Error("Gagal memuat petak "+i);return new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Fo(i){let e=i.onBeforeCompile;return i.onBeforeCompile=(t,n)=>{e.call(i,t,n),Object.assign(t.uniforms,{uOrigin:{value:Tm},uResident:{value:Do},uCoverage:{value:gu}}),t.vertexShader=`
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
      if (texture2D(uResident,cell/32.).r > .5) {
        ivec2 pixel = ivec2(floor(cell*128.));
        int bits = int(texelFetch(uCoverage,ivec2(pixel.x>>3,pixel.y),0).r*255.+.5);
        if ((bits & (1 << (pixel.x & 7))) != 0) transformed = vec3(0.);
      }
    `)},i}var h0=Fo(new xs({depthPacking:xo})),bu=new V(1/48,1/64,1/48);function Sm(i){let e=i.onBeforeCompile;return i.onBeforeCompile=(t,n)=>{e.call(i,t,n),t.vertexShader=t.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal.y *= .75;
#include <defaultnormal_vertex>`)},[i]}function Uy(i,e){let t=i.index.array,n=i.attributes.position.array,s=Array.from({length:16},()=>({box:new At,start:0,count:0})),r=new Uint8Array(t.length/3),a=new V;for(let h=0;h<t.length;h+=3){let f=t[h]*3,p=t[h+1]*3,d=t[h+2]*3,m=Math.max(0,Math.min(3,Math.floor(n[f]/9216+2))),b=Math.max(0,Math.min(3,Math.floor(n[f+2]/9216+2)))*4+m;r[h/3]=b;let g=s[b];g.count+=3,g.box.expandByPoint(a.fromArray(n,f)),g.box.expandByPoint(a.fromArray(n,p)),g.box.expandByPoint(a.fromArray(n,d))}let c=new Uint32Array(s.length),l=0;for(let h=0;h<s.length;h++){let f=s[h];f.start=c[h]=l,l+=f.count,f.box.min.multiply(bu),f.box.max.multiply(bu),f.box.translate(e)}let o=new t.constructor(t.length);for(let h=0;h<t.length;h+=3){let f=r[h/3],p=c[f];o[p]=t[h],o[p+1]=t[h+1],o[p+2]=t[h+2],c[f]+=3}i.index.array=o,i.userData.parts=s.filter(h=>h.count)}function wm(i,e){let t=i.geometry;t.clearGroups();let n;for(let s of t.userData.parts)e.intersectsBox(s.box)&&(n&&n.start+n.count===s.start?n.count+=s.count:(t.addGroup(s.start,s.count,0),n=t.groups[t.groups.length-1]));i.visible=t.groups.length>0}function ky(i,e){let t=new DataView(i),n=t.getUint32(0,!0),s=t.getUint32(4,!0),r=t.getUint32(8,!0),a=t.getUint32(12,!0);if(r+a+16!==i.byteLength||s%3)throw Error("Data petak tidak lengkap");let c=new Uint8Array(n*16),l=n>65535?new Uint32Array(s):new Uint16Array(s);l0.decodeVertexBuffer(c,n,16,new Uint8Array(i,16,r)),l0.decodeIndexBuffer(new Uint8Array(l.buffer),s,l.BYTES_PER_ELEMENT,new Uint8Array(i,16+r,a));let o=new Int16Array(c.buffer),h=new nt,f=new Int16Array(n*3),p=new Int8Array(n*3),d=e?null:new Uint8Array(n*3),m=e?null:new Uint8Array(n),u=e?new Uint16Array(n*4):null,b=e?new Int16Array(n):null;for(let g=0;g<n;g++){let v=g*8,_=g*3;f[_]=o[v],f[_+1]=o[v+1],f[_+2]=o[v+2];for(let x=0;x<3;x++)p[_+x]=c[v*2+6+x];if(e){for(let x=0;x<3;x++)u[g*4+x]=c[v*2+9+x];u[g*4+3]=o[v+6],b[g]=o[v+7]}else{for(let x=0;x<3;x++)d[_+x]=c[v*2+9+x];m[g]=c[v*2+12]}}return h.setAttribute("position",new $e(f,3)),h.setAttribute("normal",new $e(p,3,!0)),e?(h.setAttribute("aParcel",new $e(u,4)),h.setAttribute("aU",new $e(b,1))):(h.setAttribute("color",new $e(d,3,!0)),h.setAttribute("aRole",new $e(m,1))),h.setIndex(new $e(l,1)),h.computeBoundingSphere(),h}async function Am(i,e,t){let[n,s]=await Promise.all([fetch(Em+"tiles.json").then(m=>m.json()),Mm("coverage"),l0.ready]);if(s.byteLength!==4096*4096)throw Error("Ukuran peta tapak salah");let r=new Uint8Array(s),a=new Uint8Array(r.length/8);for(let m=0;m<r.length;m++)r[m]&&(a[m>>3]|=1<<(m&7));gu.image.data=a,gu.needsUpdate=Do.needsUpdate=!0;let c=e(106.82752125,-6.1836195);Tm.set(c.x,c.z);let l={m:Sm(Zp()),b:Sm(Xp())};l.d=l.m;let o=n.map(([m,u,b,g])=>{let v=new V(c.x+m*ym,0,c.z+u*ym),_=[...b].map(x=>{let S=g[x],E=new At(new V().fromArray(S),new V().fromArray(S,3));return{k:x,box:E.translate(v),mesh:null,request:null,retry:0}});return{x:m,z:u,center:v,key:(u+16)*32+m+16,parts:_}}),h=0;function f(m){let u=m.parts.filter(g=>g.k!=="d"&&g.visible),b=u.length&&u.every(g=>g.mesh)?255:0;Do.image.data[m.key]!==b&&(Do.image.data[m.key]=b,Do.needsUpdate=!0)}async function p(m,u,b){let g=u.request=new AbortController;h++;try{let v=u.k+m.x+"_"+m.z,_=await Mm(v,g.signal);if(g.signal.aborted||!u.visible)return;let x=new Mt(ky(_,u.k==="b"),l[u.k]);x.position.copy(m.center),x.scale.copy(bu),Uy(x.geometry,m.center),wm(x,b.tall),x.castShadow=u.k!=="d",x.receiveShadow=!0,x.name="jakarta/"+v,u.mesh=x,i.add(x),f(m),t()}catch(v){if(g.signal.aborted)return;u.retry=performance.now()+3e4,console.warn("Petak belum tersedia",m.x,m.z,v)}finally{h--,u.request=null}}By(i,e);let d=[];return(m,u,b)=>{if(b){d.length=0;for(let g of o){let v=g.center.distanceTo(m);for(let _ of g.parts){let x=_.k==="d";_.visible=!u.eco&&u.height<(x?910:3400)&&u.tall.intersectsBox(_.box),_.visible?_.mesh?wm(_.mesh,u.tall):d.push({tile:g,part:_,priority:v+(x?500:0)}):(_.request?.abort(),_.mesh&&(_.mesh.removeFromParent(),_.mesh.geometry.dispose(),_.mesh=null,t()))}f(g)}d.sort((g,v)=>g.priority-v.priority)}for(let g=0;g<d.length&&h<4;){let{tile:v,part:_}=d[g];_.mesh?d.splice(g,1):(!_.request&&performance.now()>=_.retry&&p(v,_,u),g++)}}}function By(i,e){let t=[];for(let s of[16,25,34]){let r=Math.round(s*1.4);for(let a=0;a<r;a++){let c=new Gs(new V(s,1.8,0),new V(s-2,26-s*.46,0),new V(s-7,1.8,0));t.push(new Ka(c,10,.25,4).rotateY(a*2*Math.PI/r))}}let n=new Mt(tt(t),new Pn({color:"#deefff",transparent:!0,opacity:.74,depthWrite:!1}));n.position.copy(e(106.82752125-492.038/110672.31794,-6.1836195-1256.34/110574)),i.add(n)}async function Rm(){let i=await fetch("data/dki.bin.gz");if(!i.ok)throw Error("Gagal memuat data DKI Jakarta");let e=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s=4+t;for(let r of n.tiles)r.blocks=new Int16Array(e,s,r.count*6),s+=r.blocks.byteLength,bm(r);if(s!==e.byteLength)throw Error("Ukuran data DKI tidak sesuai");return n}function Oy(){let i=[],e=[-.5,1,-.5],t=[-.5,1,.5],n=[.5,1,.5],s=[.5,1,-.5],r=[-.26,1.34,0],a=[.26,1.34,0];for(let[l,o]of[[e,t],[t,n],[n,s],[s,e]]){let h=[l[0],0,l[2]],f=[o[0],0,o[2]];i.push(...l,...h,...f,...l,...f,...o)}i.push(...e,...t,...r,...t,...n,...a,...t,...a,...r,...n,...s,...a,...s,...e,...r,...s,...r,...a);let c=new nt;return c.setAttribute("position",new He(i,3)),c.computeVertexNormals(),c}function zy(i,e,t,n){let s=e.y>12e3,r=s?i.land.filter(h=>Math.abs(h[0]-e.x)<4e3&&Math.abs(h[1]-e.y)<4e3):e.green,a=new Set,c=(h,f)=>Math.floor(h/7)*1e5+Math.floor(f/7),l=e.x+e.y>>>0,o=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;if(s)for(let h=0;h<e.blocks.length;h+=6){let f=e.x+e.blocks[h]/2,p=e.y+e.blocks[h+1]/2,d=Math.hypot(e.blocks[h+2],e.blocks[h+3])/8;for(let m=-d;m<d+7;m+=7)for(let u=-d;u<d+7;u+=7)a.add(c(f+m,p+u))}for(let h of r){let f=1/0,p=1/0,d=-1/0,m=-1/0;for(let b=0;b<h.length;b+=2)f=Math.min(f,h[b]),d=Math.max(d,h[b]),p=Math.min(p,h[b+1]),m=Math.max(m,h[b+1]);let u=Math.min(3200,(d-f)*(m-p)/(s?290:640));for(let b=0;b<u;b++){let g=f+o()*(d-f),v=p+o()*(m-p);if(s&&(g<e.bounds[0]||v<e.bounds[1]||g>e.bounds[2]||v>e.bounds[3]))continue;let _=c(g,v);!a.has(_)&&n(h,g,v)&&(t.push([g,v]),a.add(_))}}}function Cm(i,e,t,n,s,r,a,c,{minor:l,major:o,rivers:h,onDeck:f}){xm(e,n);let p=Oy(),d=Fo(jp()),m=a(),u=[],b=[],g=0,v=new V,_=new et,x=[22,20,16,12,9,6,4.5,4.2,9],S=[o,l,[],h],E=[],y=[];for(let w of i.tiles){let{blocks:C,count:T,x:M,y:D}=w;g+=T;for(let[q,Q]of w.roads){let K=q<=4?0:q<=6?1:q-5;S[K].push({pts:Q,w:x[q]}),q<5&&u.push({pts:Q,cls:q}),q===7&&b.push({pts:Q,cls:0})}for(let q of w.green)E.push([q]);for(let q of w.water)y.push([q]);let[P,A,U,k]=w.bounds,N=new At(new V(P,0,-k),new V(U,32,-A)).expandByScalar(40),G=s.variants[Math.abs(Math.floor(M/1e3)+Math.floor(D/1e3))%4];if(e.add(t,N,()=>{let q=[];for(let[K,le]of w.roads)if(!(K<1||K>4))for(let ye=2;ye<le.length;ye+=2){let he=le[ye]-le[ye-2],ue=le[ye+1]-le[ye-1],R=Math.hypot(he,ue),Y=x[K]/2+3;for(let te=10;te<R;te+=31)q.push([le[ye-2]+(te*he-Y*ue)/R,le[ye-1]+(te*ue+Y*he)/R])}zy(i,w,q,c);let Q=new Wt(G,s.tree,q.length);return Q.userData.trees=q.filter(([K,le])=>!f(K,le)),Q.position.set(M,0,-D),Q.receiveShadow=!0,Q},{level:q=>!q.eco&&q.height<6200?1:0,update(q,Q){q.castShadow=Q.height<6e3,q.count=0;let K=q.userData.trees;for(let le=0;le<K.length;le++){let[ye,he]=K[le];if(!Q.visible(ye,10,-he,24,!1))continue;let ue=.8+le%7*.08;q.setMatrixAt(q.count++,_.makeScale(ue,ue,ue).setPosition(ye-M,0,D-he))}Fn(q)}}),!T)continue;let O=new At,W=q=>C[q+5]>140||C[q+2]*C[q+3]>7680||q%24===0,j=0;for(let q=0;q<C.length;q+=6){let Q=M+C[q]/2,K=-D-C[q+1]/2,le=Math.hypot(C[q+2],C[q+3])/8;O.expandByPoint(v.set(Q-le,0,K-le)),O.expandByPoint(v.set(Q+le,C[q+5]/10+4,K+le)),W(q)&&j++}e.add(n,O,q=>{let Q=new Wt(p,d,q===2?j:T);return Q.position.set(M,0,-D),Q.customDepthMaterial=h0,Q.receiveShadow=!0,Q.userData.coarse=q===2,Q},{scaled:!0,level:q=>q.height>11500||q.eco?2:1,update(q,Q){q.castShadow=Q.height<6e3;let K=Q.contains(O);if(!(q.userData.full&&K)){q.userData.full=K,q.count=0;for(let le=0;le<C.length;le+=6){if(q.userData.coarse&&!W(le))continue;let ye=C[le]/2,he=-C[le+1]/2,ue=C[le+5]/10,R=C[le+2]/4,Y=C[le+3]/4,te=C[le+4]/1e3;!K&&!Q.visible(M+ye,ue/2,he-D,.5*Math.sqrt(R*R+Y*Y+ue*ue)+4)||(Y>R&&([R,Y]=[Y,R],te+=Math.PI/2),_.makeRotationY(te).scale(v.set(R,ue,Y)).setPosition(ye,0,he),q.setMatrixAt(q.count++,_))}Fn(q)}}})}return r.lines(S[2],1.3,m),r.flat(E,.3,s.park),r.flat(y,.6,s.water),{buildings:g,roads:u,rails:b}}var Pm={office:["Perkantoran","#8dd8ff"],station:["Stasiun","#ffd478"],busway:["Halte TransJakarta","#76def5"],mall:["Mal","#ffadcb"],apartments:["Apartemen dan rusun","#cfb7ff"],market:["Pasar","#ffbc83"],hotel:["Hotel","#a3eeee"],park:["Taman","#a3ed98"],culture:["Wisata dan budaya","#f8e6a1"],health:["Rumah sakit","#ff8d87"],campus:["Kampus","#aabbff"],transit:["Terminal dan dermaga","#ffc166"],landmark:["Kawasan dan ikon","#d6ef57"]};async function Im(){let i=await fetch("data/places.bin.gz");if(!i.ok)throw Error("Gagal memuat lokasi DKI Jakarta");return new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).json()}function xu(i){let e=new Map;for(let t of i){let n=Math.floor(t.x/600)+","+Math.floor(t.z/600);e.has(n)||e.set(n,{box:new At,items:[]});let s=e.get(n);s.items.push(t),s.box.expandByPoint(t)}return[...e.values()]}var Hy={"PGN Pusat":"office","Gedung DPR/MPR":"office","Stasiun Gambir":"station","Pasar Tanah Abang":"market","Pasar Senen":"market","Lapangan Banteng":"park","Taman Suropati \xB7 Menteng":"park","Gelora Bung Karno":"culture","Taman Mini":"culture",Ragunan:"culture",Monas:"culture"};function Gy(i,e,t){let n=[],s=new V,r=a=>a.replace(/ (Bank Syariah Indonesia|Bank Jakarta|Summarecon Mall|Headquarters|Indomaret|Mastercard|BCA|TUKU|VISA)$/,"");return(a,c,l)=>{let o=innerWidth,h=innerHeight,f=e.state.mode,p=[],d=[];if(c&&a.height<(f?6500:1700))for(let m of e.markers){if(!f&&l&&l!==(m.cars?"station":"busway"))continue;s.set(m.x,m.y,m.z).applyMatrix4(a.previous);let u=Math.round((1+s.x)*o/2),b=Math.round((1-s.y)*h/2);if(Math.abs(s.z)>1||u<12||u>o-12||b<92||b>h-(o<=980?142:96))continue;let g=Math.max(8,Math.min(o-258,u-125));b<(f?173:134)&&(g<320||g+250>o-180)||p.push({run:m,x:u,y:b,left:g,score:m===e.state.tracked?-1:s.x**2+s.y**2})}p.sort((m,u)=>m.score-u.score);for(let m of p){if(d.some(w=>Math.abs(w.left-m.left)<258&&Math.abs(w.y-m.y)<72))continue;let{run:u,x:b,y:g,left:v}=m,_=d.length;if(d.push(m),!n[_]){let w=document.createElement("div");w.className="vehicle-label",w.innerHTML="<div><b></b><span></span></div><div><time></time><span></span><strong></strong></div>",i.append(w),n.push(w)}let x=n[_],[S,E]=x.children;x.hidden=!1,x.style.transform="translate("+v+"px,"+(g-66)+"px)",x.style.setProperty("--pin",b-v+"px"),x.run!==u&&(x.run=u,x.dataset.tripId=u.id,x.dataset.routeId=u.route.id,x.style.setProperty("--route",u.route.color),S.firstChild.textContent=c0(u),S.lastChild.textContent=r(u.from)+" \u2192 "+r(u.to));let y=Math.round(u.speed)+" km/jam";if(E.lastChild.textContent!==y&&(E.lastChild.textContent=y),x.call!==u.call||x.stopped!==u.stopped){x.call=u.call,x.stopped=u.stopped;let w=u.stopped?u.call.depart:u.call.scheduledArrival;E.firstChild.textContent=(u.cars?"":"\u2248 ")+Ro(w+u.shift),E.children[1].textContent=(u.stopped?"Di ":"\u2192 ")+r(u.call.name)}if(d.length>=(f?12:5))break}for(let m=d.length;m<n.length;m++)n[m].hidden=!0;for(let[m,u]of t)u.hidden=d.some(b=>Math.abs(b.left+125-m.left)<130+m.width/2&&m.top>b.y-71&&m.top<b.y+24)}}function Lm(i,e,t,n,s,r){for(let[d,[m]]of Object.entries(Pm))n.add(new Option(m,d));let a=i.filter(([d])=>d!=="Stasiun Gambir").map(([d,m,u])=>({name:d,x:m.x,y:m.y,z:m.z,d:u,kind:Hy[d]||"landmark",rank:0}));for(let[d,m,u,b,g,v]of e)(b!=="station"||d==="Stasiun Jakarta Gudang")&&a.push({name:d,x:m,y:v,z:u,kind:b,rank:g});a.push(...r.labels);let c=xu(a),l=document.createElement("canvas").getContext("2d");l.font="600 11px system-ui";let o=new Map,h=Gy(t,r,o),f=new V,p=null;return(d,m,u)=>{let b=n.value,g=innerWidth,v=innerHeight,_=r.state.mode||r.state.route,x=[u,b,g,v,r.state.revision].join("/");if(!m&&x===p)return h(d,u,b);p=x;let S=[],E=d.height*Math.min(1,780/v),y=E<1250?3:E<2400?2:E<5500?1:0;if(u){for(let T of c)if(!(!d.tall.intersectsBox(T.box)&&!d.world.intersectsBox(T.box)))for(let M of T.items){if(_){if(!M.stop||!M.stop.routes.some(r.active))continue}else if(b?M.kind!==b:M.rank>y)continue;if(f.set(M.x,M.y*(M.stop?1:d.scale),M.z).applyMatrix4(d.previous),Math.abs(f.z)>1||Math.abs(f.x)>1||Math.abs(f.y)>1)continue;let D=(f.x+1)*g/2,P=(1-f.y)*v/2;M.width??(M.width=Math.min(202,Math.ceil(l.measureText(M.name).width)+30));let A=M.width/2+5;D<A||D>g-A||P<28||P>v-15||P<(_?128:88)&&(D-A<315||D+A>g-195)||P>v-(g<=980?165:113)&&Math.abs(D-g/2)<A+(g<=980?205:395)||P>v-(g<=980?295:205)&&(D-A<180||D+A>g-78)||(M.left=D,M.top=P,M.score=M.rank*3+f.x**2+f.y**2,S.push(M))}}S.sort((T,M)=>T.score-M.score);let w=[],C=Math.min(36,Math.max(8,Math.floor(g*v/39e3)));for(let T of S){if(w.some(D=>Math.abs(D.left-T.left)<(D.width+T.width)/2+9&&Math.abs(D.top-T.top)<31))continue;w.push(T);let M=o.get(T);if(!M){M=document.createElement("button"),M.className="tag",T.stop&&(M.dataset.stopId=T.stop.id);let D=document.createElement("span");D.textContent=T.name,M.append(D);let[P,A]=Pm[T.kind];M.title=P+" \xB7 "+T.name,M.style.setProperty("--dot",T.stop?.routes[0].color||A),M.onclick=()=>s(T),o.set(T,M),t.append(M)}if(M.style.transform="translate(-50%,-100%) translate("+Math.round(T.left)+"px,"+Math.round(T.top)+"px)",w.length>=C)break}for(let[T,M]of o)w.includes(T)||(M.remove(),o.delete(T));h(d,u,b)}}var Dm=-3601.47,Fm=4134.28,Um=.0379,u0=Math.cos(Um),f0=Math.sin(Um),No=42.2;function Nm(i,e,t,n,s){let r=i.getLength(),a=new Pe,c=new Pe;return{id:s,kind:"gbk",x:Dm,z:Fm,y:e+1,base:e,count:t,speed:n,length:r,sample(l,o){let h=l/r%1;i.getPointAt(h,a),i.getPointAt((h+.4/r)%1,c),c.sub(a).normalize(),o.x=Dm+u0*a.x-f0*a.y,o.z=Fm+f0*a.x+u0*a.y,o.dx=u0*c.x-f0*c.y,o.dz=f0*c.x+u0*c.y}}}function km(){let i=[];for(let e=0;e<5;e++){let t=140.6+e*1.9,n=168.3+e*2.3,s=new bs(0,0,t,n,0,2*Math.PI,!0);i.push(Nm(s,1.53125,84-e*5,2.35+e*.31,9e4+e))}for(let e=0;e<4;e++){let t=36.5+(2*e+.5)*1.22,n=new Vs;n.moveTo(t,No),n.lineTo(t,-No),n.absarc(0,-No,t,0,-Math.PI,!0),n.lineTo(-t,No),n.absarc(0,No,t,Math.PI,0,!0),i.push(Nm(n,1.65625,13,3.05+e*.28,90010+e))}return i}var St=0,Bt=1,dt=2,xn=3,pt=4,lr=5,xt=6,un=7,Vm=8,Ii=9,rt=10,Ft=11,Zn=12,Pi=13,Uo=14,ko=15,Vy=16,cr=17,Bo=18,Oo=19,Wy=20,vu=21,vi=22,a8=Object.freeze(["pelvis","spine","chest","neck","head","clavicle_L","upperArm_L","forearm_L","hand_L","clavicle_R","upperArm_R","forearm_R","hand_R","thigh_L","shin_L","foot_L","toe_L","thigh_R","shin_R","foot_R","toe_R","backpack"]),qy=new Int8Array([-1,0,1,2,3,2,5,6,7,2,9,10,11,0,13,14,15,0,17,18,19,2]),Nn=new Float32Array([0,.92,0,0,1.07,0,0,1.27,0,0,1.46,0,.004,1.56,0,0,1.415,-.075,0,1.405,-.195,0,1.15,-.21,0,.9,-.21,0,1.415,.075,0,1.405,.195,0,1.15,.21,0,.9,.21,0,.9,-.095,0,.48,-.095,0,.085,-.095,.115,.024,-.095,0,.9,.095,0,.48,.095,0,.085,.095,.115,.024,.095,-.145,1.22,0]),Du=0,Ho=1,sa=2,_u=3,Bm=4,Xy=5,yu=6,Mu=7,jy=8,Su=9,Yy=10,Wm=11,Un=12,o8=Object.freeze(["idle","walk","jog","sprint","turn_L","turn_R","stair_up","stair_dn","sit","stumble","duck_cover","fall_prone"]);var Fu=1,Ky=2,Jy=3,Nu=4,Zy=5,$y=6,Qy=7,e3=8,m0=8,t3=Un+m0,na=0,sr=1,Om=2,n3=3,wu=4,zm=5,Eu=6,ia=7,Hm=8,Tu=9,Au=10,Vo=11,Ru=12,qm=13,i3=14,s3=15,Go=16;var Gm=Object.freeze([{id:0,key:"office",label:"Office Worker",baseArch:1,scaleX:1,scaleY:1.01,scaleZ:.98,speedMul:1.02,prop:"briefcase",colors:["#f3f4f6","#dbeafe","#e2e8f0","#7c4a2d","#1e3a5f","#4b5563"]},{id:1,key:"executive",label:"Executive",baseArch:1,scaleX:1.04,scaleY:1.05,scaleZ:1.04,speedMul:1,prop:"briefcase",colors:["#182234","#262b33","#1f2937","#2c2520"]},{id:2,key:"ojol",label:"Ojol Driver",baseArch:7,scaleX:1.02,scaleY:1,scaleZ:1.02,speedMul:1.14,prop:"gofood_bag",colors:["#00aa13","#009e3d","#0b7a2c"]},{id:3,key:"pkl",label:"PKL Vendor",baseArch:7,scaleX:1.02,scaleY:.98,scaleZ:1.04,speedMul:.92,prop:"tray",colors:["#b91c1c","#d97706","#1d4ed8","#374151","#0f766e"]},{id:4,key:"satpam",label:"Satpam Security",baseArch:8,scaleX:1.06,scaleY:1.04,scaleZ:1.06,speedMul:.95,prop:"none",colors:["#f1efe6","#e6dfc8","#d7e3f4"]},{id:5,key:"courier",label:"Courier",baseArch:7,scaleX:1,scaleY:1,scaleZ:1,speedMul:1.16,prop:"parcel",colors:["#ea580c","#dc2626","#1d4ed8","#f59e0b"]},{id:6,key:"waiter",label:"Waiter / Barista",baseArch:8,scaleX:.96,scaleY:.99,scaleZ:.95,speedMul:1.06,prop:"tray",colors:["#b91c1c","#14532d","#1f2937","#f8fafc"]},{id:7,key:"student",label:"Student",baseArch:2,scaleX:.91,scaleY:.93,scaleZ:.9,speedMul:1.08,prop:"none",colors:["#f8fafc","#f1f5f9"]},{id:8,key:"cleaner",label:"Cleaning Service",baseArch:8,scaleX:.98,scaleY:.97,scaleZ:.98,speedMul:.92,prop:"broom",colors:["#0284c7","#0d9488","#2563eb"]},{id:9,key:"construction",label:"Construction Worker",baseArch:8,scaleX:1.06,scaleY:1.02,scaleZ:1.06,speedMul:.96,prop:"parcel",colors:["#facc15","#f97316","#84cc16"]},{id:10,key:"parking",label:"Parking Attendant",baseArch:8,scaleX:1.02,scaleY:.99,scaleZ:1.02,speedMul:.94,prop:"none",colors:["#f97316","#eab308","#22c55e"]},{id:11,key:"jogger",label:"Jogger",baseArch:5,scaleX:.96,scaleY:1.02,scaleZ:.95,speedMul:1.45,prop:"none",colors:["#ef4444","#2563eb","#10b981","#f59e0b","#06b6d4","#ec4899"]},{id:12,key:"cyclist",label:"Cyclist",baseArch:5,scaleX:.98,scaleY:1.02,scaleZ:.97,speedMul:1.25,prop:"none",colors:["#eab308","#ef4444","#0ea5e9","#10b981"]},{id:13,key:"resident",label:"Resident",baseArch:4,scaleX:1,scaleY:.99,scaleZ:1.01,speedMul:.96,prop:"shopping",colors:["#9f1239","#0f766e","#b45309","#4338ca","#e5e7eb","#d97706"]},{id:14,key:"child",label:"Child / Youth",baseArch:4,scaleX:.78,scaleY:.74,scaleZ:.78,speedMul:1.08,prop:"none",colors:["#f43f5e","#38bdf8","#fbbf24","#34d399","#a78bfa"]},{id:15,key:"elder",label:"Senior Resident",baseArch:4,scaleX:.95,scaleY:.91,scaleZ:.97,speedMul:.74,prop:"none",colors:["#e7e5e4","#d6cfc2","#78350f","#475569","#57534e"]},{id:16,key:"tourist",label:"Tourist / Guest",baseArch:3,scaleX:1.03,scaleY:1.05,scaleZ:1.01,speedMul:.92,prop:"suitcase",colors:["#f97316","#06b6d4","#f43f5e","#facc15","#ffffff"]},{id:17,key:"musician",label:"Street Musician",baseArch:6,scaleX:.98,scaleY:1,scaleZ:.98,speedMul:.9,prop:"guitar",colors:["#334155","#7f1d1d","#1e293b","#713f12"]}]);var rr=256,zo=128,Ts=32,Xm=24,Iu=120,ts=new Float32Array([0,1.36,1.92,2.6,.5,.5,.96,.96,0,.8,0,0]),c8=new Float32Array([3.2,1.05,.74,.58,.76,.76,.96,.92,4,.82,1.45,.8]),r3=new Uint8Array([1,1,1,1,1,1,1,1,1,1,1,0]),l8=new Float32Array([1,2.8,3,.92,2.2,1.15,3.2,2.4,2]),ar=new Float32Array([1,.5,.36,.28,.5,.5,.5,.5,1,.48,1,1]);var d0=Math.PI*2,or=.42,ea=.395,hr=.085;function As(i,e,t){return i<e?e:i>t?t:i}function p0(i,e,t){let n=As((i-e)/(t-e||1e-6),0,1);return n*n*(3-2*n)}function Rs(i,e=0){let t=Math.imul((i*10007|0)^(e|0),668265261)>>>0;return t^=t>>>15,t=Math.imul(t,2246822507)>>>0,t^=t>>>13,(t>>>0)/4294967296}function a3(i,e,t){let n=i[0],s=i[1],r=i[2],a=i[3],c=e[0],l=e[1],o=e[2],h=e[3];return t[0]=a*c+n*h+s*o-r*l,t[1]=a*l-n*o+s*h+r*c,t[2]=a*o+n*l-s*c+r*h,t[3]=a*h-n*c-s*l-r*o,t}function jm(i,e,t,n){let s=Math.cos(i*.5),r=Math.sin(i*.5),a=Math.cos(e*.5),c=Math.sin(e*.5),l=Math.cos(t*.5),o=Math.sin(t*.5),h=r*a*l+s*c*o,f=s*c*l-r*a*o,p=s*a*o-r*c*l,d=s*a*l+r*c*o,m=1/(Math.hypot(h,f,p,d)||1);return n[0]=h*m,n[1]=f*m,n[2]=p*m,n[3]=d*m,n}function Lu(i,e,t,n,s){let r=i[0],a=i[1],c=i[2],l=i[3],o=2*(a*n-c*t),h=2*(c*e-r*n),f=2*(r*t-a*e);return s[0]=e+l*o+(a*f-c*h),s[1]=t+l*h+(c*o-r*f),s[2]=n+l*f+(r*h-a*o),s}function o3(i,e,t,n,s,r){let a=1/(Math.hypot(i[0],i[1],i[2],i[3])||1),c=i[0]*a,l=i[1]*a,o=i[2]*a,h=i[3]*a;s[0]=c,s[1]=l,s[2]=o,s[3]=h,r[0]=.5*(e*h+t*o-n*l),r[1]=.5*(-e*o+t*h+n*c),r[2]=.5*(e*l-t*c+n*h),r[3]=.5*(-e*c-t*l-n*o)}function ta(i,e,t,n,s){let r=t-i,a=n-e,c=or+ea-.002,l=As(Math.hypot(r,a),.14,c),o=Math.atan2(r,-a),h=As((or*or+l*l-ea*ea)/(2*or*l),-1,1),f=As((or*or+ea*ea-l*l)/(2*or*ea),-1,1),p=Math.acos(h),d=Math.acos(f);return s[0]=o+p,s[1]=-(Math.PI-d),s}function Ym(){let i=[],e=[],t=[],n=[],s=[],r=[],a=[],c=(d,m,u,b,g,v,_,x,S)=>{let E=i.length/3;i.push(d,m,u);let y=Math.hypot(b,g,v)||1;return e.push(b/y,g/y,v/y),t.push(_[0],_[1],_[2]),n.push(x,x),s.push(1,0),r.push(S),E},l=(d,m)=>{let u=[];for(let E=0;E<d.length;E++){let y=d[E],w=i.length/3;u.push(w);for(let C=0;C<m;C++){let T=C/m*d0,M=Math.cos(T),D=Math.sin(T);c(y.cx+y.rx*M,y.y,y.cz+y.rz*D,M/Math.max(.02,y.rx),y.ny||0,D/Math.max(.02,y.rz),y.rgb,y.b0,y.pCode)}}for(let E=0;E<d.length-1;E++){let y=u[E],w=u[E+1];for(let C=0;C<m;C++){let T=(C+1)%m,M=y+C,D=y+T,P=w+T,A=w+C;a.push(M,A,D,D,A,P)}}let b=d[0],g=c(b.cx,b.y,b.cz,0,-1,0,b.rgb,b.b0,b.pCode),v=u[0];for(let E=0;E<m;E++)a.push(g,v+E,v+(E+1)%m);let _=d[d.length-1],x=c(_.cx,_.y,_.cz,0,1,0,_.rgb,_.b0,_.pCode),S=u[d.length-1];for(let E=0;E<m;E++)a.push(x,S+(E+1)%m,S+E)},o=[.64,.46,.34],h=[1,1,1],f=[.09,.07,.06];l([{y:.88,cx:0,cz:0,rx:.098,rz:.145,rgb:h,b0:dt,pCode:1,ny:-.25},{y:1.24,cx:.008,cz:0,rx:.12,rz:.178,rgb:h,b0:dt,pCode:1},{y:1.45,cx:.002,cz:0,rx:.088,rz:.165,rgb:h,b0:dt,pCode:1,ny:.35}],5),l([{y:1.48,cx:.006,cz:0,rx:.052,rz:.052,rgb:o,b0:pt,pCode:0,ny:-.45},{y:1.63,cx:.012,cz:0,rx:.094,rz:.086,rgb:o,b0:pt,pCode:0},{y:1.74,cx:.002,cz:0,rx:.054,rz:.05,rgb:o,b0:pt,pCode:0,ny:.7}],5),l([{y:1.6,cx:-.014,cz:0,rx:.102,rz:.096,rgb:f,b0:pt,pCode:3},{y:1.755,cx:-.004,cz:0,rx:.058,rz:.054,rgb:f,b0:pt,pCode:3,ny:.8}],5);for(let[d,m]of[[-1,xt],[1,rt]]){let u=.212*d;l([{y:.86,cx:.006,cz:u,rx:.036,rz:.034,rgb:h,b0:m,pCode:1},{y:1.41,cx:0,cz:.195*d,rx:.052,rz:.05,rgb:h,b0:m,pCode:1,ny:.3}],4)}l([{y:.78,cx:0,cz:0,rx:.09,rz:.136,rgb:h,b0:St,pCode:2},{y:.96,cx:0,cz:0,rx:.104,rz:.152,rgb:h,b0:St,pCode:2}],5);for(let[d,m]of[[-1,Pi],[1,cr]]){let u=.095*d;l([{y:0,cx:.025,cz:u,rx:.056,rz:.048,rgb:h,b0:m,pCode:2},{y:.48,cx:.002,cz:u,rx:.062,rz:.058,rgb:h,b0:m,pCode:2},{y:.88,cx:0,cz:u,rx:.076,rz:.072,rgb:h,b0:m,pCode:2}],4)}let p=new nt;return p.setAttribute("position",new $e(new Float32Array(i),3)),p.setAttribute("normal",new $e(new Float32Array(e),3)),p.setAttribute("color",new $e(new Float32Array(t),3)),p.setAttribute("aSkinIdx",new $e(new Float32Array(n),2)),p.setAttribute("aSkinWgt",new $e(new Float32Array(s),2)),p.setAttribute("aPaint",new $e(new Float32Array(r),1)),p.setIndex(new $e(new Uint16Array(a),1)),p.computeBoundingSphere(),p}function Km(i,e=null){let t=new Kn(1,1);t.rotateX(-Math.PI*.5);let n=64,s=new Uint8Array(n*n*4);for(let l=0;l<n;l++)for(let o=0;o<n;o++){let h=(o+.5)/n*2-1,f=(l+.5)/n*2-1,p=h*h+f*f,d=p>=1?0:Math.pow(1-p,1.85),m=(l*n+o)*4;s[m]=10,s[m+1]=14,s[m+2]=22,s[m+3]=Math.round(d*175)}let r=new gn(s,n,n,Jt);r.minFilter=kt,r.magFilter=kt,r.generateMipmaps=!1,r.flipY=!1,r.colorSpace=Gn,r.needsUpdate=!0;let a=new Pn({map:r,transparent:!0,opacity:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,clippingPlanes:e}),c=new Wt(t,a,i);return c.name="pedContactShadows",c.instanceMatrix.setUsage(xi),c.castShadow=!1,c.receiveShadow=!1,c.frustumCulled=!1,c.renderOrder=2,c.layers.set(1),c.count=0,{mesh:c,mat:a,geo:t,tex:r,dispose(){t.dispose(),a.dispose(),r.dispose()}}}function c3(i){let e=i>>>0^2654435769;return e=Math.imul(e^e>>>16,2246822507)>>>0,e=Math.imul(e^e>>>13,3266489909)>>>0,(e^e>>>16)>>>0&16777215}function Jm(i=.45,e=.5,t=0){let n=As(Math.round(i*15),0,15),s=As(Math.round(e*15),0,15);return(n<<4|s)+As(t,0,1)*.99}function l3({styleId:i=0,patternId:e=0,headgearId:t=0,bottomStyle:n=0,sleeveHem:s=0,accMask:r=0,ageBand:a=2,mesoAutoPhase:c=!1}={}){return i&31|(e&7)<<5|(t&7)<<8|(n&7)<<11|(s&7)<<14|(r&7)<<17|(a&3)<<20|(c?1:0)<<22}function Cu(i,e,t,n){i=(i%1+1)%1;let s=t<.5?t*(1+e):t+e-t*e,r=2*t-s,a=c=>{let l=c<0?c+1:c>1?c-1:c;return l<1/6?r+(s-r)*6*l:l<1/2?s:l<2/3?r+(s-r)*(2/3-l)*6:r};return n[0]=a(i+1/3),n[1]=a(i),n[2]=a(i-1/3),n}function Uu(i,e=0,t=0,n=.4,s=!1,r=!1){let a=c3(i),c=(a&255)/255,l=(a>>>8&255)/255,o=(a>>>16&255)/255,h=Rs(i,31337),f=Rs(i,54121),p=t===Om||t===wu||t===Eu||t===ia||t===Tu||t===Au||t===Hm,d=2;t===i3?d=0:t===s3?d=3:t===ia||c<.2?d=1:c>.88&&!p&&(d=3);let m=d===0?.06+l*.14:d===1?.22+l*.16:d===3?.76+l*.24:.36+l*.4,u=As(.18+(o+h)*.42+(d===3?.08:0),.05,.96),b=d===0?.7+h*.15:d===1?.89+h*.12:d===3?.88+h*.1:.91+h*.19,g=(.87+u*.28)*(d===0?.88:1),v=d===0?.82+f*.16:d===3?.7+f*.18:d===1?1.02+f*.18:.92+f*.22,_=0;t===sr?_=f<.72?4:5:t===na?_=s?f<.56?1:5:f<.34?5:f<.52?4:f<.66?2:f<.78?1:f<.88?7:0:t===Eu||t===n3||t===Tu||t===Au?_=6:p||(_=s&&f<.34||f<.16?1:f<.36?7:f<.54?2:f<.68?3:f<.8?4:0);let x=l<.48?0:1;t===Om||t===Ru?x=5:t===Tu?x=6:t===wu||t===Eu||t===zm||t===Au?x=4:d===3&&o<.56?x=h<.55?7:3:o<.32?x=2:s&&o<.48||o<.38?x=3:o>.82&&(x=4);let S=h<.32?0:h<.64?1:2;t===ia?S=7:t===Vo||t===Ru?S=6:t===Go||d===0&&f<.55?S=3:!p&&x===2?S=f<.52?5:f<.78?4:0:!p&&x===1&&h>.62&&t!==sr&&(S=f<.55?4:5);let E=0;x===2||t===sr||t===wu||_===7||_===2?E=0:t===Vo||t===Ru||t===Go?E=2:E=f<.36?0:f<.64?1:2;let y=t===ia||t===na||t===zm||h>.64?1:0,w=t===sr||t===Go||n>.45&&l>.74||d===3&&l>.5?2:0,C=t===na||t===sr||t===Hm?4:0,T=y|w|C,M=[.7,.7,.7];if(p){let D=Gm[t]||Gm[0],P=D.colors[a%D.colors.length];M[0]=(P>>16&255)/255,M[1]=(P>>8&255)/255,M[2]=(P&255)/255}else if(s&&_===1){let D=c<.35?.06+l*.06:c<.6?.58+l*.08:c<.8?.96+l*.06:.38+l*.1;Cu(D,.36+o*.34,.26+h*.28,M)}else if(t===na||t===sr){let D=c<.45?.56+l*.08:c<.75?.08+l*.12:l,P=o<.45?.04+h*.14:.18+h*.28,A=t===sr?.14+f*.2:.46+f*.44;Cu(D,P,A,M)}else{let D=.22+o*(.52-n*.14),P=.26+h*.56;Cu(c,D,P,M)}return{seed24:a,ageBand:d,ageNorm:m,buildNorm:u,scaleX:g,scaleY:b,scaleZ:g*(.95+f*.1),speedMul:v,rgb:M,traitWord:l3({styleId:t,patternId:_,headgearId:x,bottomStyle:S,sleeveHem:E,accMask:T,ageBand:d,mesoAutoPhase:r})}}var h3=(()=>{let i=new Float32Array(m0*vi),e=(t,n,s)=>{i[t*vi+n]=s};e(0,Bt,.15),e(0,dt,.28),e(0,xn,.85),e(0,pt,.95),e(0,lr,.25),e(0,xt,.38),e(0,un,.55),e(0,Vm,.6),e(0,Ii,.88),e(0,rt,1),e(0,Ft,1),e(0,Zn,1),e(1,Bt,.1),e(1,dt,.2),e(1,xn,.22),e(1,pt,.22),e(1,Ii,.9),e(1,rt,1),e(1,Ft,1),e(1,Zn,1),e(2,Bt,.18),e(2,dt,.32),e(2,xn,.65),e(2,pt,.72),e(2,Ii,.95),e(2,rt,1),e(2,Ft,1),e(2,Zn,1),e(3,Bt,.25),e(3,dt,.42),e(3,xn,.8),e(3,pt,.88);for(let t=lr;t<=Zn;t++)e(3,t,.95);e(4,Bt,.22),e(4,dt,.36),e(4,xn,.55),e(4,pt,.65),e(4,Ii,.92),e(4,rt,1),e(4,Ft,1),e(4,Zn,1),e(5,Bt,.28),e(5,dt,.45),e(5,xn,.78),e(5,pt,.85);for(let t=lr;t<=Zn;t++)e(5,t,.96);e(6,Bt,.16),e(6,dt,.3),e(6,xn,.35),e(6,pt,.35);for(let t=lr;t<=Zn;t++)e(6,t,.98);e(7,Bt,.24),e(7,dt,.42),e(7,xn,.7),e(7,pt,.75);for(let t=lr;t<=Zn;t++)e(7,t,.96);return i})();function u3(i,e,t,n,s,r){let a=.5*e*t;if(i<=t){let c=i/t,l=a-e*i,o=Math.max(0,1-c*4.5)*.2,h=Math.max(0,(c-.72)/.28),f=hr+s*(1-c)+h*h*.035,p=o-h*.34,d=h*.34;r[0]=l,r[1]=f,r[2]=p,r[3]=d}else{let c=(i-t)/(1-t),l=c*c*c*(10+c*(-15+6*c)),o=-a+2*a*l,h=Math.sin(c*Math.PI),f=hr+n*(h*h*.65+h*.35)+s*l,p=-.24*(1-c)+.16*p0(c,.55,.98),d=.08*(1-c);r[0]=o,r[1]=f,r[2]=p,r[3]=d}return r}function f3(i,e,t,n,s,r){t.fill(0),n[0]=0,n[1]=0,n[2]=0;let a=(e%1+1)%1,c=a*d0,l=(o,h,f,p,d,m)=>{let u=t[St*3+0],b=t[St*3+1],g=t[St*3+2],v=[0,0,0,1],_=[0,0,0];jm(u,b,g,v);let x=Nn[St*3+1];for(let S=0;S<2;S++){let E=(a+S*.5)%1;u3(E,o,h,f,p,r);let y=S===0?Pi:cr,w=S===0?Uo:Bo,C=S===0?ko:Oo,T=S===0?Vy:Wy,M=S===0?-1:1,D=Nn[y*3+0]-Nn[St*3+0],P=Nn[y*3+1]-x,A=Nn[y*3+2]-Nn[St*3+2];Lu(v,D,P,A,_);let U=n[0]+_[0]+d,k=x+n[1]+_[1];ta(U,k,r[0],r[1],s),t[y*3+0]=-u+m*M,t[y*3+1]=-b,t[y*3+2]=s[0]-g,t[w*3+2]=s[1],t[C*3+2]=r[2]-(s[0]+s[1]),t[T*3+2]=r[3]}};if(i===Du){let o=Math.sin(c),h=Math.sin(c*2);n[1]=-.014+h*.004,n[2]=o*.018,t[St*3+0]=o*.025,t[Bt*3+0]=-o*.022,t[Bt*3+2]=-.02+h*.012,t[dt*3+2]=-.015+h*.014,t[xn*3+1]=Math.sin(c)*.08,t[pt*3+1]=Math.sin(c+.4)*.14,t[pt*3+2]=-.02+Math.sin(c*2)*.02,t[xt*3+0]=.08,t[xt*3+2]=.04+Math.sin(c)*.03,t[un*3+2]=.18+h*.03,t[rt*3+0]=-.08,t[rt*3+2]=.04-Math.sin(c)*.03,t[Ft*3+2]=.2-h*.03;let f=Nn[Pi*3+1]+n[1];ta(0,f,.015,hr,s),t[Pi*3+2]=s[0],t[Uo*3+2]=s[1],t[ko*3+2]=-(s[0]+s[1]),ta(0,f,-.015,hr,s),t[cr*3+2]=s[0],t[Bo*3+2]=s[1],t[Oo*3+2]=-(s[0]+s[1])}else if(i===Ho){let o=Math.sin(c*2);n[1]=-.062+.026*(.5-.5*Math.cos(c*2)),n[2]=Math.sin(c)*.022;let h=Math.cos(c)*.085;t[St*3+0]=Math.sin(c)*.04,t[St*3+1]=h,t[St*3+2]=-.04,t[Bt*3+1]=-h*.85,t[dt*3+1]=-h*.85,t[dt*3+2]=-.035,t[xn*3+1]=h*.65,t[pt*3+2]=.045;let f=Math.cos(c);t[lr*3+1]=-f*.06,t[xt*3+0]=.06,t[xt*3+2]=-.42*f+.04,t[un*3+2]=.22+Math.max(0,-f)*.36,t[Ii*3+1]=f*.06,t[rt*3+0]=-.06,t[rt*3+2]=.42*f+.04,t[Ft*3+2]=.22+Math.max(0,f)*.36,t[vu*3+2]=o*.035,l(ts[Ho],ar[Ho],.095,0,0,.01)}else if(i===sa){let o=-Math.cos((a*2-.18)*d0);n[1]=-.072+.044*(.5+.5*o),n[2]=Math.sin(c)*.018;let h=Math.cos(c)*.11;t[St*3+1]=h,t[St*3+2]=-.1,t[Bt*3+1]=-h*.9,t[dt*3+1]=-h*.9,t[dt*3+2]=-.08,t[pt*3+2]=.14;let f=Math.cos(c);t[xt*3+0]=.1,t[xt*3+2]=-.72*f-.06,t[un*3+2]=1.28+Math.max(0,-f)*.25,t[rt*3+0]=-.1,t[rt*3+2]=.72*f-.06,t[Ft*3+2]=1.28+Math.max(0,f)*.25,t[vu*3+2]=o*.06,l(ts[sa],ar[sa],.2,0,0,.015)}else if(i===_u){let o=-Math.cos((a*2-.14)*d0);n[1]=-.088+.055*(.5+.5*o);let h=Math.cos(c)*.15;t[St*3+1]=h,t[St*3+2]=-.18,t[Bt*3+1]=-h,t[dt*3+1]=-h,t[dt*3+2]=-.14,t[pt*3+2]=.24;let f=Math.cos(c);t[xt*3+0]=.14,t[xt*3+2]=-1.05*f,t[un*3+2]=1.48,t[rt*3+0]=-.14,t[rt*3+2]=1.05*f,t[Ft*3+2]=1.48,t[vu*3+2]=o*.09,l(ts[_u],ar[_u],.29,0,0,.02)}else if(i===Bm||i===Xy){let o=i===Bm?1:-1;n[1]=-.042+.018*Math.abs(Math.sin(c)),t[St*3+0]=-o*.07,t[St*3+1]=o*.08*Math.sin(c),t[Bt*3+1]=o*.14,t[dt*3+1]=o*.18,t[xn*3+1]=o*.16,t[pt*3+1]=o*.22;let h=Math.cos(c);t[xt*3+0]=.12,t[xt*3+2]=-.22*h,t[un*3+2]=.34,t[rt*3+0]=-.12,t[rt*3+2]=.22*h,t[Ft*3+2]=.34,l(ts[i],ar[i],.075,0,0,.03)}else if(i===yu){n[1]=-.085+.032*(.5-.5*Math.cos(c*2)),t[St*3+1]=Math.cos(c)*.09,t[St*3+2]=-.14,t[Bt*3+2]=-.1,t[dt*3+2]=-.08,t[dt*3+1]=-Math.cos(c)*.1,t[pt*3+2]=.22;let o=Math.cos(c);t[xt*3+0]=.08,t[xt*3+2]=-.48*o+.12,t[un*3+2]=.65+Math.max(0,-o)*.35,t[rt*3+0]=-.08,t[rt*3+2]=.48*o+.12,t[Ft*3+2]=.65+Math.max(0,o)*.35,l(ts[yu],ar[yu],.24,.03,0,.015)}else if(i===Mu){n[1]=-.095+.025*(.5-.5*Math.cos(c*2)),t[St*3+1]=Math.cos(c)*.07,t[St*3+2]=.05,t[Bt*3+2]=.04,t[dt*3+2]=-.02,t[pt*3+2]=-.18;let o=Math.cos(c);t[xt*3+0]=.14,t[xt*3+2]=-.26*o,t[un*3+2]=.42,t[rt*3+0]=-.14,t[rt*3+2]=.26*o,t[Ft*3+2]=.42,l(ts[Mu],ar[Mu],.13,0,-.02,.015)}else if(i===jy){let o=Math.sin(c);n[0]=-.06,n[1]=-.365+o*.004,t[St*3+2]=.06,t[Bt*3+2]=-.08+o*.012,t[dt*3+2]=-.04,t[pt*3+1]=Math.sin(c)*.18;let h=n[0],f=Nn[Pi*3+1]+n[1];ta(h,f,.34,hr,s);for(let[p,d,m]of[[Pi,Uo,ko],[cr,Bo,Oo]])t[p*3+2]=s[0]-t[St*3+2],t[d*3+2]=s[1],t[m*3+2]=-(s[0]+s[1]);t[xt*3+0]=.06,t[xt*3+2]=.34,t[un*3+2]=.96+o*.03,t[rt*3+0]=-.06,t[rt*3+2]=.34,t[Ft*3+2]=.96-o*.03}else if(i===Su){let o=Math.sin(c),h=Math.cos(c*2);n[1]=-.11+.035*Math.abs(o),n[2]=o*.095,t[St*3+0]=o*.18,t[St*3+2]=.16+h*.12,t[Bt*3+0]=o*.14,t[Bt*3+2]=-.22+o*.12,t[dt*3+1]=o*.24,t[pt*3+2]=-.18,t[xt*3+0]=.75+o*.25,t[xt*3+2]=.55+h*.35,t[un*3+2]=.55,t[rt*3+0]=-.75+o*.25,t[rt*3+2]=.45-h*.35,t[Ft*3+2]=.6,l(ts[Su],ar[Su],.14,0,-.04,.09)}else if(i===Yy){let o=Math.sin(c*3)*.022;n[0]=-.05,n[1]=-.45+o*.35,t[St*3+2]=-.22,t[Bt*3+2]=-.34,t[dt*3+2]=-.3,t[xn*3+2]=-.24,t[pt*3+2]=-.22+o,t[lr*3+0]=-.25,t[xt*3+0]=.52,t[xt*3+2]=2.15+o,t[un*3+0]=-.45,t[un*3+2]=1.65,t[Ii*3+0]=.25,t[rt*3+0]=-.52,t[rt*3+2]=2.15-o,t[Ft*3+0]=.45,t[Ft*3+2]=1.65;let h=Nn[Pi*3+1]+n[1];ta(-.08,h,.14,hr,s),t[Pi*3+2]=s[0]-t[St*3+2],t[Uo*3+2]=s[1],t[ko*3+2]=-(s[0]+s[1]),ta(-.08,h,-.06,hr,s),t[cr*3+2]=s[0]-t[St*3+2],t[Bo*3+2]=s[1],t[Oo*3+2]=-(s[0]+s[1])}else if(i===Wm){let o=p0(e,0,.88),h=Math.sin(p0(e,.72,1)*Math.PI)*.025;n[0]=.24*o,n[1]=-.785*o+h,t[St*3+2]=-1.53*o,t[St*3+0]=.14*o,t[Bt*3+2]=.04*o,t[dt*3+2]=.03*o,t[pt*3+1]=.55*o,t[pt*3+2]=.14*o,t[xt*3+0]=.48*o,t[xt*3+2]=1.85*o,t[un*3+2]=.52*o,t[rt*3+0]=-.62*o,t[rt*3+2]=1.25*o,t[Ft*3+2]=.78*o,t[Pi*3+0]=.08*o,t[Pi*3+2]=.08*o,t[Uo*3+2]=-.22*o,t[ko*3+2]=-.45*o,t[cr*3+0]=-.12*o,t[cr*3+2]=-.05*o,t[Bo*3+2]=-.14*o,t[Oo*3+2]=-.42*o}else if(i===Un+Fu-1){let o=Math.sin(c*2)*.04;t[Bt*3+2]=-.04,t[dt*3+2]=-.04,t[xn*3+2]=-.2,t[pt*3+2]=-.26+o*.4,t[Ii*3+1]=.12,t[rt*3+0]=.22,t[rt*3+2]=.52,t[Ft*3+0]=.18,t[Ft*3+2]=1.45+o,t[Zn*3+2]=.18,t[xt*3+0]=-.14,t[xt*3+2]=.32,t[un*3+2]=1.08}else if(i===Un+Ky-1){let o=Math.sin(c)*.025;t[dt*3+2]=-.04,t[pt*3+2]=-.05,t[Ii*3+0]=-.08,t[rt*3+0]=-.06,t[rt*3+2]=.88+o,t[Ft*3+2]=1.65-o,t[Zn*3+2]=-.25}else if(i===Un+Jy-1){let o=Math.sin(c*2);t[dt*3+1]=-.1,t[xn*3+1]=-.15,t[pt*3+1]=-.2+o*.05,t[pt*3+2]=.08,t[Ii*3+0]=-.18,t[rt*3+0]=.22+o*.24,t[rt*3+2]=2.55+o*.14,t[Ft*3+0]=o*.2,t[Ft*3+2]=.34+o*.14}else if(i===Un+Nu-1){let o=Math.sin(c*2),h=Math.cos(c*2+.7);t[dt*3+1]=o*.08,t[xn*3+2]=h*.07,t[pt*3+1]=o*.16,t[pt*3+2]=h*.1,t[xt*3+0]=.14+o*.08,t[xt*3+2]=.34+o*.22,t[un*3+2]=.96+h*.3,t[rt*3+0]=-.14+h*.08,t[rt*3+2]=.38-o*.22,t[Ft*3+2]=1.02-h*.3}else if(i===Un+Zy-1){let o=Math.sin(p0(a,.08,.92)*Math.PI);t[Bt*3+2]=-.09*o,t[dt*3+1]=-.12*o,t[dt*3+2]=-.08*o,t[pt*3+2]=-.22*o,t[Ii*3+1]=.14*o,t[rt*3+0]=-.06,t[rt*3+2]=.95*o+.08,t[Ft*3+2]=.42*o+.22,t[Zn*3+2]=-.28*o}else if(i===Un+$y-1){let o=Math.max(0,Math.sin(c)),h=o*o,f=Math.sin(c*2+.6);t[Bt*3+2]=-.09-h*.05,t[dt*3+2]=-.07,t[xn*3+1]=f*.1,t[pt*3+1]=f*.14,t[pt*3+2]=-.14+h*.1,t[xt*3+0]=-.1,t[xt*3+2]=.48+f*.06,t[un*3+2]=.92+f*.08,t[rt*3+0]=.14,t[rt*3+2]=.54+h*.44,t[Ft*3+2]=1.05+h*.72,t[Zn*3+2]=-.18+h*.24}else if(i===Un+Qy-1){let o=Math.sin(c*2)*.03;t[Bt*3+2]=.03,t[dt*3+2]=.02,t[pt*3+2]=-.04,t[xt*3+0]=.1,t[xt*3+2]=.4+o,t[un*3+2]=1.34-o,t[Vm*3+2]=-.18,t[rt*3+0]=-.1,t[rt*3+2]=.4-o,t[Ft*3+2]=1.34+o,t[Zn*3+2]=-.18}else if(i===Un+e3-1){let o=Math.sin(c*2),h=Math.cos(c);t[dt*3+1]=h*.14,t[xn*3+1]=h*.18,t[pt*3+1]=h*.22,t[xt*3+0]=.12,t[xt*3+2]=.28+o*.18,t[un*3+2]=.76+o*.24,t[rt*3+0]=-.18+o*.12,t[rt*3+2]=1.25+o*.36,t[Ft*3+2]=.65-o*.22}}function d3(i={}){let e=new Uint16Array(rr*zo*4),t=i.keepFloatCopy?new Float32Array(rr*zo*4):null,n=Ia.toHalfFloat,s=n(0),r=n(1);for(let _=0;_<zo;_++)for(let x=0;x<rr;x++){let S=(_*rr+x)*4,E=(x&1)===0&&_<Iu;e[S]=s,e[S+1]=s,e[S+2]=s,e[S+3]=E?r:s,t&&(t[S+3]=E?1:0)}let a=new Float32Array(vi*3),c=new Float32Array(3),l=new Float32Array(2),o=new Float32Array(4),h=Array.from({length:vi},()=>new Float32Array(4)),f=new Float32Array(vi*3),p=Array.from({length:vi},()=>new Float32Array(4)),d=new Float32Array(4),m=new Float32Array(3),u=new Float32Array(4),b=new Float32Array(4),g=(_,x,S,E,y,w)=>{let C=(x*rr+_)*4;e[C]=n(S),e[C+1]=n(E),e[C+2]=n(y),e[C+3]=n(w),t&&(t[C]=S,t[C+1]=E,t[C+2]=y,t[C+3]=w)};for(let _=0;_<t3;_++){let x=_&3,S=_>>2,E=_<Un&&r3[_]===0;for(let y=0;y<Ts;y++){let w=E?y/(Ts-1):y/Ts;f3(_,w,a,c,l,o);for(let C=0;C<vi;C++){jm(a[C*3],a[C*3+1],a[C*3+2],d);let T=qy[C],M=Nn[C*3],D=Nn[C*3+1],P=Nn[C*3+2];if(T<0)h[C].set(d),f[C*3]=M+c[0],f[C*3+1]=D+c[1],f[C*3+2]=P+c[2];else{a3(h[T],d,h[C]);let O=M-Nn[T*3],W=D-Nn[T*3+1],j=P-Nn[T*3+2];Lu(h[T],O,W,j,m),f[C*3]=f[T*3]+m[0],f[C*3+1]=f[T*3+1]+m[1],f[C*3+2]=f[T*3+2]+m[2]}Lu(h[C],M,D,P,m);let A=f[C*3]-m[0],U=f[C*3+1]-m[1],k=f[C*3+2]-m[2];if(o3(h[C],A,U,k,u,b),y===0)u[3]<0&&(u[0]=-u[0],u[1]=-u[1],u[2]=-u[2],u[3]=-u[3],b[0]=-b[0],b[1]=-b[1],b[2]=-b[2],b[3]=-b[3]);else{let O=p[C];O[0]*u[0]+O[1]*u[1]+O[2]*u[2]+O[3]*u[3]<0&&(u[0]=-u[0],u[1]=-u[1],u[2]=-u[2],u[3]=-u[3],b[0]=-b[0],b[1]=-b[1],b[2]=-b[2],b[3]=-b[3])}p[C].set(u);let N=x*64+y*2,G=S*Xm+C;g(N,G,u[0],u[1],u[2],u[3]),g(N+1,G,b[0],b[1],b[2],b[3])}}}for(let _=0;_<m0;_++){let x=Iu+_;for(let S=0;S<vi;S++){let E=h3[_*vi+S];g(S,x,E,E>0?1:0,0,1)}}let v=new gn(e,rr,zo,Jt,tn);return v.minFilter=Vt,v.magFilter=Vt,v.wrapS=jn,v.wrapT=jn,v.generateMipmaps=!1,v.flipY=!1,v.colorSpace=Gn,v.needsUpdate=!0,{texture:v,halfData:e,floatData:t,width:rr,height:zo,byteLength:e.byteLength}}var Pu=`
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
  int y = rowBand * ${Xm} + boneIdx;
  int f0, f1;
  float frac;
  if (clipId == ${Wm}) {
    float fp = clamp(phase01, 0.0, 1.0) * ${Ts-1}.0;
    f0 = int(floor(fp));
    f1 = min(${Ts-1}, f0 + 1);
    frac = fp - float(f0);
  } else {
    float p = fract(phase01);
    float fp = p * ${Ts}.0;
    f0 = int(floor(fp)) & ${Ts-1};
    f1 = (f0 + 1) & ${Ts-1};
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
  int cA = clamp(int(floor(aAnim0.x + 0.5)), 0, ${Un-1});
  int cB = clamp(int(floor(aAnim0.z + 0.5)), 0, ${Un-1});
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
    float maskW = texelFetch(uPedBat, ivec2(boneIdx, ${Iu} + uTrack - 1), 0).r * uW;
    if (maskW > 0.005) {
      vec4 rU, dU;
      _pedFetchClipBone(${Un} + uTrack - 1, uPh, boneIdx, rU, dU);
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

void _pedEvalSkin(out vec4 dqR, out vec4 dqD, out float zoomK, out float bagVis) {
  zoomK = smoothstep(0.88, 1.36, uZoom);
  uint tr = uint(max(0.0, floor(aMeta.z + 0.5)));
  uint s24 = uint(max(0.0, floor(aMeta.x + 0.5))) & 0xFFFFFFu;
  int b0 = clamp(int(floor(aSkinIdx.x + 0.5)), 0, ${vi-1});
  int b1 = clamp(int(floor(aSkinIdx.y + 0.5)), 0, ${vi-1});
  float w0 = aSkinWgt.x;
  float w1 = aSkinWgt.y;
  // GPU-driven Meso phase when mesoAutoPhase bit (bit 22) is set -> 0 CPU phase uploads/frame!
  float basePh = ((tr & 0x400000u) != 0u) ? fract(aAnim0.y + uTime * max(0.35, aMeta.w)) : aAnim0.y;
  // Conditional 3D wardrobe sub-mesh visibility (zero extra draw calls; inactive zones collapse cleanly to bone pivot!)
  int cA = clamp(int(floor(aAnim0.x + 0.5)), 0, ${Un-1});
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

  int uTrack = clamp(int(floor(aAnim1.x + 0.5)), 0, ${m0});
  float uW = clamp(aAnim1.y, 0.0, 1.0);
  float uPh = 0.0;
  vec3 chestDelta = vec3(0.0);
  if (uTrack > 0 && uW > 0.005) {
    float uFreq = max(0.5, aMeta.w);
    float uDur = (uTrack == 3) ? 0.92 : (uTrack == 5 ? 1.15 : (uTrack == 6 ? 3.20 : (uTrack == 7 ? 2.40 : (uTrack == 8 ? 2.00 : 2.60))));
    // Lossless [0..1) phase offset from s24 (fixes IEEE-754 uTime precision collapse!)
    uPh = fract((uTime * uFreq) / uDur + _pedHash24(s24, 7u));
    // Hoist BONE_CHEST anchor fetch ONCE per vertex instead of repeating per bone (cuts 8-16 texelFetches!)
    int cB = clamp(int(floor(aAnim0.z + 0.5)), 0, ${Un-1});
    float bl = clamp(aAnim0.w, 0.0, 1.0);
    vec4 rCh, dCh;
    _pedFetchClipBone(cA, basePh, ${dt}, rCh, dCh);
    if (bl > 0.005 && cB != cA) {
      vec4 rChB, dChB;
      _pedFetchClipBone(cB, basePh, ${dt}, rChB, dChB);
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
    uint botM = (tr >> 11u) & 7u;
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
    p.xz *= bScale;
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
    // Midi skirt (botM == 4) vs Full-length Gamis/Dress (botM == 5) on 3D closed skirt shell (aPaint == 9)
    if (aPaint > 8.5 && aPaint < 9.5) {
      if (botM == 4u) {
        p.y = mix(0.45, 0.99, clamp((p.y - 0.22) / 0.77, 0.0, 1.0));
      } else if (botM == 5u) {
        p.y = mix(0.14, 0.99, clamp((p.y - 0.22) / 0.77, 0.0, 1.0));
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
`,p3=`#include <beginnormal_vertex>
  vec4 _pedDqR, _pedDqD;
  float _pedZoomK, _pedBagVis;
  _pedEvalSkin(_pedDqR, _pedDqD, _pedZoomK, _pedBagVis);
  float _pedProne = step(10.5, aAnim0.x) * (1.0 - aAnim0.w) + step(10.5, aAnim0.z) * aAnim0.w;
  objectNormal = normalize(_pedQRot(_pedDqR, objectNormal));
  if (_pedProne < 0.5) {
    float _nUpper = smoothstep(0.85, 1.45, position.y);
    objectNormal = normalize(objectNormal + vec3(aAnim1.w * 0.28, 0.0, aAnim1.z * 0.32) * _nUpper);
  }`,m3=`#include <begin_vertex>
  vPedLPos = position;
  vPedPaint = aPaint;
  vPedSeed = aMeta.x;
  vPedTraits = aMeta.z;
  vPedRain = (aMeta.y >= 0.0 && aMeta.y <= 1.0) ? clamp(aMeta.y, 0.0, 1.0) : clamp(fract(aMeta.y) / 0.99, 0.0, 1.0);
  transformed = _pedMorphBindPose(transformed);
  transformed = _pedDqPoint(_pedDqR, _pedDqD, transformed);
  transformed = _pedApplyPosture(transformed, clamp(aAnim1.z, -0.35, 0.35), clamp(aAnim1.w, -0.35, 0.35), clamp(_pedProne, 0.0, 1.0));
  vPedY = transformed.y;
  transformed *= _pedZoomK * _pedBagVis;`,g3=`#include <begin_vertex>
  vec4 _pedDqR, _pedDqD;
  float _pedZoomK, _pedBagVis;
  _pedEvalSkin(_pedDqR, _pedDqD, _pedZoomK, _pedBagVis);
  float _pedProne = step(10.5, aAnim0.x) * (1.0 - aAnim0.w) + step(10.5, aAnim0.z) * aAnim0.w;
  transformed = _pedMorphBindPose(transformed);
  transformed = _pedDqPoint(_pedDqR, _pedDqD, transformed);
  transformed = _pedApplyPosture(transformed, clamp(aAnim1.z, -0.35, 0.35), clamp(aAnim1.w, -0.35, 0.35), clamp(_pedProne, 0.0, 1.0));
  transformed *= _pedZoomK * _pedBagVis;`,b3=`vColor = vec4(color, 1.0);
  #ifdef USE_INSTANCING_COLOR
  vPedInstCol = instanceColor.xyz;
  #else
  vPedInstCol = vec3(0.75, 0.78, 0.82);
  #endif`,x3=`#include <color_fragment>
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
        // Crisp sunglasses / eyeglasses frame on upper face
        if ((accM & 2u) != 0u && lp.x > 0.055 && lp.y > 1.615 && lp.y < 1.652 && abs(lp.z) < 0.068) {
          float lens = step(0.008, abs(lp.z)) * step(abs(lp.z), 0.062);
          sk = mix(vec3(0.16, 0.15, 0.14), vec3(0.04, 0.05, 0.07), lens);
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
        if (abs(lp.z) > 0.165) {
          float cutY = (slvId == 2u) ? 1.255 : (slvId == 1u ? 1.095 : 0.920);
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
  }`,v3=`#include <roughnessmap_fragment>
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
  }`;var _3=`#include <aomap_fragment>
  {
    float _footAO = mix(0.58, 1.0, smoothstep(0.0, 0.38, vPedY));
    reflectedLight.indirectDiffuse *= _footAO;
    float _litP = smoothstep(0.02, 0.22, dot(reflectedLight.directDiffuse, vec3(0.2126, 0.7152, 0.0722)));
    vec3 _Vp = normalize(vViewPosition), _Np = normalize(normal);
    float _clothRim = pow(1.0 - clamp(dot(_Np, _Vp), 0.0, 1.0), 2.2) * smoothstep(0.75, 1.55, vPedY);
    reflectedLight.directDiffuse += diffuseColor.rgb * uSunCol * _clothRim * _litP * 0.58 * (1.0 - uNight * 0.9) * (1.0 - uCel);
  }`;function Zm(i,e={},t={}){let n=t.bat||d3(t),s={value:n.texture},r=t.clippingPlanes||null,a=t.rep||((f,p,d)=>f.replace(p,d)),c=`varying float vPedY;
varying vec3 vPedLPos;
flat varying vec3 vPedInstCol;
varying float vPedPaint;
flat varying float vPedSeed;
flat varying float vPedTraits;
flat varying float vPedRain;`,l=i(new In({vertexColors:!0,roughness:.82,clippingPlanes:r,clipShadows:!0}),"ped3",f=>{f.uniforms.uPedBat=s,f.vertexShader.includes("/*__JK_VLIB__*/")?f.vertexShader=a(f.vertexShader,"/*__JK_VLIB__*/",`/*__JK_VLIB__*/
${Pu}
${c}`):f.vertexShader=a(f.vertexShader,"#include <common>",`#include <common>
uniform float uTime;
uniform float uZoom;
${Pu}
${c}`),f.vertexShader=a(f.vertexShader,"#include <beginnormal_vertex>",p3),f.vertexShader=a(f.vertexShader,"#include <begin_vertex>",m3),f.vertexShader=a(f.vertexShader,"#include <color_vertex>",b3),f.fragmentShader=a(f.fragmentShader,"#include <common>",`#include <common>
${c}`),f.fragmentShader=a(f.fragmentShader,"#include <color_fragment>",x3),f.fragmentShader=a(f.fragmentShader,"#include <roughnessmap_fragment>",v3),f.fragmentShader=a(f.fragmentShader,"#include <aomap_fragment>",_3)}),o=i(new In({vertexColors:!0,roughness:.34,metalness:.06,side:Ln,clippingPlanes:r,clipShadows:!0}),"pedUmb",f=>{f.vertexShader=a(f.vertexShader,"#include <begin_vertex>",`#include <begin_vertex>
transformed *= smoothstep(0.88, 1.36, uZoom);`)}),h=new xs({depthPacking:xo,clippingPlanes:r});return h.userData.dynCast=!0,h.onBeforeCompile=f=>{f.uniforms.uPedBat=s,f.uniforms.uTime=e.uTime||{value:0},f.uniforms.uZoom=e.uZoom||{value:1.5},f.vertexShader=a(f.vertexShader,"#include <common>",`#include <common>
uniform float uTime;
uniform float uZoom;
${Pu}`),f.vertexShader=a(f.vertexShader,"#include <begin_vertex>",g3)},h.customProgramCacheKey=()=>"pedDepth",{pedMat:l,pedDepthMat:h,umbMat:o,bat:n,uPedBat:s,dispose(){l.dispose(),h.dispose(),o.dispose(),n.texture.dispose()}}}var g0=720;function y3(i,e,t){let n=(r,a)=>Math.max(0,1-Math.abs(e-r)/a),s=e>=5&&e<22;switch(i){case"gbk":return s?.2+.8*Math.max(n(7,3.5),n(17.5,3.2),t==="cfd"?n(8,4):0):.015;case"office":return t==="cfd"?.09:.04+.96*Math.max(n(8,3),n(12.5,2)*.82,n(17,3));case"station":return(s?.38:.09)+.62*Math.max(n(7.5,3),n(17.5,3));case"market":return .08+.92*Math.max(n(7,5),n(13,6)*.6);case"mall":return .2+.8*Math.max(n(13,5)*.82,n(19,4));case"hotel":return .34+.6*Math.max(n(9,5),n(15,4),n(19,4)*.7);case"campus":return t==="cfd"?.08:.04+.83*n(12,7);default:return s?.4+.6*Math.max(n(7,4),n(16,4),t==="cfd"?n(9,6):0):.06}}function M3(){let i=[["mall",-1455,1447,-1433,1447,1.42],["mall",-1395,1458,-1379,1450,1.44],["mall",-1379,1450,-1368,1426,1.44],["market",-338,568,-294,568,.06],["market",-338,573,-292,573,.06],["market",-295,577,-291,595,.06],["market",-293,552,-290,569,.06],["hotel",30,-1044,81,-1069,.06],["hotel",30,-1040,57,-1052,.06],["hotel",34,-1020,55,-1032,.06]];for(let s of[-1,1])for(let r of[51,57,65]){let a=r*s;i.push(["monas",-947,-640+a,-821,-640+a,1.46],["monas",-884+a,-687,-884+a,-593,1.46])}let e=Math.cos(.091),t=Math.sin(.091),n=(s,r)=>[-2222.5+e*s+t*r,-2372+e*r-t*s];for(let[s,r,a,c]of[[-63,27,20,27],[-54,39,43,39],[20,-15,20,37],[24,-12,24,31],[26,-12,54,-12]])i.push(["office",...n(s,r),...n(a,c),1.26]);return i}function S3(i){let{pedMat:e}=Zm((a,c,l)=>(a.onBeforeCompile=o=>{l(o),Object.assign(o.uniforms,{uTime:Gt.uTime,uZoom:{value:1.5},uNight:Gt.uNight,uSunCol:Gt.uSunCol}),o.fragmentShader=`uniform vec3 uSunCol; uniform float uNight; const float uCel=0.;
`+o.fragmentShader},a.customProgramCacheKey=()=>c,a)),t=Ym(),n=["aAnim0","aAnim1","aMeta"].map(a=>{let c=new ps(new Float32Array(g0*4),4);return t.setAttribute(a,c.setUsage(xi)),c}),s=new Wt(t,e,g0);s.name="Pejalan kaki",s.receiveShadow=!0,s.instanceMatrix.setUsage(xi);let{mesh:r}=Km(g0);return r.layers.set(0),i.add(s,r),{people:s,shadows:r,attrs:n}}function $m(i,e){if(i.kind==="gbk"){let c=Rs(i.id,99);return Array.from({length:i.count},(l,o)=>{let h=i.id*3571+o,f=Uu(h,0,Vo,.5,e);return{...f,clip:sa,scale:f.scaleY*1.1,speed:i.speed,upper:0,offset:(c+(o+Rs(h,12)*.72)/i.count)%1,phase:Rs(h,21),threshold:Rs(h,7)}})}let t=i.kind==="monas",n=Math.ceil(i.length/(t?2.7:i.base?2.1:4)),s=i.id*3571+1,r=()=>Rs(s++),a=r();return Array.from({length:n},(c,l)=>{let o=l%7<2&&l-l%7+1<n&&n>=5,h=!o&&(t||i.kind==="park")&&r()<.24,f=h?Vo:i.kind==="office"?na:i.kind==="campus"?ia:t?Go:qm,p=Uu(s++,0,f,.5,e),d=o?Du:h?sa:Ho,m=p.scaleY*1.1,u=(h?2.65:1.04+r()*.53)*p.speedMul,b=o?(Math.floor(l/7)*7+2.5)/n:r();return{...p,clip:d,scale:m,speed:u,idle:o,offset:Math.min(.96,b),pair:l%7===0?-1:1,lane:(t?.65:.29)+r()*(t?1.32:.25),phase:r(),upper:o?Nu:r()<.11?Fu:0,threshold:((o?l-l%7:l)+a)/n}})}function Qm(i,e){let t=[...M3(),...e].map(([m,u,b,g,v,_=0],x)=>{let S=Math.hypot(g-u,v-b);return{id:x,kind:m,x:u,z:b,y:_+1,base:_,length:S,dx:(g-u)/S,dz:(v-b)/S}}),n=km(),s={},r=xu(t);for(let m of r)m.box.expandByScalar(132);let a=new et,c=new V,l=new ze,o=new Set,h,f=0,p,d=!1;return(m,u,b,g,v,_,x)=>{f+=b;let S=x>0&&m.height<(m.eco?420:1150);if(!S&&!d)return;if(u||S!==d||v!==p){for(let A of o)A.visible=!1;if(S&&!m.eco&&m.visible(n[0].x,3,n[0].z,182,!1))for(let A of n)(!A.people||p!==v)&&(A.people=$m(A,v==="friday")),A.visible=!0,o.add(A);if(S){for(let A of r)if(m.world.intersectsBox(A.box))for(let U of A.items){let k=U.length/2;m.visible(U.x+U.dx*k,U.base*m.scale+1,U.z+U.dz*k,k+3,!1)&&((!U.people||p!==v)&&(U.people=$m(U,v==="friday")),U.visible=!0,o.add(U))}}for(let A of o)A.visible||(A.people=null,o.delete(A));p=v,d=S}if(!h&&!o.size)return;h??(h=S3(i));let{people:E,shadows:y,attrs:w}=h,[C,T,M]=w,D=x*(_==="storm"?.16:_==="rain"?.47:1)*(m.eco?.5:1),P=0;e:for(let A of o){let U=y3(A.kind,g,v)*D,k=A.base*m.scale+.035;for(let N of A.people){if(P>=(m.eco?170:g0))break e;if(N.threshold>=U)continue;let G=f*N.speed;if(A.sample)A.sample(N.offset*A.length+G,s);else{let q=(N.offset*2+G/A.length)%2,Q=N.idle?-N.pair:q<1?1:-1,K=N.idle?N.offset*A.length+N.pair*.59:(1-Math.abs(1-q))*A.length,le=N.idle?A.kind==="monas"?2.2:.82:Q*N.lane*Math.min(1,K,A.length-K);s.x=A.x+K*A.dx-le*A.dz,s.z=A.z+K*A.dz+le*A.dx,s.dx=Q*A.dx,s.dz=Q*A.dz}let{x:O,z:W}=s;if(!m.visible(O,k+1,W,1.3,!1))continue;a.makeRotationY(Math.atan2(-s.dz,s.dx)),a.scale(c.set(N.scaleX*1.18,N.scale,N.scaleZ*1.18)).setPosition(O,k,W),E.setMatrixAt(P,a),E.setColorAt(P,l.fromArray(N.rgb));let j=N.phase+(N.idle?f*.4:G/(ts[N.clip]*N.scale));C.setXYZW(P,N.clip,j%1,0,0),T.setXYZW(P,N.upper,N.upper?.85:0,0,0),M.setXYZW(P,N.seed24,Jm(N.ageNorm,N.buildNorm,_==="sun"?0:1),N.traitWord,N.speed*.8),y.setMatrixAt(P,a.makeScale(1.6,1,1.05).setPosition(O,k+.015,W)),P++}}E.count=y.count=P,Fn(E),Fn(y);for(let A of w)P&&(A.clearUpdateRanges(),A.addUpdateRange(0,P*4),A.needsUpdate=!0)}}var ht=i=>document.getElementById(i),w3={train:"M6 3h12q2 0 2 3v10q0 2-2 2H6q-2 0-2-2V6q0-3 2-3M4 11h16M12 3v8M8 15h.2M16 15h.2M8 18l-3 3M16 18l3 3M7 21h10",calendar:"M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M8 3v4m8-4v4m-9 7h1m4 0h1m4 0h.1M7 17h1m4 0h1",sliders:"M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 0-6 0 3 3 0 1 0 6 0M18 17a3 3 0 1 0-6 0 3 3 0 1 0 6 0",expand:"M14 3h7v7m0-7-7 7M3 14v7h7m-7 0 7-7",shrink:"M14 3v7h7m-7 0 7-7M3 14h7v7m0-7-7 7",close:"M6 6l12 12M6 18 18 6",mute:"M3 9h4l6-5v16l-6-5H3zM17 10l5 5m-5 0 5-5",focus:"M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3m-8 0H5q-2 0-2-2v-3M2 12h20",leaf:"M5 19C-2 6 13 6 20 3c2 12-3 21-15 16zm-2 3 12-12",down:"M6 9l6 6 6-6",play:"M7 4l12 8-12 8z",pause:"M7 5h3v14H7zM14 5h3v14h-3z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",auto:"M5 13a4 4 0 1 1 7-5M3 5l1 1m4-5v2M1 10h2m11-6-1 1M7 20a4 4 0 0 1 0-8 5 5 0 0 1 10 1 3.5 3.5 0 0 1 0 7z",rain:"M6 15a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7H6M7 18l-1 3m6-3-1 3m6-3-1 3",storm:"M8 15H6a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7h-2m-3-4-4 6h5l-3 5",cube:"M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10",spark:"M12 2q0 10 10 10-10 0-10 10 0-10-10-10Q12 12 12 2zM19 2v5m-2.5-2.5h5",left:"M3 5v6h6M3 11a9 9 0 1 1 3 8",right:"M21 5v6h-6m6 0a9 9 0 1 0-3 8",plus:"M4 12h16M12 4v16",minus:"M4 12h16",layers:"M12 3l10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5",tag:"M3 3h9l10 10-9 9L3 12zM7 7h1v1H7z",pointer:"M3 3l18 8-8 2-2 8z",wind:"M2 8h12a3 3 0 1 0-3-3M2 12h17a2.5 2.5 0 1 0-2-4M2 16h12a3 3 0 1 1-3 3",sound:"M3 9h4l6-5v16l-6-5H3zM16 8q4 4 0 8M19 5q6 7 0 14"};function ra(i,e){i.querySelector("svg")?.remove();let t=["play","pause"].includes(e)?"currentColor":"none";i.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 24 24"><path fill="'+t+'" d="'+w3[e]+'"/></svg>'),i.textContent.trim()||i.setAttribute("aria-label",i.title)}function e1(i){document.querySelectorAll("[data-icon]").forEach(u=>ra(u,u.dataset.icon));let e=ht("ui"),t=ht("mapbox"),n=null;function s(u){n&&(ht(n.getAttribute("aria-controls")).hidden=!0,n.setAttribute("aria-expanded","false")),n=u,document.body.classList.toggle("sheet-open",!!u),u&&(u.setAttribute("aria-expanded","true"),ht(u.getAttribute("aria-controls")).hidden=!1)}function r(u){t.classList.toggle("expanded",u),ht("mapLinks").hidden=!u;let b=ht("mapToggle");b.title=u?"Perkecil peta":"Perbesar peta",b.setAttribute("aria-expanded",u),ra(b,u?"shrink":"expand")}ht("mapToggle").onclick=()=>{s(null),r(!t.classList.contains("expanded"))},t.addEventListener("click",u=>{ht("mapToggle").contains(u.target)||(s(null),t.classList.contains("expanded")&&r(!1))});for(let u of e.querySelectorAll("#body [aria-controls]")){let b=ht(u.getAttribute("aria-controls")),g=document.createElement("button");g.className="dismiss",g.title="Tutup "+u.textContent.toLowerCase(),ra(g,"close"),b.prepend(g),g.onclick=()=>{s(null),u.focus()},u.onclick=v=>{r(!1),s(n===u?null:u),n&&v.detail===0&&b.querySelector("button:not(.dismiss)").focus()}}document.addEventListener("pointerdown",u=>{n&&!e.contains(u.target)&&s(null),t.classList.contains("expanded")&&!t.contains(u.target)&&r(!1)}),document.addEventListener("keydown",u=>{if(u.key==="Escape")if(n){let b=n;s(null),b.focus()}else t.classList.contains("expanded")&&(r(!1),ht("mapToggle").focus())}),ht("collapse").onclick=()=>{s(null);let u=e.classList.toggle("min");document.body.classList.toggle("compact",u),ht("collapse").setAttribute("aria-expanded",!u),ht("collapse").title=u?"Buka panel":"Ringkas panel",ht("collapse").setAttribute("aria-label",ht("collapse").title)};let a=u=>u.setAttribute("aria-pressed",u.classList.contains("on")),c=new MutationObserver(u=>{for(let b of u)a(b.target)});for(let u of e.querySelectorAll(".choices button,.switch,#live,#sound"))a(u),c.observe(u,{attributes:!0,attributeFilter:["class"]});ht("density").addEventListener("input",u=>{ht("dval").value=u.target.value+"%";for(let b of ht("trafficPresets").children)b.classList.toggle("on",b.dataset.level===u.target.value)}),l("trafficPresets",({level:u})=>{ht("density").value=u,ht("density").dispatchEvent(new Event("input"))});function l(u,b){ht(u).onclick=g=>{let v=g.target.closest("button");if(v){for(let _ of ht(u).children)_.classList.toggle("on",_===v);b(v.dataset)}}}function o(u){i.clock=u,ht("live").classList.toggle("on",u==="live"),ht("play").title=u==="paused"?"Jalankan waktu":"Jeda waktu",ra(ht("play"),u==="paused"?"play":"pause")}ht("play").onclick=()=>o(i.clock==="paused"?"play":"paused"),ht("live").onclick=()=>o(i.clock==="live"?"paused":"live"),ht("time").addEventListener("input",()=>o("paused")),l("speeds",({speed:u})=>{i.speed=+u,o("play")}),l("weather",({mode:u})=>{i.weather=u,ra(ht("climate"),u)}),l("days",({mode:u})=>{i.day=u});for(let u of["wind","pointer","ortho","sound"])ht(u).onclick=()=>{i[u]=ht(u).classList.toggle("on"),u==="sound"&&ra(ht(u),i.sound?"sound":"mute")};let h,f,p,d;function m(){if(!i.sound||!window.AudioContext)return;h=new AudioContext;let u=h.createBuffer(1,h.sampleRate*4,h.sampleRate),b=u.getChannelData(0);for(let v=0;v<b.length;v++)b[v]=Math.random()*2-1;let g=h.createBufferSource();g.buffer=u,g.loop=!0,p=h.createBiquadFilter(),f=h.createGain(),f.gain.value=0,g.connect(p).connect(f).connect(h.destination),g.start(),document.removeEventListener("click",m)}return document.addEventListener("click",m),u=>{if(!h||d===u+i.sound)return;d=u+i.sound;let b=u==="rain"||u==="storm";p.frequency.setTargetAtTime(b?3800:300,h.currentTime,.3),f.gain.setTargetAtTime(i.sound?u==="storm"?.076:.034:0,h.currentTime,.12)}}function t1(i,e,t,n,s,r){let a=ht("map"),c=document.createElement("canvas"),l=c.width=a.width,o=c.height=a.height,h=c.getContext("2d"),f=a.getContext("2d"),p,d,m,u=null,b=!1;function g(w){w.setTransform(p,0,0,-p,l/2-d*p,o/2-m*p)}function v(w,C){u=w,b=C,p=w?o/117e3:l/(b?12e4:45e3),d=w?-22300:b?-14e3:-640,m=w?-59400:b?19e3:4900,h.resetTransform(),h.fillStyle="#102f35",h.fillRect(0,0,l,o),h.strokeStyle="#81c2c322",h.lineWidth=1.5,h.beginPath();for(let T=0;T<l;T+=l/10)h.moveTo(T,0),h.lineTo(T,o),h.moveTo(0,T),h.lineTo(l,T);h.stroke(),g(h);for(let T of b?[...i.land,...i.railLand]:i.land){h.beginPath();for(let M=0;M<T.length;M+=2)h.lineTo(T[M],T[M+1]);h.closePath(),h.fillStyle="#306059",h.fill(),h.strokeStyle="#9cc2af",h.lineWidth=(w?7:2.4)/p,h.stroke()}if(!w){for(let T of i.roads)if(!(T.cls>4)){h.beginPath();for(let M=0;M<T.pts.length;M+=2)h.lineTo(T.pts[M],T.pts[M+1]);h.strokeStyle=T.cls<3?"#e6eac9":"#8bb3a5",h.lineWidth=T.cls<3?165:78,h.stroke()}}h.resetTransform(),h.translate(l/2,o/2),h.strokeStyle="#effad5a8";for(let T=0;T<60;T++)T!==0&&(h.lineWidth=T%5?2:4,h.beginPath(),h.moveTo(0,-o/2+10),h.lineTo(0,-o/2+(T%5?17:26)),h.stroke()),h.rotate(Math.PI/30)}a.onclick=w=>r(new V((w.offsetX/a.clientWidth-.5)*l/p+d,0,(w.offsetY/a.clientHeight-.5)*o/p+m));let _=new Pe,x=new js,S=new V,E=new pn(new V(0,1,0),0);ht("c").addEventListener("pointermove",w=>_.set(2*w.clientX/innerWidth-1,1-2*w.clientY/innerHeight));let y="";return(w,C)=>{let{x:T,z:M}=t.target,D=t.getAzimuthalAngle(),P=t.getPolarAngle(),A=[T,M,D,P,C,innerWidth,innerHeight,n.pointer,n.pointer&&_.x,n.pointer&&_.y].join();if(A===y)return;y=A;let U=C*innerWidth/innerHeight,k=C/Math.max(.1,Math.cos(P)),N=M>=-12e3&&Math.hypot(T+640,M-4900)>21700;(u!==M<-12e3||b!==N)&&v(M<-12e3,N),f.resetTransform(),f.clearRect(0,0,l,o),f.drawImage(c,0,0),g(f),f.translate(T,-M),f.rotate(D),f.fillStyle="#d6ef573b",f.strokeStyle="#e3ff67",f.lineWidth=3/p,f.fillRect(-U/2,-k/2,U,k),f.strokeRect(-U/2,-k/2,U,k),f.scale(1/p,-1/p),f.beginPath(),f.arc(0,0,34,0,2*Math.PI),f.fillStyle="#d6ef573d",f.fill(),f.beginPath(),f.moveTo(0,-31),f.lineTo(20,19),f.lineTo(0,12),f.lineTo(-20,19),f.closePath(),f.fillStyle="#e1ff55",f.strokeStyle="#102f35",f.lineWidth=5,f.lineJoin="round",f.stroke(),f.fill(),ht("needle").style.transform="rotate("+D+"rad)";let G=C*105/innerHeight,O=[5,10,20,50,100,200,500,1e3,2e3,5e3,1e4].find(Q=>Q>=G*.66)||1e4;ht("bar").style.width=O*innerHeight/C+"px",ht("metres").textContent=O>=1e3?O/1e3+" km":O+" m",x.setFromCamera(_,w);let W=n.pointer&&x.ray.intersectPlane(E,S)||t.target;ht("coords").textContent=s(W);let j=u?"Kepulauan Seribu":b?"Lintas regional":"DKI Jakarta",q=1500;for(let[Q,K]of e){let le=Math.hypot(K.x-T,K.z-M);le<q&&(q=le,j=Q)}ht("area").textContent=C>5200?u&&C<11e4?"Kepulauan Seribu":b?"Lintas regional":"DKI Jakarta":Math.hypot(T+561,M+1002)<240?"Gambir  \u203A  Medan Merdeka":Math.hypot(T+4975,M+440)<1300?"Barat  \u203A  Tanjung Duren":j==="Bundaran HI"?"Thamrin  \u203A  Bundaran HI":j}}function n1(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function i1(i){let t=Math.min(128,Math.floor((i.capabilities.maxTextureSize||4096)/10)),n=256,s=(()=>{let o=document.createElement("canvas");o.width=t*10,o.height=t;let h=o.getContext("2d",{willReadFrequently:!0}),f=n1(4242);h.scale(t/n,t/n);let p=(T,M,D,P=1)=>`hsla(${T},${M}%,${D}%,${P})`,d=(T,M,D,P,A,U,k,N,G={})=>{let O=f()<(G.under??.24),W=f()<.035,j=W?U-34:U,q=O?k*.65:k,Q=O?N+5:N;h.save(),h.translate(T,M),h.rotate(A),h.beginPath(),h.ellipse(0,D*.5,P*.9,D*.54,0,0,Math.PI*2),h.fillStyle=p(j,q,Q),h.fill(),h.lineWidth=1.2,h.strokeStyle=p(j,q*.9,Math.max(8,Q-8),.42),h.stroke(),h.restore()},m=(T,M,D,P,A)=>{h.strokeStyle="rgba(54,42,30,0.92)",h.lineCap="round",h.lineWidth=A,h.beginPath(),h.moveTo(T,M),h.lineTo(D,P),h.stroke()},u=(T,M,D)=>{let P=f()*6.283,A=D*Math.sqrt(f());return[T+Math.cos(P)*A,M+Math.sin(P)*A*.9]},b=(T,M)=>{h.save(),h.beginPath(),h.rect(T+8,8,n-16,n-16),h.clip(),h.translate(T+n*.5,n*.5),h.scale(.92,.92),h.translate(-(T+n*.5),-n*.5),M(),h.restore()};b(0,()=>{for(let M=0;M<4;M++){let D=-Math.PI/2+(M/3-.5)*1.9;m(128,250,128+Math.cos(D)*95,250+Math.sin(D)*135,2.4)}for(let M=0;M<2;M++)for(let D=0;D<24;D++){let[P,A]=u(128,118,102-M*14),U=Math.atan2(A-118,P-0-128)-Math.PI/2+(f()-.5)*.9;d(P,A,30+f()*16,13+f()*5,U,94+f()*16,34+f()*12,M?27+f()*7:18+f()*5,{under:M?.18:.05})}}),b(n,()=>{let T=n;for(let M=0;M<4;M++)m(T+128,250,T+52+M*50,88+f()*40,1.8);for(let M=0;M<46;M++){let[D,P]=u(T+128,118,100);d(D,P,26+f()*14,14+f()*5,f()*6.28,88+f()*16,26+f()*10,15+M/46*13+f()*4,{under:.14})}}),b(n*2,()=>{let T=n*2;for(let M=0;M<36;M++){let D=M/36,P=T+40+f()*176,A=18+f()*145;d(P,A,54+f()*26,10.5+f()*4,(f()-.5)*.35,104+f()*12,28+f()*8,15+D*12,{under:.1})}}),b(n*3,()=>{let T=n*3;h.strokeStyle="rgb(102,92,54)",h.lineWidth=4,h.beginPath(),h.moveTo(T+128,252),h.quadraticCurveTo(T+138,130,T+128,8),h.stroke();for(let M=0;M<28;M++){let D=M/28,P=246-D*236,A=T+128+Math.sin(D*1.2)*6,U=74*Math.sin(Math.PI*(.15+D*.85))+12;for(let k of[-1,1])d(A,P,U,6+f()*1.4,k*(1.92-D*.42),90+f()*12,28+f()*8,17+f()*9,{under:.1})}});for(let[T,M,D]of[[4,336,36],[5,284,26]])b(n*T,()=>{let P=n*T;for(let A=0;A<30;A++){let[U,k]=u(P+128,122,100);d(U,k,28+f()*14,13+f()*5,f()*6.28,96,28,17+f()*7,{under:.14})}for(let A=0;A<40;A++){let[U,k]=u(P+128,116,98),N=11+f()*5;h.fillStyle=p(M+f()*10-5,D,46+A/40*18),h.beginPath(),h.arc(U,k,N,0,Math.PI*2),h.fill()}});b(n*6,()=>{let T=n*6;for(let M=0;M<42;M++){let[D,P]=u(T+128,128,104),A=Math.atan2(P-128,D-T-128);d(D,P,26+f()*12,12+f()*4,A,98+f()*14,36+f()*10,19+M/42*12,{under:.14})}}),b(n*7,()=>{let T=n*7;for(let M=0;M<38;M++){let[D,P]=u(T+128,120,100),A=-Math.PI*.5+(f()-.5)*2.1;d(D,P,46+f()*20,8.2+f()*3,A,76+f()*14,34+f()*10,21+M/38*13,{under:.12})}}),b(n*8,()=>{let T=n*8;for(let M=0;M<30;M++){let[D,P]=u(T+128,122,100);d(D,P,28+f()*14,13+f()*5,f()*6.28,92,28,17+f()*7,{under:.14})}for(let M=0;M<42;M++){let[D,P]=u(T+128,116,98),A=11+f()*5;h.fillStyle=p(44+f()*8,54+f()*8,44+M/42*18),h.beginPath(),h.arc(D,P,A,0,Math.PI*2),h.fill()}}),b(n*9,()=>{let T=n*9;for(let M=0;M<32;M++){let[D,P]=u(T+128,120,102);d(D,P,26+f()*12,11+f()*4,f()*6.28,96,30,17+f()*7,{under:.12})}for(let M=0;M<38;M++){let[D,P]=u(T+128,112,96),A=10.5+f()*4.5;h.fillStyle=p(10+f()*14,60+f()*8,38+M/38*14),h.beginPath(),h.arc(D,P,A,0,Math.PI*2),h.fill()}});let g=o.width,v=o.height,_=new Uint8Array(h.getImageData(0,0,g,v).data.buffer);o.width=o.height=0;let x=new Uint8Array(_),S=new Uint8Array(g*v);for(let T=0,M=0;T<g*v;T++,M+=4)_[M+3]>8&&(S[T]=1);let E=new Uint8Array(x),y=new Uint8Array(S),w=4;for(let T=0;T<w;T++){for(let M=0;M<10;M++){let D=M*t,P=D+t;for(let A=0;A<v;A++){let U=A*g;for(let k=D;k<P;k++){let N=U+k;if(S[N])continue;let G=0,O=0,W=0,j=0;if(k>D&&S[N-1]){let q=(N-1)*4;G+=x[q],O+=x[q+1],W+=x[q+2],j++}if(k+1<P&&S[N+1]){let q=(N+1)*4;G+=x[q],O+=x[q+1],W+=x[q+2],j++}if(A>0&&S[N-g]){let q=(N-g)*4;G+=x[q],O+=x[q+1],W+=x[q+2],j++}if(A+1<v&&S[N+g]){let q=(N+g)*4;G+=x[q],O+=x[q+1],W+=x[q+2],j++}if(j>0){let q=N*4;E[q]=G/j|0,E[q+1]=O/j|0,E[q+2]=W/j|0,y[N]=1}}}}x.set(E),S.set(y)}for(let T=0;T<10;T++){let M=T*t,D=M+t,P=0,A=0,U=0,k=0;for(let W=0;W<v;W++)for(let j=M;j<D;j++){let q=(W*g+j)*4,Q=_[q+3];Q>8&&(P+=_[q]*Q,A+=_[q+1]*Q,U+=_[q+2]*Q,k+=Q)}let N=k>0?P/k|0:64,G=k>0?A/k|0:88,O=k>0?U/k|0:48;for(let W=0;W<v;W++)for(let j=M;j<D;j++){let q=W*g+j;if(!S[q]){let Q=q*4;x[Q]=N,x[Q+1]=G,x[Q+2]=O}x[q*4+3]=_[q*4+3]}}let C=new gn(x,g,v,Jt);return C.flipY=!0,C.generateMipmaps=!0,C.colorSpace=Ut,C.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),C.minFilter=Dn,C.magFilter=kt,C.needsUpdate=!0,C})(),r=[{name:"angsana",H:11,r:.34,trunk:.38,nP:6,pElev:.62,pLen:.5,droop:.42,nS:4,sLen:.55,nT:3,cl:1.55,cell:0,flex:1,bark:[.4,.35,.3],tint:[1,1,1]},{name:"trembesi",H:12.5,r:.55,trunk:.3,nP:6,pElev:.32,pLen:.85,droop:.12,nS:5,sLen:.5,nT:3,cl:1.75,cell:1,flex:.75,bark:[.3,.25,.21],tint:[.95,1,.95]},{name:"glodokan",H:13,r:.22,trunk:.1,nP:16,pElev:-.35,pLen:.17,droop:.9,nS:2,sLen:.6,nT:0,cl:1.05,cell:2,flex:.65,bark:[.36,.31,.26],tint:[.92,.98,.9],column:!0},{name:"palem",H:10,r:.24,palm:!0,cell:3,flex:1.2,bark:[.55,.49,.4]},{name:"tabebuya",H:9,r:.28,trunk:.4,nP:4,pElev:.85,pLen:.48,droop:.15,nS:3,sLen:.55,nT:2,cl:1.35,cell:4,flex:1,bark:[.42,.38,.33],tint:[1,1,1]},{name:"bungur",H:9.5,r:.3,trunk:.38,nP:4,pElev:.75,pLen:.5,droop:.2,nS:3,sLen:.55,nT:2,cl:1.4,cell:5,flex:1,bark:[.4,.36,.32],tint:[1,1,1]},{name:"beringin",H:13.5,r:.75,trunk:.24,nP:8,pElev:.38,pLen:.78,droop:.22,nS:5,sLen:.5,nT:3,cl:2,cell:1,flex:.6,bark:[.42,.39,.35],tint:[.82,.92,.8]},{name:"mahoni",H:14,r:.36,trunk:.42,nP:6,pElev:.95,pLen:.42,droop:.08,nS:4,sLen:.5,nT:2,cl:1.5,cell:0,flex:.9,bark:[.36,.28,.22],tint:[.88,.96,.86]},{name:"ketapang",H:10,r:.3,trunk:.1,nP:12,pElev:.06,pLen:.42,droop:.04,nS:3,sLen:.45,nT:1,cl:1.3,cell:0,flex:.9,bark:[.38,.34,.3],tint:[1.02,1.04,.92],column:!0},{name:"pisang",H:3.6,r:.16,palm:!0,nF:[9,7,5],fl:2.3,fw:.42,el0:1.05,cell:3,flex:1.6,bark:[.5,.56,.36]},{name:"trembesi_agung",H:17.5,r:.88,trunk:.28,nP:8,pElev:.3,pLen:.56,droop:.22,nS:5,sLen:.52,nT:3,cl:2.35,cell:1,flex:.52,bark:[.34,.29,.24],tint:[.8,.94,.78]},{name:"ketapang_tier",H:10.8,r:.26,trunk:.36,tiered:!0,nP:4,pElev:.06,pLen:.44,droop:.04,nS:3,sLen:.42,nT:0,cl:1.18,cell:6,flex:.85,bark:[.39,.35,.3],tint:[.96,1.04,.9]},{name:"bambu",H:7.4,r:.075,trunk:.14,bamboo:!0,nP:6,pElev:.88,pLen:.75,droop:.28,nS:3,sLen:.35,nT:0,cl:1.28,cell:7,flex:1.25,bark:[.42,.56,.24],tint:[1.02,1.04,.86]},{name:"tabebuya_yel",H:9.4,r:.28,trunk:.4,nP:5,pElev:.78,pLen:.5,droop:.18,nS:3,sLen:.54,nT:2,cl:1.38,cell:8,flex:1,bark:[.4,.36,.31],tint:[1,.99,.94]},{name:"flamboyan",H:11.4,r:.44,trunk:.34,nP:7,pElev:.34,pLen:.78,droop:.14,nS:4,sLen:.52,nT:2,cl:1.65,cell:9,flex:.82,bark:[.38,.34,.3],tint:[1,.96,.92]},{name:"semak_tropis",H:3.5,r:.12,trunk:.12,shrub:!0,nP:5,pElev:.62,pLen:.72,droop:.22,nS:3,sLen:.55,nT:0,cl:1.05,cell:6,flex:1.25,bark:[.35,.3,.24],tint:[.9,1.02,.84]}],a=[5,7,1.6,3,3.5,3.8,8,4.5,4.5,1.8,10.5,4.2,3.4,3.8,6.4,2.3],c=[.38,.3,.1,.9,.4,.38,.24,.42,.1,.5,.28,.36,.15,.4,.34,.12];function l(o,h,f){let p=n1(h*7919+17),d=(w,C,T)=>new V(w,C,T),m={P:[],N:[],C:[],UV:[],WI:[],PH:[],LF:[],I:[]},u={P:[],N:[],C:[],UV:[],WI:[],PH:[],LF:[],I:[]},b=new ze().setRGB(...o.bark,Ut),g=o.H*(.85+p()*.3);function v(w,C,T,M,D,P,A){let U=m.P.length/3,k=0;for(let N=0;N<w.length;N++){let G=w[N],O=(N<w.length-1?w[N+1].clone().sub(G):G.clone().sub(w[N-1])).normalize(),W=new V().crossVectors(O,Math.abs(O.y)<.95?d(0,1,0):d(1,0,0)).normalize(),j=new V().crossVectors(O,W);N&&(k+=G.distanceTo(w[N-1]));for(let q=0;q<=T;q++){let Q=q/T*Math.PI*2,K=C[N];A&&N===0&&(K*=1+.55*Math.max(0,Math.cos(Q*5+h))),A&&N===1&&(K*=1+.18*Math.max(0,Math.cos(Q*5+h)));let le=W.clone().multiplyScalar(Math.cos(Q)).addScaledVector(j,Math.sin(Q));m.P.push(G.x+le.x*K,G.y+le.y*K,G.z+le.z*K),m.N.push(le.x,le.y,le.z);let ye=.82+p()*.3;m.C.push(b.r*ye,b.g*ye,b.b*ye),m.UV.push(Q*C[N]*2,k),m.WI.push(...M[N]),m.PH.push(D,P),m.LF.push(w[0].x,w[0].y,w[0].z,-1)}if(N){let q=U+(N-1)*(T+1),Q=U+N*(T+1);for(let K=0;K<T;K++)m.I.push(q+K,q+K+1,Q+K,q+K+1,Q+K+1,Q+K)}}}function _(w,C,T,M,D,P){let A=[w.clone()],U=w.clone(),k=C.clone().normalize();for(let N=1;N<=M;N++)k.y-=D/M*1.3,k.x+=(p()-.5)*P,k.z+=(p()-.5)*P,k.normalize(),U=U.clone().addScaledVector(k,T/M),A.push(U);return A}let x=(w,C)=>{let T=C*(w.length-1),M=Math.min(w.length-2,Math.floor(T)),D=T-M;return{p:w[M].clone().lerp(w[M+1],D),d:w[M+1].clone().sub(w[M]).normalize()}},S=[],E=[[7,5,4,3],[4,3,3,3],[3,3,3,3]][f];if(o.palm){let w=f===2?3:f===1?4:6,C=_(d(0,0,0),d((p()-.5)*.3,1,(p()-.5)*.3),g,w,-.25,.08),T=C[C.length-1];v(C,C.map((P,A)=>o.r*(1.15-.4*A/w)),E[0],C.map(P=>[.08*o.flex*(P.y/g)**2,0,0]),0,0,!0);let M=(o.nF||[10,7,5])[f],D=f===2?2:f===1?3:5;for(let P=0;P<M;P++){let A=P/M*6.283+p()*.3,U=(o.el0??.55)-P%3*.35+p()*.2,k=(o.fl||4.6)+p()*(o.fl?.5:1.2),N=p()*6.28,G=d(Math.cos(U)*Math.cos(A),Math.sin(U),Math.cos(U)*Math.sin(A)),O=T.clone(),W=d(-Math.sin(A),0,Math.cos(A)),j=u.P.length/3,q=f===2?.68:f===1?.62:.32;for(let K=0;K<=D;K++){let le=K/D,ye=(o.fw||.9)*Math.sin(Math.PI*(.12+.88*le))+.08;for(let he of[-1,1]){let ue=O.clone().addScaledVector(W,he*ye);u.P.push(ue.x,ue.y,ue.z);let R=d(0,1,0).addScaledVector(G,-.3).normalize();u.N.push(R.x,R.y,R.z),u.C.push(1,1,1),u.UV.push((3+(he<0?.04:.96))/10,le),u.WI.push(.08*o.flex,.08+.34*le*le,.28*le,0),u.PH.push(N,N*1.7),u.LF.push(T.x,T.y,T.z,-2)}if(K<D&&(G.y-=q,G.normalize(),O=O.clone().addScaledVector(G,k/D),K)){let he=j+(K-1)*2;u.I.push(he,he+1,he+2,he+1,he+3,he+2)}}let Q=j+(D-1)*2;u.I.push(Q,Q+1,Q+2,Q+1,Q+3,Q+2)}}else if(o.bamboo){let w=f===2?3:f===1?4:6;for(let N=0;N<w;N++){let G=N/w*6.283+p()*.45,O=.09+p()*.12,W=d(Math.cos(G)*(.2+p()*.24),0,Math.sin(G)*(.2+p()*.24)),j=g*(.78+p()*.28),q=p()*6.28,Q=_(W,d(Math.cos(G)*O,1,Math.sin(G)*O),j,f===2?2:f===1?4:6,.22+p()*.14,.05),K=Q.map((he,ue)=>o.r*(1.12-.62*ue/(Q.length-1))),le=Q.map(he=>[.14*o.flex*(he.y/g)**2,.16*o.flex*(he.y/g),0]);v(Q,K,f>=1?3:4,le,q,0,!1);let ye=f===2?2:f===1?4:5;for(let he=0;he<ye;he++){let ue=x(Q,.38+.6*(he/Math.max(1,ye-1)));S.push({c:ue.p.clone().add(d((p()-.5)*.65,.18,(p()-.5)*.65)),w:[.14*o.flex,.24*o.flex,.18],ph1:q,ph2:q+he*1.4,r:o.cl*(.88+p()*.34)})}}let C=S.reduce((N,G)=>N.add(G.c),d(0,0,0)).multiplyScalar(1/Math.max(1,S.length)),T=1;S.forEach(N=>T=Math.max(T,N.c.distanceTo(C)));let M=u,D=[3,2,2][f],P=o.cell/10,A=(o.cell+1)/10,U=6/(n*10),k=6/n;for(let N of S){let G=N.c.clone().sub(C).normalize(),O=N.c.distanceTo(C)/T,W=.68+.32*bt.clamp(O*.72+(N.c.y-C.y)/T*.38+.24,0,1);for(let j=0;j<D;j++){let q=f===2?j===0?d(G.x*.55,.72,G.z*.55).normalize():d(-G.z,.28,G.x).normalize():G.clone().lerp(d(p()-.5,.45+p()*.4,p()-.5).normalize(),.55).normalize(),Q=Math.abs(q.y)>.9?d(1,0,0):d(0,1,0),K=new V().crossVectors(q,Q).normalize().applyAxisAngle(q,p()*6.28),le=new V().crossVectors(q,K).normalize(),ye=N.r*[2.1,2.45,2.25][f],he=N.c.clone(),ue=M.P.length/3,R=G.clone().lerp(d(0,.5,0),.32).normalize(),Y=p(),te=.88+p()*.24;[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]].forEach(([pe,Me,se,Ee])=>{let I=he.clone().addScaledVector(K,pe*ye/2).addScaledVector(le,Me*ye/2);M.P.push(I.x,I.y,I.z),M.N.push(R.x,R.y,R.z);let ne=f===2?1.08:1;M.C.push(W*te*o.tint[0]*ne,W*te*o.tint[1]*ne,W*te*o.tint[2]*ne),M.UV.push(bt.lerp(P+U,A-U,se),bt.lerp(k,1-k,Ee)),M.WI.push(...N.w),M.PH.push(N.ph1,N.ph2),M.LF.push(he.x,he.y,he.z,Y)}),M.I.push(ue,ue+1,ue+2,ue,ue+2,ue+3)}}}else if(o.tiered){let w=f===2?2:f===1?4:6,C=_(d(0,0,0),d((p()-.5)*.08,1,(p()-.5)*.08),g*.96,w,.02,.04),T=W=>.1*o.flex*(W/g)**2;v(C,C.map((W,j)=>o.r*(1.25-.72*j/w)),E[0],C.map(W=>[T(W.y),0,0]),0,0,!0);let M=f===2?[[.46,.98],[.7,.88],[.92,.56]]:[[.44,.96],[.62,1.05],[.79,.78],[.95,.46]];for(let W=0;W<M.length;W++){let[j,q]=M[W],Q=x(C,j),K=f===2?2:f===1?5:7,le=p()*6.28;for(let ye=0;ye<K;ye++){let he=ye/K*6.283+W*.68+(p()-.5)*.22,ue=g*o.pLen*q*(.86+p()*.24),R=d(Math.cos(he),.06+p()*.06,Math.sin(he)).normalize(),Y=_(Q.p,R,ue,f===1?2:3,.03,.08),te=Y.length-1;f<2&&(f===0||W<3)&&v(Y,Y.map((pe,Me)=>o.r*.34*(1-.65*Me/te)),E[1],Y.map((pe,Me)=>[T(Q.p.y),.18*o.flex*Me/te,0]),le,0,!1),S.push({c:Y[te].clone().add(d(0,.15,0)),w:[T(Q.p.y),.22*o.flex,.1],ph1:le,ph2:le+ye,r:o.cl*(.78+.32*q)}),f===0&&S.push({c:Y[2].clone().add(d(0,.12,0)),w:[T(Q.p.y),.14*o.flex,.06],ph1:le,ph2:le+ye*1.7,r:o.cl*.85*q})}S.push({c:Q.p.clone().add(d(0,.28,0)),w:[T(Q.p.y),.1*o.flex,.06],ph1:le,ph2:le*1.3,r:o.cl*(f===2?1.24:1.18)*q})}let D=S.reduce((W,j)=>W.add(j.c),d(0,0,0)).multiplyScalar(1/Math.max(1,S.length)),P=1;S.forEach(W=>P=Math.max(P,W.c.distanceTo(D)));let A=u,U=[3,2,2][f],k=o.cell/10,N=(o.cell+1)/10,G=6/(n*10),O=6/n;for(let W of S){let j=W.c.clone().sub(D).normalize(),q=W.c.distanceTo(D)/P,Q=.62+.38*bt.clamp(q*.68+(W.c.y-D.y)/P*.48+.26,0,1);for(let K=0;K<U;K++){let le=K===0?d((p()-.5)*.22,.94,(p()-.5)*.22).normalize():j.clone().lerp(d(0,.42,0),.45).normalize(),ye=Math.abs(le.y)>.9?d(1,0,0):d(0,1,0),he=new V().crossVectors(le,ye).normalize().applyAxisAngle(le,p()*6.28),ue=new V().crossVectors(le,he).normalize(),R=W.r*[2.05,2.38,1.92][f],Y=W.c.clone(),te=A.P.length/3,pe=j.clone().lerp(d(0,1,0),.45).normalize(),Me=p(),se=.88+p()*.24;[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]].forEach(([Ee,I,ne,oe])=>{let H=Y.clone().addScaledVector(he,Ee*R/2).addScaledVector(ue,I*R/2);A.P.push(H.x,H.y,H.z),A.N.push(pe.x,pe.y,pe.z);let X=f===2?1.08:1;A.C.push(Q*se*o.tint[0]*X,Q*se*o.tint[1]*X,Q*se*o.tint[2]*X),A.UV.push(bt.lerp(k+G,N-G,ne),bt.lerp(O,1-O,oe)),A.WI.push(...W.w),A.PH.push(W.ph1,W.ph2),A.LF.push(Y.x,Y.y,Y.z,Me)}),A.I.push(te,te+1,te+2,te,te+2,te+3)}}}else{let w=g*(o.column?.92:o.trunk+.15),C=[],T=d(0,0,0),M=d((p()-.5)*.18,1,(p()-.5)*.18).normalize();for(let he=0;he<=6;he++)C.push(T.clone()),M.x+=(p()-.5)*.14,M.z+=(p()-.5)*.14,M.normalize(),T=T.clone().addScaledVector(M,w/6);let D=C.map((he,ue)=>o.r*(1.25-.75*ue/6)*(ue===0?1.3:1)),P=he=>.11*o.flex*(he/g)**2,A=he=>f===2?[he[0],he[he.length-1]]:f===1&&he.length>=5?[he[0],he[Math.floor(he.length*.35)],he[Math.floor(he.length*.7)],he[he.length-1]]:he,U=he=>f===1&&he.length>=5?[he[0],he[2],he[4]]:A(he);v(A(C),A(D),E[0],A(C).map(he=>[P(he.y),0,0]),0,0,!0);let k=f===1?Math.min(5,Math.ceil(o.nP*.65)):o.nP,N=f===1?Math.min(o.nP,o.column?8:5):o.nP,G=f===1?Math.min(o.nS,2):o.nS;for(let he=0;he<N;he++){let ue=o.column?.12+.86*he/N:o.trunk+(1-o.trunk)*(he+p()*.7)/N,R=x(C,Math.min(.98,ue)),Y=he*2.39996+p()*.7,te=o.pElev+(p()-.5)*.3,pe=d(Math.cos(te)*Math.cos(Y),Math.sin(te),Math.cos(te)*Math.sin(Y)).lerp(R.d,o.column?0:.15),Me=g*o.pLen*(.75+p()*.5)*(o.column?1-.5*ue:1),se=p()*6.28,Ee=o.r*(o.column?.22:.55)*(1-.4*ue),I=P(R.p.y),ne=_(R.p,pe,Me,4,o.droop,.3),oe=H=>.26*o.flex*(H/4)*(Me/5);if(f<2&&he<k&&v(U(ne),U(ne.map((H,X)=>Ee*(1-.7*X/4))),E[1],U(ne.map((H,X)=>[I,oe(X),0])),se,0,!1),!(f===2&&o.column&&he%2)){for(let H=0;H<G;H++){let X=.35+.65*(H+p()*.6)/G,ae=x(ne,Math.min(.99,X)),Z=p()*6.28,ee=ae.d.clone().applyAxisAngle(d(p()-.5,1,p()-.5).normalize(),(p()-.5)*2.2);ee.y+=o.column?-.4:.25,ee.normalize();let z=Me*o.sLen*(.7+p()*.5),be=oe(X*4),Se=Ee*.45*(1-.5*X),Re=_(ae.p,ee,z,3,o.droop*1.4,.4),re=Ie=>.32*o.flex*(Ie/3)*(z/3);f===0&&v(Re,Re.map((Ie,ve)=>Se*(1-.65*ve/3)),E[2],Re.map((Ie,ve)=>[I,be,re(ve)]),se,Z,!1);let Le=[];if(f===2)Le.push([Re[2].clone().lerp(Re[3],.88),re(3)]);else if(f===0&&o.nT){for(let Ie=0;Ie<o.nT;Ie++){let ve=.4+.6*(Ie+p()*.5)/o.nT,F=x(Re,Math.min(.99,ve)),L=F.d.clone().applyAxisAngle(d(p()-.5,1,p()-.5).normalize(),(p()-.5)*2.4);L.y+=.15,L.normalize();let $=z*.5*(.7+p()*.6),fe=_(F.p,L,$,2,o.droop*1.6,.5),ce=re(ve*3);v(fe,fe.map((we,Ce)=>Se*.35*(1-.6*Ce/2)),E[3],fe.map((we,Ce)=>[I,be,ce+.12*o.flex*Ce/2]),se,Z,!1),Le.push([fe[2],ce+.12*o.flex])}Le.push([Re[3],re(3)])}else Le.push([Re[3],re(3)]);for(let[Ie,ve]of Le)S.push({c:Ie,w:[I,be,ve+.05],ph1:se,ph2:Z,r:o.cl*(.75+p()*.5)})}if(o.column||S.push({c:ne[4].clone().lerp(ne[3],.4).add(d(0,o.cl*.4,0)),w:[I,oe(3.6),.04],ph1:se,ph2:se*1.3,r:o.cl*1.25}),o.name==="beringin"&&f<2&&he<5&&p()<.68){let H=ne[2].clone().lerp(ne[3],.4),X=d(H.x+(p()-.5)*.4,.05,H.z+(p()-.5)*.4),ae=[H,H.clone().lerp(X,.5).add(d((p()-.5)*.22,0,(p()-.5)*.22)),X];v(ae,[.065,.045,.055],3,[[I*.5,.06,0],[I*.25,.03,0],[0,0,0]],se,0,!1)}}}let O=S.reduce((he,ue)=>he.add(ue.c),d(0,0,0)).multiplyScalar(1/Math.max(1,S.length)),W=0;if(S.forEach(he=>W=Math.max(W,he.c.distanceTo(O))),W=Math.max(W,1),f===2&&S.length){let he=Math.min(S.length,o.column?4:o.shrub?3:4),ue=S[0];for(let pe of S)pe.c.y>ue.c.y&&(ue=pe);let R=[ue];for(;R.length<he;){let pe=null,Me=-1;for(let se of S){let Ee=1e9;for(let I of R)Ee=Math.min(Ee,se.c.distanceTo(I.c));Ee>Me&&(Me=Ee,pe=se)}R.push(pe)}let Y=R.map(()=>[]);for(let pe of S){let Me=0,se=1e9;R.forEach((Ee,I)=>{let ne=pe.c.distanceTo(Ee.c);ne<se&&(se=ne,Me=I)}),Y[Me].push(pe)}let te=[];Y.forEach(pe=>{if(!pe.length)return;let Me=pe.reduce((oe,H)=>oe.add(H.c),d(0,0,0)).multiplyScalar(1/pe.length),se=0,Ee=0,I=0,ne=0;for(let oe of pe)se=Math.max(se,oe.c.distanceTo(Me)+oe.r*.72),Ee=Math.max(Ee,oe.w[0]),I+=oe.w[1],ne=Math.max(ne,oe.w[2]);I/=pe.length,te.push({c:Me,w:[Ee,I,ne],ph1:pe[0].ph1,ph2:pe[0].ph2,r:Math.max(se,o.cl*1.08)})}),S.length=0,S.push(...te)}let j=u,q=[4,2,2][f],Q=o.cell/10,K=(o.cell+1)/10,le=6/(n*10),ye=6/n;for(let he of S){let ue=he.c.clone().sub(O).normalize(),R=he.c.distanceTo(O)/W,Y=f===2?.56+.44*bt.clamp(R*.62+(he.c.y-O.y)/W*.56+.34,0,1):.66+.34*bt.clamp(R*.8+(he.c.y-O.y)/W*.35+.2,0,1),te=Math.atan2(ue.z,ue.x)+(p()-.5)*.35;for(let pe=0;pe<q;pe++){let Me;if(f===2){let ee=te+(pe===0?.7854:-.7854)+(p()-.5)*.22,z=pe===0?.62+p()*.1:.44+p()*.12,be=Math.sqrt(Math.max(.05,1-z*z));Me=d(Math.cos(ee)*be,z,Math.sin(ee)*be).normalize()}else Me=ue.clone().lerp(d(p()-.5,p()-.2,p()-.5).normalize(),.55).normalize();let se=Math.abs(Me.y)>.9?d(1,0,0):d(0,1,0),Ee=new V().crossVectors(Me,se).normalize().applyAxisAngle(Me,p()*6.28),I=new V().crossVectors(Me,Ee).normalize(),ne=he.r*[2,3.05,1.82][f]*(.9+p()*.2),oe=he.c.clone().addScaledVector(Me,(p()-.35)*he.r*(f===2?.16:.6)).addScaledVector(ue,f===2?he.r*.08:0),H=j.P.length/3,X=f===2?ue.clone().lerp(d(0,.48,0),.28).lerp(Me,.18).normalize():ue.clone().lerp(Me,.3).normalize(),ae=p(),Z=.85+p()*.28;[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]].forEach(([ee,z,be,Se])=>{let Re=oe.clone().addScaledVector(Ee,ee*ne/2).addScaledVector(I,z*ne/2);j.P.push(Re.x,Re.y,Re.z),j.N.push(X.x,X.y,X.z);let re=f===2?1.1:1;j.C.push(Y*Z*o.tint[0]*re,Y*Z*o.tint[1]*re,Y*Z*o.tint[2]*re),j.UV.push(bt.lerp(Q+le,K-le,be),bt.lerp(ye,1-ye,Se)),j.WI.push(...he.w),j.PH.push(he.ph1,he.ph2),j.LF.push(oe.x,oe.y,oe.z,ae)}),j.I.push(H,H+1,H+2,H,H+2,H+3)}}}let y=w=>{let C=new nt;return C.setAttribute("position",new He(w.P,3)),C.setAttribute("normal",new He(w.N,3)),C.setAttribute("color",new He(w.C,3)),C.setAttribute("uv",new He(w.UV,2)),C.setAttribute("aWind",new He(w.WI,3)),C.setAttribute("aPh",new He(w.PH,2)),C.setAttribute("aLeaf",new He(w.LF,4)),C.setIndex(w.I),C.computeBoundingSphere(),C};return{wood:y(m),leaf:u.P.length?y(u):null}}return{leafAtlas:s,tree:(o,h)=>l(r[o],17+o,h)}}var s1={type:"change"},Bu={type:"start"},a1={type:"end"},b0=new qi,r1=new pn,E3=Math.cos(70*bt.DEG2RAD),rn=new V,Wn=2*Math.PI,wt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ku=1e-6,x0=class extends io{constructor(e,t=null){super(e,t),this.state=wt.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ii.ROTATE,MIDDLE:ii.DOLLY,RIGHT:ii.PAN},this.touches={ONE:gi.ROTATE,TWO:gi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new mn,this._lastTargetPosition=new V,this._quat=new mn().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wr,this._sphericalDelta=new Wr,this._scale=1,this._panOffset=new V,this._rotateStart=new Pe,this._rotateEnd=new Pe,this._rotateDelta=new Pe,this._panStart=new Pe,this._panEnd=new Pe,this._panDelta=new Pe,this._dollyStart=new Pe,this._dollyEnd=new Pe,this._dollyDelta=new Pe,this._dollyDirection=new V,this._mouse=new Pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=A3.bind(this),this._onPointerDown=T3.bind(this),this._onPointerUp=R3.bind(this),this._onContextMenu=N3.bind(this),this._onMouseWheel=I3.bind(this),this._onKeyDown=L3.bind(this),this._onTouchStart=D3.bind(this),this._onTouchMove=F3.bind(this),this._onMouseDown=C3.bind(this),this._onMouseMove=P3.bind(this),this._interceptControlDown=U3.bind(this),this._interceptControlUp=k3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=wt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(s1),this.update(),this.state=wt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;rn.copy(t).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===wt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Wn:n>Math.PI&&(n-=Wn),s<-Math.PI?s+=Wn:s>Math.PI&&(s-=Wn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),t.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let c=rn.length();a=this._clampDistance(c*this._scale);let l=c-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let o=new V(this._mouse.x,this._mouse.y,0);o.unproject(this.object),this.object.position.sub(o).add(c),this.object.updateMatrixWorld(),a=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(b0.origin.copy(this.object.position),b0.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(b0.direction))<E3?this.object.lookAt(this.target):(r1.setFromNormalAndCoplanarPoint(this.object.up,this.target),b0.intersectPlane(r1,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ku||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ku||this._lastTargetPosition.distanceToSquared(this.target)>ku?(this.dispatchEvent(s1),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Wn/60*this.autoRotateSpeed*e:Wn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){rn.setFromMatrixColumn(t,0),rn.multiplyScalar(-e),this._panOffset.add(rn)}_panUp(e,t){this.screenSpacePanning===!0?rn.setFromMatrixColumn(t,1):(rn.setFromMatrixColumn(t,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(e),this._panOffset.add(rn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;rn.copy(s).sub(this.target);let r=rn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,c=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,c=(e.pageY+t.y)*.5;this._updateZoomParameters(a,c)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Pe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function T3(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function A3(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function R3(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(a1),this.state=wt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function C3(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=wt.DOLLY;break;case ii.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wt.ROTATE}break;case ii.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wt.PAN}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(Bu)}function P3(i){switch(this.state){case wt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case wt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case wt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function I3(i){this.enabled===!1||this.enableZoom===!1||this.state!==wt.NONE||(i.preventDefault(),this.dispatchEvent(Bu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(a1))}function L3(i){this.enabled!==!1&&this._handleKeyDown(i)}function D3(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case gi.ROTATE:if(this.enableRotate===!1){this.state=wt.NONE;break}this._handleTouchStartRotate(i),this.state=wt.TOUCH_ROTATE;break;case gi.PAN:if(this.enablePan===!1){this.state=wt.NONE;break}this._handleTouchStartPan(i),this.state=wt.TOUCH_PAN;break;default:this.state=wt.NONE}break;case 2:switch(this.touches.TWO){case gi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=wt.TOUCH_DOLLY_PAN;break;case gi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=wt.TOUCH_DOLLY_ROTATE;break;default:this.state=wt.NONE}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(Bu)}function F3(i){switch(this._trackPointer(i),this.state){case wt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case wt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case wt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case wt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=wt.NONE}}function N3(i){this.enabled!==!1&&i.preventDefault()}function U3(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function k3(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ou=new pn,v0=new js,aa=new Pe,zu=new V,_0=class extends x0{constructor(e,t){super(e,t),this.screenSpacePanning=!1,this.mouseButtons={LEFT:ii.PAN,MIDDLE:ii.DOLLY,RIGHT:ii.ROTATE},this.touches={ONE:gi.PAN,TWO:gi.DOLLY_ROTATE},this._panWorldStart=new V}_handleMouseDownPan(e){if(super._handleMouseDownPan(e),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;Ou.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();aa.x=(e.clientX-n.left)/n.width*2-1,aa.y=-((e.clientY-n.top)/n.height)*2+1,v0.setFromCamera(aa,this.object),v0.ray.intersectPlane(Ou,this._panWorldStart)}_handleMouseMovePan(e){if(this.screenSpacePanning===!0){super._handleMouseMovePan(e);return}let n=this.domElement.getBoundingClientRect();aa.x=(e.clientX-n.left)/n.width*2-1,aa.y=-((e.clientY-n.top)/n.height)*2+1,v0.setFromCamera(aa,this.object),v0.ray.intersectPlane(Ou,zu)&&(zu.sub(this._panWorldStart),this._panOffset.copy(zu).negate(),this.update())}};var oa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var $n=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},B3=new Yi(-1,1,1,-1,0,1),Hu=class extends nt{constructor(){super(),this.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new He([0,2,0,0,2,0],2))}},O3=new Hu,Cs=class{constructor(e){this._mesh=new Mt(O3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,B3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ca=class extends $n{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=$i.clone(e.uniforms),this.material=new Kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Cs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Wo=class extends $n{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,c;this.inverse?(a=0,c=1):(a=1,c=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(c),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},y0=class extends $n{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var M0=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Pe);this._width=n.width,this._height=n.height,t=new Zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ca(oa),this.copyPass.material.blending=Ki,this.timer=new no}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let c=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(c.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(c.EQUAL,1,4294967295)}this.swapBuffers()}Wo!==void 0&&(a instanceof Wo?n=!0:a instanceof y0&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var S0=class extends $n{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ze}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var o1={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var la=class i extends $n{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Pe(e.x,e.y):new Pe(256,256),this.clearColor=new ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Zt(r,a,{type:tn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Zt(r,a,{type:tn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new Zt(r,a,{type:tn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let c=o1;this.highPassUniforms=$i.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kt({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Pe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let o=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=o,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$i.clone(oa.uniforms),this.blendMaterial=new Kt({uniforms:this.copyUniforms,vertexShader:oa.vertexShader,fragmentShader:oa.fragmentShader,premultipliedAlpha:!0,blending:Ji,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ze,this._oldClearAlpha=1,this._basic=new Pn,this._fsQuad=new Cs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Pe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let c=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),c=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let c=t[a],l=a+1<e?t[a+1]:0,o=c+l;s.push((a*c+(a+1)*l)/o),r.push(o)}return new Kt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Pe(.5,.5)},direction:{value:new Pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};la.BlurDirectionX=new Pe(1,0);la.BlurDirectionY=new Pe(0,1);var qo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var w0=class extends $n{constructor(){super(),this.isOutputPass=!0,this.uniforms=$i.clone(qo.uniforms),this.material=new Gr({name:qo.name,uniforms:this.uniforms,vertexShader:qo.vertexShader,fragmentShader:qo.fragmentShader}),this._fsQuad=new Cs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===so?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ro?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ao?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===oo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Js?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===lo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===co&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var p1=106.83514670871315,m1=-6.181184035345233,g1=110672.82753326274,b1=110540,x1=(i,e)=>[(i-p1)*g1,(e-m1)*b1],Gu=260,ft=i=>document.getElementById(i);function Li(i,e){ft("loading").classList.contains("failed")||(ft("loadtxt").textContent=i,ft("percent").textContent=e+"%",ft("loadbar").setAttribute("aria-valuenow",e),ft("loadbar").style.setProperty("--progress",e/100))}var Di=()=>new Promise(i=>requestAnimationFrame(i)),c1=7,Qn=()=>(c1=c1*1664525+1013904223>>>0)/4294967296,_i=i=>{let e=Math.imul(i^2654435769,2246822507);return e^=e>>>13,e=Math.imul(e,3266489909),e^=e>>>16,(e>>>0)/4294967296},vn=(i,e,t)=>i<e?e:i>t?t:i,l1=i=>new ze(i);async function z3(i){let e=await fetch(i);if(!e.ok)throw new Error("Gagal memuat "+i);let t=new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),n=0,s=0,r=0,a=()=>{let h=0,f=1,p;do p=t[n++],h+=(p&127)*f,f*=128;while(p&128);return h%2?-(h+1)/2:h/2},c=()=>{let h=a(),f=new Float32Array(h*2);for(let p=0;p<h;p++)s+=a(),r+=a(),f[p*2]=s/2,f[p*2+1]=r/2;return f},l={};l.boundary=c();let o=a();l.buildings=new Array(o);for(let h=0;h<o;h++){let f=a(),p=a()/10,d=a(),m=[c()];for(let u=0;u<d;u++)m.push(c());l.buildings[h]={id:h,kind:f,h:p,rings:m}}for(let h of["roads","rails"]){o=a(),l[h]=[];for(let f=0;f<o;f++)l[h].push({cls:a(),pts:c()})}o=a(),l.waterPolys=[];for(let h=0;h<o;h++){let f=a(),p=[c()];for(let d=0;d<f;d++)p.push(c());l.waterPolys.push(p)}o=a(),l.waterLines=[];for(let h=0;h<o;h++)l.waterLines.push({cls:a(),pts:c()});o=a(),l.greens=[];for(let h=0;h<o;h++){let f=a(),p=a(),d=[c()];for(let m=0;m<p;m++)d.push(c());l.greens.push({cls:f,rings:d})}return l.trees=c(),l}var Xu=(i,e)=>new Pe(i[e*2],i[e*2+1]);function v1(i){let e=i[0],t=e.length/2;if(i.length===1&&t===3)return{flat:e,idx:[0,1,2]};if(i.length===1&&t===4)return{flat:e,idx:[0,1,2,0,2,3]};let n=[],s=[];for(let l=0;l<t;l++)n.push(Xu(e,l));for(let l=1;l<i.length;l++){let o=[];for(let h=0;h<i[l].length/2;h++)o.push(Xu(i[l],h));s.push(o)}let r=Gi.triangulateShape(n,s),a=[...n,...s.flat()],c=new Float32Array(a.length*2);return a.forEach((l,o)=>{c[o*2]=l.x,c[o*2+1]=l.y}),{flat:c,idx:r.flat()}}function H3(i,e){let t=[],n=[];for(let r of i){let{flat:a,idx:c}=v1(r),l=t.length/3;for(let o=0;o<a.length/2;o++)t.push(a[o*2],e,-a[o*2+1]);for(let o=0;o<c.length;o+=3){let h=c[o],f=c[o+1],p=c[o+2];(a[f*2]-a[h*2])*(a[p*2+1]-a[h*2+1])-(a[f*2+1]-a[h*2+1])*(a[p*2]-a[h*2])>=0?n.push(l+h,l+f,l+p):n.push(l+h,l+p,l+f)}}let s=new nt;return s.setAttribute("position",new He(t,3)),s.setAttribute("normal",new He(new Float32Array(t.length).map((r,a)=>a%3===1?1:0),3)),s.setIndex(n),s}function Vu(i,e){let t=Math.min(bt.smoothstep(e,280,480),1-bt.smoothstep(e,1840,2120));return 1.3+(i>-790&&i<-410?10*t:0)}function G3(i){let e=i.length/2,t=null;for(let p=0;p<e;p++){let d=(p+1)%e,m=i[d*2]-i[p*2],u=i[d*2+1]-i[p*2+1],b=Math.hypot(m,u);if(b<.5)continue;m/=b,u/=b;let g=1e9,v=-1e9,_=1e9,x=-1e9;for(let E=0;E<e;E++){let y=i[E*2],w=i[E*2+1],C=y*m+w*u,T=-y*u+w*m;C<g&&(g=C),C>v&&(v=C),T<_&&(_=T),T>x&&(x=T)}let S=(v-g)*(x-_);(!t||S<t.ar)&&(t={ar:S,dx:m,dy:u,a0:g,a1:v,b0:_,b1:x})}if(!t)return null;let{dx:n,dy:s,a0:r,a1:a,b0:c,b1:l}=t,o=(r+a)/2,h=(c+l)/2,f={cx:o*n-h*s,cy:o*s+h*n,ux:n,uy:s,a:(a-r)/2,b:(l-c)/2,ar:t.ar};return f.b>f.a&&(f={...f,ux:-s,uy:n,a:f.b,b:f.a}),f}function h1(i){let e=0,t=i.length/2;for(let n=0;n<t;n++){let s=(n+1)%t;e+=i[n*2]*i[s*2+1]-i[s*2]*i[n*2+1]}return e/2}function C0(i,e,t){let n=!1,s=i.length/2;for(let r=0,a=s-1;r<s;a=r++){let c=i[r*2],l=i[r*2+1],o=i[a*2],h=i[a*2+1];l>t!=h>t&&e<(o-c)*(t-l)/(h-l)+c&&(n=!n)}return n}function V3(i,e,t){let n=i===0&&e<90;return i===3||t<(n?.38:.08)?7:t<(n?.72:.2)?8:t<.72?5:t<.92?6:7}function W3(i,e){let t=Math.max(128,i.length*(e?18:60)),n=new Float32Array(t*3),s=new Int8Array(t*3),r=new Int16Array(t*2),a=new Uint8Array(t*4),c=new Float32Array(t),l=new Uint32Array(t*2),o=()=>{t*=2;let M=(D,P)=>{let A=new D.constructor(t*P);return A.set(D),A};n=M(n,3),s=M(s,3),r=M(r,2),a=M(a,4),c=M(c,1)},h=0,f=0,p=(...M)=>{if(f+M.length>l.length){let D=new Uint32Array(l.length*2);D.set(l),l=D}for(let D of M)l[f++]=D},d={style:0,H:0,sd:0},m=0,u=(M,D,P,A,U,k)=>(h>=t&&o(),n[h*3]=M,n[h*3+1]=D,n[h*3+2]=-P,s[h*3]=A*127,s[h*3+1]=U*127,s[h*3+2]=-k*127,r[h*2]=d.x,r[h*2+1]=d.z,a[h*4+1]=d.style,a[h*4+2]=Math.min(255,Math.round(d.H/1.5)),a[h*4+3]=d.sd,c[h]=m,h++),b=(M,D,P,A)=>p(M,D,P,M,P,A),g=(M,D,P,A=1)=>{let U=M.length/2;for(let k=0;k<U;k++){let N=(k+1)%U,G=M[k*2],O=M[k*2+1],W=M[N*2],j=M[N*2+1],q=Math.hypot(W-G,j-O)||1,Q=(j-O)/q*A,K=-(W-G)/q*A,le=u(G,D,O,Q,0,K);m+=q;let ye=u(W,D,j,Q,0,K),he=u(W,P,j,Q,0,K);m-=q;let ue=u(G,P,O,Q,0,K);m+=q,A>0?b(le,ye,he,ue):b(le,ue,he,ye)}},v=(M,D)=>{let{flat:P,idx:A}=v1(M),U=h;for(let k=0;k<P.length/2;k++)u(P[k*2],D,P[k*2+1],0,1,0);for(let k=0;k<A.length;k+=3){let N=A[k],G=A[k+1],O=A[k+2];(P[G*2]-P[N*2])*(P[O*2+1]-P[N*2+1])-(P[G*2+1]-P[N*2+1])*(P[O*2]-P[N*2])>=0?p(U+N,U+G,U+O):p(U+N,U+O,U+G)}},_=(M,D)=>{let P=M.length/2,A=new Array(P*2);for(let U=0;U<P;U++){let k=(U+P-1)%P,N=(U+1)%P,G=M[U*2]-M[k*2],O=M[U*2+1]-M[k*2+1],W=Math.hypot(G,O)||1,j=M[N*2]-M[U*2],q=M[N*2+1]-M[U*2+1],Q=Math.hypot(j,q)||1,K=O/W,le=-G/W,ye=q/Q,he=-j/Q,ue=K+ye,R=le+he,Y=1+K*ye+le*he;Y<.3?(ue=ye,R=he):(ue/=Y,R/=Y),A[U*2]=M[U*2]-ue*D,A[U*2+1]=M[U*2+1]-R*D}return A},x=(M,D,P)=>{if(P>0){let A=D+P;for(let U of M){let k=_(U,.35);g(k,D,A,-1);let N=U.length/2,G=h;for(let O=0;O<N;O++)u(U[O*2],A,U[O*2+1],0,1,0),u(k[O*2],A,k[O*2+1],0,1,0);for(let O=0;O<N;O++){let W=(O+1)%N;b(G+O*2,G+O*2+1,G+W*2+1,G+W*2)}}}v(M,D)},S=(M,D,P,A,U,k,N,G,O)=>{let W=A-M,j=U-D,q=k-P,Q=N-M,K=G-D,le=O-P,ye=j*le-q*K,he=q*Q-W*le,ue=W*K-j*Q,R=Math.hypot(ye,he,ue)||1;return he<0&&(ye=-ye,he=-he,ue=-ue),[ye/R,he/R,ue/R]},E=M=>{let[D,P,A]=S(...M[0],...M[1],...M[2]),U=M[1][0]-M[0][0],k=M[1][2]-M[0][2],N=Math.hypot(U,k)||1;U/=N,k/=N;let G=h;for(let K of M)m=(K[0]-M[0][0])*U+(K[2]-M[0][2])*k,u(K[0],K[1],K[2],D,P,A);let O=M[1][0]-M[0][0],W=-(M[1][2]-M[0][2]),j=M[2][0]-M[0][0],q=-(M[2][2]-M[0][2]),Q=W*j-O*q>0;for(let K=1;K+1<M.length;K++)Q?p(G,G+K,G+K+1):p(G,G+K+1,G+K)},y=M=>{let[D,P,A]=M,U=P[2]-D[2],k=-(P[0]-D[0]),N=Math.hypot(U,k)||1;U/=N,k/=N;let G=h;u(D[0],D[1],D[2],U,0,k),u(P[0],P[1],P[2],U,0,k),u(A[0],A[1],A[2],U,0,k),p(G,G+1,G+2,G,G+2,G+1)},w=(M,D,P)=>{let U=M.a+.45,k=M.b+.45,N=vn(M.b*.62,1.1,4.2),G=(j,q,Q)=>[M.cx+M.ux*j-M.uy*q,Q,M.cy+M.uy*j+M.ux*q],O=D-.15,W=D+N;if(P){let j=M.a+.25;E([G(-j,-k,O),G(j,-k,O),G(j,0,W),G(-j,0,W)]),E([G(j,k,O),G(-j,k,O),G(-j,0,W),G(j,0,W)]),d.style=4,y([G(M.a,-M.b,D),G(M.a,M.b,D),G(M.a,0,D+N*M.b/k)]),y([G(-M.a,M.b,D),G(-M.a,-M.b,D),G(-M.a,0,D+N*M.b/k)])}else{let j=Math.max(0,U-k);E([G(-U,-k,O),G(U,-k,O),G(j,0,W),G(-j,0,W)]),E([G(U,k,O),G(-U,k,O),G(-j,0,W),G(j,0,W)]),E([G(U,-k,O),G(U,k,O),G(j,0,W)]),E([G(-U,k,O),G(-U,-k,O),G(-j,0,W)])}},C=(M,D,P,A,U,k,N,G,O)=>{let W=[];for(let[j,q]of[[-1,-1],[1,-1],[1,1],[-1,1]])W.push(M+U*P*j-k*A*q,D+k*P*j+U*A*q);return g(W,N,G),O&&v([W],G),W};i.forEach(M=>{let D=M.id;if(e&&M.h<14&&D%4&&Math.abs(h1(M.rings[0]))<480)return;let P=_i(D),A=_i(D+7777),U=_i(D+31337),k=_i(D+4242),N=_i(D+999),G=M.h,O=M.rings[0],W=O.length/2,j=M.kind===0?0:M.kind===2?U<.6?2:U<.8?1:3:M.kind===1?G<12?U<.5?0:1:U<.55?1:U<.8?3:2:M.kind===4?3:0;d={style:j,H:G,sd:U*9973*255&255},m=0;let q=Math.abs(h1(O)),Q=W<=80?G3(O):null,K=Q?q/(4*Q.a*Q.b):0;if(d.x=Math.round(Q?.cx??O[0]),d.z=-Math.round(Q?.cy??O[1]),e){g(O,0,G),v(M.rings,G);return}let le=Q&&M.rings.length===1&&K>.72,ye=M.kind===0||M.kind===1&&G<10&&q<900&&k<.55||M.kind===3&&q<1500;if(le&&ye&&Q.b>=1.6&&Q.b<14&&N>(M.kind===0?.12:0)){g(O,0,G);let ue=V3(M.kind,q,_i(D+555));d.style=ue,w(Q,G,M.kind!==3&&k>.62);return}if(le&&M.kind===2&&q>900&&G>45&&Q.b>14){let R=vn(Math.round(G*.22/4)*4,12,24);d.style=1,d.H=R+1.1,g(O,0,R+1.1),x(M.rings,R,1.1);let Y=.5+.3*N,te=.6+.3*P,pe=Q.a*Y,Me=Q.b*te,se=(Q.a-pe)*(A*2-1)*.8;d.style=j,d.H=G+1.2;let Ee=C(Q.cx+Q.ux*se,Q.cy+Q.uy*se,pe,Me,Q.ux,Q.uy,R,G+1.2,null);x([Ee],G,1.2),d.style=4,d.H=0,C(Q.cx+Q.ux*se,Q.cy+Q.uy*se,pe*.45,Me*.5,Q.ux,Q.uy,G,G+3.5+2*U,!0);return}let he=G>=6||M.kind!==0?G>40?1.3:1:.6;d.H=G+he;for(let ue of M.rings)g(ue,0,G+he);if(M.kind===4){v(M.rings,G+he);return}if(x(M.rings,G,he),Q&&G>=9&&q>220){d.style=4,d.H=0;let ue=q>2500?3:q>800?2:1;for(let R=0;R<ue;R++){let Y=_i(D*7+R*3+1)*2-1,te=_i(D*11+R*5+2)*2-1,pe=Q.cx+Q.ux*Y*Q.a*.55-Q.uy*te*Q.b*.55,Me=Q.cy+Q.uy*Y*Q.a*.55+Q.ux*te*Q.b*.55,se=vn(Q.a*(.12+.12*_i(D+R*17)),1.5,9),Ee=vn(Q.b*(.14+.14*_i(D+R*29)),1.5,7);!C0(O,pe,Me)||!C0(O,pe+Q.ux*se,Me+Q.uy*se)||!C0(O,pe-Q.ux*se,Me-Q.uy*se)||C(pe,Me,se,Ee,Q.ux,Q.uy,G,G+2.2+2*_i(D+R*13),!0)}}});let T=new nt;return T.setAttribute("position",new $e(n.slice(0,h*3),3)),T.setAttribute("normal",new $e(s.slice(0,h*3),3,!0)),T.setAttribute("aCenter",new $e(r.slice(0,h*2),2)),T.setAttribute("aInfo",new $e(a.slice(0,h*4),4)),T.setAttribute("aU",new $e(c.slice(0,h),1)),T.setIndex(new $e(h<65535?new Uint16Array(l.subarray(0,f)):l.slice(0,f),1)),T.computeBoundingSphere(),T}var P0=Gt;function q3(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Hs(i)}var Qu=ft("c"),_n=new e0({canvas:Qu,antialias:!0,powerPreference:"high-performance"});_n.toneMapping=Js;_n.toneMappingExposure=1.26;var fr=!1,_1=()=>_n.setPixelRatio(fr?1:vn(devicePixelRatio,1.25,1.75));_1();_n.setSize(innerWidth,innerHeight,!1);_n.shadowMap.enabled=!0;_n.shadowMap.type=Ys;_n.shadowMap.autoUpdate=!1;var Si=new Pa;Si.fog=new Ca(12573166,8e3,3e4);var ef=9,ns=Math.tan(bt.degToRad(17.5))/Math.tan(bt.degToRad(ef/2)),Et=new Rn(ef,innerWidth/innerHeight,5,16e4);function X3(){an=null;let i=ns;ns=Math.tan(bt.degToRad(17.5))/Math.tan(bt.degToRad(Et.fov/2)),Et.position.sub(Rt.target).multiplyScalar(ns/i).add(Rt.target),Rt.minDistance=170*ns,Rt.maxDistance=235e3*ns}var F0=()=>Et.position.distanceTo(Rt.target)/ns,Rt=new _0(Et,Qu);Rt.enableDamping=!0;Rt.dampingFactor=.08;Rt.maxPolarAngle=1.38;Rt.minDistance=170*ns;Rt.maxDistance=235e3*ns;Rt.zoomToCursor=!0;function Is(i,e,t,n,s,r=0,a=!0){let c=new V(i,r,e),l=t/(2*Math.tan(bt.degToRad(Et.fov/2)))*(a?Math.max(1,1.35/Et.aspect):1);return{pos:new V().setFromSphericalCoords(l,bt.degToRad(90-s),bt.degToRad(n)).add(c),tgt:c}}var ju=()=>Is(-540,-940,840,48,35),u1=()=>Is(-1370,1480,765,45,32,72),f1=()=>Is(-630,4900,34800,0,64),j3={gbk:[106.8026,-6.2185,865],scbd:[106.8092,-6.22585,950],dukuh:[106.8228,-6.201,850],grogol:[106.79,-6.167,1120],banteng:[106.8352,-6.1701,600],senayan:[106.7991,-6.226,920],pusat:[106.83008,-6.17212,880],barat:[106.7902,-6.1772,2400],utara:[106.851,-6.127,2850],timur:[106.8992,-6.2238,2100],selatan:[106.8012,-6.2445,990],seribu:[106.614,-5.746,1350],tidung:[106.502,-5.799,2100],pari:[106.619,-5.858,1800],sebira:[106.46094,-5.20471,1250]},Wu={gbkRun:[-3474,4213,109,46,30,3],monas:[-884,-606,130,33,33,7],gondangdia:[-311,569,111,-18,52,2],plaza:[-1413,1448,111,31,36,5],borobudur:[48,-1054,113,-143,38,7]},y1=ju();Et.position.copy(y1.pos);Rt.target.copy(y1.tgt);var Yu=Kp();Si.add(Yu);var dr=new M0(_n),ci=new Yi,M1=new S0(Si,Et);dr.addPass(M1);var Ku=new la(new Pe(innerWidth/2,innerHeight/2),.4,.35,.92);dr.addPass(Ku);var tf=new ca($p);dr.addPass(tf);dr.addPass(new w0);var ur=!0,nf=()=>{_n.setSize(innerWidth,innerHeight,!1),dr.setPixelRatio(_n.getPixelRatio()),dr.setSize(innerWidth,innerHeight),tf.uniforms.uRes.value.set(innerWidth*_n.getPixelRatio(),innerHeight*_n.getPixelRatio())};nf();addEventListener("resize",()=>{nf(),Et.aspect=innerWidth/innerHeight,Et.updateProjectionMatrix()});var ha=new Qa(13624053,7037004,1.3),fn=new to(16777215,2.2);fn.castShadow=!0;fn.shadow.mapSize.set(2048,2048);fn.shadow.radius=1.1;fn.shadow.bias=-55e-6;fn.shadow.normalBias=.55;Si.add(ha,fn,fn.target);var yi=new zn,Mi=new zn;Si.add(yi);yi.add(Mi);var Pt={},Tn=new s0;function L0(i,e,t=!1){let n=new Mt(i,e);return n.receiveShadow=!0,n.castShadow=t,n}var Ps={flat(i,e,t){Tn.batch(yi,i,n=>ri(n[0],e),n=>L0(H3(n,e),t),{},1100)},lines(i,e,t,n=!1){let s=t===Pt.major?"major":t===Pt.minor?"minor":t===Pt.river?"river":"rail";i=i0(i),s==="major"&&Ap(i),Tn.batch(yi,nr(i),r=>ri(r.pts,typeof e=="function"?12:e,r.w),r=>L0($r(r,e,s),t,n),{},1100)}},Y3=(i,e=0,t={})=>new en({color:i,polygonOffset:e>0,polygonOffsetFactor:-e,polygonOffsetUnits:-e*2,...t}),Tt,Yo,Xo,S1,Ju,On,Zu=0,E0,Ko=[],w1,E1,T1=.75,Fi;async function K3(){var x;let i="Memuat peta Jakarta\u2026",e=0;Li(i,5),Object.assign(Gt,Hp(_n));let t,n,s;[Tt,Yo,E0,S1,t,n,s]=await Promise.all([z3("data/jakpus.bin.gz"),Rm(),$3(),Am(Mi,ua,()=>{Jo=null}),Im().catch(S=>(console.warn(S),[[],[]])),hm(),Qp()].map(async S=>{let E=await S;return Li(i,5+5*++e),E})),await Di(),Li("Membentuk daratan\u2026",40),Pt.land=o0(E0,"#8f8a80","land"),Pt.soil=new en({vertexColors:!0});function r(S,E=0){Tn.batch(yi,S,y=>{let w=ri(y,0);return w.min.y=-Gu,w},y=>{let w=y.map(A=>{let U=[];for(let k=0;k<A.length/2;k++)U.push(Xu(A,k));return new Ti(U)}),C=new ji(w,{depth:Gu,bevelEnabled:!1,curveSegments:1});C.rotateX(-Math.PI/2),C.translate(0,-Gu+E,0),C.deleteAttribute("uv");let T=C.attributes.position,M=new Uint8Array(T.count*3),D=l1("#7a5a3c"),P=l1("#3b2a1d");for(let A=0;A<T.count;A++){let U=T.getY(A)<0?P:D;M[A*3]=U.r*255,M[A*3+1]=U.g*255,M[A*3+2]=U.b*255}return C.setAttribute("color",new $e(M,3,!0)),L0(C,[Pt.land,Pt.soil])},{},4e3)}r(Yo.land),r(n.railLand,-.25);let a=new Mt(new Kn(6e5,6e5),Eo(0,"#0e2830",.45));a.rotation.x=-Math.PI/2,a.position.y=-5,a.receiveShadow=!0,yi.add(a),await Di(),Li("Menggambar jalan dan sungai\u2026",48);let c=["#c4d0a8","#d2dcb4","#c8d8a8","#b8bca4","#9aa888","#d8d2c2"];Pt.park=o0(E0,c[0],"green",1);let l={};for(let S of Tt.greens)(l[x=S.cls]||(l[x]=[])).push(S.rings);for(let S in l){let E=S==5?Yp("#a5a7a4",{amt:.24,scale:.24,layer:1,plaza:!0}):o0(E0,c[S],"green",1);Ps.flat(l[S],.3+S*.05,E)}Pt.water=Eo(2,"#123444",.4,1),Pt.river=Eo(2,"#284239",.35,0),Pt.pond=Eo(2,"#183828",.32,2),Ps.flat(Tt.waterPolys,.6,Pt.pond);let o=[16,10,3.5],h=Tt.waterLines.map(S=>({pts:S.pts,w:o[S.cls]})),f=[22,20,16,12,9,6,4.5],p=Tt.roads.filter(S=>S.cls>=5).map(S=>({pts:S.pts,w:f[S.cls]})),d=Tt.roads.filter(S=>S.cls<5).map(S=>({pts:S.pts,w:f[S.cls]}));Pt.minor=es("#66686a","minor",3),Pt.major=es("#45484c","major",4);let m=Tt.rails.map(S=>({pts:S.pts,w:4.2})),u=m.filter(S=>S.pts.some((E,y,w)=>!(y%2)&&Vu(E,w[y+1])>1.3));Ps.lines(u.map(S=>({pts:S.pts,w:6.2})),(S,E)=>Vu(S,E)-.18,Y3("#b2b5b6",2),!0),Ps.lines(m,Vu,es("#645a51","rail",5)),await Di(),Li("Menyusun bangunan\u2026",56),Zu=Tt.buildings.length;let b=Fo(qp());Tn.batch(Mi,Tt.buildings,S=>ri(S.rings[0],S.h+7,2),(S,E)=>{let y=L0(W3(S,E===2),b,!0);return y.customDepthMaterial=h0,y},{scaled:!0,level:S=>S.height>6500?2:1},420),await Di(),Li("Menanam pepohonan\u2026",65),await Di();let g=em(s);J3(g),Tt.trees=null,Li("Menyatukan kawasan Jakarta\u2026",72),await Di(),Xo=Cm(Yo,Tn,yi,Mi,Pt,Ps,()=>es("#8a7c6d","rail",5),C0,{minor:p,major:d,rivers:h,onDeck:g}),Ps.lines(h,.65,Pt.river),Ps.lines(d,1.1,Pt.major),Ps.lines(p,.9,Pt.minor),tm(yi,Tn,s),Zu+=Xo.buildings,Tt.roads.push(...Xo.roads),Tt.rails.push(...Xo.rails),Q3();let[v,_]=t;um(n,s),On=fm(yi,Tn,n),w1=Lm(Ko,v,ft("labels-layer"),ft("labelCategory"),S=>{if(S.stop)return On.selectStop(S.stop);let E=new V(S.x,S.d?0:S.y*Mi.scale.y*.38,S.z),y=S.d??Math.max(275,S.y*Mi.scale.y*1.75);C1(E,Math.min(F0(),y))},On),E1=Qm(yi,_),eM(),await Di(),Li("Menyiapkan lalu lintas\u2026",84),Ju=sm(yi,Tt.roads,A1,n.routes,s,g),Pt.head=Ju.head,nM()}function J3(i){let e=1e9,t=1e9,n=-1e9,s=-1e9,r=Tt.boundary;for(let P=0;P<r.length;P+=2)e=Math.min(e,r[P]),n=Math.max(n,r[P]),t=Math.min(t,r[P+1]),s=Math.max(s,r[P+1]);let a=(P,A,U)=>{let k=!1;for(let N=0,G=P.length/2-1;N<P.length/2;G=N++){let O=P[N*2],W=P[N*2+1],j=P[G*2],q=P[G*2+1];W>U!=q>U&&A<(j-O)*(U-W)/(q-W)+O&&(k=!k)}return k},c=4,l=Math.ceil((n-e)/c)+1,o=Math.ceil((s-t)/c)+1,h=new Uint8Array(l*o),f=(P,A)=>((A-t)/c|0)*l+((P-e)/c|0),p=(P,A,U,k)=>{let N=vn((P-e)/c|0,0,l-1),G=vn((U-e)/c|0,0,l-1),O=vn((A-t)/c|0,0,o-1),W=vn((k-t)/c|0,0,o-1);for(let j=O;j<=W;j++)h.fill(1,j*l+N,j*l+G+1)};for(let P of Tt.buildings){let A=P.rings[0],U=1e9,k=1e9,N=-1e9,G=-1e9;for(let O=0;O<A.length;O+=2)U=Math.min(U,A[O]),N=Math.max(N,A[O]),k=Math.min(k,A[O+1]),G=Math.max(G,A[O+1]);p(U,k,N,G)}let d=[22,20,16,12,9,6,4.5],m=(P,A)=>{for(let U=0;U<P.length/2-1;U++){let k=P[U*2],N=P[U*2+1],G=P[U*2+2],O=P[U*2+3],W=Math.hypot(G-k,O-N),j=Math.ceil(W/3);for(let q=0;q<=j;q++){let Q=k+(G-k)*q/j,K=N+(O-N)*q/j;p(Q-A,K-A,Q+A,K+A)}}};for(let P of Tt.roads)m(P.pts,d[P.cls]/2);for(let P of Tt.rails)m(P.pts,4);for(let P of Tt.waterLines)m(P.pts,8);let u=P=>{let A=P[0],U=1e9,k=1e9,N=-1e9,G=-1e9;for(let O=0;O<A.length;O+=2)U=Math.min(U,A[O]),N=Math.max(N,A[O]),k=Math.min(k,A[O+1]),G=Math.max(G,A[O+1]);for(let O=k;O<G;O+=c)for(let W=U;W<N;W+=c)a(A,W,O)&&p(W,O,W,O)};for(let P of Tt.greens)(P.cls===5||P.cls===1)&&u(P.rings);for(let P of Tt.waterPolys)u(P);{let[P,A]=x1(106.82715,-6.17539);p(P-75,A-75,P+75,A+75)}let b=(P,A)=>P>e&&P<n&&A>t&&A<s&&!h[f(P,A)],g=(P,A)=>{h[f(P,A)]=1},v=[],_=(P,A,U)=>{b(P,A)&&a(r,P,A)&&!i(P,A)&&Math.hypot(P+1341,A+1522)>44&&!(Math.max(Math.abs(P+885),Math.abs(A-640))<215&&(Math.min(Math.abs(P+885),Math.abs(A-640))<29||Math.hypot(P+885,A-640)<155))&&(g(P,A),v.push([P,A,U]))};for(let P=0;P<Tt.trees.length/2;P++)_(Tt.trees[P*2],Tt.trees[P*2+1],1.1);for(let P of Tt.greens){if(![0,2,3,4].includes(P.cls))continue;let A=P.rings[0],U=1e9,k=1e9,N=-1e9,G=-1e9;for(let W=0;W<A.length;W+=2)U=Math.min(U,A[W]),N=Math.max(N,A[W]),k=Math.min(k,A[W+1]),G=Math.max(G,A[W+1]);let O=Math.min(3e3,(N-U)*(G-k)/(P.cls===4?75:150));for(let W=0;W<O;W++){let j=U+Qn()*(N-U),q=k+Qn()*(G-k);a(A,j,q)&&_(j,q,1.15)}}for(let P of Tt.roads){if(P.cls>5)continue;let A=P.pts,U=d[P.cls]/2+2.2,k=P.cls<=2?10:13,N=Qn()*k;for(let G=0;G<A.length/2-1;G++){let O=A[G*2],W=A[G*2+1],j=A[G*2+2],q=A[G*2+3],Q=Math.hypot(j-O,q-W);if(!Q)continue;let K=(j-O)/Q,le=(q-W)/Q;for(let ye=N;ye<Q;ye+=k){let he=O+K*ye,ue=W+le*ye;Qn()<.8&&_(he-le*U,ue+K*U,.95),Qn()<.8&&_(he+le*U,ue-K*U,.95)}N=((N-Q)%k+k)%k}}for(let P=0;P<9e4;P++)_(e+Qn()*(n-e),t+Qn()*(s-t),.8);Z3(e,t,n,s,v,d,a);for(let P=v.length-1;P>0;P--){let A=Qn()*(P+1)|0;[v[P],v[A]]=[v[A],v[P]]}let x=i1(_n),S=Jp(x.leafAtlas),E=[0,1,7,6,4,5,11,2,8,9,10,12,13,14,15,3].map(P=>{let{wood:A,leaf:U}=x.tree(P,2);for(let k=0;k<A.attributes.uv.count;k++)A.attributes.uv.setXY(k,-1,0);return U?tt([A,U]):A}),y=new Map,w=new V(0,1,0),C=new mn,T=new V,M=new V,D=new et;v.forEach(([P,A,U])=>{let k=Math.floor(P/1100)*1e4+Math.floor(A/1100),N=Qn(),G=N<.5?0:N<.86?1:N<.97?2+Math.abs(k)%2:4+Math.abs(k)%12,O=k*E.length+G;y.has(O)||y.set(O,[]),y.get(O).push([P,A,U])});for(let[P,A]of y){let U=E[(P%E.length+E.length)%E.length];U.computeBoundingSphere();let k=U.boundingSphere,N=new Float32Array(A.length*5),G=new At;A.forEach(([O,W,j],q)=>{let Q=j*(.65+Qn()*.65),K=Qn()*6.28,le=Q*(.85+Qn()*.32);N.set([O,-W,Q,K,le],q*5);let ye=(k.radius+k.center.length())*Math.max(Q,le)+3;G.expandByPoint(M.set(O-ye,-2,-W-ye)),G.expandByPoint(M.set(O+ye,ye,-W+ye))}),Tn.add(Mi,G,()=>{let O=new Wt(U,S,N.length/5);return O.castShadow=O.receiveShadow=!0,O},{scaled:!0,level:O=>O.height<6200?1:0,update(O,W){O.count=0;let j=W.eco?Math.ceil(N.length/5*.28)*5:N.length;for(let q=0;q<j;q+=5){let Q=N[q],K=N[q+1],le=N[q+2],ye=N[q+4],he=(k.radius+Math.hypot(k.center.x,k.center.z))*Math.max(le,ye)+3;W.visible(Q,k.center.y*ye,K,he)&&(C.setFromAxisAngle(w,N[q+3]),D.compose(M.set(Q,0,K),C,T.set(le,ye,le)),O.setMatrixAt(O.count++,D))}Fn(O)}})}Pt.tree=S,Pt.variants=E}function Z3(i,e,t,n,s,r,a){let l=Math.ceil((t-i)/6)+2,o=Math.ceil((n-e)/6)+2,h=l*o,f=[0,1,2,3].map(()=>new Float32Array(h)),p=(g,v,_,x)=>{let S=Math.max(0,Math.floor((v-x-i)/6)),E=Math.min(l-1,Math.floor((v+x-i)/6)),y=Math.max(0,Math.floor((_-x-e)/6)),w=Math.min(o-1,Math.floor((_+x-e)/6));for(let C=y;C<=w;C++)for(let T=S;T<=E;T++){let M=i+(T+.5)*6,D=e+(C+.5)*6,P=Math.hypot(M-v,D-_),A=vn((x+6*.5-P)/6,0,1);A>g[C*l+T]&&(g[C*l+T]=A)}},d=(g,v,_)=>{for(let x=0;x<v.length/2-1;x++){let S=v[x*2],E=v[x*2+1],y=v[x*2+2],w=v[x*2+3],C=Math.hypot(y-S,w-E),T=Math.ceil(C/3);for(let M=0;M<=T;M++)p(g,S+(y-S)*M/T,E+(w-E)*M/T,_)}};for(let g of Tt.roads)d(f[0],g.pts,r[g.cls]/2+2.4);for(let g of Tt.rails)d(f[3],g.pts,5);for(let g of s)p(f[2],g[0],g[1],3.2*g[2]);for(let g of Tt.buildings){let v=g.rings[0],_=1e9,x=1e9,S=-1e9,E=-1e9;for(let w=0;w<v.length;w+=2)_=Math.min(_,v[w]),S=Math.max(S,v[w]),x=Math.min(x,v[w+1]),E=Math.max(E,v[w+1]);let y=!1;for(let w=Math.floor((x-e)/6);w<=Math.floor((E-e)/6);w++)for(let C=Math.floor((_-i)/6);C<=Math.floor((S-i)/6);C++)C<0||w<0||C>=l||w>=o||a(v,i+(C+.5)*6,e+(w+.5)*6)&&(f[1][w*l+C]=1,y=!0);if(!y){let w=Math.floor(((_+S)/2-i)/6),C=Math.floor(((x+E)/2-e)/6);w>=0&&C>=0&&w<l&&C<o&&(f[1][C*l+w]=Math.max(f[1][C*l+w],.6))}}let m=g=>{let v=new Float32Array(h);for(let _=0;_<o;_++)for(let x=0;x<l;x++){let S=0;for(let E=-1;E<=1;E++)S+=g[_*l+vn(x+E,0,l-1)];v[_*l+x]=S/3}for(let _=0;_<o;_++)for(let x=0;x<l;x++){let S=0;for(let E=-1;E<=1;E++)S+=v[vn(_+E,0,o-1)*l+x];g[_*l+x]=S/3}};m(f[0]),m(f[1]),m(f[1]),m(f[2]),m(f[3]);let u=new Uint8Array(h*4);for(let g=0;g<h;g++)for(let v=0;v<4;v++)u[g*4+v]=Math.min(255,f[v][g]*255);let b=new gn(u,l,o,Jt);b.magFilter=b.minFilter=kt,b.needsUpdate=!0,To.uSurf.value=b,To.uSurfXf.value.set(i,e,l*6,o*6),To.uSurfOn.value=1}async function $3(){let i=async(n,s)=>{let r=await new Xs().loadAsync("assets/terrain/ground_"+n+".webp"),a=document.createElement("canvas");a.width=r.width,a.height=r.height;let c=a.getContext("2d");c.drawImage(r,0,0);let l=new Os(new Uint8Array(c.getImageData(0,0,a.width,a.height).data.buffer),a.width,a.height/4,4);return s&&(l.colorSpace=Ut),l.wrapS=l.wrapT=ds,l.generateMipmaps=!0,l.minFilter=Dn,l.magFilter=kt,l.anisotropy=4,l.needsUpdate=!0,{value:l}},[e,t]=await Promise.all([i("albedo",!0),i("data",!1)]);return{uGndA:e,uGndD:t}}function ua(i,e){let[t,n]=x1(i,e);return new V(t,0,-n)}function Q3(){Ko.push(["PGN Pusat",new V(-2222.5,51,-2372),1e3],["Monas",ua(106.82715,-6.17539).setY(140),310],["Masjid Istiqlal",new V(-467,70,-1260),1250],["Bundaran HI",ua(106.82303,-6.19495).setY(40),1150]),Ko.push(["Gelora Bung Karno",ua(106.8026,-6.2185).setY(60),1600]);let i=[["SCBD",106.8092,-6.22585,1300],["Dukuh Atas",106.8228,-6.201,950],["Grogol",106.79,-6.167,1180],["Senayan",106.7991,-6.226,1100],["Lapangan Banteng",106.8352,-6.1701,800],["Tanjung Duren",106.7902,-6.1772,2100],["Kota Tua",106.8133,-6.1352,1600],["Ancol",106.842,-6.124,2400],["Blok M",106.8034,-6.2446,1850],["Jatinegara",106.8992,-6.2238,2e3],["Taman Mini",106.894,-6.302,2700],["Ragunan",106.82,-6.311,2900],["Pulau Pramuka",106.614,-5.746,1800],["Pulau Tidung",106.502,-5.799,2300],["Pulau Pari",106.619,-5.858,2100],["Pulau Sebira",106.46094,-5.20471,1600],["Stasiun Gambir",106.83066,-6.17656,1200],["Katedral Jakarta",106.83326,-6.16926,900],["Pasar Tanah Abang",106.81343,-6.18596,1500],["Jl. M.H. Thamrin",106.8229,-6.1866,1700],["Pasar Senen",106.84183,-6.17432,1500],["Taman Suropati \xB7 Menteng",106.83248,-6.19953,1500],["Kemayoran",106.846,-6.153,2500],["Gedung DPR/MPR",106.8,-6.21,1500]];for(let[e,t,n,s]of i)Ko.push([e,ua(t,n).setY(60),s])}var A1=q3();function eM(){Pt.street=new ms({size:26,map:A1,color:"#ffc679",transparent:!0,opacity:0,depthWrite:!1,blending:Ji}),Tn.batch(Mi,Tt.roads.filter(i=>i.cls<=4),i=>ri(i.pts,7,20),i=>{let e=[];for(let n of i){let s=n.pts,r=[9,9,8,6,5][n.cls],a=0;for(let c=0;c<s.length/2-1;c++){let l=s[c*2],o=s[c*2+1],h=s[c*2+2],f=s[c*2+3],p=Math.hypot(h-l,f-o);if(!p)continue;let d=(h-l)/p,m=(f-o)/p;for(let u=a;u<p;u+=34){let b=(u*7|0)%2?1:-1;e.push(l+d*u-m*r*b,7,-(o+m*u+d*r*b))}a=(a-p)%34,a<0&&(a+=34)}}let t=new nt;return t.setAttribute("position",new He(e,3)),new zs(t,Pt.street)},{scaled:!0,level:i=>i.lights?1:0},1200)}var kn={day:"work",weather:"auto",clock:"play",speed:1,wind:!0,sound:!0,ortho:!1,pointer:!1},tM=new V(0,1,0),R1=.6,d1=1,D0=5e3;function nM(){let i=new nt,e=new Float32Array(D0*6);i.setAttribute("position",new $e(e,3).setUsage(xi)),Fi=new Na(i,new Br({color:13622506,transparent:!0,opacity:.45})),Fi.frustumCulled=!1,Fi.visible=!1,Fi.userData.d=Float32Array.from({length:D0*3},Qn),Si.add(Fi)}function iM(i,e){let t=F0(),n=vn(t*.7,150,5e3),s=n*1.2,r=n*.035,a=Fi.geometry.attributes.position.array,c=Rt.target,l=Fi.userData.d,o=e?D0*3:D0*1.5,h=0;for(let f=0;f<o;f+=3){let p=c.x+(l[f]-.5)*2*n,d=c.z+(l[f+1]-.5)*2*n,m=l[f+2],u=s-(i*s*.9*(.8+m*.4)+m*s)%s;Tn.visible(p,u-r*.5,d,r*.6,!1)&&(a[h++]=p,a[h++]=u,a[h++]=d,a[h++]=p-r*.15*Gt.uWind.value,a[h++]=u-r,a[h++]=d)}Fi.geometry.setDrawRange(0,h/3),Fi.geometry.attributes.position.needsUpdate=!0}var T0=[[0,"#060a1c","#141a3a"],[4.6,"#070b20","#1a2046"],[5.4,"#2a2f5e","#c9826a"],[6.2,"#6f9bd0","#f6c08a"],[7.5,"#6aaee6","#d4ecfa"],[15.5,"#5fa5e0","#d7edfa"],[17.3,"#5476b0","#f5b27a"],[18.1,"#3a3d73","#e0785a"],[18.9,"#141a3e","#3b3360"],[20,"#060a1c","#141a3a"],[24,"#060a1c","#141a3a"]],sM=new ze,rM=new ze;function aM(i){let e=0;for(;e<T0.length-2&&T0[e+1][0]<=i;)e++;let[t,n,s]=T0[e],[r,a,c]=T0[e+1],l=(i-t)/(r-t);return[sM.set(n).lerp(rM.set(a),l).getHexString(),new ze(s).lerp(new ze(c),l)]}var oM=i=>i<5?1:i<6.4?1-(i-5)/1.4:i<17.6?0:i<19?(i-17.6)/1.4:1,cM=[[4,"Dini hari"],[5.5,"Subuh"],[10,"Pagi"],[15,"Siang"],[18,"Sore"],[24,"Malam"]],lM=i=>cM.find(([e])=>i<e)[1],Bn=461,is=!1,jo=!0,A0=!0,I0=-99,Jo=null;function hM(){let i=Bn/60,e=oM(i),t=1-e;if(P0.uNight.value=e,P0.uHour.value=i,P0.uWet.value=is?1:0,Math.abs(Bn-I0)>.5){I0=Bn;let[l,o]=aM(i);Gt.uZenith.value.set("#"+l),Gt.uHorizon.value.copy(o),Si.fog.color.copy(o)}let n=(i-6)/12*Math.PI,s=Math.sin(n),r=s>-.05,a=r?new V(Math.cos(n),Math.max(.12,s*1.25),-.26):new V(-.4,.8,.5);fn.position.copy(Rt.target).addScaledVector(a.normalize(),6e3),fn.target.position.copy(Rt.target);let c=vn(1-s*1.45,0,1);fn.color.setRGB(1,1-c*.25,1-c*.5),fn.intensity=r?.8+4.1*vn(s*2.4,0,1):.22,r||fn.color.setRGB(.6,.7,1),ha.intensity=.12+.57*t,ha.color.setRGB(.46,.64,1),ha.groundColor.setRGB(.22,.29,.48),Gt.uSunDir.value.copy(a),Gt.uSunCol.value.copy(fn.color),Gt.uSunAmt.value=r?vn(s*4,0,1)*(is?.1:1):0,is&&(fn.intensity*=.35,ha.intensity*=.8,Gt.uZenith.value.lerp(new ze("#7d8b99"),.6),Gt.uHorizon.value.lerp(new ze("#a6b0ba"),.5),I0=-99),Pt.street.opacity=e*.9,Pt.major.emissive.setRGB(.2*e,.12*e,.05*e),Pt.minor.emissive.setRGB(.07*e,.05*e,.03*e),Pt.head.opacity=Math.min(1,e*1.2+(is?.3:0))}var an=null;function C1(i,e){On.state.tracked=null;let t=Et.position.clone().sub(Rt.target).normalize();an={t:0,p0:Et.position.clone(),t0:Rt.target.clone(),t1:i,p1:i.clone().addScaledVector(t,e*ns)}}var P1,I1;function uM(){ft("time").addEventListener("input",t=>{Bn=+t.target.value}),P1=e1(kn),dm(On,i,Is),ft("real").onclick=()=>{let t=ft("real").classList.toggle("on");ur=!t,ft("tilt").classList.toggle("on",ur),Et.fov=t?29:ef,X3()};for(let[t,n,s]of[["left",-.32,1],["right",.32,1],["plus",0,.72],["minus",0,1.39]])ft(t).onclick=()=>{an=null;let r=Et.position.clone().sub(Rt.target);Et.position.copy(Rt.target).add(r.applyAxisAngle(tM,n).multiplyScalar(s))};ft("density").addEventListener("input",t=>{R1=t.target.value/100}),ft("pedestrians").addEventListener("input",t=>{T1=t.target.value/100,ft("pedestrianValue").value=t.target.value+"%"}),ft("hscale").addEventListener("input",t=>{P0.uHScale.value=+t.target.value,Mi.scale.y=+t.target.value,ft("hval").textContent=(+t.target.value).toFixed(1)+"\xD7",Jo=null}),ft("labels").onclick=t=>{jo=!jo,ft("labelCategory").disabled=!jo,t.currentTarget.classList.toggle("on",jo)},ft("shadow").onclick=t=>{A0=!A0,fn.castShadow=A0,_n.shadowMap.needsUpdate=!0,Si.traverse(n=>{Array.isArray(n.material)?n.material.forEach(s=>s.needsUpdate=!0):n.material&&(n.material.needsUpdate=!0)}),t.currentTarget.classList.toggle("on",A0)},ft("eco").onclick=t=>{fr=!fr,_1(),nf(),t.currentTarget.classList.toggle("on",fr)},ft("tilt").onclick=t=>{ur=!ur,t.currentTarget.classList.toggle("on",ur)};function i({pos:t,tgt:n}){On.state.tracked=null,an={t:0,p0:Et.position.clone(),t0:Rt.target.clone(),t1:n,p1:t}}ft("home").onclick=()=>i(ju()),ft("hi").onclick=()=>i(u1()),ft("overview").onclick=()=>i(f1()),ft("region").onchange=t=>{let n=t.target.value;if(n){if(n==="all")i(Is(-18900,-43500,144e3,0,78,0,!1));else if(n==="main")i(f1());else if(n==="hi")i(u1());else if(Wu[n])i(Is(...Wu[n],!1));else if(n==="pgn")i(Is(-2197,-2386,128,20,26,17));else if(n==="pusat")i(ju());else{let[s,r,a]=j3[n],c=ua(s,r);i(Is(c.x,c.z,a,31,41))}t.target.value=""}},Rt.addEventListener("start",()=>{an=null,On.state.tracked=null});let e=Ko.slice();for(let t of ft("region").options){let n=Wu[t.value];n&&t.value!=="monas"&&e.push([t.text,new V(n[0],0,n[1])])}I1=t1({land:Yo.land,railLand:On.data.railLand,roads:Tt.roads},e,Rt,kn,t=>(m1-t.z/b1).toFixed(5)+"\xB0  "+(p1+t.x/g1).toFixed(5)+"\xB0",t=>C1(t,Math.min(2400,F0()))),Qu.addEventListener("dblclick",()=>ft("home").onclick())}var fM=ft("fps"),$u=performance.now(),qu=0,R0=0;function dM(){let i=F0(),e=vn(i*.56*Math.max(1,Et.aspect/1.55),260,7e3),t=[Math.round(Rt.target.x/(e*.1)),Math.round(Rt.target.z/(e*.1)),Math.round(Math.log(e)*8),Math.round(Bn/4),fn.castShadow,Mi.scale.y].join();if(t===Jo)return;Jo=t;let n=fn.shadow.camera;n.left=-e,n.right=e,n.top=e,n.bottom=-e,n.near=100,n.far=14e3,n.updateProjectionMatrix(),_n.shadowMap.needsUpdate=!0}function L1(i){requestAnimationFrame(L1);let e=i-$u;if(fr&&e<31)return;$u=i;let t=Math.min(e/1e3,.1);kn.clock==="live"&&(Bn=(Date.now()/6e4+420)%1440),kn.clock==="play"&&(Bn=(Bn+kn.speed*e/6e4)%1440);let n=kn.weather==="auto"?Bn>=840&&Bn<970?"rain":"sun":kn.weather;P1(n);let s=n==="storm";if(is!==(n!=="sun")&&(I0=-99),is=Fi.visible=n!=="sun",d1=s?.32:is?.55:1,Gt.uWind.value=kn.wind?s?3:1:0,On.setClock(Bn,kn.day,kn.clock==="live"),On.state.tracked){let p=On.locate(On.state.tracked),d=an?.t1??Rt.target,m=new V(p.x,p.y,-p.n).sub(d);d.add(m),(an?.p1??Et.position).add(m)}if(an){an.t=Math.min(1,an.t+t/1.6);let p=an.t*an.t*(3-2*an.t);Rt.target.lerpVectors(an.t0,an.t1,p),Et.position.lerpVectors(an.p0,an.p1,p),an.t>=1&&(an=null)}Rt.update();let r=Et.position.distanceTo(Rt.target);Et.near=Math.max(3,r*.19),Et.far=r*6+2e4,Et.updateProjectionMatrix(),Si.fog.near=r*1.4+2e3,Si.fog.far=r*4+16e3,hM(),s&&(fn.intensity*=.32,ha.intensity*=.56),Gt.uTime.value=i/1e3,Yu.position.copy(Et.position),Yu.scale.setScalar(Et.far*.9);let a=r*2*Math.tan(bt.degToRad(Et.fov/2)),c=kn.ortho?ci:Et;kn.ortho&&(ci.position.copy(Et.position),ci.quaternion.copy(Et.quaternion),ci.top=a/2,ci.bottom=-ci.top,ci.right=ci.top*Et.aspect,ci.left=-ci.right,ci.far=Et.far,ci.updateProjectionMatrix());let l=Tn.sync(c,Mi.scale.y,a,fr,Pt.street.opacity>0);(l||On.state.dirty)&&Tn.update()&&(Jo=null),On.state.dirty=!1,S1(Rt.target,Tn,l);let o=Ju.update(Tn,l,Rt.target,t,R1,Bn/60,kn.day,d1,On);E1(Tn,l,t,Bn/60,kn.day,n,T1),ft("options").hidden||(ft("vehicleCount").textContent=o.toLocaleString("id-ID")),is&&iM(i/(s?580:1e3),s),dM(),M1.camera=c;let h=Gt.uNight.value;!fr&&(ur||h>.05)?(Ku.enabled=h>.05,Ku.strength=.5*h,tf.uniforms.uAmt.value=ur?1-bt.smoothstep(a,4e3,32e3):0,dr.render()):_n.render(Si,c),I1(c,a),w1(Tn,l,jo);let f=Math.floor(Bn);ft("clock").textContent=String(f/60|0).padStart(2,"0")+":"+String(f%60).padStart(2,"0"),ft("phase").textContent=s?"Badai":is?"Hujan":lM(Bn/60),(kn.clock!=="paused"||+ft("time").value!==f)&&(ft("time").value=f),qu++,R0+=e,R0>500&&(fM.textContent=Math.round(qu*1e3/R0)+" fps",qu=0,R0=0)}var vE=K3().then(async()=>{Li("Menyiapkan tampilan 3D\u2026",92),await Di(),uM();let i=Tt.roads.length-Xo.roads.length+Yo.tiles.reduce((t,n)=>t+n.roads.filter(([s])=>s<7).length,0);ft("stats").innerHTML=`${Zu.toLocaleString("id-ID")} gedung \xB7 ${i.toLocaleString("id-ID")} ruas jalan \xB7 <span id="vehicleCount">0</span> kendaraan terlihat`,$u=performance.now(),L1(await Di()),Li("Jakarta siap dijelajahi",100),await Di();let e=ft("loading");e.classList.add("done"),await Promise.allSettled(e.getAnimations().map(t=>t.finished)),e.hidden=!0,e.querySelector(".city").remove()});export{vE as ready};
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
