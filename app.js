var gf=Object.defineProperty;var W1=(i,e,t)=>e in i?gf(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var q1=(i,e)=>{for(var t in e)gf(i,t,{get:e[t],enumerable:!0})};var cs=(i,e,t)=>W1(i,typeof e!="symbol"?e+"":e,t);var ii={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},gi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},sd=0,_h=1,rd=2;var Ks=1,ad=2,Yr=3,ws=0,bn=1,Dn=2,Ji=0,Kr=1,Zi=2,yh=3,Mh=4,od=5;var Js=100,cd=101,ld=102,hd=103,ud=104,fd=200,dd=201,pd=202,md=203,Sh=204,wh=205,gd=206,bd=207,xd=208,vd=209,_d=210,yd=211,Md=212,Sd=213,wd=214,Pc=0,Ic=1,Lc=2,Dr=3,Dc=4,Fc=5,Nc=6,Uc=7,fl=0,Ed=1,Td=2,Ai=0,lo=1,ho=2,uo=3,fo=4,po=5,Zs=6,mo=7;var Eh=300,$s=301,Jr=302,dl=303,pl=304,ms=1e3,jn=1001,kc=1002,Vt=1003,Ad=1004;var go=1005;var Ft=1006,ml=1007;var Tn=1008;var zn=1009,Th=1010,Ah=1011,Zr=1012,gl=1013,bi=1014,si=1015,nn=1016,bl=1017,xl=1018,Qs=1020,Rh=35902,Ch=35899,Ph=1021,Ih=1022,Zt=1023,qi=1026,$i=1027,er=1028,vl=1029,Ri=1030,_l=1031;var yl=1033,bo=33776,xo=33777,vo=33778,_o=33779,Ml=35840,Sl=35841,wl=35842,El=35843,Tl=36196,Al=37492,Rl=37496,Cl=37488,Pl=37489,yo=37490,Il=37491,Ll=37808,Dl=37809,Fl=37810,Nl=37811,Ul=37812,kl=37813,Bl=37814,Ol=37815,zl=37816,Hl=37817,Gl=37818,Vl=37819,Wl=37820,ql=37821,Xl=36492,jl=36494,Yl=36495,Kl=36283,Jl=36284,Mo=36285,Zl=36286;var Ia=2300,Bc=2301,Ac=2302,ch=2303,lh=2400,hh=2401,uh=2402;var Rd=3200,So=3201;var wo=0,Cd=1,Hn="",kt="srgb",La="srgb-linear",Da="linear",yt="srgb";var Rc=7680;var Pd=519,Id=512,Ld=513,Dd=514,Lh=515,Fd=516,Nd=517,Dh=518,Fh=519,Ud=35044,xi=35048;var Nh="300 es",ti=2e3,Fr=2001;function X1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function j1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kd(){let i=Nr("canvas");return i.style.display="block",i}var bf={},Ur=null;function Uh(...i){let e="THREE."+i.shift();Ur?Ur("log",e,...i):console.log(e,...i)}function Bd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=Bd(i);let e="THREE."+i.shift();if(Ur)Ur("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=Bd(i);let e="THREE."+i.shift();if(Ur)Ur("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ta(...i){let e=i.join(" ");e in bf||(bf[e]=!0,Ze(...i))}function Od(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zd={[Pc]:Pc,[Lc]:Nc,[Dc]:Dc,[Dr]:Fc,[Ic]:Ic,[Nc]:Lc,[Uc]:Uc,[Fc]:Dr},di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xf=1234567,Aa=Math.PI/180,kr=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function kh(i,e){return(i%e+e)%e}function Y1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function K1(i,e,t){return i!==e?(t-i)/(e-i):0}function Ra(i,e,t){return(1-t)*i+t*e}function J1(i,e,t,n){return Ra(i,e,1-Math.exp(-t*n))}function Z1(i,e=1){return e-Math.abs(kh(i,e*2)-e)}function $1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Q1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function eg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function tg(i,e){return i+Math.random()*(e-i)}function ng(i){return i*(.5-Math.random())}function ig(i){i!==void 0&&(xf=i);let e=xf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sg(i){return i*Aa}function rg(i){return i*kr}function ag(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function og(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cg(i,e,t,n,s){let r=Math.cos,a=Math.sin,c=r(t/2),l=a(t/2),o=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),p=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(c*h,l*f,l*p,c*o);break;case"YZY":i.set(l*p,c*h,l*f,c*o);break;case"ZXZ":i.set(l*f,l*p,c*h,c*o);break;case"XZX":i.set(c*h,l*g,l*d,c*o);break;case"YXY":i.set(l*d,c*h,l*g,c*o);break;case"ZYZ":i.set(l*g,l*d,c*h,c*o);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hd(i,e){if(e.constructor===Float32Array)return i;let t=Oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gd(i,e){if(e.constructor===Float32Array)return i;let t=Oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var bt={DEG2RAD:Aa,RAD2DEG:kr,generateUUID:tr,clamp:at,euclideanModulo:kh,mapLinear:Y1,inverseLerp:K1,lerp:Ra,damp:J1,pingpong:Z1,smoothstep:$1,smootherstep:Q1,randInt:eg,randFloat:tg,randFloatSpread:ng,seededRandom:ig,degToRad:sg,radToDeg:rg,isPowerOfTwo:ag,ceilPowerOfTwo:og,floorPowerOfTwo:Bh,setQuaternionFromProperEuler:cg,normalize:Gd,denormalize:Hd},qh=class qh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qh.prototype.isVector2=!0;var Pe=qh,gn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,c){let l=n[s+0],o=n[s+1],h=n[s+2],f=n[s+3],p=r[a+0],d=r[a+1],g=r[a+2],u=r[a+3];if(f!==u||l!==p||o!==d||h!==g){let b=l*p+o*d+h*g+f*u;b<0&&(p=-p,d=-d,g=-g,u=-u,b=-b);let m=1-c;if(b<.9995){let v=Math.acos(b),_=Math.sin(v);m=Math.sin(m*v)/_,c=Math.sin(c*v)/_,l=l*m+p*c,o=o*m+d*c,h=h*m+g*c,f=f*m+u*c}else{l=l*m+p*c,o=o*m+d*c,h=h*m+g*c,f=f*m+u*c;let v=1/Math.sqrt(l*l+o*o+h*h+f*f);l*=v,o*=v,h*=v,f*=v}}e[t]=l,e[t+1]=o,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let c=n[s],l=n[s+1],o=n[s+2],h=n[s+3],f=r[a],p=r[a+1],d=r[a+2],g=r[a+3];return e[t]=c*g+h*f+l*d-o*p,e[t+1]=l*g+h*p+o*f-c*d,e[t+2]=o*g+h*d+c*p-l*f,e[t+3]=h*g-c*f-l*p-o*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,c=Math.cos,l=Math.sin,o=c(n/2),h=c(s/2),f=c(r/2),p=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*f+o*d*g,this._y=o*d*f-p*h*g,this._z=o*h*g+p*d*f,this._w=o*h*f-p*d*g;break;case"YXZ":this._x=p*h*f+o*d*g,this._y=o*d*f-p*h*g,this._z=o*h*g-p*d*f,this._w=o*h*f+p*d*g;break;case"ZXY":this._x=p*h*f-o*d*g,this._y=o*d*f+p*h*g,this._z=o*h*g+p*d*f,this._w=o*h*f-p*d*g;break;case"ZYX":this._x=p*h*f-o*d*g,this._y=o*d*f+p*h*g,this._z=o*h*g-p*d*f,this._w=o*h*f+p*d*g;break;case"YZX":this._x=p*h*f+o*d*g,this._y=o*d*f+p*h*g,this._z=o*h*g-p*d*f,this._w=o*h*f-p*d*g;break;case"XZY":this._x=p*h*f-o*d*g,this._y=o*d*f-p*h*g,this._z=o*h*g+p*d*f,this._w=o*h*f+p*d*g;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],c=t[5],l=t[9],o=t[2],h=t[6],f=t[10],p=n+c+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-o)*d,this._z=(a-s)*d}else if(n>c&&n>f){let d=2*Math.sqrt(1+n-c-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+o)/d}else if(c>f){let d=2*Math.sqrt(1+c-n-f);this._w=(r-o)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-c);this._w=(a-s)/d,this._x=(r+o)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=t._x,l=t._y,o=t._z,h=t._w;return this._x=n*h+a*c+s*o-r*l,this._y=s*h+a*l+r*c-n*o,this._z=r*h+a*o+n*l-s*c,this._w=a*h-n*c-s*l-r*o,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let l=1-t;if(c<.9995){let o=Math.acos(c),h=Math.sin(o);l=Math.sin(l*o)/h,t=Math.sin(t*o)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Xh=class Xh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,c=e.z,l=e.w,o=2*(a*s-c*n),h=2*(c*t-r*s),f=2*(r*n-a*t);return this.x=t+l*o+a*f-c*h,this.y=n+l*h+c*o-r*f,this.z=s+l*f+r*h-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,c=t.y,l=t.z;return this.x=s*l-r*c,this.y=r*a-n*l,this.z=n*c-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return B0.copy(this).projectOnVector(e),this.sub(B0)}reflect(e){return this.sub(B0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xh.prototype.isVector3=!0;var W=Xh,B0=new W,vf=new gn,jh=class jh{constructor(e,t,n,s,r,a,c,l,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,l,o)}set(e,t,n,s,r,a,c,l,o){let h=this.elements;return h[0]=e,h[1]=s,h[2]=c,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[3],l=n[6],o=n[1],h=n[4],f=n[7],p=n[2],d=n[5],g=n[8],u=s[0],b=s[3],m=s[6],v=s[1],_=s[4],x=s[7],E=s[2],S=s[5],y=s[8];return r[0]=a*u+c*v+l*E,r[3]=a*b+c*_+l*S,r[6]=a*m+c*x+l*y,r[1]=o*u+h*v+f*E,r[4]=o*b+h*_+f*S,r[7]=o*m+h*x+f*y,r[2]=p*u+d*v+g*E,r[5]=p*b+d*_+g*S,r[8]=p*m+d*x+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],l=e[6],o=e[7],h=e[8];return t*a*h-t*c*o-n*r*h+n*c*l+s*r*o-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],l=e[6],o=e[7],h=e[8],f=h*a-c*o,p=c*l-h*r,d=o*r-a*l,g=t*f+n*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let u=1/g;return e[0]=f*u,e[1]=(s*o-h*n)*u,e[2]=(c*n-s*a)*u,e[3]=p*u,e[4]=(h*t-s*l)*u,e[5]=(s*r-c*t)*u,e[6]=d*u,e[7]=(n*l-o*t)*u,e[8]=(a*t-n*r)*u,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,c){let l=Math.cos(r),o=Math.sin(r);return this.set(n*l,n*o,-n*(l*a+o*c)+a+e,-s*o,s*l,-s*(-o*a+l*c)+c+t,0,0,1),this}scale(e,t){return Ta("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(O0.makeScale(e,t)),this}rotate(e){return Ta("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(O0.makeRotation(-e)),this}translate(e,t){return Ta("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(O0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};jh.prototype.isMatrix3=!0;var it=jh,O0=new it,_f=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yf=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lg(){let i={enabled:!0,workingColorSpace:La,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[La]:{primaries:e,whitePoint:n,transfer:Da,toXYZ:_f,fromXYZ:yf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:_f,fromXYZ:yf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var ft=lg();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,Oc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{br===void 0&&(br=Nr("canvas")),br.width=e.width,br.height=e.height;let s=br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=br}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wi(t[n]/255)*255):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hg=0,Br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(z0(s[a].image)):r.push(z0(s[a]))}else r=z0(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function z0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var ug=0,H0=new W,Pn=class i extends di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=Ft,a=Tn,c=Zt,l=zn,o=i.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=tr(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=c,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(H0).x}get height(){return this.source.getSize(H0).y}get depth(){return this.source.getSize(H0).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ms:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case kc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ms:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case kc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Eh;Pn.DEFAULT_ANISOTROPY=1;var Yh=class Yh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,o=l[0],h=l[4],f=l[8],p=l[1],d=l[5],g=l[9],u=l[2],b=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-u)<.01&&Math.abs(g-b)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+u)<.1&&Math.abs(g+b)<.1&&Math.abs(o+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(o+1)/2,x=(d+1)/2,E=(m+1)/2,S=(h+p)/4,y=(f+u)/4,w=(g+b)/4;return _>x&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=y/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=y/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((b-g)*(b-g)+(f-u)*(f-u)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(b-g)/v,this.y=(f-u)/v,this.z=(p-h)/v,this.w=Math.acos((o+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yh.prototype.isVector4=!0;var Lt=Yh,zc=class extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends zc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zs=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hc=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ul=class ul{constructor(e,t,n,s,r,a,c,l,o,h,f,p,d,g,u,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,l,o,h,f,p,d,g,u,b)}set(e,t,n,s,r,a,c,l,o,h,f,p,d,g,u,b){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=c,m[13]=l,m[2]=o,m[6]=h,m[10]=f,m[14]=p,m[3]=d,m[7]=g,m[11]=u,m[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ul().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),a=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),c=Math.sin(n),l=Math.cos(s),o=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=a*h,d=a*f,g=c*h,u=c*f;t[0]=l*h,t[4]=-l*f,t[8]=o,t[1]=d+g*o,t[5]=p-u*o,t[9]=-c*l,t[2]=u-p*o,t[6]=g+d*o,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,d=l*f,g=o*h,u=o*f;t[0]=p+u*c,t[4]=g*c-d,t[8]=a*o,t[1]=a*f,t[5]=a*h,t[9]=-c,t[2]=d*c-g,t[6]=u+p*c,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,d=l*f,g=o*h,u=o*f;t[0]=p-u*c,t[4]=-a*f,t[8]=g+d*c,t[1]=d+g*c,t[5]=a*h,t[9]=u-p*c,t[2]=-a*o,t[6]=c,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,d=a*f,g=c*h,u=c*f;t[0]=l*h,t[4]=g*o-d,t[8]=p*o+u,t[1]=l*f,t[5]=u*o+p,t[9]=d*o-g,t[2]=-o,t[6]=c*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,d=a*o,g=c*l,u=c*o;t[0]=l*h,t[4]=u-p*f,t[8]=g*f+d,t[1]=f,t[5]=a*h,t[9]=-c*h,t[2]=-o*h,t[6]=d*f+g,t[10]=p-u*f}else if(e.order==="XZY"){let p=a*l,d=a*o,g=c*l,u=c*o;t[0]=l*h,t[4]=-f,t[8]=o*h,t[1]=p*f+u,t[5]=a*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=c*h,t[10]=u*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fg,e,dg)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),ls.crossVectors(n,qn),ls.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),ls.crossVectors(n,qn)),ls.normalize(),ec.crossVectors(qn,ls),s[0]=ls.x,s[4]=ec.x,s[8]=qn.x,s[1]=ls.y,s[5]=ec.y,s[9]=qn.y,s[2]=ls.z,s[6]=ec.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[4],l=n[8],o=n[12],h=n[1],f=n[5],p=n[9],d=n[13],g=n[2],u=n[6],b=n[10],m=n[14],v=n[3],_=n[7],x=n[11],E=n[15],S=s[0],y=s[4],w=s[8],L=s[12],T=s[1],M=s[5],P=s[9],C=s[13],R=s[2],F=s[6],k=s[10],U=s[14],O=s[3],z=s[7],V=s[11],X=s[15];return r[0]=a*S+c*T+l*R+o*O,r[4]=a*y+c*M+l*F+o*z,r[8]=a*w+c*P+l*k+o*V,r[12]=a*L+c*C+l*U+o*X,r[1]=h*S+f*T+p*R+d*O,r[5]=h*y+f*M+p*F+d*z,r[9]=h*w+f*P+p*k+d*V,r[13]=h*L+f*C+p*U+d*X,r[2]=g*S+u*T+b*R+m*O,r[6]=g*y+u*M+b*F+m*z,r[10]=g*w+u*P+b*k+m*V,r[14]=g*L+u*C+b*U+m*X,r[3]=v*S+_*T+x*R+E*O,r[7]=v*y+_*M+x*F+E*z,r[11]=v*w+_*P+x*k+E*V,r[15]=v*L+_*C+x*U+E*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],c=e[5],l=e[9],o=e[13],h=e[2],f=e[6],p=e[10],d=e[14],g=e[3],u=e[7],b=e[11],m=e[15],v=l*d-o*p,_=c*d-o*f,x=c*p-l*f,E=a*d-o*h,S=a*p-l*h,y=a*f-c*h;return t*(u*v-b*_+m*x)-n*(g*v-b*E+m*S)+s*(g*_-u*E+m*y)-r*(g*x-u*S+b*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],c=e[9],l=e[2],o=e[6],h=e[10];return t*(a*h-c*o)-n*(r*h-c*l)+s*(r*o-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],l=e[6],o=e[7],h=e[8],f=e[9],p=e[10],d=e[11],g=e[12],u=e[13],b=e[14],m=e[15],v=t*c-n*a,_=t*l-s*a,x=t*o-r*a,E=n*l-s*c,S=n*o-r*c,y=s*o-r*l,w=h*u-f*g,L=h*b-p*g,T=h*m-d*g,M=f*b-p*u,P=f*m-d*u,C=p*m-d*b,R=v*C-_*P+x*M+E*T-S*L+y*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/R;return e[0]=(c*C-l*P+o*M)*F,e[1]=(s*P-n*C-r*M)*F,e[2]=(u*y-b*S+m*E)*F,e[3]=(p*S-f*y-d*E)*F,e[4]=(l*T-a*C-o*L)*F,e[5]=(t*C-s*T+r*L)*F,e[6]=(b*x-g*y-m*_)*F,e[7]=(h*y-p*x+d*_)*F,e[8]=(a*P-c*T+o*w)*F,e[9]=(n*T-t*P-r*w)*F,e[10]=(g*S-u*x+m*v)*F,e[11]=(f*x-h*S-d*v)*F,e[12]=(c*L-a*M-l*w)*F,e[13]=(t*M-n*L+s*w)*F,e[14]=(u*_-g*E-b*v)*F,e[15]=(h*E-f*_+p*v)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,c=e.y,l=e.z,o=r*a,h=r*c;return this.set(o*a+n,o*c-s*l,o*l+s*c,0,o*c+s*l,h*c+n,h*l-s*a,0,o*l-s*c,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,c=t._z,l=t._w,o=r+r,h=a+a,f=c+c,p=r*o,d=r*h,g=r*f,u=a*h,b=a*f,m=c*f,v=l*o,_=l*h,x=l*f,E=n.x,S=n.y,y=n.z;return s[0]=(1-(u+m))*E,s[1]=(d+x)*E,s[2]=(g-_)*E,s[3]=0,s[4]=(d-x)*S,s[5]=(1-(p+m))*S,s[6]=(b+v)*S,s[7]=0,s[8]=(g+_)*y,s[9]=(b-v)*y,s[10]=(1-(p+u))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=xr.set(s[0],s[1],s[2]).length(),c=xr.set(s[4],s[5],s[6]).length(),l=xr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let o=1/a,h=1/c,f=1/l;return hi.elements[0]*=o,hi.elements[1]*=o,hi.elements[2]*=o,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=f,hi.elements[9]*=f,hi.elements[10]*=f,t.setFromRotationMatrix(hi),n.x=a,n.y=c,n.z=l,this}makePerspective(e,t,n,s,r,a,c=ti,l=!1){let o=this.elements,h=2*r/(t-e),f=2*r/(n-s),p=(t+e)/(t-e),d=(n+s)/(n-s),g,u;if(l)g=r/(a-r),u=a*r/(a-r);else if(c===ti)g=-(a+r)/(a-r),u=-2*a*r/(a-r);else if(c===Fr)g=-a/(a-r),u=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return o[0]=h,o[4]=0,o[8]=p,o[12]=0,o[1]=0,o[5]=f,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=g,o[14]=u,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,s,r,a,c=ti,l=!1){let o=this.elements,h=2/(t-e),f=2/(n-s),p=-(t+e)/(t-e),d=-(n+s)/(n-s),g,u;if(l)g=1/(a-r),u=a/(a-r);else if(c===ti)g=-2/(a-r),u=-(a+r)/(a-r);else if(c===Fr)g=-1/(a-r),u=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return o[0]=h,o[4]=0,o[8]=0,o[12]=p,o[1]=0,o[5]=f,o[9]=0,o[13]=d,o[2]=0,o[6]=0,o[10]=g,o[14]=u,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ul.prototype.isMatrix4=!0;var et=ul,xr=new W,hi=new et,fg=new W(0,0,0),dg=new W(1,1,1),ls=new W,ec=new W,qn=new W,Mf=new et,Sf=new gn,Ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],c=s[8],l=s[1],o=s[5],h=s[9],f=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,o),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(l,o)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,o),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sf.setFromEuler(this),this.setFromQuaternion(Sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pg=0,wf=new W,vr=new gn,ki=new et,tc=new W,xa=new W,mg=new W,gg=new gn,Ef=new W(1,0,0),Tf=new W(0,1,0),Af=new W(0,0,1),Rf={type:"added"},bg={type:"removed"},_r={type:"childadded",child:null},G0={type:"childremoved",child:null},Kt=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new Ei,n=new gn,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new it}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(Ef,e)}rotateY(e){return this.rotateOnAxis(Tf,e)}rotateZ(e){return this.rotateOnAxis(Af,e)}translateOnAxis(e,t){return wf.copy(e).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ef,e)}translateY(e){return this.translateOnAxis(Tf,e)}translateZ(e){return this.translateOnAxis(Af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tc.copy(e):tc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(xa,tc,this.up):ki.lookAt(tc,xa,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(ki),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rf),_r.child=e,this.dispatchEvent(_r),_r.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bg),G0.child=e,this.dispatchEvent(G0),G0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rf),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,gg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let o=0,h=l.length;o<h;o++){let f=l[o];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,o=this.material.length;l<o;l++)c.push(r(e.materials,this.material[l]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];s.animations.push(r(e.animations,l))}}if(t){let c=a(e.geometries),l=a(e.materials),o=a(e.textures),h=a(e.images),f=a(e.shapes),p=a(e.skeletons),d=a(e.animations),g=a(e.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(c){let l=[];for(let o in c){let h=c[o];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kt.DEFAULT_UP=new W(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},xg={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,c=this._targetRay,l=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let u of e.hand.values()){let b=t.getJointPose(u,n),m=this._getHandJoint(o,u);b!==null&&(m.matrix.fromArray(b.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=b.radius),m.visible=b!==null}let h=o.joints["index-finger-tip"],f=o.joints["thumb-tip"],p=h.position.distanceTo(f.position),d=.02,g=.005;o.inputState.pinching&&p>d+g?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&p<=d-g&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},nc={h:0,s:0,l:0};function V0(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=kh(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=V0(a,r,e+1/3),this.g=V0(a,r,e),this.b=V0(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=Vd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return ft.workingToColorSpace(En.copy(this),e),Math.round(at(En.r*255,0,255))*65536+Math.round(at(En.g*255,0,255))*256+Math.round(at(En.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(En.copy(this),t);let n=En.r,s=En.g,r=En.b,a=Math.max(n,s,r),c=Math.min(n,s,r),l,o,h=(c+a)/2;if(c===a)l=0,o=0;else{let f=a-c;switch(o=h<=.5?f/(a+c):f/(2-a-c),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=o,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=kt){ft.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,s=En.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+t,hs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hs),e.getHSL(nc);let n=Ra(hs.h,nc.h,t),s=Ra(hs.s,nc.s,t),r=Ra(hs.l,nc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new ze;ze.NAMES=Vd;var Fa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Na=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new W,Bi=new W,W0=new W,Oi=new W,yr=new W,Mr=new W,Cf=new W,q0=new W,X0=new W,j0=new W,Y0=new Lt,K0=new Lt,J0=new Lt,ps=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),Bi.subVectors(n,t),W0.subVectors(e,t);let a=ui.dot(ui),c=ui.dot(Bi),l=ui.dot(W0),o=Bi.dot(Bi),h=Bi.dot(W0),f=a*o-c*c;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(o*l-c*h)*p,g=(a*h-c*l)*p;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,s,r,a,c,l){return this.getBarycoord(e,t,n,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(a,Oi.y),l.addScaledVector(c,Oi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Y0.setScalar(0),K0.setScalar(0),J0.setScalar(0),Y0.fromBufferAttribute(e,t),K0.fromBufferAttribute(e,n),J0.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Y0,r.x),a.addScaledVector(K0,r.y),a.addScaledVector(J0,r.z),a}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),Bi.subVectors(e,t),ui.cross(Bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ui.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,c;yr.subVectors(s,n),Mr.subVectors(r,n),q0.subVectors(e,n);let l=yr.dot(q0),o=Mr.dot(q0);if(l<=0&&o<=0)return t.copy(n);X0.subVectors(e,s);let h=yr.dot(X0),f=Mr.dot(X0);if(h>=0&&f<=h)return t.copy(s);let p=l*f-h*o;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(yr,a);j0.subVectors(e,r);let d=yr.dot(j0),g=Mr.dot(j0);if(g>=0&&d<=g)return t.copy(r);let u=d*o-l*g;if(u<=0&&o>=0&&g<=0)return c=o/(o-g),t.copy(n).addScaledVector(Mr,c);let b=h*g-d*f;if(b<=0&&f-h>=0&&d-g>=0)return Cf.subVectors(r,s),c=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(Cf,c);let m=1/(b+u+p);return a=u*m,c=p*m,t.copy(n).addScaledVector(yr,a).addScaledVector(Mr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mt=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ic.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ic.copy(n.boundingBox)),ic.applyMatrix4(e.matrixWorld),this.union(ic)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(va),sc.subVectors(this.max,va),Sr.subVectors(e.a,va),wr.subVectors(e.b,va),Er.subVectors(e.c,va),us.subVectors(wr,Sr),fs.subVectors(Er,wr),Us.subVectors(Sr,Er);let t=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Us.z,Us.y,us.z,0,-us.x,fs.z,0,-fs.x,Us.z,0,-Us.x,-us.y,us.x,0,-fs.y,fs.x,0,-Us.y,Us.x,0];return!Z0(t,Sr,wr,Er,sc)||(t=[1,0,0,0,1,0,0,0,1],!Z0(t,Sr,wr,Er,sc))?!1:(rc.crossVectors(us,fs),t=[rc.x,rc.y,rc.z],Z0(t,Sr,wr,Er,sc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new W,new W,new W,new W,new W,new W,new W,new W],fi=new W,ic=new Mt,Sr=new W,wr=new W,Er=new W,us=new W,fs=new W,Us=new W,va=new W,sc=new W,rc=new W,ks=new W;function Z0(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ks.fromArray(i,r);let c=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=e.dot(ks),o=t.dot(ks),h=n.dot(ks);if(Math.max(-Math.max(l,o,h),Math.min(l,o,h))>c)return!1}return!0}var Gi=vg();function vg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let o=l-127;o<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):o<-14?(n[l]=1024>>-o-14,n[l|256]=1024>>-o-14|32768,s[l]=-o-1,s[l|256]=-o-1):o<=15?(n[l]=o+15<<10,n[l|256]=o+15<<10|32768,s[l]=13,s[l|256]=13):o<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),c=new Uint32Array(64);for(let l=1;l<1024;++l){let o=l<<13,h=0;for(;(o&8388608)===0;)o<<=1,h-=8388608;o&=-8388609,h+=947912704,r[l]=o|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(c[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:c}}function _g(i){Math.abs(i)>65504&&Ze("DataUtils.toHalfFloat(): Value out of range."),i=at(i,-65504,65504),Gi.floatView[0]=i;let e=Gi.uint32View[0],t=e>>23&511;return Gi.baseTable[t]+((e&8388607)>>Gi.shiftTable[t])}function yg(i){let e=i>>10;return Gi.uint32View[0]=Gi.mantissaTable[Gi.offsetTable[e]+(i&1023)]+Gi.exponentTable[e],Gi.floatView[0]}var Ua=class{static toHalfFloat(e){return _g(e)}static fromHalfFloat(e){return yg(e)}},Yt=new W,ac=new Pe,Mg=0,$e=class extends di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ud,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=e!==void 0?Oh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ac.fromBufferAttribute(this,t),ac.applyMatrix3(e),this.setXY(t,ac.x,ac.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gd(e,this.array)}};var ka=class extends $e{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var Ba=class extends $e{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Oa=class extends $e{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends $e{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sg=new Mt,_a=new W,$0=new W,ni=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);let t=_a.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_a,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add($0)),this.expandByPoint(_a.copy(e.center).sub($0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wg=0,ei=new et,Q0=new Kt,Tr=new W,Xn=new Mt,ya=new Mt,ln=new W,nt=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(X1(e)?Oa:Ba)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return Q0.lookAt(e),Q0.updateMatrix(),this.applyMatrix4(Q0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let c=t[r];ya.setFromBufferAttribute(c),this.morphTargetsRelative?(ln.addVectors(Xn.min,ya.min),Xn.expandByPoint(ln),ln.addVectors(Xn.max,ya.max),Xn.expandByPoint(ln)):(Xn.expandByPoint(ya.min),Xn.expandByPoint(ya.max))}Xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let r=0,a=t.length;r<a;r++){let c=t[r],l=this.morphTargetsRelative;for(let o=0,h=c.count;o<h;o++)ln.fromBufferAttribute(c,o),l&&(Tr.fromBufferAttribute(e,o),ln.add(Tr)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],l=[],o=new Uint8Array(n.count);for(let L=0;L<n.count;L++)c[L]=new W,l[L]=new W;let h=new W,f=new W,p=new W,d=new Pe,g=new Pe,u=new Pe,b=new W,m=new W;function v(L,T,M){o[L]=o[T]=o[M]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,T),p.fromBufferAttribute(n,M),d.fromBufferAttribute(r,L),g.fromBufferAttribute(r,T),u.fromBufferAttribute(r,M),f.sub(h),p.sub(h),g.sub(d),u.sub(d);let P=1/(g.x*u.y-u.x*g.y);isFinite(P)&&(b.copy(f).multiplyScalar(u.y).addScaledVector(p,-g.y).multiplyScalar(P),m.copy(p).multiplyScalar(g.x).addScaledVector(f,-u.x).multiplyScalar(P),c[L].add(b),c[T].add(b),c[M].add(b),l[L].add(m),l[T].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,T=_.length;L<T;++L){let M=_[L],P=M.start,C=M.count;for(let R=P,F=P+C;R<F;R+=3)v(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let x=new W,E=new W,S=new W,y=new W;function w(L){S.fromBufferAttribute(s,L),y.copy(S);let T=c[L];x.copy(T),x.sub(S.multiplyScalar(S.dot(T))).normalize(),E.crossVectors(y,T);let P=E.dot(l[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,P)}for(let L=0,T=n.count;L<T;++L)o[L]&&w(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $e(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new W,r=new W,a=new W,c=new W,l=new W,o=new W,h=new W,f=new W;if(e)for(let p=0,d=e.count;p<d;p+=3){let g=e.getX(p+0),u=e.getX(p+1),b=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,u),a.fromBufferAttribute(t,b),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,u),o.fromBufferAttribute(n,b),c.add(h),l.add(h),o.add(h),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(u,l.x,l.y,l.z),n.setXYZ(b,o.x,o.y,o.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(c,l){let o=c.array,h=c.itemSize,f=c.normalized,p=new o.constructor(l.length*h),d=0,g=0;for(let u=0,b=l.length;u<b;u++){c.isInterleavedBufferAttribute?d=l[u]*c.data.stride+c.offset:d=l[u]*h;for(let m=0;m<h;m++)p[g++]=o[d++]}return new $e(p,h,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let l=s[c],o=e(l,n);t.setAttribute(c,o)}let r=this.morphAttributes;for(let c in r){let l=[],o=r[c];for(let h=0,f=o.length;h<f;h++){let p=o[h],d=e(p,n);l.push(d)}t.morphAttributes[c]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,l=a.length;c<l;c++){let o=a[c];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let o in l)l[o]!==void 0&&(e[o]=l[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let o=n[l];e.data.attributes[l]=o.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let o=this.morphAttributes[l],h=[];for(let f=0,p=o.length;f<p;f++){let d=o[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let o in s){let h=s[o];this.setAttribute(o,h.clone(t))}let r=e.morphAttributes;for(let o in r){let h=[],f=r[o];for(let p=0,d=f.length;p<d;p++)h.push(f[p].clone(t));this.morphAttributes[o]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,h=a.length;o<h;o++){let f=a[o];this.addGroup(f.start,f.count,f.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var eh=new W,Eg=new W,Tg=new it,mn=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=eh.subVectors(n,t).cross(Eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(eh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tg.getNormalMatrix(e),s=this.coplanarPoint(eh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ag=0,pi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Kr,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=wh,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rc,this.stencilZFail=Rc,this.stencilZPass=Rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let c in r){let l=r[c];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hi=new W,th=new W,oc=new W,cc=new W,Xi=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){th.copy(e).add(t).multiplyScalar(.5),oc.copy(t).sub(e).normalize(),cc.copy(this.origin).sub(th);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oc),c=cc.dot(this.direction),l=-cc.dot(oc),o=cc.lengthSq(),h=Math.abs(1-a*a),f,p,d,g;if(h>0)if(f=a*l-c,p=a*c-l,g=r*h,f>=0)if(p>=-g)if(p<=g){let u=1/h;f*=u,p*=u,d=f*(f+a*p+2*c)+p*(a*f+p+2*l)+o}else p=r,f=Math.max(0,-(a*p+c)),d=-f*f+p*(p+2*l)+o;else p=-r,f=Math.max(0,-(a*p+c)),d=-f*f+p*(p+2*l)+o;else p<=-g?(f=Math.max(0,-(-a*r+c)),p=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+o):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+o):(f=Math.max(0,-(a*r+c)),p=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+o);else p=a>0?-r:r,f=Math.max(0,-(a*p+c)),d=-f*f+p*(p+2*l)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(th).addScaledVector(oc,p),d}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=n-a,l=n+a;return l<0?null:c<0?this.at(l,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,c,l,o=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return o>=0?(n=(e.min.x-p.x)*o,s=(e.max.x-p.x)*o):(n=(e.max.x-p.x)*o,s=(e.min.x-p.x)*o),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(c=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(c=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),n>l||c>s)||((c>n||n!==n)&&(n=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,c=this.direction,l=c.x,o=c.y,h=c.z,f=e.x-a.x,p=e.y-a.y,d=e.z-a.z,g=t.x-a.x,u=t.y-a.y,b=t.z-a.z,m=n.x-a.x,v=n.y-a.y,_=n.z-a.z,x=Math.abs(l),E=Math.abs(o),S=Math.abs(h),y,w,L,T,M,P,C,R,F,k,U,O;if(x>=E&&x>=S?(L=l,P=f,F=g,O=m,l>=0?(y=o,w=h,T=p,M=d,C=u,R=b,k=v,U=_):(y=h,w=o,T=d,M=p,C=b,R=u,k=_,U=v)):E>=S?(L=o,P=p,F=u,O=v,o>=0?(y=h,w=l,T=d,M=f,C=b,R=g,k=_,U=m):(y=l,w=h,T=f,M=d,C=g,R=b,k=m,U=_)):(L=h,P=d,F=b,O=_,h>=0?(y=l,w=o,T=f,M=p,C=g,R=u,k=m,U=v):(y=o,w=l,T=p,M=f,C=u,R=g,k=v,U=m)),L===0)return null;let z=y/L,V=w/L,X=1/L,ee=T-z*P,re=M-V*P,Z=C-z*F,ue=R-V*F,we=k-z*O,Y=U-V*O,he=we*ue-Y*Z,A=ee*Y-re*we,q=Z*re-ue*ee;if(s){if(he<0||A<0||q<0)return null}else if((he<0||A<0||q<0)&&(he>0||A>0||q>0))return null;let Q=he+A+q;if(Q===0)return null;let de=X*(he*P+A*F+q*O);return(Q>0?de<0:de>0)?null:this.at(de/Q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},In=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pf=new et,Bs=new Xi,lc=new ni,If=new W,hc=new W,uc=new W,fc=new W,nh=new W,dc=new W,Lf=new W,pc=new W,wt=class extends Kt{constructor(e=new nt,t=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(r&&c){dc.set(0,0,0);for(let l=0,o=r.length;l<o;l++){let h=c[l],f=r[l];h!==0&&(nh.fromBufferAttribute(f,e),a?dc.addScaledVector(nh,h):dc.addScaledVector(nh.sub(t),h))}t.add(dc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(lc.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(lc,If)===null||Bs.origin.distanceToSquared(If)>(e.far-e.near)**2))&&(Pf.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(Pf),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,c=r.index,l=r.attributes.position,o=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(c!==null)if(Array.isArray(a))for(let g=0,u=p.length;g<u;g++){let b=p[g],m=a[b.materialIndex],v=Math.max(b.start,d.start),_=Math.min(c.count,Math.min(b.start+b.count,d.start+d.count));for(let x=v,E=_;x<E;x+=3){let S=c.getX(x),y=c.getX(x+1),w=c.getX(x+2);s=mc(this,m,e,n,o,h,f,S,y,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=b.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),u=Math.min(c.count,d.start+d.count);for(let b=g,m=u;b<m;b+=3){let v=c.getX(b),_=c.getX(b+1),x=c.getX(b+2);s=mc(this,a,e,n,o,h,f,v,_,x),s&&(s.faceIndex=Math.floor(b/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,u=p.length;g<u;g++){let b=p[g],m=a[b.materialIndex],v=Math.max(b.start,d.start),_=Math.min(l.count,Math.min(b.start+b.count,d.start+d.count));for(let x=v,E=_;x<E;x+=3){let S=x,y=x+1,w=x+2;s=mc(this,m,e,n,o,h,f,S,y,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=b.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),u=Math.min(l.count,d.start+d.count);for(let b=g,m=u;b<m;b+=3){let v=b,_=b+1,x=b+2;s=mc(this,a,e,n,o,h,f,v,_,x),s&&(s.faceIndex=Math.floor(b/3),t.push(s))}}}};function Rg(i,e,t,n,s,r,a,c){let l;if(e.side===bn?l=n.intersectTriangle(a,r,s,!0,c):l=n.intersectTriangle(s,r,a,e.side===ws,c),l===null)return null;pc.copy(c),pc.applyMatrix4(i.matrixWorld);let o=t.ray.origin.distanceTo(pc);return o<t.near||o>t.far?null:{distance:o,point:pc.clone(),object:i}}function mc(i,e,t,n,s,r,a,c,l,o){i.getVertexPosition(c,hc),i.getVertexPosition(l,uc),i.getVertexPosition(o,fc);let h=Rg(i,e,t,n,hc,uc,fc,Lf);if(h){let f=new W;ps.getBarycoord(Lf,hc,uc,fc,f),s&&(h.uv=ps.getInterpolatedAttribute(s,c,l,o,f,new Pe)),r&&(h.uv1=ps.getInterpolatedAttribute(r,c,l,o,f,new Pe)),a&&(h.normal=ps.getInterpolatedAttribute(a,c,l,o,f,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:c,b:l,c:o,normal:new W,materialIndex:0};ps.getNormal(hc,uc,fc,p.normal),h.face=p,h.barycoord=f}return h}var hn=class extends Pn{constructor(e=null,t=1,n=1,s,r,a,c,l,o=Vt,h=Vt,f,p){super(null,a,c,l,o,h,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gs=class extends $e{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new et,Df=new et,gc=[],Ff=new Mt,Cg=new et,Ma=new wt,Sa=new ni,Wt=class extends wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Ff.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Ff)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Sa.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let c=0;c<n.length;c++)n[c]=s[a+c]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ma.geometry=this.geometry,Ma.material=this.material,Ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(n),e.ray.intersectsSphere(Sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),Df.multiplyMatrices(n,Ar),Ma.matrixWorld=Df,Ma.raycast(e,gc);for(let a=0,c=gc.length;a<c;a++){let l=gc[a];l.instanceId=r,l.object=this,t.push(l)}gc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hn(new Float32Array(s*this.count),s,this.count,er,si));let r=this.morphTexture.source.data.data,a=0;for(let o=0;o<n.length;o++)a+=n[o];let c=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=c,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Os=new ni,Pg=new Pe(.5,.5),bc=new W,mi=class{constructor(e=new mn,t=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let s=this.planes,r=e.elements,a=r[0],c=r[1],l=r[2],o=r[3],h=r[4],f=r[5],p=r[6],d=r[7],g=r[8],u=r[9],b=r[10],m=r[11],v=r[12],_=r[13],x=r[14],E=r[15];if(s[0].setComponents(o-a,d-h,m-g,E-v).normalize(),s[1].setComponents(o+a,d+h,m+g,E+v).normalize(),s[2].setComponents(o+c,d+f,m+u,E+_).normalize(),s[3].setComponents(o-c,d-f,m-u,E-_).normalize(),n)s[4].setComponents(l,p,b,x).normalize(),s[5].setComponents(o-l,d-p,m-b,E-x).normalize();else if(s[4].setComponents(o-l,d-p,m-b,E-x).normalize(),t===ti)s[5].setComponents(o+l,d+p,m+b,E+x).normalize();else if(t===Fr)s[5].setComponents(l,p,b,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=Pg.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(bc.x=s.normal.x>0?e.max.x:e.min.x,bc.y=s.normal.y>0?e.max.y:e.min.y,bc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nf=new et,Gc=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Nf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new mi),n[s].setFromProjectionMatrix(Nf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new mi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Hr=class extends pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vc=new W,Wc=new W,Uf=new et,wa=new Xi,xc=new ni,ih=new W,kf=new W,qc=class extends Kt{constructor(e=new nt,t=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Vc.fromBufferAttribute(t,s-1),Wc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Vc.distanceTo(Wc);e.setAttribute("lineDistance",new He(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(s),xc.radius+=r,e.ray.intersectsSphere(xc)===!1)return;Uf.copy(s).invert(),wa.copy(e.ray).applyMatrix4(Uf);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,o=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let u=d,b=g-1;u<b;u+=o){let m=h.getX(u),v=h.getX(u+1),_=vc(this,e,wa,l,m,v,u);_&&t.push(_)}if(this.isLineLoop){let u=h.getX(g-1),b=h.getX(d),m=vc(this,e,wa,l,u,b,g-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let u=d,b=g-1;u<b;u+=o){let m=vc(this,e,wa,l,u,u+1,u);m&&t.push(m)}if(this.isLineLoop){let u=vc(this,e,wa,l,g-1,d,g-1);u&&t.push(u)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function vc(i,e,t,n,s,r,a){let c=i.geometry.attributes.position;if(Vc.fromBufferAttribute(c,s),Wc.fromBufferAttribute(c,r),t.distanceSqToSegment(Vc,Wc,ih,kf)>n)return;ih.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(ih);if(!(o<e.near||o>e.far))return{distance:o,point:kf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Bf=new W,Of=new W,za=class extends qc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Bf.fromBufferAttribute(t,s),Of.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bf.distanceTo(Of);e.setAttribute("lineDistance",new He(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var bs=class extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zf=new et,fh=new Xi,_c=new ni,yc=new W,Hs=class extends Kt{constructor(e=new nt,t=new bs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(s),_c.radius+=r,e.ray.intersectsSphere(_c)===!1)return;zf.copy(s).invert(),fh.copy(e.ray).applyMatrix4(zf);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,o=n.index,f=n.attributes.position;if(o!==null){let p=Math.max(0,a.start),d=Math.min(o.count,a.start+a.count);for(let g=p,u=d;g<u;g++){let b=o.getX(g);yc.fromBufferAttribute(f,b),Hf(yc,b,l,s,e,t,this)}}else{let p=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=p,u=d;g<u;g++)yc.fromBufferAttribute(f,g),Hf(yc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Hf(i,e,t,n,s,r,a){let c=fh.distanceSqToPoint(i);if(c<t){let l=new W;fh.closestPointToPoint(i,l),l.applyMatrix4(n);let o=s.ray.origin.distanceTo(l);if(o<s.near||o>s.far)return;r.push({distance:o,distanceToRay:Math.sqrt(c),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ha=class extends Pn{constructor(e=[],t=$s,n,s,r,a,c,l,o,h){super(e,t,n,s,r,a,c,l,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gs=class extends Pn{constructor(e,t,n,s,r,a,c,l,o){super(e,t,n,s,r,a,c,l,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends Pn{constructor(e,t,n=bi,s,r,a,c=Vt,l=Vt,o,h=qi,f=1){if(h!==qi&&h!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,s,r,a,c,l,h,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ga=class extends ji{constructor(e,t=bi,n=$s,s,r,a=Vt,c=Vt,l,o=qi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,c,l,o),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Va=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qt=class i extends nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],o=[],h=[],f=[],p=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(f,2));function g(u,b,m,v,_,x,E,S,y,w,L){let T=x/y,M=E/w,P=x/2,C=E/2,R=S/2,F=y+1,k=w+1,U=0,O=0,z=new W;for(let V=0;V<k;V++){let X=V*M-C;for(let ee=0;ee<F;ee++){let re=ee*T-P;z[u]=re*v,z[b]=X*_,z[m]=R,o.push(z.x,z.y,z.z),z[u]=0,z[b]=0,z[m]=S>0?1:-1,h.push(z.x,z.y,z.z),f.push(ee/y),f.push(1-V/w),U+=1}}for(let V=0;V<w;V++)for(let X=0;X<y;X++){let ee=p+X+F*V,re=p+X+F*(V+1),Z=p+(X+1)+F*(V+1),ue=p+(X+1)+F*V;l.push(ee,re,ue),l.push(re,Z,ue),O+=6}c.addGroup(d,O,L),d+=O,p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Wa=class i extends nt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],c=[],l=[],o=[],h=t/2,f=Math.PI/2*e,p=t,d=2*f+p,g=n*2+r,u=s+1,b=new W,m=new W;for(let v=0;v<=g;v++){let _=0,x=0,E=0,S=0;if(v<=n){let L=v/n,T=L*Math.PI/2;x=-h-e*Math.cos(T),E=e*Math.sin(T),S=-e*Math.cos(T),_=L*f}else if(v<=n+r){let L=(v-n)/r;x=-h+L*t,E=e,S=0,_=f+L*p}else{let L=(v-n-r)/n,T=L*Math.PI/2;x=h+e*Math.sin(T),E=e*Math.cos(T),S=e*Math.sin(T),_=f+p+L*f}let y=Math.max(0,Math.min(1,_/d)),w=0;v===0?w=.5/s:v===g&&(w=-.5/s);for(let L=0;L<=s;L++){let T=L/s,M=T*Math.PI*2,P=Math.sin(M),C=Math.cos(M);m.x=-E*C,m.y=x,m.z=E*P,c.push(m.x,m.y,m.z),b.set(-E*C,S,E*P),b.normalize(),l.push(b.x,b.y,b.z),o.push(T+w,y)}if(v>0){let L=(v-1)*u;for(let T=0;T<s;T++){let M=L+T,P=L+T+1,C=v*u+T,R=v*u+T+1;a.push(M,P,C),a.push(P,R,C)}}}this.setIndex(a),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},xs=class i extends nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],c=[],l=[],o=new W,h=new Pe;a.push(0,0,0),c.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){let d=n+f/t*s;o.x=e*Math.cos(d),o.y=e*Math.sin(d),a.push(o.x,o.y,o.z),c.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},en=class i extends nt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:c,thetaLength:l};let o=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],d=[],g=0,u=[],b=n/2,m=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(p,3)),this.setAttribute("uv",new He(d,2));function v(){let x=new W,E=new W,S=0,y=(t-e)/n;for(let w=0;w<=r;w++){let L=[],T=w/r,M=T*(t-e)+e;for(let P=0;P<=s;P++){let C=P/s,R=C*l+c,F=Math.sin(R),k=Math.cos(R);E.x=M*F,E.y=-T*n+b,E.z=M*k,f.push(E.x,E.y,E.z),x.set(F,y,k).normalize(),p.push(x.x,x.y,x.z),d.push(C,1-T),L.push(g++)}u.push(L)}for(let w=0;w<s;w++)for(let L=0;L<r;L++){let T=u[L][w],M=u[L+1][w],P=u[L+1][w+1],C=u[L][w+1];(e>0||L!==0)&&(h.push(T,M,C),S+=3),(t>0||L!==r-1)&&(h.push(M,P,C),S+=3)}o.addGroup(m,S,0),m+=S}function _(x){let E=g,S=new Pe,y=new W,w=0,L=x===!0?e:t,T=x===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,b*T,0),p.push(0,T,0),d.push(.5,.5),g++;let M=g;for(let P=0;P<=s;P++){let R=P/s*l+c,F=Math.cos(R),k=Math.sin(R);y.x=L*k,y.y=b*T,y.z=L*F,f.push(y.x,y.y,y.z),p.push(0,T,0),S.x=F*.5+.5,S.y=k*.5*T+.5,d.push(S.x,S.y),g++}for(let P=0;P<s;P++){let C=E+P,R=M+P;x===!0?h.push(R,R+1,C):h.push(R+1,R,C),w+=3}o.addGroup(m,w,x===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xc=class i extends nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];c(s),o(n),h(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(v){let _=new W,x=new W,E=new W;for(let S=0;S<t.length;S+=3)d(t[S+0],_),d(t[S+1],x),d(t[S+2],E),l(_,x,E,v)}function l(v,_,x,E){let S=E+1,y=[];for(let w=0;w<=S;w++){y[w]=[];let L=v.clone().lerp(x,w/S),T=_.clone().lerp(x,w/S),M=S-w;for(let P=0;P<=M;P++)P===0&&w===S?y[w][P]=L:y[w][P]=L.clone().lerp(T,P/M)}for(let w=0;w<S;w++)for(let L=0;L<2*(S-w)-1;L++){let T=Math.floor(L/2);L%2===0?(p(y[w][T+1]),p(y[w+1][T]),p(y[w][T])):(p(y[w][T+1]),p(y[w+1][T+1]),p(y[w+1][T]))}}function o(v){let _=new W;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(v),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){let v=new W;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let x=b(v)/2/Math.PI+.5,E=m(v)/Math.PI+.5;a.push(x,1-E)}g(),f()}function f(){for(let v=0;v<a.length;v+=6){let _=a[v+0],x=a[v+2],E=a[v+4],S=Math.max(_,x,E),y=Math.min(_,x,E);S>.9&&y<.1&&(_<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function d(v,_){let x=v*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function g(){let v=new W,_=new W,x=new W,E=new W,S=new Pe,y=new Pe,w=new Pe;for(let L=0,T=0;L<r.length;L+=9,T+=6){v.set(r[L+0],r[L+1],r[L+2]),_.set(r[L+3],r[L+4],r[L+5]),x.set(r[L+6],r[L+7],r[L+8]),S.set(a[T+0],a[T+1]),y.set(a[T+2],a[T+3]),w.set(a[T+4],a[T+5]),E.copy(v).add(_).add(x).divideScalar(3);let M=b(E);u(S,T+0,v,M),u(y,T+2,_,M),u(w,T+4,x,M)}}function u(v,_,x,E){E<0&&v.x===1&&(a[_]=v.x-1),x.x===0&&x.z===0&&(a[_]=E/2/Math.PI+.5)}function b(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let c=0,l=r-1,o;for(;c<=l;)if(s=Math.floor(c+(l-c)/2),o=n[s]-a,o<0)c=s+1;else if(o>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,d=(a-h)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),c=this.getPoint(r),l=t||(a.isVector2?new Pe:new W);return l.copy(c).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,s=[],r=[],a=[],c=new W,l=new et;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new W)}r[0]=new W,a[0]=new W;let o=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=o&&(o=h,n.set(1,0,0)),f<=o&&(o=f,n.set(0,1,0)),p<=o&&n.set(0,0,1),c.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],c),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),c.crossVectors(s[d-1],s[d]),c.length()>Number.EPSILON){c.normalize();let g=Math.acos(at(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(c,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(at(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(c.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},vs=class extends Yn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,c=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=c,this.aRotation=l}getPoint(e,t=new Pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let c=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(c),o=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,d=o-this.aY;l=p*h-d*f+this.aX,o=p*f+d*h+this.aY}return n.set(l,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jc=class extends vs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zh(){let i=0,e=0,t=0,n=0;function s(r,a,c,l){i=r,e=c,t=-3*r+3*a-2*c-l,n=2*r-2*a+c+l}return{initCatmullRom:function(r,a,c,l,o){s(a,c,o*(c-r),o*(l-a))},initNonuniformCatmullRom:function(r,a,c,l,o,h,f){let p=(a-r)/o-(c-r)/(o+h)+(c-a)/h,d=(c-a)/h-(l-a)/(h+f)+(l-c)/f;p*=h,d*=h,s(a,c,p,d)},calc:function(r){let a=r*r,c=a*r;return i+e*r+t*a+n*c}}}var Gf=new W,Vf=new W,sh=new zh,rh=new zh,ah=new zh,Yc=class extends Yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new W){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,c=Math.floor(a),l=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:l===0&&c===r-1&&(c=r-2,l=1);let o,h;this.closed||c>0?o=s[(c-1)%r]:(Vf.subVectors(s[0],s[1]).add(s[0]),o=Vf);let f=s[c%r],p=s[(c+1)%r];if(this.closed||c+2<r?h=s[(c+2)%r]:(Gf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Gf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(f),d),u=Math.pow(f.distanceToSquared(p),d),b=Math.pow(p.distanceToSquared(h),d);u<1e-4&&(u=1),g<1e-4&&(g=u),b<1e-4&&(b=u),sh.initNonuniformCatmullRom(o.x,f.x,p.x,h.x,g,u,b),rh.initNonuniformCatmullRom(o.y,f.y,p.y,h.y,g,u,b),ah.initNonuniformCatmullRom(o.z,f.z,p.z,h.z,g,u,b)}else this.curveType==="catmullrom"&&(sh.initCatmullRom(o.x,f.x,p.x,h.x,this.tension),rh.initCatmullRom(o.y,f.y,p.y,h.y,this.tension),ah.initCatmullRom(o.z,f.z,p.z,h.z,this.tension));return n.set(sh.calc(l),rh.calc(l),ah.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,c=i*i,l=i*c;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*c+r*i+t}function Ig(i,e){let t=1-i;return t*t*e}function Lg(i,e){return 2*(1-i)*i*e}function Dg(i,e){return i*i*e}function Ca(i,e,t,n){return Ig(i,e)+Lg(i,t)+Dg(i,n)}function Fg(i,e){let t=1-i;return t*t*t*e}function Ng(i,e){let t=1-i;return 3*t*t*i*e}function Ug(i,e){return 3*(1-i)*i*i*e}function kg(i,e){return i*i*i*e}function Pa(i,e,t,n,s){return Fg(i,e)+Ng(i,t)+Ug(i,n)+kg(i,s)}var qa=class extends Yn{constructor(e=new Pe,t=new Pe,n=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(Pa(e,s.x,r.x,a.x,c.x),Pa(e,s.y,r.y,a.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kc=class extends Yn{constructor(e=new W,t=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(Pa(e,s.x,r.x,a.x,c.x),Pa(e,s.y,r.y,a.y,c.y),Pa(e,s.z,r.z,a.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends Yn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jc=class extends Yn{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends Yn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ca(e,s.x,r.x,a.x),Ca(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vs=class extends Yn{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ca(e,s.x,r.x,a.x),Ca(e,s.y,r.y,a.y),Ca(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),c=r-a,l=s[a===0?a:a-1],o=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Wf(c,l.x,o.x,h.x,f.x),Wf(c,l.y,o.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},Zc=Object.freeze({__proto__:null,ArcCurve:jc,CatmullRomCurve3:Yc,CubicBezierCurve:qa,CubicBezierCurve3:Kc,EllipseCurve:vs,LineCurve:Xa,LineCurve3:Jc,QuadraticBezierCurve:ja,QuadraticBezierCurve3:Vs,SplineCurve:Ya}),$c=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,c=this.curves[r],l=c.getLength(),o=l===0?0:1-a/l;return c.getPointAt(o,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],c=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(c);for(let o=0;o<l.length;o++){let h=l[o];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Zc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ws=class extends $c{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xa(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ja(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let c=new qa(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s),new Pe(r,a));return this.curves.push(c),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ya(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+c,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,c,l){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+o,t+h,n,s,r,a,c,l),this}absellipse(e,t,n,s,r,a,c,l){let o=new vs(e,t,n,s,r,a,c,l);if(this.curves.length>0){let f=o.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(o);let h=o.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ti=class extends Ws{constructor(e){super(e),this.uuid=tr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ws().fromJSON(s))}return this}};function Bg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Wd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let c,l,o;if(n&&(r=Vg(i,e,r,t)),i.length>80*t){c=i[0],l=i[1];let h=c,f=l;for(let p=t;p<s;p+=t){let d=i[p],g=i[p+1];d<c&&(c=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}o=Math.max(h-c,f-l),o=o!==0?32767/o:0}return Ka(r,a,t,c,l,o,0),a}function Wd(i,e,t,n,s){let r;if(s===e2(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=qf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=qf(a/n|0,i[a],i[a+1],r);return r&&Gr(r,r.next)&&(Za(r),r=r.next),r}function qs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gr(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Za(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ka(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Yg(i,n,s,r);let c=i;for(;i.prev!==i.next;){let l=i.prev,o=i.next;if(r?zg(i,n,s,r):Og(i)){e.push(l.i,i.i,o.i),Za(i),i=o.next,c=o.next;continue}if(i=o,i===c){a?a===1?(i=Hg(qs(i),e),Ka(i,e,t,n,s,r,2)):a===2&&Gg(i,e,t,n,s,r):Ka(qs(i),e,t,n,s,r,1);break}}}function Og(i){let e=i.prev,t=i,n=i.next;if(Ht(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,c=e.y,l=t.y,o=n.y,h=Math.min(s,r,a),f=Math.min(c,l,o),p=Math.max(s,r,a),d=Math.max(c,l,o),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=p&&g.y>=f&&g.y<=d&&Ea(s,c,r,l,a,o,g.x,g.y)&&Ht(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ht(s,r,a)>=0)return!1;let c=s.x,l=r.x,o=a.x,h=s.y,f=r.y,p=a.y,d=Math.min(c,l,o),g=Math.min(h,f,p),u=Math.max(c,l,o),b=Math.max(h,f,p),m=dh(d,g,e,t,n),v=dh(u,b,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=m&&x&&x.z<=v;){if(_.x>=d&&_.x<=u&&_.y>=g&&_.y<=b&&_!==s&&_!==a&&Ea(c,h,l,f,o,p,_.x,_.y)&&Ht(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=u&&x.y>=g&&x.y<=b&&x!==s&&x!==a&&Ea(c,h,l,f,o,p,x.x,x.y)&&Ht(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=u&&_.y>=g&&_.y<=b&&_!==s&&_!==a&&Ea(c,h,l,f,o,p,_.x,_.y)&&Ht(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=u&&x.y>=g&&x.y<=b&&x!==s&&x!==a&&Ea(c,h,l,f,o,p,x.x,x.y)&&Ht(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Hg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Gr(n,s)&&Xd(n,t,t.next,s)&&Ja(n,s)&&Ja(s,n)&&(e.push(n.i,t.i,s.i),Za(t),Za(t.next),t=i=s),t=t.next}while(t!==i);return qs(t)}function Gg(i,e,t,n,s,r){let a=i;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&Zg(a,c)){let l=jd(a,c);a=qs(a,a.next),l=qs(l,l.next),Ka(a,e,t,n,s,r,0),Ka(l,e,t,n,s,r,0);return}c=c.next}a=a.next}while(a!==i)}function Vg(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let c=e[r]*n,l=r<a-1?e[r+1]*n:i.length,o=Wd(i,c,l,n,!1);o===o.next&&(o.steiner=!0),s.push(Jg(o))}s.sort(Wg);for(let r=0;r<s.length;r++)t=qg(s[r],t);return t}function Wg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function qg(i,e){let t=Xg(i,e);if(!t)return e;let n=jd(t,i);return qs(n,n.next),qs(t,t.next)}function Xg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Gr(i,t))return t;do{if(Gr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let c=a,l=a.x,o=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&qd(s<o?n:r,s,l,o,s<o?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Ja(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&jg(a,t)))&&(a=t,h=f)}t=t.next}while(t!==c);return a}function jg(i,e){return Ht(i.prev,i,e.prev)<0&&Ht(e.next,i,i.next)<0}function Yg(i,e,t,n){let s=i;do s.z===0&&(s.z=dh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kg(s)}function Kg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,c=0;for(let o=0;o<t&&(c++,a=a.nextZ,!!a);o++);let l=t;for(;c>0||l>0&&a;)c!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,c--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function dh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Jg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function qd(i,e,t,n,s,r,a,c){return(s-a)*(e-c)>=(i-a)*(r-c)&&(i-a)*(n-c)>=(t-a)*(e-c)&&(t-a)*(r-c)>=(s-a)*(n-c)}function Ea(i,e,t,n,s,r,a,c){return!(i===a&&e===c)&&qd(i,e,t,n,s,r,a,c)}function Zg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$g(i,e)&&(Ja(i,e)&&Ja(e,i)&&Qg(i,e)&&(Ht(i.prev,i,e.prev)||Ht(i,e.prev,e))||Gr(i,e)&&Ht(i.prev,i,i.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gr(i,e){return i.x===e.x&&i.y===e.y}function Xd(i,e,t,n){let s=Sc(Ht(i,e,t)),r=Sc(Ht(i,e,n)),a=Sc(Ht(t,n,i)),c=Sc(Ht(t,n,e));return!!(s!==r&&a!==c||s===0&&Mc(i,t,e)||r===0&&Mc(i,n,e)||a===0&&Mc(t,i,n)||c===0&&Mc(t,e,n))}function Mc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Sc(i){return i>0?1:i<0?-1:0}function $g(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Xd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ja(i,e){return Ht(i.prev,i,i.next)<0?Ht(i,e,i.next)>=0&&Ht(i,i.prev,e)>=0:Ht(i,e,i.prev)<0||Ht(i,i.next,e)<0}function Qg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function jd(i,e){let t=ph(i.i,i.x,i.y),n=ph(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qf(i,e,t,n){let s=ph(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ph(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e2(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var mh=class{static triangulate(e,t,n=2){return Bg(e,t,n)}},Vi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Xf(e),jf(n,e);let a=e.length;t.forEach(Xf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,jf(n,t[l]);let c=mh.triangulate(n,s);for(let l=0;l<c.length;l+=3)r.push(c.slice(l,l+3));return r}};function Xf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function jf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Yi=class i extends nt{constructor(e=new Ti([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let c=0,l=e.length;c<l;c++){let o=e[c];a(o)}this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(r,2)),this.computeVertexNormals();function a(c){let l=[],o=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,u=t.bevelOffset!==void 0?t.bevelOffset:0,b=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:t2,_,x=!1,E,S,y,w;if(m){_=m.getSpacedPoints(h),x=!0,p=!1;let ie=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,ie),S=new W,y=new W,w=new W}p||(b=0,d=0,g=0,u=0);let L=c.extractPoints(o),T=L.shape,M=L.holes;if(!Vi.isClockWise(T)){T=T.reverse();for(let ie=0,be=M.length;ie<be;ie++){let I=M[ie];Vi.isClockWise(I)&&(M[ie]=I.reverse())}}function C(ie){let I=10000000000000001e-36,ne=ie[0];for(let ce=1;ce<=ie.length;ce++){let G=ce%ie.length,j=ie[G],oe=j.x-ne.x,J=j.y-ne.y,te=oe*oe+J*J,H=Math.max(Math.abs(j.x),Math.abs(j.y),Math.abs(ne.x),Math.abs(ne.y)),xe=I*H*H;if(te<=xe){ie.splice(G,1),ce--;continue}ne=j}}C(T),M.forEach(C);let R=M.length,F=T;for(let ie=0;ie<R;ie++){let be=M[ie];T=T.concat(be)}function k(ie,be,I){return be||Qe("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(be,I)}let U=T.length;function O(ie,be,I){let ne,ce,G,j=ie.x-be.x,oe=ie.y-be.y,J=I.x-ie.x,te=I.y-ie.y,H=j*j+oe*oe,xe=j*te-oe*J;if(Math.abs(xe)>Number.EPSILON){let ye=Math.sqrt(H),Ae=Math.sqrt(J*J+te*te),ae=be.x-oe/ye,Le=be.y+j/ye,Ie=I.x-te/Ae,Ee=I.y+J/Ae,N=((Ie-ae)*te-(Ee-Le)*J)/(j*te-oe*J);ne=ae+j*N-ie.x,ce=Le+oe*N-ie.y;let D=ne*ne+ce*ce;if(D<=2)return new Pe(ne,ce);G=Math.sqrt(D/2)}else{let ye=!1;j>Number.EPSILON?J>Number.EPSILON&&(ye=!0):j<-Number.EPSILON?J<-Number.EPSILON&&(ye=!0):Math.sign(oe)===Math.sign(te)&&(ye=!0),ye?(ne=-oe,ce=j,G=Math.sqrt(H)):(ne=j,ce=oe,G=Math.sqrt(H/2))}return new Pe(ne/G,ce/G)}let z=[];for(let ie=0,be=F.length,I=be-1,ne=ie+1;ie<be;ie++,I++,ne++)I===be&&(I=0),ne===be&&(ne=0),z[ie]=O(F[ie],F[I],F[ne]);let V=[],X,ee=z.concat();for(let ie=0,be=R;ie<be;ie++){let I=M[ie];X=[];for(let ne=0,ce=I.length,G=ce-1,j=ne+1;ne<ce;ne++,G++,j++)G===ce&&(G=0),j===ce&&(j=0),X[ne]=O(I[ne],I[G],I[j]);V.push(X),ee=ee.concat(X)}let re;if(b===0)re=Vi.triangulateShape(F,M);else{let ie=[],be=[];for(let I=0;I<b;I++){let ne=I/b,ce=d*Math.cos(ne*Math.PI/2),G=g*Math.sin(ne*Math.PI/2)+u;for(let j=0,oe=F.length;j<oe;j++){let J=k(F[j],z[j],G);A(J.x,J.y,-ce),ne===0&&ie.push(J)}for(let j=0,oe=R;j<oe;j++){let J=M[j];X=V[j];let te=[];for(let H=0,xe=J.length;H<xe;H++){let ye=k(J[H],X[H],G);A(ye.x,ye.y,-ce),ne===0&&te.push(ye)}ne===0&&be.push(te)}}re=Vi.triangulateShape(ie,be)}let Z=re.length,ue=g+u;for(let ie=0;ie<U;ie++){let be=p?k(T[ie],ee[ie],ue):T[ie];x?(y.copy(E.normals[0]).multiplyScalar(be.x),S.copy(E.binormals[0]).multiplyScalar(be.y),w.copy(_[0]).add(y).add(S),A(w.x,w.y,w.z)):A(be.x,be.y,0)}for(let ie=1;ie<=h;ie++)for(let be=0;be<U;be++){let I=p?k(T[be],ee[be],ue):T[be];x?(y.copy(E.normals[ie]).multiplyScalar(I.x),S.copy(E.binormals[ie]).multiplyScalar(I.y),w.copy(_[ie]).add(y).add(S),A(w.x,w.y,w.z)):A(I.x,I.y,f/h*ie)}for(let ie=b-1;ie>=0;ie--){let be=ie/b,I=d*Math.cos(be*Math.PI/2),ne=g*Math.sin(be*Math.PI/2)+u;for(let ce=0,G=F.length;ce<G;ce++){let j=k(F[ce],z[ce],ne);A(j.x,j.y,f+I)}for(let ce=0,G=M.length;ce<G;ce++){let j=M[ce];X=V[ce];for(let oe=0,J=j.length;oe<J;oe++){let te=k(j[oe],X[oe],ne);x?A(te.x,te.y+_[h-1].y,_[h-1].x+I):A(te.x,te.y,f+I)}}}we(),Y();function we(){let ie=s.length/3;if(p){let be=0,I=U*be;for(let ne=0;ne<Z;ne++){let ce=re[ne];q(ce[2]+I,ce[1]+I,ce[0]+I)}be=h+b*2,I=U*be;for(let ne=0;ne<Z;ne++){let ce=re[ne];q(ce[0]+I,ce[1]+I,ce[2]+I)}}else{for(let be=0;be<Z;be++){let I=re[be];q(I[2],I[1],I[0])}for(let be=0;be<Z;be++){let I=re[be];q(I[0]+U*h,I[1]+U*h,I[2]+U*h)}}n.addGroup(ie,s.length/3-ie,0)}function Y(){let ie=s.length/3,be=0;he(F,be),be+=F.length;for(let I=0,ne=M.length;I<ne;I++){let ce=M[I];he(ce,be),be+=ce.length}n.addGroup(ie,s.length/3-ie,1)}function he(ie,be){let I=ie.length;for(;--I>=0;){let ne=I,ce=I-1;ce<0&&(ce=ie.length-1);for(let G=0,j=h+b*2;G<j;G++){let oe=U*G,J=U*(G+1),te=be+ne+oe,H=be+ce+oe,xe=be+ce+J,ye=be+ne+J;Q(te,H,xe,ye)}}}function A(ie,be,I){l.push(ie),l.push(be),l.push(I)}function q(ie,be,I){de(ie),de(be),de(I);let ne=s.length/3,ce=v.generateTopUV(n,s,ne-3,ne-2,ne-1);_e(ce[0]),_e(ce[1]),_e(ce[2])}function Q(ie,be,I,ne){de(ie),de(be),de(ne),de(be),de(I),de(ne);let ce=s.length/3,G=v.generateSideWallUV(n,s,ce-6,ce-3,ce-2,ce-1);_e(G[0]),_e(G[1]),_e(G[3]),_e(G[1]),_e(G[2]),_e(G[3])}function de(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function _e(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return n2(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let c=t[e.shapes[r]];n.push(c)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Zc[s.type]().fromJSON(s)),new i(n,e.options)}},t2={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],c=e[n*3],l=e[n*3+1],o=e[s*3],h=e[s*3+1];return[new Pe(r,a),new Pe(c,l),new Pe(o,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],c=e[t*3+1],l=e[t*3+2],o=e[n*3],h=e[n*3+1],f=e[n*3+2],p=e[s*3],d=e[s*3+1],g=e[s*3+2],u=e[r*3],b=e[r*3+1],m=e[r*3+2];return Math.abs(c-h)<Math.abs(a-o)?[new Pe(a,1-l),new Pe(o,1-f),new Pe(p,1-g),new Pe(u,1-m)]:[new Pe(c,1-l),new Pe(h,1-f),new Pe(d,1-g),new Pe(b,1-m)]}};function n2(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $a=class i extends Xc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Qa=class i extends nt{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=at(s,0,Math.PI*2);let r=[],a=[],c=[],l=[],o=[],h=1/t,f=new W,p=new Pe,d=new W,g=new W,u=new W,b=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:b=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-b,d.z=m*0,u.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:u.normalize(),l.push(u.x,u.y,u.z);break;default:b=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-b,d.z=m*0,g.copy(d),d.x+=u.x,d.y+=u.y,d.z+=u.z,d.normalize(),l.push(d.x,d.y,d.z),u.copy(g)}for(let v=0;v<=t;v++){let _=n+v*h*s,x=Math.sin(_),E=Math.cos(_);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*x,f.y=e[S].y,f.z=e[S].x*E,a.push(f.x,f.y,f.z),p.x=v/t,p.y=S/(e.length-1),c.push(p.x,p.y);let y=l[3*S+0]*x,w=l[3*S+1],L=l[3*S+0]*E;o.push(y,w,L)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let x=_+v*e.length,E=x,S=x+e.length,y=x+e.length+1,w=x+1;r.push(E,S,w),r.push(y,w,S)}this.setIndex(r),this.setAttribute("position",new He(a,3)),this.setAttribute("uv",new He(c,2)),this.setAttribute("normal",new He(o,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Kn=class i extends nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,c=Math.floor(n),l=Math.floor(s),o=c+1,h=l+1,f=e/c,p=t/l,d=[],g=[],u=[],b=[];for(let m=0;m<h;m++){let v=m*p-a;for(let _=0;_<o;_++){let x=_*f-r;g.push(x,-v,0),u.push(0,0,1),b.push(_/c),b.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<c;v++){let _=v+o*m,x=v+o*(m+1),E=v+1+o*(m+1),S=v+1+o*m;d.push(_,x,S),d.push(x,E,S)}this.setIndex(d),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Vr=class i extends nt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let c=[],l=[],o=[],h=[],f=e,p=(t-e)/s,d=new W,g=new Pe;for(let u=0;u<=s;u++){for(let b=0;b<=n;b++){let m=r+b/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),o.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}f+=p}for(let u=0;u<s;u++){let b=u*(n+1);for(let m=0;m<n;m++){let v=m+b,_=v,x=v+n+1,E=v+n+2,S=v+1;c.push(_,x,S),c.push(x,E,S)}}this.setIndex(c),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(o,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Xs=class i extends nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+c,Math.PI),o=0,h=[],f=new W,p=new W,d=[],g=[],u=[],b=[];for(let m=0;m<=n;m++){let v=[],_=m/n,x=a+_*c,E=e*Math.cos(x),S=Math.sqrt(e*e-E*E),y=0;m===0&&a===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let L=w/t,T=s+L*r;f.x=-S*Math.cos(T),f.y=E,f.z=S*Math.sin(T),g.push(f.x,f.y,f.z),p.copy(f).normalize(),u.push(p.x,p.y,p.z),b.push(L+y,1-_),v.push(o++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let _=h[m][v+1],x=h[m][v],E=h[m+1][v],S=h[m+1][v+1];(m!==0||a>0)&&d.push(_,x,S),(m!==n-1||l<Math.PI)&&d.push(x,E,S)}this.setIndex(d),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wr=class i extends nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:c},n=Math.floor(n),s=Math.floor(s);let l=[],o=[],h=[],f=[],p=new W,d=new W,g=new W;for(let u=0;u<=n;u++){let b=a+u/n*c;for(let m=0;m<=s;m++){let v=m/s*r;d.x=(e+t*Math.cos(b))*Math.cos(v),d.y=(e+t*Math.cos(b))*Math.sin(v),d.z=t*Math.sin(b),o.push(d.x,d.y,d.z),p.x=e*Math.cos(v),p.y=e*Math.sin(v),g.subVectors(d,p).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(u/n)}}for(let u=1;u<=n;u++)for(let b=1;b<=s;b++){let m=(s+1)*u+b-1,v=(s+1)*(u-1)+b-1,_=(s+1)*(u-1)+b,x=(s+1)*u+b;l.push(m,v,x),l.push(v,_,x)}this.setIndex(l),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var eo=class i extends nt{constructor(e=new Vs(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let c=new W,l=new W,o=new Pe,h=new W,f=[],p=[],d=[],g=[];u(),this.setIndex(g),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(p,3)),this.setAttribute("uv",new He(d,2));function u(){for(let _=0;_<t;_++)b(_);b(r===!1?t:0),v(),m()}function b(_){h=e.getPointAt(_/t,h);let x=a.normals[_],E=a.binormals[_];for(let S=0;S<=s;S++){let y=S/s*Math.PI*2,w=Math.sin(y),L=-Math.cos(y);l.x=L*x.x+w*E.x,l.y=L*x.y+w*E.y,l.z=L*x.z+w*E.z,l.normalize(),p.push(l.x,l.y,l.z),c.x=h.x+n*l.x,c.y=h.y+n*l.y,c.z=h.z+n*l.z,f.push(c.x,c.y,c.z)}}function m(){for(let _=1;_<=t;_++)for(let x=1;x<=s;x++){let E=(s+1)*(_-1)+(x-1),S=(s+1)*_+(x-1),y=(s+1)*_+x,w=(s+1)*(_-1)+x;g.push(E,S,w),g.push(S,y,w)}}function v(){for(let _=0;_<=t;_++)for(let x=0;x<=s;x++)o.x=_/t,o.y=x/s,d.push(o.x,o.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Zc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function nr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Yf(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Yf(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=nr(i[t]);for(let s in n)e[s]=n[s]}return e}function Yf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function i2(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Qi={clone:nr,merge:An},s2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s2,this.fragmentShader=r2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=i2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qr=class extends Jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ln=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var tn=class extends pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=fl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_s=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qc=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Rr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ys=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let c=n+a>>>1;e<t[c]?a=c:n=c+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},el=class extends ys{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,c=s[r],l=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case hh:r=e,c=2*t-n;break;case uh:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hh:a=e,l=2*n-t;break;case uh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let o=(n-t)*.5,h=this.valueSize;this._weightPrev=o/(t-c),this._weightNext=o/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=e*c,o=l-c,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),u=g*g,b=u*g,m=-p*b+2*p*u-p*g,v=(1+p)*b+(-1.5-2*p)*u+(-.5+p)*g+1,_=(-1-d)*b+(1.5+d)*u+.5*g,x=d*b-d*u;for(let E=0;E!==c;++E)r[E]=m*a[h+E]+v*a[o+E]+_*a[l+E]+x*a[f+E];return r}},tl=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=e*c,o=l-c,h=(n-t)/(s-t),f=1-h;for(let p=0;p!==c;++p)r[p]=a[o+p]*f+a[l+p]*h;return r}},nl=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},il=class extends ys{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=e*c,o=l-c,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),u=1-g;for(let b=0;b!==c;++b)r[b]=a[o+b]*u+a[l+b]*g;return r}let p=c*2,d=e-1;for(let g=0;g!==c;++g){let u=a[o+g],b=a[l+g],m=d*p+g*2,v=f[m],_=f[m+1],x=e*p+g*2,E=h[x],S=h[x+1],y=o2(n,t,v,E,s);r[g]=Yd(y,u,_,S,b)}return r}};function Yd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function a2(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function o2(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let c=Yd(r,e,t,n,s)-i;if(Math.abs(c)<1e-10)break;let l=a2(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-c/l))}return r}var Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rr(t,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rr(e.times,Array),values:Rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),wc(e.settings)&&(n.settings={inTangents:Rr(e.settings.inTangents,Array),outTangents:Rr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new il(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ia:t=this.InterpolantFactoryMethodDiscrete;break;case Bc:t=this.InterpolantFactoryMethodLinear;break;case Ac:t=this.InterpolantFactoryMethodSmooth;break;case ch:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return Bc;case this.InterpolantFactoryMethodSmooth:return Ac;case this.InterpolantFactoryMethodBezier:return ch}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;wc(this.settings)&&(Kf(this.settings.inTangents,e),Kf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;wc(this.settings)&&(Jf(this.settings.inTangents,e),Jf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==r;c++){let l=n[c];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,c,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,c,l,a),e=!1;break}a=l}if(s!==void 0&&j1(s))for(let c=0,l=s.length;c!==l;++c){let o=s[c];if(isNaN(o)){Qe("KeyframeTrack: Value is not a valid number.",this,c,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ac,r=e.length-1,a=1;for(let c=1;c<r;++c){let l=!1,o=e[c],h=e[c+1];if(o!==h&&(c!==1||o!==e[0]))if(s)l=!0;else{let f=c*n,p=f-n,d=f+n;for(let g=0;g!==n;++g){let u=t[f+g];if(u!==t[p+g]||u!==t[d+g]){l=!0;break}}}if(l){if(c!==a){e[a]=e[c];let f=c*n,p=a*n;for(let d=0;d!==n;++d)t[p+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let c=r*n,l=a*n,o=0;o!==n;++o)t[l+o]=t[c+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,wc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Jf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Bc;var Ms=class extends Jn{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Ia;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};sl.prototype.ValueTypeName="color";var rl=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};rl.prototype.ValueTypeName="number";var al=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=(n-t)/(s-t),o=e*c;for(let h=o+c;o!==h;o+=4)gn.slerpFlat(r,0,a,o-c,a,o,l);return r}},to=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}};to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends Jn{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Ia;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};ol.prototype.ValueTypeName="vector";var Cc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Zf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Zf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Zf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var cl=class{constructor(e,t,n){let s=this,r=!1,a=0,c=0,l,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){c++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,c),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return o.push(h,f),this},this.removeHandler=function(h){let f=o.indexOf(h);return f!==-1&&o.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=o.length;f<p;f+=2){let d=o[f],g=o[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kd=new cl,no=class{constructor(e){this.manager=e!==void 0?e:Kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};no.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=new WeakMap,js=class extends no{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Cc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Cr.get(a);f===void 0&&(f=[],Cr.set(a,f)),f.push({onLoad:t,onError:s})}return a}let c=Nr("img");function l(){h(),t&&t(this);let f=Cr.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onLoad&&d.onLoad(this)}Cr.delete(this),r.manager.itemEnd(e)}function o(f){h(),s&&s(f),Cc.remove(`image:${e}`);let p=Cr.get(this)||[];for(let d=0;d<p.length;d++){let g=p[d];g.onError&&g.onError(f)}Cr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){c.removeEventListener("load",l,!1),c.removeEventListener("error",o,!1)}return c.addEventListener("load",l,!1),c.addEventListener("error",o,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Cc.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var io=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},so=class extends io{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},oh=new et,$f=new W,Qf=new W,ll=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mi,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$f.setFromMatrixPosition(e.matrixWorld),t.position.copy($f),Qf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){oh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(oh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,c=s?s.w/r.y:1,l=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===Fr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*c,0,.5*c+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*c,0,.5*c+o,0,0,.5,.5,0,0,0,1),t.multiply(oh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ec=new W,Tc=new gn,wi=new W,ro=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ec,Tc,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Tc,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ec,Tc,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Tc,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ds=new W,ed=new Pe,td=new Pe,Cn=class extends ro{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,ed,td),t.subVectors(td,ed)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Aa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/o,s*=a.width/l,n*=a.height/o}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ki=class extends ro{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,c=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,c-=h*this.view.offsetY,l=c-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gh=class extends ll{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new gh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Pr=-90,Ir=1,Xr=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(Pr,Ir,e,t);s.layers=this.layers,this.add(s);let r=new Cn(Pr,Ir,e,t);r.layers=this.layers,this.add(r);let a=new Cn(Pr,Ir,e,t);a.layers=this.layers,this.add(a);let c=new Cn(Pr,Ir,e,t);c.layers=this.layers,this.add(c);let l=new Cn(Pr,Ir,e,t);l.layers=this.layers,this.add(l);let o=new Cn(Pr,Ir,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,c,l]=t;for(let o of t)this.remove(o);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,l,o,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let u=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;e.isWebGLRenderer===!0?b=e.state.buffers.depth.getReversed():b=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),n.texture.mipmapsAutoUpdate=u,e.setRenderTarget(n,5,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,p,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},hl=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},oo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=c2.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function c2(){this._document.hidden===!1&&this.reset()}var Gh="\\[\\]\\.:\\/",l2=new RegExp("["+Gh+"]","g"),Vh="[^"+Gh+"]",h2="[^"+Gh.replace("\\.","")+"]",u2=/((?:WC+[\/:])*)/.source.replace("WC",Vh),f2=/(WCOD+)?/.source.replace("WCOD",h2),d2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),p2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),m2=new RegExp("^"+u2+f2+d2+p2+"$"),g2=["material","materials","bones","map"],bh=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(l2,"")}static parseTrackName(e){let t=m2.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);g2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===t||c.uuid===t)return c;let l=n(c.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===o){o=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(o!==void 0){if(e[o]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let a=e[s];if(a===void 0){let o=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=bh;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yM=new Float32Array(1);var nd=new et,Ys=class{constructor(e,t,n=0,s=1/0){this.ray=new Xi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nd),this}intersectObject(e,t=!0,n=[]){return xh(e,this,n,t),n.sort(id),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xh(e[s],this,n,t);return n.sort(id),n}};function id(i,e){return i.distance-e.distance}function xh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,c=r.length;a<c;a++)xh(r[a],e,t,!0)}}var jr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Kh=class Kh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Kh.prototype.isMatrix2=!0;var vh=Kh;var co=class extends di{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Wh(i,e,t,n){let s=b2(n);switch(t){case Ph:return i*e;case er:return i*e/s.components*s.byteLength;case vl:return i*e/s.components*s.byteLength;case Ri:return i*e*2/s.components*s.byteLength;case _l:return i*e*2/s.components*s.byteLength;case Ih:return i*e*3/s.components*s.byteLength;case Zt:return i*e*4/s.components*s.byteLength;case yl:return i*e*4/s.components*s.byteLength;case bo:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vo:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:case El:return Math.max(i,16)*Math.max(e,8)/4;case Ml:case wl:return Math.max(i,8)*Math.max(e,8)/2;case Tl:case Al:case Cl:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rl:case yo:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xl:case jl:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kl:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Mo:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b2(i){switch(i){case zn:case Th:return{byteLength:1,components:1};case Zr:case Ah:case nn:return{byteLength:2,components:1};case bl:case xl:return{byteLength:2,components:4};case bi:case gl:case si:return{byteLength:4,components:1};case Rh:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function bp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function w2(i){let e=new WeakMap;function t(c,l){let o=c.array,h=c.usage,f=o.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,o,h),c.onUploadCallback();let d;if(o instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)d=i.HALF_FLOAT;else if(o instanceof Uint16Array)c.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=i.SHORT;else if(o instanceof Uint32Array)d=i.UNSIGNED_INT;else if(o instanceof Int32Array)d=i.INT;else if(o instanceof Int8Array)d=i.BYTE;else if(o instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:p,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,o){let h=l.array,f=l.updateRanges;if(i.bindBuffer(o,c),f.length===0)i.bufferSubData(o,0,h);else{f.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<f.length;d++){let g=f[p],u=f[d];u.start<=g.start+g.count+1?g.count=Math.max(g.count,u.start+u.count-g.start):(++p,f[p]=u)}f.length=p+1;for(let d=0,g=f.length;d<g;d++){let u=f[d];i.bufferSubData(o,u.start*h.BYTES_PER_ELEMENT,h,u.start,u.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let o=e.get(c);if(o===void 0)e.set(c,t(c,l));else if(o.version<c.version){if(o.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(o.buffer,c,l),o.version=c.version}}return{get:s,remove:r,update:a}}var E2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T2=`#ifdef USE_ALPHAHASH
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
#endif`,A2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I2=`#ifdef USE_AOMAP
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
#endif`,L2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D2=`#ifdef USE_BATCHING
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
#endif`,F2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B2=`#ifdef USE_IRIDESCENCE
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
#endif`,O2=`#ifdef USE_BUMPMAP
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
#endif`,z2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,q2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,X2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Y2=`#define PI 3.141592653589793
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
} // validated`,K2=`vec3 transformedNormal = objectNormal;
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
#endif`,J2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eb="gl_FragColor = linearToOutputTexel( gl_FragColor );",tb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nb=`#ifdef USE_ENVMAP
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
#endif`,ib=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sb=`#ifdef USE_ENVMAP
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
#endif`,rb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ab=`#ifdef USE_ENVMAP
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
#endif`,ob=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ub=`#ifdef USE_GRADIENTMAP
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
}`,fb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,db=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gb=`#ifdef USE_ENVMAP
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
#endif`,bb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_b=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yb=`PhysicalMaterial material;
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
#endif`,Mb=`uniform sampler2D dfgLUT;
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
}`,Sb=`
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
#endif`,wb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ab=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ib=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Db=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fb=`#if defined( USE_POINTS_UV )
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
#endif`,Nb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ub=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ob=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zb=`#ifdef USE_MORPHTARGETS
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
#endif`,Hb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jb=`#ifdef USE_NORMALMAP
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
#endif`,Yb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$b=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lx=`float getShadowMask() {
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
}`,hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,vx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ex=`uniform sampler2D t2D;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform float backgroundBlurriness;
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`#include <common>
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
}`,Ix=`#if DEPTH_PACKING == 3200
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
}`,Lx=`#define DISTANCE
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
}`,Dx=`#define DISTANCE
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ux=`uniform float scale;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,Ox=`uniform vec3 diffuse;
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
}`,zx=`#define LAMBERT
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
}`,Hx=`#define LAMBERT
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
}`,Gx=`#define MATCAP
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
}`,Vx=`#define MATCAP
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
}`,Wx=`#define NORMAL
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
}`,qx=`#define NORMAL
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
}`,Xx=`#define PHONG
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
}`,jx=`#define PHONG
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
}`,Yx=`#define STANDARD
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
}`,Kx=`#define STANDARD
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
}`,Jx=`#define TOON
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
}`,Zx=`#define TOON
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
}`,$x=`uniform float size;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,tv=`uniform vec3 color;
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
}`,nv=`uniform float rotation;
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
}`,iv=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:E2,alphahash_pars_fragment:T2,alphamap_fragment:A2,alphamap_pars_fragment:R2,alphatest_fragment:C2,alphatest_pars_fragment:P2,aomap_fragment:I2,aomap_pars_fragment:L2,batching_pars_vertex:D2,batching_vertex:F2,begin_vertex:N2,beginnormal_vertex:U2,bsdfs:k2,iridescence_fragment:B2,bumpmap_pars_fragment:O2,clipping_planes_fragment:z2,clipping_planes_pars_fragment:H2,clipping_planes_pars_vertex:G2,clipping_planes_vertex:V2,color_fragment:W2,color_pars_fragment:q2,color_pars_vertex:X2,color_vertex:j2,common:Y2,defaultnormal_vertex:K2,displacementmap_pars_vertex:J2,displacementmap_vertex:Z2,emissivemap_fragment:$2,emissivemap_pars_fragment:Q2,colorspace_fragment:eb,colorspace_pars_fragment:tb,envmap_fragment:nb,envmap_common_pars_fragment:ib,envmap_pars_fragment:sb,envmap_pars_vertex:rb,envmap_physical_pars_fragment:gb,envmap_vertex:ab,fog_vertex:ob,fog_pars_vertex:cb,fog_fragment:lb,fog_pars_fragment:hb,gradientmap_pars_fragment:ub,lightmap_pars_fragment:fb,lights_lambert_fragment:db,lights_lambert_pars_fragment:pb,lights_pars_begin:mb,lights_toon_fragment:bb,lights_toon_pars_fragment:xb,lights_phong_fragment:vb,lights_phong_pars_fragment:_b,lights_physical_fragment:yb,lights_physical_pars_fragment:Mb,lights_fragment_begin:Sb,lights_fragment_maps:wb,lights_fragment_end:Eb,lightprobes_pars_fragment:Tb,logdepthbuf_fragment:Ab,logdepthbuf_pars_fragment:Rb,logdepthbuf_pars_vertex:Cb,logdepthbuf_vertex:Pb,map_fragment:Ib,map_pars_fragment:Lb,map_particle_fragment:Db,map_particle_pars_fragment:Fb,metalnessmap_fragment:Nb,metalnessmap_pars_fragment:Ub,morphinstance_vertex:kb,morphcolor_vertex:Bb,morphnormal_vertex:Ob,morphtarget_pars_vertex:zb,morphtarget_vertex:Hb,normal_fragment_begin:Gb,normal_fragment_maps:Vb,normal_pars_fragment:Wb,normal_pars_vertex:qb,normal_vertex:Xb,normalmap_pars_fragment:jb,clearcoat_normal_fragment_begin:Yb,clearcoat_normal_fragment_maps:Kb,clearcoat_pars_fragment:Jb,iridescence_pars_fragment:Zb,opaque_fragment:$b,packing:Qb,premultiplied_alpha_fragment:ex,project_vertex:tx,dithering_fragment:nx,dithering_pars_fragment:ix,roughnessmap_fragment:sx,roughnessmap_pars_fragment:rx,shadowmap_pars_fragment:ax,shadowmap_pars_vertex:ox,shadowmap_vertex:cx,shadowmask_pars_fragment:lx,skinbase_vertex:hx,skinning_pars_vertex:ux,skinning_vertex:fx,skinnormal_vertex:dx,specularmap_fragment:px,specularmap_pars_fragment:mx,tonemapping_fragment:gx,tonemapping_pars_fragment:bx,transmission_fragment:xx,transmission_pars_fragment:vx,uv_pars_fragment:_x,uv_pars_vertex:yx,uv_vertex:Mx,worldpos_vertex:Sx,background_vert:wx,background_frag:Ex,backgroundCube_vert:Tx,backgroundCube_frag:Ax,cube_vert:Rx,cube_frag:Cx,depth_vert:Px,depth_frag:Ix,distance_vert:Lx,distance_frag:Dx,equirect_vert:Fx,equirect_frag:Nx,linedashed_vert:Ux,linedashed_frag:kx,meshbasic_vert:Bx,meshbasic_frag:Ox,meshlambert_vert:zx,meshlambert_frag:Hx,meshmatcap_vert:Gx,meshmatcap_frag:Vx,meshnormal_vert:Wx,meshnormal_frag:qx,meshphong_vert:Xx,meshphong_frag:jx,meshphysical_vert:Yx,meshphysical_frag:Kx,meshtoon_vert:Jx,meshtoon_frag:Zx,points_vert:$x,points_frag:Qx,shadow_vert:ev,shadow_frag:tv,sprite_vert:nv,sprite_frag:iv},Ve={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Pi={basic:{uniforms:An([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:An([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:An([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:An([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:An([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new ze(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:An([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:An([Ve.points,Ve.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:An([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:An([Ve.common,Ve.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:An([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:An([Ve.sprite,Ve.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:An([Ve.common,Ve.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:An([Ve.lights,Ve.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Pi.physical={uniforms:An([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var $l={r:0,b:0,g:0},sv=new et,xp=new it;xp.set(-1,0,0,0,1,0,0,0,1);function rv(i,e,t,n,s,r){let a=new ze(0),c=s===!0?0:1,l,o,h=null,f=0,p=null;function d(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){let x=v.backgroundBlurriness>0;_=e.get(_,x)}return _}function g(v){let _=!1,x=d(v);x===null?b(a,c):x&&x.isColor&&(b(x,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function u(v,_){let x=d(_);x&&x.isCubeTexture?(o===void 0&&(o=new wt(new Qt(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:nr(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(E,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=x,o.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(xp),o.material.toneMapped=ft.getTransfer(x.colorSpace)!==yt,(h!==x||f!==x.version||p!==i.toneMapping)&&(o.material.needsUpdate=!0,h=x,f=x.version,p=i.toneMapping),o.layers.enableAll(),v.unshift(o,o.geometry,o.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new wt(new Kn(2,2),new Jt({name:"BackgroundMaterial",uniforms:nr(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ft.getTransfer(x.colorSpace)!==yt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function b(v,_){v.getRGB($l,Hh(i)),t.buffers.color.setClear($l.r,$l.g,$l.b,_,r)}function m(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,b(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,b(a,c)},render:g,addToRenderList:u,dispose:m}}function av(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function c(M,P,C,R,F){let k=!1,U=f(M,R,C,P);r!==U&&(r=U,o(r.object)),k=d(M,R,C,F),k&&g(M,R,C,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(M,P,C,R),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function o(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,P,C,R){let F=R.wireframe===!0,k=n[P.id];k===void 0&&(k={},n[P.id]=k);let U=M.isInstancedMesh===!0?M.id:0,O=k[U];O===void 0&&(O={},k[U]=O);let z=O[C.id];z===void 0&&(z={},O[C.id]=z);let V=z[F];return V===void 0&&(V=p(l()),z[F]=V),V}function p(M){let P=[],C=[],R=[];for(let F=0;F<t;F++)P[F]=0,C[F]=0,R[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:C,attributeDivisors:R,object:M,attributes:{},index:null}}function d(M,P,C,R){let F=r.attributes,k=P.attributes,U=0,O=C.getAttributes();for(let z in O)if(O[z].location>=0){let X=F[z],ee=k[z];if(ee===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor)),X===void 0||X.attribute!==ee||ee&&X.data!==ee.data)return!0;U++}return r.attributesNum!==U||r.index!==R}function g(M,P,C,R){let F={},k=P.attributes,U=0,O=C.getAttributes();for(let z in O)if(O[z].location>=0){let X=k[z];X===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(X=M.instanceColor));let ee={};ee.attribute=X,X&&X.data&&(ee.data=X.data),F[z]=ee,U++}r.attributes=F,r.attributesNum=U,r.index=R}function u(){let M=r.newAttributes;for(let P=0,C=M.length;P<C;P++)M[P]=0}function b(M){m(M,0)}function m(M,P){let C=r.newAttributes,R=r.enabledAttributes,F=r.attributeDivisors;C[M]=1,R[M]===0&&(i.enableVertexAttribArray(M),R[M]=1),F[M]!==P&&(i.vertexAttribDivisor(M,P),F[M]=P)}function v(){let M=r.newAttributes,P=r.enabledAttributes;for(let C=0,R=P.length;C<R;C++)P[C]!==M[C]&&(i.disableVertexAttribArray(C),P[C]=0)}function _(M,P,C,R,F,k,U){U===!0?i.vertexAttribIPointer(M,P,C,F,k):i.vertexAttribPointer(M,P,C,R,F,k)}function x(M,P,C,R){u();let F=R.attributes,k=C.getAttributes(),U=P.defaultAttributeValues;for(let O in k){let z=k[O];if(z.location>=0){let V=F[O];if(V===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(V=M.instanceColor)),V!==void 0){let X=V.normalized,ee=V.itemSize,re=e.get(V);if(re===void 0)continue;let Z=re.buffer,ue=re.type,we=re.bytesPerElement,Y=ue===i.INT||ue===i.UNSIGNED_INT||V.gpuType===gl;if(V.isInterleavedBufferAttribute){let he=V.data,A=he.isInterleavedBuffer===!0?he.stride:he.itemSize,q=V.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Q=0;Q<z.locationSize;Q++)m(z.location+Q,he.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Q=0;Q<z.locationSize;Q++)b(z.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Q=0;Q<z.locationSize;Q++)_(z.location+Q,ee/z.locationSize,ue,X,A*we,(q+ee/z.locationSize*Q)*we,Y)}else{if(V.isInstancedBufferAttribute){for(let he=0;he<z.locationSize;he++)m(z.location+he,V.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let he=0;he<z.locationSize;he++)b(z.location+he);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let he=0;he<z.locationSize;he++)_(z.location+he,ee/z.locationSize,ue,X,ee*we,ee/z.locationSize*he*we,Y)}}else if(U!==void 0){let X=U[O];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(z.location,X);break;case 3:i.vertexAttrib3fv(z.location,X);break;case 4:i.vertexAttrib4fv(z.location,X);break;default:i.vertexAttrib1fv(z.location,X)}}}}v()}function E(){L();for(let M in n){let P=n[M];for(let C in P){let R=P[C];for(let F in R){let k=R[F];for(let U in k)h(k[U].object),delete k[U];delete R[F]}}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let C in P){let R=P[C];for(let F in R){let k=R[F];for(let U in k)h(k[U].object),delete k[U];delete R[F]}}delete n[M.id]}function y(M){for(let P in n){let C=n[P];for(let R in C){let F=C[R];if(F[M.id]===void 0)continue;let k=F[M.id];for(let U in k)h(k[U].object),delete k[U];delete F[M.id]}}}function w(M){for(let P in n){let C=n[P],R=M.isInstancedMesh===!0?M.id:0,F=C[R];if(F!==void 0){for(let k in F){let U=F[k];for(let O in U)h(U[O].object),delete U[O];delete F[k]}delete C[R],Object.keys(C).length===0&&delete n[P]}}}function L(){T(),a=!0,r!==s&&(r=s,o(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:L,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:u,enableAttribute:b,disableUnusedAttributes:v}}function ov(i,e,t){let n;function s(l){n=l}function r(l,o){i.drawArrays(n,l,o),t.update(o,n,1)}function a(l,o,h){h!==0&&(i.drawArraysInstanced(n,l,o,h),t.update(o,n,h))}function c(l,o,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,o,0,h);let p=0;for(let d=0;d<h;d++)p+=o[d];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function cv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Zt&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(y){let w=y===nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==zn&&y!==si&&!w&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",h=l(o);h!==o&&(Ze("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:c,precision:o,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:u,maxCubemapSize:b,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:x,maxSamples:E,samples:S}}function lv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new mn,c=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=h(f,p,0)},this.setState=function(f,p,d){let g=f.clippingPlanes,u=f.clipIntersection,b=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!b)r?h(null):o();else{let v=r?0:n,_=v*4,x=m.clippingState||null;l.value=x,x=h(g,p,_,d);for(let E=0;E!==_;++E)x[E]=t[E];m.clippingState=x,this.numIntersection=u?this.numPlanes:0,this.numPlanes+=v}};function o(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,p,d,g){let u=f!==null?f.length:0,b=null;if(u!==0){if(b=l.value,g!==!0||b===null){let m=d+u*4,v=p.matrixWorldInverse;c.getNormalMatrix(v),(b===null||b.length<m)&&(b=new Float32Array(m));for(let _=0,x=d;_!==u;++_,x+=4)a.copy(f[_]).applyMatrix4(v,c),a.normal.toArray(b,x),b[x+3]=a.constant}l.value=b,l.needsUpdate=!0}return e.numPlanes=u,e.numIntersection=0,b}}var Ao=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ha(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qt(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Ji});r.uniforms.tEquirect.value=t;let a=new wt(s,r),c=t.minFilter;return t.minFilter===Tn&&(t.minFilter=Ft),new Xr(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Jd=256,hv=3,uv=20,vp=256,_p=16,fv=3,dv=new W,pv=new ze,e0=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xr(1,10,null),this._boxMesh=new wt(new Qt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:c=dv}=r,l=this._renderer;this._setSize(a);let o=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,u=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,u===null&&(e.background=l.getClearColor(pv));let b=new Xr(n,s,h);return b.position.copy(c),b.update(l,e),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=d,l.autoClearStencil=g,e.background=u,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jd,Bh(e))}_fromTexture(e,t){e.mapping===$s||e.mapping===Jr?this._setSize(e.image.length===0?Jd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Zd(e,!1,!1),n=Math.log2(e)-hv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===$s||e.mapping===Jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$d()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mv(),this._integrationMaterial=gv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/_p);for(let a=0;a<=n;a++){let c=i.lodToRoughness(a,n);if(a>n-fv)r.roughness.value=c,this._renderCube(e,a,this._integrationMaterial);else{let l=c>0?Math.log2(t)+.5*Math.log2(6/(vp*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Zd(i,e,t){return new Ao(i,{minFilter:Tn,generateMipmaps:e,type:nn,colorSpace:La,depthBuffer:t})}function Ro(i,e,t){return new Jt({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:bn,blending:Ji,depthTest:!1,depthWrite:!1})}function mv(){return Ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vp}u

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
	`)}function gv(){return Ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_p}},`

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
	`)}function bv(){return Ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uv}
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
	`)}function $d(){return Ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qd(){return Ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,d=!1){return p==null?null:d?a(p):r(p)}function r(p){if(p&&p.isTexture){let d=p.mapping;if(d===dl||d===pl)if(e.has(p)){let g=e.get(p).texture;return c(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let u=new Ao(g.height);return u.fromEquirectangularTexture(i,p),e.set(p,u),p.addEventListener("dispose",o),c(u.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let d=p.mapping,g=d===dl||d===pl,u=d===$s||d===Jr;if(g||u){let b=t.get(p),m=b!==void 0?b.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return n===null&&(n=new e0(i)),b=g?n.fromEquirectangular(p,b):n.fromCubemap(p,b),b.texture.pmremVersion=p.pmremVersion,t.set(p,b),b.texture;if(b!==void 0)return b.texture;{let v=p.image;return g&&v&&v.height>0||u&&v&&l(v)?(n===null&&(n=new e0(i)),b=g?n.fromEquirectangular(p):n.fromCubemap(p),b.texture.pmremVersion=p.pmremVersion,t.set(p,b),p.addEventListener("dispose",h),b.texture):null}}}return p}function c(p,d){return d===dl?p.mapping=$s:d===pl&&(p.mapping=Jr),p}function l(p){let d=0,g=6;for(let u=0;u<g;u++)p[u]!==void 0&&d++;return d===g}function o(p){let d=p.target;d.removeEventListener("dispose",o);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(p){let d=p.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function vv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ta("WebGLRenderer: "+n+" extension not supported."),s}}}function _v(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function c(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let b in g.attributes)e.remove(g.attributes[b]);g.removeEventListener("dispose",c),delete s[g.id],a.unregister(g);let u=r.get(g);u&&(e.remove(u),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function o(g,u){return s[u.id]!==void 0||(u.addEventListener("dispose",c),s[u.id]=new WeakRef(u),a.register(u,u.id,u),t.memory.geometries++),u}function h(g){let u=g.attributes;for(let b in u)e.update(u[b],i.ARRAY_BUFFER)}function f(g){let u=g.index,b=g.attributes.position,m=0;if(b===void 0)return;let v=u!==null?u.array.length:b.array.length/3-1,_=b.count>=65535?Oa:Ba,x=new _(Math.ceil(v/3)*6,1),E=x.array;if(u!==null){let y=u.array;m=u.version;for(let w=0,L=0;w<v;w+=3){let T=y[w+0],M=y[w+1],P=y[w+2];E[L++]=T,E[L++]=M,E[L++]=M,E[L++]=P,E[L++]=P,E[L++]=T}}else{m=b.version;for(let y=0,w=0;y<v;y+=3){let L=y+0,T=y+1,M=y+2;E[w++]=L,E[w++]=T,E[w++]=T,E[w++]=M,E[w++]=M,E[w++]=L}}x.version=m;let S=r.get(g);S&&e.remove(S),r.set(g,x)}function p(g){let u=r.get(g);if(u){let b=g.index;b!==null&&u.version<b.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let u=s[g].deref();u!==void 0&&l(u)}}return{get:o,update:h,getWireframeAttribute:p,dispose:d}}function yv(i,e,t){let n;function s(f){n=f}let r,a;function c(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function o(f,p,d){d!==0&&(i.drawElementsInstanced(n,p,r,f*a,d),t.update(p,n,d))}function h(f,p,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,d);let u=0;for(let b=0;b<d;b++)u+=p[b];t.update(u,n,1)}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=o,this.renderMultiDraw=h}function Mv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sv(i,e,t){let n=new WeakMap,s=new Lt;function r(a,c,l){let o=a.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(c);if(p===void 0||p.count!==f){let L=function(){y.dispose(),n.delete(c),c.removeEventListener("dispose",L)};p!==void 0&&p.texture.dispose();let d=c.morphAttributes.position!==void 0,g=c.morphAttributes.normal!==void 0,u=c.morphAttributes.color!==void 0,b=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],v=c.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),u===!0&&(_=3);let x=c.attributes.position.count*_,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*E*4*f),y=new zs(S,x,E,f);y.type=si,y.needsUpdate=!0;let w=_*4;for(let T=0;T<f;T++){let M=b[T],P=m[T],C=v[T],R=x*E*4*T;for(let F=0;F<M.count;F++){let k=F*w;d===!0&&(s.fromBufferAttribute(M,F),S[R+k+0]=s.x,S[R+k+1]=s.y,S[R+k+2]=s.z,S[R+k+3]=0),g===!0&&(s.fromBufferAttribute(P,F),S[R+k+4]=s.x,S[R+k+5]=s.y,S[R+k+6]=s.z,S[R+k+7]=0),u===!0&&(s.fromBufferAttribute(C,F),S[R+k+8]=s.x,S[R+k+9]=s.y,S[R+k+10]=s.z,S[R+k+11]=C.itemSize===4?s.w:1)}}p={count:f,texture:y,size:new Pe(x,E)},n.set(c,p),c.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let u=0;u<o.length;u++)d+=o[u];let g=c.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",o)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function wv(i,e,t,n,s){let r=new WeakMap;function a(o){let h=s.render.frame,f=o.geometry,p=e.get(o,f);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",l)===!1&&o.addEventListener("dispose",l),r.get(o)!==h&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,h))),o.isSkinnedMesh){let d=o.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return p}function c(){r=new WeakMap}function l(o){let h=o.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:c}}var Ev={[lo]:"LINEAR_TONE_MAPPING",[ho]:"REINHARD_TONE_MAPPING",[uo]:"CINEON_TONE_MAPPING",[fo]:"ACES_FILMIC_TONE_MAPPING",[Zs]:"AGX_TONE_MAPPING",[mo]:"NEUTRAL_TONE_MAPPING",[po]:"CUSTOM_TONE_MAPPING"};function Tv(i,e,t,n,s,r){let a=new $t(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,o=null,h=new nt;h.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new He([0,2,0,0,2,0],2));let f=new qr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new wt(h,f),d=new Ki(-1,1,1,-1,0,1),g=null,u=null,b=!1,m,v=null,_=[],x=!1;this.setSize=function(E,S){a.setSize(E,S),c!==null&&c.setSize(E,S),l!==null&&l.setSize(E,S);for(let y=0;y<_.length;y++){let w=_[y];w.setSize&&w.setSize(E,S)}},this.setEffects=function(E){_=E,x=_.length>0&&_[0].isRenderPass===!0;let S=a.width,y=a.height;_.length>0&&c===null&&(c=new $t(S,y,{type:nn,depthBuffer:!1,stencilBuffer:!1}),l=new $t(S,y,{type:nn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&_.some(L=>L.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&o===null&&(o=new ji(S,y),r===!0&&(o.format=$i,o.type=Qs)),a.dispose(),a.depthTexture=w?o:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let L=0;L<_.length;L++){let T=_[L];T.setSize&&T.setSize(S,y),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(o)}},this.begin=function(E,S){if(b||E.toneMapping===Ai&&_.length===0)return!1;if(v=S,S!==null){let y=S.width,w=S.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return x===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Ai,!0},this.hasRenderPass=function(){return x},this.end=function(E,S){E.toneMapping=m,b=!0;let y=a,w=c;for(let L=0;L<_.length;L++){let T=_[L];T.enabled!==!1&&(T.render(E,w,y,S),T.needsSwap!==!1&&(y=w,w=w===c?l:c))}if(g!==E.outputColorSpace||u!==E.toneMapping){g=E.outputColorSpace,u=E.toneMapping,f.defines={},ft.getTransfer(g)===yt&&(f.defines.SRGB_TRANSFER="");let L=Ev[u];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(v),E.render(p,d),v=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var yp=new Pn,Mp=new ji(1,1),Sp=new Ga(1),wp=new zs,Ep=new Hc,Tp=new Ha,ep=[],tp=[],np=new Float32Array(16),ip=new Float32Array(9),sp=new Float32Array(4);function Qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ep[s];if(r===void 0&&(r=new Float32Array(s),ep[s]=r),e!==0){n.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,i[a].toArray(r,c)}return r}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function n0(i,e){let t=tp[e];t===void 0&&(t=new Int32Array(e),tp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Av(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function Iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;sp.set(n),i.uniformMatrix2fv(this.addr,!1,sp),rn(t,n)}}function Lv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;ip.set(n),i.uniformMatrix3fv(this.addr,!1,ip),rn(t,n)}}function Dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;np.set(n),i.uniformMatrix4fv(this.addr,!1,np),rn(t,n)}}function Fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function Bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function i0(i){return i.version===0&&(i.compareFunction=Fh,i.needsUpdate=!0),i}function Gv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=i0(Mp):r=yp,t.setTexture2D(e||r,s)}function Vv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ep,s)}function Wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=i0(Sp):r=Tp,t.setTextureCube(e||r,s)}function qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wp,s)}function Xv(i){switch(i){case 5126:return Av;case 35664:return Rv;case 35665:return Cv;case 35666:return Pv;case 35674:return Iv;case 35675:return Lv;case 35676:return Dv;case 5124:case 35670:return Fv;case 35667:case 35671:return Nv;case 35668:case 35672:return Uv;case 35669:case 35673:return kv;case 5125:return Bv;case 36294:return Ov;case 36295:return zv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return qv}}function jv(i,e){i.uniform1fv(this.addr,e)}function Yv(i,e){let t=Qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Kv(i,e){let t=Qr(e,this.size,3);i.uniform3fv(this.addr,t)}function Jv(i,e){let t=Qr(e,this.size,4);i.uniform4fv(this.addr,t)}function Zv(i,e){let t=Qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $v(i,e){let t=Qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Qv(i,e){let t=Qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function e_(i,e){i.uniform1iv(this.addr,e)}function t_(i,e){i.uniform2iv(this.addr,e)}function n_(i,e){i.uniform3iv(this.addr,e)}function i_(i,e){i.uniform4iv(this.addr,e)}function s_(i,e){i.uniform1uiv(this.addr,e)}function r_(i,e){i.uniform2uiv(this.addr,e)}function a_(i,e){i.uniform3uiv(this.addr,e)}function o_(i,e){i.uniform4uiv(this.addr,e)}function c_(i,e,t){let n=this.cache,s=e.length,r=n0(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=i0(Mp):a=yp;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||a,r[c])}function l_(i,e,t){let n=this.cache,s=e.length,r=n0(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ep,r[a])}function h_(i,e,t){let n=this.cache,s=e.length,r=n0(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=i0(Sp):a=Tp;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||a,r[c])}function u_(i,e,t){let n=this.cache,s=e.length,r=n0(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wp,r[a])}function f_(i){switch(i){case 5126:return jv;case 35664:return Yv;case 35665:return Kv;case 35666:return Jv;case 35674:return Zv;case 35675:return $v;case 35676:return Qv;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return a_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}var $h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xv(t.type)}},Qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f_(t.type)}},eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(e,t[c.id],n)}}},Jh=/(\w+)(\])?(\[|\.)?/g;function rp(i,e){i.seq.push(e),i.map[e.id]=e}function d_(i,e,t){let n=i.name,s=n.length;for(Jh.lastIndex=0;;){let r=Jh.exec(n),a=Jh.lastIndex,c=r[1],l=r[2]==="]",o=r[3];if(l&&(c=c|0),o===void 0||o==="["&&a+2===s){rp(t,o===void 0?new $h(c,i,e):new Qh(c,i,e));break}else{let f=t.map[c];f===void 0&&(f=new eu(c),rp(t,f)),t=f}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=e.getActiveUniform(t,a),l=e.getUniformLocation(t,c.name);d_(c,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let c=t[r],l=n[c.id];l.needsUpdate!==!1&&c.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ap(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var p_=37297,m_=0;function g_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}var op=new it;function b_(i){ft._getMatrix(op,ft.workingColorSpace,i);let e=`mat3( ${op.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Da:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+g_(i.getShaderSource(e),c)}else return r}function x_(i,e){let t=b_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var v_={[lo]:"Linear",[ho]:"Reinhard",[uo]:"Cineon",[fo]:"ACESFilmic",[Zs]:"AgX",[mo]:"Neutral",[po]:"Custom"};function __(i,e){let t=v_[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ql=new W;function y_(){ft.getLuminanceCoefficients(Ql);let i=Ql.x.toFixed(4),e=Ql.y.toFixed(4),t=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function S_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function w_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:c}}return t}function To(i){return i!==""}function lp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function hp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(i){return i.replace(E_,T_)}function T_(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return tu(t)}var A_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function up(i){return i.replace(A_,R_)}function R_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var C_={[Ks]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};function P_(i){return C_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var I_={[Jr]:"ENVMAP_MODE_REFRACTION"};function L_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":I_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var D_={[fl]:"ENVMAP_BLENDING_MULTIPLY",[Ed]:"ENVMAP_BLENDING_MIX",[Td]:"ENVMAP_BLENDING_ADD"};function F_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":D_[i.combine]||"ENVMAP_BLENDING_NONE"}function N_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,c=t.fragmentShader,l=P_(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=L_(t),f=F_(t),p=M_(t),d=S_(r),g=s.createProgram(),u,b,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(To).join(`
`),u.length>0&&(u+=`
`),b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(To).join(`
`),b.length>0&&(b+=`
`)):(u=[fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),b=[fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?lt.tonemapping_pars_fragment:"",t.toneMapping!==Ai?__("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,x_("linearToOutputTexel",t.outputColorSpace),y_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(To).join(`
`)),a=tu(a),a=lp(a,t),a=hp(a,t),c=tu(c),c=lp(c,t),c=hp(c,t),a=up(a),c=up(c),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,u=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,b=["#define varying in",t.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let v=m+u+a,_=m+b+c,x=ap(s,s.VERTEX_SHADER,v),E=ap(s,s.FRAGMENT_SHADER,_);s.attachShader(g,x),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(T){if(i.debug.checkShaderErrors){let M=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(x)||"",C=s.getShaderInfoLog(E)||"",R=M.trim(),F=P.trim(),k=C.trim(),U=!0,O=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,E);else{let z=cp(s,x,"vertex"),V=cp(s,E,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+R+`
`+z+`
`+V)}else R!==""?Ze("WebGLProgram: Program Info Log:",R):(F===""||k==="")&&(O=!1);O&&(T.diagnostics={runnable:U,programLog:R,vertexShader:{log:F,prefix:u},fragmentShader:{log:k,prefix:b}})}s.deleteShader(x),s.deleteShader(E),y=new $r(s,g),w=w_(s,g)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,p_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=E,this}var U_=0,nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new iu(e),t.set(e,n)),n}},iu=class{constructor(e){this.id=U_++,this.code=e,this.usedTimes=0}};function k_(i){return i===Ri||i===yo||i===Mo}function B_(i,e,t,n,s,r){let a=new Or,c=new nu,l=new Set,o=[],h=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,w,L,T,M,P){let C=T.fog,R=M.geometry,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,U=e.get(y.envMap||F,k),O=p[y.type],z=n.precision;y.precision!==null&&(z=n.getMaxPrecision(y.precision),z!==y.precision&&Ze("WebGLProgram.getParameters:",y.precision,"not supported, using",z,"instead."));let V=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,X=V!==void 0?V.length:0,ee=0;R.morphAttributes.position!==void 0&&(ee=1),R.morphAttributes.normal!==void 0&&(ee=2),R.morphAttributes.color!==void 0&&(ee=3);let re,Z,ue,we;if(O){let Ge=Pi[O];re=Ge.vertexShader,Z=Ge.fragmentShader}else{re=y.vertexShader,Z=y.fragmentShader;let Ge=c.getVertexShaderStage(y),Ct=c.getFragmentShaderStage(y);c.update(y,Ge,Ct),ue=Ge.id,we=Ct.id}let Y=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),A=M.isInstancedMesh===!0,q=M.isBatchedMesh===!0,Q=!!y.map,de=!!y.matcap,_e=!!U,ie=_e&&U.isPMREMTexture===!0,be=!!y.aoMap,I=!!y.lightMap,ne=!!y.bumpMap&&y.wireframe===!1,ce=!!y.normalMap,G=!!y.displacementMap,j=!!y.emissiveMap,oe=!!y.metalnessMap,J=!!y.roughnessMap,te=y.anisotropy>0,H=y.clearcoat>0,xe=y.diffuseRoughness>0,ye=y.dispersion>0,Ae=y.retroreflectivity>0,ae=y.iridescence>0,Le=y.sheen>0,Ie=y.transmission>0,Ee=te&&!!y.anisotropyMap,N=H&&!!y.clearcoatMap,D=H&&!!y.clearcoatNormalMap,$=H&&!!y.clearcoatRoughnessMap,pe=xe&&!!y.diffuseRoughnessMap,le=ae&&!!y.iridescenceMap,ve=ae&&!!y.iridescenceThicknessMap,Re=Le&&!!y.sheenColorMap,fe=Le&&!!y.sheenRoughnessMap,Se=!!y.specularMap,De=!!y.specularColorMap,K=!!y.specularIntensityMap,Ce=Ie&&!!y.transmissionMap,Me=Ie&&!!y.thicknessMap,Ne=!!y.gradientMap,Fe=!!y.alphaMap,Ue=y.alphaTest>0,Ye=!!y.alphaHash,ct=!!y.extensions,ke=Ai;y.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ke=i.toneMapping);let Je=ie?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ot={shaderID:O,shaderType:y.type,shaderName:y.name,vertexShader:re,fragmentShader:Z,defines:y.defines,customVertexShaderID:ue,customFragmentShaderID:we,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:z,batching:q,batchingColor:q&&M._colorsTexture!==null,instancing:A,instancingColor:A&&M.instanceColor!==null,instancingMorph:A&&M.morphTexture!==null,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Q,matcap:de,envMap:_e,envMapMode:_e&&U.mapping,envMapPMREM:ie,envMapMaxLod:ie?Je.length-1:null,envMapSize:ie?Je[0].width:null,aoMap:be,lightMap:I,bumpMap:ne,normalMap:ce,displacementMap:G,emissiveMap:j,normalMapObjectSpace:ce&&y.normalMapType===Cd,normalMapTangentSpace:ce&&y.normalMapType===wo,packedNormalMap:ce&&y.normalMapType===wo&&k_(y.normalMap.format),metalnessMap:oe,roughnessMap:J,anisotropy:te,anisotropyMap:Ee,clearcoat:H,clearcoatMap:N,clearcoatNormalMap:D,clearcoatRoughnessMap:$,diffuseRoughness:xe,diffuseRoughnessMap:pe,dispersion:ye,retroreflection:Ae,iridescence:ae,iridescenceMap:le,iridescenceThicknessMap:ve,sheen:Le,sheenColorMap:Re,sheenRoughnessMap:fe,specularMap:Se,specularColorMap:De,specularIntensityMap:K,transmission:Ie,transmissionMap:Ce,thicknessMap:Me,gradientMap:Ne,opaque:y.transparent===!1&&y.blending===Kr&&y.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Ue,alphaHash:Ye,combine:y.combine,mapUv:Q&&d(y.map.channel),aoMapUv:be&&d(y.aoMap.channel),lightMapUv:I&&d(y.lightMap.channel),bumpMapUv:ne&&d(y.bumpMap.channel),normalMapUv:ce&&d(y.normalMap.channel),displacementMapUv:G&&d(y.displacementMap.channel),emissiveMapUv:j&&d(y.emissiveMap.channel),metalnessMapUv:oe&&d(y.metalnessMap.channel),roughnessMapUv:J&&d(y.roughnessMap.channel),anisotropyMapUv:Ee&&d(y.anisotropyMap.channel),clearcoatMapUv:N&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:D&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:fe&&d(y.sheenRoughnessMap.channel),specularMapUv:Se&&d(y.specularMap.channel),specularColorMapUv:De&&d(y.specularColorMap.channel),specularIntensityMapUv:K&&d(y.specularIntensityMap.channel),transmissionMapUv:Ce&&d(y.transmissionMap.channel),thicknessMapUv:Me&&d(y.thicknessMap.channel),alphaMapUv:Fe&&d(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ce||te),vertexNormals:!!R.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!R.attributes.uv&&(Q||Fe),fog:!!C,useFog:y.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||R.attributes.normal===void 0&&ce===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:he,skinning:M.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ee,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:P.filter(Ge=>Ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:Q&&y.map.isVideoTexture===!0&&ft.getTransfer(y.map.colorSpace)===yt,decodeVideoTextureEmissive:j&&y.emissiveMap.isVideoTexture===!0&&ft.getTransfer(y.emissiveMap.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Dn,flipSided:y.side===bn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ct&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&y.extensions.multiDraw===!0||q)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function u(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)w.push(L),w.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(b(w,y),m(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function b(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function m(y,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let w=p[y.type],L;if(w){let T=Pi[w];L=Qi.clone(T.uniforms)}else L=y.uniforms;return L}function _(y,w){let L=h.get(w);return L!==void 0?++L.usedTimes:(L=new N_(i,w,y,s),o.push(L),h.set(w,L)),L}function x(y){if(--y.usedTimes===0){let w=o.indexOf(y);o[w]=o[o.length-1],o.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){c.remove(y)}function S(){c.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:v,acquireProgram:_,releaseProgram:x,releaseShaderCache:E,programs:o,dispose:S}}function O_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,l){i.get(a)[c]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function z_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function dp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function c(p,d,g,u,b,m){let v=i[e];return v===void 0?(v={id:p.id,object:p,geometry:d,material:g,materialVariant:a(p),groupOrder:u,renderOrder:p.renderOrder,z:b,group:m},i[e]=v):(v.id=p.id,v.object=p,v.geometry=d,v.material=g,v.materialVariant=a(p),v.groupOrder=u,v.renderOrder=p.renderOrder,v.z=b,v.group=m),e++,v}function l(p,d,g,u,b,m,v){v.reversedDepth===!0&&(b=-b);let _=c(p,d,g,u,b,m);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function o(p,d,g,u,b,m){let v=c(p,d,g,u,b,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(p,d){t.length>1&&t.sort(p||z_),n.length>1&&n.sort(d||dp),s.length>1&&s.sort(d||dp)}function f(){for(let p=e,d=i.length;p<d;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:o,finish:f,sort:h}}function H_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new pp,i.set(n,[a])):s>=r.length?(a=new pp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function G_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new ze};break;case"SpotLight":t={position:new W,direction:new W,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function V_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var W_=0;function q_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function X_(i){let e=new G_,t=V_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new W);let s=new W,r=new et,a=new et;function c(o){let h=0,f=0,p=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,g=0,u=0,b=0,m=0,v=0,_=0,x=0,E=0,S=0,y=0,w=0,L=0,T=0;o.sort(q_);for(let P=0,C=o.length;P<C;P++){let R=o[P],F=R.color,k=R.intensity,U=R.distance,O=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ri?O=R.shadow.map.texture:O=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=F.r*k,f+=F.g*k,p+=F.b*k;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],k);T++}else if(R.isSunLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let V=R.shadow,X=t.get(R);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[g]=X,n.sunShadowMap[g]=O;let ee=V.getViewportCount();for(let re=0;re<ee;re++)n.sunShadowMatrix[u+re]=V.getMatrix(re),n.sunShadowCascade[u+re]=V._cascadeData[re];u+=ee,g++}n.sun[d]=z,d++}else if(R.isDirectionalLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let V=R.shadow,X=t.get(R);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,n.directionalShadow[b]=X,n.directionalShadowMap[b]=O,n.directionalShadowMatrix[b]=R.shadow.matrix,E++}n.directional[b]=z,b++}else if(R.isSpotLight){let z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(F).multiplyScalar(k),z.distance=U,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[v]=z;let V=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,V.updateMatrices(R),R.castShadow&&L++),n.spotLightMatrix[v]=V.matrix,R.castShadow){let X=t.get(R);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=O,y++}v++}else if(R.isRectAreaLight){let z=e.get(R);z.color.copy(F).multiplyScalar(k),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[_]=z,_++}else if(R.isPointLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let V=R.shadow,X=t.get(R);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,X.shadowCameraNear=V.camera.near,X.shadowCameraFar=V.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=R.shadow.matrix,S++}n.point[m]=z,m++}else if(R.isHemisphereLight){let z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(k),z.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[x]=z,x++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let M=n.hash;(M.sunLength!==d||M.directionalLength!==b||M.pointLength!==m||M.spotLength!==v||M.rectAreaLength!==_||M.hemiLength!==x||M.numSunShadows!==g||M.numDirectionalShadows!==E||M.numPointShadows!==S||M.numSpotShadows!==y||M.numSpotMaps!==w||M.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=b,n.spot.length=v,n.rectArea.length=_,n.point.length=m,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=u,n.sunShadowCascade.length=u,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-L,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=T,M.sunLength=d,M.directionalLength=b,M.pointLength=m,M.spotLength=v,M.rectAreaLength=_,M.hemiLength=x,M.numSunShadows=g,M.numDirectionalShadows=E,M.numPointShadows=S,M.numSpotShadows=y,M.numSpotMaps=w,M.numLightProbes=T,n.version=W_++)}function l(o,h){let f=0,p=0,d=0,g=0,u=0,b=0,m=h.matrixWorldInverse;for(let v=0,_=o.length;v<_;v++){let x=o[v];if(x.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(m),f++}else if(x.isDirectionalLight){let E=n.directional[p];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(x.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let E=n.rectArea[u];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),u++}else if(x.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let E=n.hemi[b];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(m),b++}}}return{setup:c,setupView:l,state:n}}function mp(i){let e=new X_(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function c(f){n.push(f)}function l(){e.setup(t),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function o(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:o,pushLight:a,pushShadow:c}}function j_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),c;return a===void 0?(c=new mp(i),e.set(s,[c])):r>=a.length?(c=new mp(i),a.push(c)):c=a[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var Y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K_=`uniform sampler2D shadow_pass;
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
}`,J_=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Z_=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],gp=new et,Eo=new W,Zh=new W;function $_(i,e,t){let n=new mi,s=new Pe,r=new Pe,a=new Lt,c=new _s,l=new Qc,o={},h=t.maxTextureSize,f={[ws]:bn,[bn]:ws,[Dn]:Dn},p=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Y_,fragmentShader:K_}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new nt;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let u=new wt(g,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ks;let m=this.type;this.render=function(S,y,w){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||S.length===0)return;this.type===ad&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ks);let L=i.getRenderTarget(),T=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ji),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let C=m!==this.type;C&&y.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(F=>F.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,F=S.length;R<F;R++){let k=S[R],U=k.shadow;if(U===void 0){Ze("WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let O=U.getFrameExtents();s.multiply(O),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,U.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=z,U.map===null||C===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Yr){if(k.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new $t(s.x,s.y,{format:Ri,type:nn,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),U.map.texture.name=k.name+".shadowMap",U.map.depthTexture=new ji(s.x,s.y,si),U.map.depthTexture.name=k.name+".shadowMapDepth",U.map.depthTexture.format=qi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Vt,U.map.depthTexture.magFilter=Vt}else k.isPointLight?(U.map=new Ao(s.x),U.map.depthTexture=new Ga(s.x,bi)):(U.map=new $t(s.x,s.y),U.map.depthTexture=new ji(s.x,s.y,bi)),U.map.depthTexture.name=k.name+".shadowMap",U.map.depthTexture.format=qi,this.type===Ks?(U.map.depthTexture.compareFunction=z?Dh:Lh,U.map.depthTexture.minFilter=Ft,U.map.depthTexture.magFilter=Ft):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Vt,U.map.depthTexture.magFilter=Vt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let V=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();k.isPointLight!==!0&&U.updateMatrices(k,w);let X=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:w.layers;for(let ee=0;ee<V;ee++){let re=U.getCamera(ee);if(k.isPointLight){let Z=U.camera,ue=U.matrix,we=k.distance||Z.far;we!==Z.far&&(Z.far=we,Z.updateProjectionMatrix()),Eo.setFromMatrixPosition(k.matrixWorld),Z.position.copy(Eo),Zh.copy(Z.position),Zh.add(J_[ee]),Z.up.copy(Z_[ee]),Z.lookAt(Zh),Z.updateMatrixWorld(),ue.makeTranslation(-Eo.x,-Eo.y,-Eo.z),gp.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(gp,Z.coordinateSystem,Z.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,ee),i.clear();else{ee===0&&(i.setRenderTarget(U.map),i.clear());let Z=U.getViewport(ee);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),P.viewport(a)}n=U.getFrustum(ee),x(y,w,re,k,X,this.type)}U.isPointLightShadow!==!0&&this.type===Yr&&v(U,w),U.needsUpdate=!1}m=this.type,b.needsUpdate=!1,i.setRenderTarget(L,T,M)};function v(S,y){let w=e.update(u);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new $t(s.x,s.y,{format:Ri,type:nn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(y,null,w,p,u,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(y,null,w,d,u,null)}function _(S,y,w,L){let T=null,M=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(M!==void 0)T=M;else if(T=w.isPointLight===!0?l:c,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let P=T.uuid,C=y.uuid,R=o[P];R===void 0&&(R={},o[P]=R);let F=R[C];F===void 0&&(F=T.clone(),R[C]=F,y.addEventListener("dispose",E)),T=F}if(T.visible=y.visible,T.wireframe=y.wireframe,L===Yr?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:f[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=i.properties.get(T);P.light=w}return T}function x(S,y,w,L,T,M){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Yr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let R=e.update(S),F=S.material;if(Array.isArray(F)){let k=R.groups;for(let U=0,O=k.length;U<O;U++){let z=k[U],V=F[z.materialIndex];if(V&&V.visible){let X=_(S,V,L,M);S.onBeforeShadow(i,S,y,w,R,X,z),i.renderBufferDirect(w,null,R,X,S,z),S.onAfterShadow(i,S,y,w,R,X,z)}}}else if(F.visible){let k=_(S,F,L,M);S.onBeforeShadow(i,S,y,w,R,k,null),i.renderBufferDirect(w,null,R,k,S,null),S.onAfterShadow(i,S,y,w,R,k,null)}}let C=S.children;for(let R=0,F=C.length;R<F;R++)x(C[R],y,w,L,T,M)}function E(S){S.target.removeEventListener("dispose",E);for(let w in o){let L=o[w],T=S.target.uuid;T in L&&(L[T].dispose(),delete L[T])}}}function Q_(i,e){function t(){let K=!1,Ce=new Lt,Me=null,Ne=new Lt(0,0,0,0);return{setMask:function(Fe){Me!==Fe&&!K&&(i.colorMask(Fe,Fe,Fe,Fe),Me=Fe)},setLocked:function(Fe){K=Fe},setClear:function(Fe,Ue,Ye,ct,ke){ke===!0&&(Fe*=ct,Ue*=ct,Ye*=ct),Ce.set(Fe,Ue,Ye,ct),Ne.equals(Ce)===!1&&(i.clearColor(Fe,Ue,Ye,ct),Ne.copy(Ce))},reset:function(){K=!1,Me=null,Ne.set(-1,0,0,0)}}}function n(){let K=!1,Ce=!1,Me=null,Ne=null,Fe=null;return{setReversed:function(Ue){if(Ce!==Ue){let Ye=e.get("EXT_clip_control");Ue?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),Ce=Ue;let ct=Fe;Fe=null,this.setClear(ct)}},getReversed:function(){return Ce},setTest:function(Ue){Ue?he(i.DEPTH_TEST):A(i.DEPTH_TEST)},setMask:function(Ue){Me!==Ue&&!K&&(i.depthMask(Ue),Me=Ue)},setFunc:function(Ue){if(Ce&&(Ue=zd[Ue]),Ne!==Ue){switch(Ue){case Pc:i.depthFunc(i.NEVER);break;case Ic:i.depthFunc(i.ALWAYS);break;case Lc:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case Dc:i.depthFunc(i.EQUAL);break;case Fc:i.depthFunc(i.GEQUAL);break;case Nc:i.depthFunc(i.GREATER);break;case Uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=Ue}},setLocked:function(Ue){K=Ue},setClear:function(Ue){Fe!==Ue&&(Fe=Ue,Ce&&(Ue=1-Ue),i.clearDepth(Ue))},reset:function(){K=!1,Me=null,Ne=null,Fe=null,Ce=!1}}}function s(){let K=!1,Ce=null,Me=null,Ne=null,Fe=null,Ue=null,Ye=null,ct=null,ke=null;return{setTest:function(Je){K||(Je?he(i.STENCIL_TEST):A(i.STENCIL_TEST))},setMask:function(Je){Ce!==Je&&!K&&(i.stencilMask(Je),Ce=Je)},setFunc:function(Je,ot,Ge){(Me!==Je||Ne!==ot||Fe!==Ge)&&(i.stencilFunc(Je,ot,Ge),Me=Je,Ne=ot,Fe=Ge)},setOp:function(Je,ot,Ge){(Ue!==Je||Ye!==ot||ct!==Ge)&&(i.stencilOp(Je,ot,Ge),Ue=Je,Ye=ot,ct=Ge)},setLocked:function(Je){K=Je},setClear:function(Je){ke!==Je&&(i.clearStencil(Je),ke=Je)},reset:function(){K=!1,Ce=null,Me=null,Ne=null,Fe=null,Ue=null,Ye=null,ct=null,ke=null}}}let r=new t,a=new n,c=new s,l={},o=new WeakMap,h={},f={},p={},d=new WeakMap,g=[],u=null,b=!1,m=null,v=null,_=null,x=null,E=null,S=null,y=null,w=new ze(0,0,0),L=0,T=!1,M=null,P=null,C=null,R=null,F=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,O=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=O>=1):z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=O>=2);let V=null,X={},ee=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),Z=new Lt().fromArray(ee),ue=new Lt().fromArray(re);function we(K,Ce,Me,Ne){let Fe=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(K,Ue),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<Me;Ye++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(Ce,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(Ce+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return Ue}let Y={};Y[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),he(i.DEPTH_TEST),a.setFunc(Dr),ne(!1),ce(_h),he(i.CULL_FACE),be(Ji);function he(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function A(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function q(K,Ce){return p[K]!==Ce?(i.bindFramebuffer(K,Ce),p[K]=Ce,K===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=Ce),K===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=Ce),!0):!1}function Q(K,Ce){let Me=g,Ne=!1;if(K){Me=d.get(Ce),Me===void 0&&(Me=[],d.set(Ce,Me));let Fe=K.textures;if(Me.length!==Fe.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,Ye=Fe.length;Ue<Ye;Ue++)Me[Ue]=i.COLOR_ATTACHMENT0+Ue;Me.length=Fe.length,Ne=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(Me)}function de(K){return u!==K?(i.useProgram(K),u=K,!0):!1}let _e={[Js]:i.FUNC_ADD,[cd]:i.FUNC_SUBTRACT,[ld]:i.FUNC_REVERSE_SUBTRACT};_e[hd]=i.MIN,_e[ud]=i.MAX;let ie={[fd]:i.ZERO,[dd]:i.ONE,[pd]:i.SRC_COLOR,[Sh]:i.SRC_ALPHA,[_d]:i.SRC_ALPHA_SATURATE,[xd]:i.DST_COLOR,[gd]:i.DST_ALPHA,[md]:i.ONE_MINUS_SRC_COLOR,[wh]:i.ONE_MINUS_SRC_ALPHA,[vd]:i.ONE_MINUS_DST_COLOR,[bd]:i.ONE_MINUS_DST_ALPHA,[yd]:i.CONSTANT_COLOR,[Md]:i.ONE_MINUS_CONSTANT_COLOR,[Sd]:i.CONSTANT_ALPHA,[wd]:i.ONE_MINUS_CONSTANT_ALPHA};function be(K,Ce,Me,Ne,Fe,Ue,Ye,ct,ke,Je){if(K===Ji){b===!0&&(A(i.BLEND),b=!1);return}if(b===!1&&(he(i.BLEND),b=!0),K!==od){if(K!==m||Je!==T){if((v!==Js||E!==Js)&&(i.blendEquation(i.FUNC_ADD),v=Js,E=Js),Je)switch(K){case Kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zi:i.blendFunc(i.ONE,i.ONE);break;case yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",K);break}else switch(K){case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yh:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",K);break}_=null,x=null,S=null,y=null,w.set(0,0,0),L=0,m=K,T=Je}return}Fe=Fe||Ce,Ue=Ue||Me,Ye=Ye||Ne,(Ce!==v||Fe!==E)&&(i.blendEquationSeparate(_e[Ce],_e[Fe]),v=Ce,E=Fe),(Me!==_||Ne!==x||Ue!==S||Ye!==y)&&(i.blendFuncSeparate(ie[Me],ie[Ne],ie[Ue],ie[Ye]),_=Me,x=Ne,S=Ue,y=Ye),(ct.equals(w)===!1||ke!==L)&&(i.blendColor(ct.r,ct.g,ct.b,ke),w.copy(ct),L=ke),m=K,T=!1}function I(K,Ce){K.side===Dn?A(i.CULL_FACE):he(i.CULL_FACE);let Me=K.side===bn;Ce&&(Me=!Me),ne(Me),K.blending===Kr&&K.transparent===!1?be(Ji):be(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),a.setFunc(K.depthFunc),a.setTest(K.depthTest),a.setMask(K.depthWrite),r.setMask(K.colorWrite);let Ne=K.stencilWrite;c.setTest(Ne),Ne&&(c.setMask(K.stencilWriteMask),c.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),c.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),j(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):A(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(K){M!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),M=K)}function ce(K){K!==sd?(he(i.CULL_FACE),K!==P&&(K===_h?i.cullFace(i.BACK):K===rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):A(i.CULL_FACE),P=K}function G(K){K!==C&&(U&&i.lineWidth(K),C=K)}function j(K,Ce,Me){K?(he(i.POLYGON_OFFSET_FILL),(R!==Ce||F!==Me)&&(R=Ce,F=Me,a.getReversed()&&(Ce=-Ce,Me=-Me),i.polygonOffset(Ce,Me))):A(i.POLYGON_OFFSET_FILL)}function oe(K){K?he(i.SCISSOR_TEST):A(i.SCISSOR_TEST)}function J(K){K===void 0&&(K=i.TEXTURE0+k-1),V!==K&&(i.activeTexture(K),V=K)}function te(K,Ce,Me){Me===void 0&&(V===null?Me=i.TEXTURE0+k-1:Me=V);let Ne=X[Me];Ne===void 0&&(Ne={type:void 0,texture:void 0},X[Me]=Ne),(Ne.type!==K||Ne.texture!==Ce)&&(V!==Me&&(i.activeTexture(Me),V=Me),i.bindTexture(K,Ce||Y[K]),Ne.type=K,Ne.texture=Ce)}function H(){let K=X[V];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function xe(){try{i.compressedTexImage2D(...arguments)}catch(K){Qe("WebGLState:",K)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(K){Qe("WebGLState:",K)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(K){Qe("WebGLState:",K)}}function ae(){try{i.texSubImage3D(...arguments)}catch(K){Qe("WebGLState:",K)}}function Le(){try{i.compressedTexSubImage2D(...arguments)}catch(K){Qe("WebGLState:",K)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(K){Qe("WebGLState:",K)}}function Ee(){try{i.texStorage2D(...arguments)}catch(K){Qe("WebGLState:",K)}}function N(){try{i.texStorage3D(...arguments)}catch(K){Qe("WebGLState:",K)}}function D(){try{i.texImage2D(...arguments)}catch(K){Qe("WebGLState:",K)}}function $(){try{i.texImage3D(...arguments)}catch(K){Qe("WebGLState:",K)}}function pe(K){return f[K]!==void 0?f[K]:i.getParameter(K)}function le(K,Ce){f[K]!==Ce&&(i.pixelStorei(K,Ce),f[K]=Ce)}function ve(K){Z.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),Z.copy(K))}function Re(K){ue.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),ue.copy(K))}function fe(K,Ce){let Me=o.get(Ce);Me===void 0&&(Me=new WeakMap,o.set(Ce,Me));let Ne=Me.get(K);Ne===void 0&&(Ne=i.getUniformBlockIndex(Ce,K.name),i.uniformBlockBinding(Ce,Ne,Ne),Me.set(K,Ne))}function Se(K,Ce,Me){let Fe=o.get(Ce).get(K);l[Fe]!==Me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Fe,Me),l[Fe]=Me)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},V=null,X={},p={},l={},d=new WeakMap,g=[],u=null,b=!1,m=null,v=null,_=null,x=null,E=null,S=null,y=null,w=new ze(0,0,0),L=0,T=!1,M=null,P=null,C=null,R=null,F=null,Z.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:he,disable:A,bindFramebuffer:q,drawBuffers:Q,useProgram:de,setBlending:be,setMaterial:I,setFlipSided:ne,setCullFace:ce,setLineWidth:G,setPolygonOffset:j,setScissorTest:oe,activeTexture:J,bindTexture:te,unbindTexture:H,compressedTexImage2D:xe,compressedTexImage3D:ye,texImage2D:D,texImage3D:$,pixelStorei:le,getParameter:pe,updateUBOMapping:fe,uniformBlockBinding:Se,texStorage2D:Ee,texStorage3D:N,texSubImage2D:Ae,texSubImage3D:ae,compressedTexSubImage2D:Le,compressedTexSubImage3D:Ie,scissor:ve,viewport:Re,reset:De}}function ey(i,e,t,n,s,r,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new Pe,h=new WeakMap,f=new Set,p,d=new WeakMap,g=new Set,u=new FinalizationRegistry(N=>g.delete(N)),b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,D){return b?new OffscreenCanvas(N,D):Nr("canvas")}function v(N,D,$){let pe=1,le=Ee(N);if((le.width>$||le.height>$)&&(pe=$/Math.max(le.width,le.height)),pe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ve=Math.floor(pe*le.width),Re=Math.floor(pe*le.height);p===void 0&&(p=m(ve,Re));let fe=D?m(ve,Re):p;return fe.width=ve,fe.height=Re,fe.getContext("2d").drawImage(N,0,0,ve,Re),Ze("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ve+"x"+Re+")."),fe}else return"data"in N&&Ze("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),N;return N}function _(N){return N.generateMipmaps}function x(N){i.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(N,D,$,pe,le,ve=!1){if(N!==null){if(i[N]!==void 0)return i[N];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Re;pe&&(Re=e.get("EXT_texture_norm16"),Re||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=D;if(D===i.RED&&($===i.FLOAT&&(fe=i.R32F),$===i.HALF_FLOAT&&(fe=i.R16F),$===i.UNSIGNED_BYTE&&(fe=i.R8),$===i.UNSIGNED_SHORT&&Re&&(fe=Re.R16_EXT),$===i.SHORT&&Re&&(fe=Re.R16_SNORM_EXT)),D===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(fe=i.R8UI),$===i.UNSIGNED_SHORT&&(fe=i.R16UI),$===i.UNSIGNED_INT&&(fe=i.R32UI),$===i.BYTE&&(fe=i.R8I),$===i.SHORT&&(fe=i.R16I),$===i.INT&&(fe=i.R32I)),D===i.RG&&($===i.FLOAT&&(fe=i.RG32F),$===i.HALF_FLOAT&&(fe=i.RG16F),$===i.UNSIGNED_BYTE&&(fe=i.RG8),$===i.UNSIGNED_SHORT&&Re&&(fe=Re.RG16_EXT),$===i.SHORT&&Re&&(fe=Re.RG16_SNORM_EXT)),D===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(fe=i.RG8UI),$===i.UNSIGNED_SHORT&&(fe=i.RG16UI),$===i.UNSIGNED_INT&&(fe=i.RG32UI),$===i.BYTE&&(fe=i.RG8I),$===i.SHORT&&(fe=i.RG16I),$===i.INT&&(fe=i.RG32I)),D===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(fe=i.RGB8UI),$===i.UNSIGNED_SHORT&&(fe=i.RGB16UI),$===i.UNSIGNED_INT&&(fe=i.RGB32UI),$===i.BYTE&&(fe=i.RGB8I),$===i.SHORT&&(fe=i.RGB16I),$===i.INT&&(fe=i.RGB32I)),D===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(fe=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(fe=i.RGBA16UI),$===i.UNSIGNED_INT&&(fe=i.RGBA32UI),$===i.BYTE&&(fe=i.RGBA8I),$===i.SHORT&&(fe=i.RGBA16I),$===i.INT&&(fe=i.RGBA32I)),D===i.RGB&&($===i.UNSIGNED_SHORT&&Re&&(fe=Re.RGB16_EXT),$===i.SHORT&&Re&&(fe=Re.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(fe=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(fe=i.R11F_G11F_B10F)),D===i.RGBA){let Se=ve?Da:ft.getTransfer(le);$===i.FLOAT&&(fe=i.RGBA32F),$===i.HALF_FLOAT&&(fe=i.RGBA16F),$===i.UNSIGNED_BYTE&&(fe=Se===yt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Re&&(fe=Re.RGBA16_EXT),$===i.SHORT&&Re&&(fe=Re.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function y(N,D){let $;return N?D===null||D===bi||D===Qs?$=i.DEPTH24_STENCIL8:D===si?$=i.DEPTH32F_STENCIL8:D===Zr&&($=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===bi||D===Qs?$=i.DEPTH_COMPONENT24:D===si?$=i.DEPTH_COMPONENT32F:D===Zr&&($=i.DEPTH_COMPONENT16),$}function w(N,D){return _(N)===!0||N.isFramebufferTexture&&N.minFilter!==Vt&&N.minFilter!==Ft?Math.log2(Math.max(D.width,D.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?D.mipmaps.length:1}function L(N){let D=new WeakRef(N);n.get(N).__ref=D,g.add(D),u.register(N,D,D)}function T(N){let D=n.get(N).__ref;D!==void 0&&(g.delete(D),u.unregister(D))}function M(N){C(N.target)}function P(N){R(N.target)}function C(N){N.removeEventListener("dispose",M),T(N),k(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&f.delete(N)}function R(N){N.removeEventListener("dispose",P),T(N),O(N)}function F(){for(let N of g){let D=N.deref();D!==void 0&&(D.isRenderTarget===!0?R(D):C(D))}g.clear(),f.clear()}function k(N){let D=n.get(N);if(D.__webglInit===void 0)return;let $=N.source,pe=d.get($);if(pe){let le=pe[D.__cacheKey];le.usedTimes--,le.usedTimes===0&&U(N),Object.keys(pe).length===0&&d.delete($)}n.remove(N)}function U(N){let D=n.get(N);i.deleteTexture(D.__webglTexture);let $=N.source,pe=d.get($);delete pe[D.__cacheKey],a.memory.textures--}function O(N){let D=n.get(N);D.__depthDisposeCallback&&D.__depthDisposeCallback();let $=N.depthTexture;if($&&$.renderTarget===N&&C($),N.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(D.__webglFramebuffer[le]))for(let ve=0;ve<D.__webglFramebuffer[le].length;ve++)i.deleteFramebuffer(D.__webglFramebuffer[le][ve]);else i.deleteFramebuffer(D.__webglFramebuffer[le]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[le])}else{if(Array.isArray(D.__webglFramebuffer))for(let le=0;le<D.__webglFramebuffer.length;le++)i.deleteFramebuffer(D.__webglFramebuffer[le]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let le=0;le<D.__webglColorRenderbuffer.length;le++)D.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[le]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let pe=N.textures;for(let le=0,ve=pe.length;le<ve;le++){let Re=n.get(pe[le]);Re.__webglTexture&&(i.deleteTexture(Re.__webglTexture),a.memory.textures--),n.remove(pe[le])}n.remove(N)}let z=0;function V(){z=0}function X(){return z}function ee(N){z=N}function re(){let N=z;return N>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,N}function Z(N){let D=[];return D.push(N.wrapS),D.push(N.wrapT),D.push(N.wrapR||0),D.push(N.magFilter),D.push(N.minFilter),D.push(N.anisotropy),D.push(N.internalFormat),D.push(N.format),D.push(N.type),D.push(N.generateMipmaps),D.push(N.mipmapsAutoUpdate),D.push(N.premultiplyAlpha),D.push(N.flipY),D.push(N.unpackAlignment),D.push(N.colorSpace),D.join()}function ue(N,D){let $=n.get(N);if(N.isVideoTexture&&Le(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){let pe=N.image;if(pe===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{I($,N,D);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+D)}function we(N,D){let $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){I($,N,D);return}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+D)}function Y(N,D){let $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){I($,N,D);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+D)}function he(N,D){let $=n.get(N);if(N.version>0&&$.__version!==N.version){ne($,N,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+D)}let A={[ms]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[kc]:i.MIRRORED_REPEAT},q={[Vt]:i.NEAREST,[Ad]:i.NEAREST_MIPMAP_NEAREST,[go]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[ml]:i.LINEAR_MIPMAP_NEAREST,[Tn]:i.LINEAR_MIPMAP_LINEAR},Q={[Id]:i.NEVER,[Fh]:i.ALWAYS,[Ld]:i.LESS,[Lh]:i.LEQUAL,[Dd]:i.EQUAL,[Dh]:i.GEQUAL,[Fd]:i.GREATER,[Nd]:i.NOTEQUAL};function de(N,D){if(D.type===si&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===Ft||D.magFilter===ml||D.magFilter===go||D.magFilter===Tn||D.minFilter===Ft||D.minFilter===ml||D.minFilter===go||D.minFilter===Tn)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,A[D.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,A[D.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,A[D.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,q[D.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,q[D.minFilter]),D.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Q[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Vt||D.minFilter!==go&&D.minFilter!==Tn||D.type===si&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function _e(N,D){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,D.addEventListener("dispose",M),L(D));let pe=D.source,le=d.get(pe);le===void 0&&(le={},d.set(pe,le));let ve=Z(D);if(ve!==N.__cacheKey){le[ve]===void 0&&(le[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),le[ve].usedTimes++;let Re=le[N.__cacheKey];Re!==void 0&&(le[N.__cacheKey].usedTimes--,Re.usedTimes===0&&U(D)),N.__cacheKey=ve,N.__webglTexture=le[ve].texture}return $}function ie(N,D,$){return Math.floor(Math.floor(N/$)/D)}function be(N,D,$,pe){let ve=N.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,$,pe,D.data);else{ve.sort((K,Ce)=>K.start-Ce.start);let Re=0;for(let K=1;K<ve.length;K++){let Ce=ve[Re],Me=ve[K],Ne=Ce.start+Ce.count,Fe=ie(Me.start,D.width,4),Ue=ie(Ce.start,D.width,4);Me.start<=Ne+1&&Fe===Ue&&ie(Me.start+Me.count-1,D.width,4)===Fe?Ce.count=Math.max(Ce.count,Me.start+Me.count-Ce.start):(++Re,ve[Re]=Me)}ve.length=Re+1;let fe=t.getParameter(i.UNPACK_ROW_LENGTH),Se=t.getParameter(i.UNPACK_SKIP_PIXELS),De=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let K=0,Ce=ve.length;K<Ce;K++){let Me=ve[K],Ne=Math.floor(Me.start/4),Fe=Math.ceil(Me.count/4),Ue=Ne%D.width,Ye=Math.floor(Ne/D.width),ct=Fe,ke=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,Ue,Ye,ct,ke,$,pe,D.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,fe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function I(N,D,$){let pe=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(pe=i.TEXTURE_3D);let le=_e(N,D),ve=D.source;t.bindTexture(pe,N.__webglTexture,i.TEXTURE0+$);let Re=n.get(ve);if(ve.version!==Re.__version||le===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let ke=ft.getPrimaries(ft.workingColorSpace),Je=D.colorSpace===Hn?null:ft.getPrimaries(D.colorSpace),ot=D.colorSpace===Hn||ke===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment);let Se=v(D.image,!1,s.maxTextureSize);Se=Ie(D,Se);let De=r.convert(D.format,D.colorSpace),K=r.convert(D.type),Ce=S(D.internalFormat,De,K,D.normalized,D.colorSpace,D.isVideoTexture);de(pe,D);let Me,Ne=D.mipmaps,Fe=D.isVideoTexture!==!0,Ue=Re.__version===void 0||le===!0,Ye=ve.dataReady,ct=w(D,Se);if(D.isDepthTexture)Ce=y(D.format===$i,D.type),Ue&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,Ce,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,Ce,Se.width,Se.height,0,De,K,null));else if(D.isDataTexture)if(Ne.length>0){Fe&&Ue&&t.texStorage2D(i.TEXTURE_2D,ct,Ce,Ne[0].width,Ne[0].height);for(let ke=0,Je=Ne.length;ke<Je;ke++)Me=Ne[ke],Fe?Ye&&t.texSubImage2D(i.TEXTURE_2D,ke,0,0,Me.width,Me.height,De,K,Me.data):t.texImage2D(i.TEXTURE_2D,ke,Ce,Me.width,Me.height,0,De,K,Me.data);D.generateMipmaps=!1}else Fe?(Ue&&t.texStorage2D(i.TEXTURE_2D,ct,Ce,Se.width,Se.height),Ye&&be(D,Se,De,K)):t.texImage2D(i.TEXTURE_2D,0,Ce,Se.width,Se.height,0,De,K,Se.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Fe&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Ce,Ne[0].width,Ne[0].height,Se.depth);for(let ke=0,Je=Ne.length;ke<Je;ke++)if(Me=Ne[ke],D.format!==Zt)if(De!==null)if(Fe){if(Ye)if(D.layerUpdates.size>0){let ot=Wh(Me.width,Me.height,D.format,D.type);for(let Ge of D.layerUpdates){let Ct=Me.data.subarray(Ge*ot/Me.data.BYTES_PER_ELEMENT,(Ge+1)*ot/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ke,0,0,Ge,Me.width,Me.height,1,De,Ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ke,0,0,0,Me.width,Me.height,Se.depth,De,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ke,Ce,Me.width,Me.height,Se.depth,0,Me.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ke,0,0,0,Me.width,Me.height,Se.depth,De,K,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ke,Ce,Me.width,Me.height,Se.depth,0,De,K,Me.data);D.layerUpdates.size>0&&D.clearLayerUpdates()}else{Fe&&Ue&&t.texStorage2D(i.TEXTURE_2D,ct,Ce,Ne[0].width,Ne[0].height);for(let ke=0,Je=Ne.length;ke<Je;ke++)Me=Ne[ke],D.format!==Zt?De!==null?Fe?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,ke,0,0,Me.width,Me.height,De,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,ke,Ce,Me.width,Me.height,0,Me.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?Ye&&t.texSubImage2D(i.TEXTURE_2D,ke,0,0,Me.width,Me.height,De,K,Me.data):t.texImage2D(i.TEXTURE_2D,ke,Ce,Me.width,Me.height,0,De,K,Me.data)}else if(D.isDataArrayTexture)if(Fe){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Ce,Se.width,Se.height,Se.depth),Ye)if(D.layerUpdates.size>0){let ke=Wh(Se.width,Se.height,D.format,D.type);for(let Je of D.layerUpdates){let ot=Se.data.subarray(Je*ke/Se.data.BYTES_PER_ELEMENT,(Je+1)*ke/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,Se.width,Se.height,1,De,K,ot)}D.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,De,K,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,Se.width,Se.height,Se.depth,0,De,K,Se.data);else if(D.isData3DTexture)Fe?(Ue&&t.texStorage3D(i.TEXTURE_3D,ct,Ce,Se.width,Se.height,Se.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,De,K,Se.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,Se.width,Se.height,Se.depth,0,De,K,Se.data);else if(D.isFramebufferTexture){if(Ue)if(Fe)t.texStorage2D(i.TEXTURE_2D,ct,Ce,Se.width,Se.height);else{let ke=Se.width,Je=Se.height;for(let ot=0;ot<ct;ot++)t.texImage2D(i.TEXTURE_2D,ot,Ce,ke,Je,0,De,K,null),ke>>=1,Je>>=1}}else if(D.isHTMLTexture){if("texElementImage2D"in i){let ke=i.canvas;if(ke.hasAttribute("layoutsubtree")||ke.setAttribute("layoutsubtree","true"),Se.parentNode!==ke){ke.appendChild(Se),f.add(D),ke.onpaint=Je=>{let ot=Je.changedElements;for(let Ge of f)ot.includes(Ge.image)&&(Ge.needsUpdate=!0)},ke.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Se);else{let ot=i.RGBA,Ge=i.RGBA,Ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ot,Ge,Ct,Se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Fe&&Ue){let ke=Ee(Ne[0]);t.texStorage2D(i.TEXTURE_2D,ct,Ce,ke.width,ke.height)}for(let ke=0,Je=Ne.length;ke<Je;ke++)Me=Ne[ke],Fe?Ye&&t.texSubImage2D(i.TEXTURE_2D,ke,0,0,De,K,Me):t.texImage2D(i.TEXTURE_2D,ke,Ce,De,K,Me);D.generateMipmaps=!1}else if(Fe){if(Ue){let ke=Ee(Se);t.texStorage2D(i.TEXTURE_2D,ct,Ce,ke.width,ke.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,K,Se)}else t.texImage2D(i.TEXTURE_2D,0,Ce,De,K,Se);_(D)&&D.mipmapsAutoUpdate===!0&&x(pe),Re.__version=ve.version,D.onUpdate&&D.onUpdate(D)}N.__version=D.version}function ne(N,D,$){if(D.image.length!==6)return;let pe=_e(N,D),le=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+$);let ve=n.get(le);if(le.version!==ve.__version||pe===!0){t.activeTexture(i.TEXTURE0+$);let Re=ft.getPrimaries(ft.workingColorSpace),fe=D.colorSpace===Hn?null:ft.getPrimaries(D.colorSpace),Se=D.colorSpace===Hn||Re===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let De=D.isCompressedTexture||D.image[0].isCompressedTexture,K=D.image[0]&&D.image[0].isDataTexture,Ce=[];for(let Ge=0;Ge<6;Ge++)!De&&!K?Ce[Ge]=v(D.image[Ge],!0,s.maxCubemapSize):Ce[Ge]=K?D.image[Ge].image:D.image[Ge],Ce[Ge]=Ie(D,Ce[Ge]);let Me=Ce[0],Ne=r.convert(D.format,D.colorSpace),Fe=r.convert(D.type),Ue=S(D.internalFormat,Ne,Fe,D.normalized,D.colorSpace),Ye=D.isVideoTexture!==!0,ct=ve.__version===void 0||pe===!0,ke=le.dataReady,Je=w(D,Me);de(i.TEXTURE_CUBE_MAP,D);let ot;if(D.isDepthTexture){if(Ue=y(D.format===$i,D.type),ct)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ue,Me.width,Me.height);else for(let Ge=0;Ge<6;Ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ue,Me.width,Me.height,0,Ne,Fe,null)}else if(De){Ye&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Ue,Me.width,Me.height);for(let Ge=0;Ge<6;Ge++){ot=Ce[Ge].mipmaps;for(let Ct=0;Ct<ot.length;Ct++){let on=ot[Ct];D.format!==Zt?Ne!==null?Ye?ke&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ct,0,0,on.width,on.height,Ne,on.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ct,Ue,on.width,on.height,0,on.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ct,0,0,on.width,on.height,Ne,Fe,on.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ct,Ue,on.width,on.height,0,Ne,Fe,on.data)}}}else{if(ot=D.mipmaps,Ye&&ct){ot.length>0&&Je++;let Ge=Ee(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Ue,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(K){Ye?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,Ce[Ge].width,Ce[Ge].height,Ne,Fe,Ce[Ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ue,Ce[Ge].width,Ce[Ge].height,0,Ne,Fe,Ce[Ge].data);for(let Ct=0;Ct<ot.length;Ct++){let as=ot[Ct].image[Ge].image;Ye?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ct+1,0,0,as.width,as.height,Ne,Fe,as.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ct+1,Ue,as.width,as.height,0,Ne,Fe,as.data)}}else{Ye?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,Ne,Fe,Ce[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ue,Ne,Fe,Ce[Ge]);for(let Ct=0;Ct<ot.length;Ct++){let on=ot[Ct];Ye?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ct+1,0,0,Ne,Fe,on.image[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Ct+1,Ue,Ne,Fe,on.image[Ge])}}}_(D)&&D.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ve.__version=le.version,D.onUpdate&&D.onUpdate(D)}N.__version=D.version}function ce(N,D,$,pe,le,ve){let Re=r.convert($.format,$.colorSpace),fe=r.convert($.type),Se=S($.internalFormat,Re,fe,$.normalized,$.colorSpace),De=n.get(D),K=n.get($);if(K.__renderTarget=D,!De.__hasExternalTextures){let Ce=Math.max(1,D.width>>ve),Me=Math.max(1,D.height>>ve);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ve,Se,Ce,Me,D.depth,0,Re,fe,null):t.texImage2D(le,ve,Se,Ce,Me,0,Re,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ae(D)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,le,K.__webglTexture,0,Ae(D)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,le,K.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function G(N,D,$){if(i.bindRenderbuffer(i.RENDERBUFFER,N),D.depthBuffer){let pe=D.depthTexture,le=pe&&pe.isDepthTexture?pe.type:null,ve=y(D.stencilBuffer,le),Re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ae(D)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(D),ve,D.width,D.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(D),ve,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,ve,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,N)}else{let pe=D.textures;for(let le=0;le<pe.length;le++){let ve=pe[le],Re=r.convert(ve.format,ve.colorSpace),fe=r.convert(ve.type),Se=S(ve.internalFormat,Re,fe,ve.normalized,ve.colorSpace);ae(D)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(D),Se,D.width,D.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(D),Se,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Se,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function j(N,D,$){let pe=D.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(D.depthTexture);le.__renderTarget=D;let ve=pe?D.depthTexture.image[0]:D.depthTexture.image;(!le.__webglTexture||ve.width!==D.width||ve.height!==D.height)&&(ve.width=D.width,ve.height=D.height,D.depthTexture.needsUpdate=!0),pe?he(D.depthTexture,0):ue(D.depthTexture,0);let Re=le.__webglTexture,fe=Ae(D),Se=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,De=D.depthTexture.format===$i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(D.depthTexture.format===qi)ae(D)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,Se,Re,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,De,Se,Re,0);else if(D.depthTexture.format===$i)ae(D)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,Se,Re,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,De,Se,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(N){let D=n.get(N),$=N.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==N.depthTexture){let pe=N.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),pe){let le=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,pe.removeEventListener("dispose",le)};pe.addEventListener("dispose",le),D.__depthDisposeCallback=le}D.__boundDepthTexture=pe}if(N.depthTexture&&!D.__autoAllocateDepthBuffer)if($)for(let pe=0;pe<6;pe++)j(D.__webglFramebuffer[pe],N,pe);else N.texture.mipmaps.length>0?j(D.__webglFramebuffer[0],N,0):j(D.__webglFramebuffer,N,0);else if($){D.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[pe]),D.__webglDepthbuffer[pe]===void 0)D.__webglDepthbuffer[pe]=i.createRenderbuffer(),G(D.__webglDepthbuffer[pe],N,!1);else{let le=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=D.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ve)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),G(D.__webglDepthbuffer,N,!1);else{let le=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(N,D,$){let pe=n.get(N);D!==void 0&&ce(pe.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&oe(N)}function te(N){let D=N.texture,$=n.get(N),pe=n.get(D);N.addEventListener("dispose",P),L(N);let le=N.textures,ve=N.isWebGLCubeRenderTarget===!0,Re=le.length>1;if(Re||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=D.version,a.memory.textures++),ve){$.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(D.mipmaps.length>0){$.__webglFramebuffer[fe]=[];for(let Se=0;Se<D.mipmaps.length;Se++)$.__webglFramebuffer[fe][Se]=i.createFramebuffer()}else $.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(D.mipmaps.length>0){$.__webglFramebuffer=[];for(let fe=0;fe<D.mipmaps.length;fe++)$.__webglFramebuffer[fe]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Re)for(let fe=0,Se=le.length;fe<Se;fe++){let De=n.get(le[fe]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&ae(N)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let fe=0;fe<le.length;fe++){let Se=le[fe];$.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[fe]);let De=r.convert(Se.format,Se.colorSpace),K=r.convert(Se.type),Ce=S(Se.internalFormat,De,K,Se.normalized,Se.colorSpace,N.isXRRenderTarget===!0),Me=Ae(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,Ce,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,$.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),G($.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),de(i.TEXTURE_CUBE_MAP,D);for(let fe=0;fe<6;fe++)if(D.mipmaps.length>0)for(let Se=0;Se<D.mipmaps.length;Se++)ce($.__webglFramebuffer[fe][Se],N,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Se);else ce($.__webglFramebuffer[fe],N,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);_(D)?x(i.TEXTURE_CUBE_MAP):D.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let fe=0,Se=le.length;fe<Se;fe++){let De=le[fe],K=n.get(De),Ce=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ce=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,K.__webglTexture),de(Ce,De),ce($.__webglFramebuffer,N,De,i.COLOR_ATTACHMENT0+fe,Ce,0),_(De)&&x(Ce)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(fe=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,pe.__webglTexture),de(fe,D),D.mipmaps.length>0)for(let Se=0;Se<D.mipmaps.length;Se++)ce($.__webglFramebuffer[Se],N,D,i.COLOR_ATTACHMENT0,fe,Se);else ce($.__webglFramebuffer,N,D,i.COLOR_ATTACHMENT0,fe,0);_(D)?x(fe):D.mipmaps.length>0&&i.texParameteri(fe,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&oe(N)}function H(N){let D=N.textures;for(let $=0,pe=D.length;$<pe;$++){let le=D[$];if(_(le)&&le.mipmapsAutoUpdate===!0){let ve=E(N),Re=n.get(le).__webglTexture;t.bindTexture(ve,Re),x(ve),t.unbindTexture()}}}let xe=[];function ye(N){if(N.samples>0){if(ae(N)===!1){let D=N.textures,$=N.width,pe=N.height,le=i.COLOR_BUFFER_BIT,ve=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(N),fe=D.length>1;if(fe)for(let De=0;De<D.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let De=0;De<D.length;De++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[De]);let K=n.get(D[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,$,pe,0,0,$,pe,le,i.NEAREST),l===!0&&(xe.length=0,xe.push(i.COLOR_ATTACHMENT0+De),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&xe.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let De=0;De<D.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Re.__webglColorRenderbuffer[De]);let K=n.get(D[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,K,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let D=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function Ae(N){return Math.min(s.maxSamples,N.samples)}function ae(N){let D=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Le(N){let D=a.render.frame;h.get(N)!==D&&(h.set(N,D),N.update())}function Ie(N,D){let $=N.colorSpace,pe=N.format,le=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==La&&$!==Hn&&(ft.getTransfer($)===yt?(pe!==Zt||le!==zn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",$)),D}function Ee(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(o.width=N.naturalWidth||N.width,o.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(o.width=N.displayWidth,o.height=N.displayHeight):(o.width=N.width,o.height=N.height),o}this.allocateTextureUnit=re,this.resetTextureUnits=V,this.getTextureUnits=X,this.setTextureUnits=ee,this.setTexture2D=ue,this.setTexture2DArray=we,this.setTexture3D=Y,this.setTextureCube=he,this.rebindTextures=J,this.setupRenderTarget=te,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ae,this.dispose=F}function ty(i,e){function t(n,s=Hn){let r,a=ft.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Th)return i.BYTE;if(n===Ah)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===Ih)return i.RGB;if(n===Zt)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===er)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===Ri)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===bo||n===xo||n===vo||n===_o)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ml||n===Sl||n===wl||n===El)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===yo||n===Il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tl||n===Al)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cl)return r.COMPRESSED_R11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yo)return r.COMPRESSED_RG11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ll||n===Dl||n===Fl||n===Nl||n===Ul||n===kl||n===Bl||n===Ol||n===zl||n===Hl||n===Gl||n===Vl||n===Wl||n===ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xl||n===jl||n===Yl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xl)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kl||n===Jl||n===Mo||n===Zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iy=`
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

}`,su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jt({vertexShader:ny,fragmentShader:iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ru=class extends di{constructor(e,t){super();let n=this,s=null,r=1,a=null,c="local-floor",l=1,o=null,h=null,f=null,p=null,d=null,g=null,u=typeof XRWebGLBinding<"u",b=new su,m={},v=t.getContextAttributes(),_=null,x=null,E=[],S=[],y=new Pe,w=null,L=null,T=new Cn;T.viewport=new Lt;let M=new Cn;M.viewport=new Lt;let P=[T,M],C=new hl,R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ue=E[Z];return ue===void 0&&(ue=new zr,E[Z]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(Z){let ue=E[Z];return ue===void 0&&(ue=new zr,E[Z]=ue),ue.getGripSpace()},this.getHand=function(Z){let ue=E[Z];return ue===void 0&&(ue=new zr,E[Z]=ue),ue.getHandSpace()};function k(Z){let ue=S.indexOf(Z.inputSource);if(ue===-1)return;let we=E[ue];we!==void 0&&(we.update(Z.inputSource,Z.frame,o||a),we.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",O);for(let Z=0;Z<E.length;Z++){let ue=S[Z];ue!==null&&(S[Z]=null,E[Z].disconnect(ue))}R=null,F=null,b.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(_),d=null,p=null,f=null,s=null,x=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),L!==null){let Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){c=Z,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(Z){o=Z},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&u&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",U),s.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),u&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Y=null,he=null;v.depth&&(he=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=v.stencil?$i:qi,Y=v.stencil?Qs:bi);let A={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(A),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new $t(p.textureWidth,p.textureHeight,{format:Zt,type:zn,depthTexture:new ji(p.textureWidth,p.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let we={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new $t(d.framebufferWidth,d.framebufferHeight,{format:Zt,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),o=null,a=await s.requestReferenceSpace(c),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function O(Z){for(let ue=0;ue<Z.removed.length;ue++){let we=Z.removed[ue],Y=S.indexOf(we);Y>=0&&(S[Y]=null,E[Y].disconnect(we))}for(let ue=0;ue<Z.added.length;ue++){let we=Z.added[ue],Y=S.indexOf(we);if(Y===-1){for(let A=0;A<E.length;A++)if(A>=S.length){S.push(we),Y=A;break}else if(S[A]===null){S[A]=we,Y=A;break}if(Y===-1)break}let he=E[Y];he&&he.connect(we)}}function z(Z,ue){ue===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ue.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ue=Z.near,we=Z.far;b.texture!==null&&(b.depthNear>0&&(ue=b.depthNear),b.depthFar>0&&(we=b.depthFar)),C.near=M.near=T.near=ue,C.far=M.far=T.far=we,(R!==C.near||F!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,F=C.far),C.layers.mask=Z.layers.mask|6,T.layers.mask=C.layers.mask&-5,M.layers.mask=C.layers.mask&-3;let Y=Z.parent,he=C.cameras;z(C,Y);for(let A=0;A<he.length;A++)z(he[A],Y);C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),V(Z,C,Y)};function V(Z,ue,we){we===null?Z.matrix.copy(ue.matrixWorld):(Z.matrix.copy(we.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ue.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ue.projectionMatrix),Z.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=kr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(C)},this.getCameraTexture=function(Z){return m[Z]};let X=null;function ee(Z,ue){if(h=ue.getViewerPose(o||a),g=ue,h!==null){let we=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Y=!1;we.length!==C.cameras.length&&(C.cameras.length=0,Y=!0);for(let Q=0;Q<we.length;Q++){let de=we[Q],_e=null;if(d!==null)_e=d.getViewport(de);else{let be=f.getViewSubImage(p,de);_e=be.viewport,Q===0&&(e.setRenderTargetTextures(x,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(x))}let ie=P[Q];ie===void 0&&(ie=new Cn,ie.layers.enable(Q),ie.viewport=new Lt,P[Q]=ie),ie.matrix.fromArray(de.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(de.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(_e.x,_e.y,_e.width,_e.height),Q===0&&(C.matrix.copy(ie.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Y===!0&&C.cameras.push(ie)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){f=n.getBinding();let Q=f.getDepthInformation(we[0]);Q&&Q.isValid&&Q.texture&&b.init(Q,s.renderState)}if(he&&he.includes("camera-access")&&u){e.state.unbindTexture(),f=n.getBinding();for(let Q=0;Q<we.length;Q++){let de=we[Q].camera;if(de){let _e=m[de];_e||(_e=new Va,m[de]=_e);let ie=f.getCameraImage(de);_e.sourceTexture=ie}}}}for(let we=0;we<E.length;we++){let Y=S[we],he=E[we];Y!==null&&he!==void 0&&he.update(Y,ue,o||a)}X&&X(Z,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}let re=new bp;re.setAnimationLoop(ee),this.setAnimationLoop=function(Z){X=Z},this.dispose=function(){}}},sy=new et,Ap=new it;Ap.set(-1,0,0,0,1,0,0,0,1);function ry(i,e){function t(b,m){b.matrixAutoUpdate===!0&&b.updateMatrix(),m.value.copy(b.matrix)}function n(b,m){m.color.getRGB(b.fogColor.value,Hh(i)),m.isFog?(b.fogNear.value=m.near,b.fogFar.value=m.far):m.isFogExp2&&(b.fogDensity.value=m.density)}function s(b,m,v,_,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(b,m):m.isMeshLambertMaterial?(r(b,m),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(b,m),f(b,m)):m.isMeshPhongMaterial?(r(b,m),h(b,m),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(b,m),p(b,m),m.isMeshPhysicalMaterial&&d(b,m,x)):m.isMeshMatcapMaterial?(r(b,m),g(b,m)):m.isMeshDepthMaterial?r(b,m):m.isMeshDistanceMaterial?(r(b,m),u(b,m)):m.isMeshNormalMaterial?r(b,m):m.isLineBasicMaterial?(a(b,m),m.isLineDashedMaterial&&c(b,m)):m.isPointsMaterial?l(b,m,v,_):m.isSpriteMaterial?o(b,m):m.isShadowMaterial?(b.color.value.copy(m.color),b.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(b,m){b.opacity.value=m.opacity,m.color&&b.diffuse.value.copy(m.color),m.emissive&&b.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(b.map.value=m.map,t(m.map,b.mapTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,t(m.alphaMap,b.alphaMapTransform)),m.bumpMap&&(b.bumpMap.value=m.bumpMap,t(m.bumpMap,b.bumpMapTransform),b.bumpScale.value=m.bumpScale,m.side===bn&&(b.bumpScale.value*=-1)),m.normalMap&&(b.normalMap.value=m.normalMap,t(m.normalMap,b.normalMapTransform),b.normalScale.value.copy(m.normalScale),m.side===bn&&b.normalScale.value.negate()),m.displacementMap&&(b.displacementMap.value=m.displacementMap,t(m.displacementMap,b.displacementMapTransform),b.displacementScale.value=m.displacementScale,b.displacementBias.value=m.displacementBias),m.emissiveMap&&(b.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,b.emissiveMapTransform)),m.specularMap&&(b.specularMap.value=m.specularMap,t(m.specularMap,b.specularMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest);let v=e.get(m),_=v.envMap,x=v.envMapRotation;_&&(b.envMap.value=_,b.envMapRotation.value.setFromMatrix4(sy.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(Ap),b.reflectivity.value=m.reflectivity,b.ior.value=m.ior,b.refractionRatio.value=m.refractionRatio),m.lightMap&&(b.lightMap.value=m.lightMap,b.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,b.lightMapTransform)),m.aoMap&&(b.aoMap.value=m.aoMap,b.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,b.aoMapTransform))}function a(b,m){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,m.map&&(b.map.value=m.map,t(m.map,b.mapTransform))}function c(b,m){b.dashSize.value=m.dashSize,b.totalSize.value=m.dashSize+m.gapSize,b.scale.value=m.scale}function l(b,m,v,_){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,b.size.value=m.size*v,b.scale.value=_*.5,m.map&&(b.map.value=m.map,t(m.map,b.uvTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,t(m.alphaMap,b.alphaMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest)}function o(b,m){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,b.rotation.value=m.rotation,m.map&&(b.map.value=m.map,t(m.map,b.mapTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,t(m.alphaMap,b.alphaMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest)}function h(b,m){b.specular.value.copy(m.specular),b.shininess.value=Math.max(m.shininess,1e-4)}function f(b,m){m.gradientMap&&(b.gradientMap.value=m.gradientMap)}function p(b,m){b.metalness.value=m.metalness,m.metalnessMap&&(b.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,b.metalnessMapTransform)),b.roughness.value=m.roughness,m.roughnessMap&&(b.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,b.roughnessMapTransform)),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)}function d(b,m,v){b.ior.value=m.ior,m.diffuseRoughness>0&&(b.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),m.sheen>0&&(b.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),b.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(b.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,b.sheenColorMapTransform)),m.sheenRoughnessMap&&(b.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,b.sheenRoughnessMapTransform))),m.clearcoat>0&&(b.clearcoat.value=m.clearcoat,b.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(b.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,b.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(b.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&b.clearcoatNormalScale.value.negate())),m.dispersion>0&&(b.dispersion.value=m.dispersion),m.retroreflectivity>0&&(b.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(b.iridescence.value=m.iridescence,b.iridescenceIOR.value=m.iridescenceIOR,b.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(b.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,b.iridescenceMapTransform)),m.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),m.transmission>0&&(b.transmission.value=m.transmission,b.transmissionSamplerMap.value=v.texture,b.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(b.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,b.transmissionMapTransform)),b.thickness.value=m.thickness,m.thicknessMap&&(b.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=m.attenuationDistance,b.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(b.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(b.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=m.specularIntensity,b.specularColor.value.copy(m.specularColor),m.specularColorMap&&(b.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,b.specularColorMapTransform)),m.specularIntensityMap&&(b.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,b.specularIntensityMapTransform))}function g(b,m){m.matcap&&(b.matcap.value=m.matcap)}function u(b,m){let v=e.get(m).light;b.referencePosition.value.setFromMatrixPosition(v.matrixWorld),b.nearDistance.value=v.shadow.camera.near,b.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ay(i,e,t,n){let s={},r={};function a(v,_){let x=_.program;n.uniformBlockBinding(v,x,s[v.id])}function c(v,_){let x=s[v.id];x===void 0&&(g(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",b));let E=_.program;n.updateUBOMapping(v,E);let S=e.render.frame;r[v.id]!==S&&(o(v),r[v.id]=S)}function l(v){let _=i.createBuffer(),x=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,x,E),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function o(v){let _=s[v.id],x=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,y=x.length;S<y;S++){let w=x[S];if(Array.isArray(w))for(let L=0,T=w.length;L<T;L++)h(w[L],S,L,E);else h(w,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,_,x,E){if(p(v,_,x,E)===!0){let S=v.__offset,y=v.value;if(Array.isArray(y)){let w=0;for(let L=0;L<y.length;L++){let T=y[L],M=u(T,!0);f(T,v.__data,w),w+=M.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function f(v,_,x){typeof v=="number"||typeof v=="boolean"?_[x]=v:v.isMatrix3?(_[x]=v.elements[0],_[x+1]=v.elements[1],_[x+2]=v.elements[2],_[x+3]=0,_[x+4]=v.elements[3],_[x+5]=v.elements[4],_[x+6]=v.elements[5],_[x+7]=0,_[x+8]=v.elements[6],_[x+9]=v.elements[7],_[x+10]=v.elements[8],_[x+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-x),x):v.toArray(_,x)}function p(v,_,x,E){let S=v.value,y=_+"_"+x;if(Array.isArray(S)){E[y]===void 0&&(E[y]=[]);let w=E[y],L=!1;for(let T=0;T<S.length;T++)d(S[T],w,T)===!0&&(L=!0);return L}return d(S,E,y)}function d(v,_,x){if(_[x]===void 0)return typeof v=="number"||typeof v=="boolean"?_[x]=v:ArrayBuffer.isView(v)?_[x]=v.slice():_[x]=v.clone(),!0;{let E=_[x];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return _[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function g(v){let _=v.uniforms,x=0,E=16;for(let y=0,w=_.length;y<w;y++){let L=Array.isArray(_[y])?_[y]:[_[y]];for(let T=0,M=L.length;T<M;T++){let P=L[T],C=Array.isArray(P.value)?P.value:[P.value],R=Array.isArray(_[y])||Array.isArray(P.value),F=x;for(let U=0,O=C.length;U<O;U++){let z=C[U],V=u(z,R),X=x%E,ee=X%V.boundary,re=X+ee;x+=ee,re!==0&&E-re<V.storage&&(x+=E-re),U===0&&(F=x),x+=V.storage}let k=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new k((x-F)/Float32Array.BYTES_PER_ELEMENT),P.__offset=F}}let S=x%E;return S>0&&(x+=E-S),v.__size=x,v.__cache={},this}function u(v,_){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function b(v){let _=v.target;_.removeEventListener("dispose",b),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:c,dispose:m}}var oy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function cy(){return Ci===null&&(Ci=new hn(oy,16,16,Ri,nn),Ci.name="DFG_LUT",Ci.minFilter=Ft,Ci.magFilter=Ft,Ci.wrapS=jn,Ci.wrapT=jn,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var t0=class{constructor(e={}){let{canvas:t=kd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:d=zn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let u=d,b=new Set([yl,_l,vl]),m=new Set([zn,bi,Zr,Qs,bl,xl]),v=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},E=null,S=null,y=[],w=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,M=!1,P=null,C=null,R=null,F=null;this._outputColorSpace=kt;let k=0,U=0,O=null,z=-1,V=null,X=new Lt,ee=new Lt,re=null,Z=new ze(0),ue=0,we=t.width,Y=t.height,he=1,A=null,q=null,Q=new Lt(0,0,we,Y),de=new Lt(0,0,we,Y),_e=!1,ie=new mi,be=new Gc,I=!1,ne=!1,ce=new et,G=new W,j=new Lt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function te(){return O===null?he:1}let H=n;function xe(B,se){return t.getContext(B,se)}let ye,Ae,ae,Le,Ie,Ee,N,D,$,pe,le,ve,Re,fe,Se,De,K,Ce,Me,Ne,Fe,Ue,Ye;try{let B={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),H===null){let se="webgl2";if(H=xe(se,B),H===null)throw xe(se)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(B){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),Qe("WebGLRenderer: "+B.message),B}function ct(){ye=new vv(H),ye.init(),Fe=new ty(H,ye),Ae=new cv(H,ye,e,Fe),ae=new Q_(H,ye),Ae.reversedDepthBuffer&&p&&ae.buffers.depth.setReversed(!0),C=H.createFramebuffer(),R=H.createFramebuffer(),F=H.createFramebuffer(),Le=new Mv(H),Ie=new O_,Ee=new ey(H,ye,ae,Ie,Ae,Fe,Le),N=new xv(T),D=new w2(H),Ue=new av(H,D),$=new _v(H,D,Le,Ue),pe=new wv(H,$,D,Ue,Le),Ce=new Sv(H,Ae,Ee),Se=new lv(Ie),le=new B_(T,N,ye,Ae,Ue,Se),ve=new ry(T,Ie),Re=new H_,fe=new j_(ye),K=new rv(T,N,ae,pe,g,l),De=new $_(T,pe,Ae),Ye=new ay(H,Le,Ae,ae),Me=new ov(H,ye,Le),Ne=new yv(H,ye,Le),Le.programs=le.programs,T.capabilities=Ae,T.extensions=ye,T.properties=Ie,T.renderLists=Re,T.shadowMap=De,T.state=ae,T.info=Le}u!==zn&&(L=new Tv(u,t.width,t.height,c,s,r));let ke=new ru(T,H);this.xr=ke,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let B=ye.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=ye.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(B){B!==void 0&&(he=B,this.setSize(we,Y,!1))},this.getSize=function(B){return B.set(we,Y)},this.setSize=function(B,se,Te=!0){if(ke.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}we=B,Y=se,t.width=Math.floor(B*he),t.height=Math.floor(se*he),Te===!0&&(t.style.width=B+"px",t.style.height=se+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,B,se)},this.getDrawingBufferSize=function(B){return B.set(we*he,Y*he).floor()},this.setDrawingBufferSize=function(B,se,Te){we=B,Y=se,he=Te,t.width=Math.floor(B*Te),t.height=Math.floor(se*Te),this.setViewport(0,0,B,se)},this.setEffects=function(B){if(u===zn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let se=0;se<B.length;se++)if(B[se].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(X)},this.getViewport=function(B){return B.copy(Q)},this.setViewport=function(B,se,Te,me){B.isVector4?Q.set(B.x,B.y,B.z,B.w):Q.set(B,se,Te,me),ae.viewport(X.copy(Q).multiplyScalar(te()).round())},this.getScissor=function(B){return B.copy(de)},this.setScissor=function(B,se,Te,me){B.isVector4?de.set(B.x,B.y,B.z,B.w):de.set(B,se,Te,me),ae.scissor(ee.copy(de).multiplyScalar(te()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(B){ae.setScissorTest(_e=B)},this.setOpaqueSort=function(B){A=B},this.setTransparentSort=function(B){q=B},this.getClearColor=function(B){return B.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(B=!0,se=!0,Te=!0){let me=0;if(B){let ge=!1;if(O!==null){let Oe=O.texture.format;ge=b.has(Oe)}if(ge){let Oe=O.texture.type,qe=m.has(Oe),Be=K.getClearColor(),We=K.getClearAlpha(),Ke=Be.r,st=Be.g,mt=Be.b;qe?(v[0]=Ke,v[1]=st,v[2]=mt,v[3]=We,H.clearBufferuiv(H.COLOR,0,v)):(_[0]=Ke,_[1]=st,_[2]=mt,_[3]=We,H.clearBufferiv(H.COLOR,0,_))}else me|=H.COLOR_BUFFER_BIT}se&&(me|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Te&&(me|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),me!==0&&H.clear(me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),P=B},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),K.dispose(),Re.dispose(),fe.dispose(),Ee.dispose(),Ie.dispose(),N.dispose(),pe.dispose(),$.dispose(),Ue.dispose(),Ye.dispose(),le.dispose(),ke.dispose(),ke.removeEventListener("sessionstart",af),ke.removeEventListener("sessionend",of),Ds.stop()};function Je(B){B.preventDefault(),Uh("WebGLRenderer: Context Lost."),M=!0}function ot(){Uh("WebGLRenderer: Context Restored."),M=!1;let B=Le.autoReset,se=De.enabled,Te=De.autoUpdate,me=De.needsUpdate,ge=De.type;ct(),Le.autoReset=B,De.enabled=se,De.autoUpdate=Te,De.needsUpdate=me,De.type=ge}function Ge(B){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Ct(B){let se=B.target;se.removeEventListener("dispose",Ct),on(se)}function on(B){as(B),Ie.remove(B)}function as(B){let se=Ie.get(B).programs;se!==void 0&&(se.forEach(function(Te){le.releaseProgram(Te)}),B.isShaderMaterial&&le.releaseShaderCache(B))}this.renderBufferDirect=function(B,se,Te,me,ge,Oe){se===null&&(se=oe);let qe=ge.isMesh&&ge.matrixWorld.determinantAffine()<0,Be=H1(B,se,Te,me,ge);ae.setMaterial(me,qe);let We=Te.index,Ke=1;if(me.wireframe===!0){if(We=$.getWireframeAttribute(Te),We===void 0)return;Ke=2}let st=Te.drawRange,mt=Te.attributes.position,Xe=st.start*Ke,gt=(st.start+st.count)*Ke;Oe!==null&&(Xe=Math.max(Xe,Oe.start*Ke),gt=Math.min(gt,(Oe.start+Oe.count)*Ke)),We!==null?(Xe=Math.max(Xe,0),gt=Math.min(gt,We.count)):mt!=null&&(Xe=Math.max(Xe,0),gt=Math.min(gt,mt.count));let jt=gt-Xe;if(jt<0||jt===1/0)return;Ue.setup(ge,me,Be,Te,We);let Dt,It=Me;if(We!==null&&(Dt=D.get(We),It=Ne,It.setIndex(Dt)),ge.isMesh)me.wireframe===!0?(ae.setLineWidth(me.wireframeLinewidth*te()),It.setMode(H.LINES)):It.setMode(H.TRIANGLES);else if(ge.isLine){let Mn=me.linewidth;Mn===void 0&&(Mn=1),ae.setLineWidth(Mn*te()),ge.isLineSegments?It.setMode(H.LINES):ge.isLineLoop?It.setMode(H.LINE_LOOP):It.setMode(H.LINE_STRIP)}else ge.isPoints?It.setMode(H.POINTS):ge.isSprite&&It.setMode(H.TRIANGLES);if(ge.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))It.renderMultiDraw(ge._multiDrawStarts,ge._multiDrawCounts,ge._multiDrawCount);else{let Mn=ge._multiDrawStarts,je=ge._multiDrawCounts,Rn=ge._multiDrawCount,St=We?D.get(We).bytesPerElement:1,Fs=Ie.get(me).currentProgram.getUniforms();for(let Sn=0;Sn<Rn;Sn++)Fs.setValue(H,"_gl_DrawID",Sn),It.render(Mn[Sn]/St,je[Sn])}else if(ge.isInstancedMesh)It.renderInstances(Xe,jt,ge.count);else if(Te.isInstancedBufferGeometry){let Mn=Te._maxInstanceCount!==void 0?Te._maxInstanceCount:1/0,je=Math.min(Te.instanceCount,Mn);It.renderInstances(Xe,jt,je)}else It.render(Xe,jt)};function rf(B,se,Te,me){P!==null&&B.isNodeMaterial&&P.setObject(me,B),I===!0&&Se.setState(B,Te,!1),B.transparent===!0&&B.side===Dn&&B.forceSinglePass===!1?(B.side=bn,B.needsUpdate=!0,ba(B,se,me),B.side=ws,B.needsUpdate=!0,ba(B,se,me),B.side=Dn):ba(B,se,me)}this.compile=function(B,se,Te=null){Te===null&&(Te=B),P!==null&&P.renderStart(B,se,Te),S=fe.get(Te),S.init(se),w.push(S),Te.traverseVisible(function(ge){ge.isLight&&ge.layers.test(se.layers)&&(S.pushLight(ge),ge.castShadow&&S.pushShadow(ge))}),B!==Te&&B.traverseVisible(function(ge){ge.isLight&&ge.layers.test(se.layers)&&(S.pushLight(ge),ge.castShadow&&S.pushShadow(ge))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),ne=this.localClippingEnabled,I=Se.init(this.clippingPlanes,ne),I===!0&&Se.setGlobalState(this.clippingPlanes,se),P!==null&&De.render(S.state.shadowsArray,Te,se);let me=new Set;return B.traverse(function(ge){if(!(ge.isMesh||ge.isPoints||ge.isLine||ge.isSprite))return;let Oe=ge.material;if(Oe)if(Array.isArray(Oe))for(let qe=0;qe<Oe.length;qe++){let Be=Oe[qe];rf(Be,Te,se,ge),me.add(Be)}else rf(Oe,Te,se,ge),me.add(Oe)}),S=w.pop(),P!==null&&P.renderEnd(),me},this.compileAsync=function(B,se,Te=null){let me=this.compile(B,se,Te);return new Promise(ge=>{function Oe(){if(me.forEach(function(qe){let We=Ie.get(qe).currentProgram;(We===void 0||We.isReady())&&me.delete(qe)}),me.size===0){ge(B);return}setTimeout(Oe,10)}ye.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let U0=null;function O1(B){U0&&U0(B)}function af(){Ds.stop()}function of(){Ds.start()}let Ds=new bp;Ds.setAnimationLoop(O1),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(B){U0=B,ke.setAnimationLoop(B),B===null?Ds.stop():Ds.start()},ke.addEventListener("sessionstart",af),ke.addEventListener("sessionend",of),this.render=function(B,se){if(se!==void 0&&se.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;P!==null&&P.renderStart(B,se);let Te=ke.enabled===!0&&ke.isPresenting===!0,me=L!==null&&(O===null||Te)&&L.begin(T,O);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),ke.enabled===!0&&ke.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ke.cameraAutoUpdate===!0&&ke.updateCamera(se),se=ke.getCamera()),B.isScene===!0&&B.onBeforeRender(T,B,se,O),S=fe.get(B,w.length),S.init(se),S.state.textureUnits=Ee.getTextureUnits(),w.push(S),ce.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),se.isArrayCamera?be.setFromArrayCamera(se):ie.setFromProjectionMatrix(ce,ti,se.reversedDepth),ne=this.localClippingEnabled,I=Se.init(this.clippingPlanes,ne),E=Re.get(B,y.length),E.init(),y.push(E),this.info.render.frame++,ke.enabled===!0&&ke.isPresenting===!0){let qe=T.xr.getDepthSensingMesh();qe!==null&&k0(qe,se,-1/0,T.sortObjects)}k0(B,se,0,T.sortObjects),E.finish(),P!==null&&P.updateLights(S.state.lightsArray),T.sortObjects===!0&&E.sort(A,q),J=ke.enabled===!1||ke.isPresenting===!1||ke.hasDepthSensing()===!1,J&&K.addToRenderList(E,B),this.info.autoReset===!0&&this.info.reset(),I===!0&&Se.beginShadows();let ge=S.state.shadowsArray;if(De.render(ge,B,se),I===!0&&Se.endShadows(),(me&&L.hasRenderPass())===!1){let qe=E.opaque,Be=E.transmissive;if(S.setupLights(),se.isArrayCamera){let We=se.cameras;if(Be.length>0)for(let Ke=0,st=We.length;Ke<st;Ke++){let mt=We[Ke];lf(qe,Be,B,mt)}J&&K.render(B);for(let Ke=0,st=We.length;Ke<st;Ke++){let mt=We[Ke];cf(E,B,mt,mt.viewport)}}else Be.length>0&&lf(qe,Be,B,se),J&&K.render(B),cf(E,B,se)}O!==null&&U===0&&(Ee.updateMultisampleRenderTarget(O),Ee.updateRenderTargetMipmap(O)),me&&L.end(T),B.isScene===!0&&B.onAfterRender(T,B,se),Ue.resetDefaultState(),z=-1,V=null,w.pop(),w.length>0?(S=w[w.length-1],Ee.setTextureUnits(S.state.textureUnits),I===!0&&Se.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,P!==null&&P.renderEnd()};function k0(B,se,Te,me){if(B.visible===!1)return;if(B.layers.test(se.layers)){if(B.isGroup)Te=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(se);else if(B.isLight)S.pushLight(B),B.castShadow&&S.pushShadow(B);else if(B.isSprite){let qe=se.isArrayCamera?be:ie;if(!B.frustumCulled||B.intersectsFrustum(qe)){me&&j.setFromMatrixPosition(B.matrixWorld).applyMatrix4(ce);let Be=pe.update(B),We=B.material;We.visible&&E.push(B,Be,We,Te,j.z,null,se)}}else if(B.isMesh||B.isLine||B.isPoints){let qe=se.isArrayCamera?be:ie;if(!B.frustumCulled||B.intersectsFrustum(qe)){let Be=pe.update(B),We=B.material;if(me&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),j.copy(B.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),j.copy(Be.boundingSphere.center)),j.applyMatrix4(B.matrixWorld).applyMatrix4(ce)),Array.isArray(We)){let Ke=Be.groups;for(let st=0,mt=Ke.length;st<mt;st++){let Xe=Ke[st],gt=We[Xe.materialIndex];gt&&gt.visible&&E.push(B,Be,gt,Te,j.z,Xe,se)}}else We.visible&&E.push(B,Be,We,Te,j.z,null,se)}}}let Oe=B.children;for(let qe=0,Be=Oe.length;qe<Be;qe++)k0(Oe[qe],se,Te,me)}function cf(B,se,Te,me){let{opaque:ge,transmissive:Oe,transparent:qe}=B;S.setupLightsView(Te),I===!0&&Se.setGlobalState(T.clippingPlanes,Te),me&&ae.viewport(X.copy(me)),ge.length>0&&$o(ge,se,Te),Oe.length>0&&$o(Oe,se,Te),qe.length>0&&$o(qe,se,Te),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function lf(B,se,Te,me){if((Te.isScene===!0?Te.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[me.id]===void 0){let Xe=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[me.id]=new $t(1,1,{generateMipmaps:!0,type:Xe?nn:zn,minFilter:Tn,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Oe=S.state.transmissionRenderTarget[me.id],qe=me.viewport||X;Oe.setSize(qe.z*T.transmissionResolutionScale,qe.w*T.transmissionResolutionScale);let Be=T.getRenderTarget(),We=T.getActiveCubeFace(),Ke=T.getActiveMipmapLevel();T.setRenderTarget(Oe),T.getClearColor(Z),ue=T.getClearAlpha(),ue<1&&T.setClearColor(16777215,.5),T.clear(),J&&K.render(Te);let st=T.toneMapping;T.toneMapping=Ai;let mt=me.viewport;if(me.viewport!==void 0&&(me.viewport=void 0),S.setupLightsView(me),I===!0&&Se.setGlobalState(T.clippingPlanes,me),$o(B,Te,me),Ee.updateMultisampleRenderTarget(Oe),Ee.updateRenderTargetMipmap(Oe),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let gt=0,jt=se.length;gt<jt;gt++){let Dt=se[gt],{object:It,geometry:Mn,material:je,group:Rn}=Dt;if(je.side===Dn&&It.layers.test(me.layers)){let St=je.side;je.side=bn,je.needsUpdate=!0,hf(It,Te,me,Mn,je,Rn),je.side=St,je.needsUpdate=!0,Xe=!0}}Xe===!0&&(Ee.updateMultisampleRenderTarget(Oe),Ee.updateRenderTargetMipmap(Oe))}T.setRenderTarget(Be,We,Ke),T.setClearColor(Z,ue),mt!==void 0&&(me.viewport=mt),T.toneMapping=st}function $o(B,se,Te){let me=se.isScene===!0?se.overrideMaterial:null;for(let ge=0,Oe=B.length;ge<Oe;ge++){let qe=B[ge],{object:Be,geometry:We,group:Ke}=qe,st=qe.material;st.allowOverride===!0&&me!==null&&(st=me),Be.layers.test(Te.layers)&&hf(Be,se,Te,We,st,Ke)}}function hf(B,se,Te,me,ge,Oe){P!==null&&ge.isNodeMaterial&&P.setObject(B,ge),B.onBeforeRender(T,se,Te,me,ge,Oe),B.modelViewMatrix.multiplyMatrices(Te.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),ge.onBeforeRender(T,se,Te,me,B,Oe),ge.transparent===!0&&ge.side===Dn&&ge.forceSinglePass===!1?(ge.side=bn,ge.needsUpdate=!0,T.renderBufferDirect(Te,se,me,ge,B,Oe),ge.side=ws,ge.needsUpdate=!0,T.renderBufferDirect(Te,se,me,ge,B,Oe),ge.side=Dn):T.renderBufferDirect(Te,se,me,ge,B,Oe),B.onAfterRender(T,se,Te,me,ge,Oe)}function uf(B){let se=0;for(let Te of B)Te.texture!==null&&se++;return se}function ba(B,se,Te){se.isScene!==!0&&(se=oe);let me=Ie.get(B),ge=S.state.lights,Oe=S.state.shadowsArray,qe=ge.state.version,Be=le.getParameters(B,ge.state,Oe,se,Te,S.state.lightProbeGridArray),We=le.getProgramCacheKey(Be),Ke=me.programs;me.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?se.environment:null,me.fog=se.fog;let st=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;me.envMap=N.get(B.envMap||me.environment,st),me.envMapRotation=me.environment!==null&&B.envMap===null?se.environmentRotation:B.envMapRotation,Ke===void 0&&(B.addEventListener("dispose",Ct),Ke=new Map,me.programs=Ke,me.programVariants=new Map);let mt=Ke.get(We);if(mt!==void 0){if(me.currentProgram===mt&&me.lightsStateVersion===qe)return df(B,Be),mt}else Be.uniforms=le.getUniforms(B),P!==null&&B.isNodeMaterial&&P.build(B,Te,Be),B.onBeforeCompile(Be,T),mt=le.acquireProgram(Be,We),Ke.set(We,mt),me.uniforms=Be.uniforms;let Xe=me.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Xe.clippingPlanes=Se.uniform),df(B,Be),me.needsLights=V1(B),me.lightsStateVersion=qe,me.needsLights&&(Xe.ambientLightColor.value=ge.state.ambient,Xe.lightProbe.value=ge.state.probe,Xe.sunLights.value=ge.state.sun,Xe.sunLightShadows.value=ge.state.sunShadow,Xe.directionalLights.value=ge.state.directional,Xe.directionalLightShadows.value=ge.state.directionalShadow,Xe.spotLights.value=ge.state.spot,Xe.spotLightShadows.value=ge.state.spotShadow,Xe.rectAreaLights.value=ge.state.rectArea,Xe.ltc_1.value=ge.state.rectAreaLTC1,Xe.ltc_2.value=ge.state.rectAreaLTC2,Xe.pointLights.value=ge.state.point,Xe.pointLightShadows.value=ge.state.pointShadow,Xe.hemisphereLights.value=ge.state.hemi,Xe.sunShadowMatrix.value=ge.state.sunShadowMatrix,Xe.sunShadowCascade.value=ge.state.sunShadowCascade,Xe.directionalShadowMatrix.value=ge.state.directionalShadowMatrix,Xe.spotLightMatrix.value=ge.state.spotLightMatrix,Xe.spotLightMap.value=ge.state.spotLightMap,Xe.pointShadowMatrix.value=ge.state.pointShadowMatrix),me.numLightProbeGrids=uf(S.state.lightProbeGridArray),me.currentProgram=mt,me.uniformsList=null,mt}function z1(B,se,Te,me,ge){let Oe=Ie.get(B),qe=Oe.currentProgram.id+","+me+","+ge,Be=Oe.programVariants.get(qe);return Be===void 0?(Be=ba(B,se,Te),Oe.programVariants.set(qe,Be)):(Oe.currentProgram=Be,Oe.uniformsList=null,Oe.outputColorSpace=me,Oe.toneMapping=ge),Be}function ff(B){if(B.uniformsList===null){let se=B.currentProgram.getUniforms();B.uniformsList=$r.seqWithValue(se.seq,B.uniforms)}return B.uniformsList}function df(B,se){let Te=Ie.get(B);Te.outputColorSpace=se.outputColorSpace,Te.batching=se.batching,Te.batchingColor=se.batchingColor,Te.instancing=se.instancing,Te.instancingColor=se.instancingColor,Te.instancingMorph=se.instancingMorph,Te.skinning=se.skinning,Te.morphTargets=se.morphTargets,Te.morphNormals=se.morphNormals,Te.morphColors=se.morphColors,Te.morphTargetsCount=se.morphTargetsCount,Te.numClippingPlanes=se.numClippingPlanes,Te.numIntersection=se.numClipIntersection,Te.vertexAlphas=se.vertexAlphas,Te.vertexTangents=se.vertexTangents,Te.toneMapping=se.toneMapping}function H1(B,se,Te,me,ge){se.isScene!==!0&&(se=oe),Ee.resetTextureUnits();let Oe=se.fog,qe=me.isMeshStandardMaterial||me.isMeshLambertMaterial||me.isMeshPhongMaterial?se.environment:null,Be=O===null?T.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ft.workingColorSpace,We=me.isMeshStandardMaterial||me.isMeshLambertMaterial&&!me.envMap||me.isMeshPhongMaterial&&!me.envMap,Ke=N.get(me.envMap||qe,We),st=me.vertexColors===!0&&!!Te.attributes.color&&Te.attributes.color.itemSize===4,mt=!!Te.attributes.tangent&&(!!me.normalMap||me.anisotropy>0),Xe=!!Te.morphAttributes.position,gt=!!Te.morphAttributes.normal,jt=!!Te.morphAttributes.color,Dt=Ai;me.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Dt=T.toneMapping);let It=Te.morphAttributes.position||Te.morphAttributes.normal||Te.morphAttributes.color,Mn=It!==void 0?It.length:0,je=Ie.get(me),Rn=S.state.lights;if(I===!0&&(ne===!0||B!==V)){let zt=B===V&&me.id===z;Se.setState(me,B,zt)}let St=!1,Fs=!1;me.version===je.__version?je.needsLights&&je.lightsStateVersion!==Rn.state.version||ge.isBatchedMesh&&je.batching===!1||!ge.isBatchedMesh&&je.batching===!0||ge.isBatchedMesh&&je.batchingColor===!0&&ge._colorsTexture===null||ge.isBatchedMesh&&je.batchingColor===!1&&ge._colorsTexture!==null||ge.isInstancedMesh&&je.instancing===!1||!ge.isInstancedMesh&&je.instancing===!0||ge.isSkinnedMesh&&je.skinning===!1||!ge.isSkinnedMesh&&je.skinning===!0||ge.isInstancedMesh&&je.instancingColor===!0&&ge.instanceColor===null||ge.isInstancedMesh&&je.instancingColor===!1&&ge.instanceColor!==null||ge.isInstancedMesh&&je.instancingMorph===!0&&ge.morphTexture===null||ge.isInstancedMesh&&je.instancingMorph===!1&&ge.morphTexture!==null||je.envMap!==Ke||me.fog===!0&&je.fog!==Oe||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Se.numPlanes||je.numIntersection!==Se.numIntersection)||je.vertexAlphas!==st||je.vertexTangents!==mt||je.morphTargets!==Xe||je.morphNormals!==gt||je.morphColors!==jt||je.morphTargetsCount!==Mn||je.numLightProbeGrids!==uf(S.state.lightProbeGridArray)?St=!0:(je.outputColorSpace!==Be||je.toneMapping!==Dt)&&(Fs=!0):(St=!0,je.__version=me.version);let Sn=je.currentProgram;(St===!0||Fs===!0)&&(Sn=Fs===!0?z1(me,se,ge,Be,Dt):ba(me,se,ge),P&&me.isNodeMaterial&&P.onUpdateProgram(me,Sn,je));let Qo=!1,os=!1,Ns=!1,vt=Sn.getUniforms(),pn=je.uniforms;if(ae.useProgram(Sn.program)&&(Qo=!0,os=!0,Ns=!0),me.id!==z&&(z=me.id,os=!0),Qo||V!==B){ae.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),vt.setValue(H,"projectionMatrix",B.projectionMatrix),vt.setValue(H,"viewMatrix",B.matrixWorldInverse);let cn=vt.map.cameraPosition;cn!==void 0&&cn.setValue(H,G.setFromMatrixPosition(B.matrixWorld)),Ae.logarithmicDepthBuffer&&vt.setValue(H,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(me.isMeshPhongMaterial||me.isMeshToonMaterial||me.isMeshLambertMaterial||me.isMeshBasicMaterial||me.isMeshStandardMaterial||me.isShaderMaterial)&&vt.setValue(H,"isOrthographic",B.isOrthographicCamera===!0),V!==B&&(V=B,os=!0,Ns=!0)}if(je.needsLights&&(Rn.state.sunShadowMap.length>0&&vt.setValue(H,"sunShadowMap",Rn.state.sunShadowMap,Ee),Rn.state.directionalShadowMap.length>0&&vt.setValue(H,"directionalShadowMap",Rn.state.directionalShadowMap,Ee),Rn.state.spotShadowMap.length>0&&vt.setValue(H,"spotShadowMap",Rn.state.spotShadowMap,Ee),Rn.state.pointShadowMap.length>0&&vt.setValue(H,"pointShadowMap",Rn.state.pointShadowMap,Ee)),ge.isSkinnedMesh){vt.setOptional(H,ge,"bindMatrix"),vt.setOptional(H,ge,"bindMatrixInverse");let zt=ge.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),vt.setValue(H,"boneTexture",zt.boneTexture,Ee))}ge.isBatchedMesh&&(vt.setOptional(H,ge,"batchingTexture"),vt.setValue(H,"batchingTexture",ge._matricesTexture,Ee),vt.setOptional(H,ge,"batchingIdTexture"),vt.setValue(H,"batchingIdTexture",ge._indirectTexture,Ee),vt.setOptional(H,ge,"batchingColorTexture"),ge._colorsTexture!==null&&vt.setValue(H,"batchingColorTexture",ge._colorsTexture,Ee));let li=Te.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&Ce.update(ge,Te,Sn),(os||je.receiveShadow!==ge.receiveShadow)&&(je.receiveShadow=ge.receiveShadow,vt.setValue(H,"receiveShadow",ge.receiveShadow)),(me.isMeshStandardMaterial||me.isMeshLambertMaterial||me.isMeshPhongMaterial)&&me.envMap===null&&se.environment!==null&&(pn.envMapIntensity.value=se.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=cy()),os){if(vt.setValue(H,"toneMappingExposure",T.toneMappingExposure),je.needsLights&&G1(pn,Ns),Oe&&me.fog===!0&&ve.refreshFogUniforms(pn,Oe),ve.refreshMaterialUniforms(pn,me,he,Y,S.state.transmissionRenderTarget[B.id]),je.needsLights&&je.numLightProbeGrids>0){let zt=x,cn=0;for(let Ui of S.state.lightProbeGridArray)Ui.texture!==null&&(zt.textures[cn]=Ui.texture,zt.min[cn]=Ui.boundingBox.min,zt.max[cn]=Ui.boundingBox.max,zt.resolution[cn]=Ui.resolution,cn++);for(let Ui in zt)zt[Ui].length=cn;pn.probesSH.value=zt.textures,pn.probesMin.value=zt.min,pn.probesMax.value=zt.max,pn.probesResolution.value=zt.resolution}$r.upload(H,ff(je),pn,Ee)}if(me.isShaderMaterial&&me.uniformsNeedUpdate===!0&&($r.upload(H,ff(je),pn,Ee),me.uniformsNeedUpdate=!1),me.isSpriteMaterial&&vt.setValue(H,"center",ge.center),vt.setValue(H,"modelViewMatrix",ge.modelViewMatrix),vt.setValue(H,"normalMatrix",ge.normalMatrix),vt.setValue(H,"modelMatrix",ge.matrixWorld),me.uniformsGroups!==void 0){let zt=me.uniformsGroups;for(let cn=0,Ui=zt.length;cn<Ui;cn++){let mf=zt[cn];Ye.update(mf,Sn),Ye.bind(mf,Sn)}}return Sn}function G1(B,se){B.ambientLightColor.needsUpdate=se,B.lightProbe.needsUpdate=se,B.sunLights.needsUpdate=se,B.sunLightShadows.needsUpdate=se,B.directionalLights.needsUpdate=se,B.directionalLightShadows.needsUpdate=se,B.pointLights.needsUpdate=se,B.pointLightShadows.needsUpdate=se,B.spotLights.needsUpdate=se,B.spotLightShadows.needsUpdate=se,B.rectAreaLights.needsUpdate=se,B.hemisphereLights.needsUpdate=se}function V1(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(B,se,Te){let me=Ie.get(B);me.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,me.__autoAllocateDepthBuffer===!1&&(me.__useRenderToTexture=!1),Ie.get(B.texture).__webglTexture=se,Ie.get(B.depthTexture).__webglTexture=me.__autoAllocateDepthBuffer?void 0:Te,me.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,se){let Te=Ie.get(B);Te.__webglFramebuffer=se,Te.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(B,se=0,Te=0){O=B,k=se,U=Te;let me=null,ge=!1,Oe=!1;if(B){let Be=Ie.get(B);if(Be.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(H.FRAMEBUFFER,Be.__webglFramebuffer),X.copy(B.viewport),ee.copy(B.scissor),re=B.scissorTest,ae.viewport(X),ae.scissor(ee),ae.setScissorTest(re),z=-1;return}else if(Be.__webglFramebuffer===void 0)Ee.setupRenderTarget(B);else if(Be.__hasExternalTextures)Ee.rebindTextures(B,Ie.get(B.texture).__webglTexture,Ie.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let st=B.depthTexture;if(Be.__boundDepthTexture!==st){if(st!==null&&Ie.has(st)&&(B.width!==st.image.width||B.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(B)}}let We=B.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Oe=!0);let Ke=Ie.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Ke[se])?me=Ke[se][Te]:me=Ke[se],ge=!0):B.samples>0&&Ee.useMultisampledRTT(B)===!1?me=Ie.get(B).__webglMultisampledFramebuffer:Array.isArray(Ke)?me=Ke[Te]:me=Ke,X.copy(B.viewport),ee.copy(B.scissor),re=B.scissorTest}else X.copy(Q).multiplyScalar(he).floor(),ee.copy(de).multiplyScalar(he).floor(),re=_e;if(Te!==0&&(me=C),ae.bindFramebuffer(H.FRAMEBUFFER,me)&&ae.drawBuffers(B,me),ae.viewport(X),ae.scissor(ee),ae.setScissorTest(re),ge){let Be=Ie.get(B.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+se,Be.__webglTexture,Te)}else if(Oe){let Be=se;for(let We=0;We<B.textures.length;We++){let Ke=Ie.get(B.textures[We]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+We,Ke.__webglTexture,Te,Be)}}else if(B!==null&&Te!==0){let Be=Ie.get(B.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Be.__webglTexture,Te)}z=-1};function pf(B){let se=Ie.get(B);return(se.__readFormat!==B.format||se.__readType!==B.type)&&(se.__readFormat=B.format,se.__readType=B.type,se.__formatReadable=Ae.textureFormatReadable(B.format),se.__typeReadable=Ae.textureTypeReadable(B.type)),se}this.readRenderTargetPixels=function(B,se,Te,me,ge,Oe,qe,Be=0){if(!(B&&B.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ie.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&qe!==void 0&&(We=We[qe],Array.isArray(We)&&(We=We[0])),We){ae.bindFramebuffer(H.FRAMEBUFFER,We);try{let Ke=B.textures[Be],st=Ke.format,mt=Ke.type;B.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Be);let Xe=pf(Ke);if(Xe.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=B.width-me&&Te>=0&&Te<=B.height-ge&&H.readPixels(se,Te,me,ge,Fe.convert(st),Fe.convert(mt),Oe)}finally{let Ke=O!==null?Ie.get(O).__webglFramebuffer:null;ae.bindFramebuffer(H.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(B,se,Te,me,ge,Oe,qe,Be=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ie.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&qe!==void 0&&(We=We[qe],Array.isArray(We)&&(We=We[0])),We)if(se>=0&&se<=B.width-me&&Te>=0&&Te<=B.height-ge){ae.bindFramebuffer(H.FRAMEBUFFER,We);let Ke=B.textures[Be],st=Ke.format,mt=Ke.type;B.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Be);let Xe=pf(Ke);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,gt),H.bufferData(H.PIXEL_PACK_BUFFER,Oe.byteLength,H.STREAM_READ),H.readPixels(se,Te,me,ge,Fe.convert(st),Fe.convert(mt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let jt=O!==null?Ie.get(O).__webglFramebuffer:null;ae.bindFramebuffer(H.FRAMEBUFFER,jt);let Dt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Od(H,Dt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,gt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Oe),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(gt),H.deleteSync(Dt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,se=null,Te=0){let me=Math.pow(2,-Te),ge=Math.floor(B.image.width*me),Oe=Math.floor(B.image.height*me),qe=se!==null?se.x:0,Be=se!==null?se.y:0;Ee.setTexture2D(B,0),H.copyTexSubImage2D(H.TEXTURE_2D,Te,0,0,qe,Be,ge,Oe),ae.unbindTexture()},this.copyTextureToTexture=function(B,se,Te=null,me=null,ge=0,Oe=0){let qe,Be,We,Ke,st,mt,Xe,gt,jt,Dt=B.isCompressedTexture?B.mipmaps[Oe]:B.image;if(Te!==null)qe=Te.max.x-Te.min.x,Be=Te.max.y-Te.min.y,We=Te.isBox3?Te.max.z-Te.min.z:1,Ke=Te.min.x,st=Te.min.y,mt=Te.isBox3?Te.min.z:0;else{let vt=Math.pow(2,-ge);qe=Math.floor(Dt.width*vt),Be=Math.floor(Dt.height*vt),B.isDataArrayTexture?We=Dt.depth:B.isData3DTexture?We=Math.floor(Dt.depth*vt):We=1,Ke=0,st=0,mt=0}me!==null?(Xe=me.x,gt=me.y,jt=me.z):(Xe=0,gt=0,jt=0);let It=Fe.convert(se.format),Mn=Fe.convert(se.type),je;se.isData3DTexture?(Ee.setTexture3D(se,0),je=H.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(Ee.setTexture2DArray(se,0),je=H.TEXTURE_2D_ARRAY):(Ee.setTexture2D(se,0),je=H.TEXTURE_2D),ae.activeTexture(H.TEXTURE0),ae.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,se.flipY),ae.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),ae.pixelStorei(H.UNPACK_ALIGNMENT,se.unpackAlignment);let Rn=ae.getParameter(H.UNPACK_ROW_LENGTH),St=ae.getParameter(H.UNPACK_IMAGE_HEIGHT),Fs=ae.getParameter(H.UNPACK_SKIP_PIXELS),Sn=ae.getParameter(H.UNPACK_SKIP_ROWS),Qo=ae.getParameter(H.UNPACK_SKIP_IMAGES);ae.pixelStorei(H.UNPACK_ROW_LENGTH,Dt.width),ae.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Dt.height),ae.pixelStorei(H.UNPACK_SKIP_PIXELS,Ke),ae.pixelStorei(H.UNPACK_SKIP_ROWS,st),ae.pixelStorei(H.UNPACK_SKIP_IMAGES,mt);let os=B.isDataArrayTexture||B.isData3DTexture,Ns=se.isDataArrayTexture||se.isData3DTexture;if(B.isDepthTexture){let vt=Ie.get(B),pn=Ie.get(se),li=Ie.get(vt.__renderTarget),zt=Ie.get(pn.__renderTarget);ae.bindFramebuffer(H.READ_FRAMEBUFFER,li.__webglFramebuffer),ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let cn=0;cn<We;cn++)os&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ie.get(B).__webglTexture,ge,mt+cn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ie.get(se).__webglTexture,Oe,jt+cn)),H.blitFramebuffer(Ke,st,Ke+qe,st+Be,Xe,gt,Xe+qe,gt+Be,H.DEPTH_BUFFER_BIT,H.NEAREST);ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ge!==0||B.isRenderTargetTexture||Ie.has(B)){let vt=Ie.get(B),pn=Ie.get(se);ae.bindFramebuffer(H.READ_FRAMEBUFFER,R),ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,F);for(let li=0;li<We;li++)os?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,vt.__webglTexture,ge,mt+li):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vt.__webglTexture,ge),Ns?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pn.__webglTexture,Oe,jt+li):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pn.__webglTexture,Oe),ge!==0?H.blitFramebuffer(Ke,st,Ke+qe,st+Be,Xe,gt,Xe+qe,gt+Be,H.COLOR_BUFFER_BIT,H.NEAREST):Ns?H.copyTexSubImage3D(je,Oe,Xe,gt,jt+li,Ke,st,qe,Be):H.copyTexSubImage2D(je,Oe,Xe,gt,Ke,st,qe,Be);ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ns?B.isDataTexture||B.isData3DTexture?H.texSubImage3D(je,Oe,Xe,gt,jt,qe,Be,We,It,Mn,Dt.data):se.isCompressedArrayTexture?H.compressedTexSubImage3D(je,Oe,Xe,gt,jt,qe,Be,We,It,Dt.data):H.texSubImage3D(je,Oe,Xe,gt,jt,qe,Be,We,It,Mn,Dt):B.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Oe,Xe,gt,qe,Be,It,Mn,Dt.data):B.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Oe,Xe,gt,Dt.width,Dt.height,It,Dt.data):H.texSubImage2D(H.TEXTURE_2D,Oe,Xe,gt,qe,Be,It,Mn,Dt);ae.pixelStorei(H.UNPACK_ROW_LENGTH,Rn),ae.pixelStorei(H.UNPACK_IMAGE_HEIGHT,St),ae.pixelStorei(H.UNPACK_SKIP_PIXELS,Fs),ae.pixelStorei(H.UNPACK_SKIP_ROWS,Sn),ae.pixelStorei(H.UNPACK_SKIP_IMAGES,Qo),Oe===0&&se.generateMipmaps===!0&&se.mipmapsAutoUpdate===!0&&H.generateMipmap(je),ae.unbindTexture()},this.initRenderTarget=function(B){Ie.get(B).__webglFramebuffer===void 0&&Ee.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?Ee.setTextureCube(B,0):B.isData3DTexture?Ee.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?Ee.setTexture2DArray(B,0):Ee.setTexture2D(B,0),ae.unbindTexture()},this.resetState=function(){k=0,U=0,O=null,ae.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var ea=(i,e)=>Math.round(i[e]*2)*1e6+Math.round(i[e+1]*2);function s0(i){let e=new Map,t=new Uint8Array(i.length),n=[];for(let s=0;s<i.length;s++){let r=i[s].pts;if(!(r.length<4))for(let a of[0,r.length-2]){let c=ea(r,a),l=e.get(c);l===void 0?e.set(c,s):typeof l=="number"&&l!==s&&i[l].w===i[s].w?e.set(c,[l,s]):e.set(c,null)}}for(let s=0;s<i.length;s++){let a=function(h){let f=[],p=s,d=ea(r.pts,h?0:r.pts.length-2);for(;Array.isArray(e.get(d));){let g=e.get(d),u=g[0]===p?g[1]:g[0];if(t[u])break;let b=i[u].pts,m=ea(b,0)===d?2:-2;for(let v=m>0?2:b.length-4;v>=0&&v<b.length;v+=m)f.push(b[v],b[v+1]);d=ea(b,m>0?b.length-2:0),p=u,t[u]=1}return f};if(t[s]||i[s].pts.length<4)continue;let r=i[s];t[s]=1;let c=a(!1),l=a(!0);if(!l.length&&!c.length){n.push(r);continue}let o=new Float32Array(l.length+r.pts.length+c.length);for(let h=0;h<l.length;h+=2)o[l.length-2-h]=l[h],o[l.length-1-h]=l[h+1];o.set(r.pts,l.length),o.set(c,l.length+r.pts.length),n.push({pts:o,w:r.w})}return n}function ly(i,e,t,n){let s=e.x-i.x,r=e.y-i.y,a=(s*e.v-r*e.u)/t,c=(s*i.v-r*i.u)/t,l=(e.r+i.r*n)/Math.abs(t),o=(i.r+e.r*n)/Math.abs(t);if(a<-l||a>i.len+l||c<-o||c>e.len+o)return;function h(f,p,d){var b;let g=f.start+bt.clamp(p,0,f.len),u=Math.min(d,f.r*2.5)+.6;((b=f.row).gaps??(b.gaps=[])).push([g-u,g+u])}h(i,a,l),h(e,c,o)}function Rp(i){let e=new Map;for(let t of i){let n=t.pts,s=t.w/2,r=0;for(let a=2;a<n.length;a+=2){let c=n[a-2],l=n[a-1],o=n[a]-c,h=n[a+1]-l,f=Math.hypot(o,h);if(!f)continue;let p={row:t,x:c,y:l,r:s,len:f,start:r,u:o/f,v:h/f};r+=f;let d=Math.floor((Math.min(c,n[a])-s)/64),g=Math.floor((Math.max(c,n[a])+s)/64),u=Math.floor((Math.min(l,n[a+1])-s)/64),b=Math.floor((Math.max(l,n[a+1])+s)/64);for(let m=d;m<=g;m++)for(let v=u;v<=b;v++){let _=m*1e4+v,x=e.get(_);x||e.set(_,x=[]);for(let E of x){if(E.seen===p||E.row===t)continue;E.seen=p;let S=p.u*E.v-p.v*E.u;Math.abs(S)<.2||ly(p,E,S,Math.abs(p.u*E.u+p.v*E.v))}x.push(p)}}}for(let t of i){if(!t.gaps)continue;let n=[];for(let s of t.gaps.sort((r,a)=>r[0]-a[0])){let r=n.at(-1);r&&s[0]<r[1]+2?r[1]=Math.max(r[1],s[1]):n.push(s)}t.gaps=n}}function ir(i,e=900){let t=[];for(let n of i){let s=n.pts,r=0,a=0,c=0;for(let l=2;l<s.length;l+=2){let o=Math.hypot(s[l]-s[l-2],s[l+1]-s[l-1]);c-a>=e&&o>0&&l<s.length-2&&ea(s,0)!==ea(s,s.length-2)&&(t.push({...n,pts:s.slice(r,l+2),offset:a,cutStart:r>0,cutEnd:!0}),r=l-2,a=c),c+=o}t.push(r?{...n,pts:s.slice(r),offset:a,cutStart:!0}:n)}return t}function hy({pts:i,offset:e=0,cutStart:t,cutEnd:n},s,r,a){let c=[],l=e;for(let p=0;p<i.length;p+=2){let d=i[p],g=i[p+1],u=c.at(-1);if(u){let b=Math.hypot(d-u.x,g-u.y);if(b<.01)continue;u.len=b,u.u=(d-u.x)/b,u.v=(g-u.y)/b,l+=b}c.push({x:d,y:g,dist:l})}if(c.length<2)return;let o=c[0],h=c.at(-1),f=h.x===o.x&&h.y===o.y&&c.length>3;f&&Object.assign(h,{u:o.u,v:o.v,len:o.len});for(let p=0;p<c.length;p++){let d=c[p],g=p===0?f?c.at(-2):null:c[p-1],{x:u,y:b,dist:m}=d;if(!g||!d.len){let{u:U,v:O}=g||d,z=g?1:-1;if(g?n:t){let X=-z*(g||d).len/2;a(m+X,u+U*X,b+O*X,-O*s,U*s);continue}let V=r==="rail"?0:s*.7;g&&a(m,u,b,-O*s,U*s),V&&a(m+z*V,u+z*U*V,b+z*O*V,-O*s*.7,U*s*.7),g||a(m,u,b,-O*s,U*s);continue}let v=Math.atan2(g.u*d.v-g.v*d.u,g.u*d.u+g.v*d.v),_=Math.abs(v),x=Math.tan(_/2),E=.47*Math.min(g.len,d.len),S=f&&(d===o||d===h);if(_<(r==="minor"?.52:.2)&&x*s<=E){let U=s/(1+Math.cos(v));a(m,u,b,-(g.v+d.v)*U,(g.u+d.u)*U);continue}let y=Math.min(E,s*(r==="river"?3:1.8)*x),w=y/x,L=Math.sign(v),T=u-g.u*y-g.v*L*w,M=b-g.v*y+g.u*L*w,P=Math.max(0,w-s),C=w+s,R=(P+C)/2,F=(C-P)/2,k=Math.ceil(_/(r==="minor"?.48:.25));S&&(k+=k%2);for(let U=0;U<=k;U++){let O=U/k;if(f&&(d===o&&O<.5||d===h&&O>.5))continue;let z=Math.cos(v*O),V=Math.sin(v*O),X=-g.v*z-g.u*V,ee=g.u*z-g.v*V;a(m+y*(2*O-1),T-X*L*R,M-ee*L*R,X*F,ee*F)}}}function ta(i,e,t){let n=[],s=[],r=[],a=[],c=t==="major",l=typeof e=="function",o=c?.1:t==="river"?.035:0,h=o?[-1,0,1]:[-1,1];for(let d of i){let m=function(x,E,S,y,w,L){let T=n.length/3;for(let M of h){let P=E+M*y,C=S+M*w,R=l?e(P,C):e;n.push(P,M===0?R+o:R,-C),t!=="minor"&&s.push(x,M*g,g),c&&a.push(L)}if(u)for(let M=T;M<T+h.length-1;M++){let P=M-h.length;r.push(P,M,M+1,P,M+1,P+1)}},g=d.w/2,u,b=0,v=d.gaps?.flatMap(([x,E])=>[x-.25,x,E,E+.25])??[],_=x=>x%4===0||x%4===1?255:0;hy(d,g,t,(x,E,S,y,w)=>{for(;b<v.length&&v[b]<=x;){let L=v[b];if(u&&L>u.t&&L<x){let T=(L-u.t)/(x-u.t),M=(P,C)=>P+(C-P)*T;m(L,M(u.x,E),M(u.y,S),M(u.nx,y),M(u.ny,w),_(b+1))}b++}m(x,E,S,y,w,_(b)),u={t:x,x:E,y:S,nx:y,ny:w}})}let f=new nt;f.setAttribute("position",new He(n,3)),t!=="minor"&&f.setAttribute("aRd",new He(s,3)),c&&f.setAttribute("aPaint",new ka(a,1,!0));let p=new Int8Array(n.length);for(let d=1;d<p.length;d+=3)p[d]=127;return f.setAttribute("normal",new $e(p,3,!0)),f.setIndex(r),f}function ri(i,e,t=0){let n=new Mt;for(let s=0;s<i.length;s+=2){let r=i[s],a=-i[s+1];n.min.x=Math.min(n.min.x,r),n.max.x=Math.max(n.max.x,r),n.min.z=Math.min(n.min.z,a),n.max.z=Math.max(n.max.z,a)}return n.min.y=0,n.max.y=e,n.expandByScalar(t)}function Cp(i){i.removeFromParent(),i.traverse(e=>{e.isInstancedMesh?e.dispose():e.geometry?.dispose()})}var na=class{constructor(){cs(this,"world",new mi);cs(this,"tall",new mi);cs(this,"matrix",new et);cs(this,"previous",new et);cs(this,"stretch",new W);cs(this,"sphere",new ni);cs(this,"layers",[])}sync(e,t,n,s,r){return e.updateMatrixWorld(),this.matrix.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.previous.equals(this.matrix)&&this.scale===t&&this.height===n&&this.eco===s&&this.lights===r?!1:(this.previous.copy(this.matrix),this.world.setFromProjectionMatrix(this.matrix),this.matrix.scale(this.stretch.set(1,t,1)),this.tall.setFromProjectionMatrix(this.matrix),Object.assign(this,{scale:t,height:n,eco:s,lights:r}),!0)}contains(e){for(let t of this.tall.planes){let n=t.normal;if(n.x*(n.x>0?e.min.x:e.max.x)+n.y*(n.y>0?e.min.y:e.max.y)+n.z*(n.z>0?e.min.z:e.max.z)+t.constant<0)return!1}return!0}visible(e,t,n,s,r=!0){return this.sphere.center.set(e,t,n),this.sphere.radius=s,(r?this.tall:this.world).intersectsSphere(this.sphere)}add(e,t,n,{scaled:s=!1,level:r=()=>1,update:a}={}){this.layers.push({parent:e,bounds:t,create:n,scaled:s,level:r,update:a,object:null,mode:0})}batch(e,t,n,s,r,a=600){let c=new Map;for(let l of t){let o=n(l);if(o.isEmpty())continue;let h=Math.floor((o.min.x+o.max.x)/(2*a))+","+Math.floor((o.min.z+o.max.z)/(2*a));c.has(h)||c.set(h,{bounds:new Mt,items:[]});let f=c.get(h);f.bounds.union(o),f.items.push(l)}for(let{bounds:l,items:o}of c.values())this.add(e,l,h=>s(o,h),r)}clear(){for(let e of this.layers)e.object&&Cp(e.object);this.layers.length=0}update(e=this){let t=!1;for(let n of this.layers){let r=(n.scaled?e.tall:e.world).intersectsBox(n.bounds)?n.level(e):0;n.mode!==r&&(n.object&&Cp(n.object),n.object=r?n.create(r):null,n.object&&n.parent.add(n.object),n.mode=r,t=!0),n.object&&n.update?.(n.object,e)}return t}};function Fn(i){if(i.visible=i.count>0,!!i.visible){i.frustumCulled=!1;for(let e of[i.instanceMatrix,i.instanceColor])e&&(e.clearUpdateRanges(),e.addUpdateRange(0,i.count*e.itemSize),e.needsUpdate=!0)}}function tt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},c=i[0].morphTargetsRelative,l=new nt;l.morphTargetsRelative=c;let o=0;for(let h=0;h<i.length;++h){let f=i[h],p=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(o,g,h),o+=g}}if(t){let h=0,f=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Pp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let d=[];for(let u=0;u<a[h].length;++u)d.push(a[h][u][p]);let g=Pp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Pp(i){let e,t,n,s=-1,r=0;for(let o=0;o<i.length;++o){let h=i[o];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),c=new $e(a,t,n),l=0;for(let o=0;o<i.length;++o){let h=i[o];if(h.isInterleavedBufferAttribute){let f=l/t;for(let p=0,d=h.count;p<d;p++)for(let g=0;g<t;g++){let u=h.getComponent(p,g);c.setComponent(p+f,g,u)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(c.gpuType=s),c}function Ip(i,e=Math.PI/3){let t=i.index?i.toNonIndexed():i,n=t.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let x=0;x<s;x++)r[3*x+0]=n.getX(x),r[3*x+1]=n.getY(x),r[3*x+2]=n.getZ(x)}let a=Math.cos(e),c=(1+1e-10)*100,l=s/3,o=new Float64Array(l*3);for(let x=0;x<l;x++){let E=9*x,S=r[E+0],y=r[E+1],w=r[E+2],L=r[E+3],T=r[E+4],M=r[E+5],P=r[E+6],C=r[E+7],R=r[E+8],F=P-L,k=C-T,U=R-M,O=S-L,z=y-T,V=w-M,X=k*V-U*z,ee=U*O-F*V,re=F*z-k*O,Z=1/(Math.sqrt(X*X+ee*ee+re*re)||1);o[3*x+0]=X*Z,o[3*x+1]=ee*Z,o[3*x+2]=re*Z}let h=new Int32Array(s),f=new Float64Array(s*3),p=1;for(;p<s*2;)p<<=1;let d=p-1,g=new Int32Array(p),u=0;for(let x=0;x<s;x++){let E=3*x,S=Math.trunc(r[E+0]*c),y=Math.trunc(r[E+1]*c),w=Math.trunc(r[E+2]*c),L=(Math.imul(S,73856093)^Math.imul(y,19349663)^Math.imul(w,83492791))&d;for(;;){let T=g[L];if(T===0){let P=3*u;f[P+0]=S,f[P+1]=y,f[P+2]=w,g[L]=u+1,h[x]=u++;break}let M=3*(T-1);if(f[M+0]===S&&f[M+1]===y&&f[M+2]===w){h[x]=T-1;break}L=L+1&d}}let b=new Int32Array(u+1);for(let x=0;x<s;x++)b[h[x]+1]++;for(let x=0;x<u;x++)b[x+1]+=b[x];let m=new Int32Array(s),v=b.slice(0,u);for(let x=0;x<l;x++){let E=3*x;m[v[h[E+0]]++]=x,m[v[h[E+1]]++]=x,m[v[h[E+2]]++]=x}let _=new Float32Array(s*3);for(let x=0;x<l;x++){let E=3*x,S=o[E+0],y=o[E+1],w=o[E+2];for(let L=0;L<3;L++){let T=E+L,M=h[T],P=0,C=0,R=0;for(let k=b[M],U=b[M+1];k<U;k++){let O=3*m[k],z=o[O+0],V=o[O+1],X=o[O+2];S*z+y*V+w*X>a&&(P+=z,C+=V,R+=X)}let F=1/(Math.sqrt(P*P+C*C+R*R)||1);_[3*T+0]=P*F,_[3*T+1]=C*F,_[3*T+2]=R*F}}return t.setAttribute("normal",new $e(_,3,!1)),t}var r0=[1,1,1],Up=[.045,.065,.09],Gn=[.075,.078,.088],au=[.04,.042,.048],sr=[.72,.74,.78],uy=[.95,.94,.9],Lp=[.72,.035,.03],Dp=[.92,.92,.9];var Fp=[.08,.3,.95],Np=[.9,.06,.07],fy=[.018,.075,.26],es={car:{wx:[1.36,-1.3],r:.32,side:.88,rail:[-1.5,.3,1.71],nose:[2.16,.7],tail:[-2.14,.86],st:[[-2.16,.72,.8,.7,.56,"b"],[-2.1,.9,.96,.83,.7,"b"],[-2.02,.98,1.08,.87,.72,"rg"],[-1.74,1.01,1.6,.88,.66,"q"],[-1.54,1.01,1.65,.88,.67,"g"],[-.64,.99,1.68,.88,.67,"p"],[-.54,.99,1.68,.88,.67,"g"],[.3,.97,1.67,.88,.66,"p"],[.38,.97,1.66,.88,.66,"g"],[.6,.97,1.62,.88,.65,"ws"],[1.3,.96,1.05,.87,.74,"b"],[1.78,.9,.99,.85,.72,"b"],[2.08,.8,.87,.8,.66,"b"],[2.2,.62,.68,.68,.55]]},hatch:{wx:[1.16,-1.16],r:.29,side:.83,nose:[1.82,.66],tail:[-1.8,.86],st:[[-1.83,.7,.78,.68,.54,"b"],[-1.78,.9,.97,.78,.66,"rg"],[-1.36,.99,1.44,.82,.6,"q"],[-1.16,.97,1.5,.83,.62,"g"],[-.36,.94,1.54,.83,.62,"p"],[-.28,.94,1.54,.83,.62,"g"],[.34,.92,1.5,.83,.61,"ws"],[1.02,.9,.99,.82,.7,"b"],[1.46,.84,.92,.8,.68,"b"],[1.74,.74,.81,.75,.62,"b"],[1.86,.58,.64,.64,.52]]},suv:{wx:[1.46,-1.36],r:.38,side:.94,lift:.1,clad:!0,rail:[-1.6,.3,1.87],nose:[2.34,.86],tail:[-2.3,1.02],st:[[-2.32,.84,.92,.78,.6,"b"],[-2.26,1.06,1.12,.9,.76,"rg"],[-1.92,1.16,1.74,.93,.7,"q"],[-1.66,1.14,1.81,.94,.72,"g"],[-.72,1.11,1.84,.94,.72,"p"],[-.6,1.11,1.84,.94,.72,"g"],[.28,1.08,1.82,.94,.71,"p"],[.38,1.08,1.8,.94,.71,"g"],[.58,1.08,1.77,.94,.7,"ws"],[1.24,1.07,1.17,.93,.82,"b"],[1.86,1.03,1.12,.92,.8,"b"],[2.24,.94,1.02,.87,.74,"b"],[2.38,.72,.8,.76,.62]]},mpvLux:{wx:[1.52,-1.5],r:.34,side:.92,bigGrille:!0,nose:[2.44,.74],tail:[-2.42,1.06],st:[[-2.44,.8,.9,.8,.64,"b"],[-2.4,1.02,1.1,.88,.74,"rg"],[-2.16,1.06,1.8,.91,.72,"q"],[-1.9,1.06,1.88,.92,.75,"g"],[-.76,1.04,1.91,.92,.75,"p"],[-.66,1.04,1.91,.92,.75,"g"],[.5,1.02,1.89,.92,.74,"p"],[.6,1.02,1.88,.92,.74,"g"],[.98,1.02,1.8,.92,.72,"ws"],[1.72,1,1.1,.91,.8,"b"],[2.18,.95,1.03,.89,.76,"b"],[2.4,.84,.92,.84,.7,"b"],[2.48,.6,.68,.76,.62]]},sedan:{wx:[1.44,-1.4],r:.32,side:.91,nose:[2.36,.66],tail:[-2.36,.86],st:[[-2.38,.7,.78,.74,.58,"b"],[-2.32,.88,.95,.84,.7,"b"],[-1.78,.93,1.03,.89,.72,"rg"],[-1.06,.93,1.39,.91,.62,"g"],[-.5,.92,1.45,.91,.64,"p"],[-.4,.92,1.46,.91,.64,"g"],[.22,.9,1.42,.91,.63,"ws"],[1.06,.88,.97,.9,.74,"b"],[1.72,.82,.91,.88,.72,"b"],[2.22,.72,.79,.82,.66,"b"],[2.4,.56,.62,.68,.54]]},evMicro:{wx:[.98,-.98],r:.27,side:.75,blackRoof:!0,nose:[1.46,.78],tail:[-1.46,.92],st:[[-1.48,.72,.8,.62,.5,"b"],[-1.44,.96,1.04,.7,.58,"rg"],[-1.2,1,1.5,.74,.55,"q"],[-.96,.98,1.59,.75,.57,"g"],[.02,.95,1.63,.75,.58,"p"],[.1,.95,1.63,.75,.58,"g"],[.42,.95,1.57,.75,.56,"ws"],[1.08,.94,1.04,.74,.62,"b"],[1.36,.84,.93,.7,.58,"b"],[1.48,.62,.7,.62,.5]]},pickup:{wx:[1.5,-1.36],r:.37,side:.9,lift:.1,clad:!0,nose:[2.4,.86],tail:[-2.46,.86],st:[[-2.48,.96,1,.86,.8,"bed"],[-2.4,1.04,1.08,.9,.84,"bed"],[-.92,1.04,1.08,.9,.84,"b"],[-.84,1.04,1.1,.9,.78,"rg"],[-.66,1.04,1.66,.9,.67,"g"],[-.02,1.04,1.74,.9,.69,"p"],[.08,1.04,1.74,.9,.69,"g"],[.62,1.04,1.7,.9,.68,"ws"],[1.22,1.03,1.12,.89,.78,"b"],[1.9,1,1.08,.88,.76,"b"],[2.3,.92,.99,.84,.7,"b"],[2.44,.72,.78,.74,.6]]},vanCommuter:{wx:[1.56,-1.5],r:.35,side:.94,nose:[2.56,.7],tail:[-2.54,.98],st:[[-2.56,1.1,2.06,.86,.74,"q"],[-2.48,1.14,2.16,.93,.8,"q"],[-2.22,1.14,2.22,.94,.82,"g"],[-1.02,1.13,2.25,.94,.83,"p"],[-.92,1.13,2.25,.94,.83,"g"],[.5,1.12,2.24,.94,.82,"p"],[.62,1.12,2.23,.94,.82,"g"],[1.24,1.12,2.12,.94,.79,"ws"],[2.02,1.1,1.22,.93,.8,"b"],[2.46,.92,1.02,.89,.74,"b"],[2.6,.6,.68,.78,.64]]}};es.taxi={...es.car,rail:null,crown:1.68};es.patwal={...es.sedan,livery:"police",bar:1.46,strobe:4};es.ambulance={...es.vanCommuter,livery:"ambulance",bar:2.18,barX:.95,strobe:5,st:es.vanCommuter.st.map((i,e)=>e===2||e===4?[...i.slice(0,5),"q"]:e===3?[...i.slice(0,5),"q"]:i)};function ou(i,e,t,n,s){let r=i.index?i.toNonIndexed():i,a=r.attributes.position.count,c=new Float32Array(a*3);r.deleteAttribute("uv");for(let l=0;l<a;l++)c.set(e,l*3);r.setAttribute("color",new $e(c,3));for(let[l,o]of[["aLight",t],["aPaint",n],["aMatId",s]])r.setAttribute(l,new $e(new Float32Array(a).fill(o),1));return r}var dy=(i,[e,t,n,s,r])=>{let a=i.lift||0,c=n-t>.3;return[[e,.2+a,s*.93],[e,.36+a,s*.985],[e,.36+a+(t-.36-a)*.5,s],[e,t,s*.97],c?[e,n-.1,s*.97+(r-s*.97)*.84]:[e,t+(n-t)*.5,(s*.97+r)/2],[e,n-.015,r],[e,n+.035,0]]};function py(i,e){let t=i.livery?[.9,.91,.91]:r0,n=i.livery?0:1,s=[],r=[],a=[],c=[],l=[],o=(_,x,E,S,[y,w,L])=>{for(let T of S?[[_,x,E],[_,E,S]]:[[_,x,E]])for(let M of T)s.push(...M),r.push(...y),a.push(0),c.push(w),l.push(L)},h=[t,n,0],f=[Up,0,1],p=[Gn,0,4],d=[fy,0,0],g=i.blackRoof?p:h,u=e?i.st.filter((_,x,E)=>x===0||_[5]!=="g"||E[x-1][5]!=="p"):i.st,b=u.map(_=>dy(i,_)),m=(_,x,E)=>_===0?p:_===1?i.clad&&x!=="x"?i.livery?d:h:i.livery==="police"?d:h:_===2?i.livery==="police"&&E>1.2?d:h:_===3?x==="g"||x==="ws"?f:x==="p"?p:h:_===4?g:x==="ws"||x==="rg"?f:x==="bed"?p:x==="b"?h:g;for(let _=0;_+1<b.length;_++){let x=e&&u[_][5]==="p"?"g":u[_][5],E=u[_][0];for(let S=0;S<6;S++){let y=b[_][S],w=b[_+1][S],L=b[_+1][S+1],T=b[_][S+1],M=m(S,x,E);o(y,w,L,T,M);let P=C=>[C[0],C[1],-C[2]];o(P(y),P(T),P(L),P(w),M)}}for(let[_,x]of[[b[0],-1],[b[b.length-1],1]])for(let E=0;E<6;E++){let S=T=>[T[0],T[1],-T[2]],y=_[E],w=_[E+1],L=E===0?p:h;x>0?o(y,S(y),S(w),w,L):o(y,w,S(w),S(y),L)}let v=new nt;v.setAttribute("position",new He(s,3)),v.computeVertexNormals(),v=Ip(v,.62),v.setAttribute("color",new He(r,3));for(let[_,x]of[["aLight",a],["aPaint",c],["aMatId",l]])v.setAttribute(_,new He(x,1));return v}function Co(i,e){let t=i.st;for(let n=0;n+1<t.length;n++)if(e<=t[n+1][0]){let s=Math.max(0,(e-t[n][0])/(t[n+1][0]-t[n][0]));return t[n][3]+(t[n+1][3]-t[n][3])*s}return t[t.length-1][3]}function cu(i,e=!0,t=!1){let n=es[i],s=[py(n,t)],r=n.livery?0:1,{r:a,wx:c,nose:l,tail:o,side:h}=n,f=n.lift||0,p=(_,x,E,S,y,w,L,T=0,M=0,P=4,C=0)=>{let R=new Qt(_,x,E);C&&R.rotateZ(C),s.push(ou(R.translate(S,y,w),L,T,M,P))},d=l[0]-o[0],g=(l[0]+o[0])/2;p(d*.94,.16,h*1.7,g,.24+f,0,Gn);for(let _ of c)for(let x of[-1,1]){let E=Co(n,_),S=E+.004,y=e?16:t?6:8,w=T=>x<0?T.rotateY(Math.PI):T,L=(T,M,P,C)=>s.push(ou(w(T).translate(_,a,x*(S+M)),P,0,0,C));if(!t)L(new xs(a+.075,y,0,Math.PI),.004,Gn,4);else{L(new xs(a,y),.03,au,2);continue}if(s.push(ou(new en(a,a,.24,y,1,!0).rotateX(Math.PI/2).translate(_,a,x*(S-.085)),au,0,0,2)),L(new Vr(a*.62,a,y,1),.036,au,2),e){L(new xs(a*.64,12),.016,Gn,4),L(new Vr(a*.56,a*.66,y,1),.04,sr,3);for(let T=0;T<5;T++){let M=T/5*Math.PI*2;L(new Kn(a*.58,a*.13).translate(a*.3,0,0).rotateZ(M),.032,sr,3)}}else L(new xs(a*.64,y),.034,[.5,.52,.55],4)}let u=Co(n,l[0]-.1),b=Co(n,o[0]+.08),m=i==="vanCommuter"||i==="ambulance";for(let _ of[-1,1]){p(.22,.12,.34,l[0]-.08,l[1]+.08,_*(u-.21),uy,1,0,0,-.18),m?p(.08,.5,.16,o[0]-.02,o[1]+.12,_*(b-.13),Lp,2,0,0):p(.12,.15,.34,o[0]+.04,o[1],_*(b-.2),Lp,2,0,0,.12);let x=n.st.find(L=>L[5]==="ws"),E=x[1]+.1;if(p(.14,.12,.2,x[0]+.34,E,_*(x[3]+.06),n.livery?Gn:r0,0,r,0),!e)continue;let S=n.st.filter(L=>L[5]==="g"||L[5]==="p"),y=[S[0][0],...n.st.filter(L=>L[5]==="p").map(L=>L[0]+.04),x[0]+.45],w=.42+f;for(let L of y){let T=n.st.find(M=>M[0]>=L);p(.014,T[1]-w,.008,L,(T[1]+w)/2,_*(Co(n,L)-.006),Gn)}for(let L of y.slice(1))p(.17,.035,.035,L-.24,x[1]-.1,_*(Co(n,L)-.002),sr,0,0,3);p(y[y.length-1]-y[0],.02,.012,(y[0]+y[y.length-1])/2,x[1]+.012,_*(h*.97),sr,0,0,3),n.rail&&p(n.rail[1]-n.rail[0],.045,.045,(n.rail[0]+n.rail[1])/2,n.rail[2]-.01,_*(h*.7),sr,0,0,3),m||p(.1,.08,.2,l[0]-.02,.4+f,_*(u-.2),[.9,.9,.84],1,0,0)}let v=n.bigGrille?.42:.17;if(p(.06,v,u*1.02,l[0]+.02,l[1]-v/2+.09,0,Gn),p(.06,.12,u*1.2,l[0]+.01,.34+f,0,Gn),e){if(p(.03,.03,u*1.06,l[0]+.05,l[1]+.1,0,sr,0,0,3),n.bigGrille)for(let _=0;_<4;_++)p(.03,.022,u*.94,l[0]+.05,l[1]-.02-_*.09,0,sr,0,0,3);p(.03,.11,.42,l[0]+.06,.42+f,0,Dp,0,0,0)}if(p(.03,.12,.44,o[0]-.035,Math.max(.6+f,o[1]-.16),0,Dp,0,0,0),p(.08,.14,b*1.6,o[0],.36+f,0,Gn),m&&(p(.02,.62,b*1.35,o[0]-.035,1.66,0,Up,0,0,1),e&&p(.02,1.5,.02,o[0]-.045,1.2,0,Gn)),i==="pickup"){for(let _ of[-1,1])p(1.56,.06,.1,-1.66,1.12,_*.8,r0,0,1,0);p(.1,.06,1.6,-2.4,1.12,0,r0,0,1,0)}if(e&&!m&&!n.bar&&i!=="pickup"&&p(.18,.08,.04,n.st.find(_=>_[5]==="g")[0]+.1,n.st.find(_=>_[5]==="g")[2]+.06,0,Gn,0,0,4,-.25),n.crown&&(p(.3,.06,.62,-.18,n.crown+.03,0,Gn),p(.24,.17,.56,-.18,n.crown+.13,0,[1,.92,.7],3,0,0)),n.bar){let _=n.barX??-.2,x=n.bar,E=n.strobe===4?Fp:Np;p(.3,.07,1.22,_,x+.06,0,Gn);for(let S of[-1,1])p(.24,.14,.46,_,x+.16,S*.36,E,n.strobe,0,0);if(p(.24,.12,.24,_,x+.15,0,[.9,.92,.94],0,0,0),n.livery==="ambulance")for(let S of[-1,1])p(.16,.12,.34,-2.3,2.26,S*.52,E,5,0,0),p(3.3,.5,.012,-.5,1.64,S*.89,[.5,.58,.62],0,0,1),p(4.4,.13,.012,-.2,.98,S*.946,Np,0,0,0);if(n.livery==="police"){for(let S of[-1,1])p(.06,.07,.2,l[0]+.04,.6,S*.2,Fp,4,0,0);p(.02,.6,.02,-1.5,1.35,.3,Gn)}}return tt(s)}var my=Object.keys(es);function kp(){let i={};for(let e of my)i[e]=cu(e,!0),i[`_${e}Box`]=cu(e,!1),i[`_${e}Far`]=cu(e,!1,!0);return i}function Bp(i){let{TJW:e,TJB:t,TJS:n,DK:s,CHRM:r,TRIM:a,BUMP:c,HEAD:l,TAIL:o,AMB:h,prep:f,taperZ:p,sculptBody:d,addWheelFlares:g,box:u,ext:b,cyl:m,cap:v,ball:_,wheelSet:x,vehGeo:E,boxWheels:S}=i,y=[.64,.45,.32],w=[.14,.17,.24],L=[.09,.09,.1],T=[.8,.82,.85],M=[.12,.56,1],P=[1,.1,.1],C=(I,ne={})=>{let{x:ce=-.14,ySeat:G=.8,lean:j=-.18,jacketPt:oe=1,jacketCol:J=[1,1,1],helmetPt:te=3,helmetCol:H=[1,1,1],isSport:xe=!1,hasBackpack:ye=!1,isPillion:Ae=!1,gripX:ae=.36,gripY:Le=1.02,gripZ:Ie=.28,footX:Ee=.14,footY:N=.34,footZ:D=.21}=ne,$=xe?.38:.42,pe=G+(xe?.32:.37),le=ce+(xe?.1:Ae?.02:-.02),ve=le+Math.sin(-j)*.26+(xe?.08:.02),Re=pe+(xe?.3:.39);I.push(u(.24,.14,.32,ce,G+.06,0,w,0,0,0,0,4));for(let fe of[-1,1]){let Se=xe?ce+.24:Ae?ce+.2:ce+.28,De=xe?G-.08:G-.05,K=fe*.13,Ce=fe*(Ae?.19:.17),Me=Se-ce,Ne=De-(G+.04);I.push(v(.068,Math.max(.14,Math.hypot(Me,Ne)-.1),(ce+Se)*.5,(G+.04+De)*.5,(K+Ce)*.5,w,0,0,Math.atan2(Ne,Me)-Math.PI*.5,0,4));let Fe=Ee-Se,Ue=N-De;I.push(v(.054,Math.max(.16,Math.hypot(Fe,Ue)-.08),(Se+Ee)*.5,(De+N)*.5,(Ce+fe*D)*.5,w,0,0,Math.atan2(Ue,Fe)-Math.PI*.5,0,4)),I.push(u(.18,.08,.095,Ee+.04,N-.02,fe*D,L,0,0,0,0,4))}I.push(v(.155,$*.58,le,pe,0,J,0,oe,j,0,4)),I.push(u(.22,.14,.38,le+.02,pe+.14,0,J,0,oe,j,0,4));for(let fe of[-1,1]){let Se=le+.02,De=pe+.14,K=fe*.19,Ce=Ae?ce+.24:ae,Me=Ae?G+.22:Le,Ne=Ae?fe*.17:fe*Ie,Fe=Ce-Se,Ue=Me-De;I.push(v(.048,Math.max(.18,Math.hypot(Fe,Ue)-.08),(Se+Ce)*.5,(De+Me)*.5,(K+Ne)*.5,J,0,oe,Math.atan2(Ue,Fe)-Math.PI*.5,0,4)),I.push(_(.042,Ce,Me,Ne,xe?a:y,0,0,1,1,1,4))}I.push(m(.052,.058,.09,6,ve-.01,Re-.13,0,y,0,0,"y",0,4)),I.push(_(.152,ve,Re,0,H,0,te,xe?1.16:1.06,1.02,.96,0)),I.push(u(.09,.1,.22,ve+.125,Re+.005,0,s,0,0,xe?-.18:-.05,0,1)),xe&&I.push(u(.1,.05,.16,ve-.13,Re+.04,0,a,0,0,.25,0,4)),ye&&I.push(u(.16,.32,.27,le-.19,pe+.02,0,[.13,.14,.17],0,0,j,0,4))},R=(I,ne=2,ce=[1,1,1],G=!1)=>{let j=G?-.96:-.82;for(let oe of[.64,-.6])I.push(m(.28,.28,.125,10,oe,.28,0,[.05,.052,.056],0,0,"x",Math.PI*.5,2)),I.push(m(.16,.16,.135,8,oe,.28,0,r,0,0,"x",Math.PI*.5,3));for(let oe of[-1,1])I.push(m(.024,.024,.58,6,.54,.56,oe*.095,r,0,0,"z",.34,3));I.push(u(.32,.08,.16,.64,.56,0,ce,0,ne,.18)),I.push(u(.68,.1,.4,.06,.34,0,a,0,0,0,0,4)),I.push(b([[.36,.34],[.66,.38],[.76,.72],[.64,1],[.46,1],[.34,.62]],.42,.03,ce,0,ne,0,-1,{noseTaper:.24,tailTaper:.08,crownY:.015,swell:.06})),I.push(u(.22,.16,.36,.52,1.04,0,ce,0,ne)),I.push(m(.022,.022,.64,6,.44,1.04,0,a,0,0,"x",Math.PI*.5,4));for(let oe of[-1,1])I.push(m(.012,.012,.16,5,.48,1.14,oe*.22,a,0,0,"y",0,4)),I.push(u(.06,.08,.11,.47,1.22,oe*.26,a,0,0,0,0,4));I.push(u(.07,.14,.22,.77,.84,0,l,1,0,-.18)),I.push(b([[j,.58],[-.14,.46],[-.08,.72],[j+.06,.8]],.38,.025,ce,0,ne)),I.push(u(G?.86:.74,.13,.34,G?-.34:-.28,.78,0,[.09,.095,.11],0,0,.04,0,4)),I.push(m(.055,.048,.52,7,-.48,.36,.17,a,0,0,"z",Math.PI*.5+.16,4)),I.push(u(.07,.12,.22,j-.02,.72,0,o,2)),I.push(u(.04,.16,.18,j-.01,.52,0,[.08,.08,.09],0,0,.22,0,4))},F=()=>{let I=[];I.push(u(2.74,.11,1.48,0,.27,0,a)),I.push(b([[-1.44,.3],[1.44,.3],[1.52,.48],[1.5,.92],[1.24,1.06],[-1.34,1.06],[-1.5,.88],[-1.5,.44]],1.42,.06,[1,1,1],0,1,0,-1,{noseTaper:.14,tailTaper:.12,crownY:.04,swell:.04,wheelXs:[.98,-.98],wheelR:.26})),I.push(p(b([[-1.36,1],[1.22,1],[.84,1.56],[-1.24,1.56],[-1.4,1.24]],1.36,.04,s,0,0,0,1,{noseTaper:.12,tailTaper:.1,crownY:.03,swell:.015,rockerTuck:0}),1,1.58,.88)),I.push(p(b([[-1.26,1.54],[.84,1.54],[.74,1.62],[-1.18,1.62]],1.22,.03,[.09,.1,.12],0,0,0,0,{noseTaper:.09,tailTaper:.08,crownY:.035,swell:0,rockerTuck:0}),1.5,1.64,.96)),g(I,[.98,-.98],.28,.27,.74),I.push(u(.06,.065,1.36,1.53,.95,0,l,1));for(let ne of[-1,1])I.push(u(.08,.14,.24,1.54,.64,ne*.48,l,1)),I.push(u(.12,.09,.12,.86,1.06,ne*.78,[.09,.1,.12]));return I.push(u(.06,.075,1.32,-1.52,.96,0,o,2)),I.push(u(.07,.12,.24,-1.52,.62,.48,o,2)),I.push(u(.07,.12,.24,-1.52,.62,-.48,o,2)),x(I,[.98,-.98],.68,.26,.18,.73,[.88,.9,.92]),tt(I)},k=()=>{let I=[],ne=[.95,.96,.97],ce=[.05,.18,.46],G=[.94,.78,.1];I.push(u(4.26,.14,1.82,0,.34,0,a)),I.push(b([[-2.2,.36],[2.16,.36],[2.26,.56],[2.22,.92],[1.92,1.08],[1.14,1.14],[-1.96,1.16],[-2.22,1],[-2.26,.54]],1.72,.07,ne,0,0,0,-1,{noseTaper:.15,tailTaper:.12,crownY:.05,swell:.045,wheelXs:[1.4,-1.38],wheelR:.36})),g(I,[1.4,-1.38],.38,.37,.91),I.push(p(b([[-2.04,1.08],[1.12,1.08],[.46,1.68],[-1.84,1.7],[-2.06,1.44]],1.62,.04,s,0,0,0,1,{noseTaper:.12,tailTaper:.1,crownY:.035,swell:.02,rockerTuck:0}),1.08,1.72,.86)),I.push(p(b([[-1.84,1.66],[.46,1.64],[.34,1.75],[-1.76,1.76]],1.4,.03,ne,0,0,0,0,{noseTaper:.1,tailTaper:.08,crownY:.04,swell:0,rockerTuck:0}),1.62,1.78,.96));for(let j of[-1,1])I.push(u(.11,.62,.055,.8,1.39,j*.75,ne,0,0,.72,j*-.15)),I.push(u(.14,.54,.055,-1.92,1.4,j*.74,ne,0,0,-.32,j*-.15));I.push(m(.012,.018,.78,6,-1.56,2.12,.36,a,0,0,"y",0,4));for(let j of[-1,1])I.push(u(.16,.5,.07,2.34,.68,j*.42,a)),I.push(m(.032,.032,.94,8,2.36,.86,0,a,0,0,"x",Math.PI*.5,4));I.push(m(.032,.032,.94,8,2.38,.62,0,a,0,0,"x",Math.PI*.5,4)),I.push(u(.08,.1,.22,2.38,.84,.24,M,4)),I.push(u(.08,.1,.22,2.38,.84,-.24,P,5));for(let j of[-1,1])I.push(u(.14,.09,.08,-.18,1.79,j*.52,a));I.push(u(.24,.05,1.18,-.18,1.84,0,a)),I.push(u(.22,.13,.44,-.18,1.92,-.32,M,4)),I.push(u(.22,.13,.22,-.18,1.92,0,[.95,.96,.98],0,0,0,0,1)),I.push(u(.22,.13,.44,-.18,1.92,.32,P,5));for(let j of[-1,1])I.push(u(.11,.16,.36,2.26,.88,j*.62,l,1)),I.push(u(.1,.18,.42,-2.26,.96,j*.62,o,2)),I.push(u(.15,.1,.14,.88,1.16,j*.96,ne));return x(I,[1.4,-1.38],.84,.36,.24,.88,r),tt(I)},U=()=>{let I=[],ne=[.97,.97,.97],ce=[.86,.08,.1],G=[.06,.56,.28];I.push(u(4.86,.16,1.86,0,.34,0,c)),I.push(b([[-2.52,.38],[2.36,.38],[2.52,.56],[2.46,1.24],[2.02,2.02],[1.74,2.22],[-2.36,2.22],[-2.52,2.04]],1.82,.06,ne,0,0,0,-1,{noseTaper:.12,tailTaper:.07,crownY:.045,swell:.03,wheelXs:[1.56,-1.48],wheelR:.35})),g(I,[1.56,-1.48],.37,.36,.92),I.push(u(4.82,.22,2.02,-.06,1.02,0,ce,0,0)),I.push(u(4.8,.07,2.025,-.06,.86,0,G,0,0));for(let j of[-1,1])I.push(u(.46,.14,.04,-.55,1.56,j*1.015,ce,0,0)),I.push(u(.14,.46,.04,-.55,1.56,j*1.015,ce,0,0)),I.push(u(.14,.24,.1,2.1,1.48,j*1.08,a)),I.push(u(.12,.2,.34,2.54,.82,j*.66,l,1)),I.push(u(.1,.44,.22,-2.54,.96,j*.78,o,2));return I.push(u(.28,.08,1.66,-2.62,.4,0,T,0,0,0,0,5)),I.push(b([[2.32,1.24],[2.46,1.24],[2.04,1.98],[1.9,1.98]],1.72,0,s,0,0,0,1)),I.push(u(1.12,.66,2.02,1.58,1.58,0,s,0,0,0,0,1)),I.push(u(1.5,.56,2.02,-1.45,1.58,0,[.76,.82,.86],0,0,0,0,1)),I.push(u(.28,.07,1.28,1.52,2.27,0,a)),I.push(u(.24,.16,.48,1.52,2.38,-.34,P,5)),I.push(u(.24,.16,.48,1.52,2.38,.34,M,4)),I.push(u(.2,.12,.36,-2.28,2.32,-.52,P,5)),I.push(u(.2,.12,.36,-2.28,2.32,.52,M,4)),x(I,[1.56,-1.48],.84,.35,.24,.89,r),tt(I)},O=()=>{let I=[];I.push(u(4.94,.15,1.84,0,.34,0,c)),I.push(b([[-2.56,.38],[2.42,.38],[2.6,.58],[2.56,1.18],[2.06,1.98],[1.76,2.18],[-2.4,2.18],[-2.58,1.98]],1.8,.06,[1,1,1],0,1,0,-1,{noseTaper:.12,tailTaper:.07,crownY:.045,swell:.03,wheelXs:[1.6,-1.52],wheelR:.35})),g(I,[1.6,-1.52],.37,.36,.91),I.push(b([[2.42,1.2],[2.56,1.2],[2.08,1.94],[1.94,1.94]],1.72,0,s,0,0,0,1)),I.push(u(4.32,.68,2.02,-.22,1.56,0,s,0,0,0,0,1)),I.push(u(1.85,.18,1.1,-.35,2.28,0,[.88,.9,.92],0,0,0,0,4)),I.push(u(.1,.34,1.16,2.6,.78,0,r,0,0,0,0,3));for(let ne of[-1,1])I.push(u(.14,.22,.1,2.18,1.44,ne*1.05,a)),I.push(u(.12,.18,.34,2.61,.84,ne*.66,l,1)),I.push(u(.1,.42,.22,-2.58,.94,ne*.76,o,2));return x(I,[1.6,-1.52],.84,.35,.24,.88,r),tt(I)},z=(I,ne,ce=1,G=0,j=!1)=>{let oe=j?2.86:2.64;I.push(u(7.35,.26,.98,-.35+G,.84,0,[.1,.105,.12],0,0,0,0,4)),I.push(u(.28,.38,2.28,3.84+G,.68,0,c)),I.push(b([[1.76+G,.9],[3.76+G,.9],[3.88+G,1.12],[3.84+G,1.66],[3.66+G,oe-.12],[3.46+G,oe],[1.84+G,oe],[1.74+G,oe-.12]],2.14,.075,ne,0,ce,0,-1,{noseTaper:.09,tailTaper:0,crownY:.04,swell:.015})),I.push(b([[3.68+G,1.68],[3.85+G,1.68],[3.68+G,oe-.18],[3.54+G,oe-.18]],2.02,0,s,0,0,0,1)),I.push(u(1.16,.68,2.36,2.74+G,oe-.56,0,s,0,0,0,0,1)),I.push(u(.24,.11,2.14,3.74+G,oe-.1,0,a,0,0,-.26)),I.push(u(.1,.48,1.56,3.87+G,1.28,0,a));for(let J of[1.16,1.28,1.4])I.push(u(.12,.045,1.46,3.89+G,J,0,r,0,0,0,0,3));for(let J of[-1,1])I.push(u(.14,.44,.09,3.52+G,2.04,J*1.24,a)),I.push(m(.018,.018,.34,6,3.52+G,2.26,J*1.15,r,0,0,"x",J*.42,3)),I.push(u(.52,.07,.22,2.78+G,.58,J*1.08,r,0,0,0,0,3)),I.push(u(2.42,.08,.58,-2.14+G,1.04,J*.96,a)),I.push(u(.12,.2,.36,3.9+G,.72,J*.8,l,1)),I.push(u(.08,.2,.4,-4.06+G,.86,J*.86,o,2)),I.push(m(.22,.22,.9,10,.72+G,.72,J*.78,[.22,.24,.28],0,0,"z",Math.PI*.5,4));x(I,[2.85+G],1,.46,.28,null,r,!1),x(I,[-1.55+G,-2.72+G],1,.46,.25,null,r,!0)},V=()=>{let I=[],ne=[.46,.3,.15],ce=[.24,.16,.09];z(I,[1,1,1],1),I.push(u(5.6,.18,2.34,-1.24,1.04,0,ce,0,0,0,0,4)),I.push(u(5.58,.96,2.32,-1.24,1.58,0,ne,0,0,0,0,4));for(let j of[-3.98,-2.62,-1.24,.14,1.5])I.push(u(.12,1.02,2.36,j,1.58,0,a));I.push(b([[-1.14,0],[1.14,0],[1.14,.86],[.88,1.24],[.36,1.42],[-.36,1.42],[-.88,1.24],[-1.14,.86]],5.42,.03,[1,1,1],0,2,0,4));let G=I.pop();G.rotateY(Math.PI*.5),G.translate(-1.24,2.02,0),I.push(G);for(let j of[-3.3,-1.95,-.6,.75])I.push(u(.07,.84,2.31,j,2.45,0,a));return tt(I)},X=()=>{let I=[],ne=[.94,.95,.96];z(I,[1,1,1],1,0,!0),I.push(u(.54,1.35,1.72,1.05,1.62,0,a)),I.push(u(.62,1.68,1.88,-3.26,1.78,0,a));let ce=(J,te)=>new Pe(J,te),G=[ce(.02,-2.5),ce(.58,-2.42),ce(1.06,-1.55),ce(1.18,-.45),ce(1.14,.65),ce(.86,1.65),ce(.56,2.4),ce(.46,2.52)],j=new Qa(G,16);j.rotateZ(Math.PI*.5-.26),j.translate(-1.08,2.34,0),I.push(f(j,ne,0,0,0)),I.push(m(.36,.42,.56,10,1.12,1.88,0,[.18,.2,.24],0,0,"z",Math.PI*.5-.26,4));let oe=new en(1.195,1.205,.88,16);oe.rotateZ(Math.PI*.5-.26),oe.translate(-.78,2.26,0),I.push(f(oe,[1,1,1],0,1,0));for(let[J,te,H]of[[-2.14,2.64,1.12],[.22,2,1.14]]){let xe=new en(H,H,.14,16);xe.rotateZ(Math.PI*.5-.26),xe.translate(J,te,0),I.push(f(xe,r,0,0,3))}I.push(m(.28,.28,.96,12,1.02,2.48,0,[.76,.78,.82],0,0,"x",Math.PI*.5,5)),I.push(u(.68,.64,.94,-3.56,3.06,0,a)),I.push(u(1.15,.22,.42,-3.88,1.72,0,T,0,0,.42,0,5));for(let J of[.56,.84])I.push(m(.022,.022,2.15,6,-3.68,2.02,J,r,0,0,"y",0,3));return tt(I)},ee=()=>{let I=[],ne=[.84,.08,.1],ce=[.96,.96,.97],G=[.06,.34,.74];z(I,ne,0,0,!0);let j=new en(1.06,1.06,5.15,16);j.rotateZ(Math.PI*.5),j.scale(1,.86,1.08),j.translate(-1.26,2.08,0),I.push(f(j,ce,0,0,0));let oe=new en(1.072,1.072,1.65,16);oe.rotateZ(Math.PI*.5),oe.scale(1,.86,1.08),oe.translate(-2.98,2.08,0),I.push(f(oe,ne,0,0,0));let J=new en(1.076,1.076,.42,16);J.rotateZ(Math.PI*.5),J.scale(1,.86,1.08),J.translate(-1.96,2.08,0),I.push(f(J,G,0,0,0));for(let te of[-3.4,-1.8,-.2,1]){let H=new en(1.084,1.084,.08,16);H.rotateZ(Math.PI*.5),H.scale(1,.86,1.08),H.translate(te,2.08,0),I.push(f(H,T,0,0,5)),I.push(u(.18,.42,1.56,te,1.08,0,a))}for(let te of[-3.84,1.32])I.push(_(1.02,te,2.08,0,te<0?ne:ce,0,0,.36,.86,1.08,0));I.push(u(4.85,.08,.76,-1.26,3.04,0,T,0,0,0,0,5));for(let te of[-2.85,-1.26,.32])I.push(m(.24,.24,.18,12,te,3.12,0,a,0,0,"y",0,4)),I.push(m(.18,.18,.06,10,te,3.22,0,r,0,0,"y",0,3));for(let te of[-1,1]){I.push(u(4.8,.055,.05,-1.26,3.22,te*.42,r,0,0,0,0,3));for(let H of[-3.5,-1.26,.98])I.push(m(.02,.02,.2,6,H,3.12,te*.42,r,0,0,"y",0,3));I.push(m(.11,.11,4.45,10,-1.24,1.24,te*1.08,T,0,0,"z",Math.PI*.5,5))}I.push(u(1.18,.56,.38,-.45,1.18,-.96,[.16,.18,.22]));for(let te of[-.22,.22])I.push(m(.022,.022,2.18,6,-4.2,2,te,r,0,0,"y",0,3));return I.push(u(.22,.24,2.18,-4.08,.64,0,ne)),tt(I)},re=()=>{let I=[],ne=[.34,.3,.25];z(I,[1,1,1],1,0,!0),I.push(b([[-3.94,1.04],[1.46,1.04],[1.46,2.52],[2.42,2.94],[2.42,3.08],[1.34,2.74],[-3.82,2.66],[-4.06,1.48]],2.24,.04,[1,1,1],0,2,0,4));for(let ce of[-3.35,-2.15,-.95,.25,1.32])I.push(u(.14,1.54,2.36,ce,1.84,0,[.22,.23,.25],0,0,0,0,4));return I.push(b([[-3.55,2.56],[1.18,2.56],[.4,3.16],[-1.3,3.28],[-2.9,3.04]],1.96,.06,ne,0,0,0,4)),tt(I)},Z=()=>{let I=[],ne=[.95,.4,.12],ce=[.95,.95,.94];z(I,ne,0,0,!1),I.push(u(4.25,1.98,2.3,-.58,2.02,0,ne,0,0,0,0,0)),I.push(u(4.28,.34,2.34,-.58,2.06,0,ce,0,0,0,0,0));for(let G of[-2.4,-1.2,0,1.2])I.push(u(.12,1.92,2.36,G,2.02,0,[.78,.32,.09],0,0,0,0,4));I.push(b([[-3.98,1.02],[-2.7,1.02],[-2.7,3.02],[-3.44,2.98],[-4.06,1.92]],2.24,.04,ne,0,0,0,0));for(let G of[-1,1])I.push(m(.065,.065,1.38,8,-2.74,2.38,G*1.2,r,0,0,"z",.52,3)),I.push(m(.025,.025,.92,6,-4.06,1.56,G*1.04,r,0,0,"y",0,3));return I.push(u(.28,.08,2.1,-4.1,.58,0,T,0,0,0,0,5)),I.push(u(.24,.16,.62,2.86,2.74,0,h,3)),tt(I)},ue=()=>{let I=[],ne=[.8,.07,.09],ce=[.97,.97,.97],G=[.85,.68,.22];I.push(u(7.5,.26,1.04,-.3,.84,0,a)),I.push(u(.36,.42,2.34,3.86,.7,0,ce)),I.push(b([[.86,.9],[3.76,.9],[3.88,1.14],[3.84,1.72],[3.66,2.8],[3.44,2.92],[.92,2.92],[.84,2.78]],2.22,.07,ne,0,0,0,-1,{noseTaper:.09,tailTaper:0,crownY:.04,swell:.015})),I.push(b([[3.68,1.72],[3.85,1.72],[3.68,2.72],[3.54,2.72]],2.08,0,s,0,0,0,1)),I.push(u(2.26,.68,2.42,2.26,2.24,0,s,0,0,0,0,1)),I.push(u(.14,.74,2.44,2.22,2.24,0,ne)),I.push(u(.58,1.76,2.12,.5,1.82,0,[.16,.18,.21],0,0,0,0,4));for(let j of[-1,1]){I.push(u(.46,.94,.06,.5,1.76,j*1.08,T,0,0,0,0,5));for(let oe of[1.44,1.66])I.push(m(.08,.08,.14,8,.5,oe,j*1.14,G,0,0,"x",Math.PI*.5,3))}I.push(b([[-4.04,.94],[.22,.94],[.22,2.94],[-3.88,2.94],[-4.06,2.78]],2.26,.05,ne,0,0,0,-1,{noseTaper:0,tailTaper:.04,crownY:.03,swell:.015}));for(let j of[-3.22,-1.86,-.5]){I.push(u(1.06,1.24,2.37,j,1.76,0,T,0,0,0,0,5));for(let oe=1.28;oe<=2.26;oe+=.16)I.push(u(1.02,.025,2.39,j,oe,0,[.58,.6,.64],0,0,0,0,5));I.push(u(.84,.045,2.4,j,1.22,0,r,0,0,0,0,3))}I.push(m(.18,.24,.34,10,-.45,3.14,0,ne,0,0,"y",0,0)),I.push(m(.11,.11,.56,10,-.22,3.36,0,G,0,0,"z",Math.PI*.5-.32,3));for(let j of[-3.4,-1.2,.05])I.push(u(.12,.22,.96,j,3.04,.32,a));for(let j of[-.04,.68])I.push(u(5.1,.12,.07,-1.6,3.16,j,T,0,0,0,0,5));for(let j=-3.95;j<=.75;j+=.52)I.push(u(.05,.05,.72,j,3.16,.32,r,0,0,0,0,3));I.push(u(.28,.07,1.56,3.18,3,0,a)),I.push(u(.24,.18,.56,3.18,3.12,-.44,P,5)),I.push(u(.24,.18,.56,3.18,3.12,.44,M,4)),I.push(u(.1,.14,.28,3.92,1.38,-.42,P,5)),I.push(u(.1,.14,.28,3.92,1.38,.42,M,4));for(let j of[-1,1])I.push(u(.14,.44,.09,3.52,2.1,j*1.28,a)),I.push(u(.12,.22,.38,3.92,.74,j*.84,l,1)),I.push(u(.1,.24,.4,-4.08,.92,j*.88,o,2));return x(I,[2.78],1.02,.47,.28,null,r,!1),x(I,[-1.52,-2.72],1.02,.47,.26,null,r,!0),tt(I)},we=()=>{let I=[];I.push(u(11.3,.24,2.4,0,.42,0,c)),I.push(b([[-5.68,.44],[5.58,.44],[5.72,.72],[5.68,2.28],[-5.68,2.28]],2.42,.06,[1,1,1],0,1,0,-1,{noseTaper:.06,tailTaper:.04,crownY:.02,swell:.015})),I.push(b([[-5.68,2.22],[5.66,2.22],[5.52,3.96],[5.24,4.12],[-.5,4.12],[-.56,3.16],[-5.68,3.16]],2.4,.06,e,0,0,0,-1,{noseTaper:.06,tailTaper:.04,crownY:.05,swell:.015})),I.push(b([[.35,4.14],[3.85,4.14],[3.5,4.38],[.7,4.38]],1.66,.04,[.84,.86,.88],0,0,0,4));for(let ne of[-1,1])I.push(u(5.1,.07,.07,-3.12,3.44,ne*1.18,r,0,0,0,0,3)),I.push(u(5.05,.42,.06,-3.12,3.18,ne*1.18,s,0,0,0,0,1));for(let ne=-5.1;ne<=-1.2;ne+=.92)for(let ce of[-1,1])I.push(u(.42,.14,.74,ne+.08,2.74,ce*.66,[.16,.18,.22],0,0,0,0,4)),I.push(u(.12,.56,.72,ne-.12,3.06,ce*.66,[1,1,1],0,1,.18,0,4)),I.push(m(.018,.018,.72,6,ne-.17,3.35,ce*.66,r,0,0,"x",Math.PI*.5,3));I.push(u(10.65,.86,2.6,.08,1.62,0,s,0,0,0,0,1)),I.push(u(5.96,1.02,2.58,2.58,3.24,0,s,0,0,0,0,1)),I.push(u(.1,1.08,2.26,5.66,1.56,0,s,0,0,0,0,1)),I.push(u(.1,1.12,2.22,5.56,3.26,0,s,0,0,.08,0,1)),I.push(u(.08,.24,1.58,5.68,2.38,0,h,3));for(let ne of[-1,1])I.push(u(.12,.2,.42,5.74,.78,ne*.86,l,1)),I.push(u(.1,.34,.32,-5.74,1.04,ne*.92,o,2)),I.push(u(.24,.34,.1,5.84,2.08,ne*1.24,a));return x(I,[3.65],1.08,.48,.28,1.14,r,!1),x(I,[-2.55,-3.8],1.08,.48,.26,1.14,r,!0),tt(I)},Y=()=>{let I=[];I.push(u(11.3,.22,2.4,0,.44,0,c)),I.push(b([[-5.66,.48],[5.52,.48],[5.72,.82],[5.64,2.38],[5.38,3.54],[5.08,3.66],[-5.46,3.66],[-5.68,3.44]],2.4,.08,[1,1,1],0,1,0,-1,{noseTaper:.07,tailTaper:.04,crownY:.05,swell:.02})),I.push(u(10.82,1.14,2.62,-.06,2.74,0,s,0,0,0,0,1)),I.push(b([[5.36,1.44],[5.66,1.44],[5.4,3.48],[5.16,3.48]],2.24,0,s,0,0,0,1)),I.push(u(.14,.16,2.36,5.56,2.66,0,[1,1,1],0,1)),I.push(u(.1,.22,1.44,5.54,2.86,0,h,3));for(let ne of[-1,1])I.push(u(2.2,.14,.06,3.95,2.56,ne*1.315,r,0,0,-.34,0,3)),I.push(u(5.4,.05,.05,.2,1.54,ne*1.315,r,0,0,0,0,3)),I.push(u(.14,.22,.46,5.74,.86,ne*.86,l,1)),I.push(u(.1,.36,.38,-5.74,1.18,ne*.88,o,2)),I.push(u(.26,.34,.1,5.84,2.2,ne*1.24,a));return I.push(b([[-2.2,3.68],[2.4,3.68],[1.95,3.98],[-1.75,3.98]],1.66,.04,e,0,0,0,4)),x(I,[3.62],1.08,.49,.28,1.14,r,!1),x(I,[-2.7,-3.92],1.08,.49,.26,1.14,r,!0),tt(I)},he=()=>{let I=[];I.push(u(11.35,.18,2.4,0,.36,0,c)),I.push(b([[-5.68,.38],[5.58,.38],[5.74,.72],[5.66,2.86],[5.44,3.16],[-5.5,3.16],[-5.7,2.94]],2.4,.06,e,0,0,0,-1,{noseTaper:.07,tailTaper:.04,crownY:.05,swell:.02})),I.push(u(11.38,.72,2.58,-.02,.92,0,[1,1,1],0,1)),I.push(u(10.88,1.14,2.59,-.02,2.26,0,s,0,0,0,0,1)),I.push(u(.1,1.38,2.26,5.68,2.12,0,s,0,0,.08,0,1)),I.push(u(.08,.26,1.72,5.68,2.94,0,h,3)),I.push(b([[-3.85,3.18],[3.55,3.18],[3.15,3.46],[-3.45,3.46]],1.86,.04,[.9,.92,.94],0,0,0,4)),I.push(u(6.9,.07,1.94,-.15,3.24,0,[1,1,1],0,1));for(let ne of[-1,1])I.push(u(.12,.2,.42,5.76,.78,ne*.86,l,1)),I.push(u(.1,.34,.34,-5.74,1.06,ne*.9,o,2)),I.push(u(.24,.32,.1,5.84,1.98,ne*1.24,a));return x(I,[3.6,-3.15],1.08,.48,.28,1.14,r,!1),tt(I)},A=()=>{let I=[];return R(I,2,[1,1,1],!0),I.push(u(.04,.14,.08,.48,1.15,-.08,a,0,0,-.25)),C(I,{x:-.06,ySeat:.8,lean:-.14,jacketPt:1,helmetPt:1,hasBackpack:!1}),I.push(u(.46,.46,.48,-.64,1.08,0,[1,1,1],0,1,0,0,4)),I.push(u(.48,.08,.5,-.64,1.32,0,a,0,0,0,0,4)),I.push(u(.49,.06,.51,-.64,1.08,0,[.95,.96,.96],0,0,0,0,4)),tt(I)},q=()=>{let I=[];return R(I,0,[.16,.17,.2],!0),C(I,{x:.02,ySeat:.8,lean:-.14,jacketPt:1,helmetPt:3,footX:.24,footY:.34}),C(I,{x:-.44,ySeat:.84,lean:-.06,jacketPt:2,helmetPt:0,helmetCol:[.88,.88,.9],isPillion:!0,footX:-.24,footY:.36,footZ:.24}),tt(I)},Q=()=>{let I=[];for(let ne of[.72,-.66])I.push(m(.3,.3,.16,10,ne,.3,0,[.05,.052,.056],0,0,"x",Math.PI*.5,2)),I.push(m(.17,.17,.17,8,ne,.3,0,r,0,0,"x",Math.PI*.5,3));return I.push(b([[.36,.36],[.84,.44],[.94,.78],[.76,1.12],[.5,1.12],[.34,.64]],.54,.04,[1,1,1],0,2)),I.push(u(.06,.42,.42,.68,1.28,0,s,0,0,.36,0,1)),I.push(u(.84,.28,.44,.02,.48,0,a,0,0,0,0,4)),I.push(b([[-.94,.58],[-.14,.46],[-.08,.78],[-.88,.88]],.48,.035,[1,1,1],0,2)),I.push(u(.86,.16,.4,-.32,.84,0,[.08,.085,.1],0,0,.06,0,4)),I.push(m(.07,.058,.58,7,-.48,.4,.24,a,0,0,"z",Math.PI*.5+.18,4)),I.push(u(.08,.14,.32,.94,.86,0,l,1)),I.push(u(.08,.14,.3,-.96,.76,0,o,2)),C(I,{x:-.14,ySeat:.84,lean:-.08,jacketPt:1,helmetPt:3,gripX:.42,gripY:1.08,gripZ:.32,footX:.24,footY:.36,hasBackpack:!0}),tt(I)},de=()=>{let I=[];I.push(m(.32,.32,.14,10,.72,.32,0,[.05,.052,.056],0,0,"x",Math.PI*.5,2)),I.push(m(.2,.2,.15,8,.72,.32,0,[.76,.78,.82],0,0,"x",Math.PI*.5,3)),I.push(m(.32,.32,.18,10,-.68,.32,0,[.05,.052,.056],0,0,"x",Math.PI*.5,2)),I.push(m(.2,.2,.19,8,-.68,.32,0,[.76,.78,.82],0,0,"x",Math.PI*.5,3));for(let ne of[-1,1])I.push(m(.028,.024,.64,6,.6,.6,ne*.1,[.82,.68,.22],0,0,"z",.36,3));return I.push(u(.56,.4,.34,.04,.48,0,[.14,.15,.17],0,0,0,0,4)),I.push(b([[.24,.44],[.84,.56],[.96,.86],[.68,1.06],[.34,1.02],[-.14,.86],[-.18,.56]],.44,.03,[1,1,1],0,2)),I.push(u(.22,.16,.32,.76,1.08,0,s,0,0,.62,0,1)),I.push(b([[-.98,.98],[-.42,.76],[-.14,.78],[-.88,1.06]],.3,.025,[1,1,1],0,2)),I.push(m(.06,.045,.56,7,-.52,.48,.2,r,0,0,"z",Math.PI*.5+.36,3)),I.push(u(.08,.11,.28,.96,.84,0,l,1)),I.push(u(.07,.09,.2,-.98,.98,0,o,2)),C(I,{x:-.22,ySeat:.82,lean:-.58,jacketPt:1,helmetPt:3,isSport:!0,gripX:.44,gripY:.92,gripZ:.28,footX:-.26,footY:.42,footZ:.22}),tt(I)},_e=()=>{let I=[],ne=[.16,.56,.88],ce=[.06,.28,.64],G=[.68,.52,.34],j=[.18,.24,.3];R(I,2,[1,1,1],!0),C(I,{x:-.02,ySeat:.8,lean:-.14,jacketPt:1,helmetPt:3}),I.push(u(.62,.1,.86,-.58,.84,0,j,0,0,0,0,4));for(let oe of[-1,1])I.push(u(.62,.44,.26,-.58,.72,oe*.34,j,0,0,0,0,4)),I.push(m(.135,.135,.38,8,-.56,1.04,oe*.34,ne,0,0,"y",0,1)),I.push(m(.055,.075,.1,7,-.56,1.26,oe*.34,ce,0,0,"y",0,0));return I.push(u(.46,.36,.4,-.58,1.08,0,G,0,0,0,0,4)),tt(I)},ie=()=>{let I=[],ne=[.88,.3,.08],ce=[.14,.13,.12],G=[.88,.84,.74];I.push(b([[-1.08,.28],[.82,.28],[1.14,.44],[1.16,.96],[.72,1.02],[-1.06,.96],[-1.14,.56]],1.24,.06,ne,0,0)),I.push(u(.12,.08,1.18,1.22,.46,0,r,0,0,0,0,3)),I.push(m(.24,.24,.22,8,.94,.38,0,ne,0,0,"x",Math.PI*.5)),I.push(u(.08,.58,1.08,.86,1.32,0,s,0,0,.14,0,1)),I.push(u(.1,.62,.08,.84,1.32,0,ne,0,0,.14)),I.push(b([[-1.12,1.66],[.78,1.66],[.64,1.84],[-1.02,1.84]],1.32,.04,ce,0,0,0,4));for(let j of[-1,1])I.push(u(.08,.78,.08,-1.04,1.3,j*.6,ne)),I.push(u(.08,.76,.08,.54,1.3,j*.58,ne)),I.push(u(1.52,.1,.08,-.26,1.64,j*.64,G,0,0,0,0,4)),I.push(u(.06,.12,.22,-1.16,.74,j*.44,o,2));return I.push(v(.13,.28,.24,1.12,0,[.22,.34,.52],0,0,0,0,4)),I.push(_(.11,.26,1.44,0,y,0,0,1,1.08,.96,4)),I.push(u(.08,.16,.2,1.2,.86,0,l,1)),I.push(m(.22,.22,.13,8,.94,.22,0,[.05,.05,.06],0,0,"x",Math.PI*.5,2)),x(I,[-.74],.58,.22,.13,null,r),tt(I)},be=()=>{let I=[],ne=[.96,.8,.12],ce=[.94,.95,.94];I.push(u(3.86,.14,1.56,0,.3,0,c)),I.push(b([[-1.96,.34],[1.86,.34],[2,.54],[1.96,1.12],[1.68,1.78],[1.46,1.88],[-1.84,1.88],[-1.98,1.72]],1.54,.05,[1,1,1],0,1,0,-1,{noseTaper:.12,tailTaper:.07,crownY:.035,swell:.025,wheelXs:[1.26,-1.24],wheelR:.28})),g(I,[1.26,-1.24],.3,.29,.78),I.push(u(3.38,.1,1.52,-.18,1.88,0,ce,0,0)),I.push(u(3.98,.16,1.66,-.02,.96,0,ne,0,0)),I.push(u(.2,.16,.78,1.46,1.98,0,ne,3)),I.push(b([[1.82,1.14],[1.96,1.14],[1.68,1.76],[1.56,1.76]],1.44,0,s,0,0,0,1)),I.push(u(3.26,.54,1.66,-.26,1.44,0,s,0,0,0,0,1)),I.push(u(.86,1.14,.08,-.22,1.1,-.8,[.05,.055,.07],0,0,0,0,4));for(let G of[-1,1])I.push(u(.1,.16,.28,2.02,.78,G*.54,l,1)),I.push(u(.08,.26,.24,-2,.84,G*.6,o,2)),I.push(u(.12,.18,.08,1.72,1.34,G*.88,a));return x(I,[1.26,-1.24],.7,.28,.18,.74,r),tt(I)};return{evMicro:F(),_evMicroBox:E([[2.96,.74,1.48,0,.66,0,[1,1,1],0,1],[2.4,.56,1.38,-.1,1.3,0,s,0,0,1],[2.04,.08,1.26,-.18,1.6,0,a],[.08,.1,1.32,1.5,.9,0,l,1],[.08,.1,1.28,-1.5,.92,0,o,2],...S([.98,-.98],.68,.26,.18)]),patwal:k(),_patwalBox:E([[4.44,.76,1.82,0,.74,0,[.95,.96,.97],0],[4.46,.24,1.85,0,.76,0,[.05,.18,.46],0],[2.66,.6,1.64,-.26,1.4,0,s,0,0,1],[.24,.14,.44,-.18,1.86,-.3,M,4],[.24,.14,.44,-.18,1.86,.3,P,5],[.09,.16,.36,2.24,.86,.6,l,1],[.09,.16,.36,2.24,.86,-.6,l,1],[.09,.18,.4,-2.24,.94,.6,o,2],[.09,.18,.4,-2.24,.94,-.6,o,2],...S([1.4,-1.38],.84,.35,.24)]),ambulance:U(),_ambulanceBox:E([[5.04,1.82,1.88,0,1.3,0,[.97,.97,.97],0],[5.06,.22,1.92,0,1.02,0,[.86,.08,.1],0],[.1,.66,1.68,2.5,1.62,0,s,0,0,1],[.24,.16,.48,1.52,2.34,-.34,P,5],[.24,.16,.48,1.52,2.34,.34,M,4],[.08,.18,.34,2.54,.82,.66,l,1],[.08,.18,.34,2.54,.82,-.66,l,1],[.08,.36,.22,-2.54,.96,.76,o,2],[.08,.36,.22,-2.54,.96,-.76,o,2],...S([1.56,-1.48],.84,.35,.24)]),vanCommuter:O(),_vanCommuterBox:E([[5.12,1.78,1.84,0,1.28,0,[1,1,1],0,1],[4.24,.64,1.88,-.22,1.56,0,s,0,0,1],[.1,.64,1.66,2.56,1.58,0,s,0,0,1],[.08,.18,.34,2.6,.84,.66,l,1],[.08,.18,.34,2.6,.84,-.66,l,1],[.08,.36,.22,-2.58,.94,.76,o,2],[.08,.36,.22,-2.58,.94,-.76,o,2],...S([1.6,-1.52],.84,.35,.24)]),truckBak:V(),_truckBakBox:E([[2.08,1.82,2.22,2.82,1.72,0,[1,1,1],0,1],[5.58,1.02,2.34,-1.24,1.58,0,[.46,.3,.15],0,0,4],[5.42,1.24,2.24,-1.24,2.66,0,[1,1,1],0,2,4],[.1,.68,1.96,3.84,2.02,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,l,1],[.08,.2,.36,3.9,.74,-.8,l,1],[.08,.22,.4,-4.06,.86,.84,o,2],[.08,.22,.4,-4.06,.86,-.84,o,2],...S([2.85,-1.55,-2.72],1.02,.46,.28)]),truckMixer:X(),_truckMixerBox:E([[2.08,1.94,2.22,2.82,1.8,0,[1,1,1],0,1],[4.6,1.9,2.06,-1.08,2.28,0,[.94,.95,.96],0],[1.1,1.96,2.1,-.8,2.28,0,[1,1,1],0,1],[.1,.72,1.96,3.84,2.12,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,l,1],[.08,.2,.36,3.9,.74,-.8,l,1],[.08,.22,.4,-4.06,.86,.84,o,2],[.08,.22,.4,-4.06,.86,-.84,o,2],...S([2.85,-1.55,-2.72],1.02,.46,.28)]),truckTank:ee(),_truckTankBox:E([[2.08,1.94,2.22,2.82,1.8,0,[.84,.08,.1],0],[3.5,1.76,2.2,-.42,2.08,0,[.96,.96,.97],0],[1.7,1.78,2.22,-3.02,2.08,0,[.84,.08,.1],0],[.1,.72,1.96,3.84,2.12,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,l,1],[.08,.2,.36,3.9,.74,-.8,l,1],[.08,.22,.4,-4.06,.86,.84,o,2],[.08,.22,.4,-4.06,.86,-.84,o,2],...S([2.85,-1.55,-2.72],1.02,.46,.28)]),truckDump:re(),_truckDumpBox:E([[2.08,1.94,2.22,2.82,1.8,0,[1,1,1],0,1],[5.4,1.62,2.28,-1.24,1.88,0,[1,1,1],0,2,4],[4.3,.48,1.92,-1.24,2.88,0,[.34,.3,.25],0,0,4],[.1,.72,1.96,3.84,2.12,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,l,1],[.08,.2,.36,3.9,.74,-.8,l,1],[.08,.22,.4,-4.06,.86,.84,o,2],[.08,.22,.4,-4.06,.86,-.84,o,2],...S([2.85,-1.55,-2.72],1.02,.46,.28)]),truckSampah:Z(),_truckSampahBox:E([[2.08,1.82,2.22,2.82,1.72,0,[.95,.4,.12],0],[5.52,1.98,2.3,-1.2,2.02,0,[.95,.4,.12],0],[4.2,.34,2.34,-.58,2.06,0,[.95,.95,.94],0],[.24,.16,.62,2.86,2.74,0,h,3],[.1,.68,1.96,3.84,2.02,0,s,0,0,1],[.08,.2,.36,3.9,.74,.8,l,1],[.08,.2,.36,3.9,.74,-.8,l,1],[.08,.22,.4,-4.06,.86,.84,o,2],[.08,.22,.4,-4.06,.86,-.84,o,2],...S([2.85,-1.55,-2.72],1.02,.46,.28)]),truckFire:ue(),_truckFireBox:E([[7.6,2.02,2.34,-.1,1.92,0,[.8,.07,.09],0],[7.64,.16,2.38,-.1,1.24,0,[.97,.97,.97],0],[4.2,1.18,2.37,-1.72,1.96,0,T,0,0,5],[5.2,.16,.8,-1.2,3.08,0,T,0,0,5],[.24,.18,.56,3.18,3.1,-.44,P,5],[.24,.18,.56,3.18,3.1,.44,M,4],[.1,.72,2.04,3.82,2.22,0,s,0,0,1],[.1,.22,.38,3.9,.74,.84,l,1],[.1,.22,.38,3.9,.74,-.84,l,1],[.1,.24,.4,-4.08,.92,.88,o,2],[.1,.24,.4,-4.08,.92,-.88,o,2],...S([2.78,-1.52,-2.72],1.02,.47,.28)]),busDouble:we(),_busDoubleBox:E([[11.36,1.84,2.46,0,1.36,0,[1,1,1],0,1],[6.2,1.84,2.44,2.58,3.16,0,e,0],[5.1,.96,2.42,-3.12,2.74,0,e,0],[10.6,.84,2.52,.08,1.62,0,s,0,0,1],[5.9,1,2.5,2.58,3.24,0,s,0,0,1],[.08,.24,1.56,5.68,2.38,0,h,3],[.1,.2,.42,5.74,.78,.86,l,1],[.1,.2,.42,5.74,.78,-.86,l,1],[.1,.34,.32,-5.74,1.04,.92,o,2],[.1,.34,.32,-5.74,1.04,-.92,o,2],...S([3.65,-2.55,-3.8],1.08,.48,.28)]),busCoach:Y(),_busCoachBox:E([[11.34,3.18,2.44,0,2.06,0,[1,1,1],0,1],[10.8,1.12,2.5,-.06,2.74,0,s,0,0,1],[4.5,.26,1.64,.15,3.78,0,e,0,0,4],[.1,.22,1.44,5.58,2.86,0,h,3],[.1,.22,.44,5.72,.86,.86,l,1],[.1,.22,.44,5.72,.86,-.86,l,1],[.1,.36,.38,-5.72,1.18,.88,o,2],[.1,.36,.38,-5.72,1.18,-.88,o,2],...S([3.62,-2.7,-3.92],1.08,.49,.28)]),busSingle:he(),_busSingleBox:E([[11.36,2.76,2.44,0,1.78,0,e,0],[11.38,.72,2.48,-.02,.92,0,[1,1,1],0,1],[10.86,1.12,2.5,-.02,2.26,0,s,0,0,1],[7.2,.26,1.88,-.15,3.28,0,[.9,.92,.94],0,0,4],[.08,.26,1.7,5.68,2.94,0,h,3],[.1,.2,.42,5.74,.78,.86,l,1],[.1,.2,.42,5.74,.78,-.86,l,1],[.1,.34,.34,-5.74,1.06,.9,o,2],[.1,.34,.34,-5.74,1.06,-.9,o,2],...S([3.6,-3.15],1.08,.48,.28)]),motoOjol:A(),_motoOjolBox:E([[1.68,.44,.36,0,.62,0,[1,1,1],0,2],...[.62,-.6].map(I=>[.56,.56,.13,I,.28,0,[.05,.05,.06],0,0,2]),[.4,.58,.4,-.06,1.2,0,[1,1,1],0,1],[.27,.27,.27,-.02,1.66,0,[1,1,1],0,1],[.46,.46,.48,-.64,1.08,0,[1,1,1],0,1],[.06,.12,.16,.82,.8,0,l,1],[.06,.1,.18,-.92,.72,0,o,2]]),motoPillion:q(),_motoPillionBox:E([[1.72,.44,.36,0,.62,0,[.16,.17,.2],0],...[.62,-.6].map(I=>[.56,.56,.13,I,.28,0,[.05,.05,.06],0,0,2]),[.38,.58,.4,.02,1.2,0,[1,1,1],0,1],[.26,.26,.26,.04,1.66,0,[1,1,1],0,3],[.38,.58,.4,-.44,1.22,0,[1,1,1],0,2],[.26,.26,.26,-.42,1.68,0,[.88,.88,.9],0],[.06,.12,.16,.82,.8,0,l,1],[.06,.1,.18,-.92,.72,0,o,2]]),motoMaxi:Q(),_motoMaxiBox:E([[1.86,.54,.48,0,.66,0,[1,1,1],0,2],[.12,.4,.4,.68,1.24,0,s,0,0,1],...[.72,-.66].map(I=>[.6,.6,.16,I,.3,0,[.05,.05,.06],0,0,2]),[.42,.6,.42,-.14,1.24,0,[1,1,1],0,1],[.28,.28,.28,-.1,1.7,0,[1,1,1],0,3],[.07,.14,.28,.94,.86,0,l,1],[.07,.14,.28,-.96,.76,0,o,2]]),motoSport:de(),_motoSportBox:E([[1.88,.52,.42,0,.68,0,[1,1,1],0,2],...[.72,-.68].map(I=>[.64,.64,.16,I,.32,0,[.05,.05,.06],0,0,2]),[.56,.44,.4,-.1,1.18,0,[1,1,1],0,1],[.28,.26,.26,.16,1.48,0,[1,1,1],0,3],[.08,.11,.26,.96,.84,0,l,1],[.07,.09,.2,-.98,.98,0,o,2]]),motoCargo:_e(),_motoCargoBox:E([[1.72,.44,.36,0,.62,0,[1,1,1],0,2],...[.62,-.6].map(I=>[.56,.56,.13,I,.28,0,[.05,.05,.06],0,0,2]),[.4,.58,.4,-.02,1.2,0,[1,1,1],0,1],[.26,.26,.26,.02,1.66,0,[1,1,1],0,3],[.64,.56,.92,-.58,.92,0,[.16,.56,.88],0],[.06,.12,.16,.82,.8,0,l,1],[.06,.1,.18,-.92,.72,0,o,2]]),bajajOrg:ie(),_bajajOrgBox:E([[2,.85,1.26,-.12,.82,0,[.88,.3,.08],0],[1.76,.14,1.32,-.18,1.76,0,[.14,.13,.12],0,0,4],[.1,.56,1.12,.84,1.32,0,s,0,0,1],[.08,.16,.2,1.2,.86,0,l,1],[.06,.12,.22,-1.16,.74,.44,o,2],[.06,.12,.22,-1.16,.74,-.44,o,2],[.44,.44,.13,.94,.22,0,[.05,.05,.06],0,0,2],...S([-.74],.58,.22,.13)]),angkot:be(),_angkotBox:E([[3.96,1.54,1.58,0,1.12,0,[1,1,1],0,1],[3.98,.16,1.62,0,.96,0,[.96,.8,.12],0],[3.26,.52,1.62,-.26,1.44,0,s,0,0,1],[.1,.56,1.44,1.94,1.42,0,s,0,0,1],[.2,.16,.76,1.46,1.96,0,[.96,.8,.12],3],[.08,.16,.28,2,.78,.54,l,1],[.08,.16,.28,2,.78,-.54,l,1],[.08,.26,.24,-2,.84,.6,o,2],[.08,.26,.24,-2,.84,-.6,o,2],...S([1.26,-1.24],.7,.28,.18)])}}function Op({colorize:i,fillAttr:e}){let t=[.95,.955,.95],n=[.06,.25,.64],s=[.14,.54,.86],r=[.065,.095,.135],a=[.78,.8,.84],c=[.1,.105,.12],l=[.145,.155,.175],o=[1,.96,.88],h=[.9,.07,.05],f=[1,.62,.14],p=(A,q)=>q>=0?q:A===r?1:A===a?3:A===c||A===l?4:0,d=(A,q,Q=0,de=0,_e=-1)=>{let ie=A.index?A.toNonIndexed():A;return ie.attributes.uv&&ie.deleteAttribute("uv"),ie.attributes.normal||ie.computeVertexNormals(),i(ie,()=>q),e(ie,"aLight",1,[Q]),e(ie,"aPaint",1,[de]),e(ie,"aMatId",1,[p(q,_e)]),ie},g=(A,q,Q,de=.84)=>{let _e=A.attributes.position,ie=Math.max(.05,Q-q);for(let be=0;be<_e.count;be++){let I=_e.getY(be);if(I>q){let ne=Math.min(1,(I-q)/ie),ce=1-(1-de)*(ne*ne*(3-2*ne));_e.setZ(be,_e.getZ(be)*ce)}}return A.computeVertexNormals(),A},u=(A,q,Q,de,_e,ie,be,I=0,ne=0,ce=0,G=0,j=-1)=>{let oe=new Qt(A,q,Q);return ce&&oe.rotateZ(ce),G&&oe.rotateX(G),oe.translate(de,_e,ie),d(oe,be,I,ne,j)},b=(A,q=.28)=>{let Q=[];for(let de=0;de<A.length;de++){let _e=A[de],ie=A[(de+1)%A.length];Q.push(_e);let be=Math.hypot(ie[0]-_e[0],ie[1]-_e[1]);if(be>q){let I=Math.min(10,Math.ceil(be/q));for(let ne=1;ne<I;ne++){let ce=ne/I;Q.push([_e[0]+(ie[0]-_e[0])*ce,_e[1]+(ie[1]-_e[1])*ce])}}}return Q},m=(A,q={})=>{let{noseTaper:Q=.14,tailTaper:de=.11,endFrac:_e=.22,crownY:ie=.045,swell:be=.04,rockerTuck:I=.05,wheelXs:ne=null,wheelR:ce=.34,flare:G=.042}=q,j=A.attributes.position,oe=1e9,J=-1e9,te=1e9,H=-1e9,xe=.01;for(let ae=0;ae<j.count;ae++){let Le=j.getX(ae),Ie=j.getY(ae),Ee=Math.abs(j.getZ(ae));Le<oe&&(oe=Le),Le>J&&(J=Le),Ie<te&&(te=Ie),Ie>H&&(H=Ie),Ee>xe&&(xe=Ee)}let ye=Math.max(.2,J-oe),Ae=Math.max(.1,H-te);for(let ae=0;ae<j.count;ae++){let Le=j.getX(ae),Ie=j.getY(ae),Ee=j.getZ(ae),N=(Le-oe)/ye,D=(Ie-te)/Ae,$=Math.min(1,Math.abs(Ee)/xe),pe=1;if(N>1-_e&&Q>0){let ve=(N-(1-_e))/_e;pe-=Q*ve*ve}else if(N<_e&&de>0){let ve=(_e-N)/_e;pe-=de*ve*ve}if(pe+=be*Math.sin(D*Math.PI)-I*(1-D)*(1-D),ne&&$>.65)for(let ve=0;ve<ne.length;ve++){let Re=Le-ne[ve],fe=Ie-(ce+.06),Se=Math.hypot(Re,fe);if(Se<ce*1.48&&Ie>ce*.45){let De=Math.cos(Math.min(1,Se/(ce*1.48))*Math.PI*.5);pe+=G*De*De}}let le=ie*D*(1-$*$);j.setXYZ(ae,Le,Ie+le,Ee*pe)}return A.computeVertexNormals(),A},v=(A,q,Q,de,_e,ie=c)=>{for(let be of q)for(let I of[-1,1]){let ne=new Wr(de+.055,.038,6,10,Math.PI*1.04);ne.rotateZ(-.02),ne.translate(be,Q,I*_e),A.push(d(ne,ie,0,0,4))}},_=(A,q,Q,de,_e=0,ie=0,be=0,I=-1,ne=null)=>{let ce=ne?b(A,.34):A,G=new Ti(ce.map(([oe,J])=>new Pe(oe,J))),j=new Yi(G,{depth:q,bevelEnabled:Q>0,bevelThickness:Q,bevelSize:Q,bevelSegments:Q>0?3:0,curveSegments:5});return j.translate(0,0,-q*.5+be),ne?m(j,ne):j.computeVertexNormals(),d(j,de,_e,ie,I)},x=(A,q,Q,de,_e,ie,be,I,ne=0,ce=0,G="x",j=Math.PI*.5,oe=-1)=>{let J=new en(A,q,Q,Math.min(de,14));return G==="x"&&j?J.rotateX(j):G==="z"&&j&&J.rotateZ(j),J.translate(_e,ie,be),d(J,I,ne,ce,oe)},E=(A,q,Q,de,_e,ie,be=0,I=0,ne=0,ce=0,G=-1)=>{let j=new Wa(A,q,2,8);return ne&&j.rotateZ(ne),ce&&j.rotateX(ce),j.translate(Q,de,_e),d(j,ie,be,I,G)},S=(A,q,Q,de,_e,ie=0,be=0,I=1,ne=1,ce=1,G=-1)=>{let j=new Xs(A,10,7);return(I!==1||ne!==1||ce!==1)&&j.scale(I,ne,ce),j.translate(q,Q,de),d(j,_e,ie,be,G)},y=(A,q,Q,de=.32,_e=.22,ie=null,be=[.78,.8,.84],I=!1)=>{for(let ne of q)for(let ce of[-1,1]){ie!==null&&A.push(x(de+.088,de+.088,.055,12,ne,de+.02,ce*ie,[.045,.048,.055],0,0,"x",Math.PI*.5,4)),A.push(x(de,de,_e,12,ne,de,ce*Q,[.045,.048,.054],0,0,"x",Math.PI*.5,2)),I&&A.push(x(de,de,_e*.92,12,ne,de,ce*(Q-_e*1.06),[.045,.048,.054],0,0,"x",Math.PI*.5,2));let G=ce*(Q+_e*.5+.006);A.push(x(de*.64,de*.64,.022,12,ne,de,G,[.16,.17,.2],0,0,"x",Math.PI*.5,4));let j=new Wr(de*.59,de*.07,6,12);j.translate(ne,de,ce*(Q+_e*.5+.012)),A.push(d(j,be,0,0,3));for(let oe=0;oe<5;oe++){let J=oe/5*Math.PI*2;A.push(u(de*.56,de*.11,.024,ne+Math.cos(J)*de*.27,de+Math.sin(J)*de*.27,ce*(Q+_e*.5+.015),be,0,0,J,0,3))}A.push(x(de*.19,de*.19,.032,8,ne,de,ce*(Q+_e*.5+.018),[.22,.24,.27],0,0,"x",Math.PI*.5,4))}},w=A=>tt(A.map(([q,Q,de,_e,ie,be,I,ne=0,ce=0,G=-1])=>u(q,Q,de,_e,ie,be,I,ne,ce,0,0,G))),L=(A,q,Q=.33,de=.22)=>A.flatMap(_e=>[[Q*2,Q*2,de,_e,Q,q,[.05,.05,.06],0,0,2],[Q*2,Q*2,de,_e,Q,-q,[.05,.05,.06],0,0,2]]),T=()=>{let A=[];A.push(u(3.96,.13,1.72,-.02,.31,0,c)),A.push(_([[-2.1,.34],[2.04,.34],[2.16,.5],[2.14,.8],[1.86,.96],[1.14,1.05],[-1.88,1.09],[-2.12,.94],[-2.16,.52]],1.62,.075,[1,1,1],0,1,0,-1,{noseTaper:.16,tailTaper:.12,crownY:.055,swell:.05,wheelXs:[1.34,-1.32],wheelR:.32})),A.push(g(_([[-1.96,1.01],[1.12,1.01],[.46,1.54],[-1.68,1.58],[-1.96,1.38]],1.52,.04,r,0,0,0,1,{noseTaper:.12,tailTaper:.1,crownY:.04,swell:.02,rockerTuck:0}),1.01,1.6,.84)),A.push(g(_([[-1.7,1.55],[.46,1.52],[.34,1.63],[-1.62,1.66]],1.32,.035,[1,1,1],0,1,0,0,{noseTaper:.1,tailTaper:.08,crownY:.045,swell:0,rockerTuck:0}),1.5,1.68,.95)),v(A,[1.34,-1.32],.34,.33,.89);for(let q of[-1,1])A.push(u(.11,.62,.055,.82,1.29,q*.71,[1,1,1],0,1,.76,q*-.18)),A.push(u(.08,.52,.04,-.14,1.31,q*.71,c,0,0,0,q*-.18)),A.push(u(.11,.52,.055,-1.06,1.31,q*.71,c,0,0,0,q*-.18)),A.push(u(.16,.48,.055,-1.8,1.31,q*.7,[1,1,1],0,1,-.45,q*-.18)),A.push(u(1.72,.045,.045,-.66,1.67,q*.54,a)),A.push(u(.15,.095,.14,.9,1.07,q*.9,[1,1,1],0,1)),A.push(u(.08,.04,.1,.92,1.02,q*.82,c)),A.push(u(.18,.04,.035,.28,.92,q*.89,a)),A.push(u(.18,.04,.035,-.68,.93,q*.89,a));A.push(u(.18,.09,.045,-1.32,1.69,0,c,0,0,-.25)),A.push(u(.06,.24,1.06,2.21,.62,0,c)),A.push(u(.07,.045,1.12,2.22,.74,0,a)),A.push(u(.08,.11,.88,2.2,.39,0,l)),A.push(u(.05,.12,.44,2.22,.46,0,[.95,.95,.95]));for(let q of[-1,1])A.push(u(.08,.13,.38,2.18,.76,q*.6,o,1)),A.push(u(.06,.08,.16,2.18,.46,q*.64,[.95,.95,.9],1)),A.push(u(.08,.17,.44,-2.21,.88,q*.6,h,2));return A.push(u(.05,.055,.88,-2.22,.89,0,[.55,.06,.05],2)),A.push(u(.1,.16,1.56,-2.18,.41,0,l)),A.push(u(.05,.12,.42,-2.22,.66,0,[.94,.94,.94])),y(A,[1.34,-1.32],.8,.32,.22,.89),tt(A)},M=()=>{let A=[];A.push(u(3.48,.11,1.62,-.02,.28,0,c)),A.push(_([[-1.78,.31],[1.74,.31],[1.86,.46],[1.84,.74],[1.56,.88],[.96,.97],[-1.58,1.02],[-1.8,.86],[-1.84,.48]],1.54,.068,[1,1,1],0,1,0,-1,{noseTaper:.17,tailTaper:.14,crownY:.05,swell:.05,wheelXs:[1.14,-1.16],wheelR:.29})),A.push(g(_([[-1.66,.95],[.94,.95],[.34,1.44],[-1.24,1.46],[-1.66,1.24]],1.44,.038,r,0,0,0,1,{noseTaper:.13,tailTaper:.12,crownY:.035,swell:.02,rockerTuck:0}),.95,1.48,.83)),A.push(g(_([[-1.3,1.44],[.36,1.42],[.24,1.51],[-1.24,1.53]],1.24,.03,[1,1,1],0,1,0,0,{noseTaper:.1,tailTaper:.08,crownY:.04,swell:0,rockerTuck:0}),1.4,1.54,.94)),v(A,[1.14,-1.16],.31,.3,.84),A.push(u(.24,.055,1.22,-1.34,1.5,0,[1,1,1],0,1,.12));for(let q of[-1,1])A.push(u(.1,.56,.05,.65,1.21,q*.67,[1,1,1],0,1,.78,q*-.18)),A.push(u(.07,.48,.04,-.22,1.22,q*.67,c,0,0,0,q*-.18)),A.push(u(.14,.48,.05,-1.36,1.21,q*.66,[1,1,1],0,1,-.58,q*-.18)),A.push(u(.13,.085,.13,.72,1,q*.84,[1,1,1],0,1)),A.push(u(.07,.12,.34,1.88,.72,q*.55,o,1)),A.push(u(.07,.18,.36,-1.87,.84,q*.56,h,2));return A.push(u(.06,.22,.94,1.9,.56,0,c)),A.push(u(.07,.04,.98,1.91,.66,0,a)),A.push(u(.09,.14,1.44,-1.86,.38,0,l)),y(A,[1.14,-1.16],.76,.29,.2,.84),tt(A)},P=()=>{let A=[];A.push(u(4.24,.16,1.84,-.02,.38,0,c));for(let q of[-1,1])A.push(u(2.12,.06,.16,-.02,.36,q*.96,a));A.push(_([[-2.24,.42],[2.18,.42],[2.32,.6],[2.3,.98],[2,1.14],[1.16,1.2],[-2.02,1.24],[-2.26,1.08],[-2.3,.62]],1.76,.08,[1,1,1],0,1,0,-1,{noseTaper:.14,tailTaper:.11,crownY:.055,swell:.045,wheelXs:[1.44,-1.42],wheelR:.38,flare:.055})),A.push(g(_([[-2.08,1.16],[1.14,1.16],[.54,1.76],[-1.84,1.8],[-2.08,1.56]],1.62,.042,r,0,0,0,1,{noseTaper:.12,tailTaper:.1,crownY:.04,swell:.02,rockerTuck:0}),1.16,1.8,.86)),A.push(g(_([[-1.88,1.78],[.54,1.75],[.42,1.87],[-1.8,1.9]],1.44,.038,[1,1,1],0,1,0,0,{noseTaper:.1,tailTaper:.08,crownY:.045,swell:0,rockerTuck:0}),1.74,1.9,.96)),v(A,[1.44,-1.42],.4,.39,.96);for(let q of[-1,1])A.push(u(.12,.68,.06,.86,1.48,q*.77,[1,1,1],0,1,.7,q*-.15)),A.push(u(.09,.6,.045,-.12,1.5,q*.77,c,0,0,0,q*-.15)),A.push(u(.12,.6,.055,-1.08,1.5,q*.77,c,0,0,0,q*-.15)),A.push(u(.18,.56,.06,-1.94,1.5,q*.76,[1,1,1],0,1,-.35,q*-.15)),A.push(u(2.04,.055,.055,-.68,1.92,q*.6,a)),A.push(u(.16,.11,.15,.94,1.24,q*.98,[1,1,1],0,1)),A.push(u(.2,.045,.04,.28,1.06,q*.96,a)),A.push(u(.2,.045,.04,-.74,1.06,q*.96,a)),A.push(u(.09,.15,.42,2.34,.92,q*.64,o,1)),A.push(u(.09,.2,.48,-2.35,1.02,q*.64,h,2));return A.push(u(.08,.34,1.18,2.36,.78,0,c)),A.push(u(.09,.06,1.22,2.37,.9,0,a)),A.push(u(.12,.15,1.1,2.35,.48,0,a)),A.push(u(.12,.2,1.72,-2.32,.5,0,l)),A.push(u(.2,.1,.05,-1.44,1.94,0,c,0,0,-.22)),y(A,[1.44,-1.42],.87,.38,.26,.96),tt(A)},C=()=>{let A=[];A.push(u(4.42,.16,1.66,-.04,.38,0,c)),A.push(_([[.02,.42],[2.16,.42],[2.28,.58],[2.26,.96],[1.92,1.12],[1.22,1.18],[.02,1.18]],1.68,.065,[1,1,1],0,1,0,-1,{noseTaper:.14,tailTaper:0,crownY:.04,swell:.035,wheelXs:[1.46],wheelR:.35})),v(A,[1.46,-1.36],.37,.36,.92),A.push(g(_([[.08,1.14],[1.2,1.14],[.76,1.72],[.08,1.74]],1.56,.038,r,0,0,0,1),1.14,1.74,.86)),A.push(g(_([[.06,1.72],[.76,1.7],[.68,1.8],[.06,1.82]],1.4,.032,[1,1,1],0,1,0,0),1.68,1.82,.95)),A.push(u(2.26,.14,1.74,-1.16,.62,0,c));for(let q of[-1,1])A.push(u(2.26,.54,.1,-1.16,.92,q*.84,[1,1,1],0,1)),A.push(u(2.28,.05,.12,-1.16,1.2,q*.84,c)),A.push(u(.14,.1,.14,1.04,1.22,q*.92,c)),A.push(u(.08,.15,.38,2.3,.88,q*.6,o,1)),A.push(u(.08,.22,.24,-2.31,.86,q*.76,h,2));A.push(u(.1,.54,1.76,-2.26,.92,0,[1,1,1],0,1)),A.push(u(.12,.18,1.76,-2.28,.48,0,l)),A.push(u(.08,.3,1.12,2.32,.76,0,c)),A.push(u(.09,.05,1.14,2.33,.88,0,a)),A.push(_([[-2.04,.68],[-.22,.68],[-.34,1.32],[-1.92,1.26]],1.44,.06,[.22,.34,.48],0,0,0,4));for(let q of[-1,1])A.push(x(.032,.032,.62,6,-.02,1.48,q*.72,c,0,0,"x",0,4));return A.push(x(.032,.032,1.46,6,-.02,1.78,0,c,0,0,"x",Math.PI*.5,4)),y(A,[1.46,-1.36],.84,.35,.24,.92),tt(A)},R=()=>{let A=[];A.push(u(4.06,.12,1.7,-.02,.29,0,c)),A.push(_([[-2.22,.32],[2.14,.32],[2.26,.48],[2.23,.76],[1.82,.9],[1.14,.98],[-1.52,1],[-2.18,.92],[-2.26,.78],[-2.28,.46]],1.64,.065,[1,1,1],0,1,0,-1,{noseTaper:.17,tailTaper:.14,crownY:.055,swell:.05,wheelXs:[1.4,-1.36],wheelR:.31})),A.push(g(_([[-1.42,.96],[1.08,.96],[.42,1.46],[-.96,1.48]],1.5,.04,r,0,0,0,1,{noseTaper:.14,tailTaper:.12,crownY:.035,swell:.02,rockerTuck:0}),.96,1.5,.83)),A.push(g(_([[-.98,1.46],[.44,1.45],[.34,1.54],[-.9,1.55]],1.28,.03,[1,1,1],0,1,0,0,{noseTaper:.1,tailTaper:.1,crownY:.04,swell:0,rockerTuck:0}),1.44,1.56,.95)),v(A,[1.4,-1.36],.33,.32,.88);for(let q of[-1,1])A.push(u(.1,.56,.05,.76,1.23,q*.7,[1,1,1],0,1,.78,q*-.18)),A.push(u(.07,.46,.035,-.18,1.24,q*.7,c,0,0,0,q*-.18)),A.push(u(.12,.52,.05,-1.16,1.23,q*.7,[1,1,1],0,1,-.68,q*-.18)),A.push(u(.14,.085,.13,.88,1.02,q*.89,[1,1,1],0,1)),A.push(u(2.1,.04,.03,-.04,.56,q*.89,a));A.push(u(.38,.055,.64,-.18,1.58,0,c)),A.push(_([[-.32,1.6],[-.04,1.6],[-.1,1.78],[-.26,1.78]],.56,.025,[1,.94,.72],3,0,0)),A.push(u(.06,.2,1.04,2.3,.58,0,c)),A.push(u(.07,.04,1.08,2.31,.69,0,a));for(let q of[-1,1])A.push(u(.08,.12,.36,2.27,.71,q*.59,o,1)),A.push(u(.08,.15,.42,-2.31,.82,q*.58,h,2));return A.push(u(.08,.14,1.54,-2.29,.4,0,l)),y(A,[1.4,-1.36],.79,.31,.21,.88),tt(A)},F=()=>{let A=[];A.push(u(4.62,.18,1.62,-.05,.54,0,[.14,.15,.17])),A.push(_([[.88,.5],[2.26,.5],[2.42,.68],[2.4,1.18],[2.16,1.88],[1.96,2.02],[.92,2.04]],1.68,.055,[.94,.945,.94],0,0,0,-1,{noseTaper:.1,tailTaper:0,crownY:.035,swell:.025})),A.push(_([[.88,2.04],[1.92,2.02],[1.08,2.54],[.88,2.56]],1.66,.03,[.9,.91,.92])),A.push(u(.1,.68,1.56,2.31,1.56,0,r,0,0,.26));for(let q of[-1,1])A.push(u(.84,.6,.05,1.52,1.58,q*.935,r)),A.push(u(.12,.24,.07,2.28,1.5,q*1.02,c)),A.push(u(.24,.035,.16,2.22,1.56,q*.94,c));A.push(u(.08,.28,1.38,2.45,1,0,c)),A.push(u(.18,.28,1.84,2.42,.62,0,l)),A.push(u(3.32,2.02,1.94,-.82,1.66,0,[1,1,1],0,1,0,0,5)),A.push(u(3.36,.08,1.98,-.82,2.66,0,a)),A.push(u(3.36,.09,1.98,-.82,.66,0,a));for(let q=0;q<6;q++){let Q=-2.2+q*.55;for(let de of[-1,1])A.push(u(.06,1.92,.04,Q,1.66,de*.985,[.84,.86,.88],0,1,0,0,5))}A.push(u(.04,1.96,.05,-2.49,1.66,0,c)),A.push(u(.12,.22,1.92,-2.48,.56,0,l));for(let q of[-1,1])A.push(u(.08,.16,.34,2.46,.88,q*.66,o,1)),A.push(u(.08,.2,.38,-2.5,.78,q*.72,h,2)),A.push(u(.06,.1,.14,-2.5,2.58,q*.84,h,2));return y(A,[1.62,-1.36],.82,.34,.24,null,[.64,.66,.69]),tt(A)},k=()=>{let A=[],q=[.95,.72,.12];A.push(u(7.55,.3,1.96,-.25,.78,0,[.11,.12,.14]));for(let Q of[-1,1])A.push(u(2.55,.12,.07,.32,.56,Q*1.12,[.68,.7,.72])),A.push(u(2.55,.12,.07,.32,.76,Q*1.12,[.68,.7,.72]));A.push(x(.24,.24,1.18,10,.72,.64,.94,[.66,.69,.73],0,0,"z",Math.PI*.5)),A.push(u(.75,.38,.42,.88,.66,-.94,[.18,.19,.21])),A.push(x(.065,.065,1.95,7,1.72,1.75,-1.04,a,0,0,"x",0)),A.push(_([[1.82,.74],[3.84,.74],[3.96,.96],[3.94,1.56],[3.74,2.58],[3.5,2.74],[1.88,2.76]],2.18,.065,q,0,0,0,-1,{noseTaper:.08,tailTaper:0,crownY:.035,swell:.02})),A.push(u(.42,.12,2.26,3.8,2.68,0,[.14,.15,.17],0,0,-.18)),A.push(_([[1.86,2.76],[3.22,2.74],[2.04,3.38],[1.86,3.4]],2.1,.04,q)),A.push(u(.1,.9,2.04,3.86,2.1,0,r,0,0,.14));for(let Q of[-1,1])A.push(u(1.12,.78,.06,2.86,2.1,Q*1.19,r)),A.push(u(.14,.46,.08,3.92,2.04,Q*1.32,c)),A.push(u(.32,.04,.22,3.8,2.26,Q*1.22,c)),A.push(u(.32,.04,.22,3.8,1.82,Q*1.22,c)),A.push(u(.48,.08,.22,2.95,.56,Q*1.16,a));A.push(u(.1,.46,1.88,3.97,1.3,0,c)),A.push(u(.12,.06,1.76,3.99,1.42,0,a)),A.push(u(.26,.36,2.38,3.94,.74,0,[.22,.23,.26]));for(let Q of[-.55,0,.55])A.push(u(.08,.09,.14,3.66,2.78,Q,f,3));A.push(u(5.78,2.58,2.44,-1.2,2.22,0,[1,1,1],0,1,0,0,5)),A.push(u(5.84,.1,2.48,-1.2,3.5,0,a)),A.push(u(5.84,.11,2.48,-1.2,.94,0,a));for(let Q=0;Q<8;Q++){let de=-3.72+Q*.72;for(let _e of[-1,1])A.push(u(.08,2.46,.05,de,2.22,_e*1.23,[.82,.84,.86],0,1,0,0,5))}A.push(u(.05,2.5,.06,-4.1,2.22,0,c)),A.push(u(.14,.18,2.28,-4.08,.64,0,[.85,.2,.14]));for(let Q of[-1,1])A.push(u(.08,.22,.44,4.02,.9,Q*.84,o,1)),A.push(u(.08,.24,.48,-4.11,.96,Q*.88,h,2)),A.push(u(.06,.12,.16,-4.11,3.4,Q*1.06,h,2));return y(A,[2.85],1.04,.46,.3,null,[.68,.7,.74],!1),y(A,[-1.52,-2.74],1.08,.46,.28,null,[.64,.66,.7],!0),tt(A)},U=()=>{let A=[];A.push(_([[-4.64,.56],[4.54,.56],[4.76,.82],[4.76,1.38],[4.56,2.94],[4.32,3.2],[-4.6,3.22],[-4.66,3.04]],2.38,.065,t,0,0,0,-1,{noseTaper:.075,tailTaper:0,crownY:.05,swell:.015,rockerTuck:.02,wheelXs:[3.05,-2.75],wheelR:.5})),v(A,[3.05,-2.75],.53,.52,1.28),A.push(u(9.26,.16,2.56,-.06,.62,0,[1,1,1],0,1)),A.push(u(.14,.34,2.38,4.78,.72,0,[1,1,1],0,1));for(let q of[-1,1])A.push(u(.22,1.72,.13,4.69,2.18,q*1.15,[1,1,1],0,1,.13)),A.push(u(.24,.62,.24,4.76,1.06,q*1.11,[1,1,1],0,1,-.06));A.push(u(.1,.44,1.88,4.81,1.16,0,[.13,.14,.17],0,0,0,0,4)),A.push(u(.06,.04,1.56,4.86,.96,0,a,0,0,0,0,3)),A.push(_([[4.65,1.4],[4.84,1.4],[4.64,2.96],[4.47,2.96]],2.18,0,r,0,0,0,1)),A.push(u(.08,.38,2.16,4.68,2.86,0,[.05,.06,.08],0,0,.13));for(let q of[-1,1])A.push(u(.03,.03,.78,4.84,1.56,q*.42,c,0,0,q*.18));A.push(u(8.88,1.18,2.57,-.1,2.35,0,r,0,0,0,0,1)),A.push(u(8.92,.06,2.58,-.1,1.75,0,c)),A.push(u(8.92,.06,2.58,-.1,2.95,0,c));for(let q of[-4.25,-2.72,-1.42,-.08,1.24,2.56,3.12])for(let Q of[-1,1])A.push(u(.08,1.2,.03,q,2.35,Q*1.292,[.11,.12,.15]));for(let[q,Q]of[[3.68,1.06],[-3.48,1.44]])for(let de of[-1,1])A.push(u(Q,2.18,.04,q,1.83,de*1.292,[.08,.1,.14],0,0,0,0,1)),A.push(u(.05,2.18,.05,q,1.83,de*1.296,c)),A.push(u(Q+.08,.06,.06,q,2.95,de*1.296,[.22,.24,.28])),A.push(u(Q,.08,.07,q,.7,de*1.3,[.95,.78,.12]));for(let q of[-1.85,-.75,.65,1.75])for(let Q of[-1,1])A.push(u(.56,.26,.02,q,.8,Q*1.282,[.24,.26,.3],0,0,0,0,4));A.push(_([[-4.35,3.22],[3.65,3.22],[3.2,3.54],[-4.05,3.54]],2.02,.05,[.94,.95,.96],0,0,0,4));for(let q of[-1,1])A.push(u(7.8,.14,.1,-.35,3.32,q*1.06,[1,1,1],0,1));A.push(u(1.9,.04,1.36,-2.75,3.595,0,[.22,.25,.29],0,0,0,0,4));for(let q of[-3.22,-2.28])A.push(x(.42,.42,.03,12,q,3.605,0,[.14,.16,.19],0,0,"y",0,4));A.push(u(.76,.07,.66,2.86,3.58,0,[.96,.97,.98])),A.push(u(.3,.14,.07,3.85,3.3,0,c));for(let q of[-1,1])A.push(u(.56,.08,.12,4.78,2.66,q*1.3,[1,1,1],0,1,-.18)),A.push(u(.16,.56,.14,5.04,2.38,q*1.42,c)),A.push(u(.1,.14,.44,4.79,.92,q*.92,o,1,0,-.12)),A.push(u(.08,.07,.24,4.8,.76,q*.98,o,1)),A.push(u(.06,.08,.16,4.46,3.16,q*1.06,f,3));return A.push(u(.14,2.66,2.5,-4.64,1.9,0,[.14,.15,.18],0,0,0,0,4)),y(A,[3.05,-2.75],1.12,.5,.32,1.28,a),tt(A)},O=()=>{let A=[];A.push(_([[-4.5,.56],[4.48,.56],[4.52,.8],[4.5,3.22],[-4.3,3.22],[-4.52,3],[-4.54,.8]],2.38,.065,t,0,0,0,-1,{noseTaper:0,tailTaper:.05,crownY:.05,swell:.015,rockerTuck:.02,wheelXs:[-2.45],wheelR:.5})),v(A,[-2.45],.53,.52,1.28),A.push(u(8.98,.16,2.56,0,.62,0,[1,1,1],0,1)),A.push(u(.14,2.66,2.5,4.5,1.9,0,[.14,.15,.18],0,0,0,0,4)),A.push(u(8.48,1.18,2.57,.08,2.35,0,r,0,0,0,0,1)),A.push(u(8.52,.06,2.58,.08,1.75,0,c)),A.push(u(8.52,.06,2.58,.08,2.95,0,c));for(let q of[-3.55,-2.15,-.75,.65,2.05])for(let Q of[-1,1])A.push(u(.08,1.2,.03,q,2.35,Q*1.292,[.11,.12,.15]));for(let q of[-1,1])A.push(u(1.44,2.18,.04,3.28,1.83,q*1.292,[.08,.1,.14],0,0,0,0,1)),A.push(u(.05,2.18,.05,3.28,1.83,q*1.296,c)),A.push(u(1.52,.06,.06,3.28,2.95,q*1.296,[.22,.24,.28])),A.push(u(1.44,.08,.07,3.28,.7,q*1.3,[.95,.78,.12]));for(let q=.88;q<=1.54;q+=.13)A.push(u(.72,.045,.04,-3.96,q,1.285,[.14,.16,.2],0,0,0,0,4)),A.push(u(.72,.045,.04,-3.96,q,-1.285,[.14,.16,.2],0,0,0,0,4));A.push(_([[-3.95,3.22],[4.05,3.22],[3.65,3.54],[-3.55,3.54]],2,.05,[.94,.95,.96],0,0,0,4));for(let q of[-1,1])A.push(u(7.4,.14,.1,.05,3.32,q*1.05,[1,1,1],0,1));A.push(u(1.8,.04,1.34,-2.35,3.595,0,[.22,.25,.29],0,0,0,0,4));for(let q of[-2.78,-1.92])A.push(x(.4,.4,.03,12,q,3.605,0,[.14,.16,.19],0,0,"y",0,4));A.push(u(.74,.07,.64,3.05,3.58,0,[.96,.97,.98])),A.push(u(.08,.44,2.04,-4.58,2.84,0,[.06,.07,.09])),A.push(u(.1,.34,2.4,-4.59,.76,0,[1,1,1],0,1));for(let q of[-1,1])A.push(u(.08,.48,.28,-4.6,1.16,q*1.05,[.09,.1,.12])),A.push(u(.1,.38,.2,-4.62,1.18,q*1.05,h,2)),A.push(u(.08,.12,.18,-4.61,3.08,q*1.06,h,2));return y(A,[-2.45],1.1,.5,.3,1.28,a,!0),tt(A)},z=()=>{let A=[];A.push(_([[-.5,.58],[.5,.58],[.5,3.24],[-.5,3.24]],2.34,.03,[.11,.12,.14],0,0,0,4,{noseTaper:0,tailTaper:0,crownY:.05,swell:0,rockerTuck:0}));let q=7;for(let Q=0;Q<q;Q++){let de=-.44+Q/(q-1)*.88;A.push(_([[de-.036,.57],[de+.036,.57],[de+.036,3.27],[de-.036,3.27]],2.42,.025,[.21,.23,.26],0,0,0,4,{noseTaper:0,tailTaper:0,crownY:.055,swell:0,rockerTuck:0}))}return A.push(x(1.1,1.1,.14,12,0,.58,0,[.16,.17,.2],0,0,"y",0,4)),tt(A)},V=()=>{let A=[];A.push(_([[-.86,.4],[.74,.36],[.88,.62],[.76,1.04],[.6,1.06],[.46,.5],[.14,.46],[.06,.78],[-.72,.88],[-.94,.74]],.32,.04,[1,1,1],0,2)),A.push(u(.76,.13,.34,-.34,.88,0,[.07,.07,.08],0,0,.08)),A.push(u(.22,.05,.36,-.82,.9,0,a)),A.push(u(.32,.07,.17,.64,.55,0,[1,1,1],0,2,-.3));for(let Q of[-1,1])A.push(x(.028,.028,.58,6,.66,.56,Q*.09,a,0,0,"z",.24));A.push(u(.06,.24,.18,-.92,.56,0,c,0,0,-.35)),A.push(x(.065,.052,.58,8,-.46,.38,.22,[.18,.19,.22],0,0,"z",Math.PI*.5-.18)),A.push(x(.055,.055,.08,8,-.74,.43,.22,a,0,0,"z",Math.PI*.5-.18)),A.push(u(.14,.12,.28,.64,1.07,0,c)),A.push(x(.024,.024,.68,6,.6,1.08,0,[.1,.1,.11],0,0,"x",Math.PI*.5));for(let Q of[-1,1])A.push(x(.012,.012,.18,5,.62,1.18,Q*.26,c,0,0,"x",Q*.25)),A.push(u(.04,.07,.12,.62,1.27,Q*.3,c));for(let Q of[.64,-.62])A.push(x(.26,.26,.12,12,Q,.26,0,[.045,.048,.052],0,0,"x",Math.PI*.5,2)),A.push(x(.15,.15,.135,10,Q,.26,0,a,0,0,"x",Math.PI*.5,3));A.push(u(.07,.13,.2,.85,.86,0,o,1)),A.push(u(.07,.11,.18,-.94,.76,0,h,2));let q=tt(A);A.push(E(.16,.34,-.22,1.24,0,[1,1,1],0,1,-.22)),A.push(u(.16,.26,.26,-.4,1.26,0,[.12,.13,.16],0,0,-.22)),A.push(S(.145,-.1,1.68,0,[1,1,1],0,3,1.06,1,.96)),A.push(u(.08,.1,.22,.02,1.66,0,r));for(let Q of[-1,1])A.push(E(.068,.28,-.04,.84,Q*.17,[.11,.12,.16],0,0,1.3)),A.push(E(.055,.28,.18,.62,Q*.18,[.11,.12,.16],0,0,-.22)),A.push(u(.16,.07,.09,.26,.44,Q*.18,[.08,.08,.09])),A.push(E(.052,.22,.02,1.28,Q*.21,[1,1,1],0,1,.82)),A.push(E(.042,.26,.34,1.15,Q*.26,[1,1,1],0,1,1.32));return{moto:tt(A),motoParked:q}},X=()=>{let A=[],q=[.09,.36,.76];A.push(_([[-1.24,.28],[1.08,.28],[1.36,.52],[1.32,.98],[1.12,1.08],[.88,.88],[-1.26,.98]],1.16,.075,q)),A.push(u(2.38,.09,1.33,-.02,.68,0,[.96,.82,.18])),A.push(_([[.94,.98],[1.14,1.06],[.96,1.66],[.76,1.74],[.72,1.02]],1.08,.035,r)),A.push(_([[-1.28,1.7],[.96,1.7],[.84,1.88],[-1.22,1.9]],1.34,.055,[.08,.1,.14])),A.push(u(.46,.38,1.02,-.82,.98,0,[.22,.16,.12])),A.push(E(.13,.28,.36,1.18,0,[.24,.28,.34],0,0,-.1)),A.push(S(.11,.38,1.48,0,[.58,.42,.3]));for(let[Q,de]of[[-1.18,.61],[-1.18,-.61],[.64,.61],[.64,-.61]])A.push(u(.065,.84,.065,Q,1.34,de,q));A.push(x(.22,.22,.14,10,1.08,.22,0,[.05,.05,.06],0,0,"x",Math.PI*.5,2)),A.push(x(.11,.11,.16,8,1.08,.22,0,a,0,0,"x",Math.PI*.5,3)),y(A,[-.8],.61,.22,.14,null,a),A.push(x(.11,.11,.08,10,1.38,.82,0,o,1,0,"z",Math.PI*.5));for(let Q of[-1,1])A.push(u(.06,.12,.24,-1.32,.8,Q*.44,h,2));return tt(A)},ee=()=>{let A=[];A.push(_([[-2.24,.36],[2.14,.36],[2.28,.56],[2.25,1.02],[1.82,1.24],[1.4,1.98],[-2.14,2.02],[-2.28,1.86],[-2.3,.6]],1.62,.06,t,0,0,0,-1,{noseTaper:.12,tailTaper:.08,crownY:.04,swell:.03,wheelXs:[1.42,-1.42],wheelR:.32})),v(A,[1.42,-1.42],.34,.33,.87),A.push(_([[-2.04,1.24],[1.56,1.24],[1.3,1.82],[-2.04,1.84]],1.82,0,r)),A.push(_([[-2.28,.62],[2.26,.62],[2.24,.82],[-2.29,.82]],1.82,0,n)),A.push(_([[-2.29,.84],[2.22,.84],[2.2,.92],[-2.29,.92]],1.83,0,[.1,.62,.32])),A.push(u(1.66,.22,.96,-.22,2.13,0,[.86,.88,.9])),A.push(u(.08,.18,.88,.64,2.12,0,f,3));for(let q of[-1,1])A.push(u(.14,.14,.1,1.72,1.32,q*.94,c)),A.push(u(.08,.16,.32,2.28,.9,q*.62,o,1)),A.push(u(.08,.18,.32,-2.31,.96,q*.65,h,2));return A.push(u(.08,.22,1.16,2.29,.72,0,c)),y(A,[1.42,-1.42],.78,.32,.22,.87),tt(A)},re=()=>{let A=[];A.push(u(4.56,.14,1.84,0,.31,0,c)),A.push(_([[-2.38,.34],[2.26,.34],[2.42,.5],[2.42,.96],[2.12,1.14],[1.46,1.2],[-2.22,1.22],[-2.42,1.06],[-2.42,.5]],1.72,.08,[1,1,1],0,1,0,-1,{noseTaper:.13,tailTaper:.09,crownY:.045,swell:.04,wheelXs:[1.5,-1.48],wheelR:.34})),A.push(g(_([[-2.18,1.18],[1.48,1.18],[1.06,1.84],[-2.08,1.86],[-2.3,1.66]],1.64,.055,[1,1,1],0,1,0,-1,{noseTaper:.1,tailTaper:.08,crownY:.04,swell:.015,rockerTuck:0}),1.22,1.86,.88)),v(A,[1.5,-1.48],.36,.35,.91),A.push(g(_([[-2.04,1.24],[1.38,1.24],[1.02,1.76],[-2.02,1.78]],1.7,0,r,0,0,0,1),1.24,1.78,.89)),A.push(u(.14,.5,1.72,.42,1.48,0,[1,1,1],0,1,-.14)),A.push(u(.08,.05,1.73,.1,1.22,0,a)),A.push(u(3.75,.045,1.74,-.32,1.21,0,a)),A.push(u(.1,.62,1.18,2.43,.74,0,a,0,0,0,0,3));for(let q=.5;q<=.96;q+=.11)A.push(u(.12,.032,1.1,2.45,q,0,[.16,.17,.2]));A.push(u(.14,.1,1.78,2.4,.34,0,a)),A.push(u(.28,.07,1.46,-2.26,1.83,0,[1,1,1],0,1,.12)),A.push(u(.06,.08,1.56,-2.44,1.16,0,a)),A.push(u(.07,.1,1.52,-2.44,1.04,0,h,2));for(let q of[-1,1])A.push(u(.12,.14,.36,2.42,.98,q*.68,o,1)),A.push(u(.12,.2,.32,-2.43,1.04,q*.72,h,2)),A.push(u(.16,.1,.14,1.06,1.22,q*.96,[1,1,1],0,1)),A.push(u(.24,.035,.04,-.35,1.06,q*.9,a));return y(A,[1.5,-1.48],.84,.34,.24,.9,a),tt(A)},Z=()=>{let A=[];A.push(u(4.28,.1,1.74,0,.26,0,c)),A.push(_([[-2.3,.29],[2.24,.29],[2.36,.44],[2.32,.74],[1.92,.88],[1.02,.96],[-1.72,.99],[-2.26,.92],[-2.36,.56]],1.68,.075,[1,1,1],0,1,0,-1,{noseTaper:.19,tailTaper:.15,crownY:.055,swell:.055,wheelXs:[1.44,-1.42],wheelR:.31})),A.push(g(_([[-1.56,.94],[.98,.94],[.34,1.41],[-.94,1.42]],1.5,.055,[1,1,1],0,1,0,-1,{noseTaper:.15,tailTaper:.13,crownY:.04,swell:.02,rockerTuck:0}),.96,1.42,.82)),v(A,[1.44,-1.42],.33,.32,.88),A.push(g(_([[-1.44,.98],[.88,.98],[.3,1.35],[-.88,1.36]],1.56,0,r,0,0,0,1),.98,1.36,.83)),A.push(u(.1,.24,1.24,2.34,.56,0,c)),A.push(u(.08,.05,1.48,2.35,.74,0,a)),A.push(u(.16,.16,1.52,-2.32,.36,0,c)),A.push(u(.06,.07,1.54,-2.35,.84,0,h,2)),A.push(u(.18,.07,.04,-.78,1.45,0,[1,1,1],0,1,-.25));for(let q of[-1,1])A.push(u(.1,.11,.38,2.33,.74,q*.62,o,1)),A.push(u(.1,.12,.36,-2.35,.84,q*.64,h,2)),A.push(u(.14,.08,.13,.68,1.02,q*.91,[1,1,1],0,1));return y(A,[1.44,-1.42],.81,.31,.23,.87,a),tt(A)},ue=()=>{let A=[],q=[.11,.12,.14];A.push(u(5.45,.26,.92,.05,.92,0,q,0,0,0,0,4)),A.push(u(.32,.44,2.42,2.74,.7,0,[.16,.17,.19],0,0,0,0,4)),A.push(_([[.48,.98],[2.76,.98],[2.88,1.24],[2.84,1.98],[2.64,2.94],[2.42,3.06],[.56,3.06],[.46,2.94]],2.26,.08,[1,1,1],0,1,0,-1,{noseTaper:.08,tailTaper:0,crownY:.035,swell:.02})),A.push(_([[.62,3.06],[2.42,3.06],[1.26,3.84],[.6,3.86]],2.18,.05,[1,1,1],0,1)),A.push(_([[2.66,2.02],[2.85,2.02],[2.66,2.86],[2.5,2.86]],2.14,0,r,0,0,0,1)),A.push(u(1.38,.74,2.42,1.66,2.42,0,r,0,0,0,0,1)),A.push(u(.28,.14,2.26,2.76,2.94,0,c,0,0,-.28));for(let Q of[-.62,0,.62])A.push(u(.08,.08,.16,2.66,3.08,Q,f,3));A.push(u(.1,.72,1.72,2.88,1.48,0,c));for(let Q of[1.26,1.46,1.66])A.push(u(.12,.07,1.62,2.9,Q,0,a,0,0,0,0,3));for(let Q of[-1,1])A.push(u(.14,.52,.1,2.52,2.28,Q*1.34,c)),A.push(x(.02,.02,.36,6,2.52,2.54,Q*1.24,a,0,0,"x",Q*.45,3)),A.push(u(.12,.22,.42,2.9,.74,Q*.86,o,1)),A.push(x(.26,.26,1.15,10,-.05,.76,Q*.88,[.72,.75,.79],0,0,"z",Math.PI*.5,5)),A.push(u(2.38,.09,.62,-1.62,1.1,Q*.96,c)),A.push(u(.08,.2,.34,-2.72,.84,Q*.84,h,2));return A.push(x(.08,.08,2.3,8,.34,2.25,-.96,a,0,0,"y",0,3)),A.push(u(.24,1.85,.26,.32,2.15,.88,c)),A.push(x(.46,.48,.14,12,-1.58,1.18,0,[.16,.17,.19],0,0,"y",0,4)),y(A,[1.82],1.06,.5,.32,null,a,!1),y(A,[-1.02,-2.18],1.06,.5,.28,null,a,!0),tt(A)},we=()=>{let A=[],q=[.11,.12,.14];A.push(u(12.06,.24,1.12,0,1.04,0,q,0,0,0,0,4));for(let Q of[-5.96,-2.95,0,3.05,5.96])A.push(u(.24,.22,2.4,Q,1.06,0,q,0,0,0,0,4));for(let Q of[-1,1]){A.push(u(.16,.62,.16,3.35,.62,Q*.78,q)),A.push(u(4.65,.12,.06,.2,.68,Q*1.12,[.76,.78,.8],0,0,0,0,5)),A.push(u(3.38,.09,.6,-4.18,1.1,Q*.96,c));for(let de of[-1.2,1.8,4.5])A.push(u(.22,.08,.06,de,1.02,Q*1.16,f,3));A.push(u(.08,.2,.44,-6.12,.94,Q*.86,h,2))}A.push(u(.14,.16,2.34,-6.08,.56,0,[.85,.22,.2])),A.push(u(12.16,2.86,2.44,0,2.61,0,[1,1,1],0,1,0,0,5));for(let Q of[-6.02,6.02])for(let de of[-1.18,1.18])A.push(u(.22,2.9,.16,Q,2.61,de,[.86,.88,.9],0,1,0,0,5));for(let Q=-5.2;Q<=5.2;Q+=1.3)A.push(u(.18,2.68,2.465,Q,2.61,0,[.94,.95,.96],0,1,0,0,5));return y(A,[-3.06,-4.18,-5.3],1.06,.49,.28,null,a,!0),tt(A)},Y=[[9.4,2.35,2.5,0,1.95,0,t,0],[9.44,.62,2.54,0,1,0,[1,1,1],0,1],[8.9,1.05,2.55,-.1,2.35,0,r,0],[.07,.26,1.7,4.74,2.98,0,f,3],[.08,.2,.4,4.71,.95,.85,o,1],[.08,.2,.4,4.71,.95,-.85,o,1],[.7,2.25,2.3,-5,1.85,0,[.16,.16,.18],0],...L([3,-2.8],1.13,.5,.3)],he=[[9,2.35,2.5,0,1.95,0,t,0],[9.04,.62,2.54,0,1,0,[1,1,1],0,1],[8.4,1.05,2.55,.1,2.35,0,r,0],[.08,.28,.5,-4.51,1.1,.9,h,2],[.08,.28,.5,-4.51,1.1,-.9,h,2],...L([-2.6],1.13,.5,.3)];return{car:T(),_carBox:w([[4.3,.62,1.8,0,.72,0,[1,1,1],0,1],[2.3,.58,1.62,-.25,1.31,0,r,0,0,1],[2.1,.06,1.5,-.25,1.62,0,[1,1,1],0,1],[.08,.18,.35,2.16,.82,.55,o,1],[.08,.18,.35,2.16,.82,-.55,o,1],[.08,.16,.4,-2.16,.86,.55,h,2],[.08,.16,.4,-2.16,.86,-.55,h,2],...L([1.35,-1.35],.78)]),hatch:M(),_hatchBox:w([[3.72,.56,1.68,0,.66,0,[1,1,1],0,1],[2.05,.5,1.48,-.32,1.18,0,r,0,0,1],[1.75,.06,1.38,-.34,1.45,0,[1,1,1],0,1],[.08,.14,.32,1.88,.72,.52,o,1],[.08,.14,.32,1.88,.72,-.52,o,1],[.08,.16,.34,-1.88,.8,.52,h,2],[.08,.16,.34,-1.88,.8,-.52,h,2],...L([1.14,-1.16],.74,.29,.2)]),suv:P(),_suvBox:w([[4.6,.74,1.9,0,.84,0,[1,1,1],0,1],[2.85,.64,1.72,-.32,1.5,0,r,0,0,1],[2.55,.08,1.56,-.36,1.84,0,[1,1,1],0,1],[.09,.18,.38,2.32,.92,.62,o,1],[.09,.18,.38,2.32,.92,-.62,o,1],[.09,.2,.44,-2.32,1,.62,h,2],[.09,.2,.44,-2.32,1,-.62,h,2],...L([1.44,-1.42],.86,.38,.26)]),pickup:C(),_pickupBox:w([[2.2,.72,1.78,1.12,.82,0,[1,1,1],0,1],[1.1,.6,1.6,.64,1.44,0,r,0,0,1],[.85,.08,1.48,.44,1.76,0,[1,1,1],0,1],[2.25,.56,1.78,-1.16,.88,0,[1,1,1],0,1],[1.75,.56,1.42,-1.14,1.02,0,[.22,.34,.48],0,0,4],[.08,.16,.36,2.26,.88,.58,o,1],[.08,.16,.36,2.26,.88,-.58,o,1],[.08,.2,.28,-2.3,.86,.72,h,2],[.08,.2,.28,-2.3,.86,-.72,h,2],...L([1.46,-1.36],.84,.35,.24)]),mpvLux:re(),_mpvLuxBox:w([[4.82,.86,1.86,0,.82,0,[1,1,1],0,1],[3.48,.62,1.72,-.34,1.54,0,r,0,0,1],[3.35,.08,1.62,-.4,1.88,0,[1,1,1],0,1],[.1,.58,1.15,2.43,.74,0,a,0,0,3],[.1,.14,.36,2.42,.98,.66,o,1],[.1,.14,.36,2.42,.98,-.66,o,1],[.08,.14,1.54,-2.42,1.04,0,h,2],...L([1.5,-1.48],.84,.34,.24)]),sedan:Z(),_sedanBox:w([[4.64,.58,1.8,0,.64,0,[1,1,1],0,1],[2.36,.44,1.54,-.26,1.16,0,r,0,0,1],[1.75,.06,1.4,-.3,1.4,0,[1,1,1],0,1],[.09,.12,.38,2.34,.74,.62,o,1],[.09,.12,.38,2.34,.74,-.62,o,1],[.08,.1,1.54,-2.34,.84,0,h,2],...L([1.44,-1.42],.81,.31,.22)]),taxi:R(),_taxiBox:w([[4.4,.58,1.72,0,.68,0,[1,1,1],0,1],[2.1,.52,1.52,-.2,1.24,0,r,0,0,1],[1.7,.07,1.46,-.2,1.52,0,[1,1,1],0,1],[.3,.18,.54,-.15,1.63,0,[1,.92,.68],3],[.08,.16,.32,2.22,.74,.55,o,1],[.08,.16,.32,2.22,.74,-.55,o,1],[.08,.16,.34,-2.22,.78,.55,h,2],[.08,.16,.34,-2.22,.78,-.55,h,2],...L([1.35,-1.35],.76)]),boxvan:F(),_boxvanBox:w([[1.45,1.45,1.76,1.62,1.18,0,[.94,.94,.93],0],[3.25,1.96,1.92,-.78,1.58,0,[1,1,1],0,1,5],[.08,.62,1.54,2.35,1.44,0,r,0,0,1],[.08,.18,.32,2.36,.78,.62,o,1],[.08,.18,.32,2.36,.78,-.62,o,1],[.08,.2,.36,-2.42,.82,.7,h,2],[.08,.2,.36,-2.42,.82,-.7,h,2],...L([1.6,-1.35],.82,.34)]),truck:k(),_truckBox:w([[2.05,2,2.26,2.82,1.66,0,[.95,.72,.12],0],[5.75,2.52,2.42,-1.18,2.14,0,[1,1,1],0,1,5],[.1,.82,2,3.86,2.02,0,r,0,0,1],[.08,.22,.4,3.9,.86,.82,o,1],[.08,.22,.4,3.9,.86,-.82,o,1],[.08,.24,.44,-4.08,.96,.86,h,2],[.08,.24,.44,-4.08,.96,-.86,h,2],...L([2.85,-1.6,-2.75],1.05,.45,.3)]),semiCab:ue(),_semiCabBox:w([[2.36,2.1,2.36,1.68,2.04,0,[1,1,1],0,1],[1.45,.62,2.16,1.3,3.38,0,[1,1,1],0,1],[5.4,.28,.98,.05,.92,0,c,0,0,4],[.1,.82,2.14,2.84,2.42,0,r,0,0,1],[.1,.22,.42,2.9,.74,.86,o,1],[.1,.22,.42,2.9,.74,-.86,o,1],...L([1.82,-1.02,-2.18],1.06,.5,.32)]),semiTrailer:we(),_semiTrailerBox:w([[12.06,.28,1.16,0,1.02,0,c,0,0,4],[12.16,2.86,2.44,0,2.61,0,[1,1,1],0,1,5],[.08,.2,.44,-6.12,.94,.86,h,2],[.08,.2,.44,-6.12,.94,-.86,h,2],...L([-3.06,-4.18,-5.3],1.06,.49,.32)]),bus:U(),_busBox:w(Y),busR:O(),_busRBox:w(he),busJoint:z(),...V(),_motoParkedBox:w([[1.6,.42,.32,0,.62,0,[1,1,1],0,2],...[.62,-.62].map(A=>[.56,.56,.12,A,.28,0,[.05,.05,.06],0,0,2]),[.76,.13,.34,-.34,.88,0,c],[.24,.3,.32,.62,.96,0,c],[.08,.06,.68,.6,1.08,0,c]]),_motoBox:w([[1.6,.42,.32,0,.62,0,[.12,.12,.13],0,0,4],...[.62,-.62].map(A=>[.56,.56,.12,A,.28,0,[.05,.05,.06],0,0,2]),[.42,.62,.42,-.15,1.22,0,[1,1,1],0,1],[.5,.18,.4,.05,.86,0,[.16,.17,.2],0,0,4],[.27,.27,.27,-.08,1.72,0,[1,1,1],0,1],[.06,.12,.14,.82,.78,0,o,1],[.06,.1,.16,-.82,.72,0,h,2]]),bajaj:X(),_bajajBox:w([[2,.85,1.3,-.15,.85,0,[.1,.34,.72],0],[1.7,.08,1.36,-.25,1.78,0,[.08,.1,.14],0,0,4],[.1,.55,1.2,.8,1.5,0,r,0,0,1],[.08,.9,.08,-1.05,1.32,.64,[.1,.34,.72],0],[.08,.9,.08,-1.05,1.32,-.64,[.1,.34,.72],0],[.08,.9,.08,.6,1.32,.62,[.1,.34,.72],0],[.08,.9,.08,.6,1.32,-.62,[.1,.34,.72],0],[.7,.45,.5,1.05,.62,0,[.1,.34,.72],0],[.06,.12,.2,1.41,.85,0,o,1],[.06,.1,.25,-1.16,.8,.45,h,2],[.06,.1,.25,-1.16,.8,-.45,h,2],[.4,.4,.12,1.15,.2,0,[.06,.06,.07],0,0,2],...L([-.75],.62,.2,.12)]),mikro:ee(),_mikroBox:w([[4.5,1.25,1.72,0,1.15,0,t,0],[4.52,.22,1.74,0,.72,0,n,0],[4.52,.07,1.74,0,.88,0,[.1,.62,.32],0],[3.6,.55,1.75,-.3,1.45,0,r,0,0,1],[.06,.6,1.5,2.26,1.45,0,r,0,0,1],[1.6,.2,.9,-.2,1.88,0,[.84,.86,.88],0,0,4],[.06,.16,.85,.62,1.88,0,f,3],[.08,.16,.3,2.26,.9,.62,o,1],[.08,.16,.3,2.26,.9,-.62,o,1],[.08,.16,.3,-2.26,.95,.65,h,2],[.08,.16,.3,-2.26,.95,-.65,h,2],...L([1.4,-1.4],.74,.32)]),...Bp({TJW:t,TJB:n,TJS:s,DK:r,CHRM:a,TRIM:c,BUMP:l,HEAD:o,TAIL:h,AMB:f,prep:d,taperZ:g,sculptBody:m,addWheelFlares:v,box:u,ext:_,cyl:x,cap:E,ball:S,wheelSet:y,vehGeo:w,boxWheels:L}),...kp()}}function zp(){let e=[.75,.77,.8],t=[.6,.62,.66],n=[.8,.82,.85],s=[.8,.08,.09],r=[.94,.94,.93],a=[.13,.135,.155],c=[.2,.21,.24],l=[.09,.095,.11],o=[.055,.075,.115],h=[.5,.51,.54],f=[.11,.115,.13],p=[.69,.71,.74],d=[.79,.81,.85],g=[.34,.36,.39],u=[.1,.22,.45],b=[.18,.16,.44],m=[.93,.42,.14],v=[.95,.78,.12],_=[.55,.11,.33],x=[.83,.66,.24],E=[.05,.31,.65],S=[.02,.64,.9],y=[.27,.73,.24],w=[.93,.94,.96],L=[.83,.11,.14],T=[.09,.1,.12],M=[.95,.96,.97],P=[.08,.19,.39],C=[.93,.42,.14],R=[.66,.68,.72],F=(G,j,oe,J)=>{let te=[];te.push([G-.08,j[0]-.06]);for(let xe of j)te.push([G,xe]);let H=.33;for(let xe of[22,48,72]){let ye=xe*Math.PI/180;te.push([G-H+H*Math.cos(ye),oe+H*Math.sin(ye)])}return te.push([G-H,oe+H],[G*.42,J-.025]),[...te,[0,J],...te.slice().reverse().map(([xe,ye])=>[-xe,ye])]},k=[.94,1.24,1.32,1.58,1.66,1.78,1.85,2.58,2.64,2.8,2.92,3,3.08],U=F(1.42,k,3.08,3.52),O=F(1.33,[.9,1.18,1.56,1.74,2.62,2.84,2.96,3.02],3.02,3.44),z=()=>{let G=[],j=[],oe=[],J=[],te=new ze,H=(N,D,$,pe,le,ve,Re)=>{let fe=D[0]-N[0],Se=D[1]-N[1],De=D[2]-N[2],K=$[0]-N[0],Ce=$[1]-N[1],Me=$[2]-N[2],Ne=Se*Me-De*Ce,Fe=De*K-fe*Me,Ue=fe*Ce-Se*K;Re&&Ne*Re[0]+Fe*Re[1]+Ue*Re[2]<0&&([D,$]=[$,D]),G.push(...N,...D,...$),te.setRGB(pe[0],pe[1],pe[2],kt);for(let Ye=0;Ye<3;Ye++)j.push(te.r,te.g,te.b),oe.push(le),J.push(ve)},xe=(N,D,$,pe,le,ve,Re,fe)=>{H(N,D,$,le,ve,Re,fe),H(N,$,pe,le,ve,Re,fe)},ye=(N,D,$=0,pe=0)=>{N.index&&(N=N.toNonIndexed());let le=N.attributes.position.array;te.setRGB(D[0],D[1],D[2],kt);for(let ve=0;ve<le.length;ve+=3)G.push(le[ve],le[ve+1],le[ve+2]),j.push(te.r,te.g,te.b),oe.push($),J.push(pe)};return{tri:H,quad:xe,geo:ye,box:(N,D,$,pe,le,ve,Re,fe=0,Se=0,De=0)=>{let K=new Qt(N,D,$);De&&K.rotateZ(De),K.translate(pe,le,ve),ye(K,Re,fe,Se)},cyl:(N,D,$,pe,le,ve,Re,fe,Se=0,De=0,K="y",Ce=0)=>{let Me=new en(D,N,$,pe);K==="x"?Me.rotateZ(Math.PI*.5):K==="z"&&Me.rotateX(Math.PI*.5),Ce&&Me.rotateZ(Ce),Me.translate(le,ve,Re),ye(Me,fe,Se,De)},rod:(N,D,$,pe,le,ve,Re,fe,Se=1)=>{let De=pe-N,K=le-D,Ce=ve-$,Me=Math.hypot(De,K,Ce);if(Me<1e-4)return;let Ne=new en(Re,Re,Me,6),Fe=new gn().setFromUnitVectors(new W(0,1,0),new W(De/Me,K/Me,Ce/Me));Ne.applyMatrix4(new et().makeRotationFromQuaternion(Fe)),Ne.translate((N+pe)*.5,(D+le)*.5,($+ve)*.5),ye(Ne,fe,0,Se)},capLoop:(N,D,$,pe)=>{for(let le=0;le<N.length;le++){let ve=N[le],Re=N[(le+1)%N.length],[fe,Se,De]=pe((ve[1]+Re[1])*.5,(ve[0]+Re[0])*.5);H([D,2.1,0],[D,ve[1],ve[0]],[D,Re[1],Re[0]],fe,Se,De,[$,0,0])}},build:()=>{let N=new nt;return N.setAttribute("position",new He(G,3)),N.setAttribute("color",new He(j,3)),N.setAttribute("aLight",new He(oe,1)),N.setAttribute("aMat",new He(J,1)),N.computeVertexNormals(),N}}},V=(G,j,oe=[-1.06,1.06],J=.43,te=.96,H=!1)=>{for(let xe of j){let ye=oe.length>2?3.65:2.65;G.box(.76,.24,2.08,xe,.66,0,f);for(let Ae of[-1,1])G.cyl(.24,.24,.22,8,xe,.68,Ae*.86,l,0,0,"y"),G.box(ye,.16,.14,xe,.46,Ae*te,[.11,.115,.135]),G.box(ye*.64,.14,.15,xe,.6,Ae*te,[.13,.135,.16]),G.rod(xe-.56,.54,Ae*(te+.08),xe+.56,.62,Ae*(te+.08),.038,g,1),H&&(G.box(.86,.1,.12,xe,.34,Ae*(te+.14),v,0,0),G.box(.32,.07,.24,xe,.28,Ae*(te+.22),d,0,1));for(let Ae of oe){G.cyl(.085,.085,1.66,6,xe+Ae,J-.08,0,g,0,1,"z");for(let ae of[-1,1])G.cyl(J,J,.12,12,xe+Ae,J-.08,ae*.74,[.22,.22,.24],0,1,"z"),G.cyl(J*.68,J*.68,.14,10,xe+Ae,J-.08,ae*.74,[.34,.35,.38],0,1,"z"),G.box(.26,.24,.18,xe+Ae,J-.06,ae*(te+.03),[.18,.19,.22],0,1),G.cyl(.08,.08,.2,6,xe+Ae,J+.12,ae*te,[.28,.3,.34],0,1,"y")}}},X=(G,j,oe,J,te,H,xe,ye=3)=>{let Ae=oe*.5,ae=J*.5,Le=Math.min(.68,oe*.18),Ie=Math.min(.24,J*.16),Ee=te,N=te+H,D=[[-Ae,-ae],[Ae,-ae],[Ae,ae],[-Ae,ae]],$=[[-Ae+Le,-ae+Ie],[Ae-Le,-ae+Ie],[Ae-Le,ae-Ie],[-Ae+Le,ae-Ie]];for(let le=0;le<4;le++){let ve=(le+1)%4,Re=D[le],fe=D[ve],Se=$[ve],De=$[le],K=[Re[0]+fe[0]>0?1:Re[0]+fe[0]<0?-1:0,.35,Re[1]+fe[1]>0?1:Re[1]+fe[1]<0?-1:0];G.quad([j+Re[0],Ee,Re[1]],[j+fe[0],Ee,fe[1]],[j+Se[0],N,Se[1]],[j+De[0],N,De[1]],xe,0,1,K)}G.quad([j+$[0][0],N,$[0][1]],[j+$[1][0],N,$[1][1]],[j+$[2][0],N,$[2][1]],[j+$[3][0],N,$[3][1]],xe,0,1,[0,1,0]);let pe=oe-Le*2.2;if(pe>1.2){G.box(pe*.92,.035,(ae-Ie)*1.48,j,N+.015,0,c,0,1);let le=Math.max(2,Math.min(ye,Math.floor(pe/1.4)));for(let ve=0;ve<le;ve++){let Re=j-pe*.36+(le>1?ve/(le-1)*pe*.72:0);G.cyl(.36,.38,.05,10,Re,N+.03,0,a,0,1,"y"),G.cyl(.11,.11,.065,6,Re,N+.035,0,d,0,1,"y")}}for(let le of[-1,1])G.box(oe*.86,.04,.06,j,Ee+.02,le*(ae+.02),g,0,1)},ee=(G,j,oe,J,te={})=>{let{winY0:H=1.78,winY1:xe=2.66,frameCol:ye=l,sillCol:Ae=d,fluted:ae=!1,roofY:Le=3.52,carHalfL:Ie=9.8}=te;for(let Ee of[-1,1]){let N=Ee*(j+.016);for(let[D,$]of oe){let pe=$-D,le=(D+$)*.5,ve=xe-H,Re=(H+xe)*.5;G.box(pe+.06,.045,.036,le,xe+.01,N,ye),G.box(pe+.08,.052,.042,le,H-.012,N,Ae,0,1),G.box(.042,ve+.04,.036,D,Re,N,ye),G.box(.042,ve+.04,.036,$,Re,N,ye),pe>1.35&&G.box(.036,ve,.032,le,Re,N,ye)}for(let D of J)G.box(.032,1.84,.032,D,1.86,N,l),G.box(1.3,.055,.055,D,2.83,Ee*(j+.026),d,0,1),G.box(1.26,.075,.14,D,.9,Ee*(j-.02),g,0,1),G.box(.04,.52,.04,D-.66,1.48,Ee*(j+.028),d,0,1);if(ae)for(let D of[1.04,1.14,1.22,2.86,2.95])G.box(Ie*1.92,.024,.026,0,D,Ee*(j+.012),n,0,1)}G.box(Ie*1.88,.04,.09,0,Le+.02,.72,g,0,1)},re=(G,j,oe=3.54,J=5.3)=>{for(let H of[-.46,.46])for(let xe of[j-.56,j+.56])G.cyl(.075,.065,.2,8,xe,oe+.09,H,[.84,.8,.74],0,0,"y"),G.cyl(.095,.095,.03,8,xe,oe+.12,H,[.9,.87,.82],0,0,"y");G.box(1.48,.075,1.06,j,oe+.2,0,a,0,1);let te=(oe+.24+J)*.5;for(let H of[-.3,.3])G.rod(j-.46,oe+.24,H,j+.86,te,H*.65,.034,g,1),G.rod(j+.86,te,H*.65,j-.08,J,H*.35,.028,d,1);G.box(.14,.055,1.56,j-.08,J+.025,0,[.26,.27,.3],0,1);for(let H of[-1,1])G.rod(j-.08,J+.025,H*.78,j-.08,J-.14,H*.98,.022,m,0)},Z=(G,j=8.4)=>{G.box(j*2,.34,2.38,0,.78,0,f);for(let oe of[-3.4,-2.5])G.cyl(.18,.18,1.65,8,oe,.56,.35,g,0,1,"z");G.box(2.65,.44,1.98,.45,.52,0,[.16,.17,.19],0,1);for(let oe=-.65;oe<=1.55;oe+=.22)for(let J of[-1,1])G.box(.05,.36,.04,oe,.52,J*1.01,g,0,1);G.box(1.95,.4,1.88,3.35,.54,0,[.14,.15,.17])},ue=(G,j,oe,J)=>{for(let[te,H,xe]of oe)for(let ye=0;ye<j.length;ye++){let Ae=j[ye],ae=j[(ye+1)%j.length],Le=(Ae[1]+ae[1])*.5,Ie=(Ae[0]+ae[0])*.5,[Ee,N,D]=Ae[1]===ae[1]&&Ae[1]<.96?[f,0,0]:J(xe,Le,Ie);G.quad([te,Ae[1],Ae[0]],[H,Ae[1],Ae[0]],[H,ae[1],ae[0]],[te,ae[1],ae[0]],Ee,N,D,[0,Le-2.2,Ie])}},we=(G,j,oe,J,te,H,xe,ye,Ae)=>{let ae=[0,.36,.72,1].map(Ee=>j.map(([N,D])=>{let $=Math.max(0,Math.min(1,(D-.88)/2.64)),pe=Math.pow(Ee,1.35),le=N*(1-(1-H)*pe*(.68+.32*$)),ve=D+.06*Ee*(1-$)-xe*pe*($*$),Re=oe+J*Ee-te*Ee*Math.pow($,1.28);return[le,ve,Re]}));for(let Ee=0;Ee<ae.length-1;Ee++){let N=ae[Ee],D=ae[Ee+1];for(let $=0;$<N.length;$++){let pe=N[$],le=N[($+1)%N.length],ve=D[$],Re=D[($+1)%D.length],fe=(pe[1]+le[1]+ve[1]+Re[1])*.25,Se=(pe[0]+le[0]+ve[0]+Re[0])*.25,[De,K,Ce]=ye(fe,Se,Ee);G.quad([pe[2],pe[1],pe[0]],[ve[2],ve[1],ve[0]],[Re[2],Re[1],Re[0]],[le[2],le[1],le[0]],De,K,Ce,[.42,fe-2.1,Se])}}let Le=ae[ae.length-1],Ie=oe+J-te*.48;for(let Ee=0;Ee<Le.length;Ee++){let N=Le[Ee],D=Le[(Ee+1)%Le.length],$=(N[1]+D[1])*.5,pe=(N[0]+D[0])*.5,[le,ve,Re]=Ae($,pe);G.tri([Ie,2.02,0],[N[2],N[1],N[0]],[D[2],D[1],D[0]],le,ve,Re,[1,.28,0])}},Y=()=>{let G=z(),j=6,oe=(H,xe)=>[[H,1.02],[H,xe-.28],[H*.84,xe-.08],[H*.45,xe],[0,xe+.02],[-H*.45,xe],[-H*.84,xe-.08],[-H,xe-.28],[-H,1.02]],J=oe(1.04,3.16),te=oe(.95,3.07);for(let H=0;H<j*2;H++){let xe=-.5+H/(j*2),ye=-.5+(H+1)/(j*2),Ae=H%2===0?J:te,ae=H%2===0?te:J,Le=H%2===0?[.12,.125,.145]:[.075,.08,.095];for(let Ie=0;Ie<Ae.length-1;Ie++){let Ee=Ae[Ie],N=Ae[Ie+1],D=ae[Ie],$=ae[Ie+1];G.quad([xe,Ee[1],Ee[0]],[ye,D[1],D[0]],[ye,$[1],$[0]],[xe,N[1],N[0]],Le,0,0,[0,(Ee[1]+N[1])*.5-2,(Ee[0]+N[0])*.5])}}for(let H of[-.46,.46])G.box(.08,2.22,2.14,H,2.12,0,g,0,1);G.box(1,.2,.28,0,.84,0,a,0,1),G.box(.32,.28,.42,0,.84,0,g,0,1);for(let H of[-1,1])G.rod(-.48,1.06,H*.52,0,.72,H*.62,.032,l,0),G.rod(0,.72,H*.62,.48,1.06,H*.52,.032,l,0);return G.build()},he=()=>{let G=z();G.box(1,.24,.34,0,.86,0,[.16,.17,.19],0,1),G.box(.42,.34,.48,0,.86,0,g,0,1);for(let j of[-1,1])G.cyl(.09,.09,1,8,0,.96,j*.78,a,0,1,"x"),G.cyl(.18,.18,.08,10,-.05,.96,j*.78,g,0,1,"x"),G.cyl(.18,.18,.08,10,.05,.96,j*.78,g,0,1,"x"),G.rod(-.48,.88,j*.36,0,.54,j*.44,.036,l,0),G.rod(0,.54,j*.44,.48,.88,j*.36,.036,l,0),G.rod(-.48,1.48,j*.66,0,1.32,j*.66,.022,v,0),G.rod(0,1.32,j*.66,.48,1.48,j*.66,.022,v,0);return G.box(.96,.07,1.12,0,1.12,0,g,0,1),G.build()},A=()=>{let G=z(),j=F(1.38,[1.04,1.38,1.54,1.76,2.98,3.12],3.12,3.52);ue(G,j,[[-6.55,-5.65,"door"],[-5.65,-2.85,"body"],[-2.85,.45,"rad"],[.45,5.65,"body"],[5.65,6.55,"door"]],(J,te)=>te>3.12?[h,0,0]:te<1.46?[u,0,0]:te<1.72?[m,0,0]:J==="rad"&&te>2.14&&te<2.96?[c,0,1]:J==="door"&&te>1.84&&te<2.86?[o,4,2]:[r,0,0]),X(G,-1.15,5.2,2.02,3.5,.28,c,3);for(let J=-2.75;J<=.35;J+=.34)for(let te of[-1,1])G.box(.1,.78,.055,J,2.54,te*1.4,a,0,1);for(let J of[-1,1]){for(let te of[-4.4,-3.2,1.2,2.4,3.6,4.8])G.box(.03,1.24,.025,te,2.38,J*1.39,g);for(let te of[-6.1,6.1])G.box(.96,.05,.04,te,2.88,J*1.4,l),G.box(.96,.05,.04,te,1.82,J*1.4,d,0,1),G.box(.05,.88,.05,te-.5,1.98,J*1.41,v),G.box(.66,.08,.16,te,.72,J*1.36,g,0,1)}G.cyl(.32,.28,.38,10,2.85,3.68,0,a,0,1,"y"),G.box(1.18,.22,1.02,2.85,3.58,0,c,0,1);for(let J of[-4.9,4.9])for(let te of[-.18,0,.18])G.cyl(.04,.08,.36,6,J,3.64,te,d,0,1,"x");for(let J of[1,-1]){let te=J>0,H=(ae,Le,Ie,Ee,N,D,$)=>{for(let pe of[-1,1])G.quad([ae,N,pe*Ie],[Le,N,pe*Ee],[Le,D,pe*Ee],[ae,D,pe*Ie],$,0,0,[0,0,pe]);G.quad([Le,N,-Ee],[Le,N,Ee],[Le,D,Ee],[Le,D,-Ee],$,0,0,[J,0,0])};H(J*6.55,J*8.82,1.38,1.12,1.04,1.46,u),H(J*6.55,J*8.82,1.38,1.12,1.46,1.72,m),H(J*6.55,J*8.82,1.38,1.12,1.72,2.26,r),G.quad([J*6.55,2.26,-1.38],[J*8.82,2.26,-1.12],[J*8.82,2.26,1.12],[J*6.55,2.26,1.38],r,0,0,[0,1,0]);let xe=J*6.55,ye=J*8.16,Ae=J*7.64;G.quad([xe,2.26,-1.36],[ye,2.26,-1.22],[Ae,3.16,-1.14],[xe,3.16,-1.34],r,0,0,[0,0,-1]),G.quad([xe,2.26,1.36],[ye,2.26,1.22],[Ae,3.16,1.14],[xe,3.16,1.34],r,0,0,[0,0,1]),G.quad([xe,3.16,-1.34],[Ae,3.16,-1.14],[Ae,3.16,1.14],[xe,3.16,1.34],h,0,0,[0,1,0]),G.quad([ye,2.28,-1.12],[ye,2.28,1.12],[Ae,3.08,1.05],[Ae,3.08,-1.05],o,4,2,[J,.35,0]),G.box(.09,.84,.11,J*7.92,2.68,0,a,0,0,J*.52),G.box(.24,.08,2.22,J*7.72,3.16,0,c,0,1);for(let ae of[-.52,.52])G.rod(J*8.06,2.34,ae,J*7.82,2.86,ae+.14,.018,a,0);G.box(.14,.22,.54,J*7.72,3.26,0,c,0,1),G.box(.1,.14,.42,J*7.78,3.26,0,te?[1,.96,.82]:[.5,.1,.1],te?1:0,2);for(let ae of[-.72,.72])G.box(.12,.24,.4,J*8.8,1.56,ae,d,0,1),G.box(.1,.16,.32,J*8.85,1.56,ae,te?[1,.97,.88]:[.92,.08,.06],te?1:2,2);G.box(.46,.5,2.48,J*8.76,.66,0,u,0,0,J*.26),G.box(.32,.16,2.52,J*8.76,.98,0,v,0,0),te&&G.box(.44,.22,.34,J*8.98,.84,0,a,0,1);for(let ae of[-1.14,1.14])G.cyl(.032,.032,1.18,6,J*8.82,1.6,ae,v,0,0,"y"),G.rod(J*8.82,2.16,ae,J*7.9,2.16,ae*1.06,.028,v,0)}G.box(16.8,.46,2.46,0,.8,0,f),G.box(4.8,.56,2.18,0,.52,0,[.14,.15,.17]);for(let J of[-1,1])G.cyl(.19,.19,2.2,8,2.6,.62,J*1.06,g,0,1,"x");return V(G,[-5.6,5.6],[-1.32,0,1.32],.46,1),G.build()},q=()=>{let G=z(),j=F(1.06,[1.14,1.48,1.72,2.94,3.06],3.06,3.38);ue(G,j,[[-7.8,-4.55,"rad"],[-4.55,3.85,"body"]],(te,H)=>H>3.06?[h,0,0]:H<1.48?[u,0,0]:H<1.72?[m,0,0]:te==="rad"&&H>2.08&&H<2.86?[c,0,1]:[r,0,0]),G.capLoop(j,-7.8,-1,te=>te<1.48?[u,0,0]:te<1.72?[m,0,0]:[r,0,0]),G.box(16.4,.24,2.66,0,1.04,0,u,0,0);for(let te of[-1,1]){G.cyl(.028,.028,11.4,6,-1.95,2.04,te*1.28,v,0,0,"x"),G.cyl(.024,.024,11.4,6,-1.95,1.56,te*1.28,v,0,0,"x");for(let H=-7.4;H<=3.6;H+=1.8)G.cyl(.026,.026,.98,6,H,1.56,te*1.28,v,0,0,"y");for(let H=-7.3;H<=-4.7;H+=.38)G.box(.1,.76,.055,H,2.48,te*1.08,a,0,1);for(let H=-3.8;H<=3;H+=1.15)G.box(.03,1.2,.03,H,2.34,te*1.07,g)}X(G,-6.1,3,1.88,3.36,.2,c,2),G.cyl(.28,.24,.4,10,1.4,3.54,0,a,0,1,"y");let J=F(1.34,[1.14,1.48,1.72,3.04],3.04,3.44);ue(G,J,[[3.85,6.2,"cab"]],(te,H)=>H>3.04?[h,0,0]:H<1.48?[u,0,0]:H<1.72?[m,0,0]:[r,0,0]),G.capLoop(J,3.85,-1,()=>[r,0,0]);for(let te of[-1,1])G.box(1.42,.68,.05,5.15,2.48,te*1.35,o,4,2),G.box(1.48,.045,.06,5.15,2.84,te*1.36,l),G.box(1.48,.045,.06,5.15,2.12,te*1.36,d,0,1);we(G,J,6.2,2.25,1.35,.78,.56,te=>te>2.95?[h,0,0]:te<1.48?[u,0,0]:te<1.72?[m,0,0]:[r,0,0],(te,H)=>te>2.14&&te<2.96&&Math.abs(H)<.98?[o,4,2]:te<1.48?[u,0,0]:te<1.72?[m,0,0]:[r,0,0]),G.box(.12,.2,.48,7.12,3.14,0,c,0,1),G.box(.1,.15,.4,7.16,3.14,0,[1,.96,.84],1,2);for(let te of[-.66,.66])G.box(.12,.22,.36,8.38,1.56,te,d,0,1),G.box(.1,.16,.3,8.42,1.56,te,[1,.97,.88],1,2),G.box(.08,.16,.26,-7.84,1.52,te,[.92,.08,.06],2,2);return G.box(.42,.48,2.42,8.38,.66,0,u,0,0,.26),G.box(.46,.22,.34,8.62,.84,0,a,0,1),G.box(15.6,.44,2.38,0,.78,0,f),G.box(4.2,.52,2.04,-.4,.54,0,[.14,.15,.17]),V(G,[-5.2,5.2],[-1.26,0,1.26],.45,.98),G.build()},Q=(G="ssng",j=!1)=>{let oe=z(),J=G==="ssng"||G==="panoramic"||G==="pembangkit",te=J?n:r,H=J?1:0,xe=[],ye=()=>{let ae=[];if(ae.push([-9.9,-8.95,"end"],[-8.95,-7.95,"d"],[-7.95,-7.45,"end"]),G==="pembangkit")ae.push([-7.45,-4.4,"louv"],[-4.4,-3.5,"p"],[-3.5,-.4,"louv"],[-.4,.5,"p"],[.5,3.6,"louv"],[3.6,4.5,"p"],[4.5,7.45,"louv"]);else if(G==="panoramic"){ae.push([-7.45,7.45,"pano"]);for(let Le=0;Le<6;Le++)xe.push([-7.35+Le*2.45,-7.35+Le*2.45+2.3])}else for(let Le=0;Le<7;Le++){let Ie=-7.45+Le*2.13;ae.push([Ie,Ie+.34,"p"],[Ie+.34,Ie+1.84,"w"],[Ie+1.84,Ie+2.13,"p"]),xe.push([Ie+.34,Ie+1.84])}return ae.push([7.45,7.95,"end"],[7.95,8.95,"d"],[8.95,9.9,"end"]),ae},Ae=(ae,Le,Ie)=>{if(G==="panoramic"&&Le>3.12&&Math.abs(Ie)<.96)return[o,4,2];if(Le>3.08)return[h,0,0];if(J){if(Le<1.24)return[t,0,1];if(G==="panoramic"){if(Le<1.48)return[b,0,0];if(Le<1.62)return[x,0,0];if(ae==="pano"&&Le>1.66&&Le<2.92)return[o,4,2];if(Le>2.92)return[b,0,0]}else{if(Le<1.38)return[b,0,0];if(Le<1.54)return[m,0,0];if(ae==="louv"&&Le>1.76&&Le<2.74)return[c,0,1];if(ae==="w"&&Le>1.78&&Le<2.68)return[o,4,2];if(ae==="p"&&Le>1.78&&Le<2.68)return[_,0,0];if(Le>2.92)return[_,0,0]}return ae==="d"&&Le<2.78?Le>1.86&&Le<2.58?[o,4,2]:[t,0,1]:[te,0,H]}else return Le<1.36?[u,0,0]:Le<1.58?[m,0,0]:Le>2.92?[u,0,0]:ae==="w"&&Le>1.78&&Le<2.66?[o,4,2]:ae==="d"&&Le<2.78?Le>1.86&&Le<2.58?[o,4,2]:[r,0,0]:[r,0,0]};if(ue(oe,U,ye(),Ae),oe.capLoop(U,-9.9,-1,()=>[te,0,H]),oe.capLoop(U,9.9,1,()=>[te,0,H]),ee(oe,1.42,xe,[-8.45,8.45],{winY0:G==="panoramic"?1.66:1.78,winY1:G==="panoramic"?2.92:2.68,frameCol:G==="panoramic"?x:l,sillCol:G==="panoramic"?x:d,fluted:J,carHalfL:9.8}),j){for(let ae of[-.74,.74])oe.box(.08,.22,.3,9.93,1.5,ae,d,0,1),oe.box(.08,.16,.22,9.96,1.5,ae,[.94,.08,.06],2,2);oe.box(.32,.2,.3,10.08,.84,0,a,0,1)}if(G==="pembangkit"){X(oe,0,14.2,1.98,3.5,.26,c,4);for(let ae of[-4.2,2.6])oe.cyl(.28,.24,.34,10,ae,3.84,0,a,0,1,"y");for(let ae=-7.2;ae<=7.2;ae+=.48)for(let Le of[-1,1])oe.box(.08,.92,.045,ae,2.25,Le*(1.42+.018),a,0,1)}else if(G==="panoramic"){for(let ae=-6.8;ae<=6.8;ae+=1.7)oe.box(.14,.08,2.04,ae,3.53,0,b,0,0);for(let ae of[-1,1])oe.box(14.8,.09,.12,0,3.5,ae*.96,x,0,1);for(let ae of[-8.4,8.4])X(oe,ae,2.4,1.7,3.5,.22,p,2)}else if(J)X(oe,0,14,1.98,3.5,.25,p,4);else for(let ae of[-4.6,4.6])X(oe,ae,3.8,1.88,3.5,.26,p,2);return Z(oe,8.6),V(oe,[-6.8,6.8]),oe.build()},de=G=>{let j=[],oe=[],J=(xe,ye,Ae)=>{j.push([xe,ye,Ae]),Ae==="w"&&oe.push([xe,ye])},te=(xe,ye)=>{let Ae=(ye-xe-.6)/2;J(xe,xe+.2,"p"),J(xe+.2,xe+.2+Ae,"w"),J(xe+.2+Ae,xe+.4+Ae,"p"),J(xe+.4+Ae,ye-.2,"w"),J(ye-.2,ye,"p")},H=xe=>{J(xe-.65,xe-.6,"g"),J(xe-.6,xe+.6,"d"),J(xe+.6,xe+.65,"g")};return G?J(-10,-7.55,"p"):(J(-10,-9.65,"p"),J(-9.65,-8.75,"w"),J(-8.75,-7.55,"p")),H(-6.9),te(-6.25,-2.95),H(-2.3),te(-1.65,1.65),H(2.3),te(2.95,6.25),H(6.9),G?(J(7.55,8.05,"p"),J(8.05,9.05,"w"),J(9.05,9.6,"p")):J(7.55,10,"p"),{S:j,winSpans:oe}},_e=(G,j,oe,J)=>{let te=z(),H=G==="cli125",xe=G==="tm6000",ye=H?R:e,Ae=H?[.76,.78,.8]:t,ae=(Ee,N)=>{if(N>3.08)return[h,0,0];if(Ee==="g"&&N<2.8)return[a,0,0];if(H)return N<1.24?[c,0,0]:N<1.56?[s,0,0]:N<1.68?[r,0,0]:N>2.92&&N<3.04?[s,0,0]:Ee==="w"&&N>1.78&&N<2.64?[o,4,2]:Ee==="d"&&N<2.8?N>1.85&&N<2.58?[o,4,2]:[Ae,0,1]:Ee==="p"&&N>1.72&&N<2.86?[[.86,.88,.9],0,1]:[ye,0,1];let D=N<1.24?e:N<1.32?a:N<1.58?s:N<1.66?r:N>2.92&&N<3?s:null;return D?[D,0,D===e?1:0]:Ee==="w"&&N>1.78&&N<2.64?[o,4,2]:Ee==="d"&&N<2.8?N>1.85&&N<2.58?[o,4,2]:[Ae,0,1]:[ye,0,1]},{S:Le,winSpans:Ie}=de(j);if(j?!H&&!xe&&(Le[Le.length-1][1]=10):Le[Le.length-1][1]=10,ue(te,U,Le,ae),te.capLoop(U,-10,-1,()=>[ye,0,1]),ee(te,1.42,Ie,[-6.9,-2.3,2.3,6.9],{winY0:1.78,winY1:2.64,fluted:!H,carHalfL:9.8}),!j)te.capLoop(U,10,1,()=>[ye,0,1]);else if(H){we(te,U,9.6,1.08,.62,.84,.24,Ee=>Ee>3.04?[h,0,0]:Ee<1.26?[c,0,0]:Ee<1.56?[s,0,0]:Ee<1.68?[r,0,0]:[R,0,1],(Ee,N)=>Ee>1.78&&Ee<2.86&&Math.abs(N)<1.18?[o,0,2]:Ee<1.34?[c,0,0]:Ee<1.62?[s,0,0]:[c,0,0]),te.box(.06,.16,1.18,10.22,2.9,0,[1,.6,.14],3);for(let Ee of[-.94,.94])te.box(.1,.2,.48,10.52,1.5,Ee,d,0,1),te.box(.08,.14,.42,10.57,1.5,Ee,oe?[.94,.08,.06]:[.98,.99,1],oe?2:1,2);te.box(.4,.42,2.54,10.28,.62,0,c,0,0,.14),te.box(.34,.18,.32,10.62,.82,0,a,0,1)}else if(xe){we(te,U,9.6,.72,.34,.94,.14,Ee=>Ee>3.04?[h,0,0]:Ee<1.24?[c,0,0]:Ee<1.58?[s,0,0]:Ee<1.66?[r,0,0]:[e,0,1],(Ee,N)=>Ee>1.84&&Ee<2.78&&N>-1.16&&N<.32?[o,0,2]:Ee>1.84&&Ee<2.78&&N>.5&&N<1.12?[o,0,2]:Ee<1.24?[c,0,0]:Ee<1.58?[s,0,0]:Ee<1.66?[r,0,0]:[e,0,1]),te.box(.06,.16,.98,10.08,2.88,-.35,[.95,.56,.14],3);for(let Ee of[-1.02,1.02])te.box(.08,.16,.32,10.25,1.48,Ee,oe?[.94,.08,.06]:[1,.97,.88],oe?2:1,2);te.box(.36,.42,2.58,10.05,.62,0,s,0,0,.12),te.box(.32,.18,.32,10.32,.82,0,a,0,1)}else{let Ee=D=>D<1.24?[c,0,0]:D<1.32?[a,0,0]:D<1.58?[s,0,0]:D<1.66?[r,0,0]:D<1.78?[c,0,0]:D<2.8?[o,0,2]:[c,0,0];for(let D=0;D<k.length-1;D++){let $=k[D],pe=k[D+1],[le,ve,Re]=Ee(($+pe)*.5);te.quad([10,$,-1.42],[10,$,1.42],[10,pe,1.42],[10,pe,-1.42],le,ve,Re,[1,0,0])}let N=U.filter(([,D])=>D>=3.08);for(let D=0;D<N.length-1;D++)te.tri([10,3.08,0],[10,N[D][1],N[D][0]],[10,N[D+1][1],N[D+1][0]],h,0,0,[1,0,0]);for(let D of[-.47,.47])te.box(.05,1,.075,10.025,2.28,D,c);te.box(.05,.15,1.15,10.025,2.88,0,[.92,.55,.14],3);for(let D of[-1.05,1.05])te.box(.05,.16,.34,10.025,1.46,D,oe?[.75,.75,.7]:[1,.97,.88],oe?0:1,2);for(let D of[-.66,.66])te.box(.05,.12,.22,10.025,1.46,D,oe?[.92,.08,.06]:[.35,.06,.05],oe?2:0,2);te.box(.32,.42,2.6,9.92,.62,0,s,0,0,.14),te.box(.32,.18,.3,10.16,.82,0,a,0,1)}if(Z(te,8.6),V(te,[-7,7]),H)X(te,-.4,14.6,1.98,3.5,.24,R,4);else{X(te,0,4.6,1.92,3.5,.3,p,3);for(let Ee of[-5.4,5.4])X(te,Ee,2.4,1.56,3.5,.2,h,2)}return J&&re(te,5.6,3.54,5.3),te.build()},ie=(G,j,oe)=>{let J=z(),te=G?[[-9.9,-8.2,"p"],[-8.2,-5.6,"w"],[-5.6,-4.3,"d"],[-4.3,-2.5,"w"],[-2.5,-2.1,"p"],[-2.1,2.1,"w"],[2.1,2.5,"p"],[2.5,4.3,"w"],[4.3,5.6,"d"],[5.6,8.2,"w"],[8.2,9.2,"p"]]:[[-9.9,-8.2,"p"],[-8.2,-5.6,"w"],[-5.6,-4.3,"d"],[-4.3,4.3,"w"],[4.3,5.6,"d"],[5.6,8.2,"w"],[8.2,9.9,"p"]],H=te.filter(ye=>ye[2]==="w").map(ye=>[ye[0],ye[1]]);if(ue(J,U,te,(ye,Ae)=>Ae>3.08?[h,0,0]:Ae<1.38?[P,0,0]:Ae<1.62?[C,0,0]:Ae>2.94?[P,0,0]:ye==="w"&&Ae>1.8&&Ae<2.66?[o,4,2]:ye==="d"&&Ae<2.78?Ae>1.86&&Ae<2.58?[o,4,2]:[M,0,1]:[M,0,1]),J.capLoop(U,-9.9,-1,()=>[M,0,1]),ee(J,1.42,H,[-4.95,4.95],{winY0:1.8,winY1:2.66,carHalfL:9.7}),!G)J.capLoop(U,9.9,1,()=>[M,0,1]);else{we(J,U,9.2,1.55,.92,.78,.34,ye=>ye>3?[h,0,0]:ye<1.38?[P,0,0]:ye<1.62?[C,0,0]:[M,0,0],(ye,Ae)=>ye>1.9&&ye<2.86&&Math.abs(Ae)<1.06?[o,0,2]:ye<1.38?[P,0,0]:ye<1.62?[C,0,0]:[M,0,0]),J.box(.08,.16,1.12,10.02,2.92,0,C,3);for(let ye of[-.88,.88])J.box(.1,.16,.38,10.66,1.48,ye,j?[.95,.08,.06]:[1,.98,.9],j?2:1,2);J.box(.44,.44,2.48,10.3,.62,0,P,0,0,.16)}return Z(J,8.6),X(J,0,13.4,1.92,3.5,.25,p,4),V(J,[-6.8,6.8]),oe&&re(J,4.8,3.54,5.26),J.build()},be=(G,j,oe)=>{let J=z(),{S:te,winSpans:H}=de(G);if(te[0][0]=-9.95,G?te[te.length-1][1]=9.4:te[te.length-1][1]=9.95,ue(J,U,te,(ye,Ae)=>Ae>3.08?[h,0,0]:ye==="g"&&Ae<2.8?[a,0,0]:Ae<1.42?[E,0,0]:Ae<1.56?[S,0,0]:Ae<1.62?[y,0,0]:Ae>2.94?[E,0,0]:ye==="w"&&Ae>1.78&&Ae<2.66?[o,4,2]:ye==="d"&&Ae<2.8?Ae>1.86&&Ae<2.58?[o,4,2]:[t,0,1]:[e,0,1]),J.capLoop(U,-9.95,-1,()=>[e,0,1]),ee(J,1.42,H,[-6.9,-2.3,2.3,6.9],{winY0:1.78,winY1:2.66,fluted:!0,carHalfL:9.75}),!G)J.capLoop(U,9.95,1,()=>[e,0,1]);else{we(J,U,9.4,1.15,.6,.84,.24,ye=>ye>3.02?[h,0,0]:ye<1.42?[E,0,0]:ye<1.58?[S,0,0]:[c,0,0],(ye,Ae)=>ye>1.84&&ye<2.88&&Math.abs(Ae)<1.14?[o,0,2]:ye<1.46?[E,0,0]:[c,0,0]),J.box(.08,.16,1.15,10.12,2.96,0,S,3);for(let ye of[-.9,.9])J.box(.1,.16,.42,10.46,1.52,ye,j?[.94,.08,.06]:[.96,.98,1],j?2:1,2);J.box(.38,.44,2.52,10.18,.62,0,E,0,0,.14)}return Z(J,8.6),X(J,0,5.4,1.9,3.5,.26,p,3),V(J,[-6.8,6.8]),oe&&re(J,4.8,3.54,5.2),J.build()},I=(G,j)=>{let oe=z(),J=G?[[-8.92,-7.2,"p"],[-7.2,-5.9,"d"],[-5.9,-2.5,"w"],[-2.5,-1.2,"d"],[-1.2,1.2,"w"],[1.2,2.5,"d"],[2.5,5.9,"w"],[5.9,7.2,"d"],[7.2,8.3,"p"]]:[[-8.92,-7.2,"p"],[-7.2,-5.9,"d"],[-5.9,-2.5,"w"],[-2.5,-1.2,"d"],[-1.2,1.2,"w"],[1.2,2.5,"d"],[2.5,5.9,"w"],[5.9,7.2,"d"],[7.2,8.92,"p"]],te=J.filter(xe=>xe[2]==="w").map(xe=>[xe[0],xe[1]]);if(ue(oe,O,J,(xe,ye)=>ye>3.02?[h,0,0]:ye<1.54?[L,0,0]:ye>2.86?[L,0,0]:xe==="w"&&ye>1.74&&ye<2.66?[o,4,2]:xe==="d"&&ye<2.78?ye>1.82&&ye<2.6?[o,4,2]:[w,0,1]:xe==="p"&&ye>1.54&&ye<2.86?[w,0,1]:ye>1.74&&ye<2.66?[T,0,0]:[w,0,1]),oe.capLoop(O,-8.92,-1,()=>[w,0,1]),ee(oe,1.33,te,[-6.55,-1.85,1.85,6.55],{winY0:1.74,winY1:2.66,roofY:3.44,carHalfL:8.7}),!G)oe.capLoop(O,8.92,1,()=>[w,0,1]);else{we(oe,O,8.3,1.52,.94,.76,.34,xe=>xe>2.94?[L,0,0]:xe<1.54?[L,0,0]:[T,0,0],(xe,ye)=>xe>1.82&&xe<2.82&&Math.abs(ye)<1.02?[o,0,2]:xe<1.54?[L,0,0]:[T,0,0]),oe.box(.08,.16,1.08,9.12,2.86,0,[1,.62,.14],3);for(let xe of[-.82,.82])oe.box(.1,.14,.44,9.72,1.46,xe,j?[.95,.08,.06]:[1,.98,.94],j?2:1,2);oe.box(.4,.42,2.38,9.38,.6,0,L,0,0,.18)}return Z(oe,7.6),X(oe,0,12.2,1.76,3.42,.22,p,4),V(oe,[-5.8,5.8],[-.95,.95],.41,.92,!0),oe.build()},ne={cc206:{front:8.82,rear:8.82},cc203:{front:8.45,rear:7.8},kai:{front:9.9,rear:9.9},krlCab:{front:10.2,rear:10},krlMid:{front:10,rear:10},arsCab:{front:10.75,rear:9.9},arsMid:{front:9.9,rear:9.9},mrtCab:{front:10.55,rear:9.95},mrtMid:{front:9.95,rear:9.95},lrtCab:{front:9.82,rear:8.92},lrtMid:{front:8.92,rear:8.92},locoGap:.66,gangGap:.54};return{G:{gangway:Y(),locoCoupler:he(),head:_e("jr205",!0,!1,!1),tail:_e("jr205",!0,!0,!1),mid:_e("jr205",!1,!1,!1),midP:_e("jr205",!1,!1,!0),cliHead:_e("cli125",!0,!1,!1),cliTail:_e("cli125",!0,!0,!1),cliMid:_e("cli125",!1,!1,!1),cliMidP:_e("cli125",!1,!1,!0),tmHead:_e("tm6000",!0,!1,!1),tmTail:_e("tm6000",!0,!0,!1),tmMid:_e("tm6000",!1,!1,!1),tmMidP:_e("tm6000",!1,!1,!0),kaiLoco:A(),kaiLoco203:q(),kaiMid:Q("mild",!1),kaiTail:Q("mild",!0),kaiSsngMid:Q("ssng",!1),kaiSsngTail:Q("ssng",!0),kaiPembangkit:Q("pembangkit",!1),kaiPanoramic:Q("panoramic",!1),arsHead:ie(!0,!1,!1),arsTail:ie(!0,!0,!1),arsMid:ie(!1,!1,!1),arsMidP:ie(!1,!1,!0),mrtHead:be(!0,!1,!1),mrtTail:be(!0,!0,!1),mrtMid:be(!1,!1,!1),mrtMidP:be(!1,!1,!0),lrtHead:I(!0,!1),lrtTail:I(!0,!0),lrtMid:I(!1,!1)},CAR_DIMS:ne}}var lu={};q1(lu,{colorize:()=>gy,fillAttr:()=>by});function gy(i,e){i.attributes.uv&&i.deleteAttribute("uv");let t=i.attributes.position,n=new Float32Array(t.count*3),s=new ze;for(let r=0;r<t.count;r++){let a=e(t.getX(r),t.getY(r),t.getZ(r),r);s.setRGB(a[0],a[1],a[2],kt),n[r*3]=s.r,n[r*3+1]=s.g,n[r*3+2]=s.b}return i.setAttribute("color",new $e(n,3)),i}function by(i,e,t,n){let s=new Float32Array(i.attributes.position.count*t);for(let r=0;r<s.length;r+=t)s.set(n,r);i.setAttribute(e,new $e(s,t))}var xy={car:["car","hatch","suv","sedan","taxi","evMicro","mpvLux","pickup","vanCommuter","truck","boxvan","truckBak","ambulance","patwal","truckMixer","truckTank","truckFire","truckSampah","truckDump"],moto:["moto","motoOjol","motoPillion","motoMaxi","motoSport","motoCargo"],bajaj:["bajaj","bajajOrg"],angkot:["angkot","mikro"],bus:["bus","busCoach","busSingle","busDouble"]};function Hp(i){let e=Op(lu),t=new tn({vertexColors:!0});t.onBeforeCompile=s=>{s.vertexShader=`attribute float aPaint;
`+s.vertexShader.replace("#include <color_vertex>","vColor = vec4(color * mix(vec3(1.),instanceColor,aPaint),1.);")};let n=new Map;for(let s of Object.keys(e))s.startsWith("_")&&delete e[s];return{reset(){for(let s of n.values())s.count=0},draw(s,r){let a=xy[s.type],c=s.type==="car"&&s.i%8?a[s.i%7]:a[s.i%a.length],l=n.get(c);return l||(l=new Wt(e[c],t,128),l.count=0,l.frustumCulled=!1,l.castShadow=!0,i.add(l),n.set(c,l)),l.count>=l.instanceMatrix.count?!1:(l.setColorAt(l.count,s.color),l.setMatrixAt(l.count++,r),!0)},commit(){for(let s of n.values())Fn(s)}}}function Gp(i){let{G:e}=zp(),t=new tn({vertexColors:!0}),n=[["head","mid","midP","tail"],["tmHead","tmMid","tmMidP","tmTail"],["cliHead","cliMid","cliMidP","cliTail"],["kaiLoco","kaiMid","kaiPanoramic","kaiTail"],["kaiLoco203","kaiSsngMid","kaiPembangkit","kaiSsngTail"],["arsHead","arsMid","arsMidP","arsTail"],["mrtHead","mrtMid","mrtMidP","mrtTail"],["lrtHead","lrtMid","lrtMid","lrtTail"]],s=new Map;return(r,a,c)=>{let o=n[r%n.length][a===0?0:a===c-1?3:a===2?2:1];if(!s.has(o)){let h=new Wt(e[o],t,256);h.count=0,h.frustumCulled=!1,h.castShadow=!0,i.add(h),s.set(o,h)}return s.get(o)}}function Vp(i){let e={uWallPBR:{},uTilePBR:{}},t=(c,l)=>{let o=new hn(c,l,l,Zt);return o.wrapS=o.wrapT=ms,o.colorSpace=Hn,o.generateMipmaps=!0,o.minFilter=Tn,o.magFilter=Ft,o.anisotropy=Math.min(16,i.capabilities.getMaxAnisotropy()),o.needsUpdate=!0,o},n=(c,l)=>{let o=new Uint8Array(c*c*4);for(let h=0;h<c;h++)for(let f=0;f<c;f++){let[p,d,g,u]=l(f/c,h/c,f,h,c),b=(h*c+f)*4;o[b]=Math.max(0,Math.min(255,Math.round(p*255))),o[b+1]=Math.max(0,Math.min(255,Math.round(d*255))),o[b+2]=Math.max(0,Math.min(255,Math.round(g*255))),o[b+3]=Math.max(0,Math.min(255,Math.round(u*255)))}return t(o,c)},s=(c,l,o)=>{let h=(c%o+o)%o,f=(l%o+o)%o,p=Math.sin(h*127.1+f*311.7)*43758.5453;return p-Math.floor(p)},r=(c,l,o)=>{let h=c*o,f=l*o,p=Math.floor(h),d=Math.floor(f),g=h-p,u=f-d,b=g*g*(3-2*g),m=u*u*(3-2*u),v=s(p,d,o),_=s(p+1,d,o),x=s(p,d+1,o),E=s(p+1,d+1,o);return v+(_-v)*b+(x-v)*m+(v-_-x+E)*b*m},a=(c,l,o)=>r(c,l,o)*.5+r(c,l,o*2)*.28+r(c,l,o*4)*.14+r(c,l,o*8)*.08;return e.uWallPBR.value=n(512,(c,l)=>{let o=a(c,l,6),h=a(c*2+.3,l*2+.7,14),f=r(c,l,56)*.62+r(c,l,112)*.38,p=Math.min(Math.abs(l*4%1-.5),.5),d=Math.min(Math.abs((c*2+Math.floor(l*4)*.5)%1-.5),.5),g=p>.486||d>.492?1:0,u=c*4%1-.5,b=l*4%1-.5,m=Math.hypot(u,b)<.048?1:0,v=r(c,l*.25,24),_=Math.max(0,o*.52+h*.48-g*.28-m*.34),x=f*.74+h*.26,E=Math.max(.45,.84+.16*o-g*.2-m*.26-Math.max(0,.38-f)*.18-(1-v)*.06),S=Math.min(.98,.56+.34*(1-o)+.22*(f-.5)+g*.14+(1-v)*.08);return[_,x,E,S]}),e.uTilePBR.value=n(256,(c,l)=>{let o=Math.floor(c*10),h=Math.floor(l*8),f=c*10%1,p=l*8%1,d=.5+.5*Math.sin((f-.15)*Math.PI*2),g=Math.pow(p,.65),u=p<.09?1-p/.09:0,b=f<.07||f>.93?1:0,m=r(c,l,32),v=s(o,h,10)*.16,_=Math.max(0,(d*.48+g*.52)*(1-u*.55)*(1-b*.25)),x=r(c,l,64)*.6+m*.4,E=(.72+.28*g)*(1-u*.38)*(.88+.12*d)*(.9+v),S=.52+.34*(1-d*.5)+(m-.5)*.2+u*.2;return[_,x,E,S]}),e}var a0=`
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
`,Wp=`
float hash11(float p){ p = fract(p*0.1031); p *= p+33.33; p *= p+p; return fract(p); }
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash12(i),hash12(i+vec2(1,0)),u.x), mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*vnoise(p); p*=2.03; a*=0.5; } return s; }
float h21(vec2 p){return hash12(p);}
vec3 srgb(vec3 c){return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878);}
`;var qp=`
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
`,Xp=`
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
`;var Gt={uHour:{value:7.68},uWet:{value:0},uWind:{value:1},uTime:{value:0},uNight:{value:0},uHScale:{value:1},uHorizon:{value:new ze("#d4ecfa")},uZenith:{value:new ze("#6aaee6")},uSunDir:{value:new W(.5,.6,-.4).normalize()},uSunCol:{value:new ze(1,1,1)},uSunAmt:{value:1}},hu=`uniform float uHour; uniform float uWet; uniform float uWind; uniform float uTime; uniform float uNight; uniform float uHScale; uniform vec3 uHorizon; uniform vec3 uZenith;
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uSunAmt;
`,vy=`
vec3 skyReflect(vec3 N, out float fres){
  vec3 V = normalize(vWPos - cameraPosition);
  vec3 R = reflect(V, N);
  fres = pow(1.0 - clamp(dot(-V, N), 0.0, 1.0), 4.0);
  vec3 sky = mix(uHorizon, uZenith, clamp(R.y * 1.5 + 0.1, 0.0, 1.0));
  float glint = pow(max(dot(R, uSunDir), 0.0), 160.0) * uSunAmt;
  return sky + uSunCol * glint * 5.0;
}
`;function Es(i,{vHead:e="",vBegin:t="",vBody:n="",fHead:s="",color:r="",emissive:a="",surface:c="",uniforms:l={}}){i.onBeforeCompile=f=>{Object.assign(f.uniforms,Gt,l),f.vertexShader=`varying vec3 vWPos;
`+hu+e+`
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+t).replace("#include <project_vertex>",`#include <project_vertex>
vec4 wp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
wp = instanceMatrix * wp;
#endif
vWPos = (modelMatrix * wp).xyz;
`+n),f.fragmentShader=`varying vec3 vWPos;
`+hu+Wp+vy+s+`
`+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+r).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+c).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+a)};let o=e+t+n+s+r+a+c,h=0;for(let f=0;f<o.length;f++)h=Math.imul(h,31)+o.charCodeAt(f)|0;return i.customProgramCacheKey=()=>"p"+h,i}var _y=`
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
`;function uu(i,e,t,n,s=""){return Es(new Ln({roughness:.78}),{vHead:i,vBody:e,vBegin:s,fHead:t+_y,color:n,emissive:"totalEmissiveRadiance += illumination(normalize(vFacadeN));",surface:"roughnessFactor = clamp(mix(rough,.28,winMask),.16,1.); metalnessFactor = clamp(metal + zinc*.15,0.,1.);"})}function jp(){let i=`flat varying vec4 vInfo; varying float vU; varying vec3 vFacadeN;
`;return uu("attribute vec4 aInfo; attribute float aU; "+i,"vInfo = aInfo; vU = aU; vFacadeN = normal;",i,`
    float id = 1. + vInfo.w * .197;
    float H = vInfo.z * 1.5;
    float roof = abs(vFacadeN.y) < .3 ? 0. : abs(vFacadeN.y) > .97 ? 1. : 2.;
    float style = vInfo.y;
    if (style >= 4.5) style = style < 5.5 ? 6. : style < 6.5 ? 6.1 + .08 * floor(hash11(id)*3.) : style < 7.5 ? 6.33 : 6.4;
    else if (style < .5) style = roofType(hash11(id)) + (hash11(id*7.)>.88 ? 1. : 0.);
    else if (style == 1.) style = 5.;
    diffuseColor.rgb = facade(id,H,vInfo.y,vec2(vU,vWPos.y/uHScale),vFacadeN,roof,style);`)}function Yp(){let i=`varying vec3 vFacadeN; flat varying vec4 vParcel; varying float vU;
`;return uu("attribute vec4 aParcel; attribute float aU; "+i,"vFacadeN=normal; vParcel=aParcel; vU=aU/32.;",i,`
      float style=vParcel.y/25.;
      float h=vParcel.w/128.;
      float roof=vParcel.z;
      diffuseColor.rgb=facade(vParcel.x+.1,h,0.,vec2(vU,vWPos.y/uHScale-1.17),vFacadeN,roof,style);
    `)}function Kp(){let i=`varying vec3 vFacadeN; varying vec2 vWall; flat varying vec2 vBlock;
`;return uu(i,`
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
    }`)}function Jp(i,{amt:e=.12,scale:t=.08,big:n=.06,layer:s=0,grass:r=!1,plaza:a=!1}={}){let c=new tn({color:i,polygonOffset:s>0,polygonOffsetFactor:-s,polygonOffsetUnits:-s*2});return Es(c,{color:`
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
`})}function Po(i,e="#2a5d6e",t=1,n=1){let s=new tn({color:e,polygonOffset:!0,polygonOffsetFactor:-i,polygonOffsetUnits:-i*2}),r=n===0;return Es(s,{vHead:r?"attribute vec3 aRd; varying vec3 vRd;":"",vBody:r?"vRd = aRd;":"",fHead:r?"varying vec3 vRd;":"",color:i===0?"":`
      float _wType = ${n.toFixed(1)};
      vec3 vWRoad = ${r?"vec3(2.*vRd.z,0.,0.)":"vec3(0.)"};
      vec2 vWRoad2 = ${r?"vec2(0.,1.)":"vec2(0.)"};
      vec2 vWUv = ${r?"vec2(vRd.x, .5 + vRd.y/(2.*vRd.z))":"vWPos.xz"};
      ${Xp}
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
`})}function ts(i,e,t){let n=new tn({color:i,polygonOffset:!0,polygonOffsetFactor:-t,polygonOffsetUnits:-t*2}),s={minor:"diffuseColor.rgb *= 0.9 + 0.2 * fbm(vWPos.xz * 0.5);",flyover:`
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
  }`}[e==="dualRail"?"rail":e];if(e==="minor")return Es(n,{color:s});let r=e==="major",a="varying vec3 vRd;"+(r?"varying float vPaint;":"");return Es(n,{vHead:"attribute vec3 aRd;"+(r?"attribute float aPaint;":"")+a,vBody:"vRd = aRd;"+(r?"vPaint = aPaint;":""),fHead:a,color:s})}function Zp(){let i=new Jt({uniforms:Gt,side:bn,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:`varying vec3 vDir;
void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:hu+`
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
}`}),e=new wt(new Xs(1,32,16),i);return e.renderOrder=-10,e.frustumCulled=!1,e}var rr={uSurf:{value:null},uSurfXf:{value:new Lt(0,0,1,1)},uSurfOn:{value:0},uMetro:{value:null},uMetroXf:{value:new Lt}},yy=`
uniform sampler2D uSurf; uniform vec4 uSurfXf; uniform float uSurfOn;
uniform sampler2D uMetro; uniform vec4 uMetroXf;
vec3 cityGlow=vec3(0.);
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
`;function o0(i,e,t,n=0){let s=new Ln({color:e,polygonOffset:n>0,polygonOffsetFactor:-n,polygonOffsetUnits:-n*2}),r=t==="land"?`
  {
    vec2 P = vWPos.xz;
    vec4 sf = uSurfOn > 0.5 ? texture2D(uSurf, (vec2(P.x, -P.y) - uSurfXf.xy) / uSurfXf.zw) : vec4(0.3, 0.3, 0.1, 0.0);
    vec2 mapUV = (vec2(P.x, -P.y) - uSurfXf.xy) / uSurfXf.zw;
    // Area di luar peta kepadatan pusat tetap memiliki pekarangan dan lahan hijau.
    float outside = smoothstep(.0, .15, max(abs(mapUV.x-.5),abs(mapUV.y-.5)) - .35);
    float coverage = smoothstep(.0,.32,dot(sf.rgb,vec3(1.)));
    float zone = vnoise(P * .008);
    vec2 metro=texture2D(uMetro,(vec2(P.x,-P.y)-uMetroXf.xy)/uMetroXf.zw).rg;
    float urban=smoothstep(.02,.61,metro.r);
    vec4 district = vec4(.03+.12*urban, urban*(.25+.38*zone), .78-.53*urban, .0);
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
    if (P.y < -12000.0 && P.x < 10000.) c = mix(sLawn * 1.24,vec3(.35,.30,.20), smoothstep(.52,.83,nBroad));
    // Use the density and road grid when a pixel spans several city blocks.
    float distant=smoothstep(5.,19.,fwP);
    float artery=smoothstep(.51,.73,metro.g);
    float river=1.-smoothstep(.31,.50,metro.g);
    vec3 base=mix(vec3(.081,.15,.065),vec3(.28,.265,.238),urban);
    base*=.78+.4*vnoise(P*.0013);
    base=mix(base,vec3(.035,.093,.099),river);
    base=mix(base,vec3(.46,.427,.34),artery);
    c=mix(c,base,distant);
    cityGlow=vec3(1.,.57,.2)*uNight*distant*(.36*artery+.085*urban);
    diffuseColor.rgb = c;
  }`:`
  {
    float tuft;
    vec3 c = lawnCol(vWPos.xz, tuft);
    // warna kelas (makam, lapangan, hutan) relatif terhadap taman biasa
    diffuseColor.rgb = c * diffuseColor.rgb / vec3(0.552, 0.630, 0.392);
  }`;return Es(s,{fHead:qp+yy,color:r,emissive:"totalEmissiveRadiance+=cityGlow;",surface:"roughnessFactor=clamp(groundRoughness-.32*uWet,.31,.98);",uniforms:{...i,...rr}})}function $p(i){let e=Es(new Ln({vertexColors:!0,side:Dn,map:i,alphaTest:.35,roughness:1}),{vHead:"attribute vec3 aWind; varying float leafU;",vBody:"leafU = uv.x;",fHead:"varying float leafU;",vBegin:`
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
    `}),t=e.onBeforeCompile;return e.onBeforeCompile=n=>{t(n),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>","if (leafU >= 0.) diffuseColor *= texture2D(map,vMapUv);").replace("#include <normal_fragment_maps>","normal = normalize(vNormal);").replace("#include <alphatest_fragment>","if (diffuseColor.a < .46-clamp(fwidth(leafU)*51.2,0.,.14)) discard;")},e}function Qp(){return Es(new Ln({vertexColors:!0,side:Dn,roughness:.7}),{vHead:"attribute float aRole; varying float vRole;",vBody:"vRole = aRole;",fHead:`varying float vRole;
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
    `})}var em={uniforms:{tDiffuse:{value:null},uRes:{value:new Pe(1,1)},uFocus:{value:.51},uBand:{value:.18},uMaxPx:{value:10.5},uTopH:{value:.17},uAmt:{value:1}},vertexShader:`varying vec2 vUv;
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
}`};var Io=1.2;function Ts(i,e){return Io+i*e+Io*(e-1)*Math.min(1,i/2)}async function tm(){let i=await fetch("data/flyovers.bin.gz");if(!i.ok)throw Error("Gagal memuat jalan layang");return new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).json()}var fu=[[-1,0],[1,0],[1,0],[.84,-1],[.84,-1],[-.84,-1],[-.84,-1],[-1,0]],My=[...fu,[.96,0],[.96,.68],[.96,.68],[1,.68],[1,.68],[1,0],[-1,0],[-1,.68],[-1,.68],[-.96,.68],[-.96,.68],[-.96,0]],Sy=fu.slice(0,2);function wy(i,e=1,t=!0){let n=[],s=[],r=[];function a(l,o,h){let f=n.length/3;for(let[p,d]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(l+p,0,-o+d,l+p,h-.5,-o+d),s.push(0,0,0,0,0,0);for(let p=0;p<8;p+=2){let d=f+p,g=f+(p+2)%8;r.push(d,d+1,g,g,d+1,g+1)}}for(let{sections:l,lanes:o,regional:h}of i){let f=0,p,d=20,g,u=t?h?My:fu:Sy;for(let b of l){let[m,v,_,x,E]=b,S=Ts(_,e);p&&(f+=Math.hypot(m-p[0],v-p[1]));let y=n.length/3;for(let w=0;w<u.length;w++){let[L,T]=u[w];n.push(m+L*x,S+T,-v-L*E),s.push(f,L,w<2?Math.max(1,o):0),p&&w%2===0&&r.push(g+w,y+w,y+w+1,g+w,y+w+1,g+w+1)}t&&h&&_>3&&f>=d&&(a(m,v,S),d=f+36),g=y,p=b}}let c=new nt;return c.setAttribute("position",new He(n,3)),c.setAttribute("aRd",new He(s,3)),c.setIndex(r),c.computeVertexNormals(),c}function nm(i){let e=new Map,t=(n,s)=>Math.floor(n/32)*1e4+Math.floor(s/32);for(let{sections:n,busOnly:s}of i)for(let r=1;r<n.length;r++){let[a,c,,l,o]=n[r-1],[h,f,,p,d]=n[r],g=Math.hypot(h-a,f-c);if(!g)continue;let u=Math.max(Math.hypot(l,o),Math.hypot(p,d)),b={x:a,n:c,r:u,len:g,dx:(h-a)/g,dn:(f-c)/g,busOnly:s};for(let m=Math.min(a,h)-u-5;m<=Math.max(a,h)+u+37;m+=32)for(let v=Math.min(c,f)-u-5;v<=Math.max(c,f)+u+37;v+=32){let _=t(m,v);e.has(_)||e.set(_,[]),e.get(_).push(b)}}return(n,s,r,a)=>{let c=e.get(t(n,s));if(!c)return!1;let l=r===void 0;for(let o of c){let h=n-o.x,f=s-o.n,p=h*o.dx+f*o.dn;if(!(p<-1||p>o.len+1||Math.abs(h*o.dn-f*o.dx)>o.r+(l?4:0))&&(l||!o.busOnly&&Math.abs(r*o.dx+a*o.dn)>.9))return!0}return!1}}function im(i,e,t){let n=ts("#484b50","flyover",2),s=({sections:r})=>{let a=new Mt,c=new W;for(let[l,o,h,f,p]of r)a.expandByPoint(c.set(l+f,h,-o-p)),a.expandByPoint(c.set(l-f,h,-o+p));return a.min.y=0,a.expandByScalar(3)};e.batch(i,t,s,(r,a)=>{let c=new wt(wy(r,Math.abs(a),a>0),n);return c.castShadow=c.receiveShadow=!0,c},{scaled:!0,level:r=>r.height>=12e3?0:r.height>3400?-r.scale:r.scale},800)}var sm=[22,20,16,12,9,6,4.5],du=12e3,Ey=[.98,1,1,.84,.62,.23],Ty=["#e9ecef","#22262b","#9aa3ab","#c0392b","#2e86de","#f1f2f6","#7f8c8d","#1f3a5f","#3a9ad9","#111","#2fa84f","#2fa84f","#1d1d1d","#c0392b","#e9c46a","#3a6ea5","#00aa13"].map(i=>new ze(i));function Ay(i,e,t){let n=Math.max(0,1-Math.abs(e-8)/3,1-Math.abs(e-17.5)/3),s=e<5||e>=23?.42:.78+.22*n;return i*(1-(1-s*(t==="cfd"?.58:t==="friday"?.91:1))*(1-i*i))}function Ry(i,e,t){let n=bt.smoothstep(Math.sin(e*.48+t),-.22,.8);return(1-i)**1.45*14+2.6*n}function*Cy({sections:i,lanes:e,twoWay:t}){if(!e)return;let n=Float32Array.from(i,s=>s[2]);for(let s=0;s<e;s++){let r=1-(2*s+1)/e,a=new Float32Array(i.length*2);i.forEach(([l,o,,h,f],p)=>{a[p*2]=l+r*h,a[p*2+1]=o+r*f});let c=(Math.imul(Math.round(a[0]),73856093)^Math.imul(Math.round(a[1]),19349663)^Math.imul(s,3812015801))>>>0;yield{p:a,heights:n,seed:c,dir:t&&s>=e/2?-1:1}}}function rm(i,e){let t=s0(i.filter(s=>s.cls<=5).map(s=>({pts:s.pts,w:sm[s.cls]})));for(let s of t)s.seed=(Math.imul(Math.round(s.pts[0]),73856093)^Math.imul(Math.round(s.pts[1]),19349663))>>>0;let n=new Map;for(let s of ir(t,320)){let r=s.pts,a=sm.indexOf(s.w),c=ri(r,4,14),l=Math.floor(c.min.x/360)+","+Math.floor(c.min.z/360);n.has(l)||n.set(l,{box:new Mt,rows:[]});let o=n.get(l);o.box.union(c);let h=s.cutStart?2:0,f=(s.offset||0)+(h?Math.hypot(r[2]-r[0],r[3]-r[1]):0),p=s.seed;o.rows.push({p:r,start:h,cls:a,w:s.w,offset:f,seed:p,box:c})}for(let s of e)for(let{p:r,heights:a,seed:c,dir:l}of Cy(s)){let o=0,h=0,f=0;for(let p=2;p<r.length;p+=2){if(h+=Math.hypot(r[p]-r[p-2],r[p+1]-r[p-1]),h-f<320&&p<r.length-2)continue;let d=r.subarray(o,p+2),g=a.subarray(o/2,p/2+1),u=ri(d,Math.max(...g)+Io,4),b="deck"+Math.floor(u.min.x/360)+","+Math.floor(u.min.z/360);n.has(b)||n.set(b,{box:new Mt,rows:[],scaled:!0});let m=n.get(b);m.box.union(u),m.rows.push({p:d,heights:g,dir:l,box:u,seed:c,start:0,offset:f,cls:0}),o=p,f=h}}return[...n.values()]}function am(i){let e=(s,r,a,c)=>new Qt(s,r,a).translate(0,c,0),t=i?[e(2,.8,.65,.54),e(.65,1,.55,1.28)]:[e(4.6,1.05,1.95,.73),e(2.7,.67,1.75,1.52)],n=new Wt(tt(t),new tn,du);return n.instanceMatrix.setUsage(xi),n.count=0,n}function Py(i){let e=new Map,t=(n,s)=>Math.floor(n/60)*1e4+Math.floor(s/60);for(let n of i)if(!(n.mode!=="tj"||n.id==="tj:13"))for(let{points:s}of n.paths)for(let r=2;r<s.length;r+=2){let a=s[r-2],c=s[r-1],l=s[r]-a,o=s[r+1]-c,h=Math.hypot(l,o);if(!h)continue;let f={x:a,n:c,dx:l/h,dn:o/h,length:h};for(let p=Math.min(a,s[r])-3;p<Math.max(a,s[r])+63;p+=60)for(let d=Math.min(c,s[r+1])-3;d<Math.max(c,s[r+1])+63;d+=60){let g=t(p,d);e.has(g)||e.set(g,[]),e.get(g).push(f)}}return(n,s,r,a)=>{let c=e.get(t(n,s));if(!c)return!1;for(let l of c){if(Math.abs(r*l.dx+a*l.dn)<.9)continue;let o=n-l.x,h=s-l.n,f=o*l.dx+h*l.dn;if(f>=-1&&f<=l.length+1&&Math.abs(o*l.dn-h*l.dx)<2.5)return!0}return!1}}function om(i,e,t,n,s=[],r){let a=Py(n),c=rm(e,s),l=[],o=new Map,h=!1;function f(T,M){return o.set(T,rm(M,[])),h=!0,()=>{o.delete(T),h=!0}}let p=Hp(i),d=am(!1),g=am(!0),u=new nt,b=new Float32Array(du*6),m=new Float32Array(b.length);for(let T=0;T<m.length;T+=6)m.set([1,.93,.75,1,.12,.06],T);u.setAttribute("position",new $e(b,3).setUsage(xi)),u.setAttribute("color",new $e(m,3));let v=new bs({size:6,map:t,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:Zi}),_=new Hs(u,v);_.frustumCulled=!1,i.add(_,d,g);let x=new et,E=new et,S={type:"car",color:null,i:0},y=new Float64Array(16),w=0;function L(T,M,P,C,R,F,k,U,O){w+=C;let z=Ay(R,F,k);for(let ue=0;ue<y.length;ue++)y[ue]+=C*U*Ry(z,w,ue*.87);if(M||h){h=!1,l.length=0;for(let ue of[c,...o.values()])for(let we of ue){let Y=we.scaled?T.tall:T.world;if(Y.intersectsBox(we.box))for(let he of we.rows)Y.intersectsBox(he.box)&&(he.dist=he.box.distanceToPoint(P),l.push(he))}l.sort((ue,we)=>+!!we.heights-+!!ue.heights||ue.dist-we.dist)}d.count=g.count=0,p.reset();let V=0,X=0,ee=0,re=T.eco?2600:du,Z=Math.max(1,Math.floor(T.height/1800));if(z>0&&T.height<12e3)e:for(let{p:ue,start:we,cls:Y,w:he,offset:A,seed:q,heights:Q,dir:de}of l){if(T.height>3600&&Y>2)continue;let _e=z*Ey[Y],ie=Q?1:Y===0?4:Y<=2?6:Y<=4?4:2,be=A;for(let I=we;I<ue.length-2;I+=2){let ne=ue[I],ce=ue[I+1],G=ue[I+2]-ne,j=ue[I+3]-ce,oe=Math.hypot(G,j);if(!oe)continue;let J=G/oe,te=j/oe,H=Q?Ts(Q[I/2],T.scale):Y===5?.92:Io,xe=Q?(Ts(Q[I/2+1],T.scale)-H)/oe:0;for(let ye=0;ye<ie;ye++){let Ae=de??(ye%2?-1:1),ae=Y!==0&&ye>=2&&ye<4,Le=ae?3.25:6.9,Ie=Q?0:Ae*he*(ye>=4?.087:ae?.424:Y<=2?.267:.215),Ee=y[(q+ye*3)%16]*(ae?1.16:1)*Ae+q%67+ye*1.91,N=Math.ceil((be-Ee)/Le/Z)*Z;for(let D=N,$=D*Le+Ee-be;$<oe;D+=Z,$+=Le*Z){let pe=(Math.imul(D,1597334677)^q^Math.imul(ye,3812015801))>>>0;if(((pe^pe>>>16)>>>0)/4294967296>_e)continue;let le=ne+J*$-te*Ie,ve=-(ce+te*$+J*Ie),Re=H+$*xe;if(T.visible(le,Re+.8,ve,4,!1)&&!(!Q&&(a(le,-ve,J,te)||r?.(le,-ve,J,te)))&&!(k==="cfd"&&Math.abs(le+1340)<75&&ve>-250&&ve<3300)){if(x.makeRotationY(Math.atan2(te*Ae,J*Ae)).setPosition(le,Re,ve),xe&&x.multiply(E.makeRotationZ(Math.atan(xe*Ae))),S.i=pe%100003,S.color=Ty[ae?10+S.i%7:S.i%10],S.type=ae?"moto":Y>=3&&pe%39===1?"bajaj":Y>=2&&pe%29===3?"angkot":"car",!T.eco&&T.height<1050&&X<620&&p.draw(S,x))X++;else{let fe=ae?g:d;fe.setColorAt(fe.count,S.color),fe.setMatrixAt(fe.count++,x)}if(v.opacity>0&&(!ae||pe%2)){let fe=Ae*(ae?1:2.32)/Math.sqrt(1+xe*xe);b[ee++]=le+J*fe,b[ee++]=Re+.8+xe*fe,b[ee++]=ve-te*fe,b[ee++]=le-J*fe,b[ee++]=Re+.8-xe*fe,b[ee++]=ve+te*fe}if(++V>=re)break e}}}be+=oe}}if(O.update(C,p),p.commit(),Fn(d),Fn(g),u.setDrawRange(0,ee/3),_.visible=ee>0,ee){let ue=u.attributes.position;ue.clearUpdateRanges(),ue.addUpdateRange(0,ee),ue.needsUpdate=!0}return V}return{head:v,update:L,addRoads:f}}var Iy=new Qt,Ly=new tn({color:16777215});function Dy(i,e){let{x:t,n,dx:s,dn:r,y:a,mode:c,color:l}=e,o=c==="tj",h=a<0,f=Math.atan2(r,s),p=Math.max(1.38,a);function d(v,_,x,E,S,y,w){i.push([new et().makeRotationY(f).scale(new W(v,_,x)).setPosition(t+E*s-y*r,p+S,-n-E*r-y*s),w])}if(e.pier){d(1.5,a,1.65,0,-a/2-1,0,9608610),d(2.4,1.05,8,0,-1.4,0,12042437);return}let g=o?23:h?15:c==="lrt"?70:115,u=o?3.8:h?5:3.4,b=o||h?3.7:6.1,m=o?[e.side]:h?[10]:[-5.65,5.65];for(let v of m){d(g,1.05,u,0,-.08,v,12831173),d(g,.13,.25,0,.5,v-Math.sign(v)*(u/2-.18),16763733),d(g+.6,.43,u+.55,0,b,v,14936551),d(g+.7,.35,u+.62,0,b-.31,v,l);let _=Math.ceil(g/8);for(let x=0;x<=_;x++)d(.27,b,.29,(x/_-.5)*(g-1),b/2,v,3559778);o||h?(d(g*.84,2.45,.14,0,1.84,v+Math.sign(v)*1.54,5013652),d(g*.48,.44,.7,0,.88,v+.7,2573132),d(3.6,.9,.14,0,b-.95,v-1.32,l)):(d(g,1.12,.18,0,1,v+Math.sign(v)*1.54,5400694),d(g*.42,2.1,.26,0,2.1,v+Math.sign(v)*1.54,7639970))}if(!o&&!h){d(g*.44,1.1,8.2,0,b,0,12109261),d(g*.39,.5,4.8,0,b+.73,0,5403787);for(let v of[-g*.38,g*.38])d(1.1,.5,14,v,b-.36,0,6977153);if(a>5)for(let v of[-6,6])d(7,a+1,3.9,g*.29,-a/2,v,8887205)}}function Fy(i){let e=[];for(let s of i)Dy(e,s);let t=new Wt(Iy.clone(),Ly,e.length),n=new ze;return e.forEach(([s,r],a)=>{t.setMatrixAt(a,s),t.setColorAt(a,n.set(r))}),t.castShadow=t.receiveShadow=!0,t}function cm(i,e,t,n,s,r){let a=ts("#827f7a","dualRail",4),c=new tn({color:8884633}),l=new tn({color:9913409}),o=[];for(let{routes:d,anchor:g,x:u,n:b}of Object.values(t.stops)){let m=d[0],v=(b-g.n)*g.dx-(u-g.x)*g.dn;o.push({...g,side:v<0?-3.8:3.8,mode:m.mode,color:m.color,routes:d,elevated:d.find(_=>_.deck)})}let h=new Set,f={"lrt:bekasi":"osm:12260707174","krl:nambo":"krl:CTA","krl:cikarang-n":t.routes.find(d=>d.id==="krl:priok").paths[0].calls[1][0]},p={"krl:cikarang-n":"osm:4797813240"};for(let d of t.routes){let g=d.mode==="tj",u=new In({color:d.color,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.83}),b=new In({color:d.color,transparent:!0,depthTest:d.mode!=="mrt",depthWrite:!1,opacity:.48});for(let m of d.paths){let v=m.calls.find(M=>M[0]===f[d.id])?.[1]??0,_=m.calls.find(M=>M[0]===p[d.id])?.[1]??1/0,x=m.points,E=(M,P)=>r(d,M,P,e.scale),S=[],y;for(let M=2;M<x.length;M+=2){if(d.mode==="kai"||m.dist[M/2]<v||m.dist[M/2-1]>=_)continue;let P=x[M-2],C=x[M-1],R=x[M]-P,F=x[M+1]-C,k=Math.hypot(R,F);if(!k)continue;let U=d.deck;if(U&&P+R/2>=U[0][0]&&P+R/2<=U.at(-1)[0]){y=null;continue}let O=[Math.round(P+R/2),Math.round(C+F/2),Math.round(E(P,C)),Math.round(k)].join("/");if(h.has(O)){y=null;continue}h.add(O),y||(y={pts:[P,C],w:g?3.3:8.45},S.push(y)),y.pts.push(P+R,C+F)}let w=19;for(let M=1;M<m.dist.length;M++){let P=m.dist[M]-m.dist[M-1],C=(x[M*2]-x[M*2-2])/P,R=(x[M*2+1]-x[M*2-1])/P;for(;w<m.dist[M];){let F=x[M*2]-C*(m.dist[M]-w),k=x[M*2+1]-R*(m.dist[M]-w),U=E(F,k);U>6&&w>=v&&w<_&&d.mode!=="kai"&&m===d.paths[0]&&o.push({x:F,n:k,y:U,dx:C,dn:R,pier:!0,routes:[d],elevated:d.deck&&d}),w+=36}}let L=M=>ri(M.pts,18,36);e.batch(i,ir(S),L,M=>{let P=new On,C=new wt(ta(M,(R,F)=>E(R,F)-(g?.035:.48),"rail"),g?l:c);if(C.receiveShadow=!0,P.add(C),!g){let R=new wt(ta(M,E,"rail"),a);R.receiveShadow=!0,P.add(R)}return P},{level:M=>M.height<8500?d.deck?M.scale:1:0});let T=ir([{pts:x,w:6}]);e.batch(i,T,L,(M,P)=>{let C=ta(M.map(F=>({...F,w:P===1?1.25:P===2?14:65})),(F,k)=>Math.max(2,E(F,k)+.4),"rail"),R=new wt(C,P===1?b:u);return R.renderOrder=8,R},{level:M=>(s.mode||s.route)&&n(d)?M.height<1400?1:M.height<6500?2:3:0})}}e.batch(i,o,d=>ri([d.x,d.n],24,d.pier?7:65),(d,g)=>Fy(d.map(u=>u.elevated?{...u,y:r(u.elevated,u.x,u.n,g)}:u)),{level:d=>d.height<5200?d.scale:0},650)}function Lo(i){let e=Math.floor((i%86400+86400)%86400/60);return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}function lm(i,e,t,n=Date.now()){return e?[0,1].map(s=>{let r=new Date(n+(7-s*24)*36e5),a=r.toISOString().slice(0,10).replaceAll("-","");return r.getUTCDay()%6===0||t.includes(a)?"weekend":"weekday"}):i==="cfd"?["weekend","weekend"]:["weekday","weekday"]}function hm(i,e,t){let n=[];for(let[s,r,a]of e.trips){let p=function(d){n.push({route:i,path:e,id:s,day:r,calls:c,dir:h,direction:f,shift:d,start:l.arrive+d,end:o.depart+d,from:l.name,to:o.name})},c=a.map(([d,g,u],b)=>{let[m,v]=e.calls[d],_=g;return b&&b<a.length-1&&g===u&&(g-=Math.min(18,(g-a[b-1][2])*.1)),{index:d,at:v,name:t[m].name,scheduledArrival:_,arrive:g,depart:u}}),l=c[0],o=c.at(-1),h=o.at>l.at?1:-1,f=i.mode==="tj"?i.paths.indexOf(e):+(h<0);if(e.frequencies)for(let[d,g,u]of e.frequencies)for(let b=d;b<g;b+=u)p(b-l.depart);else p(0)}return n}function um(i){let e=Array.from({length:96},()=>[]);for(let t of i)for(let n of t.runs)for(let s=Math.floor(n.start/900);s<=Math.floor(n.end/900);s++)e[(s+96)%96].push({run:n,offset:Math.floor(s/96)*86400});return(t,n,s)=>{for(let{run:r,offset:a}of e[Math.floor(t/900)]){if(r.day!=="daily"&&r.day!==n[a>0?1:0])continue;let c=t+a;c>=r.start&&c<=r.end&&s(r,c)}}}function fm(i,e,t={}){let n=e-i.shift,s=i.calls;for(let r=0;r<s.length;r++){let a=s[r];if(!(n>a.depart&&r<s.length-1)){if(t.call=a,!r||n>=a.arrive)t.distance=a.at,t.speed=0,t.stopped=!0;else{let c=s[r-1],l=a.arrive-c.depart,o=(n-c.depart)/l,h=Math.min(.15,20/l),f=o<h?o*o/(2*h):o>1-h?1-h-(1-o)**2/(2*h):o-h/2,p=a.at-c.at;t.distance=c.at+p*f/(1-h),t.speed=3.6*Math.abs(p)/l/(1-h)*Math.min(1,o/h,(1-o)/h),t.stopped=!1}return t}}}function c0(i){switch(i.route.mode){case"tj":return"TJ "+i.route.routeId;case"krl":return"KRL "+i.id.slice(4);case"mrt":return"MRT";case"lrt":return i.route.id==="lrt:jakarta"?"LRT Jakarta":"LRT Jabodebek"}}var Fo={krl:"KRL",mrt:"MRT",lrt:"LRT",kai:"KA jarak jauh",tj:"TransJakarta"};async function dm(){let i=await fetch("data/transit.bin.gz");if(!i.ok)throw Error("Gagal memuat jaringan transportasi");return new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).json()}function Ny(i,e){let t=i.points,n=e[0][0],s=e.at(-1)[0],r=t.findIndex((d,g)=>g%2===0&&d>n&&d<s);if(r<2)return;let a=r;for(;a<t.length&&t[a]>n&&t[a]<s;)a+=2;let c=t[r-2]<n?1:-1,l=e.map(([d,g,,u,b])=>[d+c*u*.45,g+c*b*.45]);c<0&&l.reverse(),i.points=[...t.slice(0,r),...l.flat(),...t.slice(a)];let o=d=>{let g=0;for(let u=2;u<d.length;u+=2)g+=Math.hypot(d[u]-d[u-2],d[u+1]-d[u-1]);return g},h=o(t.slice(0,r)),f=o(t.slice(r-2,a+2)),p=o(i.points)-o(t);for(let d of i.calls)d[1]+=p*bt.clamp((d[1]-h)/f,0,1)}function pm(i,e=[]){if(i.version!==2)throw Error("Versi jaringan transportasi tidak didukung");for(let[t,n]of Object.entries(i.stops))Object.assign(n,{id:t,routes:[]});for(let t of i.routes){t.runs=[],t.deck=e.find(n=>n.corridor===t.id)?.sections;for(let n of t.paths){t.deck&&Ny(n,t.deck);let s=n.points,r=new Float64Array(s.length/2);for(let h=2;h<s.length;h+=2)r[h/2]=r[h/2-1]+Math.hypot(s[h]-s[h-2],s[h+1]-s[h-1]);n.dist=r,n.length=r.at(-1);for(let[h,f]of n.calls){let p=i.stops[h];p.routes.includes(t)||p.routes.push(t);let d=Do(n,f,{}),g=ia(t,d.x,d.n);(!p.anchor||t.mode==="tj"&&g>p.anchor.y)&&(p.anchor={...d,y:g})}if(t.mode!=="kai"){t.runs.push(...hm(t,n,i.stops));continue}let a=22,c=24,l=0,o=0;n.legs=[];for(let[h,f,p]of n.calls){let d=Math.min(n.length,f);o+=(d-l)/a,n.legs.push({id:h,gate:p,at:d,arrive:o,depart:o+c}),o+=c,l=d}n.length-l>1&&(o+=(n.length-l)/a,n.legs.push({at:n.length,arrive:o,depart:o})),n.duration=o}}return i}function Uy(i,e){let t=0,n=0;for(let s of i.legs){if(e<s.arrive){let r=(e-n)/(s.arrive-n),a=r<.15?r*r/.3:r>.85?.85-(1-r)**2/.3:r-.075;return Math.min(s.at,t+(s.at-t)*(a/.85))}if(e<=s.depart)return s.at;n=s.depart,t=s.at}return i.length}function Do(i,e,t){let{points:n,dist:s}=i,r=0,a=s.length-1;for(;a-r>1;){let l=r+a>>1;s[l]<=e?r=l:a=l}let c=s[a]-s[r]||1;return t.dx=(n[a*2]-n[r*2])/c,t.dn=(n[a*2+1]-n[r*2+1])/c,t.x=n[r*2]+t.dx*(e-s[r]),t.n=n[r*2+1]+t.dn*(e-s[r]),t}function ia(i,e,t,n=1){let s=bt.smoothstep;if(i.mode==="tj"){if(i.deck){let r=i.deck;if(e<r[0][0])return 1.32+s(e,-12300,-11800)*(10+(Ts(r[0][2],n)-11.2)*s(e,r[0][0]-230,r[0][0]));if(e>r.at(-1)[0])return 1.32;let a=0,c=r.length-1;for(;c-a>1;){let o=a+c>>1;r[o][0]<e?a=o:c=o}let l=(e-r[a][0])/(r[c][0]-r[a][0]);return bt.lerp(Ts(r[a][2],n),Ts(r[c][2],n),l)+.12}return i.id==="tj:13"?1.32+10*s(e,-12300,-11800)*(1-s(e,-520,-120)):1.32}return i.mode==="lrt"?13.8:i.mode==="mrt"?13-25*s(t,-6140,-5560):i.id==="krl:bogor"||i.id==="krl:nambo"||i.id==="kai:gambir"?1.53+10*s(t,-2980,-2570)*(1-s(t,3870,4260)):1.53}function mm(i,e,t){let n={mode:"",route:"",revision:0},s=T=>n.route?T.id===n.route:!n.mode||T.mode===n.mode,r=(T,M="")=>{n.tracked=null,n.mode=T,n.route=M,n.revision++,n.dirty=!0},a=Object.values(t.stops).map(T=>{let M=T.routes[0].mode==="tj",P=T.anchor;return{name:(M?"Halte":[...new Set(T.routes.map(R=>R.mode==="kai"?"KA":Fo[R.mode]))].join(" \xB7 "))+" "+T.name,kind:M?"busway":"station",rank:M?2:1,x:T.x,y:Math.max(1,P.y)+(M?6:12),z:-T.n,stop:T}});cm(i,e,t,s,n,ia);let c=Gp(i),l=new Set,o=[],h=[],f=[],p=um(t.routes),d={},g=new et,u={type:"bus",i:2,color:new ze("#228bcc")};function b(T,M){return Array.from({length:M},(P,C)=>{let R=c(T,C,M);return l.add(R),R})}for(let T of t.routes){let M=T.mode==="lrt",P=T.mode==="tj",C=M?T.id==="lrt:jakarta"?2:6:T.mode==="mrt"?6:8,R={mrt:6,lrt:7,kai:T.id==="kai:gambir"?3:4}[T.mode],F=P?[]:R===void 0?[0,1,2].map(k=>b(k,C)):[b(R,C)];if(T.runs.forEach((k,U)=>{k.cars=P?null:F[U%F.length],k.spacing=M?18.5:20.5}),T.mode==="kai")for(let k of T.paths){let U=Math.max(2,Math.round(k.duration/510));for(let O=0;O<U;O++)o.push({route:T,path:k,cars:F[0],spacing:20.5,shift:O/U})}}let m=0,v,_;function x(T,M,P){let C=Date.now(),R=P?Math.floor((C+7*36e5)/864e5):M;R!==_&&(_=R,v=lm(M,P,t.holidays,C)),m=T*60,h.length=0,p(m,v,(F,k)=>{fm(F,k,F),h.push(F)});for(let F of o){let k=m/F.path.duration+F.shift*2;F.dir=k%2<1?1:-1,F.distance=Uy(F.path,(F.dir===1?k%1:1-k%1)*F.path.duration),h.push(F)}n.tracked&&!h.includes(n.tracked)&&(n.tracked=null),L.tick?.(Math.floor(m),v[0])}function E(T,M){let P=n.tracked;if(P?.route===T&&P.direction===M)return P;let C=null,R=-1/0;for(let F of h){if(F.route!==T||F.calls&&F.direction!==M)continue;Do(F.path,F.distance,d);let U=(ia(T,d.x,d.n,e.scale)<1?-1e5:0)+(F.stopped?-5e3:0)-Math.hypot(d.x,d.n);U>R&&(R=U,C=F)}return C}function S(T){return T?(Do(T.path,T.distance,d),{...d,y:Math.max(1,ia(T.route,d.x,d.n,e.scale)),bus:!T.cars}):null}function y(T,M){let P;for(let C of T.runs)C.direction!==M||C.day!=="daily"&&C.day!==v[0]||C.start>m&&(!P||C.start<P.start)&&(P=C);return P}function w(T,M){f.length=0;for(let P of l)P.count=0;for(let P of h){let{path:C,route:R,cars:F,spacing:k,dir:U,distance:O}=P,z=!F;if(!s(R)||e.height>(z?5500:16e3))continue;Do(C,O,d);let V=ia(R,d.x,d.n,e.scale);if(!e.visible(d.x,Math.max(2,V),-d.n,z?15:110,!1))continue;P.calls&&(V>=1||n.mode==="mrt")&&(P.x=d.x-d.dn*(z?0:U*2.05),P.z=-d.n-d.dx*(z?0:U*2.05),P.y=Math.max(1,V)+5,f.push(P));let X=z?1:F.length;for(let ee=0;ee<X;ee++){let re=O+U*((X-1)/2-ee)*k;Do(C,re,d);let Z=z?0:U*2.05,ue=d.x-d.dn*Z,we=d.n+d.dx*Z,Y=ia(R,ue,we,e.scale);if(!(Y<1||!e.visible(ue,Y+2,-we,12,!1)))if(g.makeRotationY(Math.atan2(U*d.dn,U*d.dx)).setPosition(ue,Y,-we),z)M.draw(u,g);else{let he=F[ee];he.count<he.instanceMatrix.count&&he.setMatrixAt(he.count++,g)}}}for(let P of l)Fn(P)}let L={data:t,labels:a,markers:f,state:n,filter:r,active:s,setClock:x,update:w,locate:S,current:E,nextRun:y};return L}var qt=i=>document.getElementById(i);function gm(i,e,t){let{data:n,filter:s,state:r}=i,a=qt("route"),c=qt("stopList"),l=qt("reverseRoute"),o=0,h=()=>n.routes.find(S=>S.id===r.route),f=qt("serviceSummary"),p=qt("scheduleInfo"),d=qt("findVehicle"),g,u,b;function m(S){if(!S?.runs.length)return;let y=i.current(S,o),w=y||i.nextRun(S,o);d.disabled=!y;let L=b==="weekend"?"Akhir pekan/libur":"Hari kerja";if(p.textContent=(S.mode==="tj"?"Estimasi interval GTFS":L)+" \xB7 WIB \xB7 Posisi dan kecepatan simulasi, tanpa GPS.",!w)f.textContent="Tidak ada perjalanan lagi hari ini ke arah ini.";else{let T=Lo(w.calls[0].depart+w.shift);f.textContent=(y?"":"Berikutnya \xB7 ")+c0(w)+" \xB7 "+T+" "+w.from+" \u2192 "+w.to+(y?" \xB7 "+Math.round(w.speed)+" km/jam":"")}if(g!==w){g=w;for(let T of c.children){let M=w?.calls.find(P=>P.index===Number(T.dataset.index));T.querySelector("time").textContent=M?Lo(M.depart+w.shift):"\u2014"}}}i.tick=(S,y)=>{u===S&&b===y||(u=S,b=y,qt("transitSheet").hidden||m(h()))},qt("network").addEventListener("click",()=>m(h()));function v(S){let{x:y,n:w,y:L}=S.anchor;e(t(y,-w,S.routes[0].mode==="tj"?154:275,30,48,Math.max(3,L))),qt("transitSheet").hidden||qt("network").click()}function _(S,y="",w=!1){o=0,s(S,y);let L=qt("exitTransit"),T=h();L.hidden=!S,L.firstElementChild.textContent=T?(S==="tj"?"TJ "+T.routeId:Fo[S])+" \xB7 "+T.name:Fo[S]||"";for(let M of qt("modes").children)M.classList.toggle("on",S===M.dataset.mode);a.replaceChildren(new Option("Pilih rute\u2026",""));for(let M of n.routes)if(!S||M.mode===S){let P=M.mode==="tj"?"TJ "+M.routeId:Fo[M.mode];a.add(new Option(P+" \xB7 "+M.name,M.id))}if(a.value=y,x(),w){let M=1/0,P=-1/0,C=-1/0,R=1/0;for(let k of T.paths)for(let U=0;U<k.points.length;U+=2){let O=k.points[U],z=k.points[U+1];M=Math.min(M,O),P=Math.max(P,O),C=Math.max(C,z),R=Math.min(R,z)}let F=Math.max(600,C-R,(P-M)*innerHeight/innerWidth)*1.35;e(t((M+P)/2,-(C+R)/2,F,0,68,0,!1))}}function x(){let S=h();if(c.replaceChildren(),g=null,f.textContent="",d.disabled=!1,p.textContent=S?.mode==="kai"?"KA jarak jauh memakai waktu simulasi.":"Simulasi jadwal WIB untuk KRL, MRT, LRT dan 14 koridor TransJakarta. Posisi bukan data GPS.",qt("routeDestination").textContent="",l.hidden=qt("findVehicle").hidden=!S,!S){let L=Object.values(n.stops).filter(M=>M.routes.some(i.active)).length,T=n.routes.filter(i.active).length;qt("stopCount").textContent=T+" rute \xB7 "+L+" pemberhentian";return}c.style.setProperty("--route",S.color);let y=S.paths[o]||S.paths[0],w=o&&S.paths.length===1?[...y.calls].reverse():y.calls;qt("stopCount").textContent=w.length+(S.mode==="tj"?" halte":" stasiun")+" \xB7 "+(y.length/1e3).toLocaleString("id-ID",{maximumFractionDigits:1})+" km",qt("routeDestination").textContent="Ke "+n.stops[w.at(-1)[0]].name;for(let[L,[T,,M]]of w.entries()){let P=n.stops[T],C=document.createElement("button");C.textContent=P.name,C.title=P.name+(P.code?" \xB7 "+P.code:""),C.dataset.stopId=T,C.dataset.routeId=S.id,S.runs.length&&(C.dataset.index=o&&S.paths.length===1?w.length-1-L:L,C.append(document.createElement("time"))),M&&(C.dataset.platformId=M),C.onclick=()=>{E(T),v(P)},c.append(C)}c.scrollTop=0,m(S)}function E(S){for(let y of c.children)y.dataset.stopId===S?(y.setAttribute("aria-current","true"),c.scrollTop=y.offsetTop-c.firstElementChild.offsetTop-60):y.removeAttribute("aria-current")}qt("modes").onclick=S=>{let y=S.target.closest("button");y&&_(y.dataset.mode)},qt("exitTransit").onclick=()=>_(""),a.onchange=()=>{let S=n.routes.find(y=>y.id===a.value);_(S?.mode??r.mode,S?.id,!!S)},qt("findVehicle").onclick=()=>{let S=i.current(h(),o),y=i.locate(S);if(!y)return;let w=Math.atan2(-y.dn,-y.dx)*180/Math.PI+22;e(t(y.x,-y.n,y.bus?135:190,w,y.bus?64:50,y.y)),S.calls&&(r.tracked=S),qt("network").click()},l.onclick=()=>{o=1-o,x()},i.selectStop=S=>{if(!r.mode)return v(S);let y=S.routes.find(i.active)||S.routes[0];_(y.mode,y.id),y.paths[0].calls.some(([w])=>w===S.id)||(o=1,x()),E(S.id),v(S)},_("")}async function bm(i,e){let t=await fetch(i,{signal:e});if(!t.ok)throw Error("Gagal memuat "+i);let n=await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),s=new DataView(n).getUint32(0,!0);return{meta:JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,s))),raw:n,offset:4+s}}async function xm(){let{meta:i,raw:e,offset:t}=await bm("data/metro.bin.gz"),[n,s]=i.grid;if(e.byteLength!==t+2*n*s)throw Error("Ukuran indeks Jabodetabek salah");return i.mask=new Uint8Array(e,t),i}async function ky(i,e){let{meta:t,raw:n,offset:s}=await bm("assets/metro/metro-"+i.id+".bin.gz",e);if(t.count!==i.count||n.byteLength!==s+12*t.count)throw Error("Ukuran petak salah");return t.blocks=new Int16Array(n,s),t}function By(i,e,t){if(t.height>15e3)return[];let n=[];for(let s of i){if(!t.tall.intersectsBox(s.box)&&!t.world.intersectsBox(s.box))continue;let r=s.box.distanceToPoint(e);if(r>15e3)continue;let a=r>5e3||t.height>1e4?3:r>2e3||t.eco||t.height>4200?2:1;n.push({entry:s,distance:r,tier:a})}return n.sort((s,r)=>s.distance-r.distance).slice(0,t.eco?20:48)}function vm(i,e,t=ky){let n=i.map(l=>{let[o,h,f,p]=l.bounds,d=new Mt(new W(o,0,-p),new W(f,420,-h));return{...l,box:d.expandByScalar(180)}}),s=new Map,r=0,a=[];async function c(l){let o=l.request=new AbortController;r++;try{let h=await t(l.entry,o.signal);o.signal.aborted||(l.data=h)}catch(h){o.signal.aborted||(console.warn("Petak belum tersedia",l.entry.id,h),l.retry=performance.now()+15e3)}finally{l.request=null,r--}}return function(o,h,f,p=!1){let d=!1;if(f){a=By(n,h,o);let b=new Set(a.map(m=>m.entry.id));for(let[m,v]of s)b.has(m)||(v.request?.abort(),v.layers?.clear(),v.dispose?.(),s.delete(m),d=!0);for(let{entry:m,tier:v}of a){let _=s.get(m.id);_||s.set(m.id,_={entry:m}),_.tier=v,_.layers&&_.layers.update(o)&&(d=!0)}}if(p)return d;let g=0,u=performance.now();for(let{entry:b}of a){let m=s.get(b.id);if(!(m.layers||m.request||m.retry>u))if(m.data){if(g>=1)continue;m.layers=new na,m.dispose=e(m.data,m.layers,m),m.data=null,m.layers.update(o),d=!0,g++}else r<4&&c(m)}return d}}var gu=[[-2222.5,-2372],[-2183,-2416.5],[-2220.5,-2414],[-2148.5,-2375.5],[-2161.5,-2421.5],[-2275.5,-2366]],No=new Mt(new W(-2320,0,-2450),new W(-2118,64,-2305));function Sm(i){let[e,t,n,s]=i.bounds;if(n<No.min.x||e>No.max.x||-t<No.min.z||-s>No.max.z)return;let r=new Set,{blocks:a,x:c,y:l}=i;for(let o=0;o<a.length;o+=6){let h=c+a[o]/2,f=-l-a[o+1]/2;gu.some(([p,d])=>p===h&&d===f)&&r.add(o)}r.size&&(i.blocks=a.filter((o,h)=>!r.has(h-h%6)),i.count-=r.size)}function wm(i,e){i.add(e,No,Hy,{scaled:!0,level:t=>t.height>2400?2:1})}var un=14078923,ai=10661306,oi=3556948,pu=1517627,_m=new Qt,Oy=new en(.5,.5,1,40),ym=new $a(.5,0),zy=new Ln({color:un}),Uo=new Ln({roughness:.8}),Em=new Ln({roughness:.26,metalness:.23});function Tm(i,e){i.customProgramCacheKey=()=>e,i.onBeforeCompile=t=>{t.uniforms.uNight=Gt.uNight,t.vertexShader=`varying vec3 vSite;
`+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSite=(instanceMatrix*vec4(transformed,1.)).xyz;
    `),t.fragmentShader=`uniform float uNight; varying vec3 vSite;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+e)}}Tm(Em,`
  float u=vSite.x+vSite.z;
  float sky=1.-abs(dot(normal,normalize(vViewPosition)));
  float sheen=.36+.48*sky+.11*sin(u*.31+vSite.y*.22)+.06*cos(u*.89);
  totalEmissiveRadiance+=diffuseColor.rgb*sheen*(1.-uNight);
  vec2 room=floor(vec2(u/3.3,(vSite.y-9.)/4.15));
  float lamp=fract(sin(dot(room,vec2(11.73,57.32)))*2145.72);
  totalEmissiveRadiance+=vec3(.77,.54,.31)*smoothstep(.55,.84,lamp)*uNight;
`);Tm(Uo,`
  if (diffuseColor.r>.45 && abs(normal.y)<.99) {
    vec2 panel=vec2(vSite.x+vSite.z,vSite.y)/1.38;
    vec2 edge=abs(fract(panel)-.5);
    float seam=max(edge.x,edge.y);
    diffuseColor.rgb*=1.-.12*smoothstep(.46,.5,seam);
    totalEmissiveRadiance+=diffuseColor.rgb*.085*(1.-uNight);
  }
`);var mu;function Mm(i){if(!mu){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#f5f6ef",t.fillRect(0,0,512,512);let n=new Gs(e);n.colorSpace=kt,n.anisotropy=4,mu=new In({map:n}),new js().load("assets/pertamina-gas-negara.png",s=>{t.drawImage(s,0,0,416,324,48,14,416,324),t.drawImage(s,472,130,808,246,20,350,472,144),n.needsUpdate=!0})}return new wt(new Kn(i,i),mu)}function Hy(i){let e=new On,t=new Map,n=new Kt;e.name="PGN Pusat",e.position.set(gu[0][0],0,gu[0][1]),e.rotation.y=.091;let s=i===2;function r(g,u,b,m,v,_,x,E,S,y=0,w=0){let L=g.id+","+u.id;t.has(L)||t.set(L,{shape:g,mat:u,parts:[]}),n.position.set(m,v,_),n.scale.set(x,E,S),n.rotation.set(w,y,0,"YXZ"),n.updateMatrix(),t.get(L).parts.push([n.matrix.clone(),b])}let a=(...g)=>r(_m,Uo,...g),c=(...g)=>r(_m,Em,...g),l=(g,u,b,m,v,_)=>r(Oy,Uo,g,u,b,m,v,_,v);function o(g,u,b,m,v){for(let _=0;_<4;_++){let x=_*Math.PI/2,E=Math.cos(x),S=Math.sin(x),y=(_%2?b:m)/2;v((L,T,M,P,C,R,F,k=!1)=>(k?c:a)(L,g+E*T+S*(y+P),M,u-S*T+E*(y+P),C,R,F,x),_%2?m:b,_)}}function h(g,u,b,m,v){if(a(oi,g,4.9,u,b-3,8.2,m-3),c(3430532,g,(9+42.2)/2,u,b-1,42.2-9,m-1),a(un,g,9-.5,u,b+1,1.6,m+1),a(un,g,42.2+.6,u,b+.85,1.35,m+.85),a(pu,g,42.2+2,u,b-.3,1.9,m-.3),a(un,g,42.2+3.1,u,b+.4,.52,m+.4),o(g,u,b,m,(y,w,L)=>{let T=L%2?5:3,M=(w-1.1)/T;for(let R=0;R<=T;R++){let F=-w/2+.55+R*M;y(un,F,25.6,0,1.16,33.6,1.08),!s&&(y(un,F,5.5,0,1.55,6.5,1.6),y(oi,F,1.8,0,1.58,1.7,1.62),R<T&&y(un,F+M/2,5.2,0,1.1,7,1.25))}let P=v&&L===0;if(P&&y(12963284,M,25.7,.12,M,33.7,.75),s)return;for(let R=0;R<(P?T-1:T);R++){let F=(R-(T-1)/2)*M,k=Math.round(M/1.58);for(let U=0;U<8;U++){let O=9+(U+.5)*4.15,z=[3167624,3761817,4419492,3299719][(U*3+R+L)%4];y(z,F,O,-.22,M-.86,4.15-.16,.51,!0),y(pu,F,O+4.15/2,.06,M-.9,.28,.28);for(let V of[-.82,.64])y(oi,F,O+V,.08,M-.9,.078,.11)}for(let U=1;U<k;U++)y(oi,F+M*(U/k-.5),25.75,.09,.095,33,.13)}let C=v?19:9;for(let R=0;R<=C;R++)y(ai,(w-1)*(R/C-.5),42.2+2,0,v?.23:.62,1.82,.54);y(oi,0,42.2+3.45,0,w+.55,.18,.68),y(un,0,42.2+3.81,-.37,w,.71,.41)}),s)return;a(un,g-3,5.45,u+m/2+2,14,.65,5.6),a(v?1532068:oi,g-3,5.33,u+m/2+4.85,14,.4,.18);for(let y of[-9,3])a(ai,g+y,3,u+m/2+4,.58,5,.58);let S=42.2+3.5;if(a(ai,g-3,S+1,u-6,b-11,2.1,m-16),a(un,g-3,S+2.15,u-6,b-10,.25,m-15),v){for(let w=-7;w<=7;w++)a(ai,g+w*1.12,S+1.1,u+15,.78,2.45,.45);a(oi,g+4,S+6,u-8,.15,12,.15);let y=Mm(7.1);y.position.set(g+(b-1.1)/3,37,u+m/2+.57),e.add(y)}else for(let y=0;y<8;y++)for(let w=0;w<5;w++)a(2309725,g-5+2.37*w,S+2.55,u-15+y*2.79,2.22,.19,2.55,0,-.14);for(let y=0;y<4;y++)a(ai,g+8,S+.8,u-12+5*y,3.6,1.6,4.4),l(oi,g+8,S+1.67,u-12+5*y,2.5,.16)}function f(g,u,b,m,v){a(oi,g,v*1.6,u,b-1,v*3.2,m-1);for(let _=1;_<=v;_++)a(_===v?12303279:ai,g,_*3.2,u,b,.98,m);s||(o(g,u,b,m,(_,x)=>{for(let E=0;E<=Math.floor(x/6);E++)_(un,(x-1)*(E/Math.floor(x/6)-.5),v*1.6,-.4,.84,v*3.2,1);for(let E=1;E<v;E++)_(ai,0,E*3.2+1,-.15,x,.15,.22)}),a(un,g,v*3.2+2,u-4,12,3.4,7))}function p(){a(un,74,8.3,3.2,30,15,53);let b=new Ti;b.moveTo(-15,0),b.lineTo(15,0),b.lineTo(0,3.2);let m=new wt(new Yi(b,{depth:53,bevelEnabled:!1}),zy);m.position.set(74,15.75,3.2-26.5),m.castShadow=m.receiveShadow=!0,e.add(m);for(let v of[-1,1])if(a(9785917,74+v*7.5,17.35,3.2,54,.45,15.6,Math.PI/2,v*.21),!s){for(let _=0;_<3;_++){for(let x=-3;x<=3;x++)c(3164265,74+x*3.9,5+_*3.8,3.2+v*26.5,3.25,2.55,.2);a(ai,74,6.7+_*3.8,3.2+v*26.5,30.3,.3,.55)}for(let _=0;_<3;_++)for(let x=-6;x<=6;x++)c(3494522,74+v*15,5+_*3.8,3.2+x*3.87,.21,2.65,3.28);a(ai,74+v*15,8.9,3.2,1.25,16,7),c(3032936,74+v*15.7,9,3.2,.3,13,4.6),a(oi,74+v*16.6,4.7,3.2,5,.42,11)}}function d(){a(9605772,5,1,-5,172,.4,102);let g=[3357510,13027787,7613991,3621972,14539471];for(let v=0;v<22;v++){let _=-78+v*2.7;if(a(un,_,1.24,32,.12,.06,5.2),v*7%11<4||v===21)continue;let x=g[v%g.length];a(x,_+1.35,1.81,32,1.86,.95,4.25),a(pu,_+1.35,2.43,32,1.7,.55,2.6),a(x,_+1.35,2.75,32,1.65,.13,2.14)}for(let[v,_,x]of[[-8,24,8],[7,24,7],[41,-17,9],[-41,15,24]]){a(4547121,v,1.49,_,x,.58,2.3);for(let E=0;E<x;E++)r(ym,Uo,E%2?5337140:6521923,v+E-x/2+.5,2,_,1.8,1.2+.42*Math.sin(E),2.25,E)}a(6777712,40,1.22,12,39,.04,68);let u=41,b=20;l(un,u,1.35,b,29,.25),l(5206063,u,1.52,b,28.4,.14),l(12694946,u,1.6,b,23,.15),l(ai,u,1.85,b,14,.45),l(3565173,u,2.09,b,13,.14),l(5338171,u,2.3,b,6,.6);for(let v=0;v<10;v++){let _=v*Math.PI/5,x=u+13*Math.cos(_),E=b+13*Math.sin(_),S=4.6+.65*Math.sin(v*4);l(6902075,x,1.55+S/2,E,.34,S);for(let y=0;y<9;y++){let w=y*2.4+v;r(ym,Uo,y%2?4683058:7574852,x+Math.sin(w),S+1.5,E+Math.cos(w),1.21,.65,3.44,w,.3*y/9)}}for(let v=0;v<5;v++)l(4547881,u,3+v*1.15,b,5-v*.65,1.2);let m=Mm(4.65);m.position.set(u,11,b+.22),e.add(m),a(un,u,11,b,4.65,4.65,.35);for(let v of[-1,1])a(oi,u+v*2.2,6,b,.14,9,.14,0,0),a(ai,u+v*16,5,34,.13,8,.13),a(11937573,u+v*16+1.1,8.6,34,2.2,.7,.08),a(16184551,u+v*16+1.1,7.9,34,2.2,.7,.08);a(un,55,3,40,7,3.8,5),a(oi,55,4,40,7.1,1.35,5.1),a(un,51,5.1,40,17,.45,6.3)}h(0,0,33,40,!1),h(43.4,-40.7,26.5,39,!0),f(5.8,-41.6,45,33,6),f(-53.3,1.2,54.5,20.5,3),a(ai,65.3,5,-43.7,11.8,10,38.5),p(),s||d();for(let{shape:g,mat:u,parts:b}of t.values()){let m=new Wt(g,u,b.length),v=new ze;b.forEach(([_,x],E)=>{m.setMatrixAt(E,_),m.setColorAt(E,v.setHex(x))}),m.castShadow=m.receiveShadow=!0,e.add(m)}return e}var l0=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?c(e):c(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function c(m){for(var v=new Uint8Array(m.length),_=0;_<m.length;++_){var x=m.charCodeAt(_);v[_]=x>96?x-97:x>64?x-39:x+4}for(var E=0,_=0;_<m.length;++_)v[E++]=v[_]<60?n[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,E)}function l(m,v,_,x,E,S,y){var w=m.exports.sbrk,L=x+3&-4,T=w(L*E),M=w(S.length),P=new Uint8Array(m.exports.memory.buffer);P.set(S,M);var C=v(T,x,E,M,S.length);if(C==0&&y&&y(T,L,E),_.set(P.subarray(T,T+x*E)),w(T-w(0)),C!=0)throw new Error("Malformed buffer data: "+C)}var o={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],p=0;function d(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(_){var x=_.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function g(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+b.name+";"+l.toString()+b.toString(),_=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(_),E=f.length;E<m;++E)f[E]=d(x);for(var E=m;E<f.length;++E)f[E].object.postMessage({});f.length=m,URL.revokeObjectURL(x)}function u(m,v,_,x,E){for(var S=f[0],y=1;y<f.length;++y)f[y].pending<S.pending&&(S=f[y]);return new Promise(function(w,L){var T=new Uint8Array(_),M=++p;S.pending+=m,S.requests[M]={resolve:w,reject:L},S.object.postMessage({id:M,count:m,size:v,source:T,mode:x,filter:E},[T.buffer])})}function b(m){var v=m.data;self.ready.then(function(_){if(!v.id)return self.close();try{var x=new Uint8Array(v.count*v.size);l(_,_.exports[v.mode],x,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(E){self.postMessage({id:v.id,count:v.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,v,_,x,E){l(r,r.exports.meshopt_decodeVertexBuffer,m,v,_,x,r.exports[o[E]])},decodeIndexBuffer:function(m,v,_,x){l(r,r.exports.meshopt_decodeIndexBuffer,m,v,_,x)},decodeIndexSequence:function(m,v,_,x){l(r,r.exports.meshopt_decodeIndexSequence,m,v,_,x)},decodeGltfBuffer:function(m,v,_,x,E,S){l(r,r.exports[h[E]],m,v,_,x,r.exports[o[S]])},decodeGltfBufferAsync:function(m,v,_,x,E){return f.length>0?u(m,v,_,h[x],o[E]):a.then(function(){var S=new Uint8Array(m*v);return l(r,r.exports[h[x]],S,m,v,_,r.exports[o[E]]),S})}}})();var Im="assets/landmarks/",Am=768,ko=new hn(new Uint8Array(1024),32,32,er),bu=new hn(null,512,4096,er),Lm=new Pe;async function Rm(i,e){let t=await fetch(Im+i+".bin.gz",{signal:e});if(!t.ok)throw Error("Gagal memuat petak "+i);return new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Bo(i){let e=i.onBeforeCompile;return i.onBeforeCompile=(t,n)=>{e.call(i,t,n),Object.assign(t.uniforms,{uOrigin:{value:Lm},uResident:{value:ko},uCoverage:{value:bu}}),t.vertexShader=`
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
    `)},i}var h0=Bo(new _s({depthPacking:So})),xu=new W(1/48,1/64,1/48);function Cm(i){let e=i.onBeforeCompile;return i.onBeforeCompile=(t,n)=>{e.call(i,t,n),t.vertexShader=t.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal.y *= .75;
#include <defaultnormal_vertex>`)},[i]}function Gy(i,e){let t=i.index.array,n=i.attributes.position.array,s=Array.from({length:16},()=>({box:new Mt,start:0,count:0})),r=new Uint8Array(t.length/3),a=new W;for(let h=0;h<t.length;h+=3){let f=t[h]*3,p=t[h+1]*3,d=t[h+2]*3,g=Math.max(0,Math.min(3,Math.floor(n[f]/9216+2))),b=Math.max(0,Math.min(3,Math.floor(n[f+2]/9216+2)))*4+g;r[h/3]=b;let m=s[b];m.count+=3,m.box.expandByPoint(a.fromArray(n,f)),m.box.expandByPoint(a.fromArray(n,p)),m.box.expandByPoint(a.fromArray(n,d))}let c=new Uint32Array(s.length),l=0;for(let h=0;h<s.length;h++){let f=s[h];f.start=c[h]=l,l+=f.count,f.box.min.multiply(xu),f.box.max.multiply(xu),f.box.translate(e)}let o=new t.constructor(t.length);for(let h=0;h<t.length;h+=3){let f=r[h/3],p=c[f];o[p]=t[h],o[p+1]=t[h+1],o[p+2]=t[h+2],c[f]+=3}i.index.array=o,i.userData.parts=s.filter(h=>h.count)}function Pm(i,e){let t=i.geometry;t.clearGroups();let n;for(let s of t.userData.parts)e.intersectsBox(s.box)&&(n&&n.start+n.count===s.start?n.count+=s.count:(t.addGroup(s.start,s.count,0),n=t.groups[t.groups.length-1]));i.visible=t.groups.length>0}function Vy(i,e){let t=new DataView(i),n=t.getUint32(0,!0),s=t.getUint32(4,!0),r=t.getUint32(8,!0),a=t.getUint32(12,!0);if(r+a+16!==i.byteLength||s%3)throw Error("Data petak tidak lengkap");let c=new Uint8Array(n*16),l=n>65535?new Uint32Array(s):new Uint16Array(s);l0.decodeVertexBuffer(c,n,16,new Uint8Array(i,16,r)),l0.decodeIndexBuffer(new Uint8Array(l.buffer),s,l.BYTES_PER_ELEMENT,new Uint8Array(i,16+r,a));let o=new Int16Array(c.buffer),h=new nt,f=new Int16Array(n*3),p=new Int8Array(n*3),d=e?null:new Uint8Array(n*3),g=e?null:new Uint8Array(n),u=e?new Uint16Array(n*4):null,b=e?new Int16Array(n):null;for(let m=0;m<n;m++){let v=m*8,_=m*3;f[_]=o[v],f[_+1]=o[v+1],f[_+2]=o[v+2];for(let x=0;x<3;x++)p[_+x]=c[v*2+6+x];if(e){for(let x=0;x<3;x++)u[m*4+x]=c[v*2+9+x];u[m*4+3]=o[v+6],b[m]=o[v+7]}else{for(let x=0;x<3;x++)d[_+x]=c[v*2+9+x];g[m]=c[v*2+12]}}return h.setAttribute("position",new $e(f,3)),h.setAttribute("normal",new $e(p,3,!0)),e?(h.setAttribute("aParcel",new $e(u,4)),h.setAttribute("aU",new $e(b,1))):(h.setAttribute("color",new $e(d,3,!0)),h.setAttribute("aRole",new $e(g,1))),h.setIndex(new $e(l,1)),h.computeBoundingSphere(),h}async function Dm(i,e,t){let[n,s]=await Promise.all([fetch(Im+"tiles.json").then(g=>g.json()),Rm("coverage"),l0.ready]);if(s.byteLength!==4096*4096)throw Error("Ukuran peta tapak salah");let r=new Uint8Array(s),a=new Uint8Array(r.length/8);for(let g=0;g<r.length;g++)r[g]&&(a[g>>3]|=1<<(g&7));bu.image.data=a,bu.needsUpdate=ko.needsUpdate=!0;let c=e(106.82752125,-6.1836195);Lm.set(c.x,c.z);let l={m:Cm(Qp()),b:Cm(Yp())};l.d=l.m;let o=n.map(([g,u,b,m])=>{let v=new W(c.x+g*Am,0,c.z+u*Am),_=[...b].map(x=>{let E=m[x],S=new Mt(new W().fromArray(E),new W().fromArray(E,3));return{k:x,box:S.translate(v),mesh:null,request:null,retry:0}});return{x:g,z:u,center:v,key:(u+16)*32+g+16,parts:_}}),h=0;function f(g){let u=g.parts.filter(m=>m.k!=="d"&&m.visible),b=u.length&&u.every(m=>m.mesh)?255:0;ko.image.data[g.key]!==b&&(ko.image.data[g.key]=b,ko.needsUpdate=!0)}async function p(g,u,b){let m=u.request=new AbortController;h++;try{let v=u.k+g.x+"_"+g.z,_=await Rm(v,m.signal);if(m.signal.aborted||!u.visible)return;let x=new wt(Vy(_,u.k==="b"),l[u.k]);x.position.copy(g.center),x.scale.copy(xu),Gy(x.geometry,g.center),Pm(x,b.tall),x.castShadow=u.k!=="d",x.receiveShadow=!0,x.name="jakarta/"+v,u.mesh=x,i.add(x),f(g),t()}catch(v){if(m.signal.aborted)return;u.retry=performance.now()+3e4,console.warn("Petak belum tersedia",g.x,g.z,v)}finally{h--,u.request=null}}Wy(i,e);let d=[];return(g,u,b)=>{if(b){d.length=0;for(let m of o){let v=m.center.distanceTo(g);for(let _ of m.parts){let x=_.k==="d";_.visible=!u.eco&&u.height<(x?910:3400)&&u.tall.intersectsBox(_.box),_.visible?_.mesh?Pm(_.mesh,u.tall):d.push({tile:m,part:_,priority:v+(x?500:0)}):(_.request?.abort(),_.mesh&&(_.mesh.removeFromParent(),_.mesh.geometry.dispose(),_.mesh=null,t()))}f(m)}d.sort((m,v)=>m.priority-v.priority)}for(let m=0;m<d.length&&h<4;){let{tile:v,part:_}=d[m];_.mesh?d.splice(m,1):(!_.request&&performance.now()>=_.retry&&p(v,_,u),m++)}}}function Wy(i,e){let t=[];for(let s of[16,25,34]){let r=Math.round(s*1.4);for(let a=0;a<r;a++){let c=new Vs(new W(s,1.8,0),new W(s-2,26-s*.46,0),new W(s-7,1.8,0));t.push(new eo(c,10,.25,4).rotateY(a*2*Math.PI/r))}}let n=new wt(tt(t),new In({color:"#deefff",transparent:!0,opacity:.74,depthWrite:!1}));n.position.copy(e(106.82752125-492.038/110672.31794,-6.1836195-1256.34/110574)),i.add(n)}function qy(){let i=[],e=[-.5,1,-.5],t=[-.5,1,.5],n=[.5,1,.5],s=[.5,1,-.5],r=[-.26,1.34,0],a=[.26,1.34,0];for(let[l,o]of[[e,t],[t,n],[n,s],[s,e]]){let h=[l[0],0,l[2]],f=[o[0],0,o[2]];i.push(...l,...h,...f,...l,...f,...o)}i.push(...e,...t,...r,...t,...n,...a,...t,...a,...r,...n,...s,...a,...s,...e,...r,...s,...r,...a);let c=new nt;return c.setAttribute("position",new He(i,3)),c.computeVertexNormals(),c}function Xy(i,e,t,n){let s=e.island,r=s?i.land.filter(h=>Math.abs(h[0]-e.x)<4e3&&Math.abs(h[1]-e.y)<4e3):e.green,a=new Set,c=(h,f)=>Math.floor(h/7)*1e5+Math.floor(f/7),l=e.x+e.y>>>0,o=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;if(s)for(let h=0;h<e.blocks.length;h+=6){let f=e.x+e.blocks[h]/2,p=e.y+e.blocks[h+1]/2,d=Math.hypot(e.blocks[h+2],e.blocks[h+3])/8;for(let g=-d;g<d+7;g+=7)for(let u=-d;u<d+7;u+=7)a.add(c(f+g,p+u))}for(let h of r){let f=1/0,p=1/0,d=-1/0,g=-1/0;for(let b=0;b<h.length;b+=2)f=Math.min(f,h[b]),d=Math.max(d,h[b]),p=Math.min(p,h[b+1]),g=Math.max(g,h[b+1]);let u=Math.min(3200,(d-f)*(g-p)/(s?290:640));for(let b=0;b<u;b++){let m=f+o()*(d-f),v=p+o()*(g-p);if(s&&(m<e.bounds[0]||v<e.bounds[1]||m>e.bounds[2]||v>e.bounds[3]))continue;let _=c(m,v);!a.has(_)&&n(h,m,v)&&(t.push([m,v]),a.add(_))}}}function Fm(i,e,t,n,s,{surfaces:r,rail:a,inside:c,onDeck:l,lights:o,traffic:h,addPlaces:f,addWalks:p}){wm(e,n);let d=qy(),g=Bo(Kp()),u=new W,b=new et,m=[22,20,16,12,9,6,4.5,4.2,9];return vm(i.tiles,(v,_,x)=>{Sm(v);let E=[],S=[[],[],[],[]],{blocks:y,count:w,x:L,y:T}=v;for(let[Y,he]of v.roads){let A=Y<=4?0:Y<=6?1:Y-5;S[A].push({pts:he,w:m[Y]}),Y<5&&E.push({pts:he,cls:Y})}let M={level:()=>x.tier<3?1:0};r.lines(S[0],1.1,s.major,!1,_),r.lines(S[1],.9,s.minor,!1,_,M),r.lines(S[2],1.3,a,!1,_),r.lines(S[3],.65,s.river,!1,_),r.flat(v.green.map(Y=>[Y]),.3,s.park,_),r.flat(v.water.map(Y=>[Y]),.6,s.water,_),o(E,_);let P=h.addRoads(x.entry.id,E),C=v.places&&f(v.places),R=v.walks&&p(v.walks),F=()=>{P(),C?.(),R?.()},[k,U,O,z]=v.bounds,V=new Mt(new W(k,0,-z),new W(O,32,-U)).expandByScalar(40),X=s.variants[Math.abs(Math.floor(L/1e3)+Math.floor(T/1e3))%4];if(_.add(t,V,()=>{let Y=[];for(let[A,q]of v.roads)if(!(A<1||A>4))for(let Q=2;Q<q.length;Q+=2){let de=q[Q]-q[Q-2],_e=q[Q+1]-q[Q-1],ie=Math.hypot(de,_e),be=m[A]/2+3;for(let I=10;I<ie;I+=31)Y.push([q[Q-2]+(I*de-be*_e)/ie,q[Q-1]+(I*_e+be*de)/ie])}Xy(i,v,Y,c);let he=new Wt(X,s.tree,Y.length);return he.userData.trees=Y.filter(([A,q])=>!l(A,q)),he.position.set(L,0,-T),he.receiveShadow=!0,he},{level:Y=>x.tier===1&&!Y.eco?1:0,update(Y,he){Y.castShadow=he.height<6e3,Y.count=0;let A=Y.userData.trees;for(let q=0;q<A.length;q++){let[Q,de]=A[q];if(!he.visible(Q,10,-de,24,!1))continue;let _e=.8+q%7*.08;Y.setMatrixAt(Y.count++,b.makeScale(_e,_e,_e).setPosition(Q-L,0,T-de))}Fn(Y)}}),!w)return F;let ee=new Mt,re=Y=>y[Y+5]>140||y[Y+2]*y[Y+3]>7680||Y%24===0,Z=Y=>y[Y+5]>190||y[Y+2]*y[Y+3]>18e3,ue=0,we=0;for(let Y=0;Y<y.length;Y+=6){let he=L+y[Y]/2,A=-T-y[Y+1]/2,q=Math.hypot(y[Y+2],y[Y+3])/8;ee.expandByPoint(u.set(he-q,0,A-q)),ee.expandByPoint(u.set(he+q,y[Y+5]/10+4,A+q)),re(Y)&&ue++,Z(Y)&&we++}return _.add(n,ee,Y=>{let he=new Wt(d,g,Y===3?we:Y===2?ue:w);return he.position.set(L,0,-T),he.customDepthMaterial=h0,he.receiveShadow=!0,he.userData.mode=Y,he},{scaled:!0,level:()=>x.tier,update(Y,he){Y.castShadow=he.height<6e3;let A=he.contains(ee);if(!(Y.userData.full&&A)){Y.userData.full=A,Y.count=0;for(let q=0;q<y.length;q+=6){if(Y.userData.mode===3?!Z(q):Y.userData.mode===2&&!re(q))continue;let Q=y[q]/2,de=-y[q+1]/2,_e=y[q+5]/10,ie=y[q+2]/4,be=y[q+3]/4,I=y[q+4]/1e3;!A&&!he.visible(L+Q,_e/2,de-T,.5*Math.sqrt(ie*ie+be*be+_e*_e)+4)||(be>ie&&([ie,be]=[be,ie],I+=Math.PI/2),b.makeRotationY(I).scale(u.set(ie,_e,be)).setPosition(Q,0,de),Y.setMatrixAt(Y.count++,b))}Fn(Y)}}}),F})}var Nm={office:["Perkantoran","#8dd8ff"],station:["Stasiun","#ffd478"],busway:["Halte TransJakarta","#76def5"],mall:["Mal","#ffadcb"],apartments:["Apartemen dan rusun","#cfb7ff"],market:["Pasar","#ffbc83"],hotel:["Hotel","#a3eeee"],park:["Taman","#a3ed98"],culture:["Wisata dan budaya","#f8e6a1"],health:["Rumah sakit","#ff8d87"],campus:["Kampus","#aabbff"],transit:["Terminal dan dermaga","#ffc166"],landmark:["Kawasan dan ikon","#d6ef57"]};async function Um(){let i=await fetch("data/places.bin.gz");if(!i.ok)throw Error("Gagal memuat lokasi Jabodetabek");return new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).json()}function u0(i){let e=new Map;for(let t of i){let n=Math.floor(t.x/600)+","+Math.floor(t.z/600);e.has(n)||e.set(n,{box:new Mt,items:[]});let s=e.get(n);s.items.push(t),s.box.expandByPoint(t)}return[...e.values()]}var jy={"PGN Pusat":"office","Gedung DPR/MPR":"office","Stasiun Gambir":"station","Pasar Tanah Abang":"market","Pasar Senen":"market","Lapangan Banteng":"park","Taman Suropati \xB7 Menteng":"park","Gelora Bung Karno":"culture","Taman Mini":"culture",Ragunan:"culture",Monas:"culture"},Yy=new Set(["Jakarta","Kota Bogor","Kota Tangerang","Serpong","Depok","Kota Bekasi","Cibinong","Cikarang","Rangkasbitung","Pulau Pramuka","Pulau Sebira"]);function Ky(i,e,t){let n=[],s=new W,r=a=>a.replace(/ (Bank Syariah Indonesia|Bank Jakarta|Summarecon Mall|Headquarters|Indomaret|Mastercard|BCA|TUKU|VISA)$/,"");return(a,c,l)=>{let o=innerWidth,h=innerHeight,f=e.state.mode,p=[],d=[];if(c&&a.height<(f?6500:1700))for(let g of e.markers){if(!f&&l&&l!==(g.cars?"station":"busway"))continue;s.set(g.x,g.y,g.z).applyMatrix4(a.previous);let u=Math.round((1+s.x)*o/2),b=Math.round((1-s.y)*h/2);if(Math.abs(s.z)>1||u<12||u>o-12||b<92||b>h-(o<=980?142:96))continue;let m=Math.max(8,Math.min(o-258,u-125));b<(f?173:134)&&(m<320||m+250>o-180)||p.push({run:g,x:u,y:b,left:m,score:g===e.state.tracked?-1:s.x**2+s.y**2})}p.sort((g,u)=>g.score-u.score);for(let g of p){if(d.some(w=>Math.abs(w.left-g.left)<258&&Math.abs(w.y-g.y)<72))continue;let{run:u,x:b,y:m,left:v}=g,_=d.length;if(d.push(g),!n[_]){let w=document.createElement("div");w.className="vehicle-label",w.innerHTML="<div><b></b><span></span></div><div><time></time><span></span><strong></strong></div>",i.append(w),n.push(w)}let x=n[_],[E,S]=x.children;x.hidden=!1,x.style.transform="translate("+v+"px,"+(m-66)+"px)",x.style.setProperty("--pin",b-v+"px"),x.run!==u&&(x.run=u,x.dataset.tripId=u.id,x.dataset.routeId=u.route.id,x.style.setProperty("--route",u.route.color),E.firstChild.textContent=c0(u),E.lastChild.textContent=r(u.from)+" \u2192 "+r(u.to));let y=Math.round(u.speed)+" km/jam";if(S.lastChild.textContent!==y&&(S.lastChild.textContent=y),x.call!==u.call||x.stopped!==u.stopped){x.call=u.call,x.stopped=u.stopped;let w=u.stopped?u.call.depart:u.call.scheduledArrival;S.firstChild.textContent=(u.cars?"":"\u2248 ")+Lo(w+u.shift),S.children[1].textContent=(u.stopped?"Di ":"\u2192 ")+r(u.call.name)}if(d.length>=(f?12:5))break}for(let g=d.length;g<n.length;g++)n[g].hidden=!0;for(let[g,u]of t)u.hidden=d.some(b=>Math.abs(b.left+125-g.left)<130+g.width/2&&g.top>b.y-71&&g.top<b.y+24)}}function km(i,e,t,n,s,r){for(let[u,[b]]of Object.entries(Nm))n.add(new Option(b,u));let a=i.filter(([u])=>u!=="Stasiun Gambir").map(([u,b,m])=>({name:u,x:b.x,y:b.y,z:b.z,d:m,kind:jy[u]||"landmark",rank:0}));a.push(...r.labels);let c=new Set(u0(a));function l(u){let b=u0(u.filter(([m,,,v])=>v!=="station"||m==="Stasiun Jakarta Gudang").map(([m,v,_,x,E,S])=>({name:m,x:v,y:S,z:_,kind:x,rank:E})));for(let m of b)c.add(m);return()=>{for(let m of b)c.delete(m)}}l(e);let o=document.createElement("canvas").getContext("2d");o.font="600 11px system-ui";let h=new Map,f=Ky(t,r,h),p=new W,d=null;function g(u,b,m){let v=n.value,_=innerWidth,x=innerHeight,E=r.state.mode||r.state.route,S=[m,v,_,x,r.state.revision].join("/");if(!b&&S===d)return f(u,m,v);d=S;let y=[],w=u.height*Math.min(1,780/x),L=w<1250?3:w<2400?2:w<5500?1:0;if(m){for(let P of c)if(!(!u.tall.intersectsBox(P.box)&&!u.world.intersectsBox(P.box)))for(let C of P.items){if(E){if(!C.stop||!C.stop.routes.some(r.active))continue}else if((v?C.kind!==v:C.rank>L)||!v&&u.height>4e4&&!Yy.has(C.name)||u.height<=4e4&&C.name==="Jakarta")continue;if(p.set(C.x,C.y*(C.stop?1:u.scale),C.z).applyMatrix4(u.previous),Math.abs(p.z)>1||Math.abs(p.x)>1||Math.abs(p.y)>1)continue;let R=(p.x+1)*_/2,F=(1-p.y)*x/2;C.width??(C.width=Math.min(202,Math.ceil(o.measureText(C.name).width)+30));let k=C.width/2+5;R<k||R>_-k||F<28||F>x-15||F<(E?128:88)&&(R-k<315||R+k>_-195)||F>x-(_<=980?165:113)&&Math.abs(R-_/2)<k+(_<=980?205:395)||F>x-(_<=980?295:205)&&(R-k<180||R+k>_-78)||(C.left=R,C.top=F,C.score=C.rank*3+p.x**2+p.y**2,y.push(C))}}y.sort((P,C)=>P.score-C.score);let T=[],M=Math.min(36,Math.max(8,Math.floor(_*x/39e3)));for(let P of y){if(T.some(R=>Math.abs(R.left-P.left)<(R.width+P.width)/2+9&&Math.abs(R.top-P.top)<31))continue;T.push(P);let C=h.get(P);if(!C){C=document.createElement("button"),C.className="tag",P.stop&&(C.dataset.stopId=P.stop.id);let R=document.createElement("span");R.textContent=P.name,C.append(R);let[F,k]=Nm[P.kind];C.title=F+" \xB7 "+P.name,C.style.setProperty("--dot",P.stop?.routes[0].color||k),C.onclick=()=>s(P),h.set(P,C),t.append(C)}if(C.style.transform="translate(-50%,-100%) translate("+Math.round(P.left)+"px,"+Math.round(P.top)+"px)",T.length>=M)break}for(let[P,C]of h)T.includes(P)||(C.remove(),h.delete(P));f(u,m,v)}return Object.assign(g,{addPlaces:l})}var Bm=-3601.47,Om=4134.28,Hm=.0379,f0=Math.cos(Hm),d0=Math.sin(Hm),Oo=42.2;function zm(i,e,t,n,s){let r=i.getLength(),a=new Pe,c=new Pe;return{id:s,kind:"gbk",x:Bm,z:Om,y:e+1,base:e,count:t,speed:n,length:r,sample(l,o){let h=l/r%1;i.getPointAt(h,a),i.getPointAt((h+.4/r)%1,c),c.sub(a).normalize(),o.x=Bm+f0*a.x-d0*a.y,o.z=Om+d0*a.x+f0*a.y,o.dx=f0*c.x-d0*c.y,o.dz=d0*c.x+f0*c.y}}}function Gm(){let i=[];for(let e=0;e<5;e++){let t=140.6+e*1.9,n=168.3+e*2.3,s=new vs(0,0,t,n,0,2*Math.PI,!0);i.push(zm(s,1.53125,84-e*5,2.35+e*.31,9e4+e))}for(let e=0;e<4;e++){let t=36.5+(2*e+.5)*1.22,n=new Ws;n.moveTo(t,Oo),n.lineTo(t,-Oo),n.absarc(0,-Oo,t,0,-Math.PI,!0),n.lineTo(-t,Oo),n.absarc(0,Oo,t,Math.PI,0,!0),i.push(zm(n,1.65625,13,3.05+e*.28,90010+e))}return i}var Et=0,Ot=1,dt=2,xn=3,pt=4,ur=5,xt=6,fn=7,Ym=8,Li=9,rt=10,Nt=11,Zn=12,Ii=13,zo=14,Ho=15,Jy=16,hr=17,Go=18,Vo=19,Zy=20,vu=21,vi=22,m8=Object.freeze(["pelvis","spine","chest","neck","head","clavicle_L","upperArm_L","forearm_L","hand_L","clavicle_R","upperArm_R","forearm_R","hand_R","thigh_L","shin_L","foot_L","toe_L","thigh_R","shin_R","foot_R","toe_R","backpack"]),$y=new Int8Array([-1,0,1,2,3,2,5,6,7,2,9,10,11,0,13,14,15,0,17,18,19,2]),Nn=new Float32Array([0,.92,0,0,1.07,0,0,1.27,0,0,1.46,0,.004,1.56,0,0,1.415,-.075,0,1.405,-.195,0,1.15,-.21,0,.9,-.21,0,1.415,.075,0,1.405,.195,0,1.15,.21,0,.9,.21,0,.9,-.095,0,.48,-.095,0,.085,-.095,.115,.024,-.095,0,.9,.095,0,.48,.095,0,.085,.095,.115,.024,.095,-.145,1.22,0]),Du=0,qo=1,ca=2,_u=3,Vm=4,Qy=5,yu=6,Mu=7,e3=8,Su=9,t3=10,Km=11,Un=12,g8=Object.freeze(["idle","walk","jog","sprint","turn_L","turn_R","stair_up","stair_dn","sit","stumble","duck_cover","fall_prone"]);var Fu=1,n3=2,i3=3,Nu=4,s3=5,r3=6,a3=7,o3=8,g0=8,c3=Un+g0,aa=0,ar=1,Wm=2,l3=3,wu=4,qm=5,Eu=6,oa=7,Xm=8,Tu=9,Au=10,jo=11,Ru=12,Jm=13,h3=14,u3=15,Xo=16;var jm=Object.freeze([{id:0,key:"office",label:"Office Worker",baseArch:1,scaleX:1,scaleY:1.01,scaleZ:.98,speedMul:1.02,prop:"briefcase",colors:["#f3f4f6","#dbeafe","#e2e8f0","#7c4a2d","#1e3a5f","#4b5563"]},{id:1,key:"executive",label:"Executive",baseArch:1,scaleX:1.04,scaleY:1.05,scaleZ:1.04,speedMul:1,prop:"briefcase",colors:["#182234","#262b33","#1f2937","#2c2520"]},{id:2,key:"ojol",label:"Ojol Driver",baseArch:7,scaleX:1.02,scaleY:1,scaleZ:1.02,speedMul:1.14,prop:"gofood_bag",colors:["#00aa13","#009e3d","#0b7a2c"]},{id:3,key:"pkl",label:"PKL Vendor",baseArch:7,scaleX:1.02,scaleY:.98,scaleZ:1.04,speedMul:.92,prop:"tray",colors:["#b91c1c","#d97706","#1d4ed8","#374151","#0f766e"]},{id:4,key:"satpam",label:"Satpam Security",baseArch:8,scaleX:1.06,scaleY:1.04,scaleZ:1.06,speedMul:.95,prop:"none",colors:["#f1efe6","#e6dfc8","#d7e3f4"]},{id:5,key:"courier",label:"Courier",baseArch:7,scaleX:1,scaleY:1,scaleZ:1,speedMul:1.16,prop:"parcel",colors:["#ea580c","#dc2626","#1d4ed8","#f59e0b"]},{id:6,key:"waiter",label:"Waiter / Barista",baseArch:8,scaleX:.96,scaleY:.99,scaleZ:.95,speedMul:1.06,prop:"tray",colors:["#b91c1c","#14532d","#1f2937","#f8fafc"]},{id:7,key:"student",label:"Student",baseArch:2,scaleX:.91,scaleY:.93,scaleZ:.9,speedMul:1.08,prop:"none",colors:["#f8fafc","#f1f5f9"]},{id:8,key:"cleaner",label:"Cleaning Service",baseArch:8,scaleX:.98,scaleY:.97,scaleZ:.98,speedMul:.92,prop:"broom",colors:["#0284c7","#0d9488","#2563eb"]},{id:9,key:"construction",label:"Construction Worker",baseArch:8,scaleX:1.06,scaleY:1.02,scaleZ:1.06,speedMul:.96,prop:"parcel",colors:["#facc15","#f97316","#84cc16"]},{id:10,key:"parking",label:"Parking Attendant",baseArch:8,scaleX:1.02,scaleY:.99,scaleZ:1.02,speedMul:.94,prop:"none",colors:["#f97316","#eab308","#22c55e"]},{id:11,key:"jogger",label:"Jogger",baseArch:5,scaleX:.96,scaleY:1.02,scaleZ:.95,speedMul:1.45,prop:"none",colors:["#ef4444","#2563eb","#10b981","#f59e0b","#06b6d4","#ec4899"]},{id:12,key:"cyclist",label:"Cyclist",baseArch:5,scaleX:.98,scaleY:1.02,scaleZ:.97,speedMul:1.25,prop:"none",colors:["#eab308","#ef4444","#0ea5e9","#10b981"]},{id:13,key:"resident",label:"Resident",baseArch:4,scaleX:1,scaleY:.99,scaleZ:1.01,speedMul:.96,prop:"shopping",colors:["#9f1239","#0f766e","#b45309","#4338ca","#e5e7eb","#d97706"]},{id:14,key:"child",label:"Child / Youth",baseArch:4,scaleX:.78,scaleY:.74,scaleZ:.78,speedMul:1.08,prop:"none",colors:["#f43f5e","#38bdf8","#fbbf24","#34d399","#a78bfa"]},{id:15,key:"elder",label:"Senior Resident",baseArch:4,scaleX:.95,scaleY:.91,scaleZ:.97,speedMul:.74,prop:"none",colors:["#e7e5e4","#d6cfc2","#78350f","#475569","#57534e"]},{id:16,key:"tourist",label:"Tourist / Guest",baseArch:3,scaleX:1.03,scaleY:1.05,scaleZ:1.01,speedMul:.92,prop:"suitcase",colors:["#f97316","#06b6d4","#f43f5e","#facc15","#ffffff"]},{id:17,key:"musician",label:"Street Musician",baseArch:6,scaleX:.98,scaleY:1,scaleZ:.98,speedMul:.9,prop:"guitar",colors:["#334155","#7f1d1d","#1e293b","#713f12"]}]);var or=256,Wo=128,As=32,Zm=24,Iu=120,ns=new Float32Array([0,1.36,1.92,2.6,.5,.5,.96,.96,0,.8,0,0]),b8=new Float32Array([3.2,1.05,.74,.58,.76,.76,.96,.92,4,.82,1.45,.8]),f3=new Uint8Array([1,1,1,1,1,1,1,1,1,1,1,0]),x8=new Float32Array([1,2.8,3,.92,2.2,1.15,3.2,2.4,2]),cr=new Float32Array([1,.5,.36,.28,.5,.5,.5,.5,1,.48,1,1]);var p0=Math.PI*2,lr=.42,sa=.395,fr=.085;function Rs(i,e,t){return i<e?e:i>t?t:i}function m0(i,e,t){let n=Rs((i-e)/(t-e||1e-6),0,1);return n*n*(3-2*n)}function Cs(i,e=0){let t=Math.imul((i*10007|0)^(e|0),668265261)>>>0;return t^=t>>>15,t=Math.imul(t,2246822507)>>>0,t^=t>>>13,(t>>>0)/4294967296}function d3(i,e,t){let n=i[0],s=i[1],r=i[2],a=i[3],c=e[0],l=e[1],o=e[2],h=e[3];return t[0]=a*c+n*h+s*o-r*l,t[1]=a*l-n*o+s*h+r*c,t[2]=a*o+n*l-s*c+r*h,t[3]=a*h-n*c-s*l-r*o,t}function $m(i,e,t,n){let s=Math.cos(i*.5),r=Math.sin(i*.5),a=Math.cos(e*.5),c=Math.sin(e*.5),l=Math.cos(t*.5),o=Math.sin(t*.5),h=r*a*l+s*c*o,f=s*c*l-r*a*o,p=s*a*o-r*c*l,d=s*a*l+r*c*o,g=1/(Math.hypot(h,f,p,d)||1);return n[0]=h*g,n[1]=f*g,n[2]=p*g,n[3]=d*g,n}function Lu(i,e,t,n,s){let r=i[0],a=i[1],c=i[2],l=i[3],o=2*(a*n-c*t),h=2*(c*e-r*n),f=2*(r*t-a*e);return s[0]=e+l*o+(a*f-c*h),s[1]=t+l*h+(c*o-r*f),s[2]=n+l*f+(r*h-a*o),s}function p3(i,e,t,n,s,r){let a=1/(Math.hypot(i[0],i[1],i[2],i[3])||1),c=i[0]*a,l=i[1]*a,o=i[2]*a,h=i[3]*a;s[0]=c,s[1]=l,s[2]=o,s[3]=h,r[0]=.5*(e*h+t*o-n*l),r[1]=.5*(-e*o+t*h+n*c),r[2]=.5*(e*l-t*c+n*h),r[3]=.5*(-e*c-t*l-n*o)}function ra(i,e,t,n,s){let r=t-i,a=n-e,c=lr+sa-.002,l=Rs(Math.hypot(r,a),.14,c),o=Math.atan2(r,-a),h=Rs((lr*lr+l*l-sa*sa)/(2*lr*l),-1,1),f=Rs((lr*lr+sa*sa-l*l)/(2*lr*sa),-1,1),p=Math.acos(h),d=Math.acos(f);return s[0]=o+p,s[1]=-(Math.PI-d),s}function Qm(){let i=[],e=[],t=[],n=[],s=[],r=[],a=[],c=(d,g,u,b,m,v,_,x,E)=>{let S=i.length/3;i.push(d,g,u);let y=Math.hypot(b,m,v)||1;return e.push(b/y,m/y,v/y),t.push(_[0],_[1],_[2]),n.push(x,x),s.push(1,0),r.push(E),S},l=(d,g)=>{let u=[];for(let S=0;S<d.length;S++){let y=d[S],w=i.length/3;u.push(w);for(let L=0;L<g;L++){let T=L/g*p0,M=Math.cos(T),P=Math.sin(T);c(y.cx+y.rx*M,y.y,y.cz+y.rz*P,M/Math.max(.02,y.rx),y.ny||0,P/Math.max(.02,y.rz),y.rgb,y.b0,y.pCode)}}for(let S=0;S<d.length-1;S++){let y=u[S],w=u[S+1];for(let L=0;L<g;L++){let T=(L+1)%g,M=y+L,P=y+T,C=w+T,R=w+L;a.push(M,R,P,P,R,C)}}let b=d[0],m=c(b.cx,b.y,b.cz,0,-1,0,b.rgb,b.b0,b.pCode),v=u[0];for(let S=0;S<g;S++)a.push(m,v+S,v+(S+1)%g);let _=d[d.length-1],x=c(_.cx,_.y,_.cz,0,1,0,_.rgb,_.b0,_.pCode),E=u[d.length-1];for(let S=0;S<g;S++)a.push(x,E+(S+1)%g,E+S)},o=[.64,.46,.34],h=[1,1,1],f=[.09,.07,.06];l([{y:.88,cx:0,cz:0,rx:.098,rz:.145,rgb:h,b0:dt,pCode:1,ny:-.25},{y:1.24,cx:.008,cz:0,rx:.12,rz:.178,rgb:h,b0:dt,pCode:1},{y:1.45,cx:.002,cz:0,rx:.088,rz:.165,rgb:h,b0:dt,pCode:1,ny:.35}],5),l([{y:1.48,cx:.006,cz:0,rx:.052,rz:.052,rgb:o,b0:pt,pCode:0,ny:-.45},{y:1.63,cx:.012,cz:0,rx:.094,rz:.086,rgb:o,b0:pt,pCode:0},{y:1.74,cx:.002,cz:0,rx:.054,rz:.05,rgb:o,b0:pt,pCode:0,ny:.7}],5),l([{y:1.6,cx:-.014,cz:0,rx:.102,rz:.096,rgb:f,b0:pt,pCode:3},{y:1.755,cx:-.004,cz:0,rx:.058,rz:.054,rgb:f,b0:pt,pCode:3,ny:.8}],5);for(let[d,g]of[[-1,xt],[1,rt]]){let u=.212*d;l([{y:.86,cx:.006,cz:u,rx:.036,rz:.034,rgb:h,b0:g,pCode:1},{y:1.41,cx:0,cz:.195*d,rx:.052,rz:.05,rgb:h,b0:g,pCode:1,ny:.3}],4)}l([{y:.78,cx:0,cz:0,rx:.09,rz:.136,rgb:h,b0:Et,pCode:2},{y:.96,cx:0,cz:0,rx:.104,rz:.152,rgb:h,b0:Et,pCode:2}],5);for(let[d,g]of[[-1,Ii],[1,hr]]){let u=.095*d;l([{y:0,cx:.025,cz:u,rx:.056,rz:.048,rgb:h,b0:g,pCode:2},{y:.48,cx:.002,cz:u,rx:.062,rz:.058,rgb:h,b0:g,pCode:2},{y:.88,cx:0,cz:u,rx:.076,rz:.072,rgb:h,b0:g,pCode:2}],4)}let p=new nt;return p.setAttribute("position",new $e(new Float32Array(i),3)),p.setAttribute("normal",new $e(new Float32Array(e),3)),p.setAttribute("color",new $e(new Float32Array(t),3)),p.setAttribute("aSkinIdx",new $e(new Float32Array(n),2)),p.setAttribute("aSkinWgt",new $e(new Float32Array(s),2)),p.setAttribute("aPaint",new $e(new Float32Array(r),1)),p.setIndex(new $e(new Uint16Array(a),1)),p.computeBoundingSphere(),p}function e1(i,e=null){let t=new Kn(1,1);t.rotateX(-Math.PI*.5);let n=64,s=new Uint8Array(n*n*4);for(let l=0;l<n;l++)for(let o=0;o<n;o++){let h=(o+.5)/n*2-1,f=(l+.5)/n*2-1,p=h*h+f*f,d=p>=1?0:Math.pow(1-p,1.85),g=(l*n+o)*4;s[g]=10,s[g+1]=14,s[g+2]=22,s[g+3]=Math.round(d*175)}let r=new hn(s,n,n,Zt);r.minFilter=Ft,r.magFilter=Ft,r.generateMipmaps=!1,r.flipY=!1,r.colorSpace=Hn,r.needsUpdate=!0;let a=new In({map:r,transparent:!0,opacity:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,clippingPlanes:e}),c=new Wt(t,a,i);return c.name="pedContactShadows",c.instanceMatrix.setUsage(xi),c.castShadow=!1,c.receiveShadow=!1,c.frustumCulled=!1,c.renderOrder=2,c.layers.set(1),c.count=0,{mesh:c,mat:a,geo:t,tex:r,dispose(){t.dispose(),a.dispose(),r.dispose()}}}function m3(i){let e=i>>>0^2654435769;return e=Math.imul(e^e>>>16,2246822507)>>>0,e=Math.imul(e^e>>>13,3266489909)>>>0,(e^e>>>16)>>>0&16777215}function t1(i=.45,e=.5,t=0){let n=Rs(Math.round(i*15),0,15),s=Rs(Math.round(e*15),0,15);return(n<<4|s)+Rs(t,0,1)*.99}function g3({styleId:i=0,patternId:e=0,headgearId:t=0,bottomStyle:n=0,sleeveHem:s=0,accMask:r=0,ageBand:a=2,mesoAutoPhase:c=!1}={}){return i&31|(e&7)<<5|(t&7)<<8|(n&7)<<11|(s&7)<<14|(r&7)<<17|(a&3)<<20|(c?1:0)<<22}function Cu(i,e,t,n){i=(i%1+1)%1;let s=t<.5?t*(1+e):t+e-t*e,r=2*t-s,a=c=>{let l=c<0?c+1:c>1?c-1:c;return l<1/6?r+(s-r)*6*l:l<1/2?s:l<2/3?r+(s-r)*(2/3-l)*6:r};return n[0]=a(i+1/3),n[1]=a(i),n[2]=a(i-1/3),n}function Uu(i,e=0,t=0,n=.4,s=!1,r=!1){let a=m3(i),c=(a&255)/255,l=(a>>>8&255)/255,o=(a>>>16&255)/255,h=Cs(i,31337),f=Cs(i,54121),p=t===Wm||t===wu||t===Eu||t===oa||t===Tu||t===Au||t===Xm,d=2;t===h3?d=0:t===u3?d=3:t===oa||c<.2?d=1:c>.88&&!p&&(d=3);let g=d===0?.06+l*.14:d===1?.22+l*.16:d===3?.76+l*.24:.36+l*.4,u=Rs(.18+(o+h)*.42+(d===3?.08:0),.05,.96),b=d===0?.7+h*.15:d===1?.89+h*.12:d===3?.88+h*.1:.91+h*.19,m=(.87+u*.28)*(d===0?.88:1),v=d===0?.82+f*.16:d===3?.7+f*.18:d===1?1.02+f*.18:.92+f*.22,_=0;t===ar?_=f<.72?4:5:t===aa?_=s?f<.56?1:5:f<.34?5:f<.52?4:f<.66?2:f<.78?1:f<.88?7:0:t===Eu||t===l3||t===Tu||t===Au?_=6:p||(_=s&&f<.34||f<.16?1:f<.36?7:f<.54?2:f<.68?3:f<.8?4:0);let x=l<.48?0:1;t===Wm||t===Ru?x=5:t===Tu?x=6:t===wu||t===Eu||t===qm||t===Au?x=4:d===3&&o<.56?x=h<.55?7:3:o<.32?x=2:s&&o<.48||o<.38?x=3:o>.82&&(x=4);let E=h<.32?0:h<.64?1:2;t===oa?E=7:t===jo||t===Ru?E=6:t===Xo||d===0&&f<.55?E=3:!p&&x===2?E=f<.52?5:f<.78?4:0:!p&&x===1&&h>.62&&t!==ar&&(E=f<.55?4:5);let S=0;x===2||t===ar||t===wu||_===7||_===2?S=0:t===jo||t===Ru||t===Xo?S=2:S=f<.36?0:f<.64?1:2;let y=t===oa||t===aa||t===qm||h>.64?1:0,w=t===ar||t===Xo||n>.45&&l>.74||d===3&&l>.5?2:0,L=t===aa||t===ar||t===Xm?4:0,T=y|w|L,M=[.7,.7,.7];if(p){let P=jm[t]||jm[0],C=P.colors[a%P.colors.length];M[0]=(C>>16&255)/255,M[1]=(C>>8&255)/255,M[2]=(C&255)/255}else if(s&&_===1){let P=c<.35?.06+l*.06:c<.6?.58+l*.08:c<.8?.96+l*.06:.38+l*.1;Cu(P,.36+o*.34,.26+h*.28,M)}else if(t===aa||t===ar){let P=c<.45?.56+l*.08:c<.75?.08+l*.12:l,C=o<.45?.04+h*.14:.18+h*.28,R=t===ar?.14+f*.2:.46+f*.44;Cu(P,C,R,M)}else{let P=.22+o*(.52-n*.14),C=.26+h*.56;Cu(c,P,C,M)}return{seed24:a,ageBand:d,ageNorm:g,buildNorm:u,scaleX:m,scaleY:b,scaleZ:m*(.95+f*.1),speedMul:v,rgb:M,traitWord:g3({styleId:t,patternId:_,headgearId:x,bottomStyle:E,sleeveHem:S,accMask:T,ageBand:d,mesoAutoPhase:r})}}var b3=(()=>{let i=new Float32Array(g0*vi),e=(t,n,s)=>{i[t*vi+n]=s};e(0,Ot,.15),e(0,dt,.28),e(0,xn,.85),e(0,pt,.95),e(0,ur,.25),e(0,xt,.38),e(0,fn,.55),e(0,Ym,.6),e(0,Li,.88),e(0,rt,1),e(0,Nt,1),e(0,Zn,1),e(1,Ot,.1),e(1,dt,.2),e(1,xn,.22),e(1,pt,.22),e(1,Li,.9),e(1,rt,1),e(1,Nt,1),e(1,Zn,1),e(2,Ot,.18),e(2,dt,.32),e(2,xn,.65),e(2,pt,.72),e(2,Li,.95),e(2,rt,1),e(2,Nt,1),e(2,Zn,1),e(3,Ot,.25),e(3,dt,.42),e(3,xn,.8),e(3,pt,.88);for(let t=ur;t<=Zn;t++)e(3,t,.95);e(4,Ot,.22),e(4,dt,.36),e(4,xn,.55),e(4,pt,.65),e(4,Li,.92),e(4,rt,1),e(4,Nt,1),e(4,Zn,1),e(5,Ot,.28),e(5,dt,.45),e(5,xn,.78),e(5,pt,.85);for(let t=ur;t<=Zn;t++)e(5,t,.96);e(6,Ot,.16),e(6,dt,.3),e(6,xn,.35),e(6,pt,.35);for(let t=ur;t<=Zn;t++)e(6,t,.98);e(7,Ot,.24),e(7,dt,.42),e(7,xn,.7),e(7,pt,.75);for(let t=ur;t<=Zn;t++)e(7,t,.96);return i})();function x3(i,e,t,n,s,r){let a=.5*e*t;if(i<=t){let c=i/t,l=a-e*i,o=Math.max(0,1-c*4.5)*.2,h=Math.max(0,(c-.72)/.28),f=fr+s*(1-c)+h*h*.035,p=o-h*.34,d=h*.34;r[0]=l,r[1]=f,r[2]=p,r[3]=d}else{let c=(i-t)/(1-t),l=c*c*c*(10+c*(-15+6*c)),o=-a+2*a*l,h=Math.sin(c*Math.PI),f=fr+n*(h*h*.65+h*.35)+s*l,p=-.24*(1-c)+.16*m0(c,.55,.98),d=.08*(1-c);r[0]=o,r[1]=f,r[2]=p,r[3]=d}return r}function v3(i,e,t,n,s,r){t.fill(0),n[0]=0,n[1]=0,n[2]=0;let a=(e%1+1)%1,c=a*p0,l=(o,h,f,p,d,g)=>{let u=t[Et*3+0],b=t[Et*3+1],m=t[Et*3+2],v=[0,0,0,1],_=[0,0,0];$m(u,b,m,v);let x=Nn[Et*3+1];for(let E=0;E<2;E++){let S=(a+E*.5)%1;x3(S,o,h,f,p,r);let y=E===0?Ii:hr,w=E===0?zo:Go,L=E===0?Ho:Vo,T=E===0?Jy:Zy,M=E===0?-1:1,P=Nn[y*3+0]-Nn[Et*3+0],C=Nn[y*3+1]-x,R=Nn[y*3+2]-Nn[Et*3+2];Lu(v,P,C,R,_);let F=n[0]+_[0]+d,k=x+n[1]+_[1];ra(F,k,r[0],r[1],s),t[y*3+0]=-u+g*M,t[y*3+1]=-b,t[y*3+2]=s[0]-m,t[w*3+2]=s[1],t[L*3+2]=r[2]-(s[0]+s[1]),t[T*3+2]=r[3]}};if(i===Du){let o=Math.sin(c),h=Math.sin(c*2);n[1]=-.014+h*.004,n[2]=o*.018,t[Et*3+0]=o*.025,t[Ot*3+0]=-o*.022,t[Ot*3+2]=-.02+h*.012,t[dt*3+2]=-.015+h*.014,t[xn*3+1]=Math.sin(c)*.08,t[pt*3+1]=Math.sin(c+.4)*.14,t[pt*3+2]=-.02+Math.sin(c*2)*.02,t[xt*3+0]=.08,t[xt*3+2]=.04+Math.sin(c)*.03,t[fn*3+2]=.18+h*.03,t[rt*3+0]=-.08,t[rt*3+2]=.04-Math.sin(c)*.03,t[Nt*3+2]=.2-h*.03;let f=Nn[Ii*3+1]+n[1];ra(0,f,.015,fr,s),t[Ii*3+2]=s[0],t[zo*3+2]=s[1],t[Ho*3+2]=-(s[0]+s[1]),ra(0,f,-.015,fr,s),t[hr*3+2]=s[0],t[Go*3+2]=s[1],t[Vo*3+2]=-(s[0]+s[1])}else if(i===qo){let o=Math.sin(c*2);n[1]=-.062+.026*(.5-.5*Math.cos(c*2)),n[2]=Math.sin(c)*.022;let h=Math.cos(c)*.085;t[Et*3+0]=Math.sin(c)*.04,t[Et*3+1]=h,t[Et*3+2]=-.04,t[Ot*3+1]=-h*.85,t[dt*3+1]=-h*.85,t[dt*3+2]=-.035,t[xn*3+1]=h*.65,t[pt*3+2]=.045;let f=Math.cos(c);t[ur*3+1]=-f*.06,t[xt*3+0]=.06,t[xt*3+2]=-.42*f+.04,t[fn*3+2]=.22+Math.max(0,-f)*.36,t[Li*3+1]=f*.06,t[rt*3+0]=-.06,t[rt*3+2]=.42*f+.04,t[Nt*3+2]=.22+Math.max(0,f)*.36,t[vu*3+2]=o*.035,l(ns[qo],cr[qo],.095,0,0,.01)}else if(i===ca){let o=-Math.cos((a*2-.18)*p0);n[1]=-.072+.044*(.5+.5*o),n[2]=Math.sin(c)*.018;let h=Math.cos(c)*.11;t[Et*3+1]=h,t[Et*3+2]=-.1,t[Ot*3+1]=-h*.9,t[dt*3+1]=-h*.9,t[dt*3+2]=-.08,t[pt*3+2]=.14;let f=Math.cos(c);t[xt*3+0]=.1,t[xt*3+2]=-.72*f-.06,t[fn*3+2]=1.28+Math.max(0,-f)*.25,t[rt*3+0]=-.1,t[rt*3+2]=.72*f-.06,t[Nt*3+2]=1.28+Math.max(0,f)*.25,t[vu*3+2]=o*.06,l(ns[ca],cr[ca],.2,0,0,.015)}else if(i===_u){let o=-Math.cos((a*2-.14)*p0);n[1]=-.088+.055*(.5+.5*o);let h=Math.cos(c)*.15;t[Et*3+1]=h,t[Et*3+2]=-.18,t[Ot*3+1]=-h,t[dt*3+1]=-h,t[dt*3+2]=-.14,t[pt*3+2]=.24;let f=Math.cos(c);t[xt*3+0]=.14,t[xt*3+2]=-1.05*f,t[fn*3+2]=1.48,t[rt*3+0]=-.14,t[rt*3+2]=1.05*f,t[Nt*3+2]=1.48,t[vu*3+2]=o*.09,l(ns[_u],cr[_u],.29,0,0,.02)}else if(i===Vm||i===Qy){let o=i===Vm?1:-1;n[1]=-.042+.018*Math.abs(Math.sin(c)),t[Et*3+0]=-o*.07,t[Et*3+1]=o*.08*Math.sin(c),t[Ot*3+1]=o*.14,t[dt*3+1]=o*.18,t[xn*3+1]=o*.16,t[pt*3+1]=o*.22;let h=Math.cos(c);t[xt*3+0]=.12,t[xt*3+2]=-.22*h,t[fn*3+2]=.34,t[rt*3+0]=-.12,t[rt*3+2]=.22*h,t[Nt*3+2]=.34,l(ns[i],cr[i],.075,0,0,.03)}else if(i===yu){n[1]=-.085+.032*(.5-.5*Math.cos(c*2)),t[Et*3+1]=Math.cos(c)*.09,t[Et*3+2]=-.14,t[Ot*3+2]=-.1,t[dt*3+2]=-.08,t[dt*3+1]=-Math.cos(c)*.1,t[pt*3+2]=.22;let o=Math.cos(c);t[xt*3+0]=.08,t[xt*3+2]=-.48*o+.12,t[fn*3+2]=.65+Math.max(0,-o)*.35,t[rt*3+0]=-.08,t[rt*3+2]=.48*o+.12,t[Nt*3+2]=.65+Math.max(0,o)*.35,l(ns[yu],cr[yu],.24,.03,0,.015)}else if(i===Mu){n[1]=-.095+.025*(.5-.5*Math.cos(c*2)),t[Et*3+1]=Math.cos(c)*.07,t[Et*3+2]=.05,t[Ot*3+2]=.04,t[dt*3+2]=-.02,t[pt*3+2]=-.18;let o=Math.cos(c);t[xt*3+0]=.14,t[xt*3+2]=-.26*o,t[fn*3+2]=.42,t[rt*3+0]=-.14,t[rt*3+2]=.26*o,t[Nt*3+2]=.42,l(ns[Mu],cr[Mu],.13,0,-.02,.015)}else if(i===e3){let o=Math.sin(c);n[0]=-.06,n[1]=-.365+o*.004,t[Et*3+2]=.06,t[Ot*3+2]=-.08+o*.012,t[dt*3+2]=-.04,t[pt*3+1]=Math.sin(c)*.18;let h=n[0],f=Nn[Ii*3+1]+n[1];ra(h,f,.34,fr,s);for(let[p,d,g]of[[Ii,zo,Ho],[hr,Go,Vo]])t[p*3+2]=s[0]-t[Et*3+2],t[d*3+2]=s[1],t[g*3+2]=-(s[0]+s[1]);t[xt*3+0]=.06,t[xt*3+2]=.34,t[fn*3+2]=.96+o*.03,t[rt*3+0]=-.06,t[rt*3+2]=.34,t[Nt*3+2]=.96-o*.03}else if(i===Su){let o=Math.sin(c),h=Math.cos(c*2);n[1]=-.11+.035*Math.abs(o),n[2]=o*.095,t[Et*3+0]=o*.18,t[Et*3+2]=.16+h*.12,t[Ot*3+0]=o*.14,t[Ot*3+2]=-.22+o*.12,t[dt*3+1]=o*.24,t[pt*3+2]=-.18,t[xt*3+0]=.75+o*.25,t[xt*3+2]=.55+h*.35,t[fn*3+2]=.55,t[rt*3+0]=-.75+o*.25,t[rt*3+2]=.45-h*.35,t[Nt*3+2]=.6,l(ns[Su],cr[Su],.14,0,-.04,.09)}else if(i===t3){let o=Math.sin(c*3)*.022;n[0]=-.05,n[1]=-.45+o*.35,t[Et*3+2]=-.22,t[Ot*3+2]=-.34,t[dt*3+2]=-.3,t[xn*3+2]=-.24,t[pt*3+2]=-.22+o,t[ur*3+0]=-.25,t[xt*3+0]=.52,t[xt*3+2]=2.15+o,t[fn*3+0]=-.45,t[fn*3+2]=1.65,t[Li*3+0]=.25,t[rt*3+0]=-.52,t[rt*3+2]=2.15-o,t[Nt*3+0]=.45,t[Nt*3+2]=1.65;let h=Nn[Ii*3+1]+n[1];ra(-.08,h,.14,fr,s),t[Ii*3+2]=s[0]-t[Et*3+2],t[zo*3+2]=s[1],t[Ho*3+2]=-(s[0]+s[1]),ra(-.08,h,-.06,fr,s),t[hr*3+2]=s[0]-t[Et*3+2],t[Go*3+2]=s[1],t[Vo*3+2]=-(s[0]+s[1])}else if(i===Km){let o=m0(e,0,.88),h=Math.sin(m0(e,.72,1)*Math.PI)*.025;n[0]=.24*o,n[1]=-.785*o+h,t[Et*3+2]=-1.53*o,t[Et*3+0]=.14*o,t[Ot*3+2]=.04*o,t[dt*3+2]=.03*o,t[pt*3+1]=.55*o,t[pt*3+2]=.14*o,t[xt*3+0]=.48*o,t[xt*3+2]=1.85*o,t[fn*3+2]=.52*o,t[rt*3+0]=-.62*o,t[rt*3+2]=1.25*o,t[Nt*3+2]=.78*o,t[Ii*3+0]=.08*o,t[Ii*3+2]=.08*o,t[zo*3+2]=-.22*o,t[Ho*3+2]=-.45*o,t[hr*3+0]=-.12*o,t[hr*3+2]=-.05*o,t[Go*3+2]=-.14*o,t[Vo*3+2]=-.42*o}else if(i===Un+Fu-1){let o=Math.sin(c*2)*.04;t[Ot*3+2]=-.04,t[dt*3+2]=-.04,t[xn*3+2]=-.2,t[pt*3+2]=-.26+o*.4,t[Li*3+1]=.12,t[rt*3+0]=.22,t[rt*3+2]=.52,t[Nt*3+0]=.18,t[Nt*3+2]=1.45+o,t[Zn*3+2]=.18,t[xt*3+0]=-.14,t[xt*3+2]=.32,t[fn*3+2]=1.08}else if(i===Un+n3-1){let o=Math.sin(c)*.025;t[dt*3+2]=-.04,t[pt*3+2]=-.05,t[Li*3+0]=-.08,t[rt*3+0]=-.06,t[rt*3+2]=.88+o,t[Nt*3+2]=1.65-o,t[Zn*3+2]=-.25}else if(i===Un+i3-1){let o=Math.sin(c*2);t[dt*3+1]=-.1,t[xn*3+1]=-.15,t[pt*3+1]=-.2+o*.05,t[pt*3+2]=.08,t[Li*3+0]=-.18,t[rt*3+0]=.22+o*.24,t[rt*3+2]=2.55+o*.14,t[Nt*3+0]=o*.2,t[Nt*3+2]=.34+o*.14}else if(i===Un+Nu-1){let o=Math.sin(c*2),h=Math.cos(c*2+.7);t[dt*3+1]=o*.08,t[xn*3+2]=h*.07,t[pt*3+1]=o*.16,t[pt*3+2]=h*.1,t[xt*3+0]=.14+o*.08,t[xt*3+2]=.34+o*.22,t[fn*3+2]=.96+h*.3,t[rt*3+0]=-.14+h*.08,t[rt*3+2]=.38-o*.22,t[Nt*3+2]=1.02-h*.3}else if(i===Un+s3-1){let o=Math.sin(m0(a,.08,.92)*Math.PI);t[Ot*3+2]=-.09*o,t[dt*3+1]=-.12*o,t[dt*3+2]=-.08*o,t[pt*3+2]=-.22*o,t[Li*3+1]=.14*o,t[rt*3+0]=-.06,t[rt*3+2]=.95*o+.08,t[Nt*3+2]=.42*o+.22,t[Zn*3+2]=-.28*o}else if(i===Un+r3-1){let o=Math.max(0,Math.sin(c)),h=o*o,f=Math.sin(c*2+.6);t[Ot*3+2]=-.09-h*.05,t[dt*3+2]=-.07,t[xn*3+1]=f*.1,t[pt*3+1]=f*.14,t[pt*3+2]=-.14+h*.1,t[xt*3+0]=-.1,t[xt*3+2]=.48+f*.06,t[fn*3+2]=.92+f*.08,t[rt*3+0]=.14,t[rt*3+2]=.54+h*.44,t[Nt*3+2]=1.05+h*.72,t[Zn*3+2]=-.18+h*.24}else if(i===Un+a3-1){let o=Math.sin(c*2)*.03;t[Ot*3+2]=.03,t[dt*3+2]=.02,t[pt*3+2]=-.04,t[xt*3+0]=.1,t[xt*3+2]=.4+o,t[fn*3+2]=1.34-o,t[Ym*3+2]=-.18,t[rt*3+0]=-.1,t[rt*3+2]=.4-o,t[Nt*3+2]=1.34+o,t[Zn*3+2]=-.18}else if(i===Un+o3-1){let o=Math.sin(c*2),h=Math.cos(c);t[dt*3+1]=h*.14,t[xn*3+1]=h*.18,t[pt*3+1]=h*.22,t[xt*3+0]=.12,t[xt*3+2]=.28+o*.18,t[fn*3+2]=.76+o*.24,t[rt*3+0]=-.18+o*.12,t[rt*3+2]=1.25+o*.36,t[Nt*3+2]=.65-o*.22}}function _3(i={}){let e=new Uint16Array(or*Wo*4),t=i.keepFloatCopy?new Float32Array(or*Wo*4):null,n=Ua.toHalfFloat,s=n(0),r=n(1);for(let _=0;_<Wo;_++)for(let x=0;x<or;x++){let E=(_*or+x)*4,S=(x&1)===0&&_<Iu;e[E]=s,e[E+1]=s,e[E+2]=s,e[E+3]=S?r:s,t&&(t[E+3]=S?1:0)}let a=new Float32Array(vi*3),c=new Float32Array(3),l=new Float32Array(2),o=new Float32Array(4),h=Array.from({length:vi},()=>new Float32Array(4)),f=new Float32Array(vi*3),p=Array.from({length:vi},()=>new Float32Array(4)),d=new Float32Array(4),g=new Float32Array(3),u=new Float32Array(4),b=new Float32Array(4),m=(_,x,E,S,y,w)=>{let L=(x*or+_)*4;e[L]=n(E),e[L+1]=n(S),e[L+2]=n(y),e[L+3]=n(w),t&&(t[L]=E,t[L+1]=S,t[L+2]=y,t[L+3]=w)};for(let _=0;_<c3;_++){let x=_&3,E=_>>2,S=_<Un&&f3[_]===0;for(let y=0;y<As;y++){let w=S?y/(As-1):y/As;v3(_,w,a,c,l,o);for(let L=0;L<vi;L++){$m(a[L*3],a[L*3+1],a[L*3+2],d);let T=$y[L],M=Nn[L*3],P=Nn[L*3+1],C=Nn[L*3+2];if(T<0)h[L].set(d),f[L*3]=M+c[0],f[L*3+1]=P+c[1],f[L*3+2]=C+c[2];else{d3(h[T],d,h[L]);let z=M-Nn[T*3],V=P-Nn[T*3+1],X=C-Nn[T*3+2];Lu(h[T],z,V,X,g),f[L*3]=f[T*3]+g[0],f[L*3+1]=f[T*3+1]+g[1],f[L*3+2]=f[T*3+2]+g[2]}Lu(h[L],M,P,C,g);let R=f[L*3]-g[0],F=f[L*3+1]-g[1],k=f[L*3+2]-g[2];if(p3(h[L],R,F,k,u,b),y===0)u[3]<0&&(u[0]=-u[0],u[1]=-u[1],u[2]=-u[2],u[3]=-u[3],b[0]=-b[0],b[1]=-b[1],b[2]=-b[2],b[3]=-b[3]);else{let z=p[L];z[0]*u[0]+z[1]*u[1]+z[2]*u[2]+z[3]*u[3]<0&&(u[0]=-u[0],u[1]=-u[1],u[2]=-u[2],u[3]=-u[3],b[0]=-b[0],b[1]=-b[1],b[2]=-b[2],b[3]=-b[3])}p[L].set(u);let U=x*64+y*2,O=E*Zm+L;m(U,O,u[0],u[1],u[2],u[3]),m(U+1,O,b[0],b[1],b[2],b[3])}}}for(let _=0;_<g0;_++){let x=Iu+_;for(let E=0;E<vi;E++){let S=b3[_*vi+E];m(E,x,S,S>0?1:0,0,1)}}let v=new hn(e,or,Wo,Zt,nn);return v.minFilter=Vt,v.magFilter=Vt,v.wrapS=jn,v.wrapT=jn,v.generateMipmaps=!1,v.flipY=!1,v.colorSpace=Hn,v.needsUpdate=!0,{texture:v,halfData:e,floatData:t,width:or,height:Wo,byteLength:e.byteLength}}var Pu=`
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
  int y = rowBand * ${Zm} + boneIdx;
  int f0, f1;
  float frac;
  if (clipId == ${Km}) {
    float fp = clamp(phase01, 0.0, 1.0) * ${As-1}.0;
    f0 = int(floor(fp));
    f1 = min(${As-1}, f0 + 1);
    frac = fp - float(f0);
  } else {
    float p = fract(phase01);
    float fp = p * ${As}.0;
    f0 = int(floor(fp)) & ${As-1};
    f1 = (f0 + 1) & ${As-1};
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

  int uTrack = clamp(int(floor(aAnim1.x + 0.5)), 0, ${g0});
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
`,y3=`#include <beginnormal_vertex>
  vec4 _pedDqR, _pedDqD;
  float _pedZoomK, _pedBagVis;
  _pedEvalSkin(_pedDqR, _pedDqD, _pedZoomK, _pedBagVis);
  float _pedProne = step(10.5, aAnim0.x) * (1.0 - aAnim0.w) + step(10.5, aAnim0.z) * aAnim0.w;
  objectNormal = normalize(_pedQRot(_pedDqR, objectNormal));
  if (_pedProne < 0.5) {
    float _nUpper = smoothstep(0.85, 1.45, position.y);
    objectNormal = normalize(objectNormal + vec3(aAnim1.w * 0.28, 0.0, aAnim1.z * 0.32) * _nUpper);
  }`,M3=`#include <begin_vertex>
  vPedLPos = position;
  vPedPaint = aPaint;
  vPedSeed = aMeta.x;
  vPedTraits = aMeta.z;
  vPedRain = (aMeta.y >= 0.0 && aMeta.y <= 1.0) ? clamp(aMeta.y, 0.0, 1.0) : clamp(fract(aMeta.y) / 0.99, 0.0, 1.0);
  transformed = _pedMorphBindPose(transformed);
  transformed = _pedDqPoint(_pedDqR, _pedDqD, transformed);
  transformed = _pedApplyPosture(transformed, clamp(aAnim1.z, -0.35, 0.35), clamp(aAnim1.w, -0.35, 0.35), clamp(_pedProne, 0.0, 1.0));
  vPedY = transformed.y;
  transformed *= _pedZoomK * _pedBagVis;`,S3=`#include <begin_vertex>
  vec4 _pedDqR, _pedDqD;
  float _pedZoomK, _pedBagVis;
  _pedEvalSkin(_pedDqR, _pedDqD, _pedZoomK, _pedBagVis);
  float _pedProne = step(10.5, aAnim0.x) * (1.0 - aAnim0.w) + step(10.5, aAnim0.z) * aAnim0.w;
  transformed = _pedMorphBindPose(transformed);
  transformed = _pedDqPoint(_pedDqR, _pedDqD, transformed);
  transformed = _pedApplyPosture(transformed, clamp(aAnim1.z, -0.35, 0.35), clamp(aAnim1.w, -0.35, 0.35), clamp(_pedProne, 0.0, 1.0));
  transformed *= _pedZoomK * _pedBagVis;`,w3=`vColor = vec4(color, 1.0);
  #ifdef USE_INSTANCING_COLOR
  vPedInstCol = instanceColor.xyz;
  #else
  vPedInstCol = vec3(0.75, 0.78, 0.82);
  #endif`,E3=`#include <color_fragment>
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
  }`,T3=`#include <roughnessmap_fragment>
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
  }`;var A3=`#include <aomap_fragment>
  {
    float _footAO = mix(0.58, 1.0, smoothstep(0.0, 0.38, vPedY));
    reflectedLight.indirectDiffuse *= _footAO;
    float _litP = smoothstep(0.02, 0.22, dot(reflectedLight.directDiffuse, vec3(0.2126, 0.7152, 0.0722)));
    vec3 _Vp = normalize(vViewPosition), _Np = normalize(normal);
    float _clothRim = pow(1.0 - clamp(dot(_Np, _Vp), 0.0, 1.0), 2.2) * smoothstep(0.75, 1.55, vPedY);
    reflectedLight.directDiffuse += diffuseColor.rgb * uSunCol * _clothRim * _litP * 0.58 * (1.0 - uNight * 0.9) * (1.0 - uCel);
  }`;function n1(i,e={},t={}){let n=t.bat||_3(t),s={value:n.texture},r=t.clippingPlanes||null,a=t.rep||((f,p,d)=>f.replace(p,d)),c=`varying float vPedY;
varying vec3 vPedLPos;
flat varying vec3 vPedInstCol;
varying float vPedPaint;
flat varying float vPedSeed;
flat varying float vPedTraits;
flat varying float vPedRain;`,l=i(new Ln({vertexColors:!0,roughness:.82,clippingPlanes:r,clipShadows:!0}),"ped3",f=>{f.uniforms.uPedBat=s,f.vertexShader.includes("/*__JK_VLIB__*/")?f.vertexShader=a(f.vertexShader,"/*__JK_VLIB__*/",`/*__JK_VLIB__*/
${Pu}
${c}`):f.vertexShader=a(f.vertexShader,"#include <common>",`#include <common>
uniform float uTime;
uniform float uZoom;
${Pu}
${c}`),f.vertexShader=a(f.vertexShader,"#include <beginnormal_vertex>",y3),f.vertexShader=a(f.vertexShader,"#include <begin_vertex>",M3),f.vertexShader=a(f.vertexShader,"#include <color_vertex>",w3),f.fragmentShader=a(f.fragmentShader,"#include <common>",`#include <common>
${c}`),f.fragmentShader=a(f.fragmentShader,"#include <color_fragment>",E3),f.fragmentShader=a(f.fragmentShader,"#include <roughnessmap_fragment>",T3),f.fragmentShader=a(f.fragmentShader,"#include <aomap_fragment>",A3)}),o=i(new Ln({vertexColors:!0,roughness:.34,metalness:.06,side:Dn,clippingPlanes:r,clipShadows:!0}),"pedUmb",f=>{f.vertexShader=a(f.vertexShader,"#include <begin_vertex>",`#include <begin_vertex>
transformed *= smoothstep(0.88, 1.36, uZoom);`)}),h=new _s({depthPacking:So,clippingPlanes:r});return h.userData.dynCast=!0,h.onBeforeCompile=f=>{f.uniforms.uPedBat=s,f.uniforms.uTime=e.uTime||{value:0},f.uniforms.uZoom=e.uZoom||{value:1.5},f.vertexShader=a(f.vertexShader,"#include <common>",`#include <common>
uniform float uTime;
uniform float uZoom;
${Pu}`),f.vertexShader=a(f.vertexShader,"#include <begin_vertex>",S3)},h.customProgramCacheKey=()=>"pedDepth",{pedMat:l,pedDepthMat:h,umbMat:o,bat:n,uPedBat:s,dispose(){l.dispose(),h.dispose(),o.dispose(),n.texture.dispose()}}}var b0=720;function R3(i,e,t){let n=(r,a)=>Math.max(0,1-Math.abs(e-r)/a),s=e>=5&&e<22;switch(i){case"gbk":return s?.2+.8*Math.max(n(7,3.5),n(17.5,3.2),t==="cfd"?n(8,4):0):.015;case"office":return t==="cfd"?.09:.04+.96*Math.max(n(8,3),n(12.5,2)*.82,n(17,3));case"station":return(s?.38:.09)+.62*Math.max(n(7.5,3),n(17.5,3));case"market":return .08+.92*Math.max(n(7,5),n(13,6)*.6);case"mall":return .2+.8*Math.max(n(13,5)*.82,n(19,4));case"hotel":return .34+.6*Math.max(n(9,5),n(15,4),n(19,4)*.7);case"campus":return t==="cfd"?.08:.04+.83*n(12,7);default:return s?.4+.6*Math.max(n(7,4),n(16,4),t==="cfd"?n(9,6):0):.06}}function C3(){let i=[["mall",-1455,1447,-1433,1447,1.42],["mall",-1395,1458,-1379,1450,1.44],["mall",-1379,1450,-1368,1426,1.44],["market",-338,568,-294,568,.06],["market",-338,573,-292,573,.06],["market",-295,577,-291,595,.06],["market",-293,552,-290,569,.06],["hotel",30,-1044,81,-1069,.06],["hotel",30,-1040,57,-1052,.06],["hotel",34,-1020,55,-1032,.06]];for(let s of[-1,1])for(let r of[51,57,65]){let a=r*s;i.push(["monas",-947,-640+a,-821,-640+a,1.46],["monas",-884+a,-687,-884+a,-593,1.46])}let e=Math.cos(.091),t=Math.sin(.091),n=(s,r)=>[-2222.5+e*s+t*r,-2372+e*r-t*s];for(let[s,r,a,c]of[[-63,27,20,27],[-54,39,43,39],[20,-15,20,37],[24,-12,24,31],[26,-12,54,-12]])i.push(["office",...n(s,r),...n(a,c),1.26]);return i}function P3(i){let{pedMat:e}=n1((a,c,l)=>(a.onBeforeCompile=o=>{l(o),Object.assign(o.uniforms,{uTime:Gt.uTime,uZoom:{value:1.5},uNight:Gt.uNight,uSunCol:Gt.uSunCol}),o.fragmentShader=`uniform vec3 uSunCol; uniform float uNight; const float uCel=0.;
`+o.fragmentShader},a.customProgramCacheKey=()=>c,a)),t=Qm(),n=["aAnim0","aAnim1","aMeta"].map(a=>{let c=new gs(new Float32Array(b0*4),4);return t.setAttribute(a,c.setUsage(xi)),c}),s=new Wt(t,e,b0);s.name="Pejalan kaki",s.receiveShadow=!0,s.instanceMatrix.setUsage(xi);let{mesh:r}=e1(b0);return r.layers.set(0),i.add(s,r),{people:s,shadows:r,attrs:n}}function i1(i,e){if(i.kind==="gbk"){let c=Cs(i.id,99);return Array.from({length:i.count},(l,o)=>{let h=i.id*3571+o,f=Uu(h,0,jo,.5,e);return{...f,clip:ca,scale:f.scaleY*1.1,speed:i.speed,upper:0,offset:(c+(o+Cs(h,12)*.72)/i.count)%1,phase:Cs(h,21),threshold:Cs(h,7)}})}let t=i.kind==="monas",n=Math.ceil(i.length/(t?2.7:i.base?2.1:4)),s=i.id*3571+1,r=()=>Cs(s++),a=r();return Array.from({length:n},(c,l)=>{let o=l%7<2&&l-l%7+1<n&&n>=5,h=!o&&(t||i.kind==="park")&&r()<.24,f=h?jo:i.kind==="office"?aa:i.kind==="campus"?oa:t?Xo:Jm,p=Uu(s++,0,f,.5,e),d=o?Du:h?ca:qo,g=p.scaleY*1.1,u=(h?2.65:1.04+r()*.53)*p.speedMul,b=o?(Math.floor(l/7)*7+2.5)/n:r();return{...p,clip:d,scale:g,speed:u,idle:o,offset:Math.min(.96,b),pair:l%7===0?-1:1,lane:(t?.65:.29)+r()*(t?1.32:.25),phase:r(),upper:o?Nu:r()<.11?Fu:0,threshold:((o?l-l%7:l)+a)/n}})}function s1(i,e){let t=new Set;function n(u){let b=u0(u.map(([m,v,_,x,E,S=0],y)=>{let w=Math.hypot(x-v,E-_);return{id:y,kind:m,x:v,z:_,y:S+1,base:S,length:w,dx:(x-v)/w,dz:(E-_)/w}}));for(let m of b)m.box.expandByScalar(132),t.add(m);return()=>{for(let m of b)t.delete(m)}}n([...C3(),...e]);let s=Gm(),r={},a=new et,c=new W,l=new ze,o=new Set,h,f=0,p,d=!1;function g(u,b,m,v,_,x,E){f+=m;let S=E>0&&u.height<(u.eco?420:1150);if(!S&&!d)return;if(b||S!==d||_!==p){for(let F of o)F.visible=!1;if(S&&!u.eco&&u.visible(s[0].x,3,s[0].z,182,!1))for(let F of s)(!F.people||p!==_)&&(F.people=i1(F,_==="friday")),F.visible=!0,o.add(F);if(S){for(let F of t)if(u.world.intersectsBox(F.box))for(let k of F.items){let U=k.length/2;u.visible(k.x+k.dx*U,k.base*u.scale+1,k.z+k.dz*U,U+3,!1)&&((!k.people||p!==_)&&(k.people=i1(k,_==="friday")),k.visible=!0,o.add(k))}}for(let F of o)F.visible||(F.people=null,o.delete(F));p=_,d=S}if(!h&&!o.size)return;h??(h=P3(i));let{people:y,shadows:w,attrs:L}=h,[T,M,P]=L,C=E*(x==="storm"?.16:x==="rain"?.47:1)*(u.eco?.5:1),R=0;e:for(let F of o){let k=R3(F.kind,v,_)*C,U=F.base*u.scale+.035;for(let O of F.people){if(R>=(u.eco?170:b0))break e;if(O.threshold>=k)continue;let z=f*O.speed;if(F.sample)F.sample(O.offset*F.length+z,r);else{let re=(O.offset*2+z/F.length)%2,Z=O.idle?-O.pair:re<1?1:-1,ue=O.idle?O.offset*F.length+O.pair*.59:(1-Math.abs(1-re))*F.length,we=O.idle?F.kind==="monas"?2.2:.82:Z*O.lane*Math.min(1,ue,F.length-ue);r.x=F.x+ue*F.dx-we*F.dz,r.z=F.z+ue*F.dz+we*F.dx,r.dx=Z*F.dx,r.dz=Z*F.dz}let{x:V,z:X}=r;if(!u.visible(V,U+1,X,1.3,!1))continue;a.makeRotationY(Math.atan2(-r.dz,r.dx)),a.scale(c.set(O.scaleX*1.18,O.scale,O.scaleZ*1.18)).setPosition(V,U,X),y.setMatrixAt(R,a),y.setColorAt(R,l.fromArray(O.rgb));let ee=O.phase+(O.idle?f*.4:z/(ns[O.clip]*O.scale));T.setXYZW(R,O.clip,ee%1,0,0),M.setXYZW(R,O.upper,O.upper?.85:0,0,0),P.setXYZW(R,O.seed24,t1(O.ageNorm,O.buildNorm,x==="sun"?0:1),O.traitWord,O.speed*.8),w.setMatrixAt(R,a.makeScale(1.6,1,1.05).setPosition(V,U+.015,X)),R++}}y.count=w.count=R,Fn(y),Fn(w);for(let F of L)R&&(F.clearUpdateRanges(),F.addUpdateRange(0,R*4),F.needsUpdate=!0)}return Object.assign(g,{addWalks:n})}var ut=i=>document.getElementById(i),I3={train:"M6 3h12q2 0 2 3v10q0 2-2 2H6q-2 0-2-2V6q0-3 2-3M4 11h16M12 3v8M8 15h.2M16 15h.2M8 18l-3 3M16 18l3 3M7 21h10",calendar:"M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M8 3v4m8-4v4m-9 7h1m4 0h1m4 0h.1M7 17h1m4 0h1",sliders:"M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 0-6 0 3 3 0 1 0 6 0M18 17a3 3 0 1 0-6 0 3 3 0 1 0 6 0",expand:"M14 3h7v7m0-7-7 7M3 14v7h7m-7 0 7-7",shrink:"M14 3v7h7m-7 0 7-7M3 14h7v7m0-7-7 7",close:"M6 6l12 12M6 18 18 6",mute:"M3 9h4l6-5v16l-6-5H3zM17 10l5 5m-5 0 5-5",focus:"M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3m-8 0H5q-2 0-2-2v-3M2 12h20",leaf:"M5 19C-2 6 13 6 20 3c2 12-3 21-15 16zm-2 3 12-12",down:"M6 9l6 6 6-6",play:"M7 4l12 8-12 8z",pause:"M7 5h3v14H7zM14 5h3v14h-3z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",auto:"M5 13a4 4 0 1 1 7-5M3 5l1 1m4-5v2M1 10h2m11-6-1 1M7 20a4 4 0 0 1 0-8 5 5 0 0 1 10 1 3.5 3.5 0 0 1 0 7z",rain:"M6 15a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7H6M7 18l-1 3m6-3-1 3m6-3-1 3",storm:"M8 15H6a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7h-2m-3-4-4 6h5l-3 5",cube:"M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10",spark:"M12 2q0 10 10 10-10 0-10 10 0-10-10-10Q12 12 12 2zM19 2v5m-2.5-2.5h5",left:"M3 5v6h6M3 11a9 9 0 1 1 3 8",right:"M21 5v6h-6m6 0a9 9 0 1 0-3 8",plus:"M4 12h16M12 4v16",minus:"M4 12h16",layers:"M12 3l10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5",tag:"M3 3h9l10 10-9 9L3 12zM7 7h1v1H7z",pointer:"M3 3l18 8-8 2-2 8z",wind:"M2 8h12a3 3 0 1 0-3-3M2 12h17a2.5 2.5 0 1 0-2-4M2 16h12a3 3 0 1 1-3 3",sound:"M3 9h4l6-5v16l-6-5H3zM16 8q4 4 0 8M19 5q6 7 0 14"};function la(i,e){i.querySelector("svg")?.remove();let t=["play","pause"].includes(e)?"currentColor":"none";i.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 24 24"><path fill="'+t+'" d="'+I3[e]+'"/></svg>'),i.textContent.trim()||i.setAttribute("aria-label",i.title)}function r1(i){document.querySelectorAll("[data-icon]").forEach(u=>la(u,u.dataset.icon));let e=ut("ui"),t=ut("mapbox"),n=null;function s(u){n&&(ut(n.getAttribute("aria-controls")).hidden=!0,n.setAttribute("aria-expanded","false")),n=u,document.body.classList.toggle("sheet-open",!!u),u&&(u.setAttribute("aria-expanded","true"),ut(u.getAttribute("aria-controls")).hidden=!1)}function r(u){t.classList.toggle("expanded",u),ut("mapLinks").hidden=!u;let b=ut("mapToggle");b.title=u?"Perkecil peta":"Perbesar peta",b.setAttribute("aria-expanded",u),la(b,u?"shrink":"expand")}ut("mapToggle").onclick=()=>{s(null),r(!t.classList.contains("expanded"))},t.addEventListener("click",u=>{ut("mapToggle").contains(u.target)||(s(null),t.classList.contains("expanded")&&r(!1))});for(let u of e.querySelectorAll("#body [aria-controls]")){let b=ut(u.getAttribute("aria-controls")),m=document.createElement("button");m.className="dismiss",m.title="Tutup "+u.textContent.toLowerCase(),la(m,"close"),b.prepend(m),m.onclick=()=>{s(null),u.focus()},u.onclick=v=>{r(!1),s(n===u?null:u),n&&v.detail===0&&b.querySelector("button:not(.dismiss)").focus()}}document.addEventListener("pointerdown",u=>{n&&!e.contains(u.target)&&s(null),t.classList.contains("expanded")&&!t.contains(u.target)&&r(!1)}),document.addEventListener("keydown",u=>{if(u.key==="Escape")if(n){let b=n;s(null),b.focus()}else t.classList.contains("expanded")&&(r(!1),ut("mapToggle").focus())}),ut("collapse").onclick=()=>{s(null);let u=e.classList.toggle("min");document.body.classList.toggle("compact",u),ut("collapse").setAttribute("aria-expanded",!u),ut("collapse").title=u?"Buka panel":"Ringkas panel",ut("collapse").setAttribute("aria-label",ut("collapse").title)};let a=u=>u.setAttribute("aria-pressed",u.classList.contains("on")),c=new MutationObserver(u=>{for(let b of u)a(b.target)});for(let u of e.querySelectorAll(".choices button,.switch,#live,#sound"))a(u),c.observe(u,{attributes:!0,attributeFilter:["class"]});ut("density").addEventListener("input",u=>{ut("dval").value=u.target.value+"%";for(let b of ut("trafficPresets").children)b.classList.toggle("on",b.dataset.level===u.target.value)}),l("trafficPresets",({level:u})=>{ut("density").value=u,ut("density").dispatchEvent(new Event("input"))});function l(u,b){ut(u).onclick=m=>{let v=m.target.closest("button");if(v){for(let _ of ut(u).children)_.classList.toggle("on",_===v);b(v.dataset)}}}function o(u){i.clock=u,ut("live").classList.toggle("on",u==="live"),ut("play").title=u==="paused"?"Jalankan waktu":"Jeda waktu",la(ut("play"),u==="paused"?"play":"pause")}ut("play").onclick=()=>o(i.clock==="paused"?"play":"paused"),ut("live").onclick=()=>o(i.clock==="live"?"paused":"live"),ut("time").addEventListener("input",()=>o("paused")),l("speeds",({speed:u})=>{i.speed=+u,o("play")}),l("weather",({mode:u})=>{i.weather=u,la(ut("climate"),u)}),l("days",({mode:u})=>{i.day=u});for(let u of["wind","pointer","ortho","sound"])ut(u).onclick=()=>{i[u]=ut(u).classList.toggle("on"),u==="sound"&&la(ut(u),i.sound?"sound":"mute")};let h,f,p,d;function g(){if(!i.sound||!window.AudioContext)return;h=new AudioContext;let u=h.createBuffer(1,h.sampleRate*4,h.sampleRate),b=u.getChannelData(0);for(let v=0;v<b.length;v++)b[v]=Math.random()*2-1;let m=h.createBufferSource();m.buffer=u,m.loop=!0,p=h.createBiquadFilter(),f=h.createGain(),f.gain.value=0,m.connect(p).connect(f).connect(h.destination),m.start(),document.removeEventListener("click",g)}return document.addEventListener("click",g),u=>{if(!h||d===u+i.sound)return;d=u+i.sound;let b=u==="rain"||u==="storm";p.frequency.setTargetAtTime(b?3800:300,h.currentTime,.3),f.gain.setTargetAtTime(i.sound?u==="storm"?.076:.034:0,h.currentTime,.12)}}function a1(i,e,t,n,s,r){let a=ut("map"),c=document.createElement("canvas"),l=c.width=a.width,o=c.height=a.height,h=c.getContext("2d",{willReadFrequently:!0}),f=a.getContext("2d"),p=Object.entries(i.areas).sort(([L],[T])=>Number(L.startsWith("Kab."))-Number(T.startsWith("Kab."))),d,g,u,b=null,m=!1;function v(L){L.setTransform(d,0,0,-d,l/2-g*d,o/2-u*d)}function _(L,T){b=L,m=T,d=L?o/117e3:l/(m?145e3:45e3),g=L?-22300:m?-7200:-640,u=L?-59400:m?19e3:4900,h.resetTransform(),h.fillStyle="#102f35",h.fillRect(0,0,l,o),h.strokeStyle="#81c2c322",h.lineWidth=1.5,h.beginPath();for(let M=0;M<l;M+=l/10)h.moveTo(M,0),h.lineTo(M,o),h.moveTo(0,M),h.lineTo(l,M);h.stroke(),v(h);for(let M of i.land){h.beginPath();for(let P=0;P<M.length;P+=2)h.lineTo(M[P],M[P+1]);h.closePath(),h.fillStyle="#306059",h.fill(),h.strokeStyle="#9cc2af",h.lineWidth=(L?7:2.4)/d,h.stroke()}if(!L){let[M,P,C,R,F]=i.grid,k=h.getImageData(0,0,l,o);for(let U=0;U<o;U++)for(let O=0;O<l;O++){let z=Math.floor(((O-l/2)/d+g-C)/F),V=Math.floor(((o/2-U)/d-u-R)/F);if(z<0||V<0||z>=M||V>=P)continue;let X=(V*M+z)*2,ee=i.mask[X]*.28+Math.max(0,i.mask[X+1]-128),re=4*(U*l+O);for(let Z=0;Z<3;Z++)k.data[re+Z]+=ee}h.putImageData(k,0,0)}if(!L){for(let M of i.roads)if(!(M.cls>4)){h.beginPath();for(let P=0;P<M.pts.length;P+=2)h.lineTo(M.pts[P],M.pts[P+1]);h.strokeStyle=M.cls<3?"#e6eac9":"#8bb3a5",h.lineWidth=M.cls<3?165:78,h.stroke()}}h.resetTransform(),h.translate(l/2,o/2),h.strokeStyle="#effad5a8";for(let M=0;M<60;M++)M!==0&&(h.lineWidth=M%5?2:4,h.beginPath(),h.moveTo(0,-o/2+10),h.lineTo(0,-o/2+(M%5?17:26)),h.stroke()),h.rotate(Math.PI/30)}a.onclick=L=>r(new W((L.offsetX/a.clientWidth-.5)*l/d+g,0,(L.offsetY/a.clientHeight-.5)*o/d+u));let x=new Pe,E=new Ys,S=new W,y=new mn(new W(0,1,0),0);ut("c").addEventListener("pointermove",L=>x.set(2*L.clientX/innerWidth-1,1-2*L.clientY/innerHeight));let w="";return(L,T)=>{let{x:M,z:P}=t.target,C=t.getAzimuthalAngle(),R=t.getPolarAngle(),F=[M,P,C,R,T,innerWidth,innerHeight,n.pointer,n.pointer&&x.x,n.pointer&&x.y].join();if(F===w)return;w=F;let k=T*innerWidth/innerHeight,U=T/Math.max(.1,Math.cos(R)),O=P<-12e3&&M<1e4&&T<12e4,z=!O&&(T>4e4||Math.hypot(M+640,P-4900)>2e4);(b!==O||m!==z)&&_(O,z),f.resetTransform(),f.clearRect(0,0,l,o),f.drawImage(c,0,0),v(f),f.translate(M,-P),f.rotate(C),f.fillStyle="#d6ef573b",f.strokeStyle="#e3ff67",f.lineWidth=3/d,f.fillRect(-k/2,-U/2,k,U),f.strokeRect(-k/2,-U/2,k,U),f.scale(1/d,-1/d),f.beginPath(),f.arc(0,0,34,0,2*Math.PI),f.fillStyle="#d6ef573d",f.fill(),f.beginPath(),f.moveTo(0,-31),f.lineTo(20,19),f.lineTo(0,12),f.lineTo(-20,19),f.closePath(),f.fillStyle="#e1ff55",f.strokeStyle="#102f35",f.lineWidth=5,f.lineJoin="round",f.stroke(),f.fill(),ut("needle").style.transform="rotate("+C+"rad)";let V=T*105/innerHeight,X=[5,10,20,50,100,200,500,1e3,2e3,5e3,1e4].find(Y=>Y>=V*.66)||1e4;ut("bar").style.width=X*innerHeight/T+"px",ut("metres").textContent=X>=1e3?X/1e3+" km":X+" m",E.setFromCamera(x,L);let ee=n.pointer&&E.ray.intersectPlane(y,S)||t.target;ut("coords").textContent=s(ee);let re=p.find(([,Y])=>Y.some(he=>i.inPoly(he,M,-P)))?.[0],Z=b?"Kepulauan Seribu":T>4e4?"Jabodetabek":re||(m?"Jabodetabek":"DKI Jakarta"),ue=Z,we=1500;for(let[Y,he]of e){let A=Math.hypot(he.x-M,he.z-P);A<we&&(we=A,ue=Y)}ut("area").textContent=T>5200?Z:Math.hypot(M+561,P+1002)<240?"Gambir  \u203A  Medan Merdeka":Math.hypot(M+4975,P+440)<1300?"Barat  \u203A  Tanjung Duren":ue==="Bundaran HI"?"Thamrin  \u203A  Bundaran HI":ue}}function o1(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function c1(i){let t=Math.min(128,Math.floor((i.capabilities.maxTextureSize||4096)/10)),n=256,s=(()=>{let o=document.createElement("canvas");o.width=t*10,o.height=t;let h=o.getContext("2d",{willReadFrequently:!0}),f=o1(4242);h.scale(t/n,t/n);let p=(T,M,P,C=1)=>`hsla(${T},${M}%,${P}%,${C})`,d=(T,M,P,C,R,F,k,U,O={})=>{let z=f()<(O.under??.24),V=f()<.035,X=V?F-34:F,ee=z?k*.65:k,re=z?U+5:U;h.save(),h.translate(T,M),h.rotate(R),h.beginPath(),h.ellipse(0,P*.5,C*.9,P*.54,0,0,Math.PI*2),h.fillStyle=p(X,ee,re),h.fill(),h.lineWidth=1.2,h.strokeStyle=p(X,ee*.9,Math.max(8,re-8),.42),h.stroke(),h.restore()},g=(T,M,P,C,R)=>{h.strokeStyle="rgba(54,42,30,0.92)",h.lineCap="round",h.lineWidth=R,h.beginPath(),h.moveTo(T,M),h.lineTo(P,C),h.stroke()},u=(T,M,P)=>{let C=f()*6.283,R=P*Math.sqrt(f());return[T+Math.cos(C)*R,M+Math.sin(C)*R*.9]},b=(T,M)=>{h.save(),h.beginPath(),h.rect(T+8,8,n-16,n-16),h.clip(),h.translate(T+n*.5,n*.5),h.scale(.92,.92),h.translate(-(T+n*.5),-n*.5),M(),h.restore()};b(0,()=>{for(let M=0;M<4;M++){let P=-Math.PI/2+(M/3-.5)*1.9;g(128,250,128+Math.cos(P)*95,250+Math.sin(P)*135,2.4)}for(let M=0;M<2;M++)for(let P=0;P<24;P++){let[C,R]=u(128,118,102-M*14),F=Math.atan2(R-118,C-0-128)-Math.PI/2+(f()-.5)*.9;d(C,R,30+f()*16,13+f()*5,F,94+f()*16,34+f()*12,M?27+f()*7:18+f()*5,{under:M?.18:.05})}}),b(n,()=>{let T=n;for(let M=0;M<4;M++)g(T+128,250,T+52+M*50,88+f()*40,1.8);for(let M=0;M<46;M++){let[P,C]=u(T+128,118,100);d(P,C,26+f()*14,14+f()*5,f()*6.28,88+f()*16,26+f()*10,15+M/46*13+f()*4,{under:.14})}}),b(n*2,()=>{let T=n*2;for(let M=0;M<36;M++){let P=M/36,C=T+40+f()*176,R=18+f()*145;d(C,R,54+f()*26,10.5+f()*4,(f()-.5)*.35,104+f()*12,28+f()*8,15+P*12,{under:.1})}}),b(n*3,()=>{let T=n*3;h.strokeStyle="rgb(102,92,54)",h.lineWidth=4,h.beginPath(),h.moveTo(T+128,252),h.quadraticCurveTo(T+138,130,T+128,8),h.stroke();for(let M=0;M<28;M++){let P=M/28,C=246-P*236,R=T+128+Math.sin(P*1.2)*6,F=74*Math.sin(Math.PI*(.15+P*.85))+12;for(let k of[-1,1])d(R,C,F,6+f()*1.4,k*(1.92-P*.42),90+f()*12,28+f()*8,17+f()*9,{under:.1})}});for(let[T,M,P]of[[4,336,36],[5,284,26]])b(n*T,()=>{let C=n*T;for(let R=0;R<30;R++){let[F,k]=u(C+128,122,100);d(F,k,28+f()*14,13+f()*5,f()*6.28,96,28,17+f()*7,{under:.14})}for(let R=0;R<40;R++){let[F,k]=u(C+128,116,98),U=11+f()*5;h.fillStyle=p(M+f()*10-5,P,46+R/40*18),h.beginPath(),h.arc(F,k,U,0,Math.PI*2),h.fill()}});b(n*6,()=>{let T=n*6;for(let M=0;M<42;M++){let[P,C]=u(T+128,128,104),R=Math.atan2(C-128,P-T-128);d(P,C,26+f()*12,12+f()*4,R,98+f()*14,36+f()*10,19+M/42*12,{under:.14})}}),b(n*7,()=>{let T=n*7;for(let M=0;M<38;M++){let[P,C]=u(T+128,120,100),R=-Math.PI*.5+(f()-.5)*2.1;d(P,C,46+f()*20,8.2+f()*3,R,76+f()*14,34+f()*10,21+M/38*13,{under:.12})}}),b(n*8,()=>{let T=n*8;for(let M=0;M<30;M++){let[P,C]=u(T+128,122,100);d(P,C,28+f()*14,13+f()*5,f()*6.28,92,28,17+f()*7,{under:.14})}for(let M=0;M<42;M++){let[P,C]=u(T+128,116,98),R=11+f()*5;h.fillStyle=p(44+f()*8,54+f()*8,44+M/42*18),h.beginPath(),h.arc(P,C,R,0,Math.PI*2),h.fill()}}),b(n*9,()=>{let T=n*9;for(let M=0;M<32;M++){let[P,C]=u(T+128,120,102);d(P,C,26+f()*12,11+f()*4,f()*6.28,96,30,17+f()*7,{under:.12})}for(let M=0;M<38;M++){let[P,C]=u(T+128,112,96),R=10.5+f()*4.5;h.fillStyle=p(10+f()*14,60+f()*8,38+M/38*14),h.beginPath(),h.arc(P,C,R,0,Math.PI*2),h.fill()}});let m=o.width,v=o.height,_=new Uint8Array(h.getImageData(0,0,m,v).data.buffer);o.width=o.height=0;let x=new Uint8Array(_),E=new Uint8Array(m*v);for(let T=0,M=0;T<m*v;T++,M+=4)_[M+3]>8&&(E[T]=1);let S=new Uint8Array(x),y=new Uint8Array(E),w=4;for(let T=0;T<w;T++){for(let M=0;M<10;M++){let P=M*t,C=P+t;for(let R=0;R<v;R++){let F=R*m;for(let k=P;k<C;k++){let U=F+k;if(E[U])continue;let O=0,z=0,V=0,X=0;if(k>P&&E[U-1]){let ee=(U-1)*4;O+=x[ee],z+=x[ee+1],V+=x[ee+2],X++}if(k+1<C&&E[U+1]){let ee=(U+1)*4;O+=x[ee],z+=x[ee+1],V+=x[ee+2],X++}if(R>0&&E[U-m]){let ee=(U-m)*4;O+=x[ee],z+=x[ee+1],V+=x[ee+2],X++}if(R+1<v&&E[U+m]){let ee=(U+m)*4;O+=x[ee],z+=x[ee+1],V+=x[ee+2],X++}if(X>0){let ee=U*4;S[ee]=O/X|0,S[ee+1]=z/X|0,S[ee+2]=V/X|0,y[U]=1}}}}x.set(S),E.set(y)}for(let T=0;T<10;T++){let M=T*t,P=M+t,C=0,R=0,F=0,k=0;for(let V=0;V<v;V++)for(let X=M;X<P;X++){let ee=(V*m+X)*4,re=_[ee+3];re>8&&(C+=_[ee]*re,R+=_[ee+1]*re,F+=_[ee+2]*re,k+=re)}let U=k>0?C/k|0:64,O=k>0?R/k|0:88,z=k>0?F/k|0:48;for(let V=0;V<v;V++)for(let X=M;X<P;X++){let ee=V*m+X;if(!E[ee]){let re=ee*4;x[re]=U,x[re+1]=O,x[re+2]=z}x[ee*4+3]=_[ee*4+3]}}let L=new hn(x,m,v,Zt);return L.flipY=!0,L.generateMipmaps=!0,L.colorSpace=kt,L.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),L.minFilter=Tn,L.magFilter=Ft,L.needsUpdate=!0,L})(),r=[{name:"angsana",H:11,r:.34,trunk:.38,nP:6,pElev:.62,pLen:.5,droop:.42,nS:4,sLen:.55,nT:3,cl:1.55,cell:0,flex:1,bark:[.4,.35,.3],tint:[1,1,1]},{name:"trembesi",H:12.5,r:.55,trunk:.3,nP:6,pElev:.32,pLen:.85,droop:.12,nS:5,sLen:.5,nT:3,cl:1.75,cell:1,flex:.75,bark:[.3,.25,.21],tint:[.95,1,.95]},{name:"glodokan",H:13,r:.22,trunk:.1,nP:16,pElev:-.35,pLen:.17,droop:.9,nS:2,sLen:.6,nT:0,cl:1.05,cell:2,flex:.65,bark:[.36,.31,.26],tint:[.92,.98,.9],column:!0},{name:"palem",H:10,r:.24,palm:!0,cell:3,flex:1.2,bark:[.55,.49,.4]},{name:"tabebuya",H:9,r:.28,trunk:.4,nP:4,pElev:.85,pLen:.48,droop:.15,nS:3,sLen:.55,nT:2,cl:1.35,cell:4,flex:1,bark:[.42,.38,.33],tint:[1,1,1]},{name:"bungur",H:9.5,r:.3,trunk:.38,nP:4,pElev:.75,pLen:.5,droop:.2,nS:3,sLen:.55,nT:2,cl:1.4,cell:5,flex:1,bark:[.4,.36,.32],tint:[1,1,1]},{name:"beringin",H:13.5,r:.75,trunk:.24,nP:8,pElev:.38,pLen:.78,droop:.22,nS:5,sLen:.5,nT:3,cl:2,cell:1,flex:.6,bark:[.42,.39,.35],tint:[.82,.92,.8]},{name:"mahoni",H:14,r:.36,trunk:.42,nP:6,pElev:.95,pLen:.42,droop:.08,nS:4,sLen:.5,nT:2,cl:1.5,cell:0,flex:.9,bark:[.36,.28,.22],tint:[.88,.96,.86]},{name:"ketapang",H:10,r:.3,trunk:.1,nP:12,pElev:.06,pLen:.42,droop:.04,nS:3,sLen:.45,nT:1,cl:1.3,cell:0,flex:.9,bark:[.38,.34,.3],tint:[1.02,1.04,.92],column:!0},{name:"pisang",H:3.6,r:.16,palm:!0,nF:[9,7,5],fl:2.3,fw:.42,el0:1.05,cell:3,flex:1.6,bark:[.5,.56,.36]},{name:"trembesi_agung",H:17.5,r:.88,trunk:.28,nP:8,pElev:.3,pLen:.56,droop:.22,nS:5,sLen:.52,nT:3,cl:2.35,cell:1,flex:.52,bark:[.34,.29,.24],tint:[.8,.94,.78]},{name:"ketapang_tier",H:10.8,r:.26,trunk:.36,tiered:!0,nP:4,pElev:.06,pLen:.44,droop:.04,nS:3,sLen:.42,nT:0,cl:1.18,cell:6,flex:.85,bark:[.39,.35,.3],tint:[.96,1.04,.9]},{name:"bambu",H:7.4,r:.075,trunk:.14,bamboo:!0,nP:6,pElev:.88,pLen:.75,droop:.28,nS:3,sLen:.35,nT:0,cl:1.28,cell:7,flex:1.25,bark:[.42,.56,.24],tint:[1.02,1.04,.86]},{name:"tabebuya_yel",H:9.4,r:.28,trunk:.4,nP:5,pElev:.78,pLen:.5,droop:.18,nS:3,sLen:.54,nT:2,cl:1.38,cell:8,flex:1,bark:[.4,.36,.31],tint:[1,.99,.94]},{name:"flamboyan",H:11.4,r:.44,trunk:.34,nP:7,pElev:.34,pLen:.78,droop:.14,nS:4,sLen:.52,nT:2,cl:1.65,cell:9,flex:.82,bark:[.38,.34,.3],tint:[1,.96,.92]},{name:"semak_tropis",H:3.5,r:.12,trunk:.12,shrub:!0,nP:5,pElev:.62,pLen:.72,droop:.22,nS:3,sLen:.55,nT:0,cl:1.05,cell:6,flex:1.25,bark:[.35,.3,.24],tint:[.9,1.02,.84]}],a=[5,7,1.6,3,3.5,3.8,8,4.5,4.5,1.8,10.5,4.2,3.4,3.8,6.4,2.3],c=[.38,.3,.1,.9,.4,.38,.24,.42,.1,.5,.28,.36,.15,.4,.34,.12];function l(o,h,f){let p=o1(h*7919+17),d=(w,L,T)=>new W(w,L,T),g={P:[],N:[],C:[],UV:[],WI:[],PH:[],LF:[],I:[]},u={P:[],N:[],C:[],UV:[],WI:[],PH:[],LF:[],I:[]},b=new ze().setRGB(...o.bark,kt),m=o.H*(.85+p()*.3);function v(w,L,T,M,P,C,R){let F=g.P.length/3,k=0;for(let U=0;U<w.length;U++){let O=w[U],z=(U<w.length-1?w[U+1].clone().sub(O):O.clone().sub(w[U-1])).normalize(),V=new W().crossVectors(z,Math.abs(z.y)<.95?d(0,1,0):d(1,0,0)).normalize(),X=new W().crossVectors(z,V);U&&(k+=O.distanceTo(w[U-1]));for(let ee=0;ee<=T;ee++){let re=ee/T*Math.PI*2,Z=L[U];R&&U===0&&(Z*=1+.55*Math.max(0,Math.cos(re*5+h))),R&&U===1&&(Z*=1+.18*Math.max(0,Math.cos(re*5+h)));let ue=V.clone().multiplyScalar(Math.cos(re)).addScaledVector(X,Math.sin(re));g.P.push(O.x+ue.x*Z,O.y+ue.y*Z,O.z+ue.z*Z),g.N.push(ue.x,ue.y,ue.z);let we=.82+p()*.3;g.C.push(b.r*we,b.g*we,b.b*we),g.UV.push(re*L[U]*2,k),g.WI.push(...M[U]),g.PH.push(P,C),g.LF.push(w[0].x,w[0].y,w[0].z,-1)}if(U){let ee=F+(U-1)*(T+1),re=F+U*(T+1);for(let Z=0;Z<T;Z++)g.I.push(ee+Z,ee+Z+1,re+Z,ee+Z+1,re+Z+1,re+Z)}}}function _(w,L,T,M,P,C){let R=[w.clone()],F=w.clone(),k=L.clone().normalize();for(let U=1;U<=M;U++)k.y-=P/M*1.3,k.x+=(p()-.5)*C,k.z+=(p()-.5)*C,k.normalize(),F=F.clone().addScaledVector(k,T/M),R.push(F);return R}let x=(w,L)=>{let T=L*(w.length-1),M=Math.min(w.length-2,Math.floor(T)),P=T-M;return{p:w[M].clone().lerp(w[M+1],P),d:w[M+1].clone().sub(w[M]).normalize()}},E=[],S=[[7,5,4,3],[4,3,3,3],[3,3,3,3]][f];if(o.palm){let w=f===2?3:f===1?4:6,L=_(d(0,0,0),d((p()-.5)*.3,1,(p()-.5)*.3),m,w,-.25,.08),T=L[L.length-1];v(L,L.map((C,R)=>o.r*(1.15-.4*R/w)),S[0],L.map(C=>[.08*o.flex*(C.y/m)**2,0,0]),0,0,!0);let M=(o.nF||[10,7,5])[f],P=f===2?2:f===1?3:5;for(let C=0;C<M;C++){let R=C/M*6.283+p()*.3,F=(o.el0??.55)-C%3*.35+p()*.2,k=(o.fl||4.6)+p()*(o.fl?.5:1.2),U=p()*6.28,O=d(Math.cos(F)*Math.cos(R),Math.sin(F),Math.cos(F)*Math.sin(R)),z=T.clone(),V=d(-Math.sin(R),0,Math.cos(R)),X=u.P.length/3,ee=f===2?.68:f===1?.62:.32;for(let Z=0;Z<=P;Z++){let ue=Z/P,we=(o.fw||.9)*Math.sin(Math.PI*(.12+.88*ue))+.08;for(let Y of[-1,1]){let he=z.clone().addScaledVector(V,Y*we);u.P.push(he.x,he.y,he.z);let A=d(0,1,0).addScaledVector(O,-.3).normalize();u.N.push(A.x,A.y,A.z),u.C.push(1,1,1),u.UV.push((3+(Y<0?.04:.96))/10,ue),u.WI.push(.08*o.flex,.08+.34*ue*ue,.28*ue,0),u.PH.push(U,U*1.7),u.LF.push(T.x,T.y,T.z,-2)}if(Z<P&&(O.y-=ee,O.normalize(),z=z.clone().addScaledVector(O,k/P),Z)){let Y=X+(Z-1)*2;u.I.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2)}}let re=X+(P-1)*2;u.I.push(re,re+1,re+2,re+1,re+3,re+2)}}else if(o.bamboo){let w=f===2?3:f===1?4:6;for(let U=0;U<w;U++){let O=U/w*6.283+p()*.45,z=.09+p()*.12,V=d(Math.cos(O)*(.2+p()*.24),0,Math.sin(O)*(.2+p()*.24)),X=m*(.78+p()*.28),ee=p()*6.28,re=_(V,d(Math.cos(O)*z,1,Math.sin(O)*z),X,f===2?2:f===1?4:6,.22+p()*.14,.05),Z=re.map((Y,he)=>o.r*(1.12-.62*he/(re.length-1))),ue=re.map(Y=>[.14*o.flex*(Y.y/m)**2,.16*o.flex*(Y.y/m),0]);v(re,Z,f>=1?3:4,ue,ee,0,!1);let we=f===2?2:f===1?4:5;for(let Y=0;Y<we;Y++){let he=x(re,.38+.6*(Y/Math.max(1,we-1)));E.push({c:he.p.clone().add(d((p()-.5)*.65,.18,(p()-.5)*.65)),w:[.14*o.flex,.24*o.flex,.18],ph1:ee,ph2:ee+Y*1.4,r:o.cl*(.88+p()*.34)})}}let L=E.reduce((U,O)=>U.add(O.c),d(0,0,0)).multiplyScalar(1/Math.max(1,E.length)),T=1;E.forEach(U=>T=Math.max(T,U.c.distanceTo(L)));let M=u,P=[3,2,2][f],C=o.cell/10,R=(o.cell+1)/10,F=6/(n*10),k=6/n;for(let U of E){let O=U.c.clone().sub(L).normalize(),z=U.c.distanceTo(L)/T,V=.68+.32*bt.clamp(z*.72+(U.c.y-L.y)/T*.38+.24,0,1);for(let X=0;X<P;X++){let ee=f===2?X===0?d(O.x*.55,.72,O.z*.55).normalize():d(-O.z,.28,O.x).normalize():O.clone().lerp(d(p()-.5,.45+p()*.4,p()-.5).normalize(),.55).normalize(),re=Math.abs(ee.y)>.9?d(1,0,0):d(0,1,0),Z=new W().crossVectors(ee,re).normalize().applyAxisAngle(ee,p()*6.28),ue=new W().crossVectors(ee,Z).normalize(),we=U.r*[2.1,2.45,2.25][f],Y=U.c.clone(),he=M.P.length/3,A=O.clone().lerp(d(0,.5,0),.32).normalize(),q=p(),Q=.88+p()*.24;[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]].forEach(([de,_e,ie,be])=>{let I=Y.clone().addScaledVector(Z,de*we/2).addScaledVector(ue,_e*we/2);M.P.push(I.x,I.y,I.z),M.N.push(A.x,A.y,A.z);let ne=f===2?1.08:1;M.C.push(V*Q*o.tint[0]*ne,V*Q*o.tint[1]*ne,V*Q*o.tint[2]*ne),M.UV.push(bt.lerp(C+F,R-F,ie),bt.lerp(k,1-k,be)),M.WI.push(...U.w),M.PH.push(U.ph1,U.ph2),M.LF.push(Y.x,Y.y,Y.z,q)}),M.I.push(he,he+1,he+2,he,he+2,he+3)}}}else if(o.tiered){let w=f===2?2:f===1?4:6,L=_(d(0,0,0),d((p()-.5)*.08,1,(p()-.5)*.08),m*.96,w,.02,.04),T=V=>.1*o.flex*(V/m)**2;v(L,L.map((V,X)=>o.r*(1.25-.72*X/w)),S[0],L.map(V=>[T(V.y),0,0]),0,0,!0);let M=f===2?[[.46,.98],[.7,.88],[.92,.56]]:[[.44,.96],[.62,1.05],[.79,.78],[.95,.46]];for(let V=0;V<M.length;V++){let[X,ee]=M[V],re=x(L,X),Z=f===2?2:f===1?5:7,ue=p()*6.28;for(let we=0;we<Z;we++){let Y=we/Z*6.283+V*.68+(p()-.5)*.22,he=m*o.pLen*ee*(.86+p()*.24),A=d(Math.cos(Y),.06+p()*.06,Math.sin(Y)).normalize(),q=_(re.p,A,he,f===1?2:3,.03,.08),Q=q.length-1;f<2&&(f===0||V<3)&&v(q,q.map((de,_e)=>o.r*.34*(1-.65*_e/Q)),S[1],q.map((de,_e)=>[T(re.p.y),.18*o.flex*_e/Q,0]),ue,0,!1),E.push({c:q[Q].clone().add(d(0,.15,0)),w:[T(re.p.y),.22*o.flex,.1],ph1:ue,ph2:ue+we,r:o.cl*(.78+.32*ee)}),f===0&&E.push({c:q[2].clone().add(d(0,.12,0)),w:[T(re.p.y),.14*o.flex,.06],ph1:ue,ph2:ue+we*1.7,r:o.cl*.85*ee})}E.push({c:re.p.clone().add(d(0,.28,0)),w:[T(re.p.y),.1*o.flex,.06],ph1:ue,ph2:ue*1.3,r:o.cl*(f===2?1.24:1.18)*ee})}let P=E.reduce((V,X)=>V.add(X.c),d(0,0,0)).multiplyScalar(1/Math.max(1,E.length)),C=1;E.forEach(V=>C=Math.max(C,V.c.distanceTo(P)));let R=u,F=[3,2,2][f],k=o.cell/10,U=(o.cell+1)/10,O=6/(n*10),z=6/n;for(let V of E){let X=V.c.clone().sub(P).normalize(),ee=V.c.distanceTo(P)/C,re=.62+.38*bt.clamp(ee*.68+(V.c.y-P.y)/C*.48+.26,0,1);for(let Z=0;Z<F;Z++){let ue=Z===0?d((p()-.5)*.22,.94,(p()-.5)*.22).normalize():X.clone().lerp(d(0,.42,0),.45).normalize(),we=Math.abs(ue.y)>.9?d(1,0,0):d(0,1,0),Y=new W().crossVectors(ue,we).normalize().applyAxisAngle(ue,p()*6.28),he=new W().crossVectors(ue,Y).normalize(),A=V.r*[2.05,2.38,1.92][f],q=V.c.clone(),Q=R.P.length/3,de=X.clone().lerp(d(0,1,0),.45).normalize(),_e=p(),ie=.88+p()*.24;[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]].forEach(([be,I,ne,ce])=>{let G=q.clone().addScaledVector(Y,be*A/2).addScaledVector(he,I*A/2);R.P.push(G.x,G.y,G.z),R.N.push(de.x,de.y,de.z);let j=f===2?1.08:1;R.C.push(re*ie*o.tint[0]*j,re*ie*o.tint[1]*j,re*ie*o.tint[2]*j),R.UV.push(bt.lerp(k+O,U-O,ne),bt.lerp(z,1-z,ce)),R.WI.push(...V.w),R.PH.push(V.ph1,V.ph2),R.LF.push(q.x,q.y,q.z,_e)}),R.I.push(Q,Q+1,Q+2,Q,Q+2,Q+3)}}}else{let w=m*(o.column?.92:o.trunk+.15),L=[],T=d(0,0,0),M=d((p()-.5)*.18,1,(p()-.5)*.18).normalize();for(let Y=0;Y<=6;Y++)L.push(T.clone()),M.x+=(p()-.5)*.14,M.z+=(p()-.5)*.14,M.normalize(),T=T.clone().addScaledVector(M,w/6);let P=L.map((Y,he)=>o.r*(1.25-.75*he/6)*(he===0?1.3:1)),C=Y=>.11*o.flex*(Y/m)**2,R=Y=>f===2?[Y[0],Y[Y.length-1]]:f===1&&Y.length>=5?[Y[0],Y[Math.floor(Y.length*.35)],Y[Math.floor(Y.length*.7)],Y[Y.length-1]]:Y,F=Y=>f===1&&Y.length>=5?[Y[0],Y[2],Y[4]]:R(Y);v(R(L),R(P),S[0],R(L).map(Y=>[C(Y.y),0,0]),0,0,!0);let k=f===1?Math.min(5,Math.ceil(o.nP*.65)):o.nP,U=f===1?Math.min(o.nP,o.column?8:5):o.nP,O=f===1?Math.min(o.nS,2):o.nS;for(let Y=0;Y<U;Y++){let he=o.column?.12+.86*Y/U:o.trunk+(1-o.trunk)*(Y+p()*.7)/U,A=x(L,Math.min(.98,he)),q=Y*2.39996+p()*.7,Q=o.pElev+(p()-.5)*.3,de=d(Math.cos(Q)*Math.cos(q),Math.sin(Q),Math.cos(Q)*Math.sin(q)).lerp(A.d,o.column?0:.15),_e=m*o.pLen*(.75+p()*.5)*(o.column?1-.5*he:1),ie=p()*6.28,be=o.r*(o.column?.22:.55)*(1-.4*he),I=C(A.p.y),ne=_(A.p,de,_e,4,o.droop,.3),ce=G=>.26*o.flex*(G/4)*(_e/5);if(f<2&&Y<k&&v(F(ne),F(ne.map((G,j)=>be*(1-.7*j/4))),S[1],F(ne.map((G,j)=>[I,ce(j),0])),ie,0,!1),!(f===2&&o.column&&Y%2)){for(let G=0;G<O;G++){let j=.35+.65*(G+p()*.6)/O,oe=x(ne,Math.min(.99,j)),J=p()*6.28,te=oe.d.clone().applyAxisAngle(d(p()-.5,1,p()-.5).normalize(),(p()-.5)*2.2);te.y+=o.column?-.4:.25,te.normalize();let H=_e*o.sLen*(.7+p()*.5),xe=ce(j*4),ye=be*.45*(1-.5*j),Ae=_(oe.p,te,H,3,o.droop*1.4,.4),ae=Ie=>.32*o.flex*(Ie/3)*(H/3);f===0&&v(Ae,Ae.map((Ie,Ee)=>ye*(1-.65*Ee/3)),S[2],Ae.map((Ie,Ee)=>[I,xe,ae(Ee)]),ie,J,!1);let Le=[];if(f===2)Le.push([Ae[2].clone().lerp(Ae[3],.88),ae(3)]);else if(f===0&&o.nT){for(let Ie=0;Ie<o.nT;Ie++){let Ee=.4+.6*(Ie+p()*.5)/o.nT,N=x(Ae,Math.min(.99,Ee)),D=N.d.clone().applyAxisAngle(d(p()-.5,1,p()-.5).normalize(),(p()-.5)*2.4);D.y+=.15,D.normalize();let $=H*.5*(.7+p()*.6),pe=_(N.p,D,$,2,o.droop*1.6,.5),le=ae(Ee*3);v(pe,pe.map((ve,Re)=>ye*.35*(1-.6*Re/2)),S[3],pe.map((ve,Re)=>[I,xe,le+.12*o.flex*Re/2]),ie,J,!1),Le.push([pe[2],le+.12*o.flex])}Le.push([Ae[3],ae(3)])}else Le.push([Ae[3],ae(3)]);for(let[Ie,Ee]of Le)E.push({c:Ie,w:[I,xe,Ee+.05],ph1:ie,ph2:J,r:o.cl*(.75+p()*.5)})}if(o.column||E.push({c:ne[4].clone().lerp(ne[3],.4).add(d(0,o.cl*.4,0)),w:[I,ce(3.6),.04],ph1:ie,ph2:ie*1.3,r:o.cl*1.25}),o.name==="beringin"&&f<2&&Y<5&&p()<.68){let G=ne[2].clone().lerp(ne[3],.4),j=d(G.x+(p()-.5)*.4,.05,G.z+(p()-.5)*.4),oe=[G,G.clone().lerp(j,.5).add(d((p()-.5)*.22,0,(p()-.5)*.22)),j];v(oe,[.065,.045,.055],3,[[I*.5,.06,0],[I*.25,.03,0],[0,0,0]],ie,0,!1)}}}let z=E.reduce((Y,he)=>Y.add(he.c),d(0,0,0)).multiplyScalar(1/Math.max(1,E.length)),V=0;if(E.forEach(Y=>V=Math.max(V,Y.c.distanceTo(z))),V=Math.max(V,1),f===2&&E.length){let Y=Math.min(E.length,o.column?4:o.shrub?3:4),he=E[0];for(let de of E)de.c.y>he.c.y&&(he=de);let A=[he];for(;A.length<Y;){let de=null,_e=-1;for(let ie of E){let be=1e9;for(let I of A)be=Math.min(be,ie.c.distanceTo(I.c));be>_e&&(_e=be,de=ie)}A.push(de)}let q=A.map(()=>[]);for(let de of E){let _e=0,ie=1e9;A.forEach((be,I)=>{let ne=de.c.distanceTo(be.c);ne<ie&&(ie=ne,_e=I)}),q[_e].push(de)}let Q=[];q.forEach(de=>{if(!de.length)return;let _e=de.reduce((ce,G)=>ce.add(G.c),d(0,0,0)).multiplyScalar(1/de.length),ie=0,be=0,I=0,ne=0;for(let ce of de)ie=Math.max(ie,ce.c.distanceTo(_e)+ce.r*.72),be=Math.max(be,ce.w[0]),I+=ce.w[1],ne=Math.max(ne,ce.w[2]);I/=de.length,Q.push({c:_e,w:[be,I,ne],ph1:de[0].ph1,ph2:de[0].ph2,r:Math.max(ie,o.cl*1.08)})}),E.length=0,E.push(...Q)}let X=u,ee=[4,2,2][f],re=o.cell/10,Z=(o.cell+1)/10,ue=6/(n*10),we=6/n;for(let Y of E){let he=Y.c.clone().sub(z).normalize(),A=Y.c.distanceTo(z)/V,q=f===2?.56+.44*bt.clamp(A*.62+(Y.c.y-z.y)/V*.56+.34,0,1):.66+.34*bt.clamp(A*.8+(Y.c.y-z.y)/V*.35+.2,0,1),Q=Math.atan2(he.z,he.x)+(p()-.5)*.35;for(let de=0;de<ee;de++){let _e;if(f===2){let te=Q+(de===0?.7854:-.7854)+(p()-.5)*.22,H=de===0?.62+p()*.1:.44+p()*.12,xe=Math.sqrt(Math.max(.05,1-H*H));_e=d(Math.cos(te)*xe,H,Math.sin(te)*xe).normalize()}else _e=he.clone().lerp(d(p()-.5,p()-.2,p()-.5).normalize(),.55).normalize();let ie=Math.abs(_e.y)>.9?d(1,0,0):d(0,1,0),be=new W().crossVectors(_e,ie).normalize().applyAxisAngle(_e,p()*6.28),I=new W().crossVectors(_e,be).normalize(),ne=Y.r*[2,3.05,1.82][f]*(.9+p()*.2),ce=Y.c.clone().addScaledVector(_e,(p()-.35)*Y.r*(f===2?.16:.6)).addScaledVector(he,f===2?Y.r*.08:0),G=X.P.length/3,j=f===2?he.clone().lerp(d(0,.48,0),.28).lerp(_e,.18).normalize():he.clone().lerp(_e,.3).normalize(),oe=p(),J=.85+p()*.28;[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]].forEach(([te,H,xe,ye])=>{let Ae=ce.clone().addScaledVector(be,te*ne/2).addScaledVector(I,H*ne/2);X.P.push(Ae.x,Ae.y,Ae.z),X.N.push(j.x,j.y,j.z);let ae=f===2?1.1:1;X.C.push(q*J*o.tint[0]*ae,q*J*o.tint[1]*ae,q*J*o.tint[2]*ae),X.UV.push(bt.lerp(re+ue,Z-ue,xe),bt.lerp(we,1-we,ye)),X.WI.push(...Y.w),X.PH.push(Y.ph1,Y.ph2),X.LF.push(ce.x,ce.y,ce.z,oe)}),X.I.push(G,G+1,G+2,G,G+2,G+3)}}}let y=w=>{let L=new nt;return L.setAttribute("position",new He(w.P,3)),L.setAttribute("normal",new He(w.N,3)),L.setAttribute("color",new He(w.C,3)),L.setAttribute("uv",new He(w.UV,2)),L.setAttribute("aWind",new He(w.WI,3)),L.setAttribute("aPh",new He(w.PH,2)),L.setAttribute("aLeaf",new He(w.LF,4)),L.setIndex(w.I),L.computeBoundingSphere(),L};return{wood:y(g),leaf:u.P.length?y(u):null}}return{leafAtlas:s,tree:(o,h)=>l(r[o],17+o,h)}}var l1={type:"change"},Bu={type:"start"},u1={type:"end"},x0=new Xi,h1=new mn,L3=Math.cos(70*bt.DEG2RAD),an=new W,Vn=2*Math.PI,Tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ku=1e-6,v0=class extends co{constructor(e,t=null){super(e,t),this.state=Tt.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ii.ROTATE,MIDDLE:ii.DOLLY,RIGHT:ii.PAN},this.touches={ONE:gi.ROTATE,TWO:gi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new gn,this._lastTargetPosition=new W,this._quat=new gn().setFromUnitVectors(e.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new jr,this._sphericalDelta=new jr,this._scale=1,this._panOffset=new W,this._rotateStart=new Pe,this._rotateEnd=new Pe,this._rotateDelta=new Pe,this._panStart=new Pe,this._panEnd=new Pe,this._panDelta=new Pe,this._dollyStart=new Pe,this._dollyEnd=new Pe,this._dollyDelta=new Pe,this._dollyDirection=new W,this._mouse=new Pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=F3.bind(this),this._onPointerDown=D3.bind(this),this._onPointerUp=N3.bind(this),this._onContextMenu=G3.bind(this),this._onMouseWheel=B3.bind(this),this._onKeyDown=O3.bind(this),this._onTouchStart=z3.bind(this),this._onTouchMove=H3.bind(this),this._onMouseDown=U3.bind(this),this._onMouseMove=k3.bind(this),this._interceptControlDown=V3.bind(this),this._interceptControlUp=W3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Tt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(l1),this.update(),this.state=Tt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;an.copy(t).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===Tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Vn:n>Math.PI&&(n-=Vn),s<-Math.PI?s+=Vn:s>Math.PI&&(s-=Vn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),t.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let c=an.length();a=this._clampDistance(c*this._scale);let l=c-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let c=new W(this._mouse.x,this._mouse.y,0);c.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let o=new W(this._mouse.x,this._mouse.y,0);o.unproject(this.object),this.object.position.sub(o).add(c),this.object.updateMatrixWorld(),a=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(x0.origin.copy(this.object.position),x0.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(x0.direction))<L3?this.object.lookAt(this.target):(h1.setFromNormalAndCoplanarPoint(this.object.up,this.target),x0.intersectPlane(h1,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ku||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ku||this._lastTargetPosition.distanceToSquared(this.target)>ku?(this.dispatchEvent(l1),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Vn/60*this.autoRotateSpeed*e:Vn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){an.setFromMatrixColumn(t,0),an.multiplyScalar(-e),this._panOffset.add(an)}_panUp(e,t){this.screenSpacePanning===!0?an.setFromMatrixColumn(t,1):(an.setFromMatrixColumn(t,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(e),this._panOffset.add(an)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;an.copy(s).sub(this.target);let r=an.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,c=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,c=(e.pageY+t.y)*.5;this._updateZoomParameters(a,c)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Pe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function D3(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function F3(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function N3(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(u1),this.state=Tt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function U3(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Tt.DOLLY;break;case ii.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Tt.ROTATE}break;case ii.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Tt.PAN}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(Bu)}function k3(i){switch(this.state){case Tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function B3(i){this.enabled===!1||this.enableZoom===!1||this.state!==Tt.NONE||(i.preventDefault(),this.dispatchEvent(Bu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(u1))}function O3(i){this.enabled!==!1&&this._handleKeyDown(i)}function z3(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case gi.ROTATE:if(this.enableRotate===!1){this.state=Tt.NONE;break}this._handleTouchStartRotate(i),this.state=Tt.TOUCH_ROTATE;break;case gi.PAN:if(this.enablePan===!1){this.state=Tt.NONE;break}this._handleTouchStartPan(i),this.state=Tt.TOUCH_PAN;break;default:this.state=Tt.NONE}break;case 2:switch(this.touches.TWO){case gi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Tt.TOUCH_DOLLY_PAN;break;case gi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Tt.TOUCH_DOLLY_ROTATE;break;default:this.state=Tt.NONE}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(Bu)}function H3(i){switch(this._trackPointer(i),this.state){case Tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Tt.NONE}}function G3(i){this.enabled!==!1&&i.preventDefault()}function V3(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function W3(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ou=new mn,_0=new Ys,ha=new Pe,zu=new W,y0=class extends v0{constructor(e,t){super(e,t),this.screenSpacePanning=!1,this.mouseButtons={LEFT:ii.PAN,MIDDLE:ii.DOLLY,RIGHT:ii.ROTATE},this.touches={ONE:gi.PAN,TWO:gi.DOLLY_ROTATE},this._panWorldStart=new W}_handleMouseDownPan(e){if(super._handleMouseDownPan(e),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;Ou.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();ha.x=(e.clientX-n.left)/n.width*2-1,ha.y=-((e.clientY-n.top)/n.height)*2+1,_0.setFromCamera(ha,this.object),_0.ray.intersectPlane(Ou,this._panWorldStart)}_handleMouseMovePan(e){if(this.screenSpacePanning===!0){super._handleMouseMovePan(e);return}let n=this.domElement.getBoundingClientRect();ha.x=(e.clientX-n.left)/n.width*2-1,ha.y=-((e.clientY-n.top)/n.height)*2+1,_0.setFromCamera(ha,this.object),_0.ray.intersectPlane(Ou,zu)&&(zu.sub(this._panWorldStart),this._panOffset.copy(zu).negate(),this.update())}};var ua={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var $n=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},q3=new Ki(-1,1,1,-1,0,1),Hu=class extends nt{constructor(){super(),this.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new He([0,2,0,0,2,0],2))}},X3=new Hu,Ps=class{constructor(e){this._mesh=new wt(X3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,q3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var fa=class extends $n{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Jt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Qi.clone(e.uniforms),this.material=new Jt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ps(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Yo=class extends $n{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,c;this.inverse?(a=0,c=1):(a=1,c=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(c),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},M0=class extends $n{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var S0=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Pe);this._width=n.width,this._height=n.height,t=new $t(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fa(ua),this.copyPass.material.blending=Ji,this.timer=new oo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let c=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(c.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(c.EQUAL,1,4294967295)}this.swapBuffers()}Yo!==void 0&&(a instanceof Yo?n=!0:a instanceof M0&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var w0=class extends $n{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ze}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var f1={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var da=class i extends $n{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Pe(e.x,e.y):new Pe(256,256),this.clearColor=new ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new $t(r,a,{type:nn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new $t(r,a,{type:nn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new $t(r,a,{type:nn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let c=f1;this.highPassUniforms=Qi.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Jt({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Pe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let o=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=o,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Qi.clone(ua.uniforms),this.blendMaterial=new Jt({uniforms:this.copyUniforms,vertexShader:ua.vertexShader,fragmentShader:ua.fragmentShader,premultipliedAlpha:!0,blending:Zi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ze,this._oldClearAlpha=1,this._basic=new In,this._fsQuad=new Ps(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Pe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let c=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),c=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let c=t[a],l=a+1<e?t[a+1]:0,o=c+l;s.push((a*c+(a+1)*l)/o),r.push(o)}return new Jt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Pe(.5,.5)},direction:{value:new Pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Jt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};da.BlurDirectionX=new Pe(1,0);da.BlurDirectionY=new Pe(0,1);var Ko={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var E0=class extends $n{constructor(){super(),this.isOutputPass=!0,this.uniforms=Qi.clone(Ko.uniforms),this.material=new qr({name:Ko.name,uniforms:this.uniforms,vertexShader:Ko.vertexShader,fragmentShader:Ko.fragmentShader}),this._fsQuad=new Ps(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Zs?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===mo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===po&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var _1=106.83514670871315,y1=-6.181184035345233,M1=110672.82753326274,S1=110540,w1=(i,e)=>[(i-_1)*M1,(e-y1)*S1],Gu=260,ht=i=>document.getElementById(i);function Di(i,e){ht("loading").classList.contains("failed")||(ht("loadtxt").textContent=i,ht("percent").textContent=e+"%",ht("loadbar").setAttribute("aria-valuenow",e),ht("loadbar").style.setProperty("--progress",e/100))}var Fi=()=>new Promise(i=>requestAnimationFrame(i)),d1=7,Qn=()=>(d1=d1*1664525+1013904223>>>0)/4294967296,_i=i=>{let e=Math.imul(i^2654435769,2246822507);return e^=e>>>13,e=Math.imul(e,3266489909),e^=e>>>16,(e>>>0)/4294967296},_n=(i,e,t)=>i<e?e:i>t?t:i,p1=i=>new ze(i);async function j3(i){let e=await fetch(i);if(!e.ok)throw new Error("Gagal memuat "+i);let t=new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),n=0,s=0,r=0,a=()=>{let h=0,f=1,p;do p=t[n++],h+=(p&127)*f,f*=128;while(p&128);return h%2?-(h+1)/2:h/2},c=()=>{let h=a(),f=new Float32Array(h*2);for(let p=0;p<h;p++)s+=a(),r+=a(),f[p*2]=s/2,f[p*2+1]=r/2;return f},l={};l.boundary=c();let o=a();l.buildings=new Array(o);for(let h=0;h<o;h++){let f=a(),p=a()/10,d=a(),g=[c()];for(let u=0;u<d;u++)g.push(c());l.buildings[h]={id:h,kind:f,h:p,rings:g}}for(let h of["roads","rails"]){o=a(),l[h]=[];for(let f=0;f<o;f++)l[h].push({cls:a(),pts:c()})}o=a(),l.waterPolys=[];for(let h=0;h<o;h++){let f=a(),p=[c()];for(let d=0;d<f;d++)p.push(c());l.waterPolys.push(p)}o=a(),l.waterLines=[];for(let h=0;h<o;h++)l.waterLines.push({cls:a(),pts:c()});o=a(),l.greens=[];for(let h=0;h<o;h++){let f=a(),p=a(),d=[c()];for(let g=0;g<p;g++)d.push(c());l.greens.push({cls:f,rings:d})}return l.trees=c(),l}var Xu=(i,e)=>new Pe(i[e*2],i[e*2+1]);function E1(i){let e=i[0],t=e.length/2;if(i.length===1&&t===3)return{flat:e,idx:[0,1,2]};if(i.length===1&&t===4)return{flat:e,idx:[0,1,2,0,2,3]};let n=[],s=[];for(let l=0;l<t;l++)n.push(Xu(e,l));for(let l=1;l<i.length;l++){let o=[];for(let h=0;h<i[l].length/2;h++)o.push(Xu(i[l],h));s.push(o)}let r=Vi.triangulateShape(n,s),a=[...n,...s.flat()],c=new Float32Array(a.length*2);return a.forEach((l,o)=>{c[o*2]=l.x,c[o*2+1]=l.y}),{flat:c,idx:r.flat()}}function Y3(i,e){let t=[],n=[];for(let r of i){let{flat:a,idx:c}=E1(r),l=t.length/3;for(let o=0;o<a.length/2;o++)t.push(a[o*2],e,-a[o*2+1]);for(let o=0;o<c.length;o+=3){let h=c[o],f=c[o+1],p=c[o+2];(a[f*2]-a[h*2])*(a[p*2+1]-a[h*2+1])-(a[f*2+1]-a[h*2+1])*(a[p*2]-a[h*2])>=0?n.push(l+h,l+f,l+p):n.push(l+h,l+p,l+f)}}let s=new nt;return s.setAttribute("position",new He(t,3)),s.setAttribute("normal",new He(new Float32Array(t.length).map((r,a)=>a%3===1?1:0),3)),s.setIndex(n),s}function Vu(i,e){let t=Math.min(bt.smoothstep(e,280,480),1-bt.smoothstep(e,1840,2120));return 1.3+(i>-790&&i<-410?10*t:0)}function K3(i){let e=i.length/2,t=null;for(let p=0;p<e;p++){let d=(p+1)%e,g=i[d*2]-i[p*2],u=i[d*2+1]-i[p*2+1],b=Math.hypot(g,u);if(b<.5)continue;g/=b,u/=b;let m=1e9,v=-1e9,_=1e9,x=-1e9;for(let S=0;S<e;S++){let y=i[S*2],w=i[S*2+1],L=y*g+w*u,T=-y*u+w*g;L<m&&(m=L),L>v&&(v=L),T<_&&(_=T),T>x&&(x=T)}let E=(v-m)*(x-_);(!t||E<t.ar)&&(t={ar:E,dx:g,dy:u,a0:m,a1:v,b0:_,b1:x})}if(!t)return null;let{dx:n,dy:s,a0:r,a1:a,b0:c,b1:l}=t,o=(r+a)/2,h=(c+l)/2,f={cx:o*n-h*s,cy:o*s+h*n,ux:n,uy:s,a:(a-r)/2,b:(l-c)/2,ar:t.ar};return f.b>f.a&&(f={...f,ux:-s,uy:n,a:f.b,b:f.a}),f}function m1(i){let e=0,t=i.length/2;for(let n=0;n<t;n++){let s=(n+1)%t;e+=i[n*2]*i[s*2+1]-i[s*2]*i[n*2+1]}return e/2}function Zo(i,e,t){let n=!1,s=i.length/2;for(let r=0,a=s-1;r<s;a=r++){let c=i[r*2],l=i[r*2+1],o=i[a*2],h=i[a*2+1];l>t!=h>t&&e<(o-c)*(t-l)/(h-l)+c&&(n=!n)}return n}function J3(i,e,t){let n=i===0&&e<90;return i===3||t<(n?.38:.08)?7:t<(n?.72:.2)?8:t<.72?5:t<.92?6:7}function Z3(i,e){let t=Math.max(128,i.length*(e?18:60)),n=new Float32Array(t*3),s=new Int8Array(t*3),r=new Int16Array(t*2),a=new Uint8Array(t*4),c=new Float32Array(t),l=new Uint32Array(t*2),o=()=>{t*=2;let M=(P,C)=>{let R=new P.constructor(t*C);return R.set(P),R};n=M(n,3),s=M(s,3),r=M(r,2),a=M(a,4),c=M(c,1)},h=0,f=0,p=(...M)=>{if(f+M.length>l.length){let P=new Uint32Array(l.length*2);P.set(l),l=P}for(let P of M)l[f++]=P},d={style:0,H:0,sd:0},g=0,u=(M,P,C,R,F,k)=>(h>=t&&o(),n[h*3]=M,n[h*3+1]=P,n[h*3+2]=-C,s[h*3]=R*127,s[h*3+1]=F*127,s[h*3+2]=-k*127,r[h*2]=d.x,r[h*2+1]=d.z,a[h*4+1]=d.style,a[h*4+2]=Math.min(255,Math.round(d.H/1.5)),a[h*4+3]=d.sd,c[h]=g,h++),b=(M,P,C,R)=>p(M,P,C,M,C,R),m=(M,P,C,R=1)=>{let F=M.length/2;for(let k=0;k<F;k++){let U=(k+1)%F,O=M[k*2],z=M[k*2+1],V=M[U*2],X=M[U*2+1],ee=Math.hypot(V-O,X-z)||1,re=(X-z)/ee*R,Z=-(V-O)/ee*R,ue=u(O,P,z,re,0,Z);g+=ee;let we=u(V,P,X,re,0,Z),Y=u(V,C,X,re,0,Z);g-=ee;let he=u(O,C,z,re,0,Z);g+=ee,R>0?b(ue,we,Y,he):b(ue,he,Y,we)}},v=(M,P)=>{let{flat:C,idx:R}=E1(M),F=h;for(let k=0;k<C.length/2;k++)u(C[k*2],P,C[k*2+1],0,1,0);for(let k=0;k<R.length;k+=3){let U=R[k],O=R[k+1],z=R[k+2];(C[O*2]-C[U*2])*(C[z*2+1]-C[U*2+1])-(C[O*2+1]-C[U*2+1])*(C[z*2]-C[U*2])>=0?p(F+U,F+O,F+z):p(F+U,F+z,F+O)}},_=(M,P)=>{let C=M.length/2,R=new Array(C*2);for(let F=0;F<C;F++){let k=(F+C-1)%C,U=(F+1)%C,O=M[F*2]-M[k*2],z=M[F*2+1]-M[k*2+1],V=Math.hypot(O,z)||1,X=M[U*2]-M[F*2],ee=M[U*2+1]-M[F*2+1],re=Math.hypot(X,ee)||1,Z=z/V,ue=-O/V,we=ee/re,Y=-X/re,he=Z+we,A=ue+Y,q=1+Z*we+ue*Y;q<.3?(he=we,A=Y):(he/=q,A/=q),R[F*2]=M[F*2]-he*P,R[F*2+1]=M[F*2+1]-A*P}return R},x=(M,P,C)=>{if(C>0){let R=P+C;for(let F of M){let k=_(F,.35);m(k,P,R,-1);let U=F.length/2,O=h;for(let z=0;z<U;z++)u(F[z*2],R,F[z*2+1],0,1,0),u(k[z*2],R,k[z*2+1],0,1,0);for(let z=0;z<U;z++){let V=(z+1)%U;b(O+z*2,O+z*2+1,O+V*2+1,O+V*2)}}}v(M,P)},E=(M,P,C,R,F,k,U,O,z)=>{let V=R-M,X=F-P,ee=k-C,re=U-M,Z=O-P,ue=z-C,we=X*ue-ee*Z,Y=ee*re-V*ue,he=V*Z-X*re,A=Math.hypot(we,Y,he)||1;return Y<0&&(we=-we,Y=-Y,he=-he),[we/A,Y/A,he/A]},S=M=>{let[P,C,R]=E(...M[0],...M[1],...M[2]),F=M[1][0]-M[0][0],k=M[1][2]-M[0][2],U=Math.hypot(F,k)||1;F/=U,k/=U;let O=h;for(let Z of M)g=(Z[0]-M[0][0])*F+(Z[2]-M[0][2])*k,u(Z[0],Z[1],Z[2],P,C,R);let z=M[1][0]-M[0][0],V=-(M[1][2]-M[0][2]),X=M[2][0]-M[0][0],ee=-(M[2][2]-M[0][2]),re=V*X-z*ee>0;for(let Z=1;Z+1<M.length;Z++)re?p(O,O+Z,O+Z+1):p(O,O+Z+1,O+Z)},y=M=>{let[P,C,R]=M,F=C[2]-P[2],k=-(C[0]-P[0]),U=Math.hypot(F,k)||1;F/=U,k/=U;let O=h;u(P[0],P[1],P[2],F,0,k),u(C[0],C[1],C[2],F,0,k),u(R[0],R[1],R[2],F,0,k),p(O,O+1,O+2,O,O+2,O+1)},w=(M,P,C)=>{let F=M.a+.45,k=M.b+.45,U=_n(M.b*.62,1.1,4.2),O=(X,ee,re)=>[M.cx+M.ux*X-M.uy*ee,re,M.cy+M.uy*X+M.ux*ee],z=P-.15,V=P+U;if(C){let X=M.a+.25;S([O(-X,-k,z),O(X,-k,z),O(X,0,V),O(-X,0,V)]),S([O(X,k,z),O(-X,k,z),O(-X,0,V),O(X,0,V)]),d.style=4,y([O(M.a,-M.b,P),O(M.a,M.b,P),O(M.a,0,P+U*M.b/k)]),y([O(-M.a,M.b,P),O(-M.a,-M.b,P),O(-M.a,0,P+U*M.b/k)])}else{let X=Math.max(0,F-k);S([O(-F,-k,z),O(F,-k,z),O(X,0,V),O(-X,0,V)]),S([O(F,k,z),O(-F,k,z),O(-X,0,V),O(X,0,V)]),S([O(F,-k,z),O(F,k,z),O(X,0,V)]),S([O(-F,k,z),O(-F,-k,z),O(-X,0,V)])}},L=(M,P,C,R,F,k,U,O,z)=>{let V=[];for(let[X,ee]of[[-1,-1],[1,-1],[1,1],[-1,1]])V.push(M+F*C*X-k*R*ee,P+k*C*X+F*R*ee);return m(V,U,O),z&&v([V],O),V};i.forEach(M=>{let P=M.id;if(e&&M.h<14&&P%4&&Math.abs(m1(M.rings[0]))<480)return;let C=_i(P),R=_i(P+7777),F=_i(P+31337),k=_i(P+4242),U=_i(P+999),O=M.h,z=M.rings[0],V=z.length/2,X=M.kind===0?0:M.kind===2?F<.6?2:F<.8?1:3:M.kind===1?O<12?F<.5?0:1:F<.55?1:F<.8?3:2:M.kind===4?3:0;d={style:X,H:O,sd:F*9973*255&255},g=0;let ee=Math.abs(m1(z)),re=V<=80?K3(z):null,Z=re?ee/(4*re.a*re.b):0;if(d.x=Math.round(re?.cx??z[0]),d.z=-Math.round(re?.cy??z[1]),e){m(z,0,O),v(M.rings,O);return}let ue=re&&M.rings.length===1&&Z>.72,we=M.kind===0||M.kind===1&&O<10&&ee<900&&k<.55||M.kind===3&&ee<1500;if(ue&&we&&re.b>=1.6&&re.b<14&&U>(M.kind===0?.12:0)){m(z,0,O);let he=J3(M.kind,ee,_i(P+555));d.style=he,w(re,O,M.kind!==3&&k>.62);return}if(ue&&M.kind===2&&ee>900&&O>45&&re.b>14){let A=_n(Math.round(O*.22/4)*4,12,24);d.style=1,d.H=A+1.1,m(z,0,A+1.1),x(M.rings,A,1.1);let q=.5+.3*U,Q=.6+.3*C,de=re.a*q,_e=re.b*Q,ie=(re.a-de)*(R*2-1)*.8;d.style=X,d.H=O+1.2;let be=L(re.cx+re.ux*ie,re.cy+re.uy*ie,de,_e,re.ux,re.uy,A,O+1.2,null);x([be],O,1.2),d.style=4,d.H=0,L(re.cx+re.ux*ie,re.cy+re.uy*ie,de*.45,_e*.5,re.ux,re.uy,O,O+3.5+2*F,!0);return}let Y=O>=6||M.kind!==0?O>40?1.3:1:.6;d.H=O+Y;for(let he of M.rings)m(he,0,O+Y);if(M.kind===4){v(M.rings,O+Y);return}if(x(M.rings,O,Y),re&&O>=9&&ee>220){d.style=4,d.H=0;let he=ee>2500?3:ee>800?2:1;for(let A=0;A<he;A++){let q=_i(P*7+A*3+1)*2-1,Q=_i(P*11+A*5+2)*2-1,de=re.cx+re.ux*q*re.a*.55-re.uy*Q*re.b*.55,_e=re.cy+re.uy*q*re.a*.55+re.ux*Q*re.b*.55,ie=_n(re.a*(.12+.12*_i(P+A*17)),1.5,9),be=_n(re.b*(.14+.14*_i(P+A*29)),1.5,7);!Zo(z,de,_e)||!Zo(z,de+re.ux*ie,_e+re.uy*ie)||!Zo(z,de-re.ux*ie,_e-re.uy*ie)||L(de,_e,ie,be,re.ux,re.uy,O,O+2.2+2*_i(P+A*13),!0)}}});let T=new nt;return T.setAttribute("position",new $e(n.slice(0,h*3),3)),T.setAttribute("normal",new $e(s.slice(0,h*3),3,!0)),T.setAttribute("aCenter",new $e(r.slice(0,h*2),2)),T.setAttribute("aInfo",new $e(a.slice(0,h*4),4)),T.setAttribute("aU",new $e(c.slice(0,h),1)),T.setIndex(new $e(h<65535?new Uint16Array(l.subarray(0,f)):l.slice(0,f),1)),T.computeBoundingSphere(),T}var P0=Gt;function $3(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Gs(i)}var ef=ht("c"),yn=new t0({canvas:ef,antialias:!0,powerPreference:"high-performance"});yn.toneMapping=Zs;yn.toneMappingExposure=1.26;var mr=!1,T1=()=>yn.setPixelRatio(mr?1:_n(devicePixelRatio,1.25,1.75));T1();yn.setSize(innerWidth,innerHeight,!1);yn.shadowMap.enabled=!0;yn.shadowMap.type=Ks;yn.shadowMap.autoUpdate=!1;var Si=new Na;Si.fog=new Fa(12573166,8e3,3e4);var tf=9,ss=Math.tan(bt.degToRad(17.5))/Math.tan(bt.degToRad(tf/2)),_t=new Cn(tf,innerWidth/innerHeight,5,16e4);function Q3(){Xt=null;let i=ss;ss=Math.tan(bt.degToRad(17.5))/Math.tan(bt.degToRad(_t.fov/2)),_t.position.sub(At.target).multiplyScalar(ss/i).add(At.target),At.minDistance=170*ss,At.maxDistance=54e4*ss}var N0=()=>_t.position.distanceTo(At.target)/ss,At=new y0(_t,ef);At.enableDamping=!0;At.dampingFactor=.08;At.maxPolarAngle=1.38;At.minDistance=170*ss;At.maxDistance=54e4*ss;At.zoomToCursor=!0;function is(i,e,t,n,s,r=0,a=!0){let c=new W(i,r,e),l=t/(2*Math.tan(bt.degToRad(_t.fov/2)))*(a?Math.max(1,1.35/_t.aspect):1);return{pos:new W().setFromSphericalCoords(l,bt.degToRad(90-s),bt.degToRad(n)).add(c),tgt:c}}var ju=()=>is(-540,-940,840,48,35),g1=()=>is(-1370,1480,765,45,32,72),b1=()=>is(-630,4900,34800,0,64),A1={bogor:["Kota Bogor",106.7985,-6.598,2150],cibinong:["Cibinong",106.839,-6.479,1850],parung:["Parung Panjang",106.569846,-6.3442,1300],depok:["Depok",106.824,-6.39,1700],ui:["Universitas Indonesia",106.8279,-6.362,1650],harjamukti:["Harjamukti",106.89567,-6.373893,1250],tangerang:["Kota Tangerang",106.632011,-6.17694,1750],cisauk:["Cisauk",106.641626,-6.3244,1250],bsd:["BSD City",106.6504,-6.302,1800],serpong:["Serpong",106.665584,-6.320153,1400],sudimara:["Sudimara",106.712647,-6.296844,1250],bekasi:["Kota Bekasi",106.998743,-6.236214,1750],cikarang:["Cikarang",107.145129,-6.255314,1650],jatimulya:["Jati Mulya",107.021665,-6.264126,1300],rangkas:["Rangkasbitung",106.251525,-6.3527,1100]},eM={gbk:[106.8026,-6.2185,865],scbd:[106.8092,-6.22585,950],dukuh:[106.8228,-6.201,850],grogol:[106.79,-6.167,1120],banteng:[106.8352,-6.1701,600],senayan:[106.7991,-6.226,920],pusat:[106.83008,-6.17212,880],barat:[106.7902,-6.1772,2400],utara:[106.851,-6.127,2850],timur:[106.8992,-6.2238,2100],selatan:[106.8012,-6.2445,990],seribu:[106.614,-5.746,1350],tidung:[106.502,-5.799,2100],pari:[106.619,-5.858,1800],sebira:[106.46094,-5.20471,1250]},Wu={gbkRun:[-3474,4213,109,46,30,3],monas:[-884,-606,130,33,33,7],gondangdia:[-311,569,111,-18,52,2],plaza:[-1413,1448,111,31,36,5],borobudur:[48,-1054,113,-143,38,7]},R1=ju();_t.position.copy(R1.pos);At.target.copy(R1.tgt);var Yu=Zp();Si.add(Yu);var gr=new S0(yn),ci=new Ki,C1=new w0(Si,_t);gr.addPass(C1);var Ku=new da(new Pe(innerWidth/2,innerHeight/2),.4,.35,.92);gr.addPass(Ku);var nf=new fa(em);gr.addPass(nf);gr.addPass(new E0);var dr=!0,sf=()=>{yn.setSize(innerWidth,innerHeight,!1),gr.setPixelRatio(yn.getPixelRatio()),gr.setSize(innerWidth,innerHeight),nf.uniforms.uRes.value.set(innerWidth*yn.getPixelRatio(),innerHeight*yn.getPixelRatio())};sf();addEventListener("resize",()=>{sf(),_t.aspect=innerWidth/innerHeight,_t.updateProjectionMatrix()});var pa=new so(13624053,7037004,1.3),dn=new ao(16777215,2.2);dn.castShadow=!0;dn.shadow.mapSize.set(2048,2048);dn.shadow.radius=1.1;dn.shadow.bias=-55e-6;dn.shadow.normalBias=.55;Si.add(pa,dn,dn.target);var yi=new On,Mi=new On;Si.add(yi);yi.add(Mi);var Rt={},vn=new na;function D0(i,e,t=!1){let n=new wt(i,e);return n.receiveShadow=!0,n.castShadow=t,n}var Is={flat(i,e,t,n=vn){n.batch(yi,i,s=>ri(s[0],e),s=>D0(Y3(s,e),t),{},1100)},lines(i,e,t,n=!1,s=vn,r={}){let a=t===Rt.major?"major":t===Rt.minor?"minor":t===Rt.river?"river":"rail";i=s0(i),a==="major"&&Rp(i),s.batch(yi,ir(i),c=>ri(c.pts,typeof e=="function"?12:e,c.w),c=>D0(ta(c,e,a),t,n),r,1100)}},tM=(i,e=0,t={})=>new tn({color:i,polygonOffset:e>0,polygonOffsetFactor:-e,polygonOffsetUnits:-e*2,...t}),Pt,Ls,P1,I1,I0,Wn,Ju=0,T0,ma=[],Zu,$u,L1=ht("pedestrians").valueAsNumber/100,Ni;async function nM(){var T;let i="Memuat peta Jabodetabek\u2026",e=0;Di(i,5),Object.assign(Gt,Vp(yn));let t,n,s;[Pt,Ls,T0,I1,t,n,s]=await Promise.all([j3("data/jakpus.bin.gz"),xm(),rM(),Dm(Mi,pr,()=>{ga=null}),Um().catch(M=>(console.warn(M),[[],[]])),dm(),tm()].map(async M=>{let P=await M;return Di(i,5+5*++e),P})),await Fi(),Di("Membentuk daratan\u2026",40);let[r,a,c,l,o]=Ls.grid,h=new hn(Ls.mask,r,a,Ri);h.magFilter=Ft,h.minFilter=Tn,h.generateMipmaps=!0,h.needsUpdate=!0,rr.uMetro.value=h,rr.uMetroXf.value.set(c,l,r*o,a*o),Rt.land=o0(T0,"#8f8a80","land"),Rt.soil=new tn({vertexColors:!0});function f(M,P=0){vn.batch(yi,M,C=>{let R=ri(C,0);return R.min.y=-Gu,R},C=>{let R=C.map(V=>{let X=[];for(let ee=0;ee<V.length/2;ee++)X.push(Xu(V,ee));return new Ti(X)}),F=new Yi(R,{depth:Gu,bevelEnabled:!1,curveSegments:1});F.rotateX(-Math.PI/2),F.translate(0,-Gu+P,0),F.deleteAttribute("uv");let k=F.attributes.position,U=new Uint8Array(k.count*3),O=p1("#7a5a3c"),z=p1("#3b2a1d");for(let V=0;V<k.count;V++){let X=k.getY(V)<0?z:O;U[V*3]=X.r*255,U[V*3+1]=X.g*255,U[V*3+2]=X.b*255}return F.setAttribute("color",new $e(U,3,!0)),D0(F,[Rt.land,Rt.soil])},{},4e3)}f(Ls.land);let p=new wt(new Kn(6e5,6e5),Po(0,"#0e2830",.45));p.rotation.x=-Math.PI/2,p.position.y=-5,p.receiveShadow=!0,yi.add(p),await Fi(),Di("Menggambar jalan dan sungai\u2026",48);let d=["#c4d0a8","#d2dcb4","#c8d8a8","#b8bca4","#9aa888","#d8d2c2"];Rt.park=o0(T0,d[0],"green",1);let g={};for(let M of Pt.greens)(g[T=M.cls]||(g[T]=[])).push(M.rings);for(let M in g){let P=M==5?Jp("#a5a7a4",{amt:.24,scale:.24,layer:1,plaza:!0}):o0(T0,d[M],"green",1);Is.flat(g[M],.3+M*.05,P)}Rt.water=Po(2,"#123444",.4,1),Rt.river=Po(2,"#284239",.35,0),Rt.pond=Po(2,"#183828",.32,2),Is.flat(Pt.waterPolys,.6,Rt.pond);let u=[16,10,3.5],b=Pt.waterLines.map(M=>({pts:M.pts,w:u[M.cls]})),m=[22,20,16,12,9,6,4.5],v=Pt.roads.filter(M=>M.cls>=5).map(M=>({pts:M.pts,w:m[M.cls]})),_=Pt.roads.filter(M=>M.cls<5).map(M=>({pts:M.pts,w:m[M.cls]}));Rt.minor=ts("#66686a","minor",3),Rt.major=ts("#45484c","major",4);let x=Pt.rails.map(M=>({pts:M.pts,w:4.2})),E=x.filter(M=>M.pts.some((P,C,R)=>!(C%2)&&Vu(P,R[C+1])>1.3));Is.lines(E.map(M=>({pts:M.pts,w:6.2})),(M,P)=>Vu(M,P)-.18,tM("#b2b5b6",2),!0),Is.lines(x,Vu,ts("#645a51","rail",5)),await Fi(),Di("Menyusun bangunan\u2026",56),Ju=Pt.buildings.length;let S=Bo(jp());vn.batch(Mi,Pt.buildings,M=>ri(M.rings[0],M.h+7,2),(M,P)=>{let C=D0(Z3(M,P===2),S,!0);return C.customDepthMaterial=h0,C},{scaled:!0,level:M=>M.height>15e3?0:M.height>6500?2:1},420),await Fi(),Di("Menanam pepohonan\u2026",65),await Fi();let y=nm(s);iM(y),Pt.trees=null,Di("Menyatukan kawasan Jabodetabek\u2026",72),await Fi(),Is.lines(b,.65,Rt.river),Is.lines(_,1.1,Rt.major),Is.lines(v,.9,Rt.minor),im(yi,vn,s),Ju+=Ls.tiles.reduce((M,P)=>M+P.count,0),aM();let[w,L]=t;pm(n,s),Wn=mm(yi,vn,n),Zu=km(ma,w,ht("labels-layer"),ht("labelCategory"),M=>{if(M.stop)return Wn.selectStop(M.stop);let P=new W(M.x,M.d?0:M.y*Mi.scale.y*.38,M.z),C=M.d??Math.max(275,M.y*Mi.scale.y*1.75);N1(P,Math.min(N0(),C))},Wn),$u=s1(yi,L),x1(),await Fi(),Di("Menyiapkan lalu lintas\u2026",84),I0=om(yi,Pt.roads,D1,n.routes,s,y),Rt.head=I0.head,P1=Fm(Ls,vn,yi,Mi,Rt,{surfaces:Is,rail:ts("#8a7c6d","rail",5),inside:Zo,onDeck:y,lights:x1,traffic:I0,addPlaces:Zu.addPlaces,addWalks:$u.addWalks}),cM()}function iM(i){let e=1e9,t=1e9,n=-1e9,s=-1e9,r=Pt.boundary;for(let C=0;C<r.length;C+=2)e=Math.min(e,r[C]),n=Math.max(n,r[C]),t=Math.min(t,r[C+1]),s=Math.max(s,r[C+1]);let a=(C,R,F)=>{let k=!1;for(let U=0,O=C.length/2-1;U<C.length/2;O=U++){let z=C[U*2],V=C[U*2+1],X=C[O*2],ee=C[O*2+1];V>F!=ee>F&&R<(X-z)*(F-V)/(ee-V)+z&&(k=!k)}return k},c=4,l=Math.ceil((n-e)/c)+1,o=Math.ceil((s-t)/c)+1,h=new Uint8Array(l*o),f=(C,R)=>((R-t)/c|0)*l+((C-e)/c|0),p=(C,R,F,k)=>{let U=_n((C-e)/c|0,0,l-1),O=_n((F-e)/c|0,0,l-1),z=_n((R-t)/c|0,0,o-1),V=_n((k-t)/c|0,0,o-1);for(let X=z;X<=V;X++)h.fill(1,X*l+U,X*l+O+1)};for(let C of Pt.buildings){let R=C.rings[0],F=1e9,k=1e9,U=-1e9,O=-1e9;for(let z=0;z<R.length;z+=2)F=Math.min(F,R[z]),U=Math.max(U,R[z]),k=Math.min(k,R[z+1]),O=Math.max(O,R[z+1]);p(F,k,U,O)}let d=[22,20,16,12,9,6,4.5],g=(C,R)=>{for(let F=0;F<C.length/2-1;F++){let k=C[F*2],U=C[F*2+1],O=C[F*2+2],z=C[F*2+3],V=Math.hypot(O-k,z-U),X=Math.ceil(V/3);for(let ee=0;ee<=X;ee++){let re=k+(O-k)*ee/X,Z=U+(z-U)*ee/X;p(re-R,Z-R,re+R,Z+R)}}};for(let C of Pt.roads)g(C.pts,d[C.cls]/2);for(let C of Pt.rails)g(C.pts,4);for(let C of Pt.waterLines)g(C.pts,8);let u=C=>{let R=C[0],F=1e9,k=1e9,U=-1e9,O=-1e9;for(let z=0;z<R.length;z+=2)F=Math.min(F,R[z]),U=Math.max(U,R[z]),k=Math.min(k,R[z+1]),O=Math.max(O,R[z+1]);for(let z=k;z<O;z+=c)for(let V=F;V<U;V+=c)a(R,V,z)&&p(V,z,V,z)};for(let C of Pt.greens)(C.cls===5||C.cls===1)&&u(C.rings);for(let C of Pt.waterPolys)u(C);{let[C,R]=w1(106.82715,-6.17539);p(C-75,R-75,C+75,R+75)}let b=(C,R)=>C>e&&C<n&&R>t&&R<s&&!h[f(C,R)],m=(C,R)=>{h[f(C,R)]=1},v=[],_=(C,R,F)=>{b(C,R)&&a(r,C,R)&&!i(C,R)&&Math.hypot(C+1341,R+1522)>44&&!(Math.max(Math.abs(C+885),Math.abs(R-640))<215&&(Math.min(Math.abs(C+885),Math.abs(R-640))<29||Math.hypot(C+885,R-640)<155))&&(m(C,R),v.push([C,R,F]))};for(let C=0;C<Pt.trees.length/2;C++)_(Pt.trees[C*2],Pt.trees[C*2+1],1.1);for(let C of Pt.greens){if(![0,2,3,4].includes(C.cls))continue;let R=C.rings[0],F=1e9,k=1e9,U=-1e9,O=-1e9;for(let V=0;V<R.length;V+=2)F=Math.min(F,R[V]),U=Math.max(U,R[V]),k=Math.min(k,R[V+1]),O=Math.max(O,R[V+1]);let z=Math.min(3e3,(U-F)*(O-k)/(C.cls===4?75:150));for(let V=0;V<z;V++){let X=F+Qn()*(U-F),ee=k+Qn()*(O-k);a(R,X,ee)&&_(X,ee,1.15)}}for(let C of Pt.roads){if(C.cls>5)continue;let R=C.pts,F=d[C.cls]/2+2.2,k=C.cls<=2?10:13,U=Qn()*k;for(let O=0;O<R.length/2-1;O++){let z=R[O*2],V=R[O*2+1],X=R[O*2+2],ee=R[O*2+3],re=Math.hypot(X-z,ee-V);if(!re)continue;let Z=(X-z)/re,ue=(ee-V)/re;for(let we=U;we<re;we+=k){let Y=z+Z*we,he=V+ue*we;Qn()<.8&&_(Y-ue*F,he+Z*F,.95),Qn()<.8&&_(Y+ue*F,he-Z*F,.95)}U=((U-re)%k+k)%k}}for(let C=0;C<9e4;C++)_(e+Qn()*(n-e),t+Qn()*(s-t),.8);sM(e,t,n,s,v,d,a);for(let C=v.length-1;C>0;C--){let R=Qn()*(C+1)|0;[v[C],v[R]]=[v[R],v[C]]}let x=c1(yn),E=$p(x.leafAtlas),S=[0,1,7,6,4,5,11,2,8,9,10,12,13,14,15,3].map(C=>{let{wood:R,leaf:F}=x.tree(C,2);for(let k=0;k<R.attributes.uv.count;k++)R.attributes.uv.setXY(k,-1,0);return F?tt([R,F]):R}),y=new Map,w=new W(0,1,0),L=new gn,T=new W,M=new W,P=new et;v.forEach(([C,R,F])=>{let k=Math.floor(C/1100)*1e4+Math.floor(R/1100),U=Qn(),O=U<.5?0:U<.86?1:U<.97?2+Math.abs(k)%2:4+Math.abs(k)%12,z=k*S.length+O;y.has(z)||y.set(z,[]),y.get(z).push([C,R,F])});for(let[C,R]of y){let F=S[(C%S.length+S.length)%S.length];F.computeBoundingSphere();let k=F.boundingSphere,U=new Float32Array(R.length*5),O=new Mt;R.forEach(([z,V,X],ee)=>{let re=X*(.65+Qn()*.65),Z=Qn()*6.28,ue=re*(.85+Qn()*.32);U.set([z,-V,re,Z,ue],ee*5);let we=(k.radius+k.center.length())*Math.max(re,ue)+3;O.expandByPoint(M.set(z-we,-2,-V-we)),O.expandByPoint(M.set(z+we,we,-V+we))}),vn.add(Mi,O,()=>{let z=new Wt(F,E,U.length/5);return z.castShadow=z.receiveShadow=!0,z},{scaled:!0,level:z=>z.height<6200?1:0,update(z,V){z.count=0;let X=V.eco?Math.ceil(U.length/5*.28)*5:U.length;for(let ee=0;ee<X;ee+=5){let re=U[ee],Z=U[ee+1],ue=U[ee+2],we=U[ee+4],Y=(k.radius+Math.hypot(k.center.x,k.center.z))*Math.max(ue,we)+3;V.visible(re,k.center.y*we,Z,Y)&&(L.setFromAxisAngle(w,U[ee+3]),P.compose(M.set(re,0,Z),L,T.set(ue,we,ue)),z.setMatrixAt(z.count++,P))}Fn(z)}})}Rt.tree=E,Rt.variants=S}function sM(i,e,t,n,s,r,a){let l=Math.ceil((t-i)/6)+2,o=Math.ceil((n-e)/6)+2,h=l*o,f=[0,1,2,3].map(()=>new Float32Array(h)),p=(m,v,_,x)=>{let E=Math.max(0,Math.floor((v-x-i)/6)),S=Math.min(l-1,Math.floor((v+x-i)/6)),y=Math.max(0,Math.floor((_-x-e)/6)),w=Math.min(o-1,Math.floor((_+x-e)/6));for(let L=y;L<=w;L++)for(let T=E;T<=S;T++){let M=i+(T+.5)*6,P=e+(L+.5)*6,C=Math.hypot(M-v,P-_),R=_n((x+6*.5-C)/6,0,1);R>m[L*l+T]&&(m[L*l+T]=R)}},d=(m,v,_)=>{for(let x=0;x<v.length/2-1;x++){let E=v[x*2],S=v[x*2+1],y=v[x*2+2],w=v[x*2+3],L=Math.hypot(y-E,w-S),T=Math.ceil(L/3);for(let M=0;M<=T;M++)p(m,E+(y-E)*M/T,S+(w-S)*M/T,_)}};for(let m of Pt.roads)d(f[0],m.pts,r[m.cls]/2+2.4);for(let m of Pt.rails)d(f[3],m.pts,5);for(let m of s)p(f[2],m[0],m[1],3.2*m[2]);for(let m of Pt.buildings){let v=m.rings[0],_=1e9,x=1e9,E=-1e9,S=-1e9;for(let w=0;w<v.length;w+=2)_=Math.min(_,v[w]),E=Math.max(E,v[w]),x=Math.min(x,v[w+1]),S=Math.max(S,v[w+1]);let y=!1;for(let w=Math.floor((x-e)/6);w<=Math.floor((S-e)/6);w++)for(let L=Math.floor((_-i)/6);L<=Math.floor((E-i)/6);L++)L<0||w<0||L>=l||w>=o||a(v,i+(L+.5)*6,e+(w+.5)*6)&&(f[1][w*l+L]=1,y=!0);if(!y){let w=Math.floor(((_+E)/2-i)/6),L=Math.floor(((x+S)/2-e)/6);w>=0&&L>=0&&w<l&&L<o&&(f[1][L*l+w]=Math.max(f[1][L*l+w],.6))}}let g=m=>{let v=new Float32Array(h);for(let _=0;_<o;_++)for(let x=0;x<l;x++){let E=0;for(let S=-1;S<=1;S++)E+=m[_*l+_n(x+S,0,l-1)];v[_*l+x]=E/3}for(let _=0;_<o;_++)for(let x=0;x<l;x++){let E=0;for(let S=-1;S<=1;S++)E+=v[_n(_+S,0,o-1)*l+x];m[_*l+x]=E/3}};g(f[0]),g(f[1]),g(f[1]),g(f[2]),g(f[3]);let u=new Uint8Array(h*4);for(let m=0;m<h;m++)for(let v=0;v<4;v++)u[m*4+v]=Math.min(255,f[v][m]*255);let b=new hn(u,l,o,Zt);b.magFilter=b.minFilter=Ft,b.needsUpdate=!0,rr.uSurf.value=b,rr.uSurfXf.value.set(i,e,l*6,o*6),rr.uSurfOn.value=1}async function rM(){let i=async(n,s)=>{let r=await new js().loadAsync("assets/terrain/ground_"+n+".webp"),a=document.createElement("canvas");a.width=r.width,a.height=r.height;let c=a.getContext("2d");c.drawImage(r,0,0);let l=new zs(new Uint8Array(c.getImageData(0,0,a.width,a.height).data.buffer),a.width,a.height/4,4);return s&&(l.colorSpace=kt),l.wrapS=l.wrapT=ms,l.generateMipmaps=!0,l.minFilter=Tn,l.magFilter=Ft,l.anisotropy=4,l.needsUpdate=!0,{value:l}},[e,t]=await Promise.all([i("albedo",!0),i("data",!1)]);return{uGndA:e,uGndD:t}}function pr(i,e){let[t,n]=w1(i,e);return new W(t,0,-n)}function aM(){ma.push(["PGN Pusat",new W(-2222.5,51,-2372),1e3],["Monas",pr(106.82715,-6.17539).setY(140),310],["Masjid Istiqlal",new W(-467,70,-1260),1250],["Bundaran HI",pr(106.82303,-6.19495).setY(40),1150]),ma.push(["Gelora Bung Karno",pr(106.8026,-6.2185).setY(60),1600]);let i=[["SCBD",106.8092,-6.22585,1300],["Dukuh Atas",106.8228,-6.201,950],["Grogol",106.79,-6.167,1180],["Senayan",106.7991,-6.226,1100],["Lapangan Banteng",106.8352,-6.1701,800],["Tanjung Duren",106.7902,-6.1772,2100],["Kota Tua",106.8133,-6.1352,1600],["Ancol",106.842,-6.124,2400],["Blok M",106.8034,-6.2446,1850],["Jatinegara",106.8992,-6.2238,2e3],["Taman Mini",106.894,-6.302,2700],["Ragunan",106.82,-6.311,2900],["Pulau Pramuka",106.614,-5.746,1800],["Pulau Tidung",106.502,-5.799,2300],["Pulau Pari",106.619,-5.858,2100],["Pulau Sebira",106.46094,-5.20471,1600],["Stasiun Gambir",106.83066,-6.17656,1200],["Katedral Jakarta",106.83326,-6.16926,900],["Pasar Tanah Abang",106.81343,-6.18596,1500],["Jl. M.H. Thamrin",106.8229,-6.1866,1700],["Pasar Senen",106.84183,-6.17432,1500],["Taman Suropati \xB7 Menteng",106.83248,-6.19953,1500],["Kemayoran",106.846,-6.153,2500],["Gedung DPR/MPR",106.8,-6.21,1500]];for(let[e,t,n,s]of[...i,...Object.values(A1)])ma.push([e,pr(t,n).setY(60),s]);ma.push(["Jakarta",pr(106.827,-6.18).setY(60),3500])}var D1=$3();function x1(i=Pt.roads,e=vn){Rt.street??(Rt.street=new bs({size:26,map:D1,color:"#ffc679",transparent:!0,opacity:0,depthWrite:!1,blending:Zi})),e.batch(Mi,i.filter(t=>t.cls<=4),t=>ri(t.pts,7,20),t=>{let n=[];for(let r of t){let a=r.pts,c=[9,9,8,6,5][r.cls],l=0;for(let o=0;o<a.length/2-1;o++){let h=a[o*2],f=a[o*2+1],p=a[o*2+2],d=a[o*2+3],g=Math.hypot(p-h,d-f);if(!g)continue;let u=(p-h)/g,b=(d-f)/g;for(let m=l;m<g;m+=34){let v=(m*7|0)%2?1:-1;n.push(h+u*m-b*c*v,7,-(f+b*m+u*c*v))}l=(l-g)%34,l<0&&(l+=34)}}let s=new nt;return s.setAttribute("position",new He(n,3)),new Hs(s,Rt.street)},{scaled:!0,level:t=>t.lights&&t.height<=15e3?1:0},1200)}var kn={day:"work",weather:"auto",clock:"play",speed:1,wind:!0,sound:!0,ortho:!1,pointer:!1},oM=new W(0,1,0),F1=ht("density").valueAsNumber/100,v1=1,F0=5e3;function cM(){let i=new nt,e=new Float32Array(F0*6);i.setAttribute("position",new $e(e,3).setUsage(xi)),Ni=new za(i,new Hr({color:13622506,transparent:!0,opacity:.45})),Ni.frustumCulled=!1,Ni.visible=!1,Ni.userData.d=Float32Array.from({length:F0*3},Qn),Si.add(Ni)}function lM(i,e){let t=N0(),n=_n(t*.7,150,5e3),s=n*1.2,r=n*.035,a=Ni.geometry.attributes.position.array,c=At.target,l=Ni.userData.d,o=e?F0*3:F0*1.5,h=0;for(let f=0;f<o;f+=3){let p=c.x+(l[f]-.5)*2*n,d=c.z+(l[f+1]-.5)*2*n,g=l[f+2],u=s-(i*s*.9*(.8+g*.4)+g*s)%s;vn.visible(p,u-r*.5,d,r*.6,!1)&&(a[h++]=p,a[h++]=u,a[h++]=d,a[h++]=p-r*.15*Gt.uWind.value,a[h++]=u-r,a[h++]=d)}Ni.geometry.setDrawRange(0,h/3),Ni.geometry.attributes.position.needsUpdate=!0}var A0=[[0,"#060a1c","#141a3a"],[4.6,"#070b20","#1a2046"],[5.4,"#2a2f5e","#c9826a"],[6.2,"#6f9bd0","#f6c08a"],[7.5,"#6aaee6","#d4ecfa"],[15.5,"#5fa5e0","#d7edfa"],[17.3,"#5476b0","#f5b27a"],[18.1,"#3a3d73","#e0785a"],[18.9,"#141a3e","#3b3360"],[20,"#060a1c","#141a3a"],[24,"#060a1c","#141a3a"]],hM=new ze,uM=new ze;function fM(i){let e=0;for(;e<A0.length-2&&A0[e+1][0]<=i;)e++;let[t,n,s]=A0[e],[r,a,c]=A0[e+1],l=(i-t)/(r-t);return[hM.set(n).lerp(uM.set(a),l).getHexString(),new ze(s).lerp(new ze(c),l)]}var dM=i=>i<5?1:i<6.4?1-(i-5)/1.4:i<17.6?0:i<19?(i-17.6)/1.4:1,pM=[[4,"Dini hari"],[5.5,"Subuh"],[10,"Pagi"],[15,"Siang"],[18,"Sore"],[24,"Malam"]],mM=i=>pM.find(([e])=>i<e)[1],Bn=461,rs=!1,Jo=!0,R0=!0,L0=-99,ga=null;function gM(){let i=Bn/60,e=dM(i),t=1-e;if(P0.uNight.value=e,P0.uHour.value=i,P0.uWet.value=rs?1:0,Math.abs(Bn-L0)>.5){L0=Bn;let[l,o]=fM(i);Gt.uZenith.value.set("#"+l),Gt.uHorizon.value.copy(o),Si.fog.color.copy(o)}let n=(i-6)/12*Math.PI,s=Math.sin(n),r=s>-.05,a=r?new W(Math.cos(n),Math.max(.12,s*1.25),-.26):new W(-.4,.8,.5);dn.position.copy(At.target).addScaledVector(a.normalize(),6e3),dn.target.position.copy(At.target);let c=_n(1-s*1.45,0,1);dn.color.setRGB(1,1-c*.25,1-c*.5),dn.intensity=r?.8+4.1*_n(s*2.4,0,1):.22,r||dn.color.setRGB(.6,.7,1),pa.intensity=.12+.57*t,pa.color.setRGB(.46,.64,1),pa.groundColor.setRGB(.22,.29,.48),Gt.uSunDir.value.copy(a),Gt.uSunCol.value.copy(dn.color),Gt.uSunAmt.value=r?_n(s*4,0,1)*(rs?.1:1):0,rs&&(dn.intensity*=.35,pa.intensity*=.8,Gt.uZenith.value.lerp(new ze("#7d8b99"),.6),Gt.uHorizon.value.lerp(new ze("#a6b0ba"),.5),L0=-99),Rt.street.opacity=e*.9,Rt.major.emissive.setRGB(.2*e,.12*e,.05*e),Rt.minor.emissive.setRGB(.07*e,.05*e,.03*e),Rt.head.opacity=Math.min(1,e*1.2+(rs?.3:0))}var Xt=null;function N1(i,e){Wn.state.tracked=null;let t=_t.position.clone().sub(At.target).normalize();Xt={t:0,p0:_t.position.clone(),t0:At.target.clone(),t1:i,p1:i.clone().addScaledVector(t,e*ss)}}var U1,k1;function bM(){ht("time").addEventListener("input",t=>{Bn=+t.target.value}),U1=r1(kn),gm(Wn,i,is),ht("real").onclick=()=>{let t=ht("real").classList.toggle("on");dr=!t,ht("tilt").classList.toggle("on",dr),_t.fov=t?29:tf,Q3()};for(let[t,n,s]of[["left",-.32,1],["right",.32,1],["plus",0,.72],["minus",0,1.39]])ht(t).onclick=()=>{Xt=null;let r=_t.position.clone().sub(At.target);_t.position.copy(At.target).add(r.applyAxisAngle(oM,n).multiplyScalar(s))};ht("density").addEventListener("input",t=>{F1=t.target.value/100}),ht("pedestrians").addEventListener("input",t=>{L1=t.target.value/100,ht("pedestrianValue").value=t.target.value+"%"}),ht("hscale").addEventListener("input",t=>{P0.uHScale.value=+t.target.value,Mi.scale.y=+t.target.value,ht("hval").textContent=(+t.target.value).toFixed(1)+"\xD7",ga=null}),ht("labels").onclick=t=>{Jo=!Jo,ht("labelCategory").disabled=!Jo,t.currentTarget.classList.toggle("on",Jo)},ht("shadow").onclick=t=>{R0=!R0,dn.castShadow=R0,yn.shadowMap.needsUpdate=!0,Si.traverse(n=>{Array.isArray(n.material)?n.material.forEach(s=>s.needsUpdate=!0):n.material&&(n.material.needsUpdate=!0)}),t.currentTarget.classList.toggle("on",R0)},ht("eco").onclick=t=>{mr=!mr,T1(),sf(),t.currentTarget.classList.toggle("on",mr)},ht("tilt").onclick=t=>{dr=!dr,t.currentTarget.classList.toggle("on",dr)};function i({pos:t,tgt:n}){Wn.state.tracked=null,Xt={t:0,p0:_t.position.clone(),t0:At.target.clone(),t1:n,p1:t}}ht("home").onclick=()=>i(ju()),ht("hi").onclick=()=>i(g1()),ht("overview").onclick=()=>i(b1()),ht("region").onchange=t=>{let n=t.target.value;if(n){if(n==="all")i(is(-7300,-19e3,Math.max(211e3,137e3/_t.aspect),0,84,0,!1));else if(n==="metro")i(is(-7e3,20600,Math.max(116e3,14e4/_t.aspect),0,80,0,!1));else if(n==="main")i(b1());else if(n==="hi")i(g1());else if(Wu[n])i(is(...Wu[n],!1));else if(n==="pgn")i(is(-2197,-2386,128,20,26,17));else if(n==="pusat")i(ju());else{let[s,r,a]=A1[n]?.slice(1)??eM[n],c=pr(s,r);i(is(c.x,c.z,a,31,41))}t.target.value=""}},At.addEventListener("start",()=>{Xt=null,Wn.state.tracked=null});let e=ma.slice();for(let t of ht("region").options){let n=Wu[t.value];n&&t.value!=="monas"&&e.push([t.text,new W(n[0],0,n[1])])}k1=a1({...Ls,roads:Pt.roads,inPoly:Zo},e,At,kn,t=>(y1-t.z/S1).toFixed(5)+"\xB0  "+(_1+t.x/M1).toFixed(5)+"\xB0",t=>N1(t,Math.min(2400,N0()))),ef.addEventListener("dblclick",()=>ht("home").onclick())}var xM=ht("fps"),Qu=performance.now(),qu=0,C0=0;function vM(){let i=N0(),e=_n(i*.56*Math.max(1,_t.aspect/1.55),260,7e3),t=[Math.round(At.target.x/(e*.1)),Math.round(At.target.z/(e*.1)),Math.round(Math.log(e)*8),Math.round(Bn/4),dn.castShadow,Mi.scale.y].join();if(t===ga)return;ga=t;let n=dn.shadow.camera;n.left=-e,n.right=e,n.top=e,n.bottom=-e,n.near=100,n.far=14e3,n.updateProjectionMatrix(),yn.shadowMap.needsUpdate=!0}function B1(i){requestAnimationFrame(B1);let e=i-Qu;if(mr&&e<31)return;Qu=i;let t=Math.min(e/1e3,.1);kn.clock==="live"&&(Bn=(Date.now()/6e4+420)%1440),kn.clock==="play"&&(Bn=(Bn+kn.speed*e/6e4)%1440);let n=kn.weather==="auto"?Bn>=840&&Bn<970?"rain":"sun":kn.weather;U1(n);let s=n==="storm";if(rs!==(n!=="sun")&&(L0=-99),rs=Ni.visible=n!=="sun",v1=s?.32:rs?.55:1,Gt.uWind.value=kn.wind?s?3:1:0,Wn.setClock(Bn,kn.day,kn.clock==="live"),Wn.state.tracked){let d=Wn.locate(Wn.state.tracked),g=Xt?.t1??At.target,u=new W(d.x,d.y,-d.n).sub(g);g.add(u),(Xt?.p1??_t.position).add(u)}if(Xt){Xt.t=Math.min(1,Xt.t+t/1.6);let d=Xt.t*Xt.t*(3-2*Xt.t);At.target.lerpVectors(Xt.t0,Xt.t1,d),_t.position.lerpVectors(Xt.p0,Xt.p1,d),Xt.t>=1&&(Xt=null)}At.update();let r=_t.position.distanceTo(At.target);_t.near=Math.max(3,r*.19),_t.far=r*6+2e4,_t.updateProjectionMatrix(),Si.fog.near=r*1.4+2e3,Si.fog.far=r*4+16e3,gM(),s&&(dn.intensity*=.32,pa.intensity*=.56),Gt.uTime.value=i/1e3,Yu.position.copy(_t.position),Yu.scale.setScalar(_t.far*.9);let a=r*2*Math.tan(bt.degToRad(_t.fov/2)),c=kn.ortho?ci:_t;kn.ortho&&(ci.position.copy(_t.position),ci.quaternion.copy(_t.quaternion),ci.top=a/2,ci.bottom=-ci.top,ci.right=ci.top*_t.aspect,ci.left=-ci.right,ci.far=_t.far,ci.updateProjectionMatrix());let l=vn.sync(c,Mi.scale.y,a,mr,Rt.street.opacity>0);(l||Wn.state.dirty)&&vn.update()&&(ga=null),Wn.state.dirty=!1;let o=P1(vn,At.target,l,Xt&&Xt.t<.85);o&&(ga=null),I1(At.target,vn,l);let h=I0.update(vn,l,At.target,t,F1,Bn/60,kn.day,v1,Wn);$u(vn,l||o,t,Bn/60,kn.day,n,L1),ht("options").hidden||(ht("vehicleCount").textContent=h.toLocaleString("id-ID")),rs&&lM(i/(s?580:1e3),s),vM(),C1.camera=c;let f=Gt.uNight.value;!mr&&(dr||f>.05)?(Ku.enabled=f>.05,Ku.strength=.5*f,nf.uniforms.uAmt.value=dr?1-bt.smoothstep(a,4e3,32e3):0,gr.render()):yn.render(Si,c),k1(c,a),Zu(vn,l||o,Jo);let p=Math.floor(Bn);ht("clock").textContent=String(p/60|0).padStart(2,"0")+":"+String(p%60).padStart(2,"0"),ht("phase").textContent=s?"Badai":rs?"Hujan":mM(Bn/60),(kn.clock!=="paused"||+ht("time").value!==p)&&(ht("time").value=p),qu++,C0+=e,C0>500&&(xM.textContent=Math.round(qu*1e3/C0)+" fps",qu=0,C0=0)}var CE=nM().then(async()=>{Di("Menyiapkan tampilan 3D\u2026",92),await Fi(),bM();let i=Pt.roads.length+Ls.tiles.reduce((t,n)=>t+n.roads,0);ht("stats").innerHTML=`${Ju.toLocaleString("id-ID")} gedung \xB7 ${i.toLocaleString("id-ID")} ruas jalan \xB7 <span id="vehicleCount">0</span> kendaraan terlihat`,Qu=performance.now(),B1(await Fi()),Di("Jabodetabek siap dijelajahi",100),await Fi();let e=ht("loading");e.classList.add("done"),await Promise.allSettled(e.getAnimations().map(t=>t.finished)),e.hidden=!0,e.querySelector(".city").remove()});export{CE as ready};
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
