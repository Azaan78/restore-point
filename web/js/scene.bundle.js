(()=>{var Qu=0,Fh=1,tf=2;var qa=1,ef=2,Rr=3,mi=0,Oe=1,Fe=2,Hs=0,Cr=1,Bh=2,Oh=3,Hh=4,nf=5;var ks=100,sf=101,rf=102,af=103,of=104,lf=200,cf=201,hf=202,df=203,kh=204,zh=205,uf=206,ff=207,pf=208,Uf=209,mf=210,gf=211,xf=212,yf=213,_f=214,qo=0,$o=1,Xo=2,yr=3,Yo=4,Zo=5,Jo=6,jo=7,Tl=0,vf=1,Mf=2,Ii=0,Gh=1,Vh=2,Wh=3,zs=4,qh=5,$h=6,Xh=7;var Yh=300,Gs=301,Pr=302,wl=303,Al=304,us=1e3,Gn=1001,Ko=1002,dn=1003,bf=1004;var $a=1005;var Pn=1006,Rl=1007;var Ji=1008;var Fn=1009,Zh=1010,Jh=1011,Ir=1012,Cl=1013,gi=1014,ti=1015,xi=1016,Pl=1017,Il=1018,Vs=1020,jh=35902,Kh=35899,Qh=1021,td=1022,yi=1023,Xi=1026,ji=1027,Ll=1028,Dl=1029,xs=1030,Nl=1031;var Fl=1033,Xa=33776,Ya=33777,Za=33778,Ja=33779,Bl=35840,Ol=35841,Hl=35842,kl=35843,zl=36196,Gl=37492,Vl=37496,Wl=37488,ql=37489,ja=37490,$l=37491,Xl=37808,Yl=37809,Zl=37810,Jl=37811,jl=37812,Kl=37813,Ql=37814,tc=37815,ec=37816,nc=37817,ic=37818,sc=37819,rc=37820,ac=37821,oc=36492,lc=36494,cc=36495,hc=36283,dc=36284,Ka=36285,uc=36286;var ua=2300,Qo=2301,Vo=2302,bh=2303,Sh=2400,Eh=2401,Th=2402;var Sf=3200;var Qa=0,Ef=1,Bn="",cn="srgb",fa="srgb-linear",pa="linear",Se="srgb";var Wo=7680;var Tf=519,wf=512,Af=513,Rf=514,ed=515,Cf=516,Pf=517,nd=518,id=519,If=35044;var sd="300 es",jn=2e3,_r=2001;function sm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function rm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lf(){let n=Ua("canvas");return n.style.display="block",n}var _u={},vr=null;function rd(...n){let t="THREE."+n.shift();vr?vr("log",t,...n):console.log(t,...n)}function Df(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Zt(...n){n=Df(n);let t="THREE."+n.shift();if(vr)vr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Jt(...n){n=Df(n);let t="THREE."+n.shift();if(vr)vr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ls(...n){let t=n.join(" ");t in _u||(_u[t]=!0,Zt(...n))}function Nf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ff={[qo]:qo,[Xo]:Jo,[Yo]:Yo,[yr]:Zo,[$o]:$o,[Jo]:Xo,[jo]:jo,[Zo]:yr},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kc=Math.PI/180,tl=180/Math.PI;function Lr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function am(n,t){return(n%t+t)%t}function Qc(n,t,e){return(1-e)*n+e*t}function Bf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ad(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function om(n,t){if(t.constructor===Float32Array)return n;let e=ad(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function lm(n,t){if(t.constructor===Float32Array)return n;let e=ad(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},In=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=r[a+0],u=r[a+1],m=r[a+2],y=r[a+3];if(d!==y||l!==f||c!==u||h!==m){let U=l*f+c*u+h*m+d*y;U<0&&(f=-f,u=-u,m=-m,y=-y,U=-U);let p=1-o;if(U<.9995){let _=Math.acos(U),x=Math.sin(_);p=Math.sin(p*_)/x,o=Math.sin(o*_)/x,l=l*p+f*o,c=c*p+u*o,h=h*p+m*o,d=d*p+y*o}else{l=l*p+f*o,c=c*p+u*o,h=h*p+m*o,d=d*p+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],f=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*u-c*f,t[e+1]=l*m+h*f+c*d-o*u,t[e+2]=c*m+h*u+o*f-l*d,t[e+3]=h*m-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),f=l(i/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"YZX":this._x=f*h*d+c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d-f*u*m;break;case"XZY":this._x=f*h*d-c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d+f*u*m;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return th.copy(this).projectOnVector(t),this.sub(th)}reflect(t){return this.sub(th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},th=new F,vu=new In,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],m=i[8],y=s[0],U=s[3],p=s[6],_=s[1],x=s[4],v=s[7],b=s[2],M=s[5],g=s[8];return r[0]=a*y+o*_+l*b,r[3]=a*U+o*x+l*M,r[6]=a*p+o*v+l*g,r[1]=c*y+h*_+d*b,r[4]=c*U+h*x+d*M,r[7]=c*p+h*v+d*g,r[2]=f*y+u*_+m*b,r[5]=f*U+u*x+m*M,r[8]=f*p+u*v+m*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,m=e*d+i*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=d*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=u*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eh.makeScale(t,e)),this}rotate(t){return Ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eh.makeRotation(-t)),this}translate(t,e){return Ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},eh=new te,Mu=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cm(){let n={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fa]:{primaries:t,whitePoint:i,transfer:pa,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}var ge=cm();function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sr,el=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{sr===void 0&&(sr=Ua("canvas")),sr.width=t.width,sr.height=t.height;let s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=sr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ua("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($i(e[i]/255)*255):e[i]=$i(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hm=0,Mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nh(s[a].image)):r.push(nh(s[a]))}else r=nh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function nh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?el.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var dm=0,ih=new F,Ln=class n extends wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Gn,s=Gn,r=Pn,a=Ji,o=yi,l=Fn,c=n.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Lr(),this.name="",this.source=new Mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ih).x}get height(){return this.source.getSize(ih).y}get depth(){return this.source.getSize(ih).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Yh;Ln.DEFAULT_ANISOTROPY=1;var Be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],m=l[9],y=l[2],U=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(m-U)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(m+U)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,v=(u+1)/2,b=(p+1)/2,M=(h+f)/4,g=(d+y)/4,S=(m+U)/4;return x>v&&x>b?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=M/i,r=g/i):v>b?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=S/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=g/r,s=S/r),this.set(i,s,r,e),this}let _=Math.sqrt((U-m)*(U-m)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(U-m)/_,this.y=(d-y)/_,this.z=(f-h)/_,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nl=class extends wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends nl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ma=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Te=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,d,f,u,m,y,U){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,f,u,m,y,U)}set(t,e,i,s,r,a,o,l,c,h,d,f,u,m,y,U){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=m,p[11]=y,p[15]=U,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),a=1/rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*d,m=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+m*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,m=c*h,y=c*d;e[0]=f+y*o,e[4]=m*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,m=c*h,y=c*d;e[0]=f-y*o,e[4]=-a*d,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,m=o*h,y=o*d;e[0]=l*h,e[4]=m*c-u,e[8]=f*c+y,e[1]=l*d,e[5]=y*c+f,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,m=o*l,y=o*c;e[0]=l*h,e[4]=y-f*d,e[8]=m*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+m,e[10]=f-y*d}else if(t.order==="XZY"){let f=a*l,u=a*c,m=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+y,e[5]=a*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=o*h,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(um,t,fm)}lookAt(t,e,i){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),rs.crossVectors(i,kn),rs.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),rs.crossVectors(i,kn)),rs.normalize(),_o.crossVectors(kn,rs),s[0]=rs.x,s[4]=_o.x,s[8]=kn.x,s[1]=rs.y,s[5]=_o.y,s[9]=kn.y,s[2]=rs.z,s[6]=_o.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],m=i[2],y=i[6],U=i[10],p=i[14],_=i[3],x=i[7],v=i[11],b=i[15],M=s[0],g=s[4],S=s[8],C=s[12],E=s[1],T=s[5],P=s[9],L=s[13],A=s[2],D=s[6],O=s[10],N=s[14],V=s[3],G=s[7],j=s[11],Z=s[15];return r[0]=a*M+o*E+l*A+c*V,r[4]=a*g+o*T+l*D+c*G,r[8]=a*S+o*P+l*O+c*j,r[12]=a*C+o*L+l*N+c*Z,r[1]=h*M+d*E+f*A+u*V,r[5]=h*g+d*T+f*D+u*G,r[9]=h*S+d*P+f*O+u*j,r[13]=h*C+d*L+f*N+u*Z,r[2]=m*M+y*E+U*A+p*V,r[6]=m*g+y*T+U*D+p*G,r[10]=m*S+y*P+U*O+p*j,r[14]=m*C+y*L+U*N+p*Z,r[3]=_*M+x*E+v*A+b*V,r[7]=_*g+x*T+v*D+b*G,r[11]=_*S+x*P+v*O+b*j,r[15]=_*C+x*L+v*N+b*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],y=t[7],U=t[11],p=t[15],_=l*u-c*f,x=o*u-c*d,v=o*f-l*d,b=a*u-c*h,M=a*f-l*h,g=a*d-o*h;return e*(y*_-U*x+p*v)-i*(m*_-U*b+p*M)+s*(m*x-y*b+p*g)-r*(m*v-y*M+U*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],y=t[13],U=t[14],p=t[15],_=e*o-i*a,x=e*l-s*a,v=e*c-r*a,b=i*l-s*o,M=i*c-r*o,g=s*c-r*l,S=h*y-d*m,C=h*U-f*m,E=h*p-u*m,T=d*U-f*y,P=d*p-u*y,L=f*p-u*U,A=_*L-x*P+v*T+b*E-M*C+g*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/A;return t[0]=(o*L-l*P+c*T)*D,t[1]=(s*P-i*L-r*T)*D,t[2]=(y*g-U*M+p*b)*D,t[3]=(f*M-d*g-u*b)*D,t[4]=(l*E-a*L-c*C)*D,t[5]=(e*L-s*E+r*C)*D,t[6]=(U*v-m*g-p*x)*D,t[7]=(h*g-f*v+u*x)*D,t[8]=(a*P-o*E+c*S)*D,t[9]=(i*E-e*P-r*S)*D,t[10]=(m*M-y*v+p*_)*D,t[11]=(d*v-h*M-u*_)*D,t[12]=(o*C-a*T-l*S)*D,t[13]=(e*T-i*C+s*S)*D,t[14]=(y*x-m*b-U*_)*D,t[15]=(h*b-d*x+f*_)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,m=r*d,y=a*h,U=a*d,p=o*d,_=l*c,x=l*h,v=l*d,b=i.x,M=i.y,g=i.z;return s[0]=(1-(y+p))*b,s[1]=(u+v)*b,s[2]=(m-x)*b,s[3]=0,s[4]=(u-v)*M,s[5]=(1-(f+p))*M,s[6]=(U+_)*M,s[7]=0,s[8]=(m+x)*g,s[9]=(U-_)*g,s[10]=(1-(f+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=rr.set(s[0],s[1],s[2]).length(),o=rr.set(s[4],s[5],s[6]).length(),l=rr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let c=1/a,h=1/o,d=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=d,li.elements[9]*=d,li.elements[10]*=d,e.setFromRotationMatrix(li),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=jn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===jn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===_r)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=jn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===jn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===_r)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},rr=new F,li=new Te,um=new F(0,0,0),fm=new F(1,1,1),rs=new F,_o=new F,kn=new F,Su=new Te,Eu=new In,Ai=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Su,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pm=0,Tu=new F,ar=new In,ki=new Te,vo=new F,ia=new F,Um=new F,mm=new In,wu=new F(1,0,0),Au=new F(0,1,0),Ru=new F(0,0,1),Cu={type:"added"},gm={type:"removed"},or={type:"childadded",child:null},sh={type:"childremoved",child:null},be=class n extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new Ai,i=new In,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new te}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(wu,t)}rotateY(t){return this.rotateOnAxis(Au,t)}rotateZ(t){return this.rotateOnAxis(Ru,t)}translateOnAxis(t,e){return Tu.copy(t).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wu,t)}translateY(t){return this.translateOnAxis(Au,t)}translateZ(t){return this.translateOnAxis(Ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?vo.copy(t):vo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(ia,vo,this.up):ki.lookAt(vo,ia,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(ki),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cu),or.child=t,this.dispatchEvent(or),or.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gm),sh.child=t,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cu),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,t,Um),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};be.DEFAULT_UP=new F(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xe=class extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}},xm={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let U=e.getJointPose(y,i),p=this._getHandJoint(c,y);U!==null&&(p.matrix.fromArray(U.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=U.radius),p.visible=U!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new xe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function rh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ge.workingColorSpace){if(t=am(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=rh(a,r,t+1/3),this.g=rh(a,r,t),this.b=rh(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function i(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let i=Of[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return ge.workingToColorSpace(Tn.copy(this),t),Math.round(de(Tn.r*255,0,255))*65536+Math.round(de(Tn.g*255,0,255))*256+Math.round(de(Tn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(Tn.copy(this),e);let i=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=cn){ge.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,i=Tn.g,s=Tn.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(as),this.setHSL(as.h+t,as.s+e,as.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(as),t.getHSL(Mo);let i=Qc(as.h,Mo.h,e),s=Qc(as.s,Mo.s,e),r=Qc(as.l,Mo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Xt;Xt.NAMES=Of;var Ri=class extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=new F,zi=new F,ah=new F,Gi=new F,lr=new F,cr=new F,Pu=new F,oh=new F,lh=new F,ch=new F,hh=new Be,dh=new Be,uh=new Be,hs=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ci.subVectors(s,e),zi.subVectors(i,e),ah.subVectors(t,e);let a=ci.dot(ci),o=ci.dot(zi),l=ci.dot(ah),c=zi.dot(zi),h=zi.dot(ah),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(o,Gi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return hh.setScalar(0),dh.setScalar(0),uh.setScalar(0),hh.fromBufferAttribute(t,e),dh.fromBufferAttribute(t,i),uh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(hh,r.x),a.addScaledVector(dh,r.y),a.addScaledVector(uh,r.z),a}static isFrontFacing(t,e,i,s){return ci.subVectors(i,e),zi.subVectors(t,e),ci.cross(zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ci.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;lr.subVectors(s,i),cr.subVectors(r,i),oh.subVectors(t,i);let l=lr.dot(oh),c=cr.dot(oh);if(l<=0&&c<=0)return e.copy(i);lh.subVectors(t,s);let h=lr.dot(lh),d=cr.dot(lh);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(lr,a);ch.subVectors(t,r);let u=lr.dot(ch),m=cr.dot(ch);if(m>=0&&u<=m)return e.copy(r);let y=u*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(cr,o);let U=h*m-u*d;if(U<=0&&d-h>=0&&u-m>=0)return Pu.subVectors(r,s),o=(d-h)/(d-h+(u-m)),e.copy(s).addScaledVector(Pu,o);let p=1/(U+y+f);return a=y*p,o=f*p,e.copy(i).addScaledVector(lr,a).addScaledVector(cr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bo.copy(i.boundingBox)),bo.applyMatrix4(t.matrixWorld),this.union(bo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sa),So.subVectors(this.max,sa),hr.subVectors(t.a,sa),dr.subVectors(t.b,sa),ur.subVectors(t.c,sa),os.subVectors(dr,hr),ls.subVectors(ur,dr),Rs.subVectors(hr,ur);let e=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Rs.z,Rs.y,os.z,0,-os.x,ls.z,0,-ls.x,Rs.z,0,-Rs.x,-os.y,os.x,0,-ls.y,ls.x,0,-Rs.y,Rs.x,0];return!fh(e,hr,dr,ur,So)||(e=[1,0,0,0,1,0,0,0,1],!fh(e,hr,dr,ur,So))?!1:(Eo.crossVectors(os,ls),e=[Eo.x,Eo.y,Eo.z],fh(e,hr,dr,ur,So))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new F,new F,new F,new F,new F,new F,new F,new F],hi=new F,bo=new Kn,hr=new F,dr=new F,ur=new F,os=new F,ls=new F,Rs=new F,sa=new F,So=new F,Eo=new F,Cs=new F;function fh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Cs.fromArray(n,r);let o=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=t.dot(Cs),c=e.dot(Cs),h=i.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qe=new F,To=new ft,ym=0,ui=class extends wi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ym++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=If,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=t!==void 0?ad(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):om(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lm(t,this.array)}};var xa=class extends ui{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ya=class extends ui{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Kt=class extends ui{constructor(t,e,i){super(new Float32Array(t),e,i)}},_m=new Kn,ra=new F,ph=new F,fs=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):_m.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ra.subVectors(t,this.center);let e=ra.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ra,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ph.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ra.copy(t.center).add(ph)),this.expandByPoint(ra.copy(t.center).sub(ph))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vm=0,Jn=new Te,Uh=new be,fr=new F,zn=new Kn,aa=new Kn,ln=new F,qe=class n extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sm(t)?ya:xa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,i){return Jn.makeTranslation(t,e,i),this.applyMatrix4(Jn),this}scale(t,e,i){return Jn.makeScale(t,e,i),this.applyMatrix4(Jn),this}lookAt(t){return Uh.lookAt(t),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];aa.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(zn.min,aa.min),zn.expandByPoint(ln),ln.addVectors(zn.max,aa.max),zn.expandByPoint(ln)):(zn.expandByPoint(aa.min),zn.expandByPoint(aa.max))}zn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ln));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ln.fromBufferAttribute(o,c),l&&(fr.fromBufferAttribute(t,c),ln.add(fr)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ui(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new F,l[C]=new F;let h=new F,d=new F,f=new F,u=new ft,m=new ft,y=new ft,U=new F,p=new F;function _(C,E,T){c[C]=c[E]=c[T]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,E),f.fromBufferAttribute(i,T),u.fromBufferAttribute(r,C),m.fromBufferAttribute(r,E),y.fromBufferAttribute(r,T),d.sub(h),f.sub(h),m.sub(u),y.sub(u);let P=1/(m.x*y.y-y.x*m.y);isFinite(P)&&(U.copy(d).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(P),p.copy(f).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(P),o[C].add(U),o[E].add(U),o[T].add(U),l[C].add(p),l[E].add(p),l[T].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,E=x.length;C<E;++C){let T=x[C],P=T.start,L=T.count;for(let A=P,D=P+L;A<D;A+=3)_(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let v=new F,b=new F,M=new F,g=new F;function S(C){M.fromBufferAttribute(s,C),g.copy(M);let E=o[C];v.copy(E),v.sub(M.multiplyScalar(M.dot(E))).normalize(),b.crossVectors(g,E);let P=b.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,E=i.count;C<E;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ui(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let f=0,u=t.count;f<u;f+=3){let m=t.getX(f+0),y=t.getX(f+1),U=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,U),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,U),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(U,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,m=0;for(let y=0,U=l.length;y<U;y++){o.isInterleavedBufferAttribute?u=l[y]*o.data.stride+o.offset:u=l[y]*h;for(let p=0;p<h;p++)f[m++]=c[u++]}return new ui(f,h,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mh=new F,Mm=new F,bm=new te,di=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=mh.subVectors(i,e).cross(Mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(mh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||bm.getNormalMatrix(t),s=this.coplanarPoint(mh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sm=0,Yi=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=Cr,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kh,this.blendDst=zh,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new di().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ft().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Wi=new F,gh=new F,wo=new F,Ao=new F,sl=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){gh.copy(t).add(e).multiplyScalar(.5),wo.copy(e).sub(t).normalize(),Ao.copy(this.origin).sub(gh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(wo),o=Ao.dot(this.direction),l=-Ao.dot(wo),c=Ao.lengthSq(),h=Math.abs(1-a*a),d,f,u,m;if(h>0)if(d=a*l-o,f=a*o-l,m=r*h,d>=0)if(f>=-m)if(f<=m){let y=1/h;d*=y,f*=y,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(gh).addScaledVector(wo,f),u}intersectSphere(t,e){if(t.radius<0)return null;Wi.subVectors(t.center,this.origin);let i=Wi.dot(this.direction),s=Wi.dot(Wi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,m=e.x-a.x,y=e.y-a.y,U=e.z-a.z,p=i.x-a.x,_=i.y-a.y,x=i.z-a.z,v=Math.abs(l),b=Math.abs(c),M=Math.abs(h),g,S,C,E,T,P,L,A,D,O,N,V;if(v>=b&&v>=M?(C=l,P=d,D=m,V=p,l>=0?(g=c,S=h,E=f,T=u,L=y,A=U,O=_,N=x):(g=h,S=c,E=u,T=f,L=U,A=y,O=x,N=_)):b>=M?(C=c,P=f,D=y,V=_,c>=0?(g=h,S=l,E=u,T=d,L=U,A=m,O=x,N=p):(g=l,S=h,E=d,T=u,L=m,A=U,O=p,N=x)):(C=h,P=u,D=U,V=x,h>=0?(g=l,S=c,E=d,T=f,L=m,A=y,O=p,N=_):(g=c,S=l,E=f,T=d,L=y,A=m,O=_,N=p)),C===0)return null;let G=g/C,j=S/C,Z=1/C,Y=E-G*P,rt=T-j*P,z=L-G*D,K=A-j*D,lt=O-G*V,ht=N-j*V,ct=lt*K-ht*z,dt=Y*ht-rt*lt,Ot=z*rt-K*Y;if(s){if(ct<0||dt<0||Ot<0)return null}else if((ct<0||dt<0||Ot<0)&&(ct>0||dt>0||Ot>0))return null;let yt=ct+dt+Ot;if(yt===0)return null;let Ft=Z*(ct*P+dt*D+Ot*V);return(yt>0?Ft<0:Ft>0)?null:this.at(Ft/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Iu=new Te,Ps=new sl,Ro=new fs,Lu=new F,Co=new F,Po=new F,Io=new F,xh=new F,Lo=new F,Du=new F,Do=new F,W=class extends be{constructor(t=new qe,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(xh.fromBufferAttribute(d,t),a?Lo.addScaledVector(xh,h):Lo.addScaledVector(xh.sub(e),h))}e.add(Lo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(r),Ps.copy(t.ray).recast(t.near),!(Ro.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(Ro,Lu)===null||Ps.origin.distanceToSquared(Lu)>(t.far-t.near)**2))&&(Iu.copy(r).invert(),Ps.copy(t.ray).applyMatrix4(Iu),!(i.boundingBox!==null&&Ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let U=f[m],p=a[U.materialIndex],_=Math.max(U.start,u.start),x=Math.min(o.count,Math.min(U.start+U.count,u.start+u.count));for(let v=_,b=x;v<b;v+=3){let M=o.getX(v),g=o.getX(v+1),S=o.getX(v+2);s=No(this,p,t,i,c,h,d,M,g,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=U.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let U=m,p=y;U<p;U+=3){let _=o.getX(U),x=o.getX(U+1),v=o.getX(U+2);s=No(this,a,t,i,c,h,d,_,x,v),s&&(s.faceIndex=Math.floor(U/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let U=f[m],p=a[U.materialIndex],_=Math.max(U.start,u.start),x=Math.min(l.count,Math.min(U.start+U.count,u.start+u.count));for(let v=_,b=x;v<b;v+=3){let M=v,g=v+1,S=v+2;s=No(this,p,t,i,c,h,d,M,g,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=U.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let U=m,p=y;U<p;U+=3){let _=U,x=U+1,v=U+2;s=No(this,a,t,i,c,h,d,_,x,v),s&&(s.faceIndex=Math.floor(U/3),e.push(s))}}}};function Em(n,t,e,i,s,r,a,o){let l;if(t.side===Oe?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===mi,o),l===null)return null;Do.copy(o),Do.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Do);return c<e.near||c>e.far?null:{distance:c,point:Do.clone(),object:n}}function No(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Co),n.getVertexPosition(l,Po),n.getVertexPosition(c,Io);let h=Em(n,t,e,i,Co,Po,Io,Du);if(h){let d=new F;hs.getBarycoord(Du,Co,Po,Io,d),s&&(h.uv=hs.getInterpolatedAttribute(s,o,l,c,d,new ft)),r&&(h.uv1=hs.getInterpolatedAttribute(r,o,l,c,d,new ft)),a&&(h.normal=hs.getInterpolatedAttribute(a,o,l,c,d,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};hs.getNormal(Co,Po,Io,f.normal),h.face=f,h.barycoord=d}return h}var _a=class extends Ln{constructor(t=null,e=1,i=1,s,r,a,o,l,c=dn,h=dn,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var va=class extends ui{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new Te,Nu=new Te,Fo=[],Fu=new Kn,Tm=new Te,oa=new W,la=new fs,un=class extends W{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new va(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Tm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,pr),Fu.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(Fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,pr),la.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(la)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(i),t.ray.intersectsSphere(la)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),Nu.multiplyMatrices(i,pr),oa.matrixWorld=Nu,oa.raycast(t,Fo);for(let a=0,o=Fo.length;a<o;a++){let l=Fo[a];l.instanceId=r,l.object=this,e.push(l)}Fo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new _a(new Float32Array(s*this.count),s,this.count,Ll,ti));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Is=new fs,wm=new ft(.5,.5),Bo=new F,ps=class{constructor(t=new di,e=new di,i=new di,s=new di,r=new di,a=new di){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=jn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],m=r[8],y=r[9],U=r[10],p=r[11],_=r[12],x=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-a,u-h,p-m,b-_).normalize(),s[1].setComponents(c+a,u+h,p+m,b+_).normalize(),s[2].setComponents(c+o,u+d,p+y,b+x).normalize(),s[3].setComponents(c-o,u-d,p-y,b-x).normalize(),i)s[4].setComponents(l,f,U,v).normalize(),s[5].setComponents(c-l,u-f,p-U,b-v).normalize();else if(s[4].setComponents(c-l,u-f,p-U,b-v).normalize(),e===jn)s[5].setComponents(c+l,u+f,p+U,b+v).normalize();else if(e===_r)s[5].setComponents(l,f,U,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);let e=wm.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Bo.x=s.normal.x>0?t.max.x:t.min.x,Bo.y=s.normal.y>0?t.max.y:t.min.y,Bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bu=new Te,rl=class n{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ps),i[s].setFromProjectionMatrix(Bu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ps),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ma=class extends Ln{constructor(t=[],e=Gs,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ds=class extends Ln{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends Ln{constructor(t,e,i=gi,s,r,a,o=dn,l=dn,c,h=Xi,d=1){if(h!==Xi&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ba=class extends Zi{constructor(t,e=gi,i=Gs,s,r,a=dn,o=dn,l,c=Xi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Sa=class extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},se=class n extends qe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2));function m(y,U,p,_,x,v,b,M,g,S,C){let E=v/g,T=b/S,P=v/2,L=b/2,A=M/2,D=g+1,O=S+1,N=0,V=0,G=new F;for(let j=0;j<O;j++){let Z=j*T-L;for(let Y=0;Y<D;Y++){let rt=Y*E-P;G[y]=rt*_,G[U]=Z*x,G[p]=A,c.push(G.x,G.y,G.z),G[y]=0,G[U]=0,G[p]=M>0?1:-1,h.push(G.x,G.y,G.z),d.push(Y/g),d.push(1-j/S),N+=1}}for(let j=0;j<S;j++)for(let Z=0;Z<g;Z++){let Y=f+Z+D*j,rt=f+Z+D*(j+1),z=f+(Z+1)+D*(j+1),K=f+(Z+1)+D*j;l.push(Y,rt,K),l.push(rt,z,K),V+=6}o.addGroup(u,V,C),u+=V,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ea=class n extends qe{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,m=i*2+r,y=s+1,U=new F,p=new F;for(let _=0;_<=m;_++){let x=0,v=0,b=0,M=0;if(_<=i){let C=_/i,E=C*Math.PI/2;v=-h-t*Math.cos(E),b=t*Math.sin(E),M=-t*Math.cos(E),x=C*d}else if(_<=i+r){let C=(_-i)/r;v=-h+C*e,b=t,M=0,x=d+C*f}else{let C=(_-i-r)/i,E=C*Math.PI/2;v=h+t*Math.sin(E),b=t*Math.cos(E),M=t*Math.sin(E),x=d+f+C*d}let g=Math.max(0,Math.min(1,x/u)),S=0;_===0?S=.5/s:_===m&&(S=-.5/s);for(let C=0;C<=s;C++){let E=C/s,T=E*Math.PI*2,P=Math.sin(T),L=Math.cos(T);p.x=-b*L,p.y=v,p.z=b*P,o.push(p.x,p.y,p.z),U.set(-b*L,M,b*P),U.normalize(),l.push(U.x,U.y,U.z),c.push(E+S,g)}if(_>0){let C=(_-1)*y;for(let E=0;E<s;E++){let T=C+E,P=C+E+1,L=_*y+E,A=_*y+E+1;a.push(T,P,L),a.push(P,A,L)}}}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Wn=class n extends qe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},re=class n extends qe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],m=0,y=[],U=i/2,p=0;_(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(u,2));function _(){let v=new F,b=new F,M=0,g=(e-t)/i;for(let S=0;S<=r;S++){let C=[],E=S/r,T=E*(e-t)+t;for(let P=0;P<=s;P++){let L=P/s,A=L*l+o,D=Math.sin(A),O=Math.cos(A);b.x=T*D,b.y=-E*i+U,b.z=T*O,d.push(b.x,b.y,b.z),v.set(D,g,O).normalize(),f.push(v.x,v.y,v.z),u.push(L,1-E),C.push(m++)}y.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let E=y[C][S],T=y[C+1][S],P=y[C+1][S+1],L=y[C][S+1];(t>0||C!==0)&&(h.push(E,T,L),M+=3),(e>0||C!==r-1)&&(h.push(T,P,L),M+=3)}c.addGroup(p,M,0),p+=M}function x(v){let b=m,M=new ft,g=new F,S=0,C=v===!0?t:e,E=v===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,U*E,0),f.push(0,E,0),u.push(.5,.5),m++;let T=m;for(let P=0;P<=s;P++){let A=P/s*l+o,D=Math.cos(A),O=Math.sin(A);g.x=C*O,g.y=U*E,g.z=C*D,d.push(g.x,g.y,g.z),f.push(0,E,0),M.x=D*.5+.5,M.y=O*.5*E+.5,u.push(M.x,M.y),m++}for(let P=0;P<s;P++){let L=b+P,A=T+P;v===!0?h.push(A,A+1,L):h.push(A+1,A,L),S+=3}c.addGroup(p,S,v===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ta=class n extends re{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},al=class n extends qe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let x=new F,v=new F,b=new F;for(let M=0;M<e.length;M+=3)u(e[M+0],x),u(e[M+1],v),u(e[M+2],b),l(x,v,b,_)}function l(_,x,v,b){let M=b+1,g=[];for(let S=0;S<=M;S++){g[S]=[];let C=_.clone().lerp(v,S/M),E=x.clone().lerp(v,S/M),T=M-S;for(let P=0;P<=T;P++)P===0&&S===M?g[S][P]=C:g[S][P]=C.clone().lerp(E,P/T)}for(let S=0;S<M;S++)for(let C=0;C<2*(M-S)-1;C++){let E=Math.floor(C/2);C%2===0?(f(g[S][E+1]),f(g[S+1][E]),f(g[S][E])):(f(g[S][E+1]),f(g[S+1][E+1]),f(g[S+1][E]))}}function c(_){let x=new F;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(_),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){let _=new F;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let v=U(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;a.push(v,1-b)}m(),d()}function d(){for(let _=0;_<a.length;_+=6){let x=a[_+0],v=a[_+2],b=a[_+4],M=Math.max(x,v,b),g=Math.min(x,v,b);M>.9&&g<.1&&(x<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),b<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function u(_,x){let v=_*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function m(){let _=new F,x=new F,v=new F,b=new F,M=new ft,g=new ft,S=new ft;for(let C=0,E=0;C<r.length;C+=9,E+=6){_.set(r[C+0],r[C+1],r[C+2]),x.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),M.set(a[E+0],a[E+1]),g.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),b.copy(_).add(x).add(v).divideScalar(3);let T=U(b);y(M,E+0,_,T),y(g,E+2,x,T),y(S,E+4,v,T)}}function y(_,x,v,b){b<0&&_.x===1&&(a[x]=_.x-1),v.x===0&&v.z===0&&(a[x]=b/2/Math.PI+.5)}function U(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ft:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,s=[],r=[],a=[],o=new F,l=new Te;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(de(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(de(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Sr=class extends qn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ft){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ol=class extends Sr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function od(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Ou=new F,Hu=new F,yh=new od,_h=new od,vh=new od,Ci=class extends qn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Hu.subVectors(s[0],s[1]).add(s[0]),c=Hu);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ou.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ou),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(f),u),U=Math.pow(f.distanceToSquared(h),u);y<1e-4&&(y=1),m<1e-4&&(m=y),U<1e-4&&(U=y),yh.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,m,y,U),_h.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,m,y,U),vh.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,m,y,U)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),_h.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),vh.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(yh.calc(l),_h.calc(l),vh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ku(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Am(n,t){let e=1-n;return e*e*t}function Rm(n,t){return 2*(1-n)*n*t}function Cm(n,t){return n*n*t}function ha(n,t,e,i){return Am(n,t)+Rm(n,e)+Cm(n,i)}function Pm(n,t){let e=1-n;return e*e*e*t}function Im(n,t){let e=1-n;return 3*e*e*n*t}function Lm(n,t){return 3*(1-n)*n*n*t}function Dm(n,t){return n*n*n*t}function da(n,t,e,i,s){return Pm(n,t)+Im(n,e)+Lm(n,i)+Dm(n,s)}var wa=class extends qn{constructor(t=new ft,e=new ft,i=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ft){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(da(t,s.x,r.x,a.x,o.x),da(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ll=class extends qn{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(da(t,s.x,r.x,a.x,o.x),da(t,s.y,r.y,a.y,o.y),da(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Aa=class extends qn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends qn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends qn{constructor(t=new ft,e=new ft,i=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ft){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ha(t,s.x,r.x,a.x),ha(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends qn{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ha(t,s.x,r.x,a.x),ha(t,s.y,r.y,a.y),ha(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(ku(o,l.x,c.x,h.x,d.x),ku(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},hl=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:Ci,CubicBezierCurve:wa,CubicBezierCurve3:ll,EllipseCurve:Sr,LineCurve:Aa,LineCurve3:cl,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Ca,SplineCurve:Pa}),dl=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new hl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pi=class extends dl{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Aa(this.currentPoint.clone(),new ft(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ra(this.currentPoint.clone(),new ft(t,e),new ft(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new wa(this.currentPoint.clone(),new ft(t,e),new ft(i,s),new ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Pa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Sr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fi=class extends Pi{constructor(t){super(t),this.uuid=Lr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Pi().fromJSON(s))}return this}};function Nm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Hf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=km(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let f=e;f<s;f+=e){let u=n[f],m=n[f+1];u<o&&(o=u),m<l&&(l=m),u>h&&(h=u),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ia(r,a,e,o,l,c,0),a}function Hf(n,t,e,i,s){let r;if(s===jm(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=zu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=zu(a/i|0,n[a],n[a+1],r);return r&&Er(r,r.next)&&(Da(r),r=r.next),r}function Ns(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Er(e,e.next)||ze(e.prev,e,e.next)===0)){if(Da(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ia(n,t,e,i,s,r,a){if(!n)return;!a&&r&&qm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Bm(n,i,s,r):Fm(n)){t.push(l.i,n.i,c.i),Da(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Om(Ns(n),t),Ia(n,t,e,i,s,r,2)):a===2&&Hm(n,t,e,i,s,r):Ia(Ns(n),t,e,i,s,r,1);break}}}function Fm(n){let t=n.prev,e=n,i=n.next;if(ze(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=u&&ca(s,o,r,l,a,c,m.x,m.y)&&ze(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Bm(n,t,e,i){let s=n.prev,r=n,a=n.next;if(ze(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,u=Math.min(o,l,c),m=Math.min(h,d,f),y=Math.max(o,l,c),U=Math.max(h,d,f),p=wh(u,m,t,e,i),_=wh(y,U,t,e,i),x=n.prevZ,v=n.nextZ;for(;x&&x.z>=p&&v&&v.z<=_;){if(x.x>=u&&x.x<=y&&x.y>=m&&x.y<=U&&x!==s&&x!==a&&ca(o,h,l,d,c,f,x.x,x.y)&&ze(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=u&&v.x<=y&&v.y>=m&&v.y<=U&&v!==s&&v!==a&&ca(o,h,l,d,c,f,v.x,v.y)&&ze(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=u&&x.x<=y&&x.y>=m&&x.y<=U&&x!==s&&x!==a&&ca(o,h,l,d,c,f,x.x,x.y)&&ze(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=_;){if(v.x>=u&&v.x<=y&&v.y>=m&&v.y<=U&&v!==s&&v!==a&&ca(o,h,l,d,c,f,v.x,v.y)&&ze(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Om(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Er(i,s)&&zf(i,e,e.next,s)&&La(i,s)&&La(s,i)&&(t.push(i.i,e.i,s.i),Da(e),Da(e.next),e=n=s),e=e.next}while(e!==n);return Ns(e)}function Hm(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ym(a,o)){let l=Gf(a,o);a=Ns(a,a.next),l=Ns(l,l.next),Ia(a,t,e,i,s,r,0),Ia(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function km(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Hf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Xm(c))}s.sort(zm);for(let r=0;r<s.length;r++)e=Gm(s[r],e);return e}function zm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Gm(n,t){let e=Vm(n,t);if(!e)return t;let i=Gf(e,n);return Ns(i,i.next),Ns(e,e.next)}function Vm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Er(n,e))return e;do{if(Er(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&kf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);La(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Wm(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Wm(n,t){return ze(n.prev,n,t.prev)<0&&ze(t.next,n,n.next)<0}function qm(n,t,e,i){let s=n;do s.z===0&&(s.z=wh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,$m(s)}function $m(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function wh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Xm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function kf(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function ca(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&kf(n,t,e,i,s,r,a,o)}function Ym(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Zm(n,t)&&(La(n,t)&&La(t,n)&&Jm(n,t)&&(ze(n.prev,n,t.prev)||ze(n,t.prev,t))||Er(n,t)&&ze(n.prev,n,n.next)>0&&ze(t.prev,t,t.next)>0)}function ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Er(n,t){return n.x===t.x&&n.y===t.y}function zf(n,t,e,i){let s=Ho(ze(n,t,e)),r=Ho(ze(n,t,i)),a=Ho(ze(e,i,n)),o=Ho(ze(e,i,t));return!!(s!==r&&a!==o||s===0&&Oo(n,e,t)||r===0&&Oo(n,i,t)||a===0&&Oo(e,n,i)||o===0&&Oo(e,t,i))}function Oo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ho(n){return n>0?1:n<0?-1:0}function Zm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&zf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function La(n,t){return ze(n.prev,n,n.next)<0?ze(n,t,n.next)>=0&&ze(n,n.prev,t)>=0:ze(n,t,n.prev)<0||ze(n,n.next,t)<0}function Jm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Gf(n,t){let e=Ah(n.i,n.x,n.y),i=Ah(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function zu(n,t,e,i){let s=Ah(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Da(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ah(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jm(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Rh=class{static triangulate(t,e,i=2){return Nm(t,e,i)}},ds=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Gu(t),Vu(i,t);let a=t.length;e.forEach(Gu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Vu(i,e[l]);let o=Rh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Gu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Vu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var pi=class n extends qe{constructor(t=new fi([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,U=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Km,x,v=!1,b,M,g,S;if(p){x=p.getSpacedPoints(h),v=!0,f=!1;let Q=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(h,Q),M=new F,g=new F,S=new F}f||(U=0,u=0,m=0,y=0);let C=o.extractPoints(c),E=C.shape,T=C.holes;if(!ds.isClockWise(E)){E=E.reverse();for(let Q=0,ut=T.length;Q<ut;Q++){let gt=T[Q];ds.isClockWise(gt)&&(T[Q]=gt.reverse())}}function L(Q){let gt=10000000000000001e-36,Pt=Q[0];for(let vt=1;vt<=Q.length;vt++){let Qt=vt%Q.length,Gt=Q[Qt],ne=Gt.x-Pt.x,he=Gt.y-Pt.y,pe=ne*ne+he*he,k=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Pt.x),Math.abs(Pt.y)),je=gt*k*k;if(pe<=je){Q.splice(Qt,1),vt--;continue}Pt=Gt}}L(E),T.forEach(L);let A=T.length,D=E;for(let Q=0;Q<A;Q++){let ut=T[Q];E=E.concat(ut)}function O(Q,ut,gt){return ut||Jt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ut,gt)}let N=E.length;function V(Q,ut,gt){let Pt,vt,Qt,Gt=Q.x-ut.x,ne=Q.y-ut.y,he=gt.x-Q.x,pe=gt.y-Q.y,k=Gt*Gt+ne*ne,je=Gt*pe-ne*he;if(Math.abs(je)>Number.EPSILON){let ue=Math.sqrt(k),Ae=Math.sqrt(he*he+pe*pe),At=ut.x-ne/ue,We=ut.y+Gt/ue,Yt=gt.x-pe/Ae,jt=gt.y+he/Ae,I=((Yt-At)*pe-(jt-We)*he)/(Gt*pe-ne*he);Pt=At+Gt*I-Q.x,vt=We+ne*I-Q.y;let w=Pt*Pt+vt*vt;if(w<=2)return new ft(Pt,vt);Qt=Math.sqrt(w/2)}else{let ue=!1;Gt>Number.EPSILON?he>Number.EPSILON&&(ue=!0):Gt<-Number.EPSILON?he<-Number.EPSILON&&(ue=!0):Math.sign(ne)===Math.sign(pe)&&(ue=!0),ue?(Pt=-ne,vt=Gt,Qt=Math.sqrt(k)):(Pt=Gt,vt=ne,Qt=Math.sqrt(k/2))}return new ft(Pt/Qt,vt/Qt)}let G=[];for(let Q=0,ut=D.length,gt=ut-1,Pt=Q+1;Q<ut;Q++,gt++,Pt++)gt===ut&&(gt=0),Pt===ut&&(Pt=0),G[Q]=V(D[Q],D[gt],D[Pt]);let j=[],Z,Y=G.concat();for(let Q=0,ut=A;Q<ut;Q++){let gt=T[Q];Z=[];for(let Pt=0,vt=gt.length,Qt=vt-1,Gt=Pt+1;Pt<vt;Pt++,Qt++,Gt++)Qt===vt&&(Qt=0),Gt===vt&&(Gt=0),Z[Pt]=V(gt[Pt],gt[Qt],gt[Gt]);j.push(Z),Y=Y.concat(Z)}let rt;if(U===0)rt=ds.triangulateShape(D,T);else{let Q=[],ut=[];for(let gt=0;gt<U;gt++){let Pt=gt/U,vt=u*Math.cos(Pt*Math.PI/2),Qt=m*Math.sin(Pt*Math.PI/2)+y;for(let Gt=0,ne=D.length;Gt<ne;Gt++){let he=O(D[Gt],G[Gt],Qt);dt(he.x,he.y,-vt),Pt===0&&Q.push(he)}for(let Gt=0,ne=A;Gt<ne;Gt++){let he=T[Gt];Z=j[Gt];let pe=[];for(let k=0,je=he.length;k<je;k++){let ue=O(he[k],Z[k],Qt);dt(ue.x,ue.y,-vt),Pt===0&&pe.push(ue)}Pt===0&&ut.push(pe)}}rt=ds.triangulateShape(Q,ut)}let z=rt.length,K=m+y;for(let Q=0;Q<N;Q++){let ut=f?O(E[Q],Y[Q],K):E[Q];v?(g.copy(b.normals[0]).multiplyScalar(ut.x),M.copy(b.binormals[0]).multiplyScalar(ut.y),S.copy(x[0]).add(g).add(M),dt(S.x,S.y,S.z)):dt(ut.x,ut.y,0)}for(let Q=1;Q<=h;Q++)for(let ut=0;ut<N;ut++){let gt=f?O(E[ut],Y[ut],K):E[ut];v?(g.copy(b.normals[Q]).multiplyScalar(gt.x),M.copy(b.binormals[Q]).multiplyScalar(gt.y),S.copy(x[Q]).add(g).add(M),dt(S.x,S.y,S.z)):dt(gt.x,gt.y,d/h*Q)}for(let Q=U-1;Q>=0;Q--){let ut=Q/U,gt=u*Math.cos(ut*Math.PI/2),Pt=m*Math.sin(ut*Math.PI/2)+y;for(let vt=0,Qt=D.length;vt<Qt;vt++){let Gt=O(D[vt],G[vt],Pt);dt(Gt.x,Gt.y,d+gt)}for(let vt=0,Qt=T.length;vt<Qt;vt++){let Gt=T[vt];Z=j[vt];for(let ne=0,he=Gt.length;ne<he;ne++){let pe=O(Gt[ne],Z[ne],Pt);v?dt(pe.x,pe.y+x[h-1].y,x[h-1].x+gt):dt(pe.x,pe.y,d+gt)}}}lt(),ht();function lt(){let Q=s.length/3;if(f){let ut=0,gt=N*ut;for(let Pt=0;Pt<z;Pt++){let vt=rt[Pt];Ot(vt[2]+gt,vt[1]+gt,vt[0]+gt)}ut=h+U*2,gt=N*ut;for(let Pt=0;Pt<z;Pt++){let vt=rt[Pt];Ot(vt[0]+gt,vt[1]+gt,vt[2]+gt)}}else{for(let ut=0;ut<z;ut++){let gt=rt[ut];Ot(gt[2],gt[1],gt[0])}for(let ut=0;ut<z;ut++){let gt=rt[ut];Ot(gt[0]+N*h,gt[1]+N*h,gt[2]+N*h)}}i.addGroup(Q,s.length/3-Q,0)}function ht(){let Q=s.length/3,ut=0;ct(D,ut),ut+=D.length;for(let gt=0,Pt=T.length;gt<Pt;gt++){let vt=T[gt];ct(vt,ut),ut+=vt.length}i.addGroup(Q,s.length/3-Q,1)}function ct(Q,ut){let gt=Q.length;for(;--gt>=0;){let Pt=gt,vt=gt-1;vt<0&&(vt=Q.length-1);for(let Qt=0,Gt=h+U*2;Qt<Gt;Qt++){let ne=N*Qt,he=N*(Qt+1),pe=ut+Pt+ne,k=ut+vt+ne,je=ut+vt+he,ue=ut+Pt+he;yt(pe,k,je,ue)}}}function dt(Q,ut,gt){l.push(Q),l.push(ut),l.push(gt)}function Ot(Q,ut,gt){Ft(Q),Ft(ut),Ft(gt);let Pt=s.length/3,vt=_.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);Bt(vt[0]),Bt(vt[1]),Bt(vt[2])}function yt(Q,ut,gt,Pt){Ft(Q),Ft(ut),Ft(Pt),Ft(ut),Ft(gt),Ft(Pt);let vt=s.length/3,Qt=_.generateSideWallUV(i,s,vt-6,vt-3,vt-2,vt-1);Bt(Qt[0]),Bt(Qt[1]),Bt(Qt[3]),Bt(Qt[1]),Bt(Qt[2]),Bt(Qt[3])}function Ft(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function Bt(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Qm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new hl[s.type]().fromJSON(s)),new n(i,t.options)}},Km={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ft(r,a),new ft(o,l),new ft(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[s*3],u=t[s*3+1],m=t[s*3+2],y=t[r*3],U=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ft(a,1-l),new ft(c,1-d),new ft(f,1-m),new ft(y,1-p)]:[new ft(o,1-l),new ft(h,1-d),new ft(u,1-m),new ft(U,1-p)]}};function Qm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fs=class n extends qe{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new F,f=new ft,u=new F,m=new F,y=new F,U=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:U=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,u.x=p*1,u.y=-U,u.z=p*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:U=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,u.x=p*1,u.y=-U,u.z=p*0,m.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(m)}for(let _=0;_<=e;_++){let x=i+_*h*s,v=Math.sin(x),b=Math.cos(x);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*v,d.y=t[M].y,d.z=t[M].x*b,a.push(d.x,d.y,d.z),f.x=_/e,f.y=M/(t.length-1),o.push(f.x,f.y);let g=l[3*M+0]*v,S=l[3*M+1],C=l[3*M+0]*b;c.push(g,S,C)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let v=x+_*t.length,b=v,M=v+t.length,g=v+t.length+1,S=v+1;r.push(b,M,S),r.push(g,S,M)}this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(o,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Bs=class n extends al{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},en=class n extends qe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,u=[],m=[],y=[],U=[];for(let p=0;p<h;p++){let _=p*f-a;for(let x=0;x<c;x++){let v=x*d-r;m.push(v,-_,0),y.push(0,0,1),U.push(x/o),U.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let x=_+c*p,v=_+c*(p+1),b=_+1+c*(p+1),M=_+1+c*p;u.push(x,v,M),u.push(v,b,M)}this.setIndex(u),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(y,3)),this.setAttribute("uv",new Kt(U,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Dn=class n extends qe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,f=new F,u=[],m=[],y=[],U=[];for(let p=0;p<=i;p++){let _=[],x=p/i,v=a+x*o,b=t*Math.cos(v),M=Math.sqrt(t*t-b*b),g=0;p===0&&a===0?g=.5/e:p===i&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let C=S/e,E=s+C*r;d.x=-M*Math.cos(E),d.y=b,d.z=M*Math.sin(E),m.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),U.push(C+g,1-x),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let x=h[p][_+1],v=h[p][_],b=h[p+1][_],M=h[p+1][_+1];(p!==0||a>0)&&u.push(x,v,M),(p!==i-1||l<Math.PI)&&u.push(v,b,M)}this.setIndex(u),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(y,3)),this.setAttribute("uv",new Kt(U,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ye=class n extends qe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new F,u=new F,m=new F;for(let y=0;y<=i;y++){let U=a+y/i*o;for(let p=0;p<=s;p++){let _=p/s*r;u.x=(t+e*Math.cos(U))*Math.cos(_),u.y=(t+e*Math.cos(U))*Math.sin(_),u.z=e*Math.sin(U),c.push(u.x,u.y,u.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),m.subVectors(u,f).normalize(),h.push(m.x,m.y,m.z),d.push(p/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let U=1;U<=s;U++){let p=(s+1)*y+U-1,_=(s+1)*(y-1)+U-1,x=(s+1)*(y-1)+U,v=(s+1)*y+U;l.push(p,_,v),l.push(_,x,v)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Na=class n extends qe{constructor(t=new Ca(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new ft,h=new F,d=[],f=[],u=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(u,2));function y(){for(let x=0;x<e;x++)U(x);U(r===!1?e:0),_(),p()}function U(x){h=t.getPointAt(x/e,h);let v=a.normals[x],b=a.binormals[x];for(let M=0;M<=s;M++){let g=M/s*Math.PI*2,S=Math.sin(g),C=-Math.cos(g);l.x=C*v.x+S*b.x,l.y=C*v.y+S*b.y,l.z=C*v.z+S*b.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=e;x++)for(let v=1;v<=s;v++){let b=(s+1)*(x-1)+(v-1),M=(s+1)*x+(v-1),g=(s+1)*x+v,S=(s+1)*(x-1)+v;m.push(b,M,S),m.push(M,g,S)}}function _(){for(let x=0;x<=e;x++)for(let v=0;v<=s;v++)c.x=x/e,c.y=v/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new hl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ws(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Wu(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Wu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function An(n){let t={};for(let e=0;e<n.length;e++){let i=Ws(n[e]);for(let s in i)t[s]=i[s]}return t}function Wu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function t0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ld(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Vf={clone:Ws,merge:An},e0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e0,this.fragmentShader=n0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=t0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new te().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Te().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ul=class extends Qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ui=class extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fn=class extends Ui{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ls('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ls('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Fa=class extends Yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Tl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fl=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ur(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ko(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ul=class extends Us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sh,endingEnd:Sh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Eh:r=t,o=2*e-i;break;case Th:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Eh:a=t,l=2*i-e;break;case Th:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(i-e)/(s-e),y=m*m,U=y*m,p=-f*U+2*f*y-f*m,_=(1+f)*U+(-1.5-2*f)*y+(-.5+f)*m+1,x=(-1-u)*U+(1.5+u)*y+.5*m,v=u*U-u*y;for(let b=0;b!==o;++b)r[b]=p*a[h+b]+_*a[c+b]+x*a[l+b]+v*a[d+b];return r}},ml=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},gl=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xl=class extends Us{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-e)/(s-e),y=1-m;for(let U=0;U!==o;++U)r[U]=a[c+U]*y+a[l+U]*m;return r}let f=o*2,u=t-1;for(let m=0;m!==o;++m){let y=a[c+m],U=a[l+m],p=u*f+m*2,_=d[p],x=d[p+1],v=t*f+m*2,b=h[v],M=h[v+1],g=s0(i,e,_,b,s);r[m]=Wf(g,y,x,M,U)}return r}};function Wf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function i0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function s0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Wf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=i0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $n=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ur(e,this.TimeBufferType),this.values=Ur(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ur(t.times,Array),values:Ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ko(t.settings)&&(i.settings={inTangents:Ur(t.settings.inTangents,Array),outTangents:Ur(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case Qo:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break;case bh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return bh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ko(this.settings)&&(qu(this.settings.inTangents,t),qu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ko(this.settings)&&($u(this.settings.inTangents,t),$u(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&rm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,f=d-i,u=d+i;for(let m=0;m!==i;++m){let y=e[d+m];if(y!==e[f+m]||y!==e[u+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function $u(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Qo;var ms=class extends $n{constructor(t,e,i){super(t,e,i)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=ua;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};yl.prototype.ValueTypeName="color";var _l=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};_l.prototype.ValueTypeName="number";var vl=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)In.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ba=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends $n{constructor(t,e,i){super(t,e,i)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=ua;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};Ml.prototype.ValueTypeName="vector";var Ch={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Xu(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Xu(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Xu(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var bl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qf=new bl,Os=class{constructor(t){this.manager=t!==void 0?t:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Os.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi={},Ph=class extends Error{constructor(t,e){super(t),this.response=e}},Oa=class extends Os{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ch.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(qi[t]!==void 0){qi[t].push({onLoad:e,onProgress:i,onError:s});return}qi[t]=[],qi[t].push({onLoad:e,onProgress:i,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Zt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=qi[t],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=f?parseInt(f):0,m=u!==0,y=0,U=new ReadableStream({start(p){_();function _(){d.read().then(({done:x,value:v})=>{if(x)p.close();else{y+=v.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:u});for(let M=0,g=h.length;M<g;M++){let S=h[M];S.onProgress&&S.onProgress(b)}p.enqueue(v),_()}},x=>{p.error(x)})}}});return new Response(U)}else throw new Ph(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(f);return c.arrayBuffer().then(m=>u.decode(m))}}}).then(c=>{Ch.add(`file:${t}`,c);let h=qi[t];delete qi[t];for(let d=0,f=h.length;d<f;d++){let u=h[d];u.onLoad&&u.onLoad(c)}}).catch(c=>{let h=qi[t];if(h===void 0)throw this.manager.itemError(t),c;delete qi[t];for(let d=0,f=h.length;d<f;d++){let u=h[d];u.onError&&u.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Tr=class extends be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ha=class extends Tr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mh=new Te,Yu=new F,Zu=new F,ka=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yu),Zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Mh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Mh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===_r||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Mh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zo=new F,Go=new In,Ti=new F,za=class extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zo,Go,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Go,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(zo,Go,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Go,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cs=new F,Ju=new ft,ju=new ft,hn=class extends za{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tl*2*Math.atan(Math.tan(Kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,Ju,ju),e.subVectors(ju,Ju)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Kc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ih=class extends ka{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},Ga=class extends Tr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ih}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Va=class extends za{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lh=class extends ka{constructor(){super(new Va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends Tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new Lh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var mr=-90,gr=1,Ar=class extends be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(mr,gr,t,e);s.layers=this.layers,this.add(s);let r=new hn(mr,gr,t,e);r.layers=this.layers,this.add(r);let a=new hn(mr,gr,t,e);a.layers=this.layers,this.add(a);let o=new hn(mr,gr,t,e);o.layers=this.layers,this.add(o);let l=new hn(mr,gr,t,e);l.layers=this.layers,this.add(l);let c=new hn(mr,gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let U=!1;t.isWebGLRenderer===!0?U=t.state.buffers.depth.getReversed():U=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),U&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),U&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),U&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),U&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),U&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),U&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Sl=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var cd="\\[\\]\\.:\\/",r0=new RegExp("["+cd+"]","g"),hd="[^"+cd+"]",a0="[^"+cd.replace("\\.","")+"]",o0=/((?:WC+[\/:])*)/.source.replace("WC",hd),l0=/(WCOD+)?/.source.replace("WCOD",a0),c0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hd),h0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hd),d0=new RegExp("^"+o0+l0+c0+h0+"$"),u0=["material","materials","bones","map"],Dh=class{constructor(t,e,i){let s=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(r0,"")}static parseTrackName(t){let e=d0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);u0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Dh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vv=new Float32Array(1);var Nh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}},Ku=new ft,El=class{constructor(t=new ft(1/0,1/0),e=new ft(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ku.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ku).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var Wa=class{constructor(){this.type="ShapePath",this.color=new Xt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new Pi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,i,s){return this.currentPath.quadraticCurveTo(t,e,i,s),this}bezierCurveTo(t,e,i,s,r,a){return this.currentPath.bezierCurveTo(t,e,i,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,d=c.length;for(let f=0,u=d-1;f<d;u=f++){let m=c[f],y=c[u];m.y>l.y!=y.y>l.y&&l.x<(y.x-m.x)*(l.y-m.y)/(y.y-m.y)+m.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new ft);if(t(h,l))return h;let d=h.y,f=[],u=l.length;for(let m=0;m<u;m++){let y=l[m],U=l[(m+1)%u];if(y.y>d!=U.y>d){let p=y.x+(d-y.y)*(U.x-y.x)/(U.y-y.y);f.push(p)}}return f.length>1&&(f.sort((m,y)=>m-y),h.x=(f[0]+f[1])/2),h}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(Zt('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let s=i==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=ds.area(c);if(h===0)continue;let d=new El;for(let f=0;f<c.length;f++)d.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let f=r[d];if(f.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new fi;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Pi;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function dd(n,t,e,i){let s=f0(i);switch(e){case Qh:return n*t;case Ll:return n*t/s.components*s.byteLength;case Dl:return n*t/s.components*s.byteLength;case xs:return n*t*2/s.components*s.byteLength;case Nl:return n*t*2/s.components*s.byteLength;case td:return n*t*3/s.components*s.byteLength;case yi:return n*t*4/s.components*s.byteLength;case Fl:return n*t*4/s.components*s.byteLength;case Xa:case Ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Za:case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:case kl:return Math.max(n,16)*Math.max(t,8)/4;case Bl:case Hl:return Math.max(n,8)*Math.max(t,8)/2;case zl:case Gl:case Wl:case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vl:case ja:case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case oc:case lc:case cc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case hc:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ka:case uc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function f0(n){switch(n){case Fn:case Zh:return{byteLength:1,components:1};case Ir:case Jh:case xi:return{byteLength:2,components:1};case Pl:case Il:return{byteLength:2,components:4};case gi:case Cl:case ti:return{byteLength:4,components:1};case jh:case Kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function fp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function U0(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){let m=d[f],y=d[u];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++f,d[f]=y)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){let y=d[u];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var m0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M0=`#ifdef USE_AOMAP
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
#endif`,b0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,E0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,H0=`#define PI 3.141592653589793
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
} // validated`,k0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",$0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ng=`#ifdef USE_GRADIENTMAP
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
}`,ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ug=`PhysicalMaterial material;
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
#endif`,fg=`uniform sampler2D dfgLUT;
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
}`,pg=`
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,mg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Eg=`#if defined( USE_POINTS_UV )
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
#endif`,Tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Og=`#ifdef USE_NORMALMAP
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
#endif`,Hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t1=`float getShadowMask() {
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
}`,e1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s1=`#ifdef USE_SKINNING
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
#endif`,r1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c1=`#ifdef USE_TRANSMISSION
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
#endif`,h1=`#ifdef USE_TRANSMISSION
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m1=`uniform sampler2D t2D;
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`uniform float backgroundBlurriness;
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`#include <common>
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
}`,M1=`#if DEPTH_PACKING == 3200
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
}`,b1=`#define DISTANCE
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
}`,S1=`#define DISTANCE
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`uniform float scale;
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
}`,A1=`uniform vec3 diffuse;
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
}`,R1=`#include <common>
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
}`,C1=`uniform vec3 diffuse;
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
}`,P1=`#define LAMBERT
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
}`,I1=`#define LAMBERT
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
}`,L1=`#define MATCAP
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
}`,D1=`#define MATCAP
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
}`,N1=`#define NORMAL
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
}`,F1=`#define NORMAL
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
}`,B1=`#define PHONG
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
}`,O1=`#define PHONG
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
}`,H1=`#define STANDARD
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
}`,k1=`#define STANDARD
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
}`,z1=`#define TOON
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
}`,G1=`#define TOON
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
}`,V1=`uniform float size;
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
}`,W1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,$1=`uniform vec3 color;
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
}`,X1=`uniform float rotation;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:m0,alphahash_pars_fragment:g0,alphamap_fragment:x0,alphamap_pars_fragment:y0,alphatest_fragment:_0,alphatest_pars_fragment:v0,aomap_fragment:M0,aomap_pars_fragment:b0,batching_pars_vertex:S0,batching_vertex:E0,begin_vertex:T0,beginnormal_vertex:w0,bsdfs:A0,iridescence_fragment:R0,bumpmap_pars_fragment:C0,clipping_planes_fragment:P0,clipping_planes_pars_fragment:I0,clipping_planes_pars_vertex:L0,clipping_planes_vertex:D0,color_fragment:N0,color_pars_fragment:F0,color_pars_vertex:B0,color_vertex:O0,common:H0,defaultnormal_vertex:k0,displacementmap_pars_vertex:z0,displacementmap_vertex:G0,emissivemap_fragment:V0,emissivemap_pars_fragment:W0,colorspace_fragment:q0,colorspace_pars_fragment:$0,envmap_fragment:X0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:Z0,envmap_pars_vertex:J0,envmap_physical_pars_fragment:og,envmap_vertex:j0,fog_vertex:K0,fog_pars_vertex:Q0,fog_fragment:tg,fog_pars_fragment:eg,gradientmap_pars_fragment:ng,lightmap_pars_fragment:ig,lights_lambert_fragment:sg,lights_lambert_pars_fragment:rg,lights_pars_begin:ag,lights_toon_fragment:lg,lights_toon_pars_fragment:cg,lights_phong_fragment:hg,lights_phong_pars_fragment:dg,lights_physical_fragment:ug,lights_physical_pars_fragment:fg,lights_fragment_begin:pg,lights_fragment_maps:Ug,lights_fragment_end:mg,lightprobes_pars_fragment:gg,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:vg,map_fragment:Mg,map_pars_fragment:bg,map_particle_fragment:Sg,map_particle_pars_fragment:Eg,metalnessmap_fragment:Tg,metalnessmap_pars_fragment:wg,morphinstance_vertex:Ag,morphcolor_vertex:Rg,morphnormal_vertex:Cg,morphtarget_pars_vertex:Pg,morphtarget_vertex:Ig,normal_fragment_begin:Lg,normal_fragment_maps:Dg,normal_pars_fragment:Ng,normal_pars_vertex:Fg,normal_vertex:Bg,normalmap_pars_fragment:Og,clearcoat_normal_fragment_begin:Hg,clearcoat_normal_fragment_maps:kg,clearcoat_pars_fragment:zg,iridescence_pars_fragment:Gg,opaque_fragment:Vg,packing:Wg,premultiplied_alpha_fragment:qg,project_vertex:$g,dithering_fragment:Xg,dithering_pars_fragment:Yg,roughnessmap_fragment:Zg,roughnessmap_pars_fragment:Jg,shadowmap_pars_fragment:jg,shadowmap_pars_vertex:Kg,shadowmap_vertex:Qg,shadowmask_pars_fragment:t1,skinbase_vertex:e1,skinning_pars_vertex:n1,skinning_vertex:i1,skinnormal_vertex:s1,specularmap_fragment:r1,specularmap_pars_fragment:a1,tonemapping_fragment:o1,tonemapping_pars_fragment:l1,transmission_fragment:c1,transmission_pars_fragment:h1,uv_pars_fragment:d1,uv_pars_vertex:u1,uv_vertex:f1,worldpos_vertex:p1,background_vert:U1,background_frag:m1,backgroundCube_vert:g1,backgroundCube_frag:x1,cube_vert:y1,cube_frag:_1,depth_vert:v1,depth_frag:M1,distance_vert:b1,distance_frag:S1,equirect_vert:E1,equirect_frag:T1,linedashed_vert:w1,linedashed_frag:A1,meshbasic_vert:R1,meshbasic_frag:C1,meshlambert_vert:P1,meshlambert_frag:I1,meshmatcap_vert:L1,meshmatcap_frag:D1,meshnormal_vert:N1,meshnormal_frag:F1,meshphong_vert:B1,meshphong_frag:O1,meshphysical_vert:H1,meshphysical_frag:k1,meshtoon_vert:z1,meshtoon_frag:G1,points_vert:V1,points_frag:W1,shadow_vert:q1,shadow_frag:$1,sprite_vert:X1,sprite_frag:Y1},Lt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Di={basic:{uniforms:An([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:An([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:An([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:An([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:An([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:An([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:An([Lt.points,Lt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:An([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:An([Lt.common,Lt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:An([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:An([Lt.sprite,Lt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:An([Lt.common,Lt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:An([Lt.lights,Lt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Di.physical={uniforms:An([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var fc={r:0,b:0,g:0},Z1=new Te,pp=new te;pp.set(-1,0,0,0,1,0,0,0,1);function J1(n,t,e,i,s,r){let a=new Xt(0),o=s===!0?0:1,l,c,h=null,d=0,f=null;function u(_){let x=_.isScene===!0?_.background:null;if(x&&x.isTexture){let v=_.backgroundBlurriness>0;x=t.get(x,v)}return x}function m(_){let x=!1,v=u(_);v===null?U(a,o):v&&v.isColor&&(U(v,1),x=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,x){let v=u(x);v&&v.isCubeTexture?(c===void 0&&(c=new W(new se(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Ws(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,M,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(x.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pp),c.material.toneMapped=ge.getTransfer(v.colorSpace)!==Se,(h!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new W(new en(2,2),new Qn({name:"BackgroundMaterial",uniforms:Ws(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ge.getTransfer(v.colorSpace)!==Se,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function U(_,x){_.getRGB(fc,ld(n)),e.buffers.color.setClear(fc.r,fc.g,fc.b,x,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),o=x,U(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,U(a,o)},render:m,addToRenderList:y,dispose:p}}function j1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(T,P,L,A,D){let O=!1,N=d(T,A,L,P);r!==N&&(r=N,c(r.object)),O=u(T,A,L,D),O&&m(T,A,L,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(T,P,L,A),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function d(T,P,L,A){let D=A.wireframe===!0,O=i[P.id];O===void 0&&(O={},i[P.id]=O);let N=T.isInstancedMesh===!0?T.id:0,V=O[N];V===void 0&&(V={},O[N]=V);let G=V[L.id];G===void 0&&(G={},V[L.id]=G);let j=G[D];return j===void 0&&(j=f(l()),G[D]=j),j}function f(T){let P=[],L=[],A=[];for(let D=0;D<e;D++)P[D]=0,L[D]=0,A[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:A,object:T,attributes:{},index:null}}function u(T,P,L,A){let D=r.attributes,O=P.attributes,N=0,V=L.getAttributes();for(let G in V)if(V[G].location>=0){let Z=D[G],Y=O[G];if(Y===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor)),Z===void 0||Z.attribute!==Y||Y&&Z.data!==Y.data)return!0;N++}return r.attributesNum!==N||r.index!==A}function m(T,P,L,A){let D={},O=P.attributes,N=0,V=L.getAttributes();for(let G in V)if(V[G].location>=0){let Z=O[G];Z===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(Z=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(Z=T.instanceColor));let Y={};Y.attribute=Z,Z&&Z.data&&(Y.data=Z.data),D[G]=Y,N++}r.attributes=D,r.attributesNum=N,r.index=A}function y(){let T=r.newAttributes;for(let P=0,L=T.length;P<L;P++)T[P]=0}function U(T){p(T,0)}function p(T,P){let L=r.newAttributes,A=r.enabledAttributes,D=r.attributeDivisors;L[T]=1,A[T]===0&&(n.enableVertexAttribArray(T),A[T]=1),D[T]!==P&&(n.vertexAttribDivisor(T,P),D[T]=P)}function _(){let T=r.newAttributes,P=r.enabledAttributes;for(let L=0,A=P.length;L<A;L++)P[L]!==T[L]&&(n.disableVertexAttribArray(L),P[L]=0)}function x(T,P,L,A,D,O,N){N===!0?n.vertexAttribIPointer(T,P,L,D,O):n.vertexAttribPointer(T,P,L,A,D,O)}function v(T,P,L,A){y();let D=A.attributes,O=L.getAttributes(),N=P.defaultAttributeValues;for(let V in O){let G=O[V];if(G.location>=0){let j=D[V];if(j===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(j=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(j=T.instanceColor)),j!==void 0){let Z=j.normalized,Y=j.itemSize,rt=t.get(j);if(rt===void 0)continue;let z=rt.buffer,K=rt.type,lt=rt.bytesPerElement,ht=K===n.INT||K===n.UNSIGNED_INT||j.gpuType===Cl;if(j.isInterleavedBufferAttribute){let ct=j.data,dt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,Ot=j.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let yt=0;yt<G.locationSize;yt++)p(G.location+yt,ct.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let yt=0;yt<G.locationSize;yt++)U(G.location+yt);n.bindBuffer(n.ARRAY_BUFFER,z);for(let yt=0;yt<G.locationSize;yt++)x(G.location+yt,Y/G.locationSize,K,Z,dt*lt,(Ot+Y/G.locationSize*yt)*lt,ht)}else{if(j.isInstancedBufferAttribute){for(let ct=0;ct<G.locationSize;ct++)p(G.location+ct,j.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ct=0;ct<G.locationSize;ct++)U(G.location+ct);n.bindBuffer(n.ARRAY_BUFFER,z);for(let ct=0;ct<G.locationSize;ct++)x(G.location+ct,Y/G.locationSize,K,Z,Y*lt,Y/G.locationSize*ct*lt,ht)}}else if(N!==void 0){let Z=N[V];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(G.location,Z);break;case 3:n.vertexAttrib3fv(G.location,Z);break;case 4:n.vertexAttrib4fv(G.location,Z);break;default:n.vertexAttrib1fv(G.location,Z)}}}}_()}function b(){C();for(let T in i){let P=i[T];for(let L in P){let A=P[L];for(let D in A){let O=A[D];for(let N in O)h(O[N].object),delete O[N];delete A[D]}}delete i[T]}}function M(T){if(i[T.id]===void 0)return;let P=i[T.id];for(let L in P){let A=P[L];for(let D in A){let O=A[D];for(let N in O)h(O[N].object),delete O[N];delete A[D]}}delete i[T.id]}function g(T){for(let P in i){let L=i[P];for(let A in L){let D=L[A];if(D[T.id]===void 0)continue;let O=D[T.id];for(let N in O)h(O[N].object),delete O[N];delete D[T.id]}}}function S(T){for(let P in i){let L=i[P],A=T.isInstancedMesh===!0?T.id:0,D=L[A];if(D!==void 0){for(let O in D){let N=D[O];for(let V in N)h(N[V].object),delete N[V];delete D[O]}delete L[A],Object.keys(L).length===0&&delete i[P]}}}function C(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:U,disableUnusedAttributes:_}}function K1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Q1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==yi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Fn&&g!==ti&&!S&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),U=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:U,maxAttributes:p,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:v,maxSamples:b,samples:M}}function tx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new di,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let m=d.clippingPlanes,y=d.clipIntersection,U=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!U)r?h(null):c();else{let _=r?0:i,x=_*4,v=p.clippingState||null;l.value=v,v=h(m,f,x,u);for(let b=0;b!==x;++b)v[b]=e[b];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,m){let y=d!==null?d.length:0,U=null;if(y!==0){if(U=l.value,m!==!0||U===null){let p=u+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(U===null||U.length<p)&&(U=new Float32Array(p));for(let x=0,v=u;x!==y;++x,v+=4)a.copy(d[x]).applyMatrix4(_,o),a.normal.toArray(U,v),U[v+3]=a.constant}l.value=U,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,U}}var no=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ma(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new se(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Oe,blending:Hs});r.uniforms.tEquirect.value=e;let a=new W(s,r),o=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Pn),new Ar(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},$f=256,ex=3,nx=20,Up=256,mp=16,ix=3,sx=new F,rx=new Xt,ys=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new W(new se(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=sx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(rx));let U=new Ar(i,s,h);return U.position.copy(o),U.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($f,Bf(t))}_fromTexture(t,e){t.mapping===Gs||t.mapping===Pr?this._setSize(t.image.length===0?$f:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Xf(t,!1,!1),i=Math.log2(t)-ex;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Xf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Gs||t.mapping===Pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ax(),this._integrationMaterial=ox());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/mp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-ix)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Up*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=lx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Xf(n,t,e){return new no(n,{minFilter:Ji,generateMipmaps:t,type:xi,colorSpace:fa,depthBuffer:e})}function io(n,t,e){return new Qn({name:n,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:Oe,blending:Hs,depthTest:!1,depthWrite:!1})}function ax(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Up}u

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
	`)}function ox(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mp}},`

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
	`)}function lx(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nx}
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
	`)}function Yf(){return io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zf(){return io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===wl||u===Al)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new no(m.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,m=u===wl||u===Al,y=u===Gs||u===Pr;if(m||y){let U=e.get(f),p=U!==void 0?U.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new ys(n)),U=m?i.fromEquirectangular(f,U):i.fromCubemap(f,U),U.texture.pmremVersion=f.pmremVersion,e.set(f,U),U.texture;if(U!==void 0)return U.texture;{let _=f.image;return m&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new ys(n)),U=m?i.fromEquirectangular(f):i.fromCubemap(f),U.texture.pmremVersion=f.pmremVersion,e.set(f,U),f.addEventListener("dispose",h),U.texture):null}}}return f}function o(f,u){return u===wl?f.mapping=Gs:u===Al&&(f.mapping=Pr),f}function l(f){let u=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&u++;return u===m}function c(f){let u=f.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function hx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ls("WebGLRenderer: "+i+" extension not supported."),s}}}function dx(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let U in m.attributes)t.remove(m.attributes[U]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let U in y)t.update(y[U],n.ARRAY_BUFFER)}function d(m){let y=m.index,U=m.attributes.position,p=0;if(U===void 0)return;let _=y!==null?y.array.length:U.array.length/3-1,x=U.count>=65535?ya:xa,v=new x(Math.ceil(_/3)*6,1),b=v.array;if(y!==null){let g=y.array;p=y.version;for(let S=0,C=0;S<_;S+=3){let E=g[S+0],T=g[S+1],P=g[S+2];b[C++]=E,b[C++]=T,b[C++]=T,b[C++]=P,b[C++]=P,b[C++]=E}}else{p=U.version;for(let g=0,S=0;g<_;g+=3){let C=g+0,E=g+1,T=g+2;b[S++]=C,b[S++]=E,b[S++]=E,b[S++]=T,b[S++]=T,b[S++]=C}}v.version=p;let M=r.get(m);M&&t.remove(M),r.set(m,v)}function f(m){let y=r.get(m);if(y){let U=m.index;U!==null&&y.version<U.version&&d(m)}else d(m);return r.get(m)}function u(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function ux(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,d*a,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,u);let y=0;for(let U=0;U<u;U++)y+=f[U];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function px(n,t,e){let i=new WeakMap,s=new Be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let C=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,U=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],x=0;u===!0&&(x=1),m===!0&&(x=2),y===!0&&(x=3);let v=o.attributes.position.count*x,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*b*4*d),g=new ma(M,v,b,d);g.type=ti,g.needsUpdate=!0;let S=x*4;for(let E=0;E<d;E++){let T=U[E],P=p[E],L=_[E],A=v*b*4*E;for(let D=0;D<T.count;D++){let O=D*S;u===!0&&(s.fromBufferAttribute(T,D),M[A+O+0]=s.x,M[A+O+1]=s.y,M[A+O+2]=s.z,M[A+O+3]=0),m===!0&&(s.fromBufferAttribute(P,D),M[A+O+4]=s.x,M[A+O+5]=s.y,M[A+O+6]=s.z,M[A+O+7]=0),y===!0&&(s.fromBufferAttribute(L,D),M[A+O+8]=s.x,M[A+O+9]=s.y,M[A+O+10]=s.z,M[A+O+11]=L.itemSize===4?s.w:1)}}f={count:d,texture:g,size:new ft(v,b)},i.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ux(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var mx={[Gh]:"LINEAR_TONE_MAPPING",[Vh]:"REINHARD_TONE_MAPPING",[Wh]:"CINEON_TONE_MAPPING",[zs]:"ACES_FILMIC_TONE_MAPPING",[$h]:"AGX_TONE_MAPPING",[Xh]:"NEUTRAL_TONE_MAPPING",[qh]:"CUSTOM_TONE_MAPPING"};function gx(n,t,e,i,s,r){let a=new Vn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new qe;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let d=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new W(h,d),u=new Va(-1,1,1,-1,0,1),m=null,y=null,U=!1,p,_=null,x=[],v=!1;this.setSize=function(b,M){a.setSize(b,M),o!==null&&o.setSize(b,M),l!==null&&l.setSize(b,M);for(let g=0;g<x.length;g++){let S=x[g];S.setSize&&S.setSize(b,M)}},this.setEffects=function(b){x=b,v=x.length>0&&x[0].isRenderPass===!0;let M=a.width,g=a.height;x.length>0&&o===null&&(o=new Vn(M,g,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new Vn(M,g,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&x.some(C=>C.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Zi(M,g),r===!0&&(c.format=ji,c.type=Vs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let C=0;C<x.length;C++){let E=x[C];E.setSize&&E.setSize(M,g),S&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(b,M){if(U||b.toneMapping===Ii&&x.length===0)return!1;if(_=M,M!==null){let g=M.width,S=M.height;(a.width!==g||a.height!==S)&&this.setSize(g,S)}return v===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=Ii,!0},this.hasRenderPass=function(){return v},this.end=function(b,M){b.toneMapping=p,U=!0;let g=a,S=o;for(let C=0;C<x.length;C++){let E=x[C];E.enabled!==!1&&(E.render(b,S,g,M),E.needsSwap!==!1&&(g=S,S=S===o?l:o))}if(m!==b.outputColorSpace||y!==b.toneMapping){m=b.outputColorSpace,y=b.toneMapping,d.defines={},ge.getTransfer(m)===Se&&(d.defines.SRGB_TRANSFER="");let C=mx[y];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,b.setRenderTarget(_),b.render(f,u),_=null,U=!1},this.isCompositing=function(){return U},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var gp=new Ln,xp=new Zi(1,1),yp=new ba(1),_p=new ma,vp=new il,Mp=new Ma,Jf=[],jf=[],Kf=new Float32Array(16),Qf=new Float32Array(9),tp=new Float32Array(4);function Fr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Jf[s];if(r===void 0&&(r=new Float32Array(s),Jf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function nn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Uc(n,t){let e=jf[t];e===void 0&&(e=new Int32Array(t),jf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function xx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2fv(this.addr,t),sn(e,t)}}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;n.uniform3fv(this.addr,t),sn(e,t)}}function vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4fv(this.addr,t),sn(e,t)}}function Mx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;tp.set(i),n.uniformMatrix2fv(this.addr,!1,tp),sn(e,i)}}function bx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;Qf.set(i),n.uniformMatrix3fv(this.addr,!1,Qf),sn(e,i)}}function Sx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;Kf.set(i),n.uniformMatrix4fv(this.addr,!1,Kf),sn(e,i)}}function Ex(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2iv(this.addr,t),sn(e,t)}}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3iv(this.addr,t),sn(e,t)}}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4iv(this.addr,t),sn(e,t)}}function Rx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2uiv(this.addr,t),sn(e,t)}}function Px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3uiv(this.addr,t),sn(e,t)}}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4uiv(this.addr,t),sn(e,t)}}function mc(n){return n.version===0&&(n.compareFunction=id,n.needsUpdate=!0),n}function Lx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=mc(xp):r=gp,e.setTexture2D(t||r,s)}function Dx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||vp,s)}function Nx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=mc(yp):r=Mp,e.setTextureCube(t||r,s)}function Fx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||_p,s)}function Bx(n){switch(n){case 5126:return xx;case 35664:return yx;case 35665:return _x;case 35666:return vx;case 35674:return Mx;case 35675:return bx;case 35676:return Sx;case 5124:case 35670:return Ex;case 35667:case 35671:return Tx;case 35668:case 35672:return wx;case 35669:case 35673:return Ax;case 5125:return Rx;case 36294:return Cx;case 36295:return Px;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Fx}}function Ox(n,t){n.uniform1fv(this.addr,t)}function Hx(n,t){let e=Fr(t,this.size,2);n.uniform2fv(this.addr,e)}function kx(n,t){let e=Fr(t,this.size,3);n.uniform3fv(this.addr,e)}function zx(n,t){let e=Fr(t,this.size,4);n.uniform4fv(this.addr,e)}function Gx(n,t){let e=Fr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Vx(n,t){let e=Fr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Wx(n,t){let e=Fr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function qx(n,t){n.uniform1iv(this.addr,t)}function $x(n,t){n.uniform2iv(this.addr,t)}function Xx(n,t){n.uniform3iv(this.addr,t)}function Yx(n,t){n.uniform4iv(this.addr,t)}function Zx(n,t){n.uniform1uiv(this.addr,t)}function Jx(n,t){n.uniform2uiv(this.addr,t)}function jx(n,t){n.uniform3uiv(this.addr,t)}function Kx(n,t){n.uniform4uiv(this.addr,t)}function Qx(n,t,e){let i=this.cache,s=t.length,r=Uc(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=mc(xp):a=gp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ty(n,t,e){let i=this.cache,s=t.length,r=Uc(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||vp,r[a])}function ey(n,t,e){let i=this.cache,s=t.length,r=Uc(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=mc(yp):a=Mp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ny(n,t,e){let i=this.cache,s=t.length,r=Uc(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_p,r[a])}function iy(n){switch(n){case 5126:return Ox;case 35664:return Hx;case 35665:return kx;case 35666:return zx;case 35674:return Gx;case 35675:return Vx;case 35676:return Wx;case 5124:case 35670:return qx;case 35667:case 35671:return $x;case 35668:case 35672:return Xx;case 35669:case 35673:return Yx;case 5125:return Zx;case 36294:return Jx;case 36295:return jx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ny}}var pd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Bx(e.type)}},Ud=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iy(e.type)}},md=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},ud=/(\w+)(\])?(\[|\.)?/g;function ep(n,t){n.seq.push(t),n.map[t.id]=t}function sy(n,t,e){let i=n.name,s=i.length;for(ud.lastIndex=0;;){let r=ud.exec(i),a=ud.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ep(e,c===void 0?new pd(o,n,t):new Ud(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new md(o),ep(e,d)),e=d}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);sy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function np(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ry=37297,ay=0;function oy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ip=new te;function ly(n){ge._getMatrix(ip,ge.workingColorSpace,n);let t=`mat3( ${ip.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(n)){case pa:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function sp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+oy(n.getShaderSource(t),o)}else return r}function cy(n,t){let e=ly(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hy={[Gh]:"Linear",[Vh]:"Reinhard",[Wh]:"Cineon",[zs]:"ACESFilmic",[$h]:"AgX",[Xh]:"Neutral",[qh]:"Custom"};function dy(n,t){let e=hy[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pc=new F;function uy(){ge.getLuminanceCoefficients(pc);let n=pc.x.toFixed(4),t=pc.y.toFixed(4),e=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function py(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Uy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function eo(n){return n!==""}function rp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ap(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var my=/^[ \t]*#include +<([\w\d./]+)>/gm;function gd(n){return n.replace(my,gy)}function gy(n,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gd(e)}var xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(n){return n.replace(xy,yy)}function yy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var _y={[qa]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function vy(n){return _y[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var My={[Pr]:"ENVMAP_MODE_REFRACTION"};function by(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":My[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sy={[Tl]:"ENVMAP_BLENDING_MULTIPLY",[vf]:"ENVMAP_BLENDING_MIX",[Mf]:"ENVMAP_BLENDING_ADD"};function Ey(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Sy[n.combine]||"ENVMAP_BLENDING_NONE"}function Ty(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=vy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=by(e),d=Ey(e),f=fy(e),u=py(r),m=s.createProgram(),y,U,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(eo).join(`
`),y.length>0&&(y+=`
`),U=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(eo).join(`
`),U.length>0&&(U+=`
`)):(y=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),U=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?ce.tonemapping_pars_fragment:"",e.toneMapping!==Ii?dy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,cy("linearToOutputTexel",e.outputColorSpace),uy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(eo).join(`
`)),a=gd(a),a=rp(a,e),a=ap(a,e),o=gd(o),o=rp(o,e),o=ap(o,e),a=op(a),o=op(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,U=["#define varying in",e.glslVersion===sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+U);let _=p+y+a,x=p+U+o,v=np(s,s.VERTEX_SHADER,_),b=np(s,s.FRAGMENT_SHADER,x);s.attachShader(m,v),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(E){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(v)||"",L=s.getShaderInfoLog(b)||"",A=T.trim(),D=P.trim(),O=L.trim(),N=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,v,b);else{let G=sp(s,v,"vertex"),j=sp(s,b,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+A+`
`+G+`
`+j)}else A!==""?Zt("WebGLProgram: Program Info Log:",A):(D===""||O==="")&&(V=!1);V&&(E.diagnostics={runnable:N,programLog:A,vertexShader:{log:D,prefix:y},fragmentShader:{log:O,prefix:U}})}s.deleteShader(v),s.deleteShader(b),g=new Dr(s,m),S=Uy(s,m)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,ry)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ay++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=b,this}var wy=0,xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new yd(t),e.set(t,i)),i}},yd=class{constructor(t){this.id=wy++,this.code=t,this.usedTimes=0}};function Ay(n){return n===xs||n===ja||n===Ka}function Ry(n,t,e,i,s,r){let a=new ga,o=new xd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,S,C,E,T,P){let L=E.fog,A=T.geometry,D=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,N=t.get(g.envMap||D,O),V=f[g.type],G=i.precision;g.precision!==null&&(G=i.getMaxPrecision(g.precision),G!==g.precision&&Zt("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));let j=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,Z=j!==void 0?j.length:0,Y=0;A.morphAttributes.position!==void 0&&(Y=1),A.morphAttributes.normal!==void 0&&(Y=2),A.morphAttributes.color!==void 0&&(Y=3);let rt,z,K,lt;if(V){let It=Di[V];rt=It.vertexShader,z=It.fragmentShader}else{rt=g.vertexShader,z=g.fragmentShader;let It=o.getVertexShaderStage(g),Ee=o.getFragmentShaderStage(g);o.update(g,It,Ee),K=It.id,lt=Ee.id}let ht=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),dt=T.isInstancedMesh===!0,Ot=T.isBatchedMesh===!0,yt=!!g.map,Ft=!!g.matcap,Bt=!!N,Q=Bt&&N.isPMREMTexture===!0,ut=!!g.aoMap,gt=!!g.lightMap,Pt=!!g.bumpMap&&g.wireframe===!1,vt=!!g.normalMap,Qt=!!g.displacementMap,Gt=!!g.emissiveMap,ne=!!g.metalnessMap,he=!!g.roughnessMap,pe=g.anisotropy>0,k=g.clearcoat>0,je=g.diffuseRoughness>0,ue=g.dispersion>0,Ae=g.retroreflectivity>0,At=g.iridescence>0,We=g.sheen>0,Yt=g.transmission>0,jt=pe&&!!g.anisotropyMap,I=k&&!!g.clearcoatMap,w=k&&!!g.clearcoatNormalMap,$=k&&!!g.clearcoatRoughnessMap,pt=je&&!!g.diffuseRoughnessMap,ot=At&&!!g.iridescenceMap,Mt=At&&!!g.iridescenceThicknessMap,Rt=We&&!!g.sheenColorMap,nt=We&&!!g.sheenRoughnessMap,it=!!g.specularMap,St=!!g.specularColorMap,B=!!g.specularIntensityMap,st=Yt&&!!g.transmissionMap,tt=Yt&&!!g.thicknessMap,Et=!!g.gradientMap,_t=!!g.alphaMap,bt=g.alphaTest>0,qt=!!g.alphaHash,le=!!g.extensions,Ut=Ii;g.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Ut=n.toneMapping);let $t=Q?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,ie={shaderID:V,shaderType:g.type,shaderName:g.name,vertexShader:rt,fragmentShader:z,defines:g.defines,customVertexShaderID:K,customFragmentShaderID:lt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:Ot,batchingColor:Ot&&T._colorsTexture!==null,instancing:dt,instancingColor:dt&&T.instanceColor!==null,instancingMorph:dt&&T.morphTexture!==null,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:yt,matcap:Ft,envMap:Bt,envMapMode:Bt&&N.mapping,envMapPMREM:Q,envMapMaxLod:Q?$t.length-1:null,envMapSize:Q?$t[0].width:null,aoMap:ut,lightMap:gt,bumpMap:Pt,normalMap:vt,displacementMap:Qt,emissiveMap:Gt,normalMapObjectSpace:vt&&g.normalMapType===Ef,normalMapTangentSpace:vt&&g.normalMapType===Qa,packedNormalMap:vt&&g.normalMapType===Qa&&Ay(g.normalMap.format),metalnessMap:ne,roughnessMap:he,anisotropy:pe,anisotropyMap:jt,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:$,diffuseRoughness:je,diffuseRoughnessMap:pt,dispersion:ue,retroreflection:Ae,iridescence:At,iridescenceMap:ot,iridescenceThicknessMap:Mt,sheen:We,sheenColorMap:Rt,sheenRoughnessMap:nt,specularMap:it,specularColorMap:St,specularIntensityMap:B,transmission:Yt,transmissionMap:st,thicknessMap:tt,gradientMap:Et,opaque:g.transparent===!1&&g.blending===Cr&&g.alphaToCoverage===!1,alphaMap:_t,alphaTest:bt,alphaHash:qt,combine:g.combine,mapUv:yt&&u(g.map.channel),aoMapUv:ut&&u(g.aoMap.channel),lightMapUv:gt&&u(g.lightMap.channel),bumpMapUv:Pt&&u(g.bumpMap.channel),normalMapUv:vt&&u(g.normalMap.channel),displacementMapUv:Qt&&u(g.displacementMap.channel),emissiveMapUv:Gt&&u(g.emissiveMap.channel),metalnessMapUv:ne&&u(g.metalnessMap.channel),roughnessMapUv:he&&u(g.roughnessMap.channel),anisotropyMapUv:jt&&u(g.anisotropyMap.channel),clearcoatMapUv:I&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:nt&&u(g.sheenRoughnessMap.channel),specularMapUv:it&&u(g.specularMap.channel),specularColorMapUv:St&&u(g.specularColorMap.channel),specularIntensityMapUv:B&&u(g.specularIntensityMap.channel),transmissionMapUv:st&&u(g.transmissionMap.channel),thicknessMapUv:tt&&u(g.thicknessMap.channel),alphaMapUv:_t&&u(g.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(vt||pe),vertexNormals:!!A.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!A.attributes.uv&&(yt||_t),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||A.attributes.normal===void 0&&vt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ct,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:Y,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:P.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ut,decodeVideoTexture:yt&&g.map.isVideoTexture===!0&&ge.getTransfer(g.map.colorSpace)===Se,decodeVideoTextureEmissive:Gt&&g.emissiveMap.isVideoTexture===!0&&ge.getTransfer(g.emissiveMap.colorSpace)===Se,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Fe,flipSided:g.side===Oe,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:le&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&g.extensions.multiDraw===!0||Ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function y(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)S.push(C),S.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(U(S,g),p(S,g),S.push(n.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function U(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function p(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){let S=f[g.type],C;if(S){let E=Di[S];C=Vf.clone(E.uniforms)}else C=g.uniforms;return C}function x(g,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new Ty(n,S,g,s),c.push(C),h.set(S,C)),C}function v(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function b(g){o.remove(g)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:x,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:M}}function Cy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Py(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function cp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,m,y,U,p){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:u,material:m,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:U,group:p},n[t]=_):(_.id=f.id,_.object=f,_.geometry=u,_.material=m,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=U,_.group=p),t++,_}function l(f,u,m,y,U,p,_){_.reversedDepth===!0&&(U=-U);let x=o(f,u,m,y,U,p);m.transmission>0?i.push(x):m.transparent===!0?s.push(x):e.push(x)}function c(f,u,m,y,U,p){let _=o(f,u,m,y,U,p);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,u){e.length>1&&e.sort(f||Py),i.length>1&&i.sort(u||cp),s.length>1&&s.sort(u||cp)}function d(){for(let f=t,u=n.length;f<u;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Iy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new hp,n.set(i,[a])):s>=r.length?(a=new hp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ly(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Xt};break;case"SpotLight":e={position:new F,direction:new F,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function Dy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ny=0;function Fy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function By(n){let t=new Ly,e=Dy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new Te,a=new Te;function o(c){let h=0,d=0,f=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let u=0,m=0,y=0,U=0,p=0,_=0,x=0,v=0,b=0,M=0,g=0,S=0,C=0,E=0;c.sort(Fy);for(let P=0,L=c.length;P<L;P++){let A=c[P],D=A.color,O=A.intensity,N=A.distance,V=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===xs?V=A.shadow.map.texture:V=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=D.r*O,d+=D.g*O,f+=D.b*O;else if(A.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(A.sh.coefficients[G],O);E++}else if(A.isSunLight){let G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let j=A.shadow,Z=e.get(A);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[m]=Z,i.sunShadowMap[m]=V;let Y=j.getViewportCount();for(let rt=0;rt<Y;rt++)i.sunShadowMatrix[y+rt]=j.getMatrix(rt),i.sunShadowCascade[y+rt]=j._cascadeData[rt];y+=Y,m++}i.sun[u]=G,u++}else if(A.isDirectionalLight){let G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let j=A.shadow,Z=e.get(A);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,i.directionalShadow[U]=Z,i.directionalShadowMap[U]=V,i.directionalShadowMatrix[U]=A.shadow.matrix,b++}i.directional[U]=G,U++}else if(A.isSpotLight){let G=t.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(D).multiplyScalar(O),G.distance=N,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,i.spot[_]=G;let j=A.shadow;if(A.map&&(i.spotLightMap[S]=A.map,S++,j.updateMatrices(A),A.castShadow&&C++),i.spotLightMatrix[_]=j.matrix,A.castShadow){let Z=e.get(A);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,i.spotShadow[_]=Z,i.spotShadowMap[_]=V,g++}_++}else if(A.isRectAreaLight){let G=t.get(A);G.color.copy(D).multiplyScalar(O),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),i.rectArea[x]=G,x++}else if(A.isPointLight){let G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){let j=A.shadow,Z=e.get(A);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,Z.shadowCameraNear=j.camera.near,Z.shadowCameraFar=j.camera.far,i.pointShadow[p]=Z,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=A.shadow.matrix,M++}i.point[p]=G,p++}else if(A.isHemisphereLight){let G=t.get(A);G.skyColor.copy(A.color).multiplyScalar(O),G.groundColor.copy(A.groundColor).multiplyScalar(O),i.hemi[v]=G,v++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let T=i.hash;(T.sunLength!==u||T.directionalLength!==U||T.pointLength!==p||T.spotLength!==_||T.rectAreaLength!==x||T.hemiLength!==v||T.numSunShadows!==m||T.numDirectionalShadows!==b||T.numPointShadows!==M||T.numSpotShadows!==g||T.numSpotMaps!==S||T.numLightProbes!==E)&&(i.sun.length=u,i.directional.length=U,i.spot.length=_,i.rectArea.length=x,i.point.length=p,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=E,T.sunLength=u,T.directionalLength=U,T.pointLength=p,T.spotLength=_,T.rectAreaLength=x,T.hemiLength=v,T.numSunShadows=m,T.numDirectionalShadows=b,T.numPointShadows=M,T.numSpotShadows=g,T.numSpotMaps=S,T.numLightProbes=E,i.version=Ny++)}function l(c,h){let d=0,f=0,u=0,m=0,y=0,U=0,p=h.matrixWorldInverse;for(let _=0,x=c.length;_<x;_++){let v=c[_];if(v.isSunLight){let b=i.sun[d];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),f++}else if(v.isSpotLight){let b=i.spot[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let b=i.rectArea[y];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let b=i.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){let b=i.hemi[U];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),U++}}}return{setup:o,setupView:l,state:i}}function dp(n){let t=new By(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Oy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new dp(n),t.set(s,[o])):r>=a.length?(o=new dp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ky=`uniform sampler2D shadow_pass;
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
}`,zy=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Gy=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],up=new Te,to=new F,fd=new F;function Vy(n,t,e){let i=new ps,s=new ft,r=new ft,a=new Be,o=new fl,l=new pl,c={},h=e.maxTextureSize,d={[mi]:Oe,[Oe]:mi,[Fe]:Fe},f=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Hy,fragmentShader:ky}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new qe;m.setAttribute("position",new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new W(m,f),U=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qa;let p=this.type;this.render=function(M,g,S){if(U.enabled===!1||U.autoUpdate===!1&&U.needsUpdate===!1||M.length===0)return;this.type===ef&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qa);let C=n.getRenderTarget(),E=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Hs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=p!==this.type;L&&g.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(D=>D.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,D=M.length;A<D;A++){let O=M[A],N=O.shadow;if(N===void 0){Zt("WebGLShadowMap:",O,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let V=N.getFrameExtents();s.multiply(V),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,N.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=G,N.map===null||L===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Rr){if(O.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Vn(s.x,s.y,{format:xs,type:xi,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),N.map.texture.name=O.name+".shadowMap",N.map.depthTexture=new Zi(s.x,s.y,ti),N.map.depthTexture.name=O.name+".shadowMapDepth",N.map.depthTexture.format=Xi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=dn,N.map.depthTexture.magFilter=dn}else O.isPointLight?(N.map=new no(s.x),N.map.depthTexture=new ba(s.x,gi)):(N.map=new Vn(s.x,s.y),N.map.depthTexture=new Zi(s.x,s.y,gi)),N.map.depthTexture.name=O.name+".shadowMap",N.map.depthTexture.format=Xi,this.type===qa?(N.map.depthTexture.compareFunction=G?nd:ed,N.map.depthTexture.minFilter=Pn,N.map.depthTexture.magFilter=Pn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=dn,N.map.depthTexture.magFilter=dn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let j=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();O.isPointLight!==!0&&N.updateMatrices(O,S);let Z=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let Y=0;Y<j;Y++){let rt=N.getCamera(Y);if(O.isPointLight){let z=N.camera,K=N.matrix,lt=O.distance||z.far;lt!==z.far&&(z.far=lt,z.updateProjectionMatrix()),to.setFromMatrixPosition(O.matrixWorld),z.position.copy(to),fd.copy(z.position),fd.add(zy[Y]),z.up.copy(Gy[Y]),z.lookAt(fd),z.updateMatrixWorld(),K.makeTranslation(-to.x,-to.y,-to.z),up.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),N._frustum.setFromProjectionMatrix(up,z.coordinateSystem,z.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,Y),n.clear();else{Y===0&&(n.setRenderTarget(N.map),n.clear());let z=N.getViewport(Y);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),P.viewport(a)}i=N.getFrustum(Y),v(g,S,rt,O,Z,this.type)}N.isPointLightShadow!==!0&&this.type===Rr&&_(N,S),N.needsUpdate=!1}p=this.type,U.needsUpdate=!1,n.setRenderTarget(C,E,T)};function _(M,g){let S=t.update(y);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new Vn(s.x,s.y,{format:xs,type:xi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(g,null,S,f,y,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(g,null,S,u,y,null)}function x(M,g,S,C){let E=null,T=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(T!==void 0)E=T;else if(E=S.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let P=E.uuid,L=g.uuid,A=c[P];A===void 0&&(A={},c[P]=A);let D=A[L];D===void 0&&(D=E.clone(),A[L]=D,g.addEventListener("dispose",b)),E=D}if(E.visible=g.visible,E.wireframe=g.wireframe,C===Rr?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:d[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let P=n.properties.get(E);P.light=S}return E}function v(M,g,S,C,E,T){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&T===Rr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let A=t.update(M),D=M.material;if(Array.isArray(D)){let O=A.groups;for(let N=0,V=O.length;N<V;N++){let G=O[N],j=D[G.materialIndex];if(j&&j.visible){let Z=x(M,j,C,T);M.onBeforeShadow(n,M,g,S,A,Z,G),n.renderBufferDirect(S,null,A,Z,M,G),M.onAfterShadow(n,M,g,S,A,Z,G)}}}else if(D.visible){let O=x(M,D,C,T);M.onBeforeShadow(n,M,g,S,A,O,null),n.renderBufferDirect(S,null,A,O,M,null),M.onAfterShadow(n,M,g,S,A,O,null)}}let L=M.children;for(let A=0,D=L.length;A<D;A++)v(L[A],g,S,C,E,T)}function b(M){M.target.removeEventListener("dispose",b);for(let S in c){let C=c[S],E=M.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function Wy(n,t){function e(){let B=!1,st=new Be,tt=null,Et=new Be(0,0,0,0);return{setMask:function(_t){tt!==_t&&!B&&(n.colorMask(_t,_t,_t,_t),tt=_t)},setLocked:function(_t){B=_t},setClear:function(_t,bt,qt,le,Ut){Ut===!0&&(_t*=le,bt*=le,qt*=le),st.set(_t,bt,qt,le),Et.equals(st)===!1&&(n.clearColor(_t,bt,qt,le),Et.copy(st))},reset:function(){B=!1,tt=null,Et.set(-1,0,0,0)}}}function i(){let B=!1,st=!1,tt=null,Et=null,_t=null;return{setReversed:function(bt){if(st!==bt){let qt=t.get("EXT_clip_control");bt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),st=bt;let le=_t;_t=null,this.setClear(le)}},getReversed:function(){return st},setTest:function(bt){bt?ct(n.DEPTH_TEST):dt(n.DEPTH_TEST)},setMask:function(bt){tt!==bt&&!B&&(n.depthMask(bt),tt=bt)},setFunc:function(bt){if(st&&(bt=Ff[bt]),Et!==bt){switch(bt){case qo:n.depthFunc(n.NEVER);break;case $o:n.depthFunc(n.ALWAYS);break;case Xo:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case Yo:n.depthFunc(n.EQUAL);break;case Zo:n.depthFunc(n.GEQUAL);break;case Jo:n.depthFunc(n.GREATER);break;case jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=bt}},setLocked:function(bt){B=bt},setClear:function(bt){_t!==bt&&(_t=bt,st&&(bt=1-bt),n.clearDepth(bt))},reset:function(){B=!1,tt=null,Et=null,_t=null,st=!1}}}function s(){let B=!1,st=null,tt=null,Et=null,_t=null,bt=null,qt=null,le=null,Ut=null;return{setTest:function($t){B||($t?ct(n.STENCIL_TEST):dt(n.STENCIL_TEST))},setMask:function($t){st!==$t&&!B&&(n.stencilMask($t),st=$t)},setFunc:function($t,ie,It){(tt!==$t||Et!==ie||_t!==It)&&(n.stencilFunc($t,ie,It),tt=$t,Et=ie,_t=It)},setOp:function($t,ie,It){(bt!==$t||qt!==ie||le!==It)&&(n.stencilOp($t,ie,It),bt=$t,qt=ie,le=It)},setLocked:function($t){B=$t},setClear:function($t){Ut!==$t&&(n.clearStencil($t),Ut=$t)},reset:function(){B=!1,st=null,tt=null,Et=null,_t=null,bt=null,qt=null,le=null,Ut=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,m=[],y=null,U=!1,p=null,_=null,x=null,v=null,b=null,M=null,g=null,S=new Xt(0,0,0),C=0,E=!1,T=null,P=null,L=null,A=null,D=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),N=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),N=V>=2);let j=null,Z={},Y=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),z=new Be().fromArray(Y),K=new Be().fromArray(rt);function lt(B,st,tt,Et){let _t=new Uint8Array(4),bt=n.createTexture();n.bindTexture(B,bt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<tt;qt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(st+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return bt}let ht={};ht[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),ht[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ht[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(n.DEPTH_TEST),a.setFunc(yr),Pt(!1),vt(Fh),ct(n.CULL_FACE),ut(Hs);function ct(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function dt(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function Ot(B,st){return f[B]!==st?(n.bindFramebuffer(B,st),f[B]=st,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=st),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=st),!0):!1}function yt(B,st){let tt=m,Et=!1;if(B){tt=u.get(st),tt===void 0&&(tt=[],u.set(st,tt));let _t=B.textures;if(tt.length!==_t.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,qt=_t.length;bt<qt;bt++)tt[bt]=n.COLOR_ATTACHMENT0+bt;tt.length=_t.length,Et=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,Et=!0);Et&&n.drawBuffers(tt)}function Ft(B){return y!==B?(n.useProgram(B),y=B,!0):!1}let Bt={[ks]:n.FUNC_ADD,[sf]:n.FUNC_SUBTRACT,[rf]:n.FUNC_REVERSE_SUBTRACT};Bt[af]=n.MIN,Bt[of]=n.MAX;let Q={[lf]:n.ZERO,[cf]:n.ONE,[hf]:n.SRC_COLOR,[kh]:n.SRC_ALPHA,[mf]:n.SRC_ALPHA_SATURATE,[pf]:n.DST_COLOR,[uf]:n.DST_ALPHA,[df]:n.ONE_MINUS_SRC_COLOR,[zh]:n.ONE_MINUS_SRC_ALPHA,[Uf]:n.ONE_MINUS_DST_COLOR,[ff]:n.ONE_MINUS_DST_ALPHA,[gf]:n.CONSTANT_COLOR,[xf]:n.ONE_MINUS_CONSTANT_COLOR,[yf]:n.CONSTANT_ALPHA,[_f]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(B,st,tt,Et,_t,bt,qt,le,Ut,$t){if(B===Hs){U===!0&&(dt(n.BLEND),U=!1);return}if(U===!1&&(ct(n.BLEND),U=!0),B!==nf){if(B!==p||$t!==E){if((_!==ks||b!==ks)&&(n.blendEquation(n.FUNC_ADD),_=ks,b=ks),$t)switch(B){case Cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bh:n.blendFunc(n.ONE,n.ONE);break;case Oh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Jt("WebGLState: Invalid blending: ",B);break}else switch(B){case Cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Oh:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",B);break}x=null,v=null,M=null,g=null,S.set(0,0,0),C=0,p=B,E=$t}return}_t=_t||st,bt=bt||tt,qt=qt||Et,(st!==_||_t!==b)&&(n.blendEquationSeparate(Bt[st],Bt[_t]),_=st,b=_t),(tt!==x||Et!==v||bt!==M||qt!==g)&&(n.blendFuncSeparate(Q[tt],Q[Et],Q[bt],Q[qt]),x=tt,v=Et,M=bt,g=qt),(le.equals(S)===!1||Ut!==C)&&(n.blendColor(le.r,le.g,le.b,Ut),S.copy(le),C=Ut),p=B,E=!1}function gt(B,st){B.side===Fe?dt(n.CULL_FACE):ct(n.CULL_FACE);let tt=B.side===Oe;st&&(tt=!tt),Pt(tt),B.blending===Cr&&B.transparent===!1?ut(Hs):ut(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Et=B.stencilWrite;o.setTest(Et),Et&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Gt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(B){T!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),T=B)}function vt(B){B!==Qu?(ct(n.CULL_FACE),B!==P&&(B===Fh?n.cullFace(n.BACK):B===tf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):dt(n.CULL_FACE),P=B}function Qt(B){B!==L&&(N&&n.lineWidth(B),L=B)}function Gt(B,st,tt){B?(ct(n.POLYGON_OFFSET_FILL),(A!==st||D!==tt)&&(A=st,D=tt,a.getReversed()&&(st=-st,tt=-tt),n.polygonOffset(st,tt))):dt(n.POLYGON_OFFSET_FILL)}function ne(B){B?ct(n.SCISSOR_TEST):dt(n.SCISSOR_TEST)}function he(B){B===void 0&&(B=n.TEXTURE0+O-1),j!==B&&(n.activeTexture(B),j=B)}function pe(B,st,tt){tt===void 0&&(j===null?tt=n.TEXTURE0+O-1:tt=j);let Et=Z[tt];Et===void 0&&(Et={type:void 0,texture:void 0},Z[tt]=Et),(Et.type!==B||Et.texture!==st)&&(j!==tt&&(n.activeTexture(tt),j=tt),n.bindTexture(B,st||ht[B]),Et.type=B,Et.texture=st)}function k(){let B=Z[j];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function je(){try{n.compressedTexImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function ue(){try{n.compressedTexImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function Ae(){try{n.texSubImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function At(){try{n.texSubImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function We(){try{n.compressedTexSubImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function Yt(){try{n.compressedTexSubImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function jt(){try{n.texStorage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function I(){try{n.texStorage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function w(){try{n.texImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function $(){try{n.texImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function pt(B){return d[B]!==void 0?d[B]:n.getParameter(B)}function ot(B,st){d[B]!==st&&(n.pixelStorei(B,st),d[B]=st)}function Mt(B){z.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),z.copy(B))}function Rt(B){K.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),K.copy(B))}function nt(B,st){let tt=c.get(st);tt===void 0&&(tt=new WeakMap,c.set(st,tt));let Et=tt.get(B);Et===void 0&&(Et=n.getUniformBlockIndex(st,B.name),n.uniformBlockBinding(st,Et,Et),tt.set(B,Et))}function it(B,st,tt){let _t=c.get(st).get(B);l[_t]!==tt&&(n.bindBufferBase(n.UNIFORM_BUFFER,_t,tt),l[_t]=tt)}function St(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,Z={},f={},l={},u=new WeakMap,m=[],y=null,U=!1,p=null,_=null,x=null,v=null,b=null,M=null,g=null,S=new Xt(0,0,0),C=0,E=!1,T=null,P=null,L=null,A=null,D=null,z.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:dt,bindFramebuffer:Ot,drawBuffers:yt,useProgram:Ft,setBlending:ut,setMaterial:gt,setFlipSided:Pt,setCullFace:vt,setLineWidth:Qt,setPolygonOffset:Gt,setScissorTest:ne,activeTexture:he,bindTexture:pe,unbindTexture:k,compressedTexImage2D:je,compressedTexImage3D:ue,texImage2D:w,texImage3D:$,pixelStorei:ot,getParameter:pt,updateUBOMapping:nt,uniformBlockBinding:it,texStorage2D:jt,texStorage3D:I,texSubImage2D:Ae,texSubImage3D:At,compressedTexSubImage2D:We,compressedTexSubImage3D:Yt,scissor:Mt,viewport:Rt,reset:St}}function qy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap,d=new Set,f,u=new WeakMap,m=new Set,y=new FinalizationRegistry(I=>m.delete(I)),U=!1;try{U=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,w){return U?new OffscreenCanvas(I,w):Ua("canvas")}function _(I,w,$){let pt=1,ot=jt(I);if((ot.width>$||ot.height>$)&&(pt=$/Math.max(ot.width,ot.height)),pt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Mt=Math.floor(pt*ot.width),Rt=Math.floor(pt*ot.height);f===void 0&&(f=p(Mt,Rt));let nt=w?p(Mt,Rt):f;return nt.width=Mt,nt.height=Rt,nt.getContext("2d").drawImage(I,0,0,Mt,Rt),Zt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Mt+"x"+Rt+")."),nt}else return"data"in I&&Zt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),I;return I}function x(I){return I.generateMipmaps}function v(I){n.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,w,$,pt,ot,Mt=!1){if(I!==null){if(n[I]!==void 0)return n[I];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Rt;pt&&(Rt=t.get("EXT_texture_norm16"),Rt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=w;if(w===n.RED&&($===n.FLOAT&&(nt=n.R32F),$===n.HALF_FLOAT&&(nt=n.R16F),$===n.UNSIGNED_BYTE&&(nt=n.R8),$===n.UNSIGNED_SHORT&&Rt&&(nt=Rt.R16_EXT),$===n.SHORT&&Rt&&(nt=Rt.R16_SNORM_EXT)),w===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(nt=n.R8UI),$===n.UNSIGNED_SHORT&&(nt=n.R16UI),$===n.UNSIGNED_INT&&(nt=n.R32UI),$===n.BYTE&&(nt=n.R8I),$===n.SHORT&&(nt=n.R16I),$===n.INT&&(nt=n.R32I)),w===n.RG&&($===n.FLOAT&&(nt=n.RG32F),$===n.HALF_FLOAT&&(nt=n.RG16F),$===n.UNSIGNED_BYTE&&(nt=n.RG8),$===n.UNSIGNED_SHORT&&Rt&&(nt=Rt.RG16_EXT),$===n.SHORT&&Rt&&(nt=Rt.RG16_SNORM_EXT)),w===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(nt=n.RG8UI),$===n.UNSIGNED_SHORT&&(nt=n.RG16UI),$===n.UNSIGNED_INT&&(nt=n.RG32UI),$===n.BYTE&&(nt=n.RG8I),$===n.SHORT&&(nt=n.RG16I),$===n.INT&&(nt=n.RG32I)),w===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),$===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),$===n.UNSIGNED_INT&&(nt=n.RGB32UI),$===n.BYTE&&(nt=n.RGB8I),$===n.SHORT&&(nt=n.RGB16I),$===n.INT&&(nt=n.RGB32I)),w===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),$===n.UNSIGNED_INT&&(nt=n.RGBA32UI),$===n.BYTE&&(nt=n.RGBA8I),$===n.SHORT&&(nt=n.RGBA16I),$===n.INT&&(nt=n.RGBA32I)),w===n.RGB&&($===n.UNSIGNED_SHORT&&Rt&&(nt=Rt.RGB16_EXT),$===n.SHORT&&Rt&&(nt=Rt.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),w===n.RGBA){let it=Mt?pa:ge.getTransfer(ot);$===n.FLOAT&&(nt=n.RGBA32F),$===n.HALF_FLOAT&&(nt=n.RGBA16F),$===n.UNSIGNED_BYTE&&(nt=it===Se?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&Rt&&(nt=Rt.RGBA16_EXT),$===n.SHORT&&Rt&&(nt=Rt.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function g(I,w){let $;return I?w===null||w===gi||w===Vs?$=n.DEPTH24_STENCIL8:w===ti?$=n.DEPTH32F_STENCIL8:w===Ir&&($=n.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===gi||w===Vs?$=n.DEPTH_COMPONENT24:w===ti?$=n.DEPTH_COMPONENT32F:w===Ir&&($=n.DEPTH_COMPONENT16),$}function S(I,w){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==dn&&I.minFilter!==Pn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function C(I){let w=new WeakRef(I);i.get(I).__ref=w,m.add(w),y.register(I,w,w)}function E(I){let w=i.get(I).__ref;w!==void 0&&(m.delete(w),y.unregister(w))}function T(I){L(I.target)}function P(I){A(I.target)}function L(I){I.removeEventListener("dispose",T),E(I),O(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function A(I){I.removeEventListener("dispose",P),E(I),V(I)}function D(){for(let I of m){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?A(w):L(w))}m.clear(),d.clear()}function O(I){let w=i.get(I);if(w.__webglInit===void 0)return;let $=I.source,pt=u.get($);if(pt){let ot=pt[w.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&N(I),Object.keys(pt).length===0&&u.delete($)}i.remove(I)}function N(I){let w=i.get(I);n.deleteTexture(w.__webglTexture);let $=I.source,pt=u.get($);delete pt[w.__cacheKey],a.memory.textures--}function V(I){let w=i.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let $=I.depthTexture;if($&&$.renderTarget===I&&L($),I.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(w.__webglFramebuffer[ot]))for(let Mt=0;Mt<w.__webglFramebuffer[ot].length;Mt++)n.deleteFramebuffer(w.__webglFramebuffer[ot][Mt]);else n.deleteFramebuffer(w.__webglFramebuffer[ot]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ot])}else{if(Array.isArray(w.__webglFramebuffer))for(let ot=0;ot<w.__webglFramebuffer.length;ot++)n.deleteFramebuffer(w.__webglFramebuffer[ot]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ot=0;ot<w.__webglColorRenderbuffer.length;ot++)w.__webglColorRenderbuffer[ot]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ot]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let pt=I.textures;for(let ot=0,Mt=pt.length;ot<Mt;ot++){let Rt=i.get(pt[ot]);Rt.__webglTexture&&(n.deleteTexture(Rt.__webglTexture),a.memory.textures--),i.remove(pt[ot])}i.remove(I)}let G=0;function j(){G=0}function Z(){return G}function Y(I){G=I}function rt(){let I=G;return I>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,I}function z(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function K(I,w){let $=i.get(I);if(I.isVideoTexture&&We(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&$.__version!==I.version){let pt=I.image;if(pt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt($,I,w);return}}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+w)}function lt(I,w){let $=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){gt($,I,w);return}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+w)}function ht(I,w){let $=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){gt($,I,w);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+w)}function ct(I,w){let $=i.get(I);if(I.version>0&&$.__version!==I.version){Pt($,I,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+w)}let dt={[us]:n.REPEAT,[Gn]:n.CLAMP_TO_EDGE,[Ko]:n.MIRRORED_REPEAT},Ot={[dn]:n.NEAREST,[bf]:n.NEAREST_MIPMAP_NEAREST,[$a]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[Rl]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},yt={[wf]:n.NEVER,[id]:n.ALWAYS,[Af]:n.LESS,[ed]:n.LEQUAL,[Rf]:n.EQUAL,[nd]:n.GEQUAL,[Cf]:n.GREATER,[Pf]:n.NOTEQUAL};function Ft(I,w){if(w.type===ti&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Pn||w.magFilter===Rl||w.magFilter===$a||w.magFilter===Ji||w.minFilter===Pn||w.minFilter===Rl||w.minFilter===$a||w.minFilter===Ji)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,dt[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,dt[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,dt[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Ot[w.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Ot[w.minFilter]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,yt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===dn||w.minFilter!==$a&&w.minFilter!==Ji||w.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Bt(I,w){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",T),C(w));let pt=w.source,ot=u.get(pt);ot===void 0&&(ot={},u.set(pt,ot));let Mt=z(w);if(Mt!==I.__cacheKey){ot[Mt]===void 0&&(ot[Mt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ot[Mt].usedTimes++;let Rt=ot[I.__cacheKey];Rt!==void 0&&(ot[I.__cacheKey].usedTimes--,Rt.usedTimes===0&&N(w)),I.__cacheKey=Mt,I.__webglTexture=ot[Mt].texture}return $}function Q(I,w,$){return Math.floor(Math.floor(I/$)/w)}function ut(I,w,$,pt){let Mt=I.updateRanges;if(Mt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,$,pt,w.data);else{Mt.sort((B,st)=>B.start-st.start);let Rt=0;for(let B=1;B<Mt.length;B++){let st=Mt[Rt],tt=Mt[B],Et=st.start+st.count,_t=Q(tt.start,w.width,4),bt=Q(st.start,w.width,4);tt.start<=Et+1&&_t===bt&&Q(tt.start+tt.count-1,w.width,4)===_t?st.count=Math.max(st.count,tt.start+tt.count-st.start):(++Rt,Mt[Rt]=tt)}Mt.length=Rt+1;let nt=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),St=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let B=0,st=Mt.length;B<st;B++){let tt=Mt[B],Et=Math.floor(tt.start/4),_t=Math.ceil(tt.count/4),bt=Et%w.width,qt=Math.floor(Et/w.width),le=_t,Ut=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(n.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(n.TEXTURE_2D,0,bt,qt,le,Ut,$,pt,w.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,St)}}function gt(I,w,$){let pt=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(pt=n.TEXTURE_3D);let ot=Bt(I,w),Mt=w.source;e.bindTexture(pt,I.__webglTexture,n.TEXTURE0+$);let Rt=i.get(Mt);if(Mt.version!==Rt.__version||ot===!0){if(e.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Ut=ge.getPrimaries(ge.workingColorSpace),$t=w.colorSpace===Bn?null:ge.getPrimaries(w.colorSpace),ie=w.colorSpace===Bn||Ut===$t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let it=_(w.image,!1,s.maxTextureSize);it=Yt(w,it);let St=r.convert(w.format,w.colorSpace),B=r.convert(w.type),st=M(w.internalFormat,St,B,w.normalized,w.colorSpace,w.isVideoTexture);Ft(pt,w);let tt,Et=w.mipmaps,_t=w.isVideoTexture!==!0,bt=Rt.__version===void 0||ot===!0,qt=Mt.dataReady,le=S(w,it);if(w.isDepthTexture)st=g(w.format===ji,w.type),bt&&(_t?e.texStorage2D(n.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,st,it.width,it.height,0,St,B,null));else if(w.isDataTexture)if(Et.length>0){_t&&bt&&e.texStorage2D(n.TEXTURE_2D,le,st,Et[0].width,Et[0].height);for(let Ut=0,$t=Et.length;Ut<$t;Ut++)tt=Et[Ut],_t?qt&&e.texSubImage2D(n.TEXTURE_2D,Ut,0,0,tt.width,tt.height,St,B,tt.data):e.texImage2D(n.TEXTURE_2D,Ut,st,tt.width,tt.height,0,St,B,tt.data);w.generateMipmaps=!1}else _t?(bt&&e.texStorage2D(n.TEXTURE_2D,le,st,it.width,it.height),qt&&ut(w,it,St,B)):e.texImage2D(n.TEXTURE_2D,0,st,it.width,it.height,0,St,B,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){_t&&bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,le,st,Et[0].width,Et[0].height,it.depth);for(let Ut=0,$t=Et.length;Ut<$t;Ut++)if(tt=Et[Ut],w.format!==yi)if(St!==null)if(_t){if(qt)if(w.layerUpdates.size>0){let ie=dd(tt.width,tt.height,w.format,w.type);for(let It of w.layerUpdates){let Ee=tt.data.subarray(It*ie/tt.data.BYTES_PER_ELEMENT,(It+1)*ie/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ut,0,0,It,tt.width,tt.height,1,St,Ee)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ut,0,0,0,tt.width,tt.height,it.depth,St,tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ut,st,tt.width,tt.height,it.depth,0,tt.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?qt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Ut,0,0,0,tt.width,tt.height,it.depth,St,B,tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Ut,st,tt.width,tt.height,it.depth,0,St,B,tt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{_t&&bt&&e.texStorage2D(n.TEXTURE_2D,le,st,Et[0].width,Et[0].height);for(let Ut=0,$t=Et.length;Ut<$t;Ut++)tt=Et[Ut],w.format!==yi?St!==null?_t?qt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Ut,0,0,tt.width,tt.height,St,tt.data):e.compressedTexImage2D(n.TEXTURE_2D,Ut,st,tt.width,tt.height,0,tt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?qt&&e.texSubImage2D(n.TEXTURE_2D,Ut,0,0,tt.width,tt.height,St,B,tt.data):e.texImage2D(n.TEXTURE_2D,Ut,st,tt.width,tt.height,0,St,B,tt.data)}else if(w.isDataArrayTexture)if(_t){if(bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,le,st,it.width,it.height,it.depth),qt)if(w.layerUpdates.size>0){let Ut=dd(it.width,it.height,w.format,w.type);for(let $t of w.layerUpdates){let ie=it.data.subarray($t*Ut/it.data.BYTES_PER_ELEMENT,($t+1)*Ut/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$t,it.width,it.height,1,St,B,ie)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,St,B,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,St,B,it.data);else if(w.isData3DTexture)_t?(bt&&e.texStorage3D(n.TEXTURE_3D,le,st,it.width,it.height,it.depth),qt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,St,B,it.data)):e.texImage3D(n.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,St,B,it.data);else if(w.isFramebufferTexture){if(bt)if(_t)e.texStorage2D(n.TEXTURE_2D,le,st,it.width,it.height);else{let Ut=it.width,$t=it.height;for(let ie=0;ie<le;ie++)e.texImage2D(n.TEXTURE_2D,ie,st,Ut,$t,0,St,B,null),Ut>>=1,$t>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let Ut=n.canvas;if(Ut.hasAttribute("layoutsubtree")||Ut.setAttribute("layoutsubtree","true"),it.parentNode!==Ut){Ut.appendChild(it),d.add(w),Ut.onpaint=$t=>{let ie=$t.changedElements;for(let It of d)ie.includes(It.image)&&(It.needsUpdate=!0)},Ut.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,it);else{let ie=n.RGBA,It=n.RGBA,Ee=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ie,It,Ee,it)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Et.length>0){if(_t&&bt){let Ut=jt(Et[0]);e.texStorage2D(n.TEXTURE_2D,le,st,Ut.width,Ut.height)}for(let Ut=0,$t=Et.length;Ut<$t;Ut++)tt=Et[Ut],_t?qt&&e.texSubImage2D(n.TEXTURE_2D,Ut,0,0,St,B,tt):e.texImage2D(n.TEXTURE_2D,Ut,st,St,B,tt);w.generateMipmaps=!1}else if(_t){if(bt){let Ut=jt(it);e.texStorage2D(n.TEXTURE_2D,le,st,Ut.width,Ut.height)}qt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,B,it)}else e.texImage2D(n.TEXTURE_2D,0,st,St,B,it);x(w)&&w.mipmapsAutoUpdate===!0&&v(pt),Rt.__version=Mt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Pt(I,w,$){if(w.image.length!==6)return;let pt=Bt(I,w),ot=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+$);let Mt=i.get(ot);if(ot.version!==Mt.__version||pt===!0){e.activeTexture(n.TEXTURE0+$);let Rt=ge.getPrimaries(ge.workingColorSpace),nt=w.colorSpace===Bn?null:ge.getPrimaries(w.colorSpace),it=w.colorSpace===Bn||Rt===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let St=w.isCompressedTexture||w.image[0].isCompressedTexture,B=w.image[0]&&w.image[0].isDataTexture,st=[];for(let It=0;It<6;It++)!St&&!B?st[It]=_(w.image[It],!0,s.maxCubemapSize):st[It]=B?w.image[It].image:w.image[It],st[It]=Yt(w,st[It]);let tt=st[0],Et=r.convert(w.format,w.colorSpace),_t=r.convert(w.type),bt=M(w.internalFormat,Et,_t,w.normalized,w.colorSpace),qt=w.isVideoTexture!==!0,le=Mt.__version===void 0||pt===!0,Ut=ot.dataReady,$t=S(w,tt);Ft(n.TEXTURE_CUBE_MAP,w);let ie;if(w.isDepthTexture){if(bt=g(w.format===ji,w.type),le)if(qt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,bt,tt.width,tt.height);else for(let It=0;It<6;It++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,bt,tt.width,tt.height,0,Et,_t,null)}else if(St){qt&&le&&e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,bt,tt.width,tt.height);for(let It=0;It<6;It++){ie=st[It].mipmaps;for(let Ee=0;Ee<ie.length;Ee++){let an=ie[Ee];w.format!==yi?Et!==null?qt?Ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee,0,0,an.width,an.height,Et,an.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee,bt,an.width,an.height,0,an.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?Ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee,0,0,an.width,an.height,Et,_t,an.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee,bt,an.width,an.height,0,Et,_t,an.data)}}}else{if(ie=w.mipmaps,qt&&le){ie.length>0&&$t++;let It=jt(st[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,bt,It.width,It.height)}for(let It=0;It<6;It++)if(B){qt?Ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,st[It].width,st[It].height,Et,_t,st[It].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,bt,st[It].width,st[It].height,0,Et,_t,st[It].data);for(let Ee=0;Ee<ie.length;Ee++){let is=ie[Ee].image[It].image;qt?Ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee+1,0,0,is.width,is.height,Et,_t,is.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee+1,bt,is.width,is.height,0,Et,_t,is.data)}}else{qt?Ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,Et,_t,st[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,bt,Et,_t,st[It]);for(let Ee=0;Ee<ie.length;Ee++){let an=ie[Ee];qt?Ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee+1,0,0,Et,_t,an.image[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ee+1,bt,Et,_t,an.image[It])}}}x(w)&&w.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Mt.__version=ot.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function vt(I,w,$,pt,ot,Mt){let Rt=r.convert($.format,$.colorSpace),nt=r.convert($.type),it=M($.internalFormat,Rt,nt,$.normalized,$.colorSpace),St=i.get(w),B=i.get($);if(B.__renderTarget=w,!St.__hasExternalTextures){let st=Math.max(1,w.width>>Mt),tt=Math.max(1,w.height>>Mt);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,Mt,it,st,tt,w.depth,0,Rt,nt,null):e.texImage2D(ot,Mt,it,st,tt,0,Rt,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),At(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,ot,B.__webglTexture,0,Ae(w)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,ot,B.__webglTexture,Mt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(I,w,$){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){let pt=w.depthTexture,ot=pt&&pt.isDepthTexture?pt.type:null,Mt=g(w.stencilBuffer,ot),Rt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;At(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(w),Mt,w.width,w.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(w),Mt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,I)}else{let pt=w.textures;for(let ot=0;ot<pt.length;ot++){let Mt=pt[ot],Rt=r.convert(Mt.format,Mt.colorSpace),nt=r.convert(Mt.type),it=M(Mt.internalFormat,Rt,nt,Mt.normalized,Mt.colorSpace);At(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(w),it,w.width,w.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(w),it,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,it,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Gt(I,w,$){let pt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=i.get(w.depthTexture);ot.__renderTarget=w;let Mt=pt?w.depthTexture.image[0]:w.depthTexture.image;(!ot.__webglTexture||Mt.width!==w.width||Mt.height!==w.height)&&(Mt.width=w.width,Mt.height=w.height,w.depthTexture.needsUpdate=!0),pt?ct(w.depthTexture,0):K(w.depthTexture,0);let Rt=ot.__webglTexture,nt=Ae(w),it=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,St=w.depthTexture.format===ji?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Xi)At(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,it,Rt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,St,it,Rt,0);else if(w.depthTexture.format===ji)At(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,it,Rt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,St,it,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(I){let w=i.get(I),$=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let pt=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),pt){let ot=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,pt.removeEventListener("dispose",ot)};pt.addEventListener("dispose",ot),w.__depthDisposeCallback=ot}w.__boundDepthTexture=pt}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if($)for(let pt=0;pt<6;pt++)Gt(w.__webglFramebuffer[pt],I,pt);else I.texture.mipmaps.length>0?Gt(w.__webglFramebuffer[0],I,0):Gt(w.__webglFramebuffer,I,0);else if($){w.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[pt]),w.__webglDepthbuffer[pt]===void 0)w.__webglDepthbuffer[pt]=n.createRenderbuffer(),Qt(w.__webglDepthbuffer[pt],I,!1);else{let ot=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=w.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,Mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,Mt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Qt(w.__webglDepthbuffer,I,!1);else{let ot=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,Mt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function he(I,w,$){let pt=i.get(I);w!==void 0&&vt(pt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&ne(I)}function pe(I){let w=I.texture,$=i.get(I),pt=i.get(w);I.addEventListener("dispose",P),C(I);let ot=I.textures,Mt=I.isWebGLCubeRenderTarget===!0,Rt=ot.length>1;if(Rt||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=w.version,a.memory.textures++),Mt){$.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(w.mipmaps.length>0){$.__webglFramebuffer[nt]=[];for(let it=0;it<w.mipmaps.length;it++)$.__webglFramebuffer[nt][it]=n.createFramebuffer()}else $.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(w.mipmaps.length>0){$.__webglFramebuffer=[];for(let nt=0;nt<w.mipmaps.length;nt++)$.__webglFramebuffer[nt]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let nt=0,it=ot.length;nt<it;nt++){let St=i.get(ot[nt]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&At(I)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let nt=0;nt<ot.length;nt++){let it=ot[nt];$.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[nt]);let St=r.convert(it.format,it.colorSpace),B=r.convert(it.type),st=M(it.internalFormat,St,B,it.normalized,it.colorSpace,I.isXRRenderTarget===!0),tt=Ae(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,st,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,$.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),Qt($.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),Ft(n.TEXTURE_CUBE_MAP,w);for(let nt=0;nt<6;nt++)if(w.mipmaps.length>0)for(let it=0;it<w.mipmaps.length;it++)vt($.__webglFramebuffer[nt][it],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else vt($.__webglFramebuffer[nt],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);x(w)?v(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let nt=0,it=ot.length;nt<it;nt++){let St=ot[nt],B=i.get(St),st=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(st=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,B.__webglTexture),Ft(st,St),vt($.__webglFramebuffer,I,St,n.COLOR_ATTACHMENT0+nt,st,0),x(St)&&v(st)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(nt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,pt.__webglTexture),Ft(nt,w),w.mipmaps.length>0)for(let it=0;it<w.mipmaps.length;it++)vt($.__webglFramebuffer[it],I,w,n.COLOR_ATTACHMENT0,nt,it);else vt($.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,nt,0);x(w)?v(nt):w.mipmaps.length>0&&n.texParameteri(nt,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ne(I)}function k(I){let w=I.textures;for(let $=0,pt=w.length;$<pt;$++){let ot=w[$];if(x(ot)&&ot.mipmapsAutoUpdate===!0){let Mt=b(I),Rt=i.get(ot).__webglTexture;e.bindTexture(Mt,Rt),v(Mt),e.unbindTexture()}}}let je=[];function ue(I){if(I.samples>0){if(At(I)===!1){let w=I.textures,$=I.width,pt=I.height,ot=n.COLOR_BUFFER_BIT,Mt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(I),nt=w.length>1;if(nt)for(let St=0;St<w.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let St=0;St<w.length;St++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[St]);let B=i.get(w[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,B,0)}n.blitFramebuffer(0,0,$,pt,0,0,$,pt,ot,n.NEAREST),l===!0&&(je.length=0,je.push(n.COLOR_ATTACHMENT0+St),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&je.push(Mt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let St=0;St<w.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[St]);let B=i.get(w[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,B,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Ae(I){return Math.min(s.maxSamples,I.samples)}function At(I){let w=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function We(I){let w=a.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Yt(I,w){let $=I.colorSpace,pt=I.format,ot=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==fa&&$!==Bn&&(ge.getTransfer($)===Se?(pt!==yi||ot!==Fn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",$)),w}function jt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=rt,this.resetTextureUnits=j,this.getTextureUnits=Z,this.setTextureUnits=Y,this.setTexture2D=K,this.setTexture2DArray=lt,this.setTexture3D=ht,this.setTextureCube=ct,this.rebindTextures=he,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=At,this.dispose=D}function $y(n,t){function e(i,s=Bn){let r,a=ge.getTransfer(s);if(i===Fn)return n.UNSIGNED_BYTE;if(i===Pl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Il)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zh)return n.BYTE;if(i===Jh)return n.SHORT;if(i===Ir)return n.UNSIGNED_SHORT;if(i===Cl)return n.INT;if(i===gi)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===xi)return n.HALF_FLOAT;if(i===Qh)return n.ALPHA;if(i===td)return n.RGB;if(i===yi)return n.RGBA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===ji)return n.DEPTH_STENCIL;if(i===Ll)return n.RED;if(i===Dl)return n.RED_INTEGER;if(i===xs)return n.RG;if(i===Nl)return n.RG_INTEGER;if(i===Fl)return n.RGBA_INTEGER;if(i===Xa||i===Ya||i===Za||i===Ja)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bl||i===Ol||i===Hl||i===kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zl||i===Gl||i===Vl||i===Wl||i===ql||i===ja||i===$l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zl||i===Gl)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wl)return r.COMPRESSED_R11_EAC;if(i===ql)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ja)return r.COMPRESSED_RG11_EAC;if(i===$l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xl||i===Yl||i===Zl||i===Jl||i===jl||i===Kl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ql)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ec)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ic)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ac)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oc||i===lc||i===cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===oc)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hc||i===dc||i===Ka||i===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yy=`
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

}`,_d=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Qn({vertexShader:Xy,fragmentShader:Yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new W(new en(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vd=class extends wi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,m=null,y=typeof XRWebGLBinding<"u",U=new _d,p={},_=e.getContextAttributes(),x=null,v=null,b=[],M=[],g=new ft,S=null,C=null,E=new hn;E.viewport=new Be;let T=new hn;T.viewport=new Be;let P=[E,T],L=new Sl,A=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=b[z];return K===void 0&&(K=new br,b[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=b[z];return K===void 0&&(K=new br,b[z]=K),K.getGripSpace()},this.getHand=function(z){let K=b[z];return K===void 0&&(K=new br,b[z]=K),K.getHandSpace()};function O(z){let K=M.indexOf(z.inputSource);if(K===-1)return;let lt=b[K];lt!==void 0&&(lt.update(z.inputSource,z.frame,c||a),lt.dispatchEvent({type:z.type,data:z.inputSource}))}function N(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let z=0;z<b.length;z++){let K=M[z];K!==null&&(M[z]=null,b[z].disconnect(K))}A=null,D=null,U.reset();for(let z in p)delete p[z];if(t.setRenderTarget(x),u=null,f=null,d=null,s=null,v=null,rt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),C!==null){let z=C.camera;z.fov=C.fov,z.zoom=C.zoom,z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,ht=null,ct=null;_.depth&&(ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=_.stencil?ji:Xi,ht=_.stencil?Vs:gi);let dt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Vn(f.textureWidth,f.textureHeight,{format:yi,type:Fn,depthTexture:new Zi(f.textureWidth,f.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let lt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Vn(u.framebufferWidth,u.framebufferHeight,{format:yi,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),rt.setContext(s),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return U.getDepthTexture()};function V(z){for(let K=0;K<z.removed.length;K++){let lt=z.removed[K],ht=M.indexOf(lt);ht>=0&&(M[ht]=null,b[ht].disconnect(lt))}for(let K=0;K<z.added.length;K++){let lt=z.added[K],ht=M.indexOf(lt);if(ht===-1){for(let dt=0;dt<b.length;dt++)if(dt>=M.length){M.push(lt),ht=dt;break}else if(M[dt]===null){M[dt]=lt,ht=dt;break}if(ht===-1)break}let ct=b[ht];ct&&ct.connect(lt)}}function G(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let K=z.near,lt=z.far;U.texture!==null&&(U.depthNear>0&&(K=U.depthNear),U.depthFar>0&&(lt=U.depthFar)),L.near=T.near=E.near=K,L.far=T.far=E.far=lt,(A!==L.near||D!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),A=L.near,D=L.far),L.layers.mask=z.layers.mask|6,E.layers.mask=L.layers.mask&-5,T.layers.mask=L.layers.mask&-3;let ht=z.parent,ct=L.cameras;G(L,ht);for(let dt=0;dt<ct.length;dt++)G(ct[dt],ht);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&z.isPerspectiveCamera&&(C={camera:z,fov:z.fov,zoom:z.zoom}),j(z,L,ht)};function j(z,K,lt){lt===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(lt.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=tl*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=z)},this.hasDepthSensing=function(){return U.texture!==null},this.getDepthSensingMesh=function(){return U.getMesh(L)},this.getCameraTexture=function(z){return p[z]};let Z=null;function Y(z,K){if(h=K.getViewerPose(c||a),m=K,h!==null){let lt=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let ht=!1;lt.length!==L.cameras.length&&(L.cameras.length=0,ht=!0);for(let yt=0;yt<lt.length;yt++){let Ft=lt[yt],Bt=null;if(u!==null)Bt=u.getViewport(Ft);else{let ut=d.getViewSubImage(f,Ft);Bt=ut.viewport,yt===0&&(t.setRenderTargetTextures(v,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(v))}let Q=P[yt];Q===void 0&&(Q=new hn,Q.layers.enable(yt),Q.viewport=new Be,P[yt]=Q),Q.matrix.fromArray(Ft.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ft.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),yt===0&&(L.matrix.copy(Q.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ht===!0&&L.cameras.push(Q)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let yt=d.getDepthInformation(lt[0]);yt&&yt.isValid&&yt.texture&&U.init(yt,s.renderState)}if(ct&&ct.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let yt=0;yt<lt.length;yt++){let Ft=lt[yt].camera;if(Ft){let Bt=p[Ft];Bt||(Bt=new Sa,p[Ft]=Bt);let Q=d.getCameraImage(Ft);Bt.sourceTexture=Q}}}}for(let lt=0;lt<b.length;lt++){let ht=M[lt],ct=b[lt];ht!==null&&ct!==void 0&&ct.update(ht,K,c||a)}Z&&Z(z,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null}let rt=new fp;rt.setAnimationLoop(Y),this.setAnimationLoop=function(z){Z=z},this.dispose=function(){}}},Zy=new Te,bp=new te;bp.set(-1,0,0,0,1,0,0,0,1);function Jy(n,t){function e(U,p){U.matrixAutoUpdate===!0&&U.updateMatrix(),p.value.copy(U.matrix)}function i(U,p){p.color.getRGB(U.fogColor.value,ld(n)),p.isFog?(U.fogNear.value=p.near,U.fogFar.value=p.far):p.isFogExp2&&(U.fogDensity.value=p.density)}function s(U,p,_,x,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(U,p):p.isMeshLambertMaterial?(r(U,p),p.envMap&&(U.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(U,p),d(U,p)):p.isMeshPhongMaterial?(r(U,p),h(U,p),p.envMap&&(U.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(U,p),f(U,p),p.isMeshPhysicalMaterial&&u(U,p,v)):p.isMeshMatcapMaterial?(r(U,p),m(U,p)):p.isMeshDepthMaterial?r(U,p):p.isMeshDistanceMaterial?(r(U,p),y(U,p)):p.isMeshNormalMaterial?r(U,p):p.isLineBasicMaterial?(a(U,p),p.isLineDashedMaterial&&o(U,p)):p.isPointsMaterial?l(U,p,_,x):p.isSpriteMaterial?c(U,p):p.isShadowMaterial?(U.color.value.copy(p.color),U.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(U,p){U.opacity.value=p.opacity,p.color&&U.diffuse.value.copy(p.color),p.emissive&&U.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(U.map.value=p.map,e(p.map,U.mapTransform)),p.alphaMap&&(U.alphaMap.value=p.alphaMap,e(p.alphaMap,U.alphaMapTransform)),p.bumpMap&&(U.bumpMap.value=p.bumpMap,e(p.bumpMap,U.bumpMapTransform),U.bumpScale.value=p.bumpScale,p.side===Oe&&(U.bumpScale.value*=-1)),p.normalMap&&(U.normalMap.value=p.normalMap,e(p.normalMap,U.normalMapTransform),U.normalScale.value.copy(p.normalScale),p.side===Oe&&U.normalScale.value.negate()),p.displacementMap&&(U.displacementMap.value=p.displacementMap,e(p.displacementMap,U.displacementMapTransform),U.displacementScale.value=p.displacementScale,U.displacementBias.value=p.displacementBias),p.emissiveMap&&(U.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,U.emissiveMapTransform)),p.specularMap&&(U.specularMap.value=p.specularMap,e(p.specularMap,U.specularMapTransform)),p.alphaTest>0&&(U.alphaTest.value=p.alphaTest);let _=t.get(p),x=_.envMap,v=_.envMapRotation;x&&(U.envMap.value=x,U.envMapRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(v)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&U.envMapRotation.value.premultiply(bp),U.reflectivity.value=p.reflectivity,U.ior.value=p.ior,U.refractionRatio.value=p.refractionRatio),p.lightMap&&(U.lightMap.value=p.lightMap,U.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,U.lightMapTransform)),p.aoMap&&(U.aoMap.value=p.aoMap,U.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,U.aoMapTransform))}function a(U,p){U.diffuse.value.copy(p.color),U.opacity.value=p.opacity,p.map&&(U.map.value=p.map,e(p.map,U.mapTransform))}function o(U,p){U.dashSize.value=p.dashSize,U.totalSize.value=p.dashSize+p.gapSize,U.scale.value=p.scale}function l(U,p,_,x){U.diffuse.value.copy(p.color),U.opacity.value=p.opacity,U.size.value=p.size*_,U.scale.value=x*.5,p.map&&(U.map.value=p.map,e(p.map,U.uvTransform)),p.alphaMap&&(U.alphaMap.value=p.alphaMap,e(p.alphaMap,U.alphaMapTransform)),p.alphaTest>0&&(U.alphaTest.value=p.alphaTest)}function c(U,p){U.diffuse.value.copy(p.color),U.opacity.value=p.opacity,U.rotation.value=p.rotation,p.map&&(U.map.value=p.map,e(p.map,U.mapTransform)),p.alphaMap&&(U.alphaMap.value=p.alphaMap,e(p.alphaMap,U.alphaMapTransform)),p.alphaTest>0&&(U.alphaTest.value=p.alphaTest)}function h(U,p){U.specular.value.copy(p.specular),U.shininess.value=Math.max(p.shininess,1e-4)}function d(U,p){p.gradientMap&&(U.gradientMap.value=p.gradientMap)}function f(U,p){U.metalness.value=p.metalness,p.metalnessMap&&(U.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,U.metalnessMapTransform)),U.roughness.value=p.roughness,p.roughnessMap&&(U.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,U.roughnessMapTransform)),p.envMap&&(U.envMapIntensity.value=p.envMapIntensity)}function u(U,p,_){U.ior.value=p.ior,p.diffuseRoughness>0&&(U.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(U.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,U.diffuseRoughnessMapTransform))),p.sheen>0&&(U.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),U.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(U.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,U.sheenColorMapTransform)),p.sheenRoughnessMap&&(U.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,U.sheenRoughnessMapTransform))),p.clearcoat>0&&(U.clearcoat.value=p.clearcoat,U.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(U.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,U.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(U.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,U.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(U.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,U.clearcoatNormalMapTransform),U.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Oe&&U.clearcoatNormalScale.value.negate())),p.dispersion>0&&(U.dispersion.value=p.dispersion),p.retroreflectivity>0&&(U.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(U.iridescence.value=p.iridescence,U.iridescenceIOR.value=p.iridescenceIOR,U.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,U.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(U.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,U.iridescenceMapTransform)),p.iridescenceThicknessMap&&(U.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,U.iridescenceThicknessMapTransform))),p.transmission>0&&(U.transmission.value=p.transmission,U.transmissionSamplerMap.value=_.texture,U.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(U.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,U.transmissionMapTransform)),U.thickness.value=p.thickness,p.thicknessMap&&(U.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,U.thicknessMapTransform)),U.attenuationDistance.value=p.attenuationDistance,U.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(U.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(U.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,U.anisotropyMapTransform))),U.specularIntensity.value=p.specularIntensity,U.specularColor.value.copy(p.specularColor),p.specularColorMap&&(U.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,U.specularColorMapTransform)),p.specularIntensityMap&&(U.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,U.specularIntensityMapTransform))}function m(U,p){p.matcap&&(U.matcap.value=p.matcap)}function y(U,p){let _=t.get(p).light;U.referencePosition.value.setFromMatrixPosition(_.matrixWorld),U.nearDistance.value=_.shadow.camera.near,U.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jy(n,t,e,i){let s={},r={};function a(_,x){let v=x.program;i.uniformBlockBinding(_,v,s[_.id])}function o(_,x){let v=s[_.id];v===void 0&&(m(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",U));let b=x.program;i.updateUBOMapping(_,b);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let x=n.createBuffer(),v=_.__size,b=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,v,b),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function c(_){let x=s[_.id],v=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let M=0,g=v.length;M<g;M++){let S=v[M];if(Array.isArray(S))for(let C=0,E=S.length;C<E;C++)h(S[C],M,C,b);else h(S,M,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,x,v,b){if(f(_,x,v,b)===!0){let M=_.__offset,g=_.value;if(Array.isArray(g)){let S=0;for(let C=0;C<g.length;C++){let E=g[C],T=y(E,!0);d(E,_.__data,S),S+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function d(_,x,v){typeof _=="number"||typeof _=="boolean"?x[v]=_:_.isMatrix3?(x[v]=_.elements[0],x[v+1]=_.elements[1],x[v+2]=_.elements[2],x[v+3]=0,x[v+4]=_.elements[3],x[v+5]=_.elements[4],x[v+6]=_.elements[5],x[v+7]=0,x[v+8]=_.elements[6],x[v+9]=_.elements[7],x[v+10]=_.elements[8],x[v+11]=0):ArrayBuffer.isView(_)?x.set(_.subarray(0,x.length-v),v):_.toArray(x,v)}function f(_,x,v,b){let M=_.value,g=x+"_"+v;if(Array.isArray(M)){b[g]===void 0&&(b[g]=[]);let S=b[g],C=!1;for(let E=0;E<M.length;E++)u(M[E],S,E)===!0&&(C=!0);return C}return u(M,b,g)}function u(_,x,v){if(x[v]===void 0)return typeof _=="number"||typeof _=="boolean"?x[v]=_:ArrayBuffer.isView(_)?x[v]=_.slice():x[v]=_.clone(),!0;{let b=x[v];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return x[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function m(_){let x=_.uniforms,v=0,b=16;for(let g=0,S=x.length;g<S;g++){let C=Array.isArray(x[g])?x[g]:[x[g]];for(let E=0,T=C.length;E<T;E++){let P=C[E],L=Array.isArray(P.value)?P.value:[P.value],A=Array.isArray(x[g])||Array.isArray(P.value),D=v;for(let N=0,V=L.length;N<V;N++){let G=L[N],j=y(G,A),Z=v%b,Y=Z%j.boundary,rt=Z+Y;v+=Y,rt!==0&&b-rt<j.storage&&(v+=b-rt),N===0&&(D=v),v+=j.storage}let O=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new O((v-D)/Float32Array.BYTES_PER_ELEMENT),P.__offset=D}}let M=v%b;return M>0&&(v+=b-M),_.__size=v,_.__cache={},this}function y(_,x){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",_),x===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function U(_){let x=_.target;x.removeEventListener("dispose",U),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var Ky=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function Qy(){return Li===null&&(Li=new _a(Ky,16,16,xs,xi),Li.name="DFG_LUT",Li.minFilter=Pn,Li.magFilter=Pn,Li.wrapS=Gn,Li.wrapT=Gn,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var Nr=class{constructor(t={}){let{canvas:e=Lf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Fn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let y=u,U=new Set([Fl,Nl,Dl]),p=new Set([Fn,gi,Ir,Vs,Pl,Il]),_=new Uint32Array(4),x=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,M=null,g=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,T=!1,P=null,L=null,A=null,D=null;this._outputColorSpace=cn;let O=0,N=0,V=null,G=-1,j=null,Z=new Be,Y=new Be,rt=null,z=new Xt(0),K=0,lt=e.width,ht=e.height,ct=1,dt=null,Ot=null,yt=new Be(0,0,lt,ht),Ft=new Be(0,0,lt,ht),Bt=!1,Q=new ps,ut=new rl,gt=!1,Pt=!1,vt=new Te,Qt=new F,Gt=new Be,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function pe(){return V===null?ct:1}let k=i;function je(R,H){return e.getContext(R,H)}let ue,Ae,At,We,Yt,jt,I,w,$,pt,ot,Mt,Rt,nt,it,St,B,st,tt,Et,_t,bt,qt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",It,!1),k===null){let H="webgl2";if(k=je(H,R),k===null)throw je(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(R){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Jt("WebGLRenderer: "+R.message),R}function le(){ue=new hx(k),ue.init(),_t=new $y(k,ue),Ae=new Q1(k,ue,t,_t),At=new Wy(k,ue),Ae.reversedDepthBuffer&&f&&At.buffers.depth.setReversed(!0),L=k.createFramebuffer(),A=k.createFramebuffer(),D=k.createFramebuffer(),We=new fx(k),Yt=new Cy,jt=new qy(k,ue,At,Yt,Ae,_t,We),I=new cx(E),w=new U0(k),bt=new j1(k,w),$=new dx(k,w,We,bt),pt=new Ux(k,$,w,bt,We),st=new px(k,Ae,jt),it=new tx(Yt),ot=new Ry(E,I,ue,Ae,bt,it),Mt=new Jy(E,Yt),Rt=new Iy,nt=new Oy(ue),B=new J1(E,I,At,pt,m,l),St=new Vy(E,pt,Ae),qt=new jy(k,We,Ae,At),tt=new K1(k,ue,We),Et=new ux(k,ue,We),We.programs=ot.programs,E.capabilities=Ae,E.extensions=ue,E.properties=Yt,E.renderLists=Rt,E.shadowMap=St,E.state=At,E.info=We}y!==Fn&&(C=new gx(y,e.width,e.height,o,s,r));let Ut=new vd(E,k);this.xr=Ut,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=ue.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ue.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(R){R!==void 0&&(ct=R,this.setSize(lt,ht,!1))},this.getSize=function(R){return R.set(lt,ht)},this.setSize=function(R,H,J=!0){if(Ut.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=R,ht=H,e.width=Math.floor(R*ct),e.height=Math.floor(H*ct),J===!0&&(e.style.width=R+"px",e.style.height=H+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(lt*ct,ht*ct).floor()},this.setDrawingBufferSize=function(R,H,J){lt=R,ht=H,ct=J,e.width=Math.floor(R*J),e.height=Math.floor(H*J),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(y===Fn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Z)},this.getViewport=function(R){return R.copy(yt)},this.setViewport=function(R,H,J,q){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,H,J,q),At.viewport(Z.copy(yt).multiplyScalar(pe()).round())},this.getScissor=function(R){return R.copy(Ft)},this.setScissor=function(R,H,J,q){R.isVector4?Ft.set(R.x,R.y,R.z,R.w):Ft.set(R,H,J,q),At.scissor(Y.copy(Ft).multiplyScalar(pe()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(R){At.setScissorTest(Bt=R)},this.setOpaqueSort=function(R){dt=R},this.setTransparentSort=function(R){Ot=R},this.getClearColor=function(R){return R.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,J=!0){let q=0;if(R){let X=!1;if(V!==null){let Ct=V.texture.format;X=U.has(Ct)}if(X){let Ct=V.texture.type,Ht=p.has(Ct),wt=B.getClearColor(),Dt=B.getClearAlpha(),Vt=wt.r,ee=wt.g,Ue=wt.b;Ht?(_[0]=Vt,_[1]=ee,_[2]=Ue,_[3]=Dt,k.clearBufferuiv(k.COLOR,0,_)):(x[0]=Vt,x[1]=ee,x[2]=Ue,x[3]=Dt,k.clearBufferiv(k.COLOR,0,x))}else q|=k.COLOR_BUFFER_BIT}H&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",It,!1),B.dispose(),Rt.dispose(),nt.dispose(),jt.dispose(),Yt.dispose(),I.dispose(),pt.dispose(),$.dispose(),bt.dispose(),qt.dispose(),ot.dispose(),Ut.dispose(),Ut.removeEventListener("sessionstart",hu),Ut.removeEventListener("sessionend",du),Ts.stop()};function $t(R){R.preventDefault(),rd("WebGLRenderer: Context Lost."),T=!0}function ie(){rd("WebGLRenderer: Context Restored."),T=!1;let R=We.autoReset,H=St.enabled,J=St.autoUpdate,q=St.needsUpdate,X=St.type;le(),We.autoReset=R,St.enabled=H,St.autoUpdate=J,St.needsUpdate=q,St.type=X}function It(R){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ee(R){let H=R.target;H.removeEventListener("dispose",Ee),an(H)}function an(R){is(R),Yt.remove(R)}function is(R){let H=Yt.get(R).programs;H!==void 0&&(H.forEach(function(J){ot.releaseProgram(J)}),R.isShaderMaterial&&ot.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,J,q,X,Ct){H===null&&(H=ne);let Ht=X.isMesh&&X.matrixWorld.determinantAffine()<0,wt=em(R,H,J,q,X);At.setMaterial(q,Ht);let Dt=J.index,Vt=1;if(q.wireframe===!0){if(Dt=$.getWireframeAttribute(J),Dt===void 0)return;Vt=2}let ee=J.drawRange,Ue=J.attributes.position,kt=ee.start*Vt,me=(ee.start+ee.count)*Vt;Ct!==null&&(kt=Math.max(kt,Ct.start*Vt),me=Math.min(me,(Ct.start+Ct.count)*Vt)),Dt!==null?(kt=Math.max(kt,0),me=Math.min(me,Dt.count)):Ue!=null&&(kt=Math.max(kt,0),me=Math.min(me,Ue.count));let Ke=me-kt;if(Ke<0||Ke===1/0)return;bt.setup(X,q,wt,J,Dt);let Ie,Re=tt;if(Dt!==null&&(Ie=w.get(Dt),Re=Et,Re.setIndex(Ie)),X.isMesh)q.wireframe===!0?(At.setLineWidth(q.wireframeLinewidth*pe()),Re.setMode(k.LINES)):Re.setMode(k.TRIANGLES);else if(X.isLine){let bn=q.linewidth;bn===void 0&&(bn=1),At.setLineWidth(bn*pe()),X.isLineSegments?Re.setMode(k.LINES):X.isLineLoop?Re.setMode(k.LINE_LOOP):Re.setMode(k.LINE_STRIP)}else X.isPoints?Re.setMode(k.POINTS):X.isSprite&&Re.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Re.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let bn=X._multiDrawStarts,zt=X._multiDrawCounts,Cn=X._multiDrawCount,Me=Dt?w.get(Dt).bytesPerElement:1,ws=Yt.get(q).currentProgram.getUniforms();for(let Sn=0;Sn<Cn;Sn++)ws.setValue(k,"_gl_DrawID",Sn),Re.render(bn[Sn]/Me,zt[Sn])}else if(X.isInstancedMesh)Re.renderInstances(kt,Ke,X.count);else if(J.isInstancedBufferGeometry){let bn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,zt=Math.min(J.instanceCount,bn);Re.renderInstances(kt,Ke,zt)}else Re.render(kt,Ke)};function cu(R,H,J,q){P!==null&&R.isNodeMaterial&&P.setObject(q,R),gt===!0&&it.setState(R,J,!1),R.transparent===!0&&R.side===Fe&&R.forceSinglePass===!1?(R.side=Oe,R.needsUpdate=!0,na(R,H,q),R.side=mi,R.needsUpdate=!0,na(R,H,q),R.side=Fe):na(R,H,q)}this.compile=function(R,H,J=null){J===null&&(J=R),P!==null&&P.renderStart(R,H,J),M=nt.get(J),M.init(H),S.push(M),J.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),R!==J&&R.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),P!==null&&P.updateLights(M.state.lightsArray),Pt=this.localClippingEnabled,gt=it.init(this.clippingPlanes,Pt),gt===!0&&it.setGlobalState(this.clippingPlanes,H),P!==null&&St.render(M.state.shadowsArray,J,H);let q=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ct=X.material;if(Ct)if(Array.isArray(Ct))for(let Ht=0;Ht<Ct.length;Ht++){let wt=Ct[Ht];cu(wt,J,H,X),q.add(wt)}else cu(Ct,J,H,X),q.add(Ct)}),M=S.pop(),P!==null&&P.renderEnd(),q},this.compileAsync=function(R,H,J=null){let q=this.compile(R,H,J);return new Promise(X=>{function Ct(){if(q.forEach(function(Ht){let Dt=Yt.get(Ht).currentProgram;(Dt===void 0||Dt.isReady())&&q.delete(Ht)}),q.size===0){X(R);return}setTimeout(Ct,10)}ue.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Jc=null;function QU(R){Jc&&Jc(R)}function hu(){Ts.stop()}function du(){Ts.start()}let Ts=new fp;Ts.setAnimationLoop(QU),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(R){Jc=R,Ut.setAnimationLoop(R),R===null?Ts.stop():Ts.start()},Ut.addEventListener("sessionstart",hu),Ut.addEventListener("sessionend",du),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;P!==null&&P.renderStart(R,H);let J=Ut.enabled===!0&&Ut.isPresenting===!0,q=C!==null&&(V===null||J)&&C.begin(E,V);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Ut.enabled===!0&&Ut.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Ut.cameraAutoUpdate===!0&&Ut.updateCamera(H),H=Ut.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,H,V),M=nt.get(R,S.length),M.init(H),M.state.textureUnits=jt.getTextureUnits(),S.push(M),vt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?ut.setFromArrayCamera(H):Q.setFromProjectionMatrix(vt,jn,H.reversedDepth),Pt=this.localClippingEnabled,gt=it.init(this.clippingPlanes,Pt),b=Rt.get(R,g.length),b.init(),g.push(b),this.info.render.frame++,Ut.enabled===!0&&Ut.isPresenting===!0){let Ht=E.xr.getDepthSensingMesh();Ht!==null&&jc(Ht,H,-1/0,E.sortObjects)}jc(R,H,0,E.sortObjects),b.finish(),P!==null&&P.updateLights(M.state.lightsArray),E.sortObjects===!0&&b.sort(dt,Ot),he=Ut.enabled===!1||Ut.isPresenting===!1||Ut.hasDepthSensing()===!1,he&&B.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),gt===!0&&it.beginShadows();let X=M.state.shadowsArray;if(St.render(X,R,H),gt===!0&&it.endShadows(),(q&&C.hasRenderPass())===!1){let Ht=b.opaque,wt=b.transmissive;if(M.setupLights(),H.isArrayCamera){let Dt=H.cameras;if(wt.length>0)for(let Vt=0,ee=Dt.length;Vt<ee;Vt++){let Ue=Dt[Vt];fu(Ht,wt,R,Ue)}he&&B.render(R);for(let Vt=0,ee=Dt.length;Vt<ee;Vt++){let Ue=Dt[Vt];uu(b,R,Ue,Ue.viewport)}}else wt.length>0&&fu(Ht,wt,R,H),he&&B.render(R),uu(b,R,H)}V!==null&&N===0&&(jt.updateMultisampleRenderTarget(V),jt.updateRenderTargetMipmap(V)),q&&C.end(E),R.isScene===!0&&R.onAfterRender(E,R,H),bt.resetDefaultState(),G=-1,j=null,S.pop(),S.length>0?(M=S[S.length-1],jt.setTextureUnits(M.state.textureUnits),gt===!0&&it.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,P!==null&&P.renderEnd()};function jc(R,H,J,q){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let Ht=H.isArrayCamera?ut:Q;if(!R.frustumCulled||R.intersectsFrustum(Ht)){q&&Gt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(vt);let wt=pt.update(R),Dt=R.material;Dt.visible&&b.push(R,wt,Dt,J,Gt.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){let Ht=H.isArrayCamera?ut:Q;if(!R.frustumCulled||R.intersectsFrustum(Ht)){let wt=pt.update(R),Dt=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Gt.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Gt.copy(wt.boundingSphere.center)),Gt.applyMatrix4(R.matrixWorld).applyMatrix4(vt)),Array.isArray(Dt)){let Vt=wt.groups;for(let ee=0,Ue=Vt.length;ee<Ue;ee++){let kt=Vt[ee],me=Dt[kt.materialIndex];me&&me.visible&&b.push(R,wt,me,J,Gt.z,kt,H)}}else Dt.visible&&b.push(R,wt,Dt,J,Gt.z,null,H)}}}let Ct=R.children;for(let Ht=0,wt=Ct.length;Ht<wt;Ht++)jc(Ct[Ht],H,J,q)}function uu(R,H,J,q){let{opaque:X,transmissive:Ct,transparent:Ht}=R;M.setupLightsView(J),gt===!0&&it.setGlobalState(E.clippingPlanes,J),q&&At.viewport(Z.copy(q)),X.length>0&&xo(X,H,J),Ct.length>0&&xo(Ct,H,J),Ht.length>0&&xo(Ht,H,J),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function fu(R,H,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let kt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new Vn(1,1,{generateMipmaps:!0,type:kt?xi:Fn,minFilter:Ji,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Ct=M.state.transmissionRenderTarget[q.id],Ht=q.viewport||Z;Ct.setSize(Ht.z*E.transmissionResolutionScale,Ht.w*E.transmissionResolutionScale);let wt=E.getRenderTarget(),Dt=E.getActiveCubeFace(),Vt=E.getActiveMipmapLevel();E.setRenderTarget(Ct),E.getClearColor(z),K=E.getClearAlpha(),K<1&&E.setClearColor(16777215,.5),E.clear(),he&&B.render(J);let ee=E.toneMapping;E.toneMapping=Ii;let Ue=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),gt===!0&&it.setGlobalState(E.clippingPlanes,q),xo(R,J,q),jt.updateMultisampleRenderTarget(Ct),jt.updateRenderTargetMipmap(Ct),ue.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let me=0,Ke=H.length;me<Ke;me++){let Ie=H[me],{object:Re,geometry:bn,material:zt,group:Cn}=Ie;if(zt.side===Fe&&Re.layers.test(q.layers)){let Me=zt.side;zt.side=Oe,zt.needsUpdate=!0,pu(Re,J,q,bn,zt,Cn),zt.side=Me,zt.needsUpdate=!0,kt=!0}}kt===!0&&(jt.updateMultisampleRenderTarget(Ct),jt.updateRenderTargetMipmap(Ct))}E.setRenderTarget(wt,Dt,Vt),E.setClearColor(z,K),Ue!==void 0&&(q.viewport=Ue),E.toneMapping=ee}function xo(R,H,J){let q=H.isScene===!0?H.overrideMaterial:null;for(let X=0,Ct=R.length;X<Ct;X++){let Ht=R[X],{object:wt,geometry:Dt,group:Vt}=Ht,ee=Ht.material;ee.allowOverride===!0&&q!==null&&(ee=q),wt.layers.test(J.layers)&&pu(wt,H,J,Dt,ee,Vt)}}function pu(R,H,J,q,X,Ct){P!==null&&X.isNodeMaterial&&P.setObject(R,X),R.onBeforeRender(E,H,J,q,X,Ct),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(E,H,J,q,R,Ct),X.transparent===!0&&X.side===Fe&&X.forceSinglePass===!1?(X.side=Oe,X.needsUpdate=!0,E.renderBufferDirect(J,H,q,X,R,Ct),X.side=mi,X.needsUpdate=!0,E.renderBufferDirect(J,H,q,X,R,Ct),X.side=Fe):E.renderBufferDirect(J,H,q,X,R,Ct),R.onAfterRender(E,H,J,q,X,Ct)}function Uu(R){let H=0;for(let J of R)J.texture!==null&&H++;return H}function na(R,H,J){H.isScene!==!0&&(H=ne);let q=Yt.get(R),X=M.state.lights,Ct=M.state.shadowsArray,Ht=X.state.version,wt=ot.getParameters(R,X.state,Ct,H,J,M.state.lightProbeGridArray),Dt=ot.getProgramCacheKey(wt),Vt=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,q.fog=H.fog;let ee=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=I.get(R.envMap||q.environment,ee),q.envMapRotation=q.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Vt===void 0&&(R.addEventListener("dispose",Ee),Vt=new Map,q.programs=Vt,q.programVariants=new Map);let Ue=Vt.get(Dt);if(Ue!==void 0){if(q.currentProgram===Ue&&q.lightsStateVersion===Ht)return gu(R,wt),Ue}else wt.uniforms=ot.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,J,wt),R.onBeforeCompile(wt,E),Ue=ot.acquireProgram(wt,Dt),Vt.set(Dt,Ue),q.uniforms=wt.uniforms;let kt=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=it.uniform),gu(R,wt),q.needsLights=im(R),q.lightsStateVersion=Ht,q.needsLights&&(kt.ambientLightColor.value=X.state.ambient,kt.lightProbe.value=X.state.probe,kt.sunLights.value=X.state.sun,kt.sunLightShadows.value=X.state.sunShadow,kt.directionalLights.value=X.state.directional,kt.directionalLightShadows.value=X.state.directionalShadow,kt.spotLights.value=X.state.spot,kt.spotLightShadows.value=X.state.spotShadow,kt.rectAreaLights.value=X.state.rectArea,kt.ltc_1.value=X.state.rectAreaLTC1,kt.ltc_2.value=X.state.rectAreaLTC2,kt.pointLights.value=X.state.point,kt.pointLightShadows.value=X.state.pointShadow,kt.hemisphereLights.value=X.state.hemi,kt.sunShadowMatrix.value=X.state.sunShadowMatrix,kt.sunShadowCascade.value=X.state.sunShadowCascade,kt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,kt.spotLightMatrix.value=X.state.spotLightMatrix,kt.spotLightMap.value=X.state.spotLightMap,kt.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=Uu(M.state.lightProbeGridArray),q.currentProgram=Ue,q.uniformsList=null,Ue}function tm(R,H,J,q,X){let Ct=Yt.get(R),Ht=Ct.currentProgram.id+","+q+","+X,wt=Ct.programVariants.get(Ht);return wt===void 0?(wt=na(R,H,J),Ct.programVariants.set(Ht,wt)):(Ct.currentProgram=wt,Ct.uniformsList=null,Ct.outputColorSpace=q,Ct.toneMapping=X),wt}function mu(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=Dr.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function gu(R,H){let J=Yt.get(R);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function em(R,H,J,q,X){H.isScene!==!0&&(H=ne),jt.resetTextureUnits();let Ct=H.fog,Ht=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?H.environment:null,wt=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ge.workingColorSpace,Dt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Vt=I.get(q.envMap||Ht,Dt),ee=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ue=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),kt=!!J.morphAttributes.position,me=!!J.morphAttributes.normal,Ke=!!J.morphAttributes.color,Ie=Ii;q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ie=E.toneMapping);let Re=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,bn=Re!==void 0?Re.length:0,zt=Yt.get(q),Cn=M.state.lights;if(gt===!0&&(Pt===!0||R!==j)){let ke=R===j&&q.id===G;it.setState(q,R,ke)}let Me=!1,ws=!1;q.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==Cn.state.version||X.isBatchedMesh&&zt.batching===!1||!X.isBatchedMesh&&zt.batching===!0||X.isBatchedMesh&&zt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&zt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&zt.instancing===!1||!X.isInstancedMesh&&zt.instancing===!0||X.isSkinnedMesh&&zt.skinning===!1||!X.isSkinnedMesh&&zt.skinning===!0||X.isInstancedMesh&&zt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&zt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&zt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&zt.instancingMorph===!1&&X.morphTexture!==null||zt.envMap!==Vt||q.fog===!0&&zt.fog!==Ct||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==it.numPlanes||zt.numIntersection!==it.numIntersection)||zt.vertexAlphas!==ee||zt.vertexTangents!==Ue||zt.morphTargets!==kt||zt.morphNormals!==me||zt.morphColors!==Ke||zt.morphTargetsCount!==bn||zt.numLightProbeGrids!==Uu(M.state.lightProbeGridArray)?Me=!0:(zt.outputColorSpace!==wt||zt.toneMapping!==Ie)&&(ws=!0):(Me=!0,zt.__version=q.version);let Sn=zt.currentProgram;(Me===!0||ws===!0)&&(Sn=ws===!0?tm(q,H,X,wt,Ie):na(q,H,X),P&&q.isNodeMaterial&&P.onUpdateProgram(q,Sn,zt));let yo=!1,ss=!1,As=!1,_e=Sn.getUniforms(),mn=zt.uniforms;if(At.useProgram(Sn.program)&&(yo=!0,ss=!0,As=!0),q.id!==G&&(G=q.id,ss=!0),yo||j!==R){At.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),_e.setValue(k,"projectionMatrix",R.projectionMatrix),_e.setValue(k,"viewMatrix",R.matrixWorldInverse);let on=_e.map.cameraPosition;on!==void 0&&on.setValue(k,Qt.setFromMatrixPosition(R.matrixWorld)),Ae.logarithmicDepthBuffer&&_e.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&_e.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),j!==R&&(j=R,ss=!0,As=!0)}if(zt.needsLights&&(Cn.state.sunShadowMap.length>0&&_e.setValue(k,"sunShadowMap",Cn.state.sunShadowMap,jt),Cn.state.directionalShadowMap.length>0&&_e.setValue(k,"directionalShadowMap",Cn.state.directionalShadowMap,jt),Cn.state.spotShadowMap.length>0&&_e.setValue(k,"spotShadowMap",Cn.state.spotShadowMap,jt),Cn.state.pointShadowMap.length>0&&_e.setValue(k,"pointShadowMap",Cn.state.pointShadowMap,jt)),X.isSkinnedMesh){_e.setOptional(k,X,"bindMatrix"),_e.setOptional(k,X,"bindMatrixInverse");let ke=X.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),_e.setValue(k,"boneTexture",ke.boneTexture,jt))}X.isBatchedMesh&&(_e.setOptional(k,X,"batchingTexture"),_e.setValue(k,"batchingTexture",X._matricesTexture,jt),_e.setOptional(k,X,"batchingIdTexture"),_e.setValue(k,"batchingIdTexture",X._indirectTexture,jt),_e.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&_e.setValue(k,"batchingColorTexture",X._colorsTexture,jt));let oi=J.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&st.update(X,J,Sn),(ss||zt.receiveShadow!==X.receiveShadow)&&(zt.receiveShadow=X.receiveShadow,_e.setValue(k,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&H.environment!==null&&(mn.envMapIntensity.value=H.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=Qy()),ss){if(_e.setValue(k,"toneMappingExposure",E.toneMappingExposure),zt.needsLights&&nm(mn,As),Ct&&q.fog===!0&&Mt.refreshFogUniforms(mn,Ct),Mt.refreshMaterialUniforms(mn,q,ct,ht,M.state.transmissionRenderTarget[R.id]),zt.needsLights&&zt.numLightProbeGrids>0){let ke=v,on=0;for(let Hi of M.state.lightProbeGridArray)Hi.texture!==null&&(ke.textures[on]=Hi.texture,ke.min[on]=Hi.boundingBox.min,ke.max[on]=Hi.boundingBox.max,ke.resolution[on]=Hi.resolution,on++);for(let Hi in ke)ke[Hi].length=on;mn.probesSH.value=ke.textures,mn.probesMin.value=ke.min,mn.probesMax.value=ke.max,mn.probesResolution.value=ke.resolution}Dr.upload(k,mu(zt),mn,jt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Dr.upload(k,mu(zt),mn,jt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&_e.setValue(k,"center",X.center),_e.setValue(k,"modelViewMatrix",X.modelViewMatrix),_e.setValue(k,"normalMatrix",X.normalMatrix),_e.setValue(k,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let ke=q.uniformsGroups;for(let on=0,Hi=ke.length;on<Hi;on++){let yu=ke[on];qt.update(yu,Sn),qt.bind(yu,Sn)}}return Sn}function nm(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function im(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,H,J){let q=Yt.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Yt.get(R.texture).__webglTexture=H,Yt.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let J=Yt.get(R);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,J=0){V=R,O=H,N=J;let q=null,X=!1,Ct=!1;if(R){let wt=Yt.get(R);if(wt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(k.FRAMEBUFFER,wt.__webglFramebuffer),Z.copy(R.viewport),Y.copy(R.scissor),rt=R.scissorTest,At.viewport(Z),At.scissor(Y),At.setScissorTest(rt),G=-1;return}else if(wt.__webglFramebuffer===void 0)jt.setupRenderTarget(R);else if(wt.__hasExternalTextures)jt.rebindTextures(R,Yt.get(R.texture).__webglTexture,Yt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ee=R.depthTexture;if(wt.__boundDepthTexture!==ee){if(ee!==null&&Yt.has(ee)&&(R.width!==ee.image.width||R.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(R)}}let Dt=R.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Ct=!0);let Vt=Yt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Vt[H])?q=Vt[H][J]:q=Vt[H],X=!0):R.samples>0&&jt.useMultisampledRTT(R)===!1?q=Yt.get(R).__webglMultisampledFramebuffer:Array.isArray(Vt)?q=Vt[J]:q=Vt,Z.copy(R.viewport),Y.copy(R.scissor),rt=R.scissorTest}else Z.copy(yt).multiplyScalar(ct).floor(),Y.copy(Ft).multiplyScalar(ct).floor(),rt=Bt;if(J!==0&&(q=L),At.bindFramebuffer(k.FRAMEBUFFER,q)&&At.drawBuffers(R,q),At.viewport(Z),At.scissor(Y),At.setScissorTest(rt),X){let wt=Yt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,wt.__webglTexture,J)}else if(Ct){let wt=H;for(let Dt=0;Dt<R.textures.length;Dt++){let Vt=Yt.get(R.textures[Dt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Dt,Vt.__webglTexture,J,wt)}}else if(R!==null&&J!==0){let wt=Yt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,wt.__webglTexture,J)}G=-1};function xu(R){let H=Yt.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=Ae.textureFormatReadable(R.format),H.__typeReadable=Ae.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,J,q,X,Ct,Ht,wt=0){if(!(R&&R.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ht!==void 0&&(Dt=Dt[Ht],Array.isArray(Dt)&&(Dt=Dt[0])),Dt){At.bindFramebuffer(k.FRAMEBUFFER,Dt);try{let Vt=R.textures[wt],ee=Vt.format,Ue=Vt.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+wt);let kt=xu(Vt);if(kt.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-q&&J>=0&&J<=R.height-X&&k.readPixels(H,J,q,X,_t.convert(ee),_t.convert(Ue),Ct)}finally{let Vt=V!==null?Yt.get(V).__webglFramebuffer:null;At.bindFramebuffer(k.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(R,H,J,q,X,Ct,Ht,wt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ht!==void 0&&(Dt=Dt[Ht],Array.isArray(Dt)&&(Dt=Dt[0])),Dt)if(H>=0&&H<=R.width-q&&J>=0&&J<=R.height-X){At.bindFramebuffer(k.FRAMEBUFFER,Dt);let Vt=R.textures[wt],ee=Vt.format,Ue=Vt.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+wt);let kt=xu(Vt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,me),k.bufferData(k.PIXEL_PACK_BUFFER,Ct.byteLength,k.STREAM_READ),k.readPixels(H,J,q,X,_t.convert(ee),_t.convert(Ue),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Ke=V!==null?Yt.get(V).__webglFramebuffer:null;At.bindFramebuffer(k.FRAMEBUFFER,Ke);let Ie=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Nf(k,Ie,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,me),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ct),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(me),k.deleteSync(Ie),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,J=0){let q=Math.pow(2,-J),X=Math.floor(R.image.width*q),Ct=Math.floor(R.image.height*q),Ht=H!==null?H.x:0,wt=H!==null?H.y:0;jt.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,Ht,wt,X,Ct),At.unbindTexture()},this.copyTextureToTexture=function(R,H,J=null,q=null,X=0,Ct=0){let Ht,wt,Dt,Vt,ee,Ue,kt,me,Ke,Ie=R.isCompressedTexture?R.mipmaps[Ct]:R.image;if(J!==null)Ht=J.max.x-J.min.x,wt=J.max.y-J.min.y,Dt=J.isBox3?J.max.z-J.min.z:1,Vt=J.min.x,ee=J.min.y,Ue=J.isBox3?J.min.z:0;else{let _e=Math.pow(2,-X);Ht=Math.floor(Ie.width*_e),wt=Math.floor(Ie.height*_e),R.isDataArrayTexture?Dt=Ie.depth:R.isData3DTexture?Dt=Math.floor(Ie.depth*_e):Dt=1,Vt=0,ee=0,Ue=0}q!==null?(kt=q.x,me=q.y,Ke=q.z):(kt=0,me=0,Ke=0);let Re=_t.convert(H.format),bn=_t.convert(H.type),zt;H.isData3DTexture?(jt.setTexture3D(H,0),zt=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(jt.setTexture2DArray(H,0),zt=k.TEXTURE_2D_ARRAY):(jt.setTexture2D(H,0),zt=k.TEXTURE_2D),At.activeTexture(k.TEXTURE0),At.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),At.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),At.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let Cn=At.getParameter(k.UNPACK_ROW_LENGTH),Me=At.getParameter(k.UNPACK_IMAGE_HEIGHT),ws=At.getParameter(k.UNPACK_SKIP_PIXELS),Sn=At.getParameter(k.UNPACK_SKIP_ROWS),yo=At.getParameter(k.UNPACK_SKIP_IMAGES);At.pixelStorei(k.UNPACK_ROW_LENGTH,Ie.width),At.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ie.height),At.pixelStorei(k.UNPACK_SKIP_PIXELS,Vt),At.pixelStorei(k.UNPACK_SKIP_ROWS,ee),At.pixelStorei(k.UNPACK_SKIP_IMAGES,Ue);let ss=R.isDataArrayTexture||R.isData3DTexture,As=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let _e=Yt.get(R),mn=Yt.get(H),oi=Yt.get(_e.__renderTarget),ke=Yt.get(mn.__renderTarget);At.bindFramebuffer(k.READ_FRAMEBUFFER,oi.__webglFramebuffer),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let on=0;on<Dt;on++)ss&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Yt.get(R).__webglTexture,X,Ue+on),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Yt.get(H).__webglTexture,Ct,Ke+on)),k.blitFramebuffer(Vt,ee,Vt+Ht,ee+wt,kt,me,kt+Ht,me+wt,k.DEPTH_BUFFER_BIT,k.NEAREST);At.bindFramebuffer(k.READ_FRAMEBUFFER,null),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||Yt.has(R)){let _e=Yt.get(R),mn=Yt.get(H);At.bindFramebuffer(k.READ_FRAMEBUFFER,A),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,D);for(let oi=0;oi<Dt;oi++)ss?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_e.__webglTexture,X,Ue+oi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_e.__webglTexture,X),As?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,mn.__webglTexture,Ct,Ke+oi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,mn.__webglTexture,Ct),X!==0?k.blitFramebuffer(Vt,ee,Vt+Ht,ee+wt,kt,me,kt+Ht,me+wt,k.COLOR_BUFFER_BIT,k.NEAREST):As?k.copyTexSubImage3D(zt,Ct,kt,me,Ke+oi,Vt,ee,Ht,wt):k.copyTexSubImage2D(zt,Ct,kt,me,Vt,ee,Ht,wt);At.bindFramebuffer(k.READ_FRAMEBUFFER,null),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else As?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(zt,Ct,kt,me,Ke,Ht,wt,Dt,Re,bn,Ie.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(zt,Ct,kt,me,Ke,Ht,wt,Dt,Re,Ie.data):k.texSubImage3D(zt,Ct,kt,me,Ke,Ht,wt,Dt,Re,bn,Ie):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ct,kt,me,Ht,wt,Re,bn,Ie.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ct,kt,me,Ie.width,Ie.height,Re,Ie.data):k.texSubImage2D(k.TEXTURE_2D,Ct,kt,me,Ht,wt,Re,bn,Ie);At.pixelStorei(k.UNPACK_ROW_LENGTH,Cn),At.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Me),At.pixelStorei(k.UNPACK_SKIP_PIXELS,ws),At.pixelStorei(k.UNPACK_SKIP_ROWS,Sn),At.pixelStorei(k.UNPACK_SKIP_IMAGES,yo),Ct===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&k.generateMipmap(zt),At.unbindTexture()},this.initRenderTarget=function(R){Yt.get(R).__webglFramebuffer===void 0&&jt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?jt.setTextureCube(R,0):R.isData3DTexture?jt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?jt.setTexture2DArray(R,0):jt.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){O=0,N=0,V=null,At.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var gc=class extends Ri{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new se;t.deleteAttribute("uv");let e=new Ui({side:Oe}),i=new Ui,s=new Ga(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new W(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new un(t,i,6),o=new be;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new W(t,Br(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new W(t,Br(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new W(t,Br(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new W(t,Br(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new W(t,Br(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let u=new W(t,Br(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Br(n){return new Fa({color:0,emissive:16777215,emissiveIntensity:n})}var ei=null,_i=null,Or=null,bc=null,On=null,Ce=[],Md=0,Pe={},t_={beanie:1,top:1,jacket:1,jeans:1,cargo:1,skirt:1,bag:1,boot:1,belt:1,camera:1,watch:1,console:1,earbuds:1,clock:1,charm:1},qs=new In,Ep=new In,bd=new In,xc=new In,Tp=new F(0,1,0),e_=new F(1,0,0),yc=null,yn=null,wp=null,n_="";function Ap(n,t,e){let i=document.createElement("canvas");i.width=128,i.height=8;let s=i.getContext("2d");for(let a=0;a<128;a++){let o=.5+.5*Math.cos(a/128*Math.PI*2*e),l=Math.round(n+o*(t-n));s.fillStyle=`rgb(${l},${l},${l})`,s.fillRect(a,0,1,8)}let r=new Ds(i);return r.wrapS=r.wrapT=us,r}function i_(n){let t="r"+n;if(!Pe[t]){let e=Ap(150,255,8),i=Ap(0,255,8);e.colorSpace=cn,e.repeat.set(n,1),i.repeat.set(n,1),Pe[t]={m:e,b:i}}return Pe[t]}function s_(){if(Pe.sh)return Pe.sh;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,4,64,64,62);return e.addColorStop(0,"rgba(10,20,40,.55)"),e.addColorStop(1,"rgba(10,20,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Pe.sh=new Ds(n)}function Rp(n){let t="pt"+n;if(Pe[t])return Pe[t];let e=ii(n==="web"?5:17),i=512,s=512,r=pn(i,s,a=>{if(n==="web"){a.fillStyle="#4a4a52",a.fillRect(0,0,i,s),a.strokeStyle="#f4f4f8",a.lineWidth=2.2;let o=128;for(let l=0;l<4;l++)for(let c=0;c<4;c++){let h=c*o+o/2+l%2*o/2,d=l*o+o/2;for(let f=0;f<8;f++){let u=f/8*Math.PI*2;a.beginPath(),a.moveTo(h,d),a.lineTo(h+Math.cos(u)*54,d+Math.sin(u)*54),a.stroke()}for(let f=1;f<=4;f++){a.beginPath();for(let u=0;u<=8;u++){let m=u/8*Math.PI*2,y=f*13.5-(u%2?3:0);a.lineTo(h+Math.cos(m)*y,d+Math.sin(m)*y)}a.stroke()}}}else{a.fillStyle="#1f3a8a",a.fillRect(0,0,i,s),a.strokeStyle="#f2f2f2",a.lineWidth=70,a.beginPath(),a.moveTo(0,0),a.lineTo(i,s),a.moveTo(i,0),a.lineTo(0,s),a.stroke(),a.strokeStyle="#c8202f",a.lineWidth=26,a.beginPath(),a.moveTo(0,0),a.lineTo(i,s),a.moveTo(i,0),a.lineTo(0,s),a.stroke(),a.strokeStyle="#f2f2f2",a.lineWidth=110,a.beginPath(),a.moveTo(i/2,0),a.lineTo(i/2,s),a.moveTo(0,s/2),a.lineTo(i,s/2),a.stroke(),a.strokeStyle="#c8202f",a.lineWidth=64,a.beginPath(),a.moveTo(i/2,0),a.lineTo(i/2,s),a.moveTo(0,s/2),a.lineTo(i,s/2),a.stroke();for(let o=0;o<60;o++)a.fillStyle=`rgba(230,225,215,${.1+e()*.25})`,a.beginPath(),a.ellipse(e()*i,e()*s,10+e()*50,6+e()*26,e()*3,0,7),a.fill()}for(let o=0;o<i;o+=8)a.fillStyle="rgba(0,0,0,.2)",a.fillRect(o,0,3,s)});return r.repeat.set(2,1),Pe[t]=r}function r_(){if(Pe.hl)return Pe.hl;let n=ii(29),t=pn(512,512,(e,i,s)=>{e.fillStyle="#fff",e.fillRect(0,0,i,s),e.fillStyle="#000";for(let r=0;r<26;r++){let a=n()*i,o=n()*s;e.beginPath(),e.ellipse(a,o,3+n()*9,2+n()*6,n()*3,0,7),e.fill()}for(let r=0;r<5;r++){let a=n()*i,o=n()*s;e.beginPath(),e.ellipse(a,o,16+n()*10,9+n()*6,n()*3,0,7),e.fill()}});return t.colorSpace=Bn,t.repeat.set(2,1),Pe.hl=t}function a_(n,t){let e=Ge(t,/spider/),i=Ge(t,/flag|union/),s=Ge(t,/satin/),r=new xe,a=m=>{let y=i_(m),U=new fn({color:e||i?"#ffffff":n,map:e?Rp("web"):i?Rp("flag"):y.m,bumpMap:y.b,bumpScale:3.2,roughness:.95,metalness:0,sheen:1,sheenRoughness:.55,sheenColor:new Xt("#ffffff"),side:Fe});return(e||i)&&(U.userData.tint=1,i&&(U.alphaMap=r_(),U.alphaTest=.5)),Ce.push(U),U},o=1.12,l=[];for(let m=0;m<=32;m++){let y=m/32*Math.PI/2;l.push(new ft(Math.max(1e-4,.99*Math.cos(y)),Math.sin(y)*o))}let c=new W(new Fs(l,96),a(8));c.position.y=.38,r.add(c);let h=[[.93,0],[.99,.015],[1.035,.07],[1.055,.19],[1.05,.33],[1.03,.4],[.99,.43]].map(m=>new ft(m[0],m[1])),d=new W(new Fs(h,96),a(6));if(r.add(d),s){let m=new fn({color:"#e9a3c4",roughness:.28,sheen:1,sheenColor:new Xt("#fff0f6"),clearcoat:.6,side:Oe}),y=new W(new Fs(l.map(p=>new ft(p.x*.94,p.y*.96)),96),m);y.position.y=.36,r.add(y);let U=new W(new Ye(.95,.035,10,80),new fn({color:"#e9a3c4",roughness:.28,sheen:1,clearcoat:.6}));U.rotation.x=Math.PI/2,U.position.y=.005,r.add(U)}let f=new W(new en(.34,.16),new Ui({color:"#f4f8ff",roughness:.8}));f.position.set(0,.2,1.062),r.add(f);let u=new W(new Wn(.035,24),new wn({color:"#14243a"}));if(u.position.set(0,.2,1.064),r.add(u),i){let m=ii(3),y=at("#e9e4d8",{p:{roughness:1}});for(let U=0;U<22;U++){let p=m()*Math.PI*2,_=.45+m()*.6,x=.08+m()*.18,v=Math.sin(p)*.98,b=Math.cos(p)*.98*Math.cos(Math.min(1.4,_/1.2)),M=Tt([[v,_,b],[v*1.04,_-x*.5,b*1.04],[v*1.02+(m()-.5)*.1,_-x,b*1.04]],.004,y);r.add(M)}}return r.position.y=-.78,r.rotation.x=.16,r}function kr(){return yc||(yc=new ys(ei).fromScene(new gc,.04).texture,yc)}function pn(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t;let s=i.getContext("2d");e(s,n,t);let r=new Ds(i);return r.wrapS=r.wrapT=us,r.colorSpace=cn,r}function ii(n){let t=n;return()=>(t=(t*1664525+1013904223)%4294967296,t/4294967296)}function Ki(n,t=3){let e="d"+n+t;if(Pe[e])return Pe[e];let i=ii(7),s=pn(256,256,(r,a,o)=>{r.fillStyle=n,r.fillRect(0,0,a,o);for(let l=0;l<5200;l++){let c=i()*a,h=i()*o,d=.35+i()*.4;r.fillStyle=`rgba(${i()>.5?255:0},${i()>.5?255:0},255,${.05+i()*.07})`,r.fillRect(c,h,1,3)}r.strokeStyle="rgba(255,255,255,.07)",r.lineWidth=1;for(let l=-o;l<a;l+=3)r.beginPath(),r.moveTo(l,0),r.lineTo(l+o,o),r.stroke()});return s.repeat.set(t,t),Pe[e]=s}function Xn(n,t,e=2,i=3){let s="n"+n+t+e;if(Pe[s])return Pe[s];let r=ii(i),a=pn(256,256,(o,l,c)=>{o.fillStyle=n,o.fillRect(0,0,l,c);for(let h=0;h<9e3;h++){let d=Math.floor(r()*255);o.fillStyle=`rgba(${d},${d},${d},${t})`,o.fillRect(r()*l,r()*c,2,2)}});return a.repeat.set(e,e),Pe[s]=a}function Cp(n,t){let e="f"+n+t;if(Pe[e])return Pe[e];let i=ii(11),s=pn(256,256,(r,a,o)=>{if(r.fillStyle=n,r.fillRect(0,0,a,o),t)for(let l=0;l<46;l++){let c=i()*a,h=i()*o;r.fillStyle="#3a2616",r.beginPath(),r.ellipse(c,h,5+i()*7,4+i()*5,i()*3,0,7),r.fill(),r.fillStyle="rgba(30,16,8,.6)",r.beginPath(),r.ellipse(c+2,h+1,3+i()*5,2+i()*3,i()*3,0,7),r.fill()}for(let l=0;l<14e3;l++){let c=i()>.5?255:80;r.fillStyle=`rgba(${c},${c},${c},${.05+i()*.12})`,r.fillRect(i()*a,i()*o,1,3+i()*3)}});return s.repeat.set(2,2),Pe[e]=s}function Pp(n){let t="c"+n;if(Pe[t])return Pe[t];let e=pn(256,256,(i,s,r)=>{i.fillStyle=n,i.fillRect(0,0,s,r);let a=8,o=s/a,l=r/a;for(let c=0;c<a;c++)for(let h=0;h<a;h++){let d=h*o+c%2*o/2,f=c*l;i.strokeStyle="rgba(0,0,0,.55)",i.lineWidth=2,i.beginPath(),i.ellipse(d+o/2,f+l/2,o*.42,l*.4,0,0,7),i.stroke(),i.fillStyle="rgba(255,255,255,.06)",i.fill()}});return e.repeat.set(2,2),Pe[t]=e}function at(n,t={}){let e=new fn(Object.assign({color:t.map?"#ffffff":n,roughness:.7,metalness:0},t.p||{}));return t.map&&(e.map=t.map,e.userData.tint=1),t.bump&&(e.bumpMap=t.bump,e.bumpScale=t.bs||1.2),t.env&&(e.envMap=kr(),e.envMapIntensity=t.ei||1),e}function fe(n,t,e,i,s,r=.05){let a=new fi,o=-n/2,l=-t/2;a.moveTo(o+i,l),a.lineTo(o+n-i,l),a.quadraticCurveTo(o+n,l,o+n,l+i),a.lineTo(o+n,l+t-i),a.quadraticCurveTo(o+n,l+t,o+n-i,l+t),a.lineTo(o+i,l+t),a.quadraticCurveTo(o,l+t,o,l+t-i),a.lineTo(o,l+i),a.quadraticCurveTo(o,l,o+i,l);let c=new pi(a,{depth:e,bevelEnabled:!0,bevelThickness:r,bevelSize:r,bevelSegments:4,curveSegments:8});return c.translate(0,0,-e/2),new W(c,s)}function Tt(n,t,e,i=!1){let s=new Ci(n.map(r=>new F(r[0],r[1],r[2]||0)),i);return new W(new Na(s,Math.max(12,n.length*10),t,6,i),e)}function Hr(n,...t){return t.forEach(e=>n.add(e)),n}function gn(n,t,e,i){return n.position.set(t,e,i),n}var Ge=(n,t)=>new RegExp(t.source,"i").test(n||"");function vi(n,t,e,i=2.3,s=0){let r=Math.sin(e),a=Math.cos(e),o=2/i;return[n*Math.sign(r)*Math.pow(Math.abs(r),o),s+t*Math.sign(a)*Math.pow(Math.abs(a),o)]}function o_(n){return new Ci(n.map(t=>new F(t[1],t[0],t[2])),!1,"centripetal")}function ni(n,t,e,i=160,s=48,r=0,a=0,o=2.3){let l=o_(n),c=[],h=[],d=[];for(let u=0;u<=s;u++){let m=u/s,y=t+(e-t)*m,U=0,p=1;for(let x=0;x<18;x++){let v=(U+p)/2;l.getPoint(v).y<y?U=v:p=v}let _=l.getPoint((U+p)/2);for(let x=0;x<=i;x++){let v=x/i*Math.PI*2,b=vi(_.x+a,_.z+a,v,o,r);c.push(b[0],y,b[1]),h.push(x/i,m)}}for(let u=0;u<s;u++)for(let m=0;m<i;m++){let y=u*(i+1)+m,U=y+1,p=y+i+1,_=p+1;d.push(y,U,p,U,_,p)}let f=new qe;return f.setAttribute("position",new Kt(c,3)),f.setAttribute("uv",new Kt(h,2)),f.setIndex(d),f.computeVertexNormals(),f.userData.at=(u,m,y=0)=>{let U=0,p=1;for(let v=0;v<18;v++){let b=(U+p)/2;l.getPoint(b).y<u?U=b:p=b}let _=l.getPoint((U+p)/2),x=vi(_.x+y,_.z+y,m,o,r);return new F(x[0],u,x[1])},f}function _s(n,t,e=40,i=60,s=0,r=1,a=1){let o=new Ci(n.map(u=>new F(...u)),!1,"centripetal"),l=o.computeFrenetFrames(i,!1),c=[],h=[],d=[];for(let u=0;u<=i;u++){let m=u/i,y=s+(r-s)*m,U=o.getPoint(y),p=o.getTangent(y),_=new F().crossVectors(p,new F(0,0,1)).normalize(),x=new F().crossVectors(_,p).normalize(),v=t(y);for(let b=0;b<=e;b++){let M=b/e*Math.PI*2,g=Math.cos(M)*v[0]*a,S=Math.sin(M)*v[1]*a;c.push(U.x+x.x*g+_.x*S,U.y+x.y*g+_.y*S,U.z+x.z*g+_.z*S),h.push(b/e,m*(r-s)*3)}}for(let u=0;u<i;u++)for(let m=0;m<e;m++){let y=u*(e+1)+m,U=y+1,p=y+e+1,_=p+1;d.push(y,U,p,U,_,p)}let f=new qe;return f.setAttribute("position",new Kt(c,3)),f.setAttribute("uv",new Kt(h,2)),f.setIndex(d),f.computeVertexNormals(),f.userData.curve=o,f}function _c(n,t,e,i,s){let r=ii(s),a=38,o=25;n.fillStyle=i?"#202020":"#0e0e10",n.fillRect(0,0,t,e);for(let l=-1;l<e/o+1;l++)for(let c=-1;c<t/a+1;c++){let h=c*a+(l%2?a/2:0)+(r()-.5)*2,d=l*o+(r()-.5)*2;if(i){let f=n.createRadialGradient(h,d-2,1,h,d,a*.62);f.addColorStop(0,"#cfcfcf"),f.addColorStop(.7,"#8a8a8a"),f.addColorStop(1,"#1c1c1c"),n.fillStyle=f}else{let f=17+r()*9,u=n.createRadialGradient(h,d-4,2,h,d,a*.62);u.addColorStop(0,`rgb(${f+26},${f+26},${f+30})`),u.addColorStop(.55,`rgb(${f},${f},${f+2})`),u.addColorStop(1,"rgb(6,6,8)"),n.fillStyle=u}n.beginPath(),n.ellipse(h,d,a*.56,o*.74,0,0,Math.PI*2),n.fill()}}function Ip(n,t,e,i,s){let r=ii(77),a=s?"#ffffff":"#d9dde4",o=15;n.strokeStyle=a,n.fillStyle=a,n.lineCap="round",n.lineJoin="round",s||(n.shadowColor="rgba(230,236,255,.5)",n.shadowBlur=4);for(let l=0;l<o;l++){let c=l/(o-1),h=e+(i-e)*c,d=17-8*c,f=11-4*c;n.lineWidth=2.6,n.beginPath(),n.ellipse(t,h,d*.5,f*.55,0,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(t,h,2.6,0,7),n.fill()}n.lineWidth=2.2,n.beginPath(),n.moveTo(t,e-12),n.lineTo(t,i+14),n.stroke();for(let l=1;l<o-1;l++){let c=l/(o-1),h=e+(i-e)*c,d=((1-Math.pow(c-.18,2)*1.6)*(170-55*c)+22)*(.78+r()*.4);for(let f of[-1,1]){n.lineWidth=2.1-.7*c,n.beginPath(),n.moveTo(t+f*8,h),n.bezierCurveTo(t+f*d*.4,h-30*(1-c)-10,t+f*d*.8,h-16*r(),t+f*d,h+14+34*r()),n.stroke();for(let m=1;m<=3;m++){let y=.3+m*.2,U=t+f*d*y,p=h-14*(1-y)-4*r()+y*18;n.lineWidth=1.3,n.beginPath(),n.moveTo(U,p),n.lineTo(U+f*10,p+16+r()*10),n.stroke()}let u=d*.55;n.lineWidth=1.4,n.beginPath(),n.moveTo(t+f*u,h-4),n.lineTo(t+f*(u+12),h-24),n.stroke(),n.beginPath(),n.arc(t+f*d,h+14+22,3.4,0,7),n.fill()}}n.lineWidth=2.6,n.beginPath(),n.ellipse(t,e-24,17,14,0,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(t-6,e-25,3,0,7),n.arc(t+6,e-25,3,0,7),n.fill(),n.shadowBlur=0}function vc(n,t,e,i,s){n.save(),n.translate(t,e),n.scale(1.6,1.6),t=0,e=0;let r=s?"#ffffff":"#d2d6dd";n.strokeStyle=r,n.fillStyle=r,n.lineWidth=1.7,n.lineCap="round",s||(n.shadowColor="rgba(220,230,255,.5)",n.shadowBlur=4),n.beginPath(),n.moveTo(t,e-80),n.bezierCurveTo(t+i*60,e-50,t-i*50,e-10,t+i*20,e+20),n.bezierCurveTo(t+i*70,e+50,t-i*30,e+75,t+i*6,e+96),n.stroke(),n.beginPath(),n.moveTo(t+i*8,e-62),n.bezierCurveTo(t+i*52,e-80,t+i*70,e-40,t+i*44,e-30),n.stroke();for(let a=0;a<9;a++){let o=e-70+a*18,l=t+i*Math.sin(a*1.1)*26;n.beginPath(),n.moveTo(l,o),n.lineTo(l+i*14,o+8),n.stroke()}n.beginPath(),n.arc(t+i*44,e-34,3,0,7),n.fill(),n.shadowBlur=0,n.restore()}function l_(){if(Pe.jk)return Pe.jk;let n=2048,t=640,e=pn(n,t,a=>{_c(a,n,t,0,21),Ip(a,n/2,125,545,0),vc(a,n*.075,215,1,0),vc(a,n*.925,215,-1,0)}),i=pn(n,t,a=>{_c(a,n,t,1,21),Ip(a,n/2,125,545,1),vc(a,n*.075,215,1,1),vc(a,n*.925,215,-1,1)});i.colorSpace=Bn;let s=pn(512,512,a=>_c(a,512,512,0,5)),r=pn(512,512,a=>_c(a,512,512,1,5));return r.colorSpace=Bn,s.repeat.set(1.6,.55),r.repeat.set(1.6,.55),Pe.jk={col:e,bmp:i,sc:s,sb:r}}function c_(){let n=new xe;yn="#ffffff";let t=l_(),e=(Y,rt)=>{let z=new fn({color:"#ffffff",map:Y,bumpMap:rt,bumpScale:1.8,roughness:.46,metalness:0,clearcoat:.4,clearcoatRoughness:.45,envMap:kr(),envMapIntensity:.45,side:mi});return z.userData.tint=1,Ce.push(z),z},i=pn(256,256,(Y,rt,z)=>{Y.fillStyle="#1c1c22",Y.fillRect(0,0,rt,z),Y.strokeStyle="#3b3b46",Y.lineWidth=3;for(let K=-z;K<rt+z;K+=64)Y.beginPath(),Y.moveTo(K,0),Y.lineTo(K+z,z),Y.stroke(),Y.beginPath(),Y.moveTo(K+z,0),Y.lineTo(K,z),Y.stroke();Y.fillStyle="rgba(255,255,255,.04)";for(let K=0;K<z;K+=64)for(let lt=0;lt<rt;lt+=64)Y.beginPath(),Y.arc(lt+32,K+32,20,0,7),Y.fill()});i.repeat.set(7,4);let s=at("#1d1d22",{map:i,p:{roughness:.8,sheen:.8,sheenColor:new Xt("#667"),side:Oe}}),r=e(t.col,t.bmp),a=e(t.sc,t.sb),o=e(t.sc,t.sb),c=ni([[.12,.645,.385],[.42,.7,.415],[.78,.735,.43],[1.06,.72,.41],[1.2,.62,.345],[1.28,.46,.28],[1.33,.3,.245]],.12,1.33,200,64,-.02),h=new W(c,r);n.add(h),n.add(new W(c,s));let d=ni([[0,.645,.385],[.07,.655,.39],[.15,.665,.395]],0,.15,160,10,-.02,.012);n.add(new W(d,o),new W(d,s));let f=Tt(Array.from({length:61},(Y,rt)=>{let z=rt/60*Math.PI*2,K=vi(.66,.392,z,2.3,-.02);return[K[0],.005,K[1]]}),.012,at("#0c0c0e",{p:{roughness:.5}}),!0);n.add(f);let u=at("#0a0a0c",{p:{roughness:.7}}),m=at("#d4d8df",{env:1,ei:1.4,p:{metalness:1,roughness:.22}}),y=at("#050506",{p:{roughness:.5}}),U=Y=>[.225-.075*Y,.235-.065*Y],p=Y=>{let rt=1+.022*Math.sin(Y*74)*Math.exp(-Math.pow((Y-.5)/.13,2)),z=U(Y);return[z[0]*rt,z[1]*rt]};for(let Y of[1,-1]){let rt=[[.44,1.07,-.02],[.68,1.03,-.01],[.88,.72,.03],[1,.28,.1],[1.05,.02,.14]].map(dt=>[dt[0]*Y,dt[1],dt[2]]),z=_s(rt,p,40,70,0,.9);n.add(new W(z,a),new W(z,s));let K=_s(rt,dt=>[p(dt)[0]+.012,p(dt)[1]+.012],40,14,.86,1,1);n.add(new W(K,o),new W(K,s));let lt=z.userData.curve.getPoint(.94),ht=gn(new W(new re(.03,.03,.022,20),m),lt.x+Y*-0,lt.y+0,lt.z+.19);ht.rotation.x=Math.PI/2,n.add(ht);let ct=[];for(let dt=0;dt<=24;dt++){let Ot=.05+dt/24*.82,yt=z.userData.curve.getPoint(Ot),Ft=z.userData.curve.getTangent(Ot),Bt=new F().crossVectors(Ft,new F(0,0,1)).normalize(),Q=new F().crossVectors(Bt,Ft).normalize(),ut=p(Ot);ct.push([yt.x+Bt.x*ut[1]*1.005,yt.y+Bt.y*ut[1]*1.005,yt.z+Bt.z*ut[1]*1.005])}n.add(Tt(ct,.006,u))}let _=e(t.sc,t.sb),x=[],v=[],b=[],M=70,g=6;for(let Y=0;Y<=M;Y++){let rt=.16+(Math.PI*2-.32)*Y/M,z=Math.pow(Math.max(0,Math.cos(rt)),3)*(rt<Math.PI/2||rt>Math.PI*1.5?1:0);for(let K=0;K<=g;K++){let lt=K/g,ht=lt*Math.PI*.92,ct=.075+.05*z,dt=.11+.075*z,Ot=.31+ct*(1-Math.cos(ht)),yt=.26+ct*.85*(1-Math.cos(ht)),Ft=1.31+dt*Math.sin(ht),Bt=vi(Ot,yt,rt,2.1,-.035);x.push(Bt[0],Ft,Bt[1]),v.push(Y/M*3,lt)}}for(let Y=0;Y<M;Y++)for(let rt=0;rt<g;rt++){let z=Y*(g+1)+rt,K=z+1,lt=z+g+1,ht=lt+1;b.push(z,K,lt,K,ht,lt)}let S=new qe;S.setAttribute("position",new Kt(x,3)),S.setAttribute("uv",new Kt(v,2)),S.setIndex(b),S.computeVertexNormals();let C=_.clone();C.side=Fe,C.userData.tint=1,Ce.push(C),n.add(new W(S,C));let E=[];for(let Y=0;Y<=M;Y+=2){let rt=.16+(Math.PI*2-.32)*Y/M,z=Math.pow(Math.max(0,Math.cos(rt)),3)*(rt<Math.PI/2||rt>Math.PI*1.5?1:0),K=Math.PI*.92,lt=.075+.05*z,ht=.11+.075*z,ct=.31+lt*(1-Math.cos(K)),dt=.26+lt*.85*(1-Math.cos(K)),Ot=1.31+ht*Math.sin(K),yt=vi(ct,dt,rt,2.1,-.035);E.push([yt[0],Ot,yt[1]])}n.add(Tt(E,.009,y));let T=[];for(let Y=.14;Y<=1.3;Y+=.012)T.push(Y);let P=(Y,rt=0)=>c.userData.at(Math.min(Math.max(Y,.12),1.33),0,rt),L=Y=>T.filter((rt,z)=>z%4===0).map(rt=>{let z=P(rt,.004);return[Y*.034,z.y,z.z+.004]});n.add(Tt(L(1),.018,y),Tt(L(-1),.018,y));let A=new un(new se(.034,.007,.012),m,T.length),D=new be;T.forEach((Y,rt)=>{let z=P(Y,.004);D.position.set((rt%2?1:-1)*.007,z.y,z.z+.012),D.rotation.set(0,0,0),D.updateMatrix(),A.setMatrixAt(rt,D.matrix)}),n.add(A);let O=P(.14,.004),N=gn(new W(new se(.05,.03,.02),m),0,.16,O.z+.02);n.add(N);let V=P(1.27,.004),G=gn(new W(new se(.06,.07,.025),m),0,1.26,V.z+.022);n.add(G);let j=gn(new W(new se(.05,.1,.012),m),0,1.17,V.z+.038);n.add(j);for(let Y of[1,-1]){let rt=[];for(let ht=.16;ht<=1.2;ht+=.08){let ct=c.userData.at(ht,Y*Math.PI/2,.003);rt.push([ct.x,ct.y,ct.z])}n.add(Tt(rt,.007,u));let z=[];for(let ht=0;ht<=8;ht++){let ct=.64-ht*.036,dt=Y*(.86+ht*.028),Ot=c.userData.at(ct,dt,.004);z.push([Ot.x,Ot.y,Ot.z])}n.add(Tt(z,.012,y));let K=[];for(let ht=0;ht<=8;ht++){let ct=.64-ht*.036,dt=Y*(.86+ht*.028),Ot=c.userData.at(ct,dt,.006);K.push([Ot.x+Y*0,Ot.y+.014,Ot.z])}n.add(Tt(K,.005,u));let lt=[];for(let ht=0;ht<=10;ht++){let ct=c.userData.at(1.1,Y*(.28+ht*.19),.004);lt.push([ct.x,ct.y,ct.z])}n.add(Tt(lt,.005,u))}for(let Y of[1,-1]){let rt=[];for(let K=0;K<=14;K++){let lt=Y*(Math.PI*.58+K/14*.5*Math.PI*.55),ht=vi(.666+.026,.396+.026,lt,2.3,-.02);rt.push([ht[0],.075,ht[1]])}let z=Tt(rt,.03,at("#0c0c0e",{map:e(t.sc,t.sb).map,p:{roughness:.45}}));z.scale.set(1,1.55,1),z.position.y-=.04,n.add(z),[.1,.5,.9].forEach(K=>{let lt=Y*(Math.PI*.58+K*.5*Math.PI*.55),ht=vi(.666+.054,.396+.054,lt,2.3,-.02),ct=new W(new re(.024,.024,.014,16),m);ct.position.set(ht[0],.075,ht[1]),ct.lookAt(ht[0]*2,.075,ht[1]*2+0),ct.rotateX(Math.PI/2),n.add(ct)})}{let Y=(dt,Ot,yt,Ft,Bt,Q=1)=>{let ut=dt.getPoint(Ot),gt=dt.getTangent(Ot),Pt=new F().crossVectors(gt,new F(0,0,1)).normalize(),vt=new F().crossVectors(Pt,gt).normalize(),Qt=p(Ot),Gt=[];for(let ne=0;ne<=40;ne++){let he=ne/40*Math.PI*2,pe=Math.cos(he)*Qt[0]*yt*Q,k=Math.sin(he)*Qt[1]*yt*Q;Gt.push([ut.x+vt.x*pe+Pt.x*k,ut.y+vt.y*pe+Pt.y*k,ut.z+vt.z*pe+Pt.z*k])}return Tt(Gt,Ft,Bt,!0)},rt=at("#2a2a2e",{p:{roughness:.6}});for(let dt of[1,-1]){let Ot=[[.44,1.07,-.02],[.68,1.03,-.01],[.88,.72,.03],[1,.28,.1],[1.05,.02,.14]].map(Ft=>[Ft[0]*dt,Ft[1],Ft[2]]),yt=new Ci(Ot.map(Ft=>new F(...Ft)),!1,"centripetal");n.add(Y(yt,.2,1.012,.0075,u),Y(yt,.226,1.012,.0035,rt),Y(yt,.855,1.03,.011,y),Y(yt,.9,1.03,.0035,rt),Y(yt,.99,1.03,.011,y));for(let Ft of[.86,1]){let Bt=c.userData.at(Ft,dt*Math.PI*.5,.012),Q=new W(new Ye(.016,.0065,8,16),m);Q.position.set(Bt.x,Bt.y-.2,Bt.z),Q.rotation.y=Math.PI/2,n.add(Q)}}let z=S.attributes.normal,K=S.attributes.position;for(let dt of[3,M-3]){let yt=dt*(g+1)+4,Ft=new F(K.getX(yt),K.getY(yt),K.getZ(yt)),Bt=new F(z.getX(yt),z.getY(yt),z.getZ(yt)),Q=new W(new re(.02,.02,.011,16),m);Q.position.copy(Ft).addScaledVector(Bt,.007),Q.quaternion.setFromUnitVectors(new F(0,1,0),Bt),n.add(Q);let ut=new W(new re(.02,.02,.011,16),m);ut.position.copy(Ft).addScaledVector(Bt,-.007),ut.quaternion.copy(Q.quaternion),n.add(ut)}{let dt=[];for(let Ot=4;Ot<=M-4;Ot+=2){let yt=.16+(Math.PI*2-.32)*Ot/M,Ft=Math.pow(Math.max(0,Math.cos(yt)),3)*(yt<Math.PI/2||yt>Math.PI*1.5?1:0),Bt=Math.PI*.8,Q=.075+.05*Ft,ut=.11+.075*Ft,gt=.31+Q*(1-Math.cos(Bt)),Pt=.26+Q*.85*(1-Math.cos(Bt)),vt=vi(gt*1.005,Pt*1.005,yt,2.1,-.035);dt.push([vt[0],1.31+ut*Math.sin(Bt)+.004,vt[1]])}n.add(Tt(dt,.0035,rt))}let lt=new W(new Ye(.03,.009,10,20),m);lt.position.set(0,1.1,P(1.17,.004).z+.05),n.add(lt);let ht=[];for(let dt=.16;dt<=1.3;dt+=.07){let Ot=c.userData.at(dt,Math.PI,.004);ht.push([Ot.x,Ot.y,Ot.z])}n.add(Tt(ht,.0065,u),Tt(ht.map(dt=>[dt[0]+.012,dt[1],dt[2]-.002]),.0032,rt),Tt(ht.map(dt=>[dt[0]-.012,dt[1],dt[2]-.002]),.0032,rt));for(let dt of[1,-1]){let Ot=[];for(let yt=.18;yt<=1.05;yt+=.07){let Ft=c.userData.at(yt,dt*Math.PI*.8,.004);Ot.push([Ft.x,Ft.y,Ft.z])}n.add(Tt(Ot,.0055,u))}let ct=Tt([[-.07,1.3,-.24],[-.06,1.37,-.27],[.06,1.37,-.27],[.07,1.3,-.24]],.012,at("#17171a",{p:{roughness:.5}}));n.add(ct)}{let Y=[];for(let K=0;K<=80;K++){let lt=c.userData.at(1.1,K/80*Math.PI*2,.004);Y.push([lt.x,lt.y,lt.z])}n.add(Tt(Y,.0065,u,!0));let rt=[];for(let K=0;K<=80;K++){let lt=c.userData.at(1.12,K/80*Math.PI*2,.004);rt.push([lt.x,lt.y,lt.z])}n.add(Tt(rt,.0035,at("#2a2a2e",{p:{roughness:.6}}),!0));for(let K of[1,-1]){let lt=[];for(let ht=.2;ht<=1.28;ht+=.06){let ct=P(ht,.006);lt.push([K*.075,ct.y,ct.z+.006])}n.add(Tt(lt,.0035,at("#2a2a2e",{p:{roughness:.6}})))}let z=gn(new W(new en(.12,.05),at("#ececf0",{p:{roughness:.8}})),0,1.27,-.17);z.rotation.y=Math.PI,n.add(z)}n.userData.pad=1,n.position.y=-.55,n.scale.set(.82,1.15,.85);let Z=new xe;return Z.add(n),Z}function ve(n,t,e,i=.006){let s=n.userData.at(t,e,i);return[s.x,s.y,s.z]}function Sc(n,t,e,i){let s=[];for(let r=0;r<=i;r++){let a=r/i,o=1-a;s.push([o*o*n[0]+2*o*a*t[0]+a*a*e[0],o*o*n[1]+2*o*a*t[1]+a*a*e[1]])}return s}function xn(n,t,e,i,s=1,r=0){let a=n.getPoint(t),o=n.getTangent(t),l=new F().crossVectors(o,new F(0,0,1)).normalize(),c=new F().crossVectors(l,o).normalize(),h=e(t),d=Math.cos(i)*(h[0]*s+r),f=Math.sin(i)*(h[1]*s+r);return new F(a.x+c.x*d+l.x*f,a.y+c.y*d+l.y*f,a.z+c.z*d+l.z*f)}function Ec(n,t,e,i,s,r){let a=[];for(let o=0;o<=36;o++){let l=xn(n,t,e,o/36*Math.PI*2,i);a.push([l.x,l.y,l.z])}return Tt(a,s,r,!0)}function $s(n,t,e,i=.02,s=.012){let r=new W(new re(i,i,s,16),e);return r.position.set(t[0],t[1],t[2]),r.lookAt(t[0]*2,t[1],t[2]*2),r.rotateX(Math.PI/2),n.add(r),r}function Lp(n,t,e=.026){let i=at("#ffffff",{env:1,ei:2.4,p:{metalness:.05,roughness:.04,clearcoat:1,iridescence:1}}),s=new un(new Bs(e,0),i,t.length),r=new be;t.forEach((a,o)=>{r.position.set(a[0],a[1],a[2]),r.lookAt(a[0]*2,a[1]+.3,a[2]*2),r.rotateZ(o*1.7),r.updateMatrix(),s.setMatrixAt(o,r.matrix)}),n.add(s)}function Mc(n,t,e,i,s,r,a,o){let l=ii(o),c=pn(256,128,(f,u,m)=>{f.clearRect(0,0,u,m),f.fillStyle="rgba(235,240,250,.9)",f.beginPath(),f.moveTo(6,m*.5);for(let y=0;y<=24;y++)f.lineTo(6+(u-12)*y/24,m*.5-(10+l()*22)*(y%2?1:.6));for(let y=24;y>=0;y--)f.lineTo(6+(u-12)*y/24,m*.5+(10+l()*22)*(y%2?1:.6));f.closePath(),f.fill(),f.strokeStyle="rgba(255,255,255,.85)",f.lineWidth=1.5;for(let y=0;y<26;y++){let U=10+l()*(u-20);f.beginPath(),f.moveTo(U,m*.5-26),f.lineTo(U+(l()-.5)*4,m*.5+26),f.stroke()}f.globalCompositeOperation="destination-out",f.fillStyle="rgba(0,0,0,.45)";for(let y=0;y<14;y++)f.fillRect(10+l()*(u-20),m*.5-14+l()*28,1.2,1.2)});c.wrapS=c.wrapT=Gn;let h=new W(new en(s,r),new Ui({map:c,transparent:!0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1})),d=ve(t,e,i,.004);h.position.set(...d),h.lookAt(d[0]*2,d[1],d[2]*2),h.rotateZ(a),n.add(h)}function Fp(n){let t=new xe;yn=n.col;let e=at(n.col,{map:n.tex,bump:n.bump,bs:n.bs||.8,p:{roughness:n.rough||.85,side:Fe}});Ce.push(e);let i=at(n.col,{map:n.tex,p:{roughness:n.rough||.85,side:Fe}});Ce.push(i);let s=at(n.stitch||"#d9a441",{p:{roughness:.6}}),r=at(n.seam||"#c79a3a",{p:{roughness:.65}}),a=at("#101114",{p:{roughness:.5}}),o=at("#c9ccd1",{env:1,ei:1.4,p:{metalness:1,roughness:.28}}),l=at("#d8a64a",{env:1,ei:1.2,p:{metalness:1,roughness:.3}}),c=n.rise,h=(c-.08)/.86,d=T=>c-T*h,f=[[-.14,.5,.26],[.04,.66,.3],[.2,.67,.305],[d(.2),.61,.28],[c,.565,.26]],u=ni(f,-.14,c,200,52,0);t.add(new W(u,e));let m=ni([[c-.08,.565,.26],[c,.57,.263],[c+.06,.575,.265]],c-.08,c+.06,200,6,0,.008);t.add(new W(m,i));let y=T=>{let P=T<.55?T/.55:1,L=P*P*(3-2*P),A=.35+(n.kx-.35)*L,D=.29+(n.kz-.29)*L;if(T>.55){let O=(T-.55)/.45,N=O*O*(3-2*O);A=n.kx+(n.hx-n.kx)*N,D=n.kz+(n.hz-n.kz)*N}return[D,A]},U=[];for(let T of[1,-1]){let P=[[T*.3,.1,0],[T*.31,-.5,0],[T*(.32+n.sp*.4),-.85,0],[T*(.33+n.sp),-1.2,.01]],L=_s(P,y,40,70,0,1);t.add(new W(L,e));let A=L.userData.curve;U.push([T,A]);let D=T>0?-Math.PI/2:Math.PI/2,O=-D,N=[],V=[];for(let j=0;j<=26;j++){let Z=.04+j/26*.93,Y=xn(A,Z,y,D,1.004),rt=xn(A,Z,y,O,1.004);N.push([Y.x,Y.y,Y.z]),V.push([rt.x,rt.y,rt.z])}t.add(Tt(N,.007,r),Tt(V,.006,r));let G=n.flare?[]:null;if(t.add(Ec(A,.965,y,1.006,.007,r),Ec(A,.945,y,1.006,.004,s)),n.cargo){let j=T>0?-Math.PI/2:Math.PI/2,Z=xn(A,.36,y,j,1,.05),Y=at(n.col,{map:n.tex,bump:n.bump,bs:.8,p:{roughness:n.rough||.85}});Ce.push(Y);let rt=fe(.4,.4,.11,.035,Y,.02);rt.rotation.y=T*Math.PI/2,rt.position.set(Z.x,Z.y,Z.z),t.add(rt);let z=fe(.42,.16,.13,.04,Y,.02);z.rotation.y=T*Math.PI/2,z.position.set(Z.x+T*.012,Z.y+.2,Z.z),t.add(z);let K=new W(new re(.03,.03,.02,16),l);K.rotation.z=Math.PI/2,K.position.set(Z.x+T*.075,Z.y+.17,Z.z),t.add(K);let lt=[[.22,.2],[.22,-.2],[-.22,-.2],[-.22,.2]],ht=[];[[-.2,.2],[-.2,-.2],[.2,-.2],[.2,.2]].forEach(Bt=>ht.push([Z.x+T*.058,Z.y+Bt[1],Z.z+Bt[0]])),t.add(Tt(ht,.005,s));let ct=Tt([[Z.x+T*.058,Z.y+.2,Z.z],[Z.x+T*.058,Z.y-.2,Z.z]],.006,r);t.add(ct);let dt=Ec(A,.9,y,1.02,.014,at(n.col,{map:n.tex,p:{roughness:.9}}));t.add(dt);let Ot=xn(A,.9,y,T>0?-Math.PI/2:Math.PI/2,1.04),yt=new W(new re(.022,.022,.05,12),a);yt.position.copy(Ot),t.add(yt);let Ft=[];for(let Bt=0;Bt<=16;Bt++){let Q=xn(A,.56,y,-Math.PI*.5+Bt/16*Math.PI+(T>0?0:Math.PI)*0,1.004);Ft.push([Q.x,Q.y,Q.z])}}}let p=at(n.col,{map:n.tex,p:{roughness:.9}});[.55,1,1.6,2,2.55,3.25,3.85,4.4,5.2,5.75].forEach(T=>{let P=u.userData.at(d(.01),T,.014),L=new W(new se(.06,.15,.026),p);L.position.set(P.x,d(.01),P.z),L.rotation.y=T,t.add(L)});let _=T=>u.userData.at(T,0,.006);t.add(Tt([[0,d(.02),_(d(.02)).z],[.045,d(.28),_(d(.28)).z],[.05,d(.55),_(d(.55)).z],[0,d(.7),_(d(.7)).z]].map(T=>[T[0],T[1],T[2]]),.006,r));let x=[];for(let T=d(.06);T>=d(.64);T-=.03)x.push(T);let v=new un(new se(.03,.007,.01),o,x.length),b=new be;x.forEach((T,P)=>{let L=_(T);b.position.set(0,T,L.z+.005),b.updateMatrix(),v.setMatrixAt(P,b.matrix)}),t.add(v);let M=new W(new re(.042,.042,.026,22),l);M.rotation.x=Math.PI/2,M.position.set(0,c+.005,_(c).z+.016),t.add(M);let g=[];for(let T of[1,-1]){let P=Sc([.9,d(.03)],[.5,d(.6)],[1.25,d(.3)],18).map(([N,V])=>ve(u,V,T*N,.006));t.add(Tt(P,.0075,s));let L=Sc([.9,d(.07)],[.52,d(.6)],[1.22,d(.33)],18).map(([N,V])=>ve(u,V,T*N,.006));t.add(Tt(L,.004,r)),[P[0],P[18]].forEach(N=>$s(t,N,l,.017,.012)),n.gems&&P.forEach((N,V)=>{V%2===0&&g.push([N[0],N[1]-.02,N[2]+.004])});let A=Math.PI+T*.2,D=[[A,d(.28)],[A+T*.45,d(.26)],[A+T*.42,d(.62)],[A+T*.22,d(.78)],[A+T*.02,d(.62)],[A,d(.28)]].map(N=>ve(u,N[1],N[0],.006));t.add(Tt(D,.0085,s));let O=[[A,d(.34)],[A+T*.41,d(.32)],[A+T*.38,d(.6)],[A+T*.22,d(.72)],[A+T*.06,d(.6)],[A,d(.34)]].map(N=>ve(u,N[1],N[0],.006));if(t.add(Tt(O,.0045,r)),[D[0],D[1]].forEach(N=>$s(t,N,l,.014,.012)),n.gems){let N=[];for(let V=0;V<7;V++)for(let G=0;G<5;G++){let j=V/6,Z=G/4,Y=A+T*(.1+j*.28),rt=d(.38)-Z*.27+Math.abs(j-.5)*.18*(Z<.2?0:1);rt>d(.72)+Math.abs(j-.5)*.5&&N.push(ve(u,rt,Y,.012))}g.push(...N)}}let S=Sc([Math.PI-.9,d(.06)],[Math.PI,d(.3)],[Math.PI+.9,d(.06)],20).map(([T,P])=>ve(u,P,T,.006));t.add(Tt(S,.007,r));let C=[];for(let T=d(.04);T>=.2;T-=.08)C.push(ve(u,T,Math.PI,.006));if(t.add(Tt(C,.006,r)),g.length&&Lp(t,g,.022),n.gems){let T=[];for(let[P,L]of U)for(let A=0;A<10;A++){let D=xn(L,.945,y,A/10*Math.PI*2,1.02);T.push([D.x,D.y,D.z])}Lp(t,T,.02)}if(n.belt){let T=at("#2a2a2e",{p:{roughness:.5}}),P=[];for(let A=0;A<=60;A++){let D=A/60*Math.PI*2,O=u.userData.at(d(.01),D,.03);P.push([O.x,O.y,O.z])}let L=Tt(P,.028,T,!0);L.scale.y=2.6,L.position.y=-d(.01)*1.6,t.add(L)}t.scale.set(n.sx||.6,1,n.sz||.85);let E=new xe;return E.add(t),E}function h_(n){let t=Ge(n,/flare/),e=Ge(n,/boot/),i=Ge(n,/rhinestone/),s=i?"#7a9fd0":"#4d74ad",r=Ki(s,2);return Fp({col:s,tex:r,bump:Ki("#888",2),rise:i?.5:.62,kx:t?.22:.2,kz:.2,hx:t?.4:e?.29:.19,hz:t?.32:e?.24:.18,sp:t?.1:e?.04:-.02,gems:i,flare:t})}function d_(n){let t=Ge(n,/wash|loose/),e=Ge(n,/straight/),i=t?"#8a9174":"#6b7358",s=Xn(i,.2,3);return Fp({col:i,tex:s,bump:Xn("#888",.5,4),bs:.6,rough:.9,rise:.66,kx:e?.23:.33,kz:.25,hx:e?.21:.33,hz:e?.2:.28,sp:e?-.01:.03,cargo:!0,stitch:"#a8a68a",seam:"#7f8566"})}function u_(n){let t=new xe,e=Ge(n,/distress/),i=Ge(n,/set/),s=Ge(n,/punk/),r=s?"#2b3039":e?"#7396c8":"#4d73ad";yn=r;let a=Ki(r,2),o=at(r,{map:a,bump:Ki("#888",2),bs:.8,p:{roughness:.86,side:Fe}});Ce.push(o);let l=at(s?"#9aa0ad":"#d9a441",{p:{roughness:.6}}),c=at(s?"#7a808c":"#c79a3a",{p:{roughness:.65}}),h=at("#c9ccd1",{env:1,ei:1.5,p:{metalness:1,roughness:.25}}),d=at("#101114",{p:{roughness:.5}}),f=at(s?"#c9ccd1":"#d8a64a",{env:1,ei:1.2,p:{metalness:1,roughness:.3}}),u=.6,m=-.3,U=ni([[m,.8,.56],[-.18,.73,.5],[0,.66,.42],[.18,.6,.35],[.36,.55,.31],[u,.5,.265]],m,u,220,52,0);t.add(new W(U,o));let p=ni([[u-.1,.5,.265],[u,.505,.268],[u+.07,.51,.27]],u-.1,u+.07,200,6,0,.008);t.add(new W(p,o)),[.55,1,1.6,2,2.55,3.25,3.85,4.4,5.2,5.75].forEach(A=>{let D=U.userData.at(u-.06,A,.014),O=new W(new se(.05,.14,.022),o);O.position.set(D.x,u-.06,D.z),O.rotation.y=A,t.add(O)});let _=A=>U.userData.at(A,0,.006),x=new W(new re(.04,.04,.026,22),f);x.rotation.x=Math.PI/2,x.position.set(0,u+.01,_(u).z+.016),t.add(x);let v=s?m+.04:u-.5,b=[];for(let A=u-.06;A>=v;A-=.03)b.push(A);let M=new un(new se(.03,.007,.01),h,b.length),g=new be;b.forEach((A,D)=>{let O=_(A);g.position.set(0,A,O.z+.005),g.updateMatrix(),M.setMatrixAt(D,g.matrix)}),t.add(M);let S=_(u-.1),C=gn(new W(new se(.045,.08,.012),h),0,u-.15,S.z+.02);t.add(C);let E=[];for(let A=u-.02;A>=v;A-=.08)E.push([.04,A,_(A).z+.004]);t.add(Tt(E,.005,c),Tt(E.map(A=>[-A[0],A[1],A[2]]),.005,c));for(let A of[1,-1]){let D=Sc([.85,u-.03],[.45,u-.5],[1.15,u-.28],18).map(([G,j])=>ve(U,j,A*G,.006));t.add(Tt(D,.0075,l)),$s(t,D[0],f,.016,.012),$s(t,D[18],f,.016,.012);let O=Math.PI+A*.22,N=[[O,u-.25],[O+A*.42,u-.24],[O+A*.4,u-.6],[O+A*.2,u-.75],[O,u-.6],[O,u-.25]].map(G=>ve(U,G[1],G[0],.006));t.add(Tt(N,.008,l));let V=[];for(let G=u-.03;G>=m+.05;G-=.1)V.push(ve(U,G,A*Math.PI/2,.005));t.add(Tt(V,.006,c))}let T=[],P=[];for(let A=0;A<=80;A++)T.push(ve(U,m+.045,A/80*Math.PI*2,.006)),P.push(ve(U,m+.075,A/80*Math.PI*2,.006));if(t.add(Tt(T,.006,c,!0),Tt(P,.0035,l,!0)),s){let A=new un(new Ta(.026,.075,10),h,56),D=new be;for(let N=0;N<56;N++){let V=ve(U,m+.12,N/56*Math.PI*2,.015);D.position.set(V[0],V[1],V[2]),D.lookAt(V[0]*2,V[1],V[2]*2),D.rotateX(Math.PI/2),D.updateMatrix(),A.setMatrixAt(N,D.matrix)}t.add(A);let O=[];for(let N=0;N<=30;N++){let V=.7+N/30*1,G=u-.1-.12*Math.sin(N/30*Math.PI);O.push(ve(U,G,V,.03))}for(let N=0;N<O.length;N++){let V=new W(new Ye(.016,.0045,6,12),h);V.position.set(...O[N]),V.lookAt(O[N][0]*2,O[N][1],O[N][2]*2),V.rotateZ(N%2?0:Math.PI/2),t.add(V)}for(let N=0;N<3;N++){let V=ve(U,-.1-.1*N,-.35,.012),G=new W(new Ye(.03,.005,6,14,Math.PI*1.5),h);G.position.set(...V),G.lookAt(V[0]*2,V[1],V[2]*2),G.rotateZ(N*1.1),t.add(G)}}if(e){let A=ii(19),D=at("#eef3fb",{p:{roughness:1}}),O=140,N=new un(new se(.012,.1,.004),D,O),V=new be;for(let G=0;G<O;G++){let j=G/O*Math.PI*2,Z=ve(U,m+.005,j,.002),Y=.05+A()*.1;V.position.set(Z[0],Z[1]-Y*.3,Z[2]),V.lookAt(Z[0]*2,Z[1]-Y*.3,Z[2]*2),V.rotateX((A()-.5)*.5),V.rotateZ((A()-.5)*.6),V.scale.set(1,Y/.1,1),V.updateMatrix(),N.setMatrixAt(G,V.matrix)}t.add(N),Mc(t,U,.05,.4,.5,.24,.12,3),Mc(t,U,-.15,-.7,.44,.2,-.25,5),Mc(t,U,.2,Math.PI+.5,.4,.2,.2,7),Mc(t,U,-.1,Math.PI-.5,.46,.2,-.1,9)}if(i){let A=at("#cdd9ea",{map:Ki("#6f93c6",2),p:{roughness:.86,side:Fe}});Ce.push(A);let D=ni([[.7,.47,.24],[.87,.5,.26],[1.07,.45,.24],[1.22,.38,.21]],.7,1.22,160,30,0),O=new W(D,A);t.add(O);for(let V of[1,-1]){let G=Tt([[V*.2,1.22,.14],[V*.16,1.42,.1],[V*.14,1.52,-.04]],.035,A);t.add(G);let j=Tt([[V*.2,1.22,-.14],[V*.16,1.42,-.1],[V*.14,1.52,-.04]],.035,A);t.add(j)}for(let V=0;V<4;V++){let G=.8+V*.12,j=D.userData.at(G,0,.008),Z=new W(new re(.03,.03,.02,16),f);Z.rotation.x=Math.PI/2,Z.position.set(0,G,j.z+.008),t.add(Z)}let N=[];for(let V=0;V<=60;V++)N.push([D.userData.at(.71,V/60*Math.PI*2,.008).x,.71,D.userData.at(.71,V/60*Math.PI*2,.008).z]);t.add(Tt(N,.007,c,!0));for(let V of[1,-1])t.add(Tt([[V*.026,.72,D.userData.at(.72,0,.008).z],[V*.026,1.2,D.userData.at(1.2,0,.008).z]],.005,l))}t.scale.set(.8,1,.9);let L=new xe;return L.add(t),L}function ro(n,t,e,i,s,r,a){let o=ii(r),l=new un(new Ea(i*.55,e,3,6),at("#ffffff",{p:{roughness:1,sheen:.35,sheenColor:new Xt("#c9b89a"),emissive:new Xt("#1c1812")}}),a),c=new be,h=new Xt;for(let d=0;d<a;d++){let f=t(o);c.position.set(f.pos[0],f.pos[1],f.pos[2]),c.lookAt(f.pos[0]+f.dir[0]+(o()-.5)*.6,f.pos[1]+f.dir[1]+(o()-.5)*.6,f.pos[2]+f.dir[2]+(o()-.5)*.6),c.rotateX(Math.PI/2);let u=.7+o()*.6;c.scale.set(u,.8+o()*.5,u),c.updateMatrix(),l.setMatrixAt(d,c.matrix),h.set(s[Math.floor(o()*s.length)]),l.setColorAt(d,h)}return l.instanceMatrix.needsUpdate=!0,n.add(l),l}function Dp(n){let t=new xe;yn=n.col;let e=at(n.col,{map:n.tex,bump:n.bump,bs:n.bs||1.2,env:1,ei:.4,p:{roughness:n.rough,clearcoat:n.clear||0,clearcoatRoughness:.4,side:mi}});Ce.push(e);let i=at("#d9cdbd",{p:{roughness:.9,side:Oe}});n.lining&&i.color.set(n.lining);let s=at(n.seam||"#15110f",{p:{roughness:.7}}),r=at("#d4d8df",{env:1,ei:1.4,p:{metalness:1,roughness:.22}}),a=at("#0a0a0b",{p:{roughness:.5}}),l=ni([[.12,.645,.385],[.42,.7,.415],[.78,.735,.43],[1.06,.72,.41],[1.2,.62,.345],[1.28,.46,.28],[1.33,.3,.245]],.12,1.33,200,64,-.02);t.add(new W(l,e),new W(l,i));let c=ni([[0,.645,.385],[.07,.655,.39],[.15,.665,.395]],0,.15,160,10,-.02,.012),h=at(n.band||n.col,{map:n.bandTex||n.tex,bump:n.bump,bs:1,p:{roughness:n.rough}});Ce.push(h),t.add(new W(c,h),new W(c,i));let d=M=>[.225-.07*M,.235-.06*M],f=[];for(let M of[1,-1]){let g=[[.44,1.07,-.02],[.68,1.03,-.01],[.88,.72,.03],[1,.28,.1],[1.05,.02,.14]].map(L=>[L[0]*M,L[1],L[2]]),S=_s(g,d,40,70,0,.9);t.add(new W(S,e),new W(S,i));let C=_s(g,L=>[d(L)[0]+.012,d(L)[1]+.012],40,14,.86,1,1);t.add(new W(C,h),new W(C,i)),f.push(S.userData.curve);let E=[];for(let L=0;L<=24;L++){let A=.05+L/24*.82,D=xn(S.userData.curve,A,d,Math.PI/2,1.006);E.push([D.x,D.y,D.z])}if(t.add(Tt(E,.006,s)),n.fur){let L=S.userData.curve;ro(t,A=>{let D=.9+A()*.09,O=A()*Math.PI*2,N=xn(L,D,d,O,1.12),V=xn(L,D,d,O,1).sub(L.getPoint(D)).normalize();return{pos:[N.x,N.y,N.z],dir:[V.x*.12,V.y*.12-.03,V.z*.12]}},.1,.03,n.fur,31+M,700)}let T=S.userData.curve.getPoint(.935),P=gn(new W(new re(.03,.03,.022,20),r),T.x,T.y,T.z+.19);P.rotation.x=Math.PI/2,t.add(P)}let u=(M,g=.004)=>l.userData.at(Math.min(Math.max(M,.12),1.33),0,g),m=[];for(let M=.14;M<=1.28;M+=.014)m.push(M);let y=new un(new se(.034,.007,.012),r,m.length),U=new be;m.forEach((M,g)=>{let S=u(M);U.position.set((g%2?1:-1)*.007,S.y,S.z+.012),U.updateMatrix(),y.setMatrixAt(g,U.matrix)}),t.add(y);let p=M=>m.filter((g,S)=>S%4===0).map(g=>{let S=u(g);return[M*.034,S.y,S.z+.004]});t.add(Tt(p(1),.018,a),Tt(p(-1),.018,a));let _=u(1.26);t.add(gn(new W(new se(.06,.07,.025),r),0,1.24,_.z+.022),gn(new W(new se(.05,.1,.012),r),0,1.15,_.z+.038));let x=u(.14);t.add(gn(new W(new se(.05,.03,.02),r),0,.16,x.z+.02));for(let M of[1,-1]){let g=[];for(let C=.16;C<=1.2;C+=.08)g.push(ve(l,C,M*Math.PI/2,.003));if(t.add(Tt(g,.007,s)),n.flap){let C=at(n.col,{map:n.tex,bump:n.bump,bs:1,p:{roughness:n.rough}});Ce.push(C);let E=ve(l,.55,M*.95,.015),T=fe(.3,.1,.03,.015,C,.012);T.position.set(...E),T.lookAt(E[0]*2,E[1],E[2]*2),T.rotateZ(M*.04),t.add(T);let P=[];for(let O=0;O<=10;O++)P.push(ve(l,.48+Math.sin(O/10*Math.PI)*-0,M*(.8+O*.03),.012));let L=ve(l,.49,M*.95,.02),A=[];for(let O=0;O<=8;O++){let N=M*(.8+O*.035);A.push(ve(l,.5,N,.01))}let D=new W(new re(.016,.016,.01,14),r);D.position.set(...ve(l,.52,M*.95,.034)),D.lookAt(D.position.x*2,D.position.y,D.position.z*2),D.rotateX(Math.PI/2),t.add(D)}else{let C=[];for(let E=0;E<=8;E++)C.push(ve(l,.64-E*.036,M*(.86+E*.028),.004));t.add(Tt(C,.011,a))}let S=[];for(let C=0;C<=10;C++)S.push(ve(l,1.1,M*(.28+C*.19),.004));t.add(Tt(S,.005,s))}let v=[];for(let M=.16;M<=1.3;M+=.07)v.push(ve(l,M,Math.PI,.004));if(t.add(Tt(v,.0065,s)),n.fur){let M=n.fur;ro(t,C=>{let E=C()*Math.PI*2,T=C(),P=.34+T*.2,L=.28+T*.16,A=vi(P,L,E,2.1,-.03),D=1.31+T*.22*Math.sin(C()*1.5)+.02,O=Math.pow(Math.max(0,Math.cos(E)),6)*.1;return{pos:[A[0],D,A[1]+(Math.cos(E)>.6?-0:0)],dir:[A[0]*.5,.18+T*.14,A[1]*.5]}},.2,.06,M,17,3600);let g=ni([[1.28,.34,.29],[1.34,.46,.33],[1.4,.4,.3]],1.28,1.4,80,8,-.03),S=at(M[0],{p:{roughness:1}});t.add(new W(g,S)),ro(t,C=>{let E=.18+C()*1.12,T=C()>.5?1:-1,P=u(E,.01);return{pos:[T*(.07+C()*.06),P.y,P.z+.01],dir:[T*.02,0,.12]}},.12,.03,M,23,0)}else if(n.hood){let M=at(n.col,{map:n.tex,bump:n.bump,bs:1,env:1,ei:.4,p:{roughness:n.rough,clearcoat:n.clear||0,side:Fe}});Ce.push(M);let g=1.15,S=new Dn(1,64,40,Math.PI/2+g,Math.PI*2-g*2,0,Math.PI*.78),C=[0,1.22,-.3],E=[.4,.3,.3],T=P=>(P.scale.set(...E),P.position.set(...C),P.rotation.x=-.95,P);t.add(T(new W(S,M))),t.add(T(new W(S,at("#2a2018",{p:{roughness:.9,side:Oe}}))));for(let P of[1,-1]){let L=Math.PI/2+P*g,A=[];for(let V=0;V<=40;V++){let G=V/40*Math.PI*.78;A.push(new F(-Math.cos(L)*Math.sin(G),Math.cos(G),Math.sin(L)*Math.sin(G)))}let D=new xe;D.add(Tt(A.map(V=>[V.x,V.y,V.z]),.035,h)),T(D),t.add(D);let O=[[P*.1,1.3,.3],[P*.1,1.15,.34],[P*.11,.96,.36]];t.add(Tt(O,.008,a));let N=new W(new re(.018,.018,.07,12),r);N.position.set(P*.11,.93,.36),t.add(N)}}else{let M=at(n.col,{map:n.tex,bump:n.bump,bs:1,p:{roughness:n.rough,side:Fe}});Ce.push(M);let g=[],S=[],C=[],E=70,T=6;for(let L=0;L<=E;L++){let A=.16+(Math.PI*2-.32)*L/E,D=Math.pow(Math.max(0,Math.cos(A)),3);for(let O=0;O<=T;O++){let N=O/T,V=N*Math.PI*.92,G=.075+.05*D,j=.11+.075*D,Z=.31+G*(1-Math.cos(V)),Y=.26+G*.85*(1-Math.cos(V)),rt=1.31+j*Math.sin(V),z=vi(Z,Y,A,2.1,-.035);g.push(z[0],rt,z[1]),S.push(L/E*3,N)}}for(let L=0;L<E;L++)for(let A=0;A<T;A++){let D=L*(T+1)+A;C.push(D,D+1,D+T+1,D+1,D+T+2,D+T+1)}let P=new qe;P.setAttribute("position",new Kt(g,3)),P.setAttribute("uv",new Kt(S,2)),P.setIndex(C),P.computeVertexNormals(),t.add(new W(P,M))}if(n.straps)for(let M of[1,-1]){let g=[];for(let C=0;C<=14;C++){let E=M*(Math.PI*.58+C/14*.5*Math.PI*.55),T=vi(.666+.026,.396+.026,E,2.3,-.02);g.push([T[0],.075,T[1]])}let S=Tt(g,.03,h);S.scale.set(1,1.55,1),S.position.y-=.04,t.add(S)}t.userData.pad=1,t.position.y=-.55,t.scale.set(.82,1.15,.85);let b=new xe;return b.add(t),b}function f_(n){if(Ge(n,/spine/))return c_();let t=Ge(n,/fur|collar/),e=Ge(n,/hood/);if(t){let s="#c9ad88";return Dp({col:s,tex:Xn(s,.18,3,5),bump:Xn("#777",.5,3),bs:.9,rough:.72,clear:0,fur:["#f4eadc","#efe2cf","#e6d5bd","#fbf4ea"],flap:!0,band:"#b89a74",lining:"#e8dccb"})}let i="#4a3326";return Dp({col:i,tex:Xn(i,.2,3,9),bump:Xn("#888",.45,3),bs:1.4,rough:.42,clear:.5,hood:!0,flap:!0,straps:!1,lining:"#2a2018"})}function so(n,t,e,i,s=10){let r=[];return[[n/2-e,t/2-e,0],[-n/2+e,t/2-e,Math.PI/2],[-n/2+e,-t/2+e,Math.PI],[n/2-e,-t/2+e,Math.PI*1.5]].forEach(([o,l,c])=>{for(let h=0;h<=s;h++){let d=c+h/s*Math.PI/2;r.push([o+Math.cos(d)*e,l+Math.sin(d)*e,i])}}),r.push(r[0]),r}function Np(n,t,e,i,s,r,a){n.save(),n.beginPath(),n.rect(t,e,i,s),n.clip(),n.fillStyle=r,n.fillRect(t,e,i,s),n.strokeStyle=a,n.lineWidth=1.4;for(let o=0;o<s/14+1;o++)for(let l=0;l<i/14+1;l++){let c=t+l*14+o%2*7,h=e+o*12;n.beginPath(),n.arc(c,h,5,0,7),n.stroke(),n.beginPath(),n.moveTo(c-7,h),n.quadraticCurveTo(c,h-9,c+7,h),n.stroke()}n.restore()}function Sd(n){let t=new xe;yn=n.col;let e=512,i=256,s=pn(e,i,p=>{p.fillStyle=n.col,p.fillRect(0,0,e,i),n.paint&&n.paint(p,e,i),n.neck==="v"&&(p.fillStyle=n.trim||"#e9b7c9",p.beginPath(),p.moveTo(-8,0),p.lineTo(26,0),p.lineTo(0,i*.4),p.lineTo(-8,i*.4),p.closePath(),p.fill(),p.beginPath(),p.moveTo(e+8,0),p.lineTo(e-26,0),p.lineTo(e,i*.4),p.lineTo(e+8,i*.4),p.closePath(),p.fill()),p.fillStyle="rgba(0,0,0,.18)",p.fillRect(0,i-14,e,14)});s.repeat.set(1,1);let r=pn(e,i,p=>{if(p.fillStyle="#fff",p.fillRect(0,0,e,i),p.fillStyle="#000",n.neck==="v"?(p.beginPath(),p.moveTo(-10,-2),p.lineTo(20,-2),p.lineTo(0,i*.36),p.lineTo(-10,i*.36),p.closePath(),p.fill(),p.beginPath(),p.moveTo(e+10,-2),p.lineTo(e-20,-2),p.lineTo(e,i*.36),p.lineTo(e+10,i*.36),p.closePath(),p.fill()):n.neck==="scoop"&&(p.beginPath(),p.ellipse(0,0,46,i*.26,0,0,7),p.fill(),p.beginPath(),p.ellipse(e,0,46,i*.26,0,0,7),p.fill()),n.scallop)for(let _=0;_<n.scallop;_++){let x=(_+.5)*e/n.scallop;p.beginPath(),p.moveTo(x-e/n.scallop/2,0),p.lineTo(x+e/n.scallop/2,0),p.lineTo(x+e/n.scallop/2,10),p.arc(x,10,e/n.scallop/2,0,Math.PI,!1),p.closePath(),p.fill()}});s.colorSpace=cn,r.colorSpace=Bn,s.wrapS=s.wrapT=r.wrapS=r.wrapT=Gn;let a=new fn({color:"#ffffff",map:s,alphaMap:r,alphaTest:.5,roughness:n.rough,sheen:n.sheen||0,sheenColor:new Xt("#ffffff"),side:Fe,bumpMap:n.bump,bumpScale:n.bs||1});a.userData.tint=1,Ce.push(a);let o=at(n.seam||"#00000030",{p:{roughness:.8}}),l=at("#20141a",{p:{roughness:.6}}),c=s.clone();c.wrapS=c.wrapT=us,c.repeat.set(1,.34),c.needsUpdate=!0;let h=new fn({color:"#ffffff",map:c,roughness:n.rough,sheen:n.sheen||0,sheenColor:new Xt("#ffffff"),side:Fe});h.userData.tint=1,Ce.push(h);let d=n.top||1.02,f=n.cami?[[0,.54,.33],[.22,.5,.3],[.45,.45,.27],[d*.66,.5,.3],[d*.88,.5,.29],[d,.46,.27]]:[[0,.56,.33],[.25,.59,.345],[.55,.56,.33],[d*.8,.5,.3],[d*.94,.42,.26],[d,.34,.22]],u=ni(f,0,d,200,56,0);t.add(new W(u,a));let m=ni([[0,f[0][1],f[0][2]],[.05,f[0][1]+.005,f[0][2]+.005],[.12,f[0][1]-0,f[0][2]]],0,.12,160,6,0,.008),y=new fn({color:n.hem||n.col,roughness:.85,side:Fe,sheen:.5});y.userData.tint=0,t.add(new W(m,y));for(let p of[1,-1]){let _=[];for(let x=.05;x<=d*.8;x+=.07)_.push(ve(u,x,p*Math.PI/2,.003));if(t.add(Tt(_,.005,o)),n.sleeve){let x=n.sleeve,v=[[p*.44,d*.83,0],[p*.62,d*.66,.02],[p*.78,d*.44,.07],[p*.9,d*.26,.1]],b=C=>{let E=.17-.05*C,T=C>.55?Math.pow((C-.55)/.45,1.6)*x.bell:0;return[E+T,E+T]},M=_s(v,b,40,60,0,1);t.add(new W(M,h));let g=M.userData.curve;t.add(Ec(g,.985,b,1.004,.006,at(n.trim||"#e9b7c9",{p:{roughness:.7}})));let S=[];for(let C=0;C<=20;C++){let E=xn(g,.04+C/20*.9,b,Math.PI/2,1.004);S.push([E.x,E.y,E.z])}t.add(Tt(S,.004,o))}if(n.straps){let x=ve(u,d-.1,p*.62,.004),v=ve(u,d-.1,p*(Math.PI-.62),.004),b=[p*.17,d+.28,-.02];t.add(Tt([x,[x[0]*.97,d+.06,x[2]*.95],b],.011,h)),t.add(Tt([v,[v[0]*.97,d+.06,v[2]*.95],b],.011,h))}}if(n.neck==="v"||n.neck==="scoop"){let p=[];for(let _=0;_<=40;_++)p.push(ve(u,d-.004,_/40*Math.PI*2,.004));t.add(Tt(p,.006,at(n.trim||"#e9b7c9",{p:{roughness:.7}}),!0))}if(n.bow){let p=at(n.bowCol||"#f3c6d6",{p:{roughness:.45,sheen:1}}),_=ve(u,d*.74,0,.02);for(let v of[1,-1]){let b=new W(new Dn(.07,16,12),p);b.scale.set(1.5,.8,.5),b.position.set(v*.07,_[1],_[2]+.02),b.rotation.z=v*.4,t.add(b)}let x=new W(new Dn(.036,12,10),p);x.position.set(0,_[1],_[2]+.03),t.add(x);for(let v of[1,-1])t.add(Tt([[v*.01,_[1]-.02,_[2]+.03],[v*.05,_[1]-.12,_[2]+.03],[v*.08,_[1]-.22,_[2]+.02]],.012,p))}if(n.studs){let p=at("#d8dbe2",{env:1,ei:1.3,p:{metalness:1,roughness:.3}});for(let _=0;_<10;_++){let x=ve(u,.1+Math.sin(_)*0,_/10*Math.PI*2,.012);$s(t,x,p,.014,.01)}}t.userData.pad=1,t.position.y=-.5,t.scale.set(n.sx||.95,1.05,.95);let U=new xe;return U.add(t),U}function p_(n){let t=Ge(n,/cami/),e=Ge(n,/bell/),i=Ge(n,/lace/);return Sd(t?{cami:1,col:"#f3c3d3",rough:.35,sheen:1,neck:"flat",scallop:26,straps:!0,sx:.8,bow:!0,top:.92,trim:"#fbe3ec",hem:"#f3c3d3",paint:(s,r,a)=>{Np(s,0,0,r,38,"#fbe3ec","#d79bb4"),s.fillStyle="rgba(255,255,255,.10)";for(let o=0;o<10;o++)s.fillRect(o*52,40,22,a)}}:e?{col:"#d9b6e8",rough:.8,sheen:.6,neck:"v",trim:"#f6dff7",sleeve:{bell:.15},top:1,hem:"#cda5de",paint:(s,r,a)=>{s.strokeStyle="rgba(255,255,255,.12)",s.lineWidth=2;for(let o=0;o<r;o+=6)s.beginPath(),s.moveTo(o,0),s.lineTo(o,a),s.stroke()}}:{col:"#f1e9dd",rough:.85,sheen:.3,neck:"scoop",sleeve:{bell:.08},top:1,trim:"#c9a98a",hem:"#e8d9c6",studs:!1,paint:(s,r,a)=>{let o=[["#f1e9dd","#c6b7a3"],["#ead4d8","#c9a3ad"],["#dfe6ef","#9fb3cc"],["#f6efe2","#d1c3a6"]];for(let l=0;l<2;l++)for(let c=0;c<4;c++){let h=o[(c+l)%4];Np(s,c*r/4,l*a/2,r/4+1,a/2+1,h[0],h[1])}s.strokeStyle="#8c7355",s.lineWidth=2;for(let l=0;l<=4;l++)s.beginPath(),s.moveTo(l*r/4,0),s.lineTo(l*r/4,a),s.stroke();s.beginPath(),s.moveTo(0,a/2),s.lineTo(r,a/2),s.stroke()}})}function Ed(n){let t=new xe;yn=n.col;let e=at(n.col,{map:n.tex,bump:n.bump,bs:n.bs||1,env:1,ei:.5,p:{roughness:n.rough,clearcoat:n.clear||0,clearcoatRoughness:.4}});Ce.push(e);let i=at(n.edge||"#1a120d",{p:{roughness:.55}}),s=at(n.stitch||"#d6c7a8",{p:{roughness:.7}}),r=at(n.metal||"#d8a64a",{env:1,ei:1.4,p:{metalness:1,roughness:.28}}),a=at("#0c0c0e",{p:{roughness:.5}}),{w:o,h:l,d:c}=n,h=n.bev||.07,d=c/2+h,f=l/2+h,u=fe(o,l,c,n.r,e,n.bev||.07);if(t.add(u),n.flap){let _=fe(o+.02,l*n.flap,.05,n.r*.9,e,.04);_.position.set(0,l/2-l*n.flap/2+.02,d+.02),t.add(_);let x=so(o-.1,l*n.flap-.08,n.r*.7,d+.07);if(t.add(Tt(x.map(b=>[b[0],b[1]+l/2-l*n.flap/2+.02,b[2]]),.0065,s)),n.lock==="turn"){let b=new W(new re(.09,.09,.03,28),r);b.rotation.x=Math.PI/2,b.position.set(0,l/2-l*n.flap+.02,d+.07),t.add(b);let M=new W(new re(.05,.05,.05,24),r);M.rotation.x=Math.PI/2,M.position.set(0,l/2-l*n.flap+.02,d+.1),t.add(M);let g=new W(new se(.2,.04,.025),r);g.position.set(0,l/2-l*n.flap+.02,d+.13),t.add(g)}else{let b=fe(.24,.1,.025,.02,at("#d4d8df",{env:1,ei:1.3,p:{metalness:1,roughness:.25}}),.01);b.position.set(0,l/2-l*n.flap+.03,d+.07),t.add(b);for(let M of[1,-1])$s(t,[M*.09,l/2-l*n.flap+.03,d+.09],r,.012,.012).rotation.x=0}}let m=so(o-.06,l-.06,n.r*.8,d+.02);t.add(Tt(m.map(_=>[_[0],_[1],_[2]]),.0055,s));let y=so(o-.06,l-.06,n.r*.8,-d-.02);t.add(Tt(y,.0055,s));let U=[];for(let _=0;_<=40;_++){let x=_/40*Math.PI*2}for(let _ of[c/2+.072,-c/2-.072])t.add(Tt(so(o+.02,l+.02,n.r,0).map(x=>[x[0],x[1],0]),1e-4,a));if(n.zip){let _=f+.005,x=[];for(let C=-o/2+.2;C<=o/2-.2;C+=.03)x.push(C);let v=new un(new se(.015,.012,.06),at("#d4d8df",{env:1,ei:1.3,p:{metalness:1,roughness:.3}}),x.length),b=new be;x.forEach((C,E)=>{b.position.set(C,_+.02,0),b.updateMatrix(),v.setMatrixAt(E,b.matrix)}),t.add(v);let M=fe(o-.34,.03,.12,.01,a,.01);M.position.set(0,_+.015,0),t.add(M);let g=fe(.07,.05,.07,.01,r,.01);g.position.set(o/2-.22,_+.04,0),t.add(g),t.add(Tt([[o/2-.22,_+.03,.02],[o/2-.14,_-.1,.06],[o/2-.16,_-.22,.06]],.012,a));let S=new W(new se(.05,.1,.015),r);S.position.set(o/2-.16,_-.28,.06),t.add(S)}if(n.pocket){let _=fe(o*.6,l*.42,.03,.05,e,.02);_.position.set(0,-l*.18,d+.03),t.add(_),t.add(Tt(so(o*.6-.08,l*.42-.06,.04,d+.06).map(x=>[x[0],x[1]-l*.18,x[2]]),.006,s));for(let x of[-1,1])$s(t,[x*(o*.3-.05),-l*.18+l*.21-.05,d+.07],r,.016,.014)}let p=n.handle;if(p==="under")for(let _ of[0]){let x=[[-o*.36,f-.02,0],[-o*.3,f+.2,0],[0,f+.3,0],[o*.3,f+.2,0],[o*.36,f-.02,0]],v=Tt(x,.04,e);v.scale.set(1,1,.55),t.add(v),[-1,1].forEach(b=>{let M=new W(new Ye(.045,.012,8,16),r);M.position.set(b*o*.36,f,0),M.rotation.y=Math.PI/2,t.add(M)})}else if(p==="cross"){let _=[];for(let M=0;M<=40;M++){let g=M/40,S=g*Math.PI;_.push([-o*.45+g*o*.9,f+Math.sin(S)*1.2,0])}let x=Tt(_,.03,e);x.scale.set(1,1,.5),t.add(x),[-1,1].forEach(M=>{let g=new W(new Ye(.04,.011,8,16),r);g.position.set(M*o*.45,f,0),g.rotation.y=Math.PI/2,t.add(g)});let v=fe(.14,.1,.03,.015,r,.01);v.position.set(0,f+1.15,0),t.add(v);let b=[];for(let M=0;M<5;M++){let g=.25+M*.04,S=g*Math.PI,C=new W(new re(.008,.008,.07,8),a);C.position.set(-o*.45+g*o*.9,f+Math.sin(S)*1.2,0),C.rotation.x=Math.PI/2,t.add(C)}}else if(p==="shoulder"){for(let x of[-1,1]){let v=[[x*o*.3,f,0],[x*o*.28,f+.35,0],[x*o*.16,f+.7,0],[0,f+.78,0]],b=Tt(v,.04,e);b.scale.set(1,1,.45),t.add(b)}let _=[[o*.36,l/2-.1,c/2+.03],[o*.42,l/2-.3,c/2+.04]]}if(n.tassel){let _=[o/2-.16,l/2-.28,.06],x=at("#c9ccd1",{env:1,p:{metalness:1,roughness:.3}})}if(n.label){let _=fe(.18,.07,.012,.01,at("#e8e4da",{p:{roughness:.8}}),.004);_.position.set(-o*.3,-l*.4,d+.02),t.add(_)}return t.userData.pad=1,t.rotation.x=-.05,t}function U_(n){let t=Ge(n,/croc/),e=Ge(n,/denim/);if(t){let s="#2d6b4a";return Ed({col:s,tex:Pp(s),bump:Pp("#888"),bs:1.8,rough:.35,clear:.7,w:1.15,h:.75,d:.34,r:.14,flap:.55,lock:"turn",handle:"cross",edge:"#0f2a1d",stitch:"#c9b98a",label:!0})}if(e){let s="#5a82b8";return Ed({col:s,tex:Ki(s,2),bump:Ki("#888",2),bs:.9,rough:.9,w:1.4,h:.95,d:.5,r:.22,bev:.1,zip:!0,handle:"shoulder",pocket:!0,stitch:"#d9a441",label:!0})}let i="#4a3426";return Ed({col:i,tex:Xn(i,.28,3,13),bump:Xn("#999",.6,3,21),bs:1.6,rough:.5,clear:.35,w:1.55,h:.72,d:.3,r:.2,flap:.5,handle:"under",edge:"#26180f",stitch:"#b9a07a",label:!1})}function Td(n){let t=new xe;yn=n.col;let e=at(n.col,{map:n.tex,bump:n.bump,bs:n.bs||.8,p:{roughness:n.rough||.85}});Ce.push(e);let i=at("#1b1b20",{p:{roughness:.6}}),s=at("#efe6d6",{p:{roughness:.9}}),r=at(n.stitch||"#d6c7a8",{p:{roughness:.7}}),a=at("#c9ccd1",{env:1,ei:1.3,p:{metalness:1,roughness:.3}}),o=[[0,-.78],[.2,-.74],[.33,-.5],[.35,-.1],[.34,.3],[.31,.62],[.22,.82],[0,.9],[-.22,.82],[-.31,.62],[-.34,.3],[-.35,-.1],[-.33,-.5],[-.2,-.74]],l=new fi;o.forEach((g,S)=>S?l.lineTo(g[0],-g[1]):l.moveTo(g[0],-g[1])),l.closePath();let c=new pi(l,{depth:.14,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:4,curveSegments:10});c.rotateX(-Math.PI/2);let h=new W(c,i);h.position.y=-.08,t.add(h);let d=[];o.forEach(g=>d.push([g[0]*1.07,.1,g[1]*1.02])),d.push(d[0]),t.add(Tt(d,.014,at("#e8e0d0",{p:{roughness:.7}}),!0));for(let g=0;g<20;g++){let S=-.6+g*.07,C=new W(new se(.64,.025,.03),i);C.position.set(0,-.1,S),t.add(C)}let f=new W(new se(.6,.12,.3),i);f.position.set(0,-.12,-.55),t.add(f);let u=g=>{let S=Math.sin(Math.min(1,g*1.15)*Math.PI*.5);return[.2+.1*(1-Math.abs(g-.35)*1.2)+0,.34*(1-.35*Math.pow(Math.max(0,g-.6)/.4,1.6))*(g>.95?.8:1)]},m=_s([[0,.15,-.74],[0,.2,-.25],[0,.18,.35],[0,.12,.84]],g=>[(.27-.08*Math.pow(g,2))*(g>.9?1-(g-.9)*3.5:1),(.38-.1*Math.pow(g,2.2))*(g>.9?1-(g-.9)*3.5:1)],40,60,0,1);t.add(new W(m,e));let y=new W(new Dn(1,28,18),e);y.scale.set(.3,.24,.2),y.position.set(0,.17,-.64),t.add(y);let U=new W(new Dn(1,28,18),e);U.scale.set(.27,.1,.2),U.position.set(0,.12,.78),t.add(U);let p=_s([[0,.2,-.38],[0,.6,-.38],[0,1.05,-.36],[0,n.h,-.34]],g=>[.3-.02*g,.33-.03*g],44,60,0,1);t.add(new W(p,e));let _=p.userData.curve,x=m.userData.curve,v=g=>[.3-.02*g,.33-.03*g],b=g=>[.27-.08*Math.pow(g,2),.38-.1*Math.pow(g,2.2)];t.add(Tt([[-.3,.18,.18],[-.15,.3,.2],[0,.34,.2],[.15,.3,.2],[.3,.18,.18]],.008,r));for(let g of[1,-1]){let S=[];for(let C=0;C<=20;C++){let E=xn(_,.02+C/20*.9,v,g>0?-Math.PI/2:Math.PI/2,1.006);S.push([E.x,E.y,E.z])}t.add(Tt(S,.007,r))}if(n.lace){let g=[];for(let E=0;E<6;E++){let T=.5+E*.17,P=xn(_,(T-.2)/(n.h-.2)*1,v,0,1.002);for(let L of[1,-1]){let A=new W(new Ye(.03,.009,8,14),a);A.position.set(L*.09,T,-.38+.3-0),g.push(A)}}let S=at("#f1ece2",{p:{roughness:.9}});for(let E=0;E<5;E++){let T=.5+E*.17,P=-.38+.33;t.add(Tt([[-.09,T,P],[0,T+.08,P+.012],[.09,T+.17,P]],.011,S),Tt([[.09,T,P],[0,T+.08,P+.012],[-.09,T+.17,P]],.011,S))}for(let E=0;E<6;E++){let T=.5+E*.17,P=-.38+.33;for(let L of[1,-1]){let A=new W(new Ye(.025,.008,8,14),a);A.position.set(L*.1,T,P),t.add(A)}}let C=fe(.34,.34,.03,.04,e,.02);C.position.set(0,1.05,-.38+.35),t.add(C)}if(n.strap){let g=fe(.62,.1,.05,.02,i,.01);g.position.set(0,.55,-.38+.3),t.add(g);let S=fe(.1,.14,.03,.01,a,.01);S.position.set(.18,.55,-.38+.34),t.add(S)}if(n.fur){let g=n.fur,S=ii(41);ro(t,C=>{let E=C()*Math.PI*2,T=n.h-.12-C()*.14,P=new F(Math.sin(E)*(.34+C()*.05),T,-.38+Math.cos(E)*(.3+C()*.05));return{pos:[P.x,P.y,P.z],dir:[Math.sin(E)*.1,.14,Math.cos(E)*.1]}},.13,.03,n.cuff||g,53,5e3),n.furBody&&ro(t,C=>{if(C()<.55){let A=.05+C()*.9,D=C()*Math.PI*2,O=xn(_,A,v,D,1.04),N=xn(_,A,v,D,1.2).sub(O);return{pos:[O.x,O.y,O.z],dir:[N.x,N.y-.05,N.z]}}let E=.08+C()*.85,T=C()*Math.PI*2,P=xn(x,E,b,T,1.04),L=xn(x,E,b,T,1.2).sub(P);return{pos:[P.x,P.y,P.z],dir:[L.x,L.y,L.z]}},.09,.02,n.bodyCols||g,59,Math.round(n.furBody*2.4))}t.userData.pad=1,t.rotation.y=Math.PI/2,t.position.y=-.5;let M=new xe;return M.add(t),M}function m_(n){let t=Ge(n,/leopard/),e=Ge(n,/snow/);if(t){let s="#d7b98a";return Td({col:s,tex:Cp(s,!0),bump:Xn("#999",.5,3),bs:1,rough:1,h:1.4,fur:["#f4eadb","#ead9bf","#fbf3e6"],furBody:6e3,bodyCols:["#d9b98a","#cfae7c","#e3c79c","#2b1a0e","#3a2212","#d9b98a"],lace:!0,stitch:"#8a6a45"})}if(e){let s="#3d424c";return Td({col:s,tex:Xn(s,.2,5,7),bump:Xn("#888",.5,5),bs:.7,rough:.6,h:1.25,fur:["#f1e9dc","#e7dcc9","#f8f2e8"],lace:!0,strap:!0,stitch:"#c9ccd1"})}let i="#cdbba2";return Td({col:i,tex:Cp(i,!1),bump:Xn("#999",.5,3),bs:1,rough:1,h:1.3,fur:["#e9ddc9","#dccdb5","#f3eadb"],furBody:6500,bodyCols:["#d9c8ae","#cdbba2","#e4d6bf"],stitch:"#8a735a"})}function g_(n){let t=new xe;yn="#3d6199";let e="#3a5f98",i=at(e,{map:Ki(e,3),bump:Ki("#888",3),bs:.8,p:{roughness:.85}});Ce.push(i);let s=at("#d4d8df",{env:1,ei:1.5,p:{metalness:1,roughness:.25}}),r=at("#e2c27a",{p:{roughness:.6}}),a=.82,o=.62,l=.24,c=(C,E)=>{let T=new fi;for(let L=0;L<=64;L++){let A=L/64*Math.PI*2;T[L?"lineTo":"moveTo"](Math.cos(A)*C,Math.sin(A)*E)}let P=new Pi;for(let L=0;L<=64;L++){let A=L/64*Math.PI*2;P[L?"lineTo":"moveTo"](Math.cos(A)*(C-.035),Math.sin(A)*(E-.035))}return T.holes.push(P),T},h=new pi(c(a,o),{depth:l,bevelEnabled:!1,curveSegments:64});h.rotateX(-Math.PI/2),h.translate(0,-l/2,0),t.add(new W(h,i));for(let C of[l/2-.02,-l/2+.02]){let E=[];for(let T=0;T<=80;T++){let P=T/80*Math.PI*2;E.push([Math.cos(P)*(a+.002),C,Math.sin(P)*(o+.002)])}t.add(Tt(E,.004,r,!0))}let d=(C,E)=>{let T=new fi;for(let P=0;P<10;P++){let L=P/10*Math.PI*2-Math.PI/2,A=P%2?E:C;T[P?"lineTo":"moveTo"](Math.cos(L)*A,Math.sin(L)*A)}return T.closePath(),T},f=new pi(d(.045,.02),{depth:.014,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2}),u=36,m=new un(f,s,u),y=new be;for(let C=0;C<u;C++){let E=.22+C/u*(Math.PI*2-.5)+0,T=Math.cos(E)*(a+.004),P=Math.sin(E)*(o+.004);y.position.set(T,0,P),y.lookAt(T*2,0,P*2*(a*a)/(o*o)*0+P*2),y.rotation.z+=0,y.updateMatrix(),m.setMatrixAt(C,y.matrix)}t.add(m);for(let C=0;C<5;C++){let E=Math.PI*.5+(C-2)*.12+0}let U=0,p=o+.01,_=new fi;_.moveTo(-.18,-.15),_.lineTo(.18,-.15),_.lineTo(.18,.15),_.lineTo(-.18,.15),_.closePath();let x=new Pi;x.moveTo(-.13,-.1),x.lineTo(.13,-.1),x.lineTo(.13,.1),x.lineTo(-.13,.1),x.closePath(),_.holes.push(x);let v=new pi(_,{depth:.04,bevelEnabled:!0,bevelSize:.012,bevelThickness:.01,bevelSegments:3}),b=new W(v,s);b.rotation.x=0,b.position.set(0,0,p),t.add(b);let M=new W(new re(.012,.012,.26,10),s);M.rotation.z=Math.PI/2,M.position.set(0,0,p+.02),t.add(M);let g=Math.PI/2;t.rotation.x=.55,t.rotation.y=-.5,t.userData.pad=1,t.rotation.set(.55,-.45,0);let S=new xe;return S.add(t),S}function x_(n){let t=new xe;yn="#c9ccd2";let e=at("#c9ccd2",{env:1,ei:.8,p:{metalness:.85,roughness:.28}});Ce.push(e);let i=at("#15161a",{env:1,ei:.5,p:{roughness:.35,metalness:.2}}),s=at("#e6e8ed",{env:1,ei:1.5,p:{metalness:1,roughness:.18}}),r=at("#1e1f24",{p:{roughness:.8}});Hr(t,fe(2,1.2,.62,.14,e,.07));let a=fe(1.88,1.08,.04,.12,at("#e7e9ee",{env:1,p:{metalness:.7,roughness:.2}}),.01);a.position.z=.34,t.add(a);let o=fe(.34,1,.05,.06,r,.02);o.position.set(.82,0,.37),t.add(o);for(let E=0;E<9;E++){let T=new W(new se(.3,.012,.02),at("#34353c",{p:{roughness:.7}}));T.position.set(.82,-.4+E*.1,.41),t.add(T)}let l=.1,c=-.06,h=(E,T,P,L)=>{let A=new W(new re(E,E,T,48),L);return A.rotation.x=Math.PI/2,A.position.set(l,c,P),t.add(A),A};h(.46,.05,.37,s),h(.4,.14,.44,at("#26282e",{env:1,p:{metalness:1,roughness:.3}}));let d=new un(new se(.018,.02,.1),at("#101114",{p:{roughness:.5}}),48),f=new be;for(let E=0;E<48;E++){let T=E/48*Math.PI*2;f.position.set(l+Math.cos(T)*.405,c+Math.sin(T)*.405,.46),f.rotation.set(0,0,T),f.updateMatrix(),d.setMatrixAt(E,f.matrix)}t.add(d),h(.34,.1,.53,i),h(.31,.04,.58,s);let u=(E,T,P,L)=>{let A=new W(new Wn(E,40),new fn({color:P,metalness:.3,roughness:.04,clearcoat:1,envMap:kr(),envMapIntensity:L}));A.position.set(l,c,T),t.add(A)};u(.26,.605,"#0b1230",1.8),u(.17,.612,"#1a2a6a",1.2),u(.08,.62,"#05060e",1);let m=new W(new Wn(.04,16),new wn({color:"#9fc0ff",transparent:!0,opacity:.55}));m.position.set(l-.1,c+.1,.624),t.add(m),t.add(gn(new W(new se(.46,.22,.03),at("#fff7e2",{p:{roughness:.2}})),-.65,.36,.365),gn(new W(new se(.5,.26,.02),s),-.65,.36,.36)),t.add(gn(new W(new se(.2,.14,.03),at("#10131a",{p:{roughness:.1,metalness:.4}})),-.2,.45,.36)),t.add(gn(new W(new Wn(.04,16),at("#d62b2b")),-.82,-.3,.37));for(let E=0;E<5;E++)t.add(gn(new W(new Wn(.014,8),i),-.45+E*.05,0,.365).rotateZ(0)&&gn(new W(new Wn(.014,8),i),-.7+E*.05,-.35,.365));let y=new W(new re(.14,.14,.09,28),s);y.position.set(.55,.67,0),t.add(y);let U=new W(new se(.015,.02,.1),i);U.position.set(.55,.72,0),t.add(U);let p=new W(new re(.095,.095,.1,24),s);p.position.set(.85,.68,0),t.add(p);let _=new W(new re(.065,.065,.04,24),at("#d62b2b",{p:{roughness:.4}}));_.position.set(.85,.74,0),t.add(_);let x=fe(.3,.09,.06,.03,r,.01);x.position.set(0,.68,0),t.add(x),t.add(gn(new W(new se(.26,.07,.015),at("#2a2c34",{p:{roughness:.6}})),-.65,-.5,.365));let v=new W(new Ye(.07,.018,8,16),s);v.position.set(-1.03,.3,0),v.rotation.y=Math.PI/2,t.add(v),t.add(Tt([[-1.03,.3,0],[-1.35,.1,.1],[-1.5,-.35,.1],[-1.3,-.7,.05],[-1.05,-.55,0]],.026,at("#e9609b",{p:{roughness:.6}})));let b=pn(256,160,(E,T,P)=>{let L=E.createLinearGradient(0,0,T,P);L.addColorStop(0,"#4dd2ff"),L.addColorStop(1,"#a85bff"),E.fillStyle=L,E.fillRect(0,0,T,P),E.fillStyle="rgba(255,255,255,.9)",E.font="bold 22px monospace",E.fillText("SD 128",12,28),E.fillText("2000",T-76,28),E.strokeStyle="rgba(255,255,255,.8)",E.lineWidth=2,E.strokeRect(70,50,116,70)}),M=new W(new en(1,.64),new wn({map:b}));M.position.set(-.3,.05,-.345),M.rotation.y=Math.PI,t.add(M);let g=fe(1.08,.72,.03,.05,i,.01);g.position.set(-.3,.05,-.34),t.add(g);let S=new W(new re(.2,.2,.05,32),s);S.rotation.x=Math.PI/2,S.position.set(.62,.12,-.36),t.add(S);for(let E=0;E<4;E++){let T=E*Math.PI/2,P=new W(new se(.02,.09,.02),i);P.position.set(.62+Math.cos(T)*.14,.12+Math.sin(T)*.14,-.39),P.rotation.z=T,t.add(P)}let C=new W(new re(.07,.07,.06,20),i);C.rotation.x=Math.PI/2,C.position.set(.62,.12,-.39),t.add(C);for(let E=0;E<3;E++){let T=new W(new re(.045,.045,.04,16),s);T.rotation.x=Math.PI/2,T.position.set(.4+E*.22,-.35,-.35),t.add(T)}return t.rotation.x=0,t}function y_(n){let t=new xe,e=Ge(n,/rainbow/),i=Ge(n,/square/),s=e?"#e8e8ee":i?"#0f0f12":"#1a1a1f";yn=s;let r=at(s,{p:{roughness:.5,side:Fe,clearcoat:.2},bump:Xn("#888",.3,4),bs:.5});Ce.push(r);let a=at("#d6dae2",{env:1,ei:1.5,p:{metalness:1,roughness:.22}}),o=at("#111116",{env:1,p:{metalness:.5,roughness:.3}}),l=at(e?"#b9b9c4":"#5a5a64",{p:{roughness:.6}}),c=new W(new re(.55,.55,.62,64,1,!0,.2,Math.PI*2-.4),r);c.rotation.z=Math.PI/2,c.scale.set(1.9,1,.55),t.add(c);let h=new W(new re(.56,.56,.02,64,1,!0,.2,Math.PI*2-.4),r);for(let x of[1,-1]){let v=[];for(let b=0;b<=40;b++){let M=.35+b/40*(Math.PI*2-.7);v.push([Math.sin(M)*0+x*.27,Math.cos(M)*1.05*.55*0+Math.cos(M)*.55*1,Math.sin(M)*.55*.55*1])}}for(let x=0;x<7;x++){let v=Math.PI*.2+x*.17,b=new W(new re(.03,.03,.04,12),at("#0a0a0c"));b.position.set(0,-Math.cos(v)*.5*1-0,-Math.sin(v)*.3),b.position.set(0,-.55*Math.cos(v*1)*1,-.55*.55*Math.sin(v)),b.lookAt(0,b.position.y*2,b.position.z*2),b.rotateX(Math.PI/2),t.add(b)}let d=new W(new Ye(.2,.03,8,24),a);d.scale.set(1.1,.8,1),d.position.set(0,-.55,-.28),d.rotation.x=Math.PI/2,t.add(d);let f=fe(.54,.07,.06,.02,r,.01);f.position.set(0,-.4,-.3),f.rotation.x=.9,t.add(f);let u=fe(.72,.78,.2,.09,o,.04);u.position.z=.3,t.add(u);let m=fe(.64,.7,.04,.07,a,.01);m.position.z=.43,t.add(m);let y=fe(.56,.62,.04,.05,o,.01);y.position.z=.45,t.add(y);let U=pn(256,256,(x,v,b)=>{if(e){let M=x.createLinearGradient(0,0,v,b);["#ff4d4d","#ffb84d","#f6f64d","#4dff88","#4da6ff","#b04dff"].forEach((g,S)=>M.addColorStop(S/5,g)),x.fillStyle=M}else x.fillStyle="#a7b8a0";x.fillRect(0,0,v,b),x.fillStyle="#10161a",x.font="bold 86px monospace",x.textAlign="center",x.fillText("12:30",v/2,b/2+10),x.font="bold 28px monospace",x.fillText("THU 19",v/2,b/2+70),x.fillRect(30,30,196,4),x.font="bold 22px monospace",x.fillText("ALM  \u266A  \u23F1",v/2,60)}),p=new W(new en(.5,.5),new Ui({map:U,roughness:.25}));p.position.z=.5,t.add(p);let _=new W(new en(.54,.56),new fn({color:"#ffffff",transparent:!0,opacity:.14,roughness:.02,clearcoat:1,envMap:kr(),envMapIntensity:1.5}));_.position.z=.512,t.add(_);for(let x=0;x<3;x++){let v=new W(new se(.06,.1,.1),a);v.position.set(.39,.2-x*.2,.3),t.add(v)}for(let x of[1,-1])for(let v of[1,-1]){let b=new W(new re(.03,.03,.08,10),a);b.rotation.z=Math.PI/2,b.position.set(x*0,v*.39,.22),t.add(b)}return t.rotation.x=.1,t}function __(n){let t=new xe;yn="#7a3fd0";let e=at("#7a3fd0",{env:1,ei:.5,p:{roughness:.22,clearcoat:.9,transmission:0}});Ce.push(e);let i=at("#202024",{p:{roughness:.5}}),s=at("#d6dae2",{env:1,ei:1.4,p:{metalness:1,roughness:.25}});Hr(t,fe(2.1,1.15,.34,.3,e,.06));let r=fe(1.1,.84,.04,.08,at("#141417",{p:{roughness:.4}}),.01);r.position.set(0,.04,.3),t.add(r);let a=pn(256,192,(x,v,b)=>{let M=x.createLinearGradient(0,0,v,b);M.addColorStop(0,"#2b64ff"),M.addColorStop(1,"#ff4dc4"),x.fillStyle=M,x.fillRect(0,0,v,b),x.fillStyle="rgba(255,255,255,.92)",x.font="bold 22px monospace",x.fillText("RESTORE PT.",54,50),x.fillRect(60,100,18,18),x.fillRect(110,70,18,48),x.fillRect(160,120,36,10),x.fillStyle="rgba(255,255,255,.7)",x.fillText("PRESS START",58,166)}),o=new W(new en(.94,.7),new wn({map:a}));o.position.set(0,.04,.34),t.add(o);let l=new W(new en(.94,.7),new fn({color:"#fff",transparent:!0,opacity:.08,roughness:.02,clearcoat:1,envMap:kr(),envMapIntensity:1.4}));l.position.set(0,.04,.345),t.add(l);let c=(x,v)=>fe(x,v,.06,.04,i,.015),h=c(.4,.14),d=c(.14,.4);[h,d].forEach(x=>{x.position.set(-.78,.1,.31),t.add(x)});let f=new W(new re(.05,.05,.07,16),at("#2e2e33"));f.rotation.x=Math.PI/2,f.position.set(-.78,.1,.33),t.add(f),[["#ff4d6d",.82,.18],["#4dd2ff",.66,0]].forEach(x=>{let v=new W(new re(.085,.085,.06,20),at(x[0],{p:{roughness:.4,clearcoat:.5}}));v.rotation.x=Math.PI/2,v.position.set(x[1]+.04,x[2],.3),t.add(v);let b=new W(new Ye(.095,.01,8,24),i);b.position.set(x[1]+.04,x[2],.3),t.add(b)});let u=x=>{let v=fe(.16,.05,.05,.02,i,.01);return v.position.set(x,-.38,.3),v.rotation.z=.4,v};Hr(t,u(.7),u(.9),u(-.82),u(-.62));for(let x=0;x<6;x++){let v=new W(new se(.012,.12,.02),i);v.position.set(.82+x*.035-.09,-.3,.3),v.rotation.z=.4,t.add(v)}for(let x of[1,-1]){let v=fe(.5,.12,.2,.05,at("#5a2aa6",{p:{roughness:.3,clearcoat:.8}}),.03);v.position.set(x*.7,.58,-.02),t.add(v)}let m=new W(new Wn(.025,12),new wn({color:"#7dff9b"}));m.position.set(-.76,.42,.345),t.add(m);let y=fe(.2,.06,.06,.02,i,.01);y.position.set(0,-.58,0),t.add(y);let U=new W(new se(.06,.12,.1),s);U.position.set(1.06,.2,0),t.add(U);let p=fe(.8,.24,.18,.03,at("#c9ccd2",{env:1,p:{roughness:.4,metalness:.5}}),.02);p.position.set(0,.58,-.1),t.add(p);let _=new W(new Ye(.06,.014,8,16),s);return _.position.set(1,-.45,-.02),_.rotation.y=Math.PI/2,t.add(_),t}function v_(n){let t=new xe;yn="#d5d8de";let e=at("#d5d8de",{env:1,ei:1.2,p:{metalness:1,roughness:.18}});Ce.push(e);let i=at("#1b1b1f",{p:{roughness:.7}}),s=at("#16161a",{p:{roughness:.6}}),r=at("#2a2a30",{p:{roughness:.7}}),a=f=>{let u=new xe,m=new W(new Dn(.2,28,20),e);m.scale.set(1,.85,1);let y=new W(new re(.075,.06,.55,18),e);y.position.set(0,-.35,-.04);let U=new W(new Dn(.15,22,16),s);U.scale.set(1,.9,.85),U.position.set(0,0,.2);let p=new W(new Ye(.14,.02,8,24),e);p.position.set(0,0,.17);let _=new W(new Wn(.085,20),r);_.position.set(0,0,.3);let x=new W(new Wn(.018,10),at("#050506"));x.position.set(0,-.55,.03),u.add(m,y,U,p,_,x);for(let v=0;v<3;v++){let b=new W(new se(.1,.01,.01),at("#9aa0aa",{p:{metalness:1,roughness:.3}}));b.position.set(0,-.16-v*.05,.19),u.add(b)}return u.position.set(f,.5,0),u.rotation.z=f>0?-.2:.2,u};Hr(t,a(.7),a(-.7));let o=f=>{let u=[];for(let m=0;m<=24;m++){let y=m/24;u.push([f*(.66-.66*y)+Math.sin(y*14)*.012,.05-1.25*y,.1*Math.sin(y*3)+Math.cos(y*14)*.012])}return u};Hr(t,Tt(o(1),.028,i),Tt(o(-1),.028,i),Tt([[0,-1.2,.1],[0,-1.45,.1],[.02,-1.75,.1]],.032,i));let l=new W(new re(.06,.06,.2,16),s);l.position.set(0,-1,.1),t.add(l);let c=fe(.16,.5,.1,.04,at("#d5d8de",{env:1,p:{metalness:1,roughness:.2}}),.02);c.position.set(.02,-1.4,.1),t.add(c);for(let f=0;f<3;f++){let u=new W(new re(.03,.03,.04,12),at(f===1?"#ff4d6d":"#2a2a30",{p:{roughness:.4}}));u.rotation.x=Math.PI/2,u.position.set(.02,-1.28-f*.12,.17),t.add(u)}let h=fe(.26,.14,.9,.05,at("#d5d8de",{env:1,ei:1.2,p:{metalness:1,roughness:.2}}),.02);h.rotation.x=Math.PI/2,h.position.set(.03,-2.1,.1),t.add(h);let d=fe(.3,.2,.18,.05,at("#16161a",{p:{roughness:.4}}),.02);return d.rotation.x=Math.PI/2,d.position.set(.03,-1.72,.1),t.add(d),t}function M_(n){let t=new xe;yn="#16161a";let e=at("#16161a",{env:1,ei:.4,p:{roughness:.35,clearcoat:.6}});Ce.push(e);let i=at("#0a0a0c",{p:{roughness:.5}}),s=at("#c9ccd1",{env:1,p:{metalness:1,roughness:.3}});Hr(t,fe(1.6,.9,.55,.16,e,.06));let r=pn(256,128,(y,U,p)=>{y.fillStyle="#0a0000",y.fillRect(0,0,U,p),y.fillStyle="#ff3b30",y.shadowColor="#ff3b30",y.shadowBlur=16,y.font="bold 92px monospace",y.textAlign="center",y.fillText("12:34",U/2,p/2+32),y.shadowBlur=6,y.font="bold 18px monospace",y.fillText("AL1  \u25C4  PM",U/2,22),y.fillText("SU MO TU WE TH FR SA",U/2,p-8)}),a=new W(new en(1.35,.62),new wn({map:r}));a.position.z=.375,t.add(a);let o=fe(1.42,.68,.03,.06,i,.01);o.position.z=.33,t.add(o);let l=new W(new en(1.36,.63),new fn({color:"#fff",transparent:!0,opacity:.07,roughness:.02,clearcoat:1,envMap:kr(),envMapIntensity:1.4}));l.position.z=.385,t.add(l);for(let y=0;y<4;y++){let U=fe(.2,.06,.1,.02,at("#2a2a30",{p:{roughness:.5}}),.01);U.position.set(-.45+y*.3,.5,0),t.add(U)}let c=new W(new re(.5,.5,.06,40),at("#2a2a30",{p:{roughness:.5}}));c.position.set(0,-.5,.2),c.rotation.x=.2,t.add(c);let h=new W(new Ye(.5,.012,8,48),new wn({color:"#7fb8ff"}));h.position.set(0,-.46,.22),h.rotation.x=Math.PI/2+.2,t.add(h);let d=new W(new se(1.2,.025,.02),new wn({color:"#ffd9a0"}));d.position.set(0,-.43,.3),t.add(d),t.add(Tt([[0,-.5,-.2],[.2,-.7,-.5],[.8,-.8,-.5],[1.2,-.5,-.3]],.022,at("#e9e9ee",{p:{roughness:.6}})));let f=fe(.14,.07,.1,.02,s,.01);f.position.set(1.24,-.5,-.3),t.add(f);let u=new un(new re(.012,.012,.03,6),i,18),m=new be;for(let y=0;y<18;y++)m.position.set(-.35+y%6*.07,-.08+Math.floor(y/6)*.07,-.32),m.rotation.x=Math.PI/2,m.updateMatrix(),u.setMatrixAt(y,m.matrix);return t.add(u),t}function b_(n){let t=new xe;yn="#ff9ac8";let e=at("#ff9ac8",{env:1,ei:2.4,p:{metalness:.1,roughness:.03,clearcoat:1,iridescence:.6}});Ce.push(e);let i=at("#d5d8de",{env:1,ei:1.4,p:{metalness:1,roughness:.2}}),s=at("#f6f1ea",{env:1,p:{roughness:.2,clearcoat:1}}),r=at("#ff7fb8",{env:1,p:{roughness:.15,clearcoat:1}}),a=(m,y,U,p,_,x,v,b)=>{let M=new W(new Bs(m,0),e);return M.scale.set(y,U,p),M.position.set(_,x,v),M.rotation.set(0,b||0,0),t.add(M),M};a(.7,.8,1.15,.8,0,-.5,0),a(.28,1,1,1,.6,-1.1,.2,.5),a(.2,1,1,1,-.55,-1,.15,.8);let o=at("#ffffff",{env:1,ei:2.6,p:{metalness:0,roughness:.02,clearcoat:1,transparent:!0,opacity:.35}}),l=new W(new Bs(.7,0),o);l.scale.set(.8,1.15,.8),l.position.y=-.5,l.rotation.y=Math.PI/4,l.scale.multiplyScalar(.82),t.add(l);let c=new W(new re(.1,.14,.16,12),i);c.position.y=.65,t.add(c);let h=new W(new Ye(.14,.035,10,24),i);h.position.y=.82,t.add(h);let d=Tt([[0,.92,0],[.08,1.06,0],[.04,1.22,0],[-.06,1.24,0],[-.1,1.1,0],[-.04,.94,0]],.028,i);t.add(d);let f=new W(new Dn(.04,10,8),i);f.position.set(.08,1.15,0),t.add(f);let u=[[0,1.22,0],[-.2,1.45,0],[-.3,1.7,0],[-.1,1.95,0],[.2,2,0],[.35,1.8,0],[.25,1.55,0],[.04,1.3,0]];t.add(Tt(u,.022,at("#f6f1ea",{p:{roughness:.8}})));for(let m=0;m<5;m++){let y=.15+m*.17,p=new Ci(u.map(x=>new F(...x))).getPoint(y),_=new W(new Dn(.065,16,12),m%2?r:s);_.position.copy(p),t.add(_)}for(let m=0;m<8;m++){let y=new W(new Ye(.03,.007,6,12),i);y.position.set(0,.6-m*.035,0),y.rotation.y=m%2?0:Math.PI/2,t.add(y)}return t.userData.pad=1,t}var S_={top:p_,jacket:f_,jeans:h_,cargo:d_,skirt:u_,bag:U_,boot:m_,belt:g_,camera:x_,watch:y_,console:__,earbuds:v_,clock:M_,charm:b_};function E_(n){let t=new xe;t.add(n);let e=new Kn().setFromObject(n),i=e.getSize(new F),s=e.getCenter(new F),r=Math.min(2.05/i.y,2.7/i.x,2.2/Math.max(.2,i.z*1.4));return n.scale.setScalar(r),n.position.set(-s.x*r,-s.y*r,-s.z*r),t.userData.hh=i.y*r/2,t}function T_(n){if(!ei){ei=new Nr({antialias:!0,alpha:!0,powerPreference:"high-performance"}),ei.setPixelRatio(Math.min(devicePixelRatio||1,2)),ei.outputColorSpace=cn,ei.toneMapping=zs,ei.toneMappingExposure=1.05,_i=new Ri,Or=new hn(30,1,.1,50),Or.position.set(0,1.05,5.6),Or.lookAt(0,-.05,0),_i.add(new Ha("#ffffff","#8aa0c8",1.15));let i=new wr("#ffffff",2.2);i.position.set(3,4.5,4),_i.add(i),bc=new wr("#8fb6ff",1.6),bc.position.set(-4,2,-3),_i.add(bc);let s=new W(new en(3.4,3.4),new wn({map:s_(),transparent:!0,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=-.8,s.name="shadow",_i.add(s)}n.innerHTML="",n.appendChild(ei.domElement),ei.domElement.style.cssText="width:100%;height:100%;display:block";let t=Math.max(200,n.clientWidth||320),e=Math.max(200,n.clientHeight||320);ei.setSize(t,e,!1),Or.aspect=t/e,Or.updateProjectionMatrix()}var si={can:n=>!!t_[n],mount(n,t,e,i,s){if(T_(n),si.hide(),Ce=[],yn=null,wp=e||null,n_=t,i&&bc.color.set(i),t==="beanie"){On=a_(e||"#bfe0ff",s),_i.add(On),Md=On.position.y;let r=_i.getObjectByName("shadow");r&&(r.position.y=-.8)}else{let r=E_(S_[t](s||""));r.rotation.x=0,On=r,_i.add(On),Md=0,On.position.y=0;let a=_i.getObjectByName("shadow");a&&(a.position.y=-r.userData.hh-.04)}Ep.copy(On.quaternion),qs.identity()},setColor(n){let t=n===wp&&yn;Ce.forEach(e=>e.color.set(t?e.userData.tint?"#ffffff":yn:n))},relax(n){qs.slerp(bd.identity(),n)},off(){return 2*Math.acos(Math.min(1,Math.abs(qs.w)))*57.2958},rotate(n,t){let e=Math.PI/180;xc.setFromAxisAngle(Tp,n*e),qs.premultiply(xc),xc.setFromAxisAngle(e_,t*e),qs.premultiply(xc)},frame(n,t){!On||!ei||(bd.setFromAxisAngle(Tp,n*Math.PI/180),On.quaternion.copy(bd).multiply(qs).multiply(Ep),On.position.y=Md+(t||0),ei.render(_i,Or))},hide(){qs.identity(),On&&(_i.remove(On),On.traverse(n=>{n.geometry&&n.geometry.dispose()}),On=null),Ce=[]}};var Tc=class extends Os{constructor(t){super(t)}load(t,e,i,s){let r=this,a=new Oa(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){let l=r.parse(JSON.parse(o));e&&e(l)},i,s)}parse(t){return new ao(t)}},ao=class{constructor(t){this.isFont=!0,this.type="Font",this.data=t}generateShapes(t,e=100,i="ltr"){let s=[],r=w_(t,e,this.data,i);for(let a=0,o=r.length;a<o;a++)s.push(...r[a].toShapes());return s}};function w_(n,t,e,i){let s=Array.from(n),r=t/e.resolution,a=(e.boundingBox.yMax-e.boundingBox.yMin+e.underlineThickness)*r,o=[],l=0,c=0;(i=="rtl"||i=="tb")&&s.reverse();for(let h=0;h<s.length;h++){let d=s[h];if(d===`
`)l=0,c-=a;else{let f=A_(d,r,l,c,e);i=="tb"?(l=0,c+=e.ascender*r):l+=f.offsetX,o.push(f.path)}}return o}function A_(n,t,e,i,s){let r=s.glyphs[n]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+n+'" does not exists in font family '+s.familyName+".");return}let a=new Wa,o,l,c,h,d,f,u,m;if(r.o){let y=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let U=0,p=y.length;U<p;)switch(y[U++]){case"m":o=y[U++]*t+e,l=y[U++]*t+i,a.moveTo(o,l);break;case"l":o=y[U++]*t+e,l=y[U++]*t+i,a.lineTo(o,l);break;case"q":c=y[U++]*t+e,h=y[U++]*t+i,d=y[U++]*t+e,f=y[U++]*t+i,a.quadraticCurveTo(d,f,c,h);break;case"b":c=y[U++]*t+e,h=y[U++]*t+i,d=y[U++]*t+e,f=y[U++]*t+i,u=y[U++]*t+e,m=y[U++]*t+i,a.bezierCurveTo(d,f,u,m,c,h);break}}return{offsetX:r.ha*t,path:a}}var wc=class n extends pi{constructor(t,e={}){let i=e.font;if(i===void 0)super();else{let s=i.generateShapes(t,e.size,e.direction);e.depth===void 0&&(e.depth=50),e.bevelThickness===void 0&&(e.bevelThickness=10),e.bevelSize===void 0&&(e.bevelSize=8),e.bevelEnabled===void 0&&(e.bevelEnabled=!1),super(s,e)}this.type="TextGeometry"}toJSON(){return super.toJSON()}static fromJSON(t){let e=t.options;return e.font=new ao(e.font.data),new n(e.text,e)}};var Bp={glyphs:{o:{ha:2002,o:"m 801 -22 q 473 -2 608 -22 q 255 78 338 17 q 134 259 172 138 q 96 582 96 380 q 134 896 96 778 q 255 1074 172 1014 q 473 1154 338 1134 q 801 1174 608 1174 q 1130 1154 995 1174 q 1347 1074 1264 1134 q 1468 896 1430 1014 q 1506 582 1506 778 q 1468 259 1506 380 q 1347 78 1430 138 q 1130 -2 1264 17 q 801 -22 995 -22 m 1314 582 q 1300 811 1314 725 q 1236 940 1285 897 q 1084 999 1187 984 q 801 1014 980 1014 q 519 999 623 1014 q 366 940 415 984 q 302 811 317 897 q 288 582 288 725 q 302 345 288 434 q 366 212 317 256 q 519 152 415 167 q 801 138 623 138 q 1084 152 980 138 q 1236 212 1187 167 q 1300 345 1285 256 q 1314 582 1314 434"},s:{ha:1989,o:"m 779 -22 q 442 -8 569 -22 q 248 44 314 6 q 160 152 183 82 q 138 334 138 222 l 322 334 q 331 232 322 271 q 382 174 340 194 q 518 146 424 153 q 784 138 613 138 q 1066 146 965 138 q 1210 174 1166 153 q 1264 233 1254 194 q 1273 336 1273 272 q 1259 453 1273 414 q 1193 506 1245 492 q 1027 520 1141 519 l 569 525 q 299 555 392 527 q 172 654 206 583 q 138 854 138 724 q 176 1041 138 975 q 293 1135 213 1107 q 501 1168 373 1163 q 810 1174 629 1174 q 1148 1161 1023 1174 q 1336 1112 1274 1148 q 1418 1008 1399 1076 q 1438 829 1438 939 l 1254 829 q 1245 932 1254 894 q 1196 986 1236 969 q 1068 1009 1157 1004 q 820 1014 980 1014 q 537 1010 638 1014 q 391 991 436 1006 q 336 944 346 976 q 326 854 326 911 q 332 762 326 796 q 367 712 339 729 q 458 690 395 695 q 636 683 522 684 l 1031 679 q 1302 650 1209 677 q 1428 548 1394 622 q 1461 336 1461 475 q 1424 139 1461 211 q 1308 32 1388 67 q 1098 -12 1228 -2 q 779 -22 967 -22"},P:{ha:2391,o:"m 196 0 l 196 1536 l 1224 1536 q 1586 1514 1449 1536 q 1795 1440 1724 1492 q 1891 1302 1866 1389 q 1916 1084 1916 1214 l 1916 1044 q 1890 834 1916 920 q 1792 694 1865 747 q 1581 616 1719 641 q 1218 592 1443 592 l 388 592 l 388 0 m 1724 1084 q 1706 1236 1724 1179 q 1634 1322 1688 1293 q 1473 1360 1580 1351 q 1187 1370 1366 1370 l 388 1370 l 388 758 l 1187 758 q 1473 770 1366 758 q 1634 812 1580 781 q 1706 898 1688 842 q 1724 1044 1724 955"},e:{ha:1967,o:"m 1447 342 q 1408 139 1447 213 q 1291 31 1370 65 q 1090 -12 1212 -3 q 798 -22 967 -22 q 470 -2 605 -22 q 254 78 336 17 q 134 259 171 138 q 96 582 96 380 q 132 896 96 778 q 251 1074 169 1014 q 466 1154 333 1134 q 793 1174 600 1174 q 1159 1143 1014 1174 q 1376 1025 1304 1112 q 1447 770 1447 938 l 1447 523 l 289 523 q 307 318 290 395 q 375 202 324 241 q 528 150 426 163 q 798 138 629 138 q 1044 144 950 138 q 1186 170 1137 150 q 1251 232 1234 191 q 1268 342 1268 273 m 793 1014 q 530 1002 630 1014 q 379 956 431 990 q 308 853 327 921 q 289 674 290 785 l 1263 674 l 1263 770 q 1246 890 1263 842 q 1182 964 1230 937 q 1040 1003 1134 992 q 793 1014 947 1014"},R:{ha:2487,o:"m 196 1536 l 1224 1536 q 1586 1516 1449 1536 q 1795 1447 1724 1496 q 1891 1313 1866 1398 q 1916 1098 1916 1228 l 1916 1058 q 1888 852 1916 938 q 1778 712 1859 765 q 1538 636 1697 658 l 1872 0 l 1680 0 l 1353 622 q 1312 621 1333 621 q 1267 621 1290 621 l 388 621 l 388 0 l 196 0 m 388 787 l 1237 787 q 1506 798 1408 787 q 1652 839 1605 810 q 1711 921 1698 868 q 1724 1058 1724 974 l 1724 1098 q 1706 1248 1724 1193 q 1634 1329 1688 1303 q 1473 1362 1580 1355 q 1187 1370 1366 1370 l 388 1370"},r:{ha:1386,o:"m 148 0 l 148 1152 l 340 1152 l 340 993 q 404 1078 372 1044 q 490 1132 437 1112 q 632 1160 542 1152 q 869 1169 722 1169 l 869 1008 q 562 994 671 1008 q 407 946 454 980 q 350 854 360 913 q 340 704 340 795 l 340 0"}," ":{ha:982,o:""},n:{ha:2001,o:"m 132 0 l 132 1152 l 324 1152 l 324 999 q 430 1096 367 1057 q 600 1154 494 1135 q 880 1174 707 1174 q 1236 1130 1106 1174 q 1422 973 1367 1086 q 1477 653 1477 860 l 1477 0 l 1284 0 l 1284 653 q 1264 843 1284 771 q 1196 952 1244 915 q 1062 1002 1147 989 q 846 1014 977 1014 q 532 981 646 1014 q 371 878 418 948 q 324 694 324 807 l 324 0"},i:{ha:848,o:"m 128 0 l 128 1088 l 320 1088 l 320 0 m 128 1344 l 128 1536 l 320 1536 l 320 1344"},t:{ha:1697,o:"m 661 0 q 379 36 485 0 q 226 162 273 71 q 178 416 178 252 l 178 1467 l 370 1467 l 370 1152 l 1079 1152 l 1079 994 l 370 994 l 370 416 q 390 249 370 304 q 474 177 411 194 q 661 160 536 160 q 836 167 772 160 q 929 204 899 174 q 967 305 959 235 q 975 502 975 375 l 1145 502 q 1124 236 1145 336 q 1052 85 1104 136 q 904 17 999 34 q 661 0 810 0"}},familyName:"Michroma",resolution:2048,boundingBox:{yMin:-300,yMax:1100,xMin:0,xMax:1400},underlineThickness:50,underlinePosition:-100,ascender:1e3,descender:-250,original_font_information:{}};function wd(n){let t=new Nr({antialias:!0,alpha:!0});t.setPixelRatio(Math.min(devicePixelRatio,2)),t.toneMapping=zs,t.toneMappingExposure=1.3,n.appendChild(t.domElement);let e=new Ri,i=new hn(18,1,1,5e3),s=new Ri;s.add(new W(new Dn(500,64,32),new Qn({side:Oe,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){float h=p.y;vec3 top=vec3(.55,.85,.95);vec3 hor=vec3(.0,.02,.03);vec3 bot=vec3(.0,.10,.13);vec3 c=h>0.?mix(hor,top,pow(smoothstep(0.,.9,h),.6)):mix(hor,bot,pow(smoothstep(0.,-.9,h),.8));c+=vec3(1.)*smoothstep(.02,0.,abs(h-.04))*1.6;gl_FragColor=vec4(c,1.);}"})));let r=(U,p,_,x,v)=>{let b=new W(new en(U,p),new wn({color:new Xt(x).multiplyScalar(v),side:Fe}));b.position.set(..._),b.lookAt(0,0,0),s.add(b)};r(260,40,[0,300,200],16777215,6),r(30,300,[-380,60,100],16777215,7),r(30,300,[380,60,100],12580607,7),r(260,14,[0,-70,330],1697492,5),r(340,34,[0,100,340],16777215,9),r(200,12,[0,-35,340],16777215,4),r(60,200,[250,100,-300],2807039,4),r(300,25,[0,40,-420],16777215,5),e.environment=new ys(t).fromScene(s,.02,1,3e3).texture;let a=new Tc().parse(Bp),o=new wc("Restore Point",{font:a,size:100,depth:26,curveSegments:14,bevelEnabled:!0,bevelThickness:7,bevelSize:3.6,bevelSegments:8});o.computeBoundingBox();let l=o.boundingBox;o.translate(-(l.max.x+l.min.x)/2,-(l.max.y+l.min.y)/2,-(l.max.z+l.min.z)/2),o.computeVertexNormals();let c=new W(o,new fn({color:16777215,metalness:1,roughness:.045,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.25})),h=new xe;h.add(c),e.add(h);let d=l.max.x-l.min.x,f=()=>{let U=n.clientWidth,p=n.clientHeight;t.setSize(U,p),i.aspect=U/p,i.updateProjectionMatrix();let _=i.fov*Math.PI/180,x=Math.max(d*1.3/(2*Math.tan(_/2)*i.aspect),d*.16/(2*Math.tan(_/2)));i.position.set(0,0,x),i.lookAt(0,0,0)};addEventListener("resize",f),f();let u={hold:!1,paused:!1,low:!1,skip:0,still2:!1,fast:0,spin:0,intro:0,tx:0,ty:0,cx:0,cy:0,running:!0,still:matchMedia("(prefers-reduced-motion: reduce)").matches};addEventListener("pointermove",U=>{u.tx=(U.clientX/innerWidth-.5)*2,u.ty=(U.clientY/innerHeight-.5)*2});let m=performance.now(),y=performance.now();return(function U(){if(!u.running)return;if(u.paused){y=performance.now(),requestAnimationFrame(U);return}if(u.low&&(u.skip^=1)){requestAnimationFrame(U);return}let p=(performance.now()-m)/1e3;u.intro=Math.min(1,(performance.now()-m)/2200);let _=1-Math.pow(1-u.intro,3),x=performance.now(),v=Math.min(.1,(x-y)/1e3);if(y=x,!u.fast)if(u.hold){let E=Math.round(u.spin/(Math.PI*2))*Math.PI*2;u.spin+=(E-u.spin)*Math.min(1,v*5)}else u.still2||(u.spin=(u.spin+v*.55)%(Math.PI*2));let b=u.fast?Math.min(1,(x-u.fast)/950):0,M=b<.5?4*b*b*b:1-Math.pow(-2*b+2,3)/2,g=M*Math.PI*6;u.cx+=(u.tx*.5-u.cx)*.07,u.cy+=(u.ty*.2-u.cy)*.07;let S=u.still||u.still2&&!u.fast;h.rotation.y=S?0:(u.still2?0:(1-_)*Math.PI*2)+u.spin+u.cx*(u.still2?0:1)+(u.still2?0:Math.sin(p*.5)*.08)+g,h.rotation.x=S?0:u.cy*(u.still2?0:1);let C=(.55+.45*_)*(1+.12*Math.sin(b*Math.PI));h.scale.setScalar(C),t.domElement.style.opacity=Math.min(1,u.intro*2.2),t.render(e,i),requestAnimationFrame(U)})(),{setHost(U){n=U,n.appendChild(t.domElement),f()},get introDone(){return u.intro>=1},stop(){u.running=!1},start(){u.running||(u.running=!0)},pause(U){u.paused=!!U},lowQ(){u.low||(u.low=!0,t.setPixelRatio(1),f())},replay(){m=performance.now(),u.spin=0,u.fast=0},still(){u.still2=!0,u.fast=0,u.spin=0},fastSpin(){u.fast=performance.now()},spin(){u.still2=!1,u.fast=0,u.spin=0},spinOn(){u.still2=!1,u.hold=!1,u.fast=0},hold(){u.still2=!1,u.hold=!0,u.fast=0},dispose(){u.running=!1,t.dispose(),t.domElement.remove()}}}var Op="a/98e0400b4437.mp3";var Hp="a/742c3cf74a9a.mp3";var kp="a/c40cf31664e7.mp3";var zp="a/74a72954e50d.mp3";var Gp="a/b10da03b6304.mp3";var Vp="a/829a2a8185e1.mp3";var Wp="a/ceb00165b521.mp3";var qp="a/ad77a701ba10.mp3";var $p={click:Op,hover:Hp,key:kp,enter:zp,back:Gp,open:Vp,tv:Wp,boot:qp},ri=null,zr=null,Ad=!1,Vr=!1,Rd={},Gr={},Xp=0;try{Vr=sessionStorage.getItem("rp-mute")==="1"}catch{}var Wr=()=>Vr;function oo(){if(Ad){ri&&ri.state==="suspended"&&ri.resume();return}Ad=!0;try{ri=new(window.AudioContext||window.webkitAudioContext)}catch{return}zr=ri.createGain(),zr.gain.value=Vr?0:.3,zr.connect(ri.destination),Object.keys($p).forEach(n=>fetch($p[n]).then(t=>t.arrayBuffer()).then(t=>ri.decodeAudioData(t)).then(t=>{Rd[n]=t}).catch(()=>{}))}function $e(n,t=1){if(!ri||Vr||!Rd[n]||n==="open")return;if(ri.state==="suspended"&&ri.resume(),n==="hover"){let s=performance.now();if(s-Xp<70)return;Xp=s}let e=ri.createBufferSource(),i=ri.createGain();e.buffer=Rd[n],i.gain.value=t,e.connect(i),i.connect(zr),e.start()}function O_(n){if(!Gr[n]){let t=new Audio("audio/"+n+".mp3");t.loop=!0,t.preload="none",t.volume=0,Gr[n]=t}return Gr[n]}function Cd(n,t){Ad&&Object.keys(Gr).concat(n&&!Gr[n]?[n]:[]).forEach(e=>{let i=!Vr&&e===n?t*.4:0,s=O_(e);i>0&&s.paused&&s.play().catch(()=>{}),s.volume=Math.max(0,Math.min(1,s.volume+(i-s.volume)*.035)),i===0&&s.volume<.01&&!s.paused&&s.pause()})}function Yp(n){Vr=n;try{sessionStorage.setItem("rp-mute",n?"1":"0")}catch{}zr&&(zr.gain.value=n?0:.3),n||oo()}document.addEventListener("visibilitychange",()=>{document.hidden&&Object.values(Gr).forEach(n=>n.pause())});var Qi=n=>document.querySelector(n),Ic=matchMedia("(prefers-reduced-motion: reduce)").matches,Ys={get(n){try{return sessionStorage.getItem(n)}catch{return null}},set(n,t){try{sessionStorage.setItem(n,t)}catch{}}},ho=n=>n[Math.floor(Math.random()*n.length)],H_=n=>new Promise(t=>setTimeout(t,n)),k_={ship:["Delivery times and costs aren't set yet. This is a prototype and I'd rather not invent numbers.","Real UK delivery details will show here and on every product page before launch."],returns:["The return window and how to start a return aren't final yet, so I can't quote a policy.","It'll be spelled out clearly here and in the small print before launch."],size:["Every piece will get its own size guide on its product page, built from the real measurements.","The pages in this prototype are placeholders, so there's no size data to check yet."],price:["Prices say TBC in the prototype. They get set once each piece has passed the shipping and quality check."],promo:["There aren't any discount codes yet. If that changes, it'll be announced on the site."],support:["A proper contact route for orders and problems will be set up before launch. There's no support inbox behind this prototype."]},z_={greet:["Hi! I can show you around, help you find something to wear, or answer questions about delivery, returns and sizing."],picked:["Good to meet you. What do you need?"],fallback:["I didn't catch that one. Pick an option and I'll help."],thanks:["No problem."],bye:["See you around."],swapped:["Switching guides."],joke:["Why did the jeans go to therapy? Too many flares."],bio:["I'm a virtual guide for Restore Point. This is a prototype, so my answers are scripted for now."],lead_ship:"Delivery:",lead_returns:"Returns:",lead_size:"Sizing:",lead_price:"Prices:",lead_promo:"Discounts:",lead_support:"Help:",nav_ask:["What's the vibe?"],surprise_ask:["Here's one."],fit_ask:["Here's a fit."],empty:["That room is empty for now. The prototype only has pieces in a few studios."],went:["On it."],nopop:["Pop-ups off. I'll stay quiet unless you open me."],nudge:["Need a hand finding something?"]},Ac={day:{jay:"Day Tower. Clean fits, white tees. Easy, honestly.",mia:"Day Tower. Crisp layers in full sun. Hard to get wrong."},golden:{jay:"Golden Hour. Warm knits, washed denim. Feels like the last good hour of Saturday.",mia:"Golden Hour. Amber light, soft layers. Flattering on everyone."},neon:{jay:"Neon Tower. Chrome, wet streets, after dark. Graphic stuff lives here.",mia:"Neon Tower. Night city energy. Hoodies, graphics, chrome. Go bold."},fog:{jay:"Fog Glass. Rain on the window and shells and layers inside. Calm in here.",mia:"Fog Glass. Moody and soft. Shell jackets, layers, bags. Very good bags."},aero:{jay:"Aero Outdoors. Bright, bubbles, early-2000s summer. Tees, shorts, swim.",mia:"Aero Outdoors. Sunshine and bubbles. Fun fits, low-rise everything."},lounge:{jay:"Social Lounge. The loft on a Friday night. Streetwear and layers.",mia:"Social Lounge. Friday night fits. Dress like you're being seen."},aqua:{jay:"Aquarium. Ten metres down. Swim and mesh, mostly.",mia:"Aquarium. Glowy and weird in a good way. Mesh and swim."},space:{jay:"The Store. Every piece in one room, with filters. Start here if you know what you want.",mia:"The Store. Everything we make in one place. Filter by room or type."},frozen:{jay:"Frozen. Knitwear, puffers, beanies. Bring a coat.",mia:"Frozen. Puffers, boots, beanies. Cosy done properly."},archive:{jay:"The Archive. Past drops and one-offs. When it's gone, it's gone.",mia:"The Archive. Rare stuff. If you see it, take it."},lookbook:{jay:"Lookbook. Every studio, worn. Photos arrive with the first drop.",mia:"Lookbook. Whole looks, start to finish. Photos come with the first drop."},closet:{jay:"Closet. Everything on one rail. Spin it, filter it, done.",mia:"Closet. The whole wardrobe, one rail. Efficient. I approve."}},Zp=window.__CAST||{},Lc=[{id:"jay",name:"Jay",iw:420,ih:1230,mouth:[210,177,36],eyes:[[183,124,20],[236,123,22]],skin:"#c9a88a",lipc:"#7a4a42",img:Zp.male,acc:"#7fd8ff",pitch:150,face:"40% 3%",fsz:"270%",vibe:"Laid-back. Dry humour. Knows the denim.",lines:{greet:["Hey. I'm Jay. I can show you round, sort you an outfit, or just talk. No pressure."],picked:["Cool. I've got you. Ask me anything or hit a button."],fallback:["Not sure I got that one. Try one of these?","Hm. Over my head. Pick one and I'll sort you out."],thanks:["No worries.","Anytime."],bye:["Later. I'll be around."],swapped:["Alright, handing you over."],joke:["Why did the jeans go to therapy? Too many flares.","I'd tell you a chrome joke but it'd just reflect badly.","Y2K was great. Everyone had a flip phone and zero emails."],bio:["I'm Jay, a virtual guide for Restore Point. Right now I'm scripted, so I know the shop but I can't chat about everything. Yet."],lead_ship:"Delivery? Honest answer:",lead_returns:"Returns? Honest answer:",lead_size:"Sizing, honestly:",lead_price:"Prices:",lead_promo:"Discounts:",lead_support:"Support:",nav_ask:["Where to? What's the vibe?"],surprise_ask:["Try this one."],fit_ask:["Here's a fit. Low effort, high return."],empty:["Nothing in there yet. Only a few studios have pieces in the prototype."],went:["Sure. Follow me."],nopop:["Pop-ups off. I'll keep quiet."],nudge:["Psst. Need a hand finding anything?","Hey, I'm here if you get lost."]}},{id:"mia",name:"Mia",iw:420,ih:1393,mouth:[218,182,38],eyes:[[186,126,30],[246,126,30]],skin:"#cdb08f",lipc:"#8a5a50",img:Zp.female,acc:"#ff8fd0",pitch:300,face:"50% 2%",fsz:"250%",vibe:"Sharp. Honest. Will tell you what works.",lines:{greet:["Hi, I'm Mia. I'll find you something that works, show you round, or answer the boring stuff. Ask away."],picked:["Great choice. What are we doing?"],fallback:["Say that differently? Or just pick one of these.","I lost you. Choose an option and we're back on track."],thanks:["Of course.","Always."],bye:["Bye! Dress well."],swapped:["Passing you on. Be nice."],joke:["What do you call low-rise jeans in winter? Brave.","I told my wardrobe I'd stop at one more piece. It didn't believe me.","Fashion is just recycling with better lighting."],bio:["I'm Mia, a virtual guide for Restore Point. This is a prototype, so I'm scripted for now. Real conversations come later."],lead_ship:"Delivery. Straight answer:",lead_returns:"Returns. Straight answer:",lead_size:"Sizing. Straight answer:",lead_price:"Prices:",lead_promo:"Discounts:",lead_support:"Help:",nav_ask:["Where to? Pick a mood."],surprise_ask:["Obsessed with this one."],fit_ask:["Okay, outfit incoming."],empty:["Empty for now. Only some studios have pieces so far."],went:["On it. Come with me."],nopop:["Pop-ups off. You'll find me in the corner."],nudge:["Hey. Want help picking something?","Psst, ask me for an outfit."]}}].filter(n=>n.img),$r=(n,t)=>n.lines[t]||z_[t],Yn=(n,t)=>{let e=$r(n,t);return Array.isArray(e)?ho(e):e},Dc=()=>window.__rp||{},Cc=()=>Dc().studios||[],Rc=()=>Dc().prods||[],lo=()=>Dc().stn||{},co=n=>(Cc().find(t=>t.id===n)||{}).name||n,G_=[[/jacket|coat|leather|puffer/,["Jackets"],"jackets"],[/jean|denim/,["Denim"],"denim"],[/\b(top|tops|tee|tees|shirt|crop|camisole)\b/,["Tops"],"tops"],[/\b(bag|bags|purse|handbag)\b/,["Bags"],"bags"],[/boot|shoe|trainer|footwear|sneaker/,["Footwear"],"footwear"],[/beanie|\bhat\b|headwear|\bcap\b/,["Headwear"],"headwear"],[/skirt/,["Skirts"],"skirts"],[/cargo|trouser|\bpants?\b/,["Trousers"],"trousers"],[/watch/,["Watches"],"watches"],[/camera|console|\btech\b|earphone|headphone|retro/,["Retro tech"],"retro tech"],[/belt|charm|accessor/,["Accessories"],"accessories"]],V_=[[/neon/,"neon"],[/fog|rain/,"fog"],[/aero|outdoor|summer|sun(ny)?/,"aero"],[/frozen|snow|winter/,"frozen"],[/archive|past drop|rare/,"archive"],[/everything|store|all products/,"space"],[/golden|sunset/,"golden"],[/lounge|party|social/,"lounge"],[/aquarium|aqua|underwater/,"aqua"],[/space|station|orbit/,"space"],[/day tower|\bday\b|noon/,"day"]],Jp=n=>n.length<2?n.join(""):n.slice(0,-1).join(", ")+" and "+n[n.length-1],ae=null,jp=0,Xr=null,Ze=0,Pd=0,Kp=0,Xs=Ys.get("rp-pops")!=="0",Dd=null,Qp=Ys.get("rp-greeted")==="1",Hn,bi,Je,bs=document.createElement("div"),Si,Zs,Pc,eU,Nd,SE=matchMedia("(hover:hover) and (pointer:fine)").matches;function W_(){document.body.insertAdjacentHTML("beforeend",`
 <div id="cw" class="chat-ui" data-mode="pick">
  ${Lc.map(n=>`<button type="button" class="cw-c" data-pick="${n.id}" aria-label="Chat with ${n.name}" style="--acc:${n.acc}"><span class="cw-t">${n.name}</span><span class="cw-i" style="aspect-ratio:${n.iw}/${n.ih};--skin:${n.skin};--lipc:${n.lipc}"><img alt="" src="${n.img}"><i class="lip" style="left:${n.mouth[0]/n.iw*100}%;top:${n.mouth[1]/n.ih*100}%;width:${n.mouth[2]*.78/n.iw*100}%;height:${n.mouth[2]*.5/n.ih*100}%"></i>${n.eyes.map(t=>`<i class="lid" style="left:${t[0]/n.iw*100}%;top:${t[1]/n.ih*100}%;width:${t[2]/n.iw*100}%;height:${t[2]*.46/n.ih*100}%"></i>`).join("")}</span></button>`).join("")}
  <div id="chat-p" role="status" hidden><b></b><span></span></div>
  <section id="chat" role="dialog" aria-label="Restore Point guide" hidden>
   <header class="ch-h"><span class="ch-t"></span><div class="ch-b"><button type="button" data-ch="pop" title="Toggle pop-ups">Pop-ups: ON</button><button type="button" data-ch="swap">Swap</button><button type="button" data-ch="x" aria-label="Close chat">&times;</button></div></header>
   <div class="ch-log" aria-live="polite"></div><div class="ch-chips"></div>
   <form class="ch-in" autocomplete="off"><input type="text" maxlength="160" placeholder="Ask me something" aria-label="Message"><button type="submit">Send</button></form>
  </section>
 </div>`),Hn=Qi("#cw"),bi=Qi("#chat-p"),Je=Qi("#chat"),Si=Je.querySelector(".ch-log"),Zs=Je.querySelector(".ch-chips"),Pc=Je.querySelector(".ch-in input"),eU=Je.querySelector(".ch-in"),Nd=Je.querySelector(".ch-t"),["keydown","keyup","keypress","wheel","touchstart","touchmove"].forEach(n=>{Je.addEventListener(n,t=>t.stopPropagation(),{passive:!0})}),Je.addEventListener("keydown",n=>{n.key==="Escape"&&(n.stopPropagation(),Zr())})}var tU=n=>Lc.find(t=>t.id===n);function Fd(){Hn.style.setProperty("--acc",ae?ae.acc:"#9fe8ff")}var vs=null;function q_(n){if(!Wr())try{vs||(vs=new(window.AudioContext||window.webkitAudioContext)),vs.state==="suspended"&&vs.resume();let t=vs.createOscillator(),e=vs.createGain(),i=vs.currentTime;t.type="square",t.frequency.setValueAtTime(n.pitch*(.85+Math.random()*.5),i),e.gain.setValueAtTime(.022,i),e.gain.exponentialRampToValueAtTime(8e-4,i+.07),t.connect(e),e.connect(vs.destination),t.start(i),t.stop(i+.08)}catch{}}function $_(n){let t;/[aeiouAEIOU]/.test(n)?t=.65+Math.random()*.35:/[bpmBPM]/.test(n)?t=.04:/[a-z0-9]/i.test(n)?t=.28+Math.random()*.25:t=0,bs.style.setProperty("--mo",t.toFixed(2))}function X_(){let n=()=>{Hn.classList.add("blink"),setTimeout(()=>{Hn.classList.remove("blink"),Math.random()<.2&&setTimeout(()=>{Hn.classList.add("blink"),setTimeout(()=>Hn.classList.remove("blink"),120)},170)},130),setTimeout(n,2200+Math.random()*3200)};setTimeout(n,2500)}function Nc(n,t){let e=document.createElement("div");return e.className="ch-m "+n,e.textContent=t||"",Si.appendChild(e),Si.scrollTop=Si.scrollHeight,e}function Y_(n){bs.classList.remove("m-happy","m-think","m-wow"),!(!n||Ic)&&(bs.offsetWidth,bs.classList.add("m-"+n))}function Z_(n,t){return new Promise(e=>{if(Ic)return n.textContent=t,e();let i=0,s=++jp;Xr={skip:!1};let r=Xr;bs.classList.add("talk");let a=()=>{if(r.skip||s!==jp||i>=t.length)return n.textContent=t,bs.classList.remove("talk"),bs.style.setProperty("--mo","0"),Xr===r&&(Xr=null),Si.scrollTop=Si.scrollHeight,e();i++,n.textContent=t.slice(0,i);let o=t[i-1];$_(o),/[a-z0-9]/i.test(o)&&i%2===0&&q_(ae),Si.scrollTop=Si.scrollHeight,setTimeout(a,/[.!?]/.test(o)?210:/[,;:]/.test(o)?110:24)};a()})}async function Ve(n,t){let e=Ze;Array.isArray(n)||(n=[n]),Zs.innerHTML="",t&&Y_(t);for(let i of n){if(e!==Ze)return;let s=Nc("c");await Z_(s,i),await H_(Ic?0:180)}}function Nn(n){Zs.innerHTML="",n.forEach(([t,e])=>{let i=document.createElement("button");i.type="button",i.textContent=t,i.addEventListener("click",()=>{Ss(),Nc("u",t),e()}),Zs.appendChild(i)})}function Ss(){Xr&&(Xr.skip=!0)}var qr=()=>[["What should I wear?",()=>_n("fit")],["Show me around",()=>_n("nav")],["Delivery",()=>_n("ship")],["Returns",()=>_n("returns")],["Sizing",()=>_n("size")],["Surprise me",()=>_n("surprise")],["Tell me a joke",()=>_n("joke")]],Ms=["Back to menu",()=>_n("menu")];function nU(){let n=document.body;if(n.classList.contains("clo")){let t=Qi("[data-clx]");t&&t.click()}if(n.classList.contains("cat")){let t=Qi(".cat-x");t&&t.click()}}function J_(n){Zr(),nU();let t=Cc().findIndex(s=>s.id===n);if(t<0)return;let e=Qi("#split"),i=e&&e.classList.contains("on")&&!e.classList.contains("out");if(i){let s=e.querySelector('[data-split="theme"]');s&&s.click()}setTimeout(()=>{if(n==="closet"){let r=Qi("[data-closet]");r&&r.click();return}let s=Qi(`#list a[data-go="${t+1}"]`);s&&s.click()},i?900:300)}async function _n(n,t){Ss();let e=++Ze;if(Zs.innerHTML="",n==="menu"){await Ve(["What else can I help with?"]),e===Ze&&Nn(qr());return}if(n==="greet"){await Ve($r(ae,"greet"),"happy"),e===Ze&&Nn(qr());return}if(["ship","returns","size","price","promo","support"].includes(n)){await Ve([$r(ae,"lead_"+n)].concat(k_[n]),"think"),e===Ze&&Nn([Ms,["Show me around",()=>_n("nav")]]);return}if(n==="joke"){await Ve(Yn(ae,"joke"),"happy"),e===Ze&&Nn([["Another one",()=>_n("joke")],Ms]);return}if(n==="bio"){await Ve($r(ae,"bio")),e===Ze&&Nn([Ms]);return}if(n==="thanks"){await Ve(Yn(ae,"thanks"),"happy"),e===Ze&&Nn(qr());return}if(n==="bye"){await Ve(Yn(ae,"bye"),"happy"),e===Ze&&Nn([["Back to menu",()=>_n("menu")]]);return}if(n==="fallback"){await Ve(Yn(ae,"fallback"),"think"),e===Ze&&Nn(qr());return}if(n==="nav"){if(await Ve($r(ae,"nav_ask")),e!==Ze)return;Nn([["Night city",()=>Mi("neon")],["Rainy day",()=>Mi("fog")],["Summer",()=>Mi("aero")],["Snow",()=>Mi("frozen")],["Everything",()=>Mi("space")],["Past drops",()=>Mi("archive")],["All studios",()=>Mi("all")],Ms]);return}if(n==="surprise"){let i=ho(Rc());if(!i){await Ve(Yn(ae,"empty"));return}if(await Ve(Yn(ae,"surprise_ask"),"happy"),await Ve(`The ${i.name}. It's in ${lo()[i.st]||co(i.st)}. (Prototype piece, price TBC.)`),e!==Ze)return;Nn([[`Take me to ${lo()[i.st]||co(i.st)}`,()=>Mi(i.st)],["Another one",()=>_n("surprise")],Ms]);return}if(n==="fit"){let i=l=>Rc().filter(c=>l.includes(c.cat)),s=ho(i(["Tops","Jackets"])),r=ho(i(["Denim","Trousers","Skirts"])),a=ho(i(["Footwear","Headwear","Bags","Accessories"])),o=[s,r,a].filter(Boolean);if(!o.length){await Ve(Yn(ae,"empty"));return}if(await Ve(Yn(ae,"fit_ask"),"happy"),await Ve(o.map(l=>l.name).join(" + ")+"."),await Ve("All prototype pieces, so no prices yet."),e!==Ze)return;Nn([["Another fit",()=>_n("fit")],[`Take me to ${lo()[o[0].st]||co(o[0].st)}`,()=>Mi(o[0].st)],Ms]);return}if(n==="find"){let{cats:i,label:s}=t,r=Rc().filter(l=>i.includes(l.cat));if(!r.length){await Ve(`I don't have any ${s} in the prototype yet.`,"think"),e===Ze&&Nn(qr());return}let a={};r.forEach(l=>{(a[l.st]=a[l.st]||[]).push(l)});let o=Object.keys(a);if(await Ve(`I've got ${r.length} ${s}: ${Jp(r.slice(0,3).map(l=>l.name))}${r.length>3?" and more":""}.`,"happy"),await Ve(`They're in ${Jp(o.map(l=>lo()[l]||co(l)))}.`),e!==Ze)return;Nn(o.slice(0,2).map(l=>[`Take me to ${lo()[l]||co(l)}`,()=>Mi(l)]).concat([Ms]));return}}async function Mi(n){if(Ss(),Ze++,n==="all"){await Ve(Yn(ae,"went")),Zr(),nU(),setTimeout(()=>{let i=Qi('#topnav [data-go="1"]');i&&i.click()},250);return}let t=n==="space"||n==="archive"||Rc().some(i=>i.st===n);await Ve(Ac[n]?Ac[n][ae.id]||Ac[n].jay:Yn(ae,"went"),"happy"),!t&&n!=="closet"&&await Ve(Yn(ae,"empty")),Ze===Ze&&Nn([["Take me there",()=>{Nc("c","").textContent=Yn(ae,"went"),J_(n)}],["Pick another",()=>_n("nav")],Ms])}function j_(n){let t=n.toLowerCase().trim();if(!t)return;for(let[i,s,r]of G_)if(i.test(t)&&!/\b(deliver|return|size)/.test(t))return _n("find",{cats:s,label:r});for(let[i,s]of V_)if(i.test(t)&&/(go|take|show|where|room|studio|visit|open|see)/.test(t))return Mi(s);let e=[[/(swap|switch|other guide|change (guide|character)|someone else)/,()=>{sU()}],[/(deliver|shipping|postage|dispatch|track|arrive|how long|when will)/,"ship"],[/(return|refund|exchange|send (it )?back|money back)/,"returns"],[/(\bsize|sizing|\bfit\b|fits|measure|waist|petite|too (big|small|tight|loose))/,"size"],[/(price|cost|how much|£|cheap|expensive|afford)/,"price"],[/(discount|promo|voucher|coupon|sale\b|offer)/,"promo"],[/(joke|funny|make me laugh)/,"joke"],[/(who are you|your name|what are you|are you (a )?(real|bot|ai|human|person)|about you)/,"bio"],[/(thanks|thank you|cheers|\bta\b)/,"thanks"],[/(bye|goodbye|see ya|\bcya\b|later)/,"bye"],[/(help|support|contact|email|human|order status|my order|problem|issue|complain)/,"support"],[/(outfit|what should i wear|\bwear\b|style me|fit for)/,"fit"],[/(surprise|random|recommend|suggest|anything|best seller)/,"surprise"],[/(where|show me around|tour|rooms?|studios?|go to|take me|navigate|lost)/,"nav"],[/^(hi|hey|hello|yo|sup|hiya|heya)\b/,"greet"]];for(let[i,s]of e)if(i.test(t))return typeof s=="function"?s():_n(s);_n("fallback")}function Yr(){Hn.dataset.mode=ae?"solo":"pick",Hn.querySelectorAll(".cw-c").forEach(n=>{let t=ae&&n.dataset.pick===ae.id;n.classList.toggle("solo",!!t),n.classList.toggle("gone",!!ae&&!t),t&&(bs=n)}),Hn.classList.toggle("open",!Je.hidden)}function iU(n,t){ae=n,Ys.set("rp-chat-char",n.id),Fd(),Yr(),Nd.textContent=n.name,Je.style.setProperty("--acc",n.acc),t&&(Si.innerHTML="",Zs.innerHTML="",Ss(),++Ze,Ve([].concat($r(n,"greet")),"happy").then(()=>{Nn(qr())}))}function sU(){Ss(),++Ze,Zr(),ae=null,Ys.set("rp-chat-char",""),Fd(),Yr(),bi.hidden=!0,Bd("Pick who you want as your guide.","Restore Point",!0)}function Id(){!ae||!Je.hidden||(bi.hidden=!0,Je.hidden=!1,document.body.classList.add("chat-open"),Yr(),Si.children.length||iU(ae,!0),setTimeout(()=>{Pc.focus({preventScroll:!0})},60))}function Zr(){Je.hidden||(Je.hidden=!0,Ss(),document.body.classList.remove("chat-open"),Yr())}function Bd(n,t,e){if(!e&&(!Xs||!Je.hidden))return;let i=performance.now();!e&&i-Pd<25e3&&Pd||(Pd=i,bi.querySelector("b").textContent=t||(ae?ae.name:"Guide"),bi.querySelector("span").textContent=n,bi.hidden=!1,bi.classList.remove("in"),bi.offsetWidth,bi.classList.add("in"),Hn.classList.add("hi"),clearTimeout(Dd),Dd=setTimeout(()=>{bi.hidden=!0,Hn.classList.remove("hi")},7500))}function Ld(){bi.hidden=!0,Hn.classList.remove("hi"),clearTimeout(Dd)}function K_(n){let t=ae||Lc[0],e=Ac[n];e&&Bd(e[t.id]||e.jay,t.name)}function Q_(){setInterval(()=>{let n=Dc();if(!n.ctx)return;let t=n.ctx();if(!t.live)return;let e=t.openIdx&&(t.entered||t.ov)?t.openIdx:0;e!==Kp&&(Kp=e,e&&Cc()[e-1]&&K_(Cc()[e-1].id))},500)}function rU(){if(!Lc.length)return;W_();let n=tU(Ys.get("rp-chat-char"));n&&(ae=n,Nd.textContent=n.name,Je.style.setProperty("--acc",n.acc)),Fd(),Yr(),Hn.addEventListener("click",e=>{let i=e.target.closest("[data-pick]");if(i){let s=tU(i.dataset.pick);Ld(),(!ae||ae.id!==s.id)&&(iU(s,!1),Yr(),Si.innerHTML="",Zs.innerHTML=""),Je.hidden&&Id();return}e.target.closest("#chat-p")&&(Ld(),Id())}),Je.addEventListener("click",e=>{let i=e.target.closest("[data-ch]");if(i){let s=i.dataset.ch;s==="x"?(tv=performance.now()+1500,Zr()):s==="swap"?sU():s==="pop"&&(Xs=!Xs,Ys.set("rp-pops",Xs?"1":"0"),i.textContent="Pop-ups: "+(Xs?"ON":"OFF"),Xs||Ld());return}e.target.closest(".ch-m.c")&&Ss()}),Je.querySelector("[data-ch=pop]").textContent="Pop-ups: "+(Xs?"ON":"OFF"),eU.addEventListener("submit",e=>{e.preventDefault();let i=Pc.value.trim();!i||!ae||(Pc.value="",Ss(),Nc("u",i),j_(i))});let t=setInterval(()=>{document.body.classList.contains("live")&&(clearInterval(t),Hn.classList.add("live"),setTimeout(()=>{!Qp&&Je.hidden&&(Qp=!0,Ys.set("rp-greeted","1"),Bd(ae?Yn(ae,"nudge"):"Hi! Pick a guide and I will show you around.",ae?ae.name:"Restore Point",!0))},6500))},400);Q_(),Ic||X_(),window.__chat={open:Id,close:Zr,state:()=>({ch:ae&&ae.id,open:!Je.hidden})}}var tv=0;var Ni={quad:[[787.4079422382672,407.599486521181],[1824.346570397112,268.9602053915276],[1824.346570397112,812.4261874197689],[787.4079422382672,657.1501925545572]]};var aU={quad:[[787.4079422382672,407.599486521181],[1824.346570397112,268.9602053915276],[1824.346570397112,812.4261874197689],[787.4079422382672,657.1501925545572]]};var Od={tang:[[0,0,291,260],[291,0,291,260],[582,0,291,260],[873,0,291,260],[1164,0,291,260],[1455,0,291,260]],clown:[[1746,0,291,260],[2037,0,291,260],[0,260,291,260],[291,260,291,260],[582,260,291,260],[873,260,291,260]],yellow:[[1164,260,291,260],[1455,260,291,260],[1746,260,291,260],[2037,260,291,260],[0,520,291,260],[291,520,291,260]],angel:[[582,520,291,260],[873,520,291,260],[1164,520,291,260],[1455,520,291,260],[1746,520,291,260],[2037,520,291,260]],tetra:[[0,780,291,260],[291,780,291,260],[582,780,291,260],[873,780,291,260],[1164,780,291,260],[1455,780,291,260]],anthias:[[1746,780,291,260],[2037,780,291,260],[0,1040,291,260],[291,1040,291,260],[582,1040,291,260],[873,1040,291,260]],jelly0:[[1164,1040,240,440],[1404,1040,240,440],[1644,1040,240,440],[1884,1040,240,440],[2124,1040,240,440],[0,1480,240,440]],jelly1:[[240,1480,240,440],[480,1480,240,440],[720,1480,240,440],[960,1480,240,440],[1200,1480,240,440],[1440,1480,240,440]],jelly2:[[1680,1480,240,440],[1920,1480,240,440],[2160,1480,240,440],[0,1920,240,440],[240,1920,240,440],[480,1920,240,440]]};var Js={cx:1344,cy:324,w:297,h:297,x0:1195,y0:175};window.__mv=si;var mt=n=>document.querySelector(n),rv=n=>[...document.querySelectorAll(n)],De=matchMedia("(prefers-reduced-motion: reduce)").matches,av=matchMedia("(hover: none)").matches,bU={get(n){try{return sessionStorage.getItem(n)}catch{return null}},set(n,t){try{sessionStorage.setItem(n,t)}catch{}}},we=[{id:"day",n:"01",name:"Day Tower",tag:"Summer noon",blurb:"The Neon Tower city in full sun. Clean tops and easy cargos.",cats:["White tees", "Overshirts", "Cargos"]},{id:"golden",n:"02",name:"Golden Hour",tag:"Summer, last light",blurb:"The city turns amber for an hour. Washed denim and a bag to carry it.",cats:["Knits", "Denim", "Jackets"]},{id:"fog",n:"03",name:"Fog Glass",tag:"Autumn rain",blurb:"A glass studio above a rainy city. Faux leather jackets and bags.",cats:["Shell jackets", "Layers", "Bags"]},{id:"frozen",n:"04",name:"Frozen",tag:"Winter, first snow",blurb:"Cold light and soft frost. Boots, beanies and a fur collar.",cats:["Knitwear", "Puffers", "Beanies"]},{id:"aero",n:"05",name:"Aero Outdoors",tag:"Spring, 2005",blurb:"Bright water, bubbles and green hills. Denim skirts and belts for the first warm days.",cats:["Tees", "Shorts", "Swim"]},{id:"neon",n:"06",name:"Neon Tower",tag:"After dark",blurb:"Night city, wet neon, chrome. Cameras, watches and gadgets.",cats:["Hoodies", "Graphic tees", "Caps"]},{id:"space",n:"07",name:"The Store",tag:"Every piece",blurb:"Every piece in one room. Drift through the whole collection, then filter by room or type.",cats:["All rooms", "All types"]},{id:"lookbook",n:"08",name:"Lookbook",tag:"Scenes and models",blurb:"Step inside to browse the gallery: every room, and outfits on the crew.",cats:["Rooms", "Models"]},{id:"aqua",n:"09",name:"Aquarium",tag:"Ten metres down",blurb:"Ten metres down. Bubbles, light shafts and bright fish. A scene to explore, no shop yet.",cats:["Swim", "Mesh tops", "Accessories"]},{id:"lounge",n:"10",name:"Social Lounge",tag:"Friday, 9pm",blurb:"The loft after dark with everyone in it. A scene to explore, no shop yet.",cats:["Streetwear", "Cargos", "Puffers"]},{id:"archive",n:"11",name:"The Archive",tag:"Dark Y2K",blurb:"Past drops and one-offs will live here. A scene to explore for now.",cats:["Past drops", "Denim", "Rare"]},{id:"desert",n:"12",name:"Desert Window",tag:"Golden hour, last light",blurb:"Dunes at sunset through the loft glass. A scene to explore, no shop yet.",cats:["Dunes", "Sunset"]},{id:"forest",n:"13",name:"Forest Window",tag:"Misty morning",blurb:"Cloud forest at first light through the loft glass. A scene to explore, no shop yet.",cats:["Mist", "Canopy"]},{id:"coast",n:"14",name:"Coastal Window",tag:"Turquoise daytime",blurb:"Clear water and a long beach through the loft glass. A scene to explore, no shop yet.",cats:["Sea", "Sun"]}],ov=mt("#layers");ov.innerHTML=we.map(n=>`<div class="layer" id="l-${n.id}" data-style="${n.id}"><div class="sc" id="s-${n.id}">
  <div class="bg"></div><div class="fx"></div><canvas class="wx"></canvas>
  <div class="inner"><p class="eyebrow">Studio ${n.n} / ${String(we.length).padStart(2,"0")} &nbsp; ${n.tag}</p><h2>${n.name}</h2><p class="blurb">${n.blurb}</p>
  <ul class="cats">${n.cats.map(t=>`<li>${t}</li>`).join("")}</ul>
  <button class="enter" data-open="${n.id}"><span>Enter studio</span><i>&rarr;</i></button></div></div></div>`).join("");mt("#list").innerHTML=we.map((n,t)=>`<a href="#" data-go="${t+1}">${n.name}</a>`).join("");mt("#meta").innerHTML=we.map((n,t)=>`<div data-m="${t+1}"><span class="m1">${n.cats.join(", ")}</span><span class="m2">${n.tag}</span><span class="m3">${n.n}/08</span></div>`).join("");var lv=mt("#fv-skyc"),oU=[[0,0],[1920,0],[1920,1080],[0,1080]];function lU(n,t){let e=[],i=[];for(let r=0;r<4;r++){let[a,o]=n[r],[l,c]=t[r];e.push([a,o,1,0,0,0,-l*a,-l*o]),i.push(l),e.push([0,0,0,a,o,1,-c*a,-c*o]),i.push(c)}for(let r=0;r<8;r++){let a=r;for(let o=r+1;o<8;o++)Math.abs(e[o][r])>Math.abs(e[a][r])&&(a=o);[e[r],e[a]]=[e[a],e[r]],[i[r],i[a]]=[i[a],i[r]];for(let o=0;o<8;o++){if(o===r)continue;let l=e[o][r]/e[r][r];for(let c=r;c<8;c++)e[o][c]-=l*e[r][c];i[o]-=l*i[r]}}let s=i.map((r,a)=>r/e[a][a]);return`matrix3d(${s[0]},${s[3]},0,${s[6]},${s[1]},${s[4]},0,${s[7]},0,0,1,0,${s[2]},${s[5]},0,1)`}var tn={};function cv(n,t,e){let i={q:t,R:(t[1][0]-t[0][0]+(t[2][0]-t[3][0]))/2/1920,box:document.createElement("div"),skyc:mt("#"+n+"-skyc"),skyf:mt("#"+n+"-skyf"),room:mt("#"+n+"-room"),occ:mt("#"+n+"-occ"),tv:mt("#"+n+"-tv"),u:-1};return n==="xv"&&(i.cv=document.createElement("canvas"),i.cv.width=1920,i.cv.height=1080,i.wk={x:i.cv.getContext("2d"),W:1920,H:1080,fsd:48}),n==="qv"&&(i.cv=document.createElement("canvas"),i.cv.width=1920,i.cv.height=1080,i.aq={x:i.cv.getContext("2d")}),n==="sv"&&(i.cv=document.createElement("canvas"),i.cv.width=1920,i.cv.height=1080,i.sp={x:i.cv.getContext("2d")}),i.box.className="rvbox",(n==="qv"||n==="sv"?[i.skyc,i.cv,i.skyf,i.room,i.occ]:[i.skyc,i.skyf,i.cv,i.room,i.occ,i.tv]).forEach(s=>{s&&(s.hidden=!1,i.box.appendChild(s))}),mt(e).appendChild(i.box),i}[["desert","yd"],["forest","yf"],["coast","yc"]].forEach(([k,n])=>{let b={desert:"gv",forest:"fv",coast:"dv"}[k];["room","occ"].forEach(t=>{let e=document.createElement("img");e.id=n+"-"+t;e.alt="";e.hidden=!0;e.src=document.getElementById(b+"-"+t).src;document.body.appendChild(e)})});[["desert","yd",Ni.quad],["forest","yf",Ni.quad],["coast","yc",Ni.quad],["day","dv",Ni.quad],["golden","gv",Ni.quad],["neon","rv",Ni.quad],["fog","fv",aU.quad],["aero","av",Ni.quad],["lounge","lv",Ni.quad],["aqua","qv",Ni.quad],["space","sv",Ni.quad],["frozen","zv",Ni.quad],["archive","xv",Ni.quad]].forEach(([n,t,e])=>{tn[we.findIndex(i=>i.id===n)+1]=cv(t,e,"#s-"+n+" .bg")});var hv={drops:[],streaks:[],n:0};{let n={fog:0,frozen:230,aero:30,day:46,golden:60,lounge:70};Object.keys(n).forEach(t=>{let e=tn[we.findIndex(r=>r.id===t)+1];if(!e)return;let i=document.createElement("canvas");i.width=1920,i.height=1080,e.cv=i,e.box.insertBefore(i,e.room);let s={id:t,x:i.getContext("2d"),P:[],W:1920,H:1080,rs:t==="fog"?hv:null};for(let r=0;r<n[t];r++)s.P.push({x:Math.random()*1920,y:Math.random()*1080,v:.5+Math.random()*1.5,r:t==="aero"?4+Math.random()*10:t==="frozen"?1+Math.random()*3.2:.7+Math.random()*2.6,a:Math.random()*6.3});e.wx=s})}var fo=we.findIndex(n=>n.id==="archive")+1;(mt("#s-lookbook .bg")||{}).innerHTML=["dv","gv","rv","fv","av","lv","qv","sv","zv"].map((n,t)=>`<div class="lbt" data-n="LOOK ${String(t+1).padStart(2,"0")}" style="background-image:url(${mt("#"+n+"-skyc").src})"></div>`).join("");var Xc=!1;function SU(n){Xc=n,$e("tv"),tn[fo].u=-1;let t=mt("#tvtog");t&&(t.textContent="TV screen: "+(n?"ON":"OFF"))}function jd(){let n=`translate(-50%,-50%) scale(${Math.max(innerWidth/1920,innerHeight/1080)})`;Object.values(tn).forEach(t=>t.box.style.transform=n)}function dv(n,t){if(Math.abs(t-n.u)<2e-4)return;n.u=t;let e=(Math.pow(n.R,t)-1)/(n.R-1),i=oU.map((a,o)=>[a[0]+(n.q[o][0]-a[0])*e,a[1]+(n.q[o][1]-a[1])*e]),s=lU(oU,i),r=lU(n.q,i);if(n.skyc.style.transform=s,n.skyf.style.transform=s,n.cv&&(n.cv.style.transform=s),n.room.style.transform=r,n.occ.style.transform=r,n.skyf.style.opacity=1-Ks(.04,.34,t),n.occ.style.opacity=Ks(.12,.42,t),n.hs){n.hs.style.transform=r;let a=Ks(.9,1,t);n.hs.style.opacity=a,n.hs.style.pointerEvents=a>.9?"auto":"none"}n.tv&&(n.tv.style.transform=r,n.tv.style.opacity=n===tn[fo]&&Xc?Ks(.12,.42,t):0)}addEventListener("resize",jd);jd();Object.values(tn).forEach(n=>[n.skyc,n.skyf,n.room,n.occ,n.tv].forEach(t=>{t&&t.decode&&t.decode().catch(()=>{})}));var Le={t0:0,last:0,fish:null,jel:null,bub:null,snow:null,spr:null,bimg:null};function uv(){Le.spr=mt("#qv-spr");let n=Math.random,t=1920,e=1080,i=Object.keys(Od).filter(l=>!l.startsWith("jelly"));Le.fish=[];let s=(l,c)=>{let h=n()<.5?-1:1;return{k:l,z:c,dir:h,x:n()*t,y:e*(.12+n()*.66),sp:(26+n()*60)*(.5+c*.7)*h,sc:.2+c*.42,ph:n()*6.3,bob:6+n()*16,bf:.4+n()*.8,fps:5+n()*4,tint:c}};for(let l=0;l<16;l++){let c=n();Le.fish.push(s(i[l%i.length],c))}for(let l=0;l<2;l++){let c=["tetra","anthias","yellow"][l],h=n()*t,d=e*(.25+n()*.4),f=l%2?-1:1,u=(40+n()*30)*f;for(let m=0;m<7;m++)Le.fish.push({k:c,z:.45,dir:f,x:h+(n()-.5)*260,y:d+(n()-.5)*120,sp:u*(.9+n()*.2),sc:.26+n()*.06,ph:n()*6.3,bob:5+n()*8,bf:.5+n()*.5,fps:7+n()*3,tint:.45})}Le.fish.sort((l,c)=>l.z-c.z),Le.jel=[];for(let l=0;l<4;l++)Le.jel.push({k:"jelly"+l%3,x:n()*t,y:e*(.1+n()*.55),vy:-(5+n()*9),sc:.45+n()*.4,ph:n()*6.3,fps:2.2+n()*1.2,dr:(n()-.5)*12});Le.bub=[];for(let l=0;l<70;l++)Le.bub.push(EU(!0));Le.snow=[];for(let l=0;l<110;l++)Le.snow.push({x:n()*t,y:n()*e,r:.8+n()*2.2,v:3+n()*8,ph:n()*6.3,a:.12+n()*.3});let r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d"),o=a.createRadialGradient(64,64,40,64,64,62);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.82,"rgba(190,245,255,.18)"),o.addColorStop(1,"rgba(255,255,255,.75)"),a.fillStyle=o,a.beginPath(),a.arc(64,64,62,0,6.2832),a.fill(),o=a.createRadialGradient(44,40,2,44,40,26),o.addColorStop(0,"rgba(255,255,255,.95)"),o.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=o,a.beginPath(),a.arc(44,40,26,0,6.2832),a.fill(),a.strokeStyle="rgba(255,255,255,.35)",a.lineWidth=4,a.beginPath(),a.arc(64,64,52,.5,1.4),a.stroke(),Le.bimg=r}function EU(n){let t=Math.random;return{x:t()*1920,y:n?t()*1080:1100+t()*200,r:3+Math.pow(t(),2.4)*30,v:30+t()*60,ph:t()*6.3,wf:.8+t()*1.6,wa:4+t()*14}}function fv(n){if(!n)return;if(!Le.fish){let h=mt("#qv-spr");if(!h||!h.complete)return;uv()}let t=performance.now()/1e3,e=Math.min(.05,Le.last?t-Le.last:.016);if(Le.last=t,Uo&&(Le.skip=!Le.skip))return;let i=n.x,s=1920,r=1080,a=De?0:t,o=De?0:e;i.clearRect(0,0,s,r),i.save(),i.globalCompositeOperation="lighter";for(let h=0;h<5;h++){let d=s*(.1+.2*h)+Math.sin(a*.25+h*1.7)*80,f=.05+.035*Math.sin(a*.4+h*2.1),u=90+40*Math.sin(a*.3+h),m=i.createLinearGradient(d,0,d-260,r*.9);m.addColorStop(0,`rgba(210,255,255,${f*1.6})`),m.addColorStop(1,"rgba(210,255,255,0)"),i.fillStyle=m,i.beginPath(),i.moveTo(d-u,0),i.lineTo(d+u,0),i.lineTo(d+u-330,r*.9),i.lineTo(d-u-330,r*.9),i.fill()}i.restore();let l=Od,c=(h,d,f,u,m,y,U,p)=>{let _=l[h][d];_&&(i.save(),i.globalAlpha=p,i.translate(f,u),U&&i.rotate(U),i.scale(y?-m:m,m),i.drawImage(Le.spr,_[0],_[1],_[2],_[3],-_[2]/2,-_[3]/2,_[2],_[3]),i.restore())};for(let h of Le.jel)h.y+=h.vy*o,h.x+=h.dr*o*Math.sin(a*.3+h.ph),h.y<-300&&(h.y=r+300,h.x=Math.random()*s),c(h.k,Math.floor(a*h.fps+h.ph)%6,h.x,h.y,h.sc,!1,Math.sin(a*.4+h.ph)*.06,.88);for(let h of Le.fish){h.x+=h.sp*o;let d=190*h.sc+40;h.sp>0&&h.x>s+d?(h.x=-d,h.y=r*(.1+Math.random()*.68)):h.sp<0&&h.x<-d&&(h.x=s+d,h.y=r*(.1+Math.random()*.68));let f=h.y+Math.sin(a*h.bf+h.ph)*h.bob,u=Math.cos(a*h.bf+h.ph)*h.bob*h.bf,m=Math.floor(a*h.fps+h.ph)%6,y=.55+.45*h.z;c(h.k,m,h.x,f,h.sc,h.sp<0,Math.atan2(u,Math.abs(h.sp))*(h.sp<0?-1:1),Math.min(1,y))}for(let h=0;h<Le.bub.length;h++){let d=Le.bub[h];d.y-=d.v*o*(.6+d.r/40),d.x+=Math.sin(a*d.wf+d.ph)*d.wa*o,d.y<-60&&(Le.bub[h]=EU(!1));let f=d.r*2.2;i.globalAlpha=.55+.4*Math.min(1,d.r/20),i.drawImage(Le.bimg,d.x-f/2,d.y-f/2,f,f)}i.globalAlpha=1,i.fillStyle="#e8ffff";for(let h of Le.snow)h.y-=h.v*o*.4,h.x+=Math.sin(a*.5+h.ph)*6*o,h.y<-5&&(h.y=r+5,h.x=Math.random()*s),i.globalAlpha=h.a,i.beginPath(),i.arc(h.x,h.y,h.r,0,6.2832),i.fill();i.globalAlpha=1}var oe={ok:!1,last:0,skip:!1};function pv(){let n=mt("#sv-tex"),t=mt("#sv-cld");if(!n||!t||!n.complete||!t.complete||!n.naturalWidth||!t.naturalWidth)return!1;let e=2048,i=1024,s=P=>{let L=document.createElement("canvas");L.width=e,L.height=i;let A=L.getContext("2d",{willReadFrequently:!0});return A.drawImage(P,0,0,e,i),A.getImageData(0,0,e,i).data},r=s(n),a=s(t);oe.tw=e,oe.tx=r,oe.cl=new Uint8Array(e*i);for(let P=0;P<e*i;P++)oe.cl[P]=a[P*4];let o=960,l=540,c=.16*o,h=1.3*l,d=1.02*l,f=.45,u=Math.cos(f),m=Math.sin(f),y=-.9,U=.75,p=.42,_=.62,x=Math.hypot(U,p,_);U/=x,p/=x,_/=x;let v=[],b=[],M=[],g=[],S=[],C=[],E=[],T=[];for(let P=0;P<l;P++)for(let L=0;L<o;L++){let A=(L+.5-c)/d,D=(P+.5-h)/d,O=A*A+D*D,N=Math.sqrt(O),V=(1-N)*d+.5;if(V<=0)continue;let G=Math.sqrt(Math.max(0,1-O)),j=-D*u+G*m,Z=D*m+G*u,Y=Math.asin(Math.max(-1,Math.min(1,j))),z=((Math.atan2(A,Z)+y)/(2*Math.PI)+.5)%1;z<0&&(z+=1);let K=Math.min(i-1,Math.max(0,Math.floor((.5-Y/Math.PI)*i))),lt=Math.max(-1,Math.min(1,A*U-D*p+G*_)),ht=Math.pow(Math.max(0,Math.min(1,lt*1.5+.18)),.8),ct=Math.max(0,Math.min(1,1-G)),dt=Math.pow(ct,2.4)*Math.max(0,Math.min(1,lt*1.2+.5)),Ot=Math.pow(ct,9);v.push((P*o+L)*4),b.push(z*e),M.push(K*e),g.push(.04+ht),S.push(dt*.28*1.1+Ot*.6*.6),C.push(dt*.58*1.1+Ot*.85*.6),E.push(dt*1.1+Ot*.6),T.push(Math.round(Math.min(1,V)*255))}oe.n=v.length,oe.pi=Int32Array.from(v),oe.u0=Float32Array.from(b),oe.vr=Int32Array.from(M),oe.m=Float32Array.from(g),oe.ar=Float32Array.from(S),oe.ag=Float32Array.from(C),oe.ab=Float32Array.from(E),oe.al=Uint8Array.from(T),oe.lut=new Uint8Array(1024);for(let P=0;P<1024;P++)oe.lut[P]=Math.round(255*(1-Math.exp(-1.5*(P/1023*1.4))));return oe.ec=document.createElement("canvas"),oe.ec.width=o,oe.ec.height=l,oe.ectx=oe.ec.getContext("2d"),oe.img=oe.ectx.createImageData(o,l),oe.moon=mt("#sv-moon"),oe.ok=!0,!0}function Uv(n){if(!n||!oe.ok&&!pv())return;let t=performance.now()/1e3;if(t-oe.last<.032||Uo&&(oe.skip=!oe.skip))return;oe.last=t;let e=De?0:t,i=n.x,s=oe.tw,r=oe.tx,a=oe.cl,o=oe.img.data,l=oe.lut,c=1023/1.4,h=-e*.025*s/(2*Math.PI),d=-e*.034*s/(2*Math.PI),{n:f,pi:u,u0:m,vr:y,m:U,ar:p,ag:_,ab:x,al:v}=oe;for(let C=0;C<f;C++){let E=(m[C]+h)%s;E<0&&(E+=s);let T=E|0,P=E-T,L=T+1===s?0:T+1,A=(y[C]+T)*4,D=(y[C]+L)*4,O=(m[C]+d)%s;O<0&&(O+=s);let N=O|0,V=O-N,G=N+1===s?0:N+1,j=y[C],Z=(a[j+N]*(1-V)+a[j+G]*V)*(.75/255),Y=1-Z,rt=U[C],z=((r[A]*(1-P)+r[D]*P)/255*Y+Z)*rt+p[C],K=((r[A+1]*(1-P)+r[D+1]*P)/255*Y+Z)*rt+_[C],lt=((r[A+2]*(1-P)+r[D+2]*P)/255*Y+Z)*rt+x[C];z>1.4&&(z=1.4),K>1.4&&(K=1.4),lt>1.4&&(lt=1.4);let ht=u[C];o[ht]=l[z*c|0],o[ht+1]=l[K*c|0],o[ht+2]=l[lt*c|0],o[ht+3]=v[C]}oe.ectx.putImageData(oe.img,0,0),i.clearRect(0,0,1920,1080),i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high",i.drawImage(oe.ec,0,0,1920,1080);let b=Math.sin(e*.55)*6+Math.sin(e*.23+1)*3,M=Math.sin(e*.41+.7)*5+Math.sin(e*.17)*2,g=Math.sin(e*.35)*.05,S=1+Math.sin(e*.6)*.012;oe.moon&&oe.moon.complete&&(i.save(),i.translate(Js.cx+b,Js.cy+M),i.rotate(g),i.scale(S,S),i.drawImage(oe.moon,-Js.w/2,-Js.h/2,Js.w,Js.h),i.restore())}var mv={closet:0,space:0,lounge:0,golden:0,aqua:0,lookbook:0,day:0,neon:70,fog:0,aero:0,frozen:160,archive:40,desert:0,forest:0,coast:0},TU=we.map(n=>{let t=mt("#s-"+n.id+" .wx");return{id:n.id,c:t,x:t.getContext("2d"),P:[],W:0,H:0}});function wU(){TU.forEach(n=>{n.W=n.c.width=innerWidth,n.H=n.c.height=innerHeight,n.P=[];for(let t=0;t<mv[n.id];t++)n.P.push({x:Math.random()*n.W,y:Math.random()*n.H,v:.5+Math.random()*1.5,r:.6+Math.random()*2.4,a:Math.random()*6.3})})}addEventListener("resize",()=>{Kd.drops=[],wU()});wU();var Kd={drops:[],streaks:[],n:0};function gv(n){let t=n.W,e=n.H,i=n.rs||Kd;i.drops=[],i.streaks=[];for(let s=0;s<Math.round(t*e/9e3);s++)i.drops.push(AU(t,e,!0));for(let s=0;s<90;s++)i.streaks.push({x:Math.random()*t,y:Math.random()*e,l:8+Math.random()*26,v:9+Math.random()*10})}function AU(n,t,e){let i=2.5+Math.pow(Math.random(),2.2)*9;return{x:Math.random()*n,y:e?Math.random()*t:-i*2,r:i,vy:0,m:i*(.5+Math.random()),trail:[],slide:!1,wait:Math.random()*400}}function xv(n){let{x:t,W:e,H:i}=n,s=n.rs||Kd;t.clearRect(0,0,e,i),s.drops.length||gv(n);let r=Math.max(e/1920,i/1080),a=(e-1920*r)/2,o=(i-1080*r)/2,l=lv;t.lineCap="round";for(let c of s.streaks)t.strokeStyle="rgba(215,235,240,.28)",t.lineWidth=1,t.beginPath(),t.moveTo(c.x,c.y),t.lineTo(c.x-c.l*.12,c.y+c.l),t.stroke(),De||(c.y+=c.v,c.x-=c.v*.12),(c.y>i+40||c.x<-20)&&(c.y=-40,c.x=Math.random()*e+30);for(let c=0;c<s.drops.length;c++){let h=s.drops[c];if(!De){if(!h.slide)h.wait-=1,h.r>5&&h.wait<0&&Math.random()<.004&&(h.slide=!0),Math.random()<4e-4*h.r&&(h.r=Math.min(h.r+.6,12));else if(h.vy=Math.min(h.vy+.05*h.r*.2,4.2),Math.random()<.04&&(h.vy*=.35),h.y+=h.vy,h.x+=Math.sin(h.y*.05)*.15,h.trail.push([h.x,h.y]),h.trail.length>70&&h.trail.shift(),h.r=Math.max(h.r-.0035,3),h.y>i+30){s.drops[c]=AU(e,i,!1);continue}}if(h.trail.length>1){t.beginPath(),t.moveTo(h.trail[0][0],h.trail[0][1]);for(let x=1;x<h.trail.length;x++)t.lineTo(h.trail[x][0],h.trail[x][1]);t.strokeStyle="rgba(190,230,255,.13)",t.lineWidth=Math.max(1.2,h.r*.45),t.stroke()}let d=h.r,f=d*.9,u=d*1.12;t.save(),t.beginPath(),t.ellipse(h.x,h.y,f,u,0,0,6.2832),t.clip();let m=(h.x-a)/r,y=(h.y-o)/r,U=f*1.7/r,p=u*1.7/r;t.translate(h.x,h.y),t.scale(-1,-1);try{t.drawImage(l,m-U,y-p,U*2,p*2,-f,-u,f*2,u*2)}catch{}let _=t.createRadialGradient(-f*.2,-u*.3,0,0,0,u*1.1);_.addColorStop(0,"rgba(255,255,255,0)"),_.addColorStop(.7,"rgba(10,20,40,.12)"),_.addColorStop(1,"rgba(0,10,30,.45)"),t.fillStyle=_,t.fillRect(-f,-u,f*2,u*2),t.restore(),t.beginPath(),t.ellipse(h.x,h.y,f,u,0,0,6.2832),t.strokeStyle="rgba(220,245,255,.28)",t.lineWidth=.8,t.stroke(),t.fillStyle="rgba(255,255,255,.75)",t.beginPath(),t.ellipse(h.x-f*.35,h.y-u*.45,f*.22,u*.13,-.5,0,6.2832),t.fill()}}var cU="\uFF8A\uFF90\uFF8B\uFF70\uFF73\uFF7C\uFF85\uFF93\uFF86\uFF7B\uFF9C\uFF82\uFF75\uFF98\uFF71\uFF8E\uFF83\uFF8F\uFF79\uFF92\uFF74\uFF76\uFF77\uFF91\uFF95\uFF97\uFF7E\uFF88\uFF7D\uFF80\uFF87\uFF8D0123456789:.=*+-<>";function yv(n){let{x:t,W:e,H:i}=n;if(t.clearRect(0,0,e,i),!n.cols||n.cw!==e){let r=Math.max(15,Math.round(e/(n.fsd||80)));n.fs=r,n.cw=e,n.cols=[];for(let a=0;a<Math.ceil(e/r);a++)n.cols.push(Math.random()<.55?{y:Math.random()*i/r,v:.12+Math.random()*.3,n:8+Math.floor(Math.random()*16)}:null)}let s=n.fs;t.font=s+'px "Courier New",monospace',t.textBaseline="top";for(let r=0;r<n.cols.length;r++){let a=n.cols[r];if(a){De||(a.y+=a.v),a.y-a.n>i/s&&(a.y=-Math.random()*8,a.v=.12+Math.random()*.3);for(let o=0;o<a.n;o++){let l=Math.floor(a.y)-o;if(l<0||l*s>i)continue;let c=cU.charAt((r*37+l*19+(o===0?Math.floor(a.y*3):0))%cU.length);t.fillStyle=o===0?"rgba(220,255,230,.98)":`rgba(40,255,100,${(1-o/a.n)*(n.fsd?.85:.55)})`,t.fillText(c,r*s,l*s)}}}}function hU(n){if(n.id==="fog")return xv(n);if(n.id==="archive")return;let{x:t,P:e,W:i,H:s,id:r}=n;t.clearRect(0,0,i,s);for(let a of e)if(r==="fog")t.strokeStyle="rgba(190,240,245,.35)",t.lineWidth=1,t.beginPath(),t.moveTo(a.x,a.y),t.lineTo(a.x-2,a.y+14*a.v),t.stroke(),a.y+=7*a.v,a.x-=.6,a.y>s&&(a.y=-20,a.x=Math.random()*i+40);else if(r==="frozen")a.a+=.01,a.x+=Math.sin(a.a)*.5-.2,a.y+=a.v*.9,t.fillStyle="rgba(255,255,255,.9)",t.beginPath(),t.arc(a.x,a.y,a.r*1.6,0,6.3),t.fill(),a.y>s&&(a.y=-5,a.x=Math.random()*i);else if(r==="neon")a.y-=a.v*.35,a.x+=Math.sin(a.a+=.01)*.2,t.fillStyle=a.r>2?"rgba(255,60,200,.8)":"rgba(60,240,255,.8)",t.fillRect(a.x,a.y,a.r*1.4,a.r*1.4),a.y<-5&&(a.y=s+5,a.x=Math.random()*i);else if(r==="aero"){a.a+=.012,a.x+=Math.sin(a.a)*.6,a.y-=a.v*.5;let o=a.r*2.2;t.beginPath(),t.arc(a.x,a.y,o,0,6.3);let l=t.createRadialGradient(a.x-o*.35,a.y-o*.4,o*.1,a.x,a.y,o);l.addColorStop(0,"rgba(255,255,255,.55)"),l.addColorStop(.7,"rgba(180,240,255,.12)"),l.addColorStop(1,"rgba(255,170,230,.38)"),t.fillStyle=l,t.fill(),t.strokeStyle="rgba(255,255,255,.6)",t.lineWidth=1.4,t.stroke(),a.y<-o-5&&(a.y=s+o+5,a.x=Math.random()*i)}else if(r==="day"||r==="golden"||r==="lounge"){a.a+=.008,a.x+=Math.sin(a.a)*.35+.15,a.y-=a.v*.18;let o=r==="golden"?"255,190,110":r==="lounge"?a.r>2?"255,90,190":"110,200,255":"255,255,255";t.fillStyle=`rgba(${o},${.25+.35*Math.abs(Math.sin(a.a*3))})`,t.beginPath(),t.arc(a.x,a.y,a.r*1.5,0,6.3),t.fill(),(a.y<-5||a.x>i+5)&&(a.y=s+5,a.x=Math.random()*i)}else r==="archive"&&(t.fillStyle="rgba(255,255,255,.1)",t.fillRect(a.x,a.y,a.r*20,1.5),a.y+=a.v*.3,a.y>s&&(a.y=0,a.x=Math.random()*i))}var Jr=8,Rn=(n,t,e)=>Math.min(e,Math.max(t,n)),js=(n,t,e)=>n+(t-n)*e,Ks=(n,t,e)=>{let i=Rn((e-n)/(t-n),0,1);return i*i*(3-2*i)},ta=!1,dU=!1,rn=0,ye=0,uU=null,Zn=!1,Nt=0,vn=0,Xe=!1,po=0,ts=0,Qd=0,tu=mt("#studio"),_v=we.map(n=>({l:mt("#l-"+n.id),sc:mt("#s-"+n.id),inner:mt("#s-"+n.id+" .inner"),id:n.id})),RU=mt("#list"),vv=[...RU.children],Mv=[...mt("#meta").children],Hd=mt("#logo"),bv=mt("#hint"),Bc=mt("#brackets"),CU=mt("#introtxt"),Sv=mt("#counter"),Yc=()=>!Zn||ta||tu.classList.contains("open")||document.body.classList.contains("clo")||document.body.classList.contains("cat")||document.body.classList.contains("pz"),Vd=0;function Ev(){clearTimeout(uU),uU=setTimeout(()=>{rn=Rn(Math.round(rn+Vd*.3),0,Jr),Vd=0},120)}function PU(n){po=performance.now(),!Nt&&(n&&(Vd=Math.sign(n)),rn=Rn(rn+n,0,Jr),Ev())}function Gc(){let n=Math.round(ye);n>=1&&Math.abs(ye-n)<.2&&!Nt&&(rn=n,Nt=n,$e("open",.8))}function ea(){Nt&&$e("back",.8),ts=Nt||ts,Nt=0,Xe=!1}function eu(){Nt&&!Xe&&ea()}function IU(){if(Xe){$e("back"),Xe=!1,Oc++;let n=mt("#tboot");n&&(n.className="")}else Nt&&ea()}var Oc=0;function Tv(){let n=mt("#tboot");if(!n)return;let t=++Oc;n.className="on",n.textContent="";let e=["> ssh restore@archive.local","> authenticating ........ ok","> mounting /drops ........ ok","> ACCESS GRANTED"],i=0,s=0;(function r(){if(t===Oc){if(i>=e.length){setTimeout(()=>{t===Oc&&(n.className="")},900);return}s%2===0&&$e("key",.5),n.textContent=e.slice(0,i).join(`
`)+(i?`
`:"")+e[i].slice(0,s)+"\u2588",s++,s>e[i].length?(i++,s=0,setTimeout(r,i>=e.length?260:140)):setTimeout(r,18)}})()}function nu(){!Nt||Xe||(Qd=performance.now(),tn[Nt]?(Xe=!0,we[Nt-1].id==="archive"&&!De&&Tv()):we[Nt-1].id==="closet"&&window.CL_READY?Qr("all"):zU(we[Nt-1].id))}addEventListener("wheel",n=>{if(Yc())return;n.preventDefault(),po=performance.now(),eu();let t=n.deltaMode===1?32:1;PU(n.deltaY*t*.0032)},{passive:!1});var Hc=null;addEventListener("touchstart",n=>{Hc=n.touches[0].clientY},{passive:!0});addEventListener("touchmove",n=>{if(Yc()||Hc===null)return;eu();let t=n.touches[0].clientY;PU((Hc-t)/(innerHeight*.5)),Hc=t},{passive:!0});addEventListener("keydown",n=>{if(!Yc()){if(po=performance.now(),(n.key==="t"||n.key==="T")&&Nt===fo&&Xe){SU(!Xc);return}if(n.key==="Escape"||n.key==="Backspace"){Nt&&(n.preventDefault(),IU());return}if(n.key==="Enter"||n.key===" "){if(n.preventDefault(),Nt){nu();return}Gc();return}["ArrowDown","PageDown","ArrowUp","PageUp"].includes(n.key)&&eu(),!Nt&&((n.key==="ArrowDown"||n.key==="PageDown")&&(n.preventDefault(),rn=Rn(Math.round(rn)+1,0,Jr)),(n.key==="ArrowUp"||n.key==="PageUp")&&(n.preventDefault(),rn=Rn(Math.round(rn)-1,0,Jr)))}});document.addEventListener("click",n=>{if(n.target.closest("#tvtog")){SU(!Xc);return}if(n.target.closest("#hint")){Nt?IU():Gc();return}let t=n.target.closest("[data-go]");if(t){n.preventDefault(),document.body.classList.contains("pz")&&ir(),Nt&&ea(),Zc(),ts=0,rn=+t.dataset.go;return}if(n.target.closest("[data-open]")||Yc())return;let e=n.target.closest("[data-card]");if(e&&!Nt){let i=+e.dataset.card;i===Math.round(ye)&&Math.abs(ye-i)<.2?Gc():rn=i}else e&&Nt&&+e.dataset.card===Nt&&!Xe&&nu()});var Uo=!1,kd=16,zd=0,wv=0;function Av(){let n=performance.now();zd&&(kd=kd*.94+(n-zd)*.06),zd=n,!Uo&&++wv>120&&kd>26&&(Uo=!0,Qs&&Qs.lowQ(),Un&&Un.lowQ()),Qs&&Qs.pause(ye>1.1||Nt>0)}function Rv(){let n=document.body.classList;n.toggle("inroom",!!(Nt&&Xe));let t=document.getElementById("studio"),e=document.getElementById("closet"),i=document.getElementById("pcard");!t||!e||!i||(!Nt&&t.classList.contains("open")&&t.classList.remove("open"),window.CL_READY&&(n.contains("pz")&&(!Nt||!Xe)&&!n.contains("cat")&&ir(),!e.classList.contains("open")&&!n.contains("pz")&&i.classList.contains("open")&&!i.classList.contains("pp")&&i.classList.remove("open"),n.contains("clo")&&!e.classList.contains("open")&&n.remove("clo")))}function Zc(){let n=document.getElementById("studio");n&&n.classList.remove("open"),window.CL_READY&&(document.body.classList.contains("pz")&&ir(),go())}function LU(){if(Zn){let x=Nt||Math.max(1,Math.round(ye));Cd(we[x-1]?{day:"aero",golden:"fog",aqua:"aero",lookbook:"neon",lounge:"neon",space:"fog",closet:"aero"}[we[x-1].id]||we[x-1].id:null,Nt?.6:ye<.5?.28:.42)}else Cd(null,0);Zn&&Av();let n=performance.now(),t=Math.min(.05,(n-(window.__pl||n))/1e3||.016);window.__pl=n,ye=De?rn:ye+(rn-ye)*(1-Math.exp(-t*14)),Math.abs(rn-ye)<4e-4&&(ye=rn),vn=De?Nt?1:0:vn+((Nt?1:0)-vn)*.12,Math.abs((Nt?1:0)-vn)<.003&&(vn=Nt?1:0);let e=performance.now(),i=Math.min(.05,(e-fU)/1e3);fU=e,ts&&Math.abs(ye-ts)>.6&&(ts=0);let s=Math.round(ye);Zn&&!Nt&&!tu.classList.contains("open")&&s>=1&&Math.abs(rn-ye)<.004&&Math.abs(ye-s)<.004?e-po>700&&s!==ts&&(Nt=s,Xe=!1,$e("open",.8)):po=e;let a=Nt&&tn[Nt]&&Xe&&vn>.97?1:0;De?ai=a:ai!==a&&(ai+=Math.sign(a-ai)*i/(a?2.4:.7),ai=a?Math.min(ai,1):Math.max(ai,0));let o=ai*ai*ai*(ai*(ai*6-15)+10),l=innerWidth,c=innerHeight,d=l<700?l*.44:Rn(l*.14,150,250),f=d*1.3,u=f+6,m=Math.max(d/l,f/c)*1.15;_v.forEach((x,v)=>{let b=v+1,M=Nt===b||!Nt&&vn>0&&kc===b?vn:0,g=js(d,l,M),S=js(f,c,M),C=c/2+(b-ye)*u*(1-M),E=C-S/2,T=c-(C+S/2),P=(l-g)/2,L=!!Nt&&Nt!==b&&vn>.98,A=E>c+2||T>c+2||L;if(x.l.style.visibility=A?"hidden":"visible",!A){x.l.style.clipPath=`inset(${E}px ${P}px ${T}px ${P}px round ${(1-M)*3}px)`,x.sc.style.transform=`translateY(${C-c/2}px) scale(${js(m,1,M)})`;{let D=window.CL_READY&&b===Nt&&Mn.some(N=>N.st===x.id),O=D?Rn(o*1.8,0,1):0;x.inner.style.opacity=Rn((M-.55)/.4,0,1)*(1-O),x.inner.style.pointerEvents=M>.9&&O<.15?"auto":"none"}if(x.l.style.zIndex=M>0?150:100-Math.round(Math.abs(ye-b)*10),x.l.dataset.card=b,tn[b]&&dv(tn[b],b===(Nt||kc)?o:0),Uo&&!Nt&&Math.abs(ye-b)>.7)return;if(x.id==="aqua"){(Math.abs(ye-b)<1.25||Nt===b)&&fv(tn[b].aq);return}if(x.id==="space"){(Math.abs(ye-b)<1.25||Nt===b)&&Uv(tn[b].sp);return}if(x.id==="archive"){yv(tn[fo].wk);return}if(tn[b]&&tn[b].wx){(Math.abs(ye-b)<1.25||Nt===b)&&hU(tn[b].wx);return}hU(TU[v])}}),Nt&&(kc=Nt),window.CL_READY&&kv(o),Rv();let y=Nt&&vn>.5?we[Nt-1].id:"";y!==document.body.dataset.theme&&(document.body.dataset.theme=y);let U=Rn(Math.round(ye),1,Jr);document.body.style.setProperty("--accent",Vc[we[U-1].id]);let p=22;RU.style.transform=`translateY(${-(ye-1)*p}px)`,vv.forEach((x,v)=>{let b=Math.abs(ye-(v+1));x.style.opacity=b>3.2?0:Rn(1-b*.62,.18,1),x.style.pointerEvents=b>3.2?"none":"auto"}),Mv.forEach((x,v)=>{let b=Math.abs(ye-(v+1));x.style.opacity=Rn(1-b*1.6,0,1)*(1-vn)});let _=1-Rn(ye,0,1);if(Qs&&zc){let x=Rn(ye,0,1),v=x*x*(3-2*x),b=1,M=170/zc,g=(l-zc)/2,S=c*.47-$d/2,C=16,E=36-$d*M/2,T=js(b,M,v),P=js(g,C,v),L=js(S,E,v);mo.style.transform=`translate(${P}px,${L}px) scale(${T})`;let A=Rn((performance.now()-VU)/800,0,1),D=1-Ks(.8,1,x);mo.style.opacity=A*D*(1-vn),Hd.style.opacity=Ks(.8,1,x),Hd.style.transform="scale(.42)"}else Hd.style.transform=`scale(${js(.42,1,_)})`;CU.style.opacity=Rn(1-ye*2.2,0,1)*(1-vn);{let x=mt("#tl");if(x){x.style.opacity=Zn?Rn(1-ye*3,0,1)*(1-vn):0;let v=new Date,b=S=>String(S).padStart(2,"0"),M=b(v.getHours())+":"+b(v.getMinutes()),g=mt("#tlclock");g&&g.textContent!==M&&(g.textContent=M)}}Bc.style.opacity=(1-vn)*Ks(.05,.5,ye),Bc.style.setProperty("--bw",d/2+64+"px"),Bc.style.setProperty("--bh",f*.92+"px");{let x=mt("#tvtog");x&&(x.className=Nt===fo&&Xe?"on":"")}(rpHT=Nt?Xe?"\u2190 Back (Esc)":"Enter / click to step inside \xB7 Esc to close":ye<.5?"Scroll":"Hold on a studio to open it")!==bv.__t&&(bv.textContent=bv.__t=rpHT),Gd!==(Nt&&Xe?2:1)&&(Gd=Nt&&Xe?2:1,rv("#s-day .enter span,#s-golden .enter span,#s-lounge .enter span,#s-aqua .enter span,#s-space .enter span,#s-neon .enter span,#s-fog .enter span,#s-aero .enter span,#s-frozen .enter span").forEach(x=>x.textContent=Gd===2?"Shop this studio":"Step inside")),Sv.textContent=String(Math.round(ye)).padStart(2,"0")+" / "+String(Jr).padStart(2,"0"),requestAnimationFrame(LU)}var kc=0,ai=0,fU=performance.now(),Gd=0,Vc={closet:"#14243a",space:"#8fb6ff",lounge:"#ff4fa8",golden:"#ff7a3c",aqua:"#18c8d8",lookbook:"#111111",day:"#e8532b",neon:"#ff2fd0",fog:"#1f9aa0",aero:"#1fae5a",frozen:"#4a9fe0",archive:"#00ff55",desert:"#ff8a2a",forest:"#6fa88a",coast:"#18c8d8"};LU();window.__rp={go:n=>{rn=n},open:()=>{Gc()},close:ea,get pos(){return ye},get oe(){return vn}};var et={built:!1,single:!1,pw:0,ph:0,leaves:[],ang:[],tw:[],f:0,pages:[],raf:0,drag:null,swallow:0,wl:0,toc:{}},pU={neon:["Digital cameras","Handheld consoles","Earphones","Watches","Bag charms"],fog:["Waterproof jackets","Clear raincoats","Rain boots","Waterproof trousers","Rain hats"],aero:["Low-rise jeans","Mini skirts","Cargo trousers","Baby tees","Belts"],frozen:["Puffer jackets","Fleeces","Knit jumpers","Beanies","Faux fur boots"]},Wd=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Cv={top:"tops",jeans:"jeans",cargo:"trousers",skirt:"skirts",jacket:"jackets",bag:"bags",boot:"footwear",beanie:"headwear",belt:"accessories",charm:"accessories",camera:"tech",console:"tech",earbuds:"tech",watch:"tech",clock:"tech"},Fc={tops:"T-shirts & tops",jeans:"Jeans",trousers:"Trousers & cargos",skirts:"Skirts",jackets:"Jackets",bags:"Bags",footwear:"Footwear",headwear:"Hats & beanies",accessories:"Accessories",tech:"Tech & watches"},Pv={tops:["#ffb08a","#ff6a5a","#9a2a2a"],jeans:["#5aa0e8","#2f64b8","#14295f"],trousers:["#8fcf8f","#3f9f5a","#14502d"],skirts:["#c78ff0","#8b49d6","#43197f"],jackets:["#5a6578","#2a3140","#0d1018"],bags:["#2fc9c9","#1b8f94","#0a4a50"],footwear:["#9fd0ff","#4a9fe0","#1c4e8c"],headwear:["#a8f0d0","#3fb88a","#15614a"],accessories:["#ffd24a","#e29a1f","#7a4a08"],tech:["#35e8ff","#9a2fd0","#3a0f6a"]},UU=["jacket","boot","beanie"];function iu(){let n=[{id:"complete",name:"Shop all",t:["The","Catalogue"],kick:"Issue 01 \xB7 Y2K clothing & gadgets",hl:"Pick a world.<br>Or flick through.",intro:"Restore Point is a Y2K clothing label for people who miss the early 2000s. This catalogue lays out every piece in one place, grouped by the worlds you can also walk around.",pal:["#2f9bf2","#1259b8","#08285f"],ps:Mn,mode:"rooms"},{id:"spring",name:"Spring",t:["Spring","Catalogue"],kick:"Fresh-start picks",hl:"Lighter layers.<br>New season.",intro:"Tops, denim, skirts and light jackets for the first warm days.",pal:["#ffb7dc","#e86aa8","#8f2a68"],ps:Mn.filter(e=>["top","skirt","jeans","cargo","bag","belt","charm","watch"].includes(e.sh)||e.sh==="jacket"&&!/fur|hood/i.test(e.name)),mode:"rooms"},{id:"summer",name:"Summer",t:["Summer","Catalogue"],kick:"Warm-weather picks",hl:"Light layers.<br>Long days.",intro:"Tops, denim, bags and gadgets for warm days and late evenings.",pal:["#ffd24a","#ff8a3c","#c93a2b"],ps:Mn.filter(e=>!UU.includes(e.sh)),mode:"rooms"},{id:"autumn",name:"Autumn",t:["Autumn","Catalogue"],kick:"In-between weather",hl:"Layer up.<br>Stay loose.",intro:"Jackets, jeans, cargos and boots for the months in between.",pal:["#e8a33d","#b85a1e","#5c2a12"],ps:Mn.filter(e=>["jacket","jeans","cargo","bag","boot","belt"].includes(e.sh)),mode:"rooms"},{id:"winter",name:"Winter",t:["Winter","Catalogue"],kick:"Cold-weather picks",hl:"Wrap up.<br>Keep the look.",intro:"Jackets, boots and beanies for the cold months, all in the Restore Point style.",pal:["#7fc3f5","#3d84d6","#14407f"],ps:Mn.filter(e=>e.st==="frozen"||UU.includes(e.sh)),mode:"rooms"}],t=Object.keys(Fc).map((e,i)=>({num:String(i+1).padStart(2,"0"),id:"t-"+e,ty:e,name:Fc[e],t:[Fc[e],"Edit"],kick:"Browse by product",hl:Fc[e]+".<br>All in one place.",intro:"Every piece in this category, side by side.",pal:Pv[e],ps:Mn.filter(s=>Cv[s.sh]===e),mode:"single"})).filter(e=>e.ps.length);return n.forEach(e=>e.grp="season"),t.forEach(e=>e.grp="type"),n.concat(t)}function Iv(n){let t=document.querySelector("#logo img").src,e=n.ps.length,i=[],s=n.pal,r;if(n.mode==="rooms")r=Object.keys(Es).map(d=>({id:d,s:we.find(f=>f.id===d),ps:n.ps.filter(f=>f.st===d),idx:we.findIndex(f=>f.id===d)+1})).filter(d=>d.ps.length&&d.s);else{let d={};n.ps.forEach(u=>d[u.st]=(d[u.st]||0)+1),r=[{id:Object.keys(d).sort((u,m)=>d[m]-d[u])[0],s:{n:n.num||"01",name:n.name,tag:"By product",blurb:"All the "+n.name.toLowerCase()+" in the collection, side by side."},ps:n.ps,idx:0,single:!0}]}let a=d=>{let f=Ei[d.st]||Ei.neon,u=d.mdl||d.imgs&&d.imgs[0];return`<button class="cc" data-cp="${d.id}" aria-label="${d.name}"><span class="cph" style="--c1:${f[1]};--c2:${f[2]}">${u?`<img src="${u}" alt="" loading="lazy">`:Oi(d.sh,d.st)}${si.can(d.sh)?'<i class="b3">3D</i>':""}</span><b>${d.name}</b><small>${d.cat} &middot; ${d.id}</small><em>&pound; TBC</em></button>`},o=[];n.ps.forEach(d=>{o.some(f=>f.sh===d.sh)||o.push(d)});let l=Math.max(n.t[0].length,n.t[1].length)>10;i.push({cls:"cv",sty:`background:linear-gradient(160deg,${s[0]} 0,${s[1]} 48%,${s[2]} 100%)`,h:`<i class="bub b1"></i><i class="bub b2"></i><i class="bub b3x"></i><p class="cv-k">${n.kick}</p><img class="cv-l" src="${t}" alt="Restore Point"><h2${l?' style="font-size:1.8em"':""}>${n.t[0]}<br>${n.t[1]}</h2><div class="cv-i">${o.slice(0,4).map((d,f)=>`<span style="--r:${[-12,8,-6,10][f]}deg">${Oi(d.sh,d.st)}</span>`).join("")}</div><div class="cv-s"><b>NEW!</b>${e} ${e===1?"piece":"pieces"}${n.mode==="rooms"?`<br>${r.length} ${r.length===1?"world":"worlds"}`:""}</div><p class="cv-f">Turn the page &rarr;</p>`}),i.push({cls:"wl",h:`<p class="k">Welcome</p><h3>${n.hl}</h3><p class="t">${n.intro}</p><ul class="lg"><li><i class="b3">3D</i>A hand-built model you can spin before you buy.</li><li><span class="dot"></span>Tap any piece for sizes, photos and details.</li><li><span class="dot d2"></span>Drag a page, use the arrow keys, or tap the arrows below to turn.</li></ul><p class="fn">Prototype: prices, photos and descriptions are placeholders until the Shopify store is connected.</p><div class="wl-i"><i class="bub"></i>${o.slice(0,3).map((d,f)=>`<span style="--r:${[-8,6,-4][f]}deg">${Oi(d.sh,d.st)}</span>`).join("")}</div>`}),i.push({cls:"ct",h:""});let c=[];r.forEach(d=>{let f=Ei[d.id]||Ei.neon,u=i.length,m=[];for(let y=0;y<d.ps.length;y+=6)m.push(d.ps.slice(y,y+6));i.push({cls:"ro",st:d.id,h:`<div class="ro-bg" style="--c1:${f[1]};--c2:${f[2]}"></div><span class="ro-n">${d.s.n}</span><div class="ro-x"><p class="k">${d.single?d.s.tag:`World ${d.s.n} &middot; ${d.s.tag}`}</p><h3>${d.s.name}</h3><p class="t">${d.s.blurb}</p></div><div class="ro-s">${d.ps.slice(0,3).map((y,U)=>`<span style="--r:${[-9,5,-4][U]}deg">${Oi(y.sh,y.st)}</span>`).join("")}</div><p class="ro-c"><b>${d.ps.length}</b> ${d.ps.length===1?"piece":"pieces"}</p>${d.idx?`<button class="ro-b" data-catroom="${d.idx}">Step inside the room &rarr;</button>`:""}`}),m.forEach((y,U)=>i.push({cls:"gr",st:d.id,h:`<header style="--c1:${f[1]};--c2:${f[2]}"><span>${d.s.name}</span><span>${U+1} / ${m.length}</span></header><div class="gg">${y.map(a).join("")}${U===m.length-1?Array.from({length:y.length%2},()=>'<div class="cc soon"><span>More<br>soon</span></div>').join(""):""}</div>`})),i.length%2===0&&i.push({cls:"so",st:d.id,h:`<header style="--c1:${f[1]};--c2:${f[2]}"><span>${d.s.name}</span><span>Next drop</span></header><p class="k">Coming soon</p><h3>More for<br>${d.s.name}</h3>${pU[d.id]&&!d.single?`<ul class="sl">${pU[d.id].map(y=>`<li>${y}</li>`).join("")}</ul>`:'<p class="t">New pieces for this category land here as they pass the shipping and quality check.</p>'}<p class="fn">New pieces land here as they pass the shipping and quality check.</p>`}),c.push({id:d.id,num:d.s.n,name:d.s.name,tag:d.s.tag,n:d.ps.length,p:u})});let h=i.length;return i.push({cls:"su",h:`<p class="k">Stay in the loop</p><h3>Get first look at<br>every new drop.</h3><p class="t">Join the list and you'll hear about new pieces before they reach the shelves.</p><form class="sf" data-catform><input type="email" placeholder="you@email.com" aria-label="Email" required><button>Join</button></form><p class="fn" data-catthx hidden>Thanks. This is a demo form, nothing was sent.</p>`}),i.push({cls:"in",h:'<p class="k">The small print</p><h3>Delivery, returns<br>&amp; care</h3><dl><dt>Delivery</dt><dd>UK delivery times and costs come from the store policy.</dd><dt>Returns</dt><dd>Return window and how to start a return appear here.</dd><dt>Care</dt><dd>Each piece lists its fabric and wash care on its own page.</dd><dt>Sizing</dt><dd>Size guides come from the product data, checked before launch.</dd></dl>'}),i.push({cls:"bk",sty:`background:linear-gradient(160deg,${s[1]},${s[2]})`,h:`<img src="${t}" alt="Restore Point"><p>See you at the restore point.</p><small>Restore Point &copy; 2026 &middot; prototype</small>`}),c.push({name:"Stay in the loop",tag:"Join the list",p:h}),i[2].h=`<p class="k">Contents</p><h3>Inside this issue</h3><ol class="tc">${c.map(d=>`<li><button data-catpg="${d.p}"><span class="tn">${d.num||"&middot;"}</span><span class="tt"><b>${d.name}</b><small>${d.tag}${d.n?" &middot; "+d.n+" pieces":""}</small></span><span class="tp">${d.p}</span></button></li>`).join("")}</ol><div class="tc-b"><p>Looking for something else? Pick another catalogue, or wander the rooms.</p><button data-catpick>All catalogues</button></div>`,i}var mU=(n,t,e)=>n?`<div class="pgc ${n.cls}"${n.st?` data-st="${n.st}"`:""}${n.sty?` style="${n.sty}"`:""}>${n.h}${n.cls==="cv"||n.cls==="bk"?"":`<span class="pn ${!e&&t%2?"lf":"rt"}">${t}</span>`}</div>`:'<div class="pgc blank"></div>';function DU(){let n=innerWidth,t=innerHeight,e=n<640;et.single=e;let i=Math.min(t*.8,(e?n*.94:n*.48)/.75),s=i*.75;et.pw=s,et.ph=i;let r=mt("#cat");r.style.setProperty("--pw",s+"px"),r.style.setProperty("--ph",i+"px"),r.classList.toggle("single",e);let a=et.pages.slice();!e&&a.length%2&&a.push(null);let o=e?a.map((c,h)=>({f:c,b:null,fi:h,bi:-1})):Array.from({length:a.length/2},(c,h)=>({f:a[2*h],b:a[2*h+1],fi:2*h,bi:2*h+1})),l=o.length;et.ld=o.map(c=>({f:mU(c.f,c.fi,e),b:mU(c.b,c.bi,e)})),mt("#catshift").innerHTML=o.map((c,h)=>`<div class="leaf" data-k="${h}"><div class="face f">${et.ld[h].f}<i class="sh"></i></div><div class="face b">${et.ld[h].b}<i class="sh"></i></div></div>`).join(""),et.leaves=[...mt("#catshift").querySelectorAll(".leaf")],et.f>l&&(et.f=l),et.ang=o.map((c,h)=>h<et.f?180:0),et.tw=o.map(()=>null),et.built=!0,OU(),su(),clearTimeout(et.pt),et.pt=setTimeout(BU,120)}function su(){let n=et.leaves.length,t=et.f,e=et.single,i=et.pages.length,s;mt("#cat").classList.toggle("turned",t>0),e?s=t===0?"Cover":t>=n?"Back cover":`Page ${t} of ${i-2}`:s=t===0?"Cover":t>=n?"Back cover":`Pages ${2*t-1}\u2013${2*t} of ${i-2}`,mt("#cat-pg").textContent=s,mt("#cat").querySelector("[data-catp]").disabled=t<=0,mt("#cat").querySelector("[data-catn]").disabled=t>=n}var NU=6;function FU(n){let t=et.leaves[n];if(!t||t._bend)return;let e=et.ld[n],i=NU,s=et.pw,r=s/i,a="";for(let l=i-1;l>=0;l--)a=`<div class="sg${l===i-1?" last":""}" style="${l?`left:${r}px;`:""}width:${r+1}px"><div class="sgf"><div class="sgi" style="left:${-l*r}px">${e.f}</div><i class="sh"></i></div><div class="sgb"><div class="sgi" style="left:${-(s-(l+1)*r)}px">${e.b}</div><i class="sh"></i></div>${a}</div>`;let o=document.createElement("div");o.className="bend",o.style.opacity=".01",o.style.pointerEvents="none",o.innerHTML=a,t.appendChild(o),t._bend=o,t._segs=[...o.querySelectorAll(".sg")],t._ab=new Float32Array(i),t._vb=new Float32Array(i),t._on=!1}function Lv(n){!n||!n._bend||(n._bend.remove(),n._bend=null,n._segs=null,n._on=!1,n.classList.remove("bending"))}function Dv(n){let t=et.leaves[n];t._on||(FU(n),t._ab.fill(et.ang[n]),t._vb.fill(0),t._idle=0,clearTimeout(t._to),t._bend.style.transition="opacity .12s linear",t._bend.style.opacity="1",t._to=setTimeout(()=>{t._on&&t.classList.add("bending")},150),t._on=!0)}function gU(n){n._on&&(n._on=!1,clearTimeout(n._to),n.classList.remove("bending"),n._bend&&(n._bend.style.transition="opacity .16s linear",n._bend.style.opacity=".01"))}function BU(){if(De||!et.built)return;let n=et.f;et.leaves.forEach((t,e)=>{Math.abs(e-(n-.5))<=.6?FU(e):t._on||Lv(t)})}function OU(n){let t=et.leaves.length,e=et.single,i=0;et.leaves.forEach((a,o)=>{(et.tw[o]||et.drag&&et.drag.k===o&&et.drag.on)&&i++}),et.leaves.forEach((a,o)=>{let l=et.ang[o],c=Math.sin(l*Math.PI/180),h=!!et.tw[o]||et.drag&&et.drag.k===o&&et.drag.on,d=!!(et.drag&&et.drag.k===o&&et.drag.on);d&&!a._on&&i<=3&&!De&&Dv(o),a._on&&!d&&(gU(a),a.children[0].lastChild.style.opacity=0,a.children[1].lastChild.style.opacity=0);let f=l<90?t-o:o+1,u=f*.9+(h?5:0)+14*c;if(a.style.transform=`translateZ(${u.toFixed(2)}px) rotateY(${-l}deg)`,a.style.zIndex=(h?500:0)+f,a.style.visibility=e&&l>=178&&!a._on?"hidden":"",a._on){let m=a._ab,y=a._vb,U=NU;if(m[0]=l,y[0]=0,n){let x=n/2;for(let v=0;v<2;v++)for(let b=1;b<U;b++){let M=430*(m[b-1]-m[b])-(h?26:46)*y[b];y[b]+=M*x,m[b]+=y[b]*x,h||(m[b]+=(m[b-1]-m[b])*Math.min(1,x*45));let g=m[b]-m[b-1];Math.abs(g)>12&&(m[b]=m[b-1]+Math.sign(g)*12,y[b]*=.3)}}let p=0;a._segs.forEach((_,x)=>{let v=x?m[x]-m[x-1]:0;_.style.transform=x?`rotateY(${(-v).toFixed(2)}deg)`:"none",p=Math.max(p,Math.abs(m[x]-l),Math.abs(y[x])*.02);let b=m[x]*Math.PI/180,M=(.5*Math.max(0,Math.sin(b))).toFixed(3),g=_.children[0].lastChild,S=_.children[1].lastChild;g.style.opacity=m[x]<90?M:0,S.style.opacity=m[x]>=90?M:0}),a.style.boxShadow="none",h?a._idle=0:(a._idle=(a._idle||0)+(n||0),(p<.7||a._idle>.3)&&(gU(a),a.children[0].lastChild.style.opacity=0,a.children[1].lastChild.style.opacity=0))}else{a.style.boxShadow=c>.02?`0 ${(6*c).toFixed(1)}px ${(26*c).toFixed(1)}px rgba(10,20,40,${(.38*c).toFixed(3)})`:"none";let m=(.5*c).toFixed(3);a.children[0].lastChild.style.opacity=l<90?m:0,a.children[1].lastChild.style.opacity=l>=90?m:0}});let s=Wd(et.ang[0]/180),r=Wd(et.ang[t-1]/180);mt("#catshift").style.transform=e?"none":`translateX(${(-et.pw/2*(1-s)+et.pw/2*r).toFixed(1)}px)`}function HU(n){let t=!1,e=performance.now(),i=Math.min(1/30,Math.max(0,(n-(et.lt||n))/1e3));et.lt=n,et.tw.forEach((s,r)=>{if(!s)return;t=!0;let a=(e-s.t0)/s.d;a<0||(a>=1?(et.ang[r]=s.to,et.tw[r]=null):et.ang[r]=s.from+(s.to-s.from)*Wd(a))}),et.drag&&(t=!0),OU(i),et.leaves.some(s=>s._on)&&(t=!0),t&&document.body.classList.contains("cat")?et.raf=requestAnimationFrame(HU):(et.raf=0,et.lt=0,clearTimeout(et.pt),et.pt=setTimeout(BU,80))}function ru(){et.raf||(et.raf=requestAnimationFrame(HU))}function Bi(n){let t=et.leaves.length;if(n=Math.max(0,Math.min(t,n)),n===et.f&&!et.drag)return;let e=et.f;et.f=n;let i=performance.now(),s=Math.abs(n-e),r=s>1,a=n>e,o=0,l=[];for(let c=Math.min(e,n);c<Math.max(e,n);c++)l.push(c);a||l.reverse(),et.leaves.forEach((c,h)=>{let d=h<n?180:0;if(et.ang[h]===d&&!et.tw[h])return;let f=l.indexOf(h);et.tw[h]={from:et.ang[h],to:d,t0:i+(f<0?0:f*(r?70:0)),d:De?1:(r?720:900)*Math.abs(d-et.ang[h])/180+120}}),De||$e("open",.22),su(),ru()}function Wc(n){Bi(et.single?n:Math.ceil(n/2))}function Nv(){let n=iu(),t=(e,i)=>`<button class="pk${i?" "+i:""}" data-catsel="${e.id}" style="background:linear-gradient(160deg,${e.pal[0]},${e.pal[1]} 50%,${e.pal[2]})"><i class="pk-b"></i><span class="pk-i">${[...new Set(e.ps.map(s=>s.sh))].slice(0,i==="wide"?4:2).map(s=>Oi(s,(e.ps.find(r=>r.sh===s)||{}).st||"neon")).join("")}</span><b>${e.name}</b><small>${e.ps.length} ${e.ps.length===1?"piece":"pieces"}</small></button>`;return`<div class="pk-w"><p class="k">Restore Point &middot; Issue 01</p><h2>Choose a catalogue</h2><p class="pk-t">Flick through everything, pick a season, or browse by category.</p><div class="pk-r first">${t(n[0],"wide")}</div><h4>By season</h4><div class="pk-r">${n.filter(e=>e.grp==="season"&&e.id!=="complete").map(e=>t(e)).join("")}</div><h4>By category</h4><div class="pk-r">${n.filter(e=>e.grp==="type").map(e=>t(e,"sm")).join("")}</div></div>`}function kU(n){let t=iu().find(e=>e.id===n);t&&(et.cur=n,et.pal=t.pal,et.pages=Iv(t),et.f=0,et.pick=!1,mt("#cat").classList.remove("picking"),DU(),$e("open",.4))}function au(){et.pick=!0,mt("#catpick").innerHTML=Nv(),mt("#cat").classList.add("picking"),mt("#catpick").scrollTop=0}function ou(n){if(!Zn)return;Nt&&ea(),Zc(),go&&go();let t=mt("#cat");document.body.classList.add("cat"),t.classList.add("open"),$e("open",.5),n?kU(n):au(),t.focus({preventScroll:!0})}function qc(){document.body.classList.remove("cat"),mt("#cat").classList.remove("open"),document.body.classList.contains("pz")&&ir()}document.body.insertAdjacentHTML("beforeend",'<section id="cat" tabindex="-1" aria-label="Catalogue"><div class="cat-bg"></div><button class="cat-x" data-catx>Close &times;</button><button class="cat-back" data-catpick>&larr; All catalogues</button><div id="catpick"></div><div id="catbook"><div id="catshift"></div></div><p class="cat-hint">Click or drag a page to turn it</p><div class="cat-bar"><button data-catp aria-label="Previous page">&lsaquo;</button><button data-catc>Contents</button><span id="cat-pg"></span><button data-catn aria-label="Next page">&rsaquo;</button></div></section>');document.addEventListener("click",n=>{let t=n.target;if(t.closest("[data-catopen]")){n.preventDefault(),ou();return}if(!document.body.classList.contains("cat")||et.swallow&&performance.now()-et.swallow<250)return;if(t.closest("[data-catx]")){qc();return}let e=t.closest("[data-catsel]");if(e){kU(e.dataset.catsel);return}if(t.closest("[data-catpick]")){au();return}if(t.closest("[data-catp]")){Bi(et.f-1);return}if(t.closest("[data-catn]")){Bi(et.f+1);return}if(t.closest("[data-catc]")){Wc(2);return}let i=t.closest("[data-catpg]");if(i){Wc(+i.dataset.catpg);return}let s=t.closest("[data-catroom]");if(s){let a=+s.dataset.catroom;qc(),setTimeout(()=>{Nt&&ea(),Zc(),ts=0,rn=a},60);return}let r=t.closest("[data-cp]");if(r){let a=Kr(r.dataset.cp);a&&$c(null,a);return}});document.addEventListener("submit",n=>{if(!n.target.closest("[data-catform]"))return;n.preventDefault(),n.target.hidden=!0;let t=n.target.parentNode.querySelector("[data-catthx]");t&&(t.hidden=!1)});mt("#cat").addEventListener("pointerdown",n=>{if(et.pick||!et.built||n.target.closest(".cat-bar,.cat-x,input,form"))return;let t=et.leaves[et.f]?1:0,e=mt("#catshift").getBoundingClientRect(),i=innerWidth/2,s=et.single?n.clientX>innerWidth/2?"r":"l":n.clientX>=i?"r":"l";if(et.single){let a=et.leaves[Math.min(et.f,et.leaves.length-1)].getBoundingClientRect();s=n.clientX-a.left>a.width*.5?"r":"l"}let r=s==="r"?et.f:et.f-1;r<0||r>=et.leaves.length||(et.drag={k:r,side:s,x0:n.clientX,from:et.ang[r],moved:0,vx:0,lx:n.clientX,fr:t})});addEventListener("pointermove",n=>{let t=et.drag;if(!t)return;let e=n.clientX-t.x0;if(t.moved=Math.max(t.moved,Math.abs(e)),t.vx=n.clientX-t.lx,t.lx=n.clientX,t.moved<8)return;t.on||(t.on=!0,et.tw[t.k]=null);let i=et.pw*1.15,s=t.side==="r"?-e/i*180:180-e/i*180;s=Math.max(0,Math.min(180,s)),et.ang[t.k]=s,ru()});addEventListener("pointerup",n=>{let t=et.drag;if(!t)return;if(et.drag=null,!t.on){n.target.closest("button,a,input,form,.cc,.cat-bar,.cat-x,.cat-back")||(et.swallow=performance.now(),Bi(t.side==="r"?et.f+1:et.f-1));return}et.swallow=performance.now();let e=et.ang[t.k],i=t.side==="r",s;i?s=e>60||t.vx<-9:s=e<120||t.vx>9;let r=i?s?180:0:s?0:180,a=performance.now();et.f=i?s?t.k+1:t.k:s?t.k:t.k+1,et.tw[t.k]={from:e,to:r,t0:a,d:De?1:Math.max(160,620*Math.abs(r-e)/180)},s&&!De&&$e("open",.22),su(),ru()});mt("#cat").addEventListener("wheel",n=>{if(et.pick)return;n.preventDefault();let t=performance.now();t-et.wl<520||Math.abs(n.deltaY+n.deltaX)<18||(et.wl=t,Bi(et.f+(n.deltaY+n.deltaX>0?1:-1)))},{passive:!1});addEventListener("keydown",n=>{!document.body.classList.contains("cat")||document.body.classList.contains("pz")||(n.key==="Escape"?(et.pick||!et.built?qc():au(),n.stopImmediatePropagation(),n.preventDefault()):et.pick||(n.key==="ArrowRight"||n.key==="PageDown"?(Bi(et.f+1),n.preventDefault()):n.key==="ArrowLeft"||n.key==="PageUp"?(Bi(et.f-1),n.preventDefault()):n.key==="Home"?(Bi(0),n.preventDefault()):n.key==="End"?(Bi(et.leaves.length),n.preventDefault()):(n.key==="c"||n.key==="C")&&(Wc(2),n.preventDefault())))},!0);addEventListener("resize",()=>{if(!et.built||et.pick)return;let n=innerWidth<640;if(n!==et.single){let t=et.single?et.f:Math.max(0,et.f*2-1);et.f=n?t:Math.ceil(t/2)}DU()});window.__cat={open:ou,close:qc,go:Bi,page:Wc,CAT:et};var uo=mt("#studio");function zU(n){let t=we.find(e=>e.id===n);uo.dataset.style=t.id,mt("#studio h3").textContent=t.name,mt("#studio .tag").textContent=`Studio ${t.n} / ${t.tag}`,mt("#grid").innerHTML=t.cats.concat(["Drop 001"]).slice(0,4).map((e,i)=>`<article><div class="ph"><span>${String(i+1).padStart(2,"0")}</span></div><h4>${e}</h4><p>Product images and prices come from Shopify</p></article>`).join(""),uo.classList.add("open"),uo.focus()}document.addEventListener("click",n=>{let t=n.target.closest("[data-open]");if(t){if(performance.now()-Qd<500)return;if(Nt&&tn[Nt]&&t.dataset.open===we[Nt-1].id&&!Xe){nu();return}if(Nt&&tn[Nt]&&Xe&&Mn.some(e=>e.st===t.dataset.open))return;if(window.CL_READY&&t.dataset.open==="closet"){Qr("all");return}if(window.CL_READY&&Mn.some(e=>e.st===t.dataset.open)){Qr(t.dataset.open);return}zU(t.dataset.open)}n.target.closest("[data-close]")&&uo.classList.remove("open")});addEventListener("keydown",n=>{n.key==="Escape"&&uo.classList.remove("open")});addEventListener("pointermove",()=>document.body.classList.add("moved"),{once:!0});if(av)mt("#cursor").remove();else{let n=mt("#cursor"),t=0,e=0,i=0,s=0;addEventListener("pointermove",r=>{i=r.clientX,s=r.clientY}),(function r(){t+=(i-t)*.55,e+=(s-e)*.55,n.style.transform=`translate(${t}px,${e}px)`,requestAnimationFrame(r)})(),document.addEventListener("pointerover",r=>n.classList.toggle("big",!!r.target.closest("button,a,[data-open],#logo")))}var es=mt("#split"),xU=!1;function Fv(){if(xU)return;xU=!0;let n=window.__RM||{},t=[["rv","Neon Tower"],["fv","Fog Glass"],["av","Aero Outdoors"],["zv","Frozen"],["dv","Day Tower"],["gv","Golden Hour"]];mt("#split .sp-t .sp-bg").innerHTML=t.map(([a,o])=>`<i style="background-image:url(${n[a]})"><em>${o}</em></i>`).join("");let e=iu(),i={complete:"SUMECOJ00582",spring:"SUWOCTS00627",summer:"SU00025224",autumn:"SU00081465",winter:"SUMECOL00026"},s=e.filter(a=>i[a.id]),r=e.filter(a=>a.grp==="type")[1];r&&s.push(r),mt("#split .sp-c .sp-bg").innerHTML=s.map(a=>{let o=Kr(i[a.id]||a.ps[0]&&a.ps[0].id),l=o&&o.mdl;return`<i style="background:linear-gradient(160deg,${a.pal[0]},${a.pal[1]} 50%,${a.pal[2]})">${l?`<img src="${l}" alt="">`:""}<em>${a.name==="Shop all"?"Full catalogue":a.name+(a.grp==="type"?" edit":"")}</em></i>`}).join("")}function GU(){Fv(),ta=!0,es.setAttribute("aria-hidden","false"),es.classList.remove("out"),requestAnimationFrame(()=>requestAnimationFrame(()=>es.classList.add("on"))),$e("enter",.35)}function yU(n){es.classList.add("out"),setTimeout(()=>{es.classList.remove("on","out"),es.setAttribute("aria-hidden","true"),ta=!1,n&&n()},De?10:760)}function qd(n){!ta||es.classList.contains("out")||($e("open",.5),n==="cat"?yU(()=>ou()):yU())}es.addEventListener("click",n=>{let t=n.target.closest("[data-split]");t&&qd(t.dataset.split)});addEventListener("keydown",n=>{ta&&(n.key==="1"||n.key==="ArrowLeft"?qd("theme"):(n.key==="2"||n.key==="ArrowRight")&&qd("cat"))});var er=mt("#boot"),Un=null,jr=!1,nr=!1,Qs=null,VU=0,zc=0,$d=0,mo=mt("#herologo");function WU(){zc=mo.offsetWidth,$d=mo.offsetHeight}function qU(n){Qs=n,VU=performance.now(),WU()}addEventListener("resize",WU);function $U(){nr||(nr=!0,jr=!1,oo(),setTimeout(()=>$e("boot"),60),bU.set("rp-booted","1"),mt("#press").classList.remove("on"),Un&&!De&&Un.fastSpin(),setTimeout(()=>er.classList.add("flash"),De?0:420),setTimeout(()=>{er.classList.add("gone"),document.body.classList.add("live"),Zn=!0,Un&&(Un.setHost(mt("#herologo")),Un.hold(),qU(Un)),dU||GU(),dU=!1},De?10:950))}function XU(){!nr||!Zn||(es.classList.remove("on","out"),ta=!1,Zc(),$e("back"),nr=!1,jr=!1,Zn=!1,Nt=0,Xe=!1,Qs=null,rn=0,ye=0,vn=0,kc=0,ts=0,mo.style.opacity=0,Bc.style.opacity=0,CU.style.opacity=0,document.body.classList.remove("live"),er.classList.remove("flash"),er.classList.remove("gone"),er.classList.add("showlogo"),Un&&(Un.pause(!1),Un.setHost(mt("#logohost")),Un.replay(),Un.spinOn()),mt("#press").classList.remove("on"),setTimeout(()=>{jr=!0,mt("#press").classList.add("on")},De?100:2200))}addEventListener("keydown",n=>{jr||!nr&&n.key==="Escape"?$U():Zn&&!Nt&&(n.key==="h"||n.key==="H")&&rpHome()});addEventListener("pointerdown",n=>{(jr||!nr&&n.target.id==="skip")&&$U()});var rpHT;function rpHome(){if(!nr||!Zn)return;let b=document.body.classList,ov=["pz","clo","cat","dw-open","lb-open","sr-open","wl-open","sg-open","nav-open","bag-open","pg-open","mdl-open"].some(c=>b.contains(c))||tu.classList.contains("open")||ta,home=!Nt&&!Xe&&ye<.05&&rn===0&&!ov;if(home){XU();return}window.__rpCloseAll&&window.__rpCloseAll();b.contains("cat")&&qc();b.contains("pz")&&ir();Zc();Nt&&$e("back",.8);Nt=0;Xe=!1;ts=0;rn=0;Vd=0}mt("#logo").addEventListener("click",rpHome);if(bU.get("rp-booted"))er.classList.add("gone"),er.classList.add("showlogo"),nr=!0,document.body.classList.add("live"),Zn=!0,Un=wd(mt("#herologo")),Un.hold(),qU(Un),setTimeout(GU,300);else{let n=mt("#bar i"),t=0,e=setInterval(()=>{t+=1,n.style.width=Math.min(100,t*5)+"%",t>=20&&(clearInterval(e),mt("#loadtxt").textContent="System restored",Un=wd(mt("#logohost")),Un.spinOn(),mt("#boot").classList.add("showlogo"),setTimeout(()=>{jr=!0,mt("#press").classList.add("on")},De?100:2600))},De?5:110)}(function(){let n=mt("#boot .towers");if(!n)return;let t="";for(let e=0;e<26;e++)t+=`<u style="left:${e*4}%;height:${20+Math.random()*60}%;animation-delay:${-Math.random()*12}s;animation-duration:${9+Math.random()*10}s"></u>`;n.innerHTML=t})();(function(){let n="button,a,[data-open],#logo";addEventListener("pointerover",i=>{i.target.closest(n)&&$e("hover",.7)}),addEventListener("pointerdown",i=>{oo(),i.target.closest(n)&&!i.target.closest("#snd")&&$e("click")}),addEventListener("keydown",()=>oo(),{once:!0});let t=mt("#snd"),e=()=>{t.textContent="Sound: "+(Wr()?"OFF":"ON")};e(),t.addEventListener("click",()=>{Yp(!Wr()),e(),Wr()||$e("click")})})();var Bv=window.__SUP||{},Mn=[["SU00087633","CCD Digital Camera","Retro tech","neon","camera","shelf"],["SU00112627","Retro Handheld Console","Retro tech","neon","console","ott"],["SUAUDET00066","Chrome Wired Earphones (USB-C)","Retro tech","neon","earbuds","side"],["SUWATMD00004","Square Digital Watch","Watches","neon","watch","shelf2"],["SUWATMM00035","Rainbow Dial Digital Watch","Watches","neon","watch"],["SUWATMS00002","Classic Digital Watch","Watches","neon","watch"],["SUSTACW00101","Digital Clock Night Light Charger","Decor","neon","clock"],["SUJEWNP01060","Crystal Phone Charm","Accessories","neon","charm"],["SUMECOJ00582","Spine Faux Leather Jacket","Jackets","neon","jacket","sofa"],["SU00051462","Rhinestone Low-Rise Jeans","Denim","neon","jeans"],["SUWOCTS00627","Y2K Camisole Crop Top","Tops","fog","top","sofa"],["SUWOCTL00597","Bell Cuff V-Neck Crop Top","Tops","fog","top"],["SUWOCTL00274","Lace Patchwork Crop Top","Tops","fog","top"],["SUBAWHT00389","Distressed Faux Leather Underarm Bag","Bags","fog","bag","side"],["SU00156536","Croc Pattern Crossbody Bag","Bags","fog","bag","ott"],["SU00017019","Washed Denim Shoulder Bag","Bags","fog","bag","pillow"],["SUMECBC00253","Washed Loose Cargo Pants","Trousers","aero","cargo","sofa"],["SUMECBC00330","Straight Leg Cargo Pants","Trousers","aero","cargo"],["SU00021259","Low-Rise Flared Jeans","Denim","aero","jeans","ott"],["SU00351915","Low-Rise Bootcut Jeans","Denim","aero","jeans"],["SU00025224","Punk Denim Mini Skirt","Skirts","aero","skirt","side"],["SU00025418","Denim Skirt Set","Skirts","aero","skirt"],["SUWOCBS00070","Distressed Denim Mini Skirt","Skirts","aero","skirt"],["SU00355151","Star Studded Denim Belt","Accessories","aero","belt","shelf2"],["SU00120265","Heart Buckle Wide Belt","Accessories","aero","belt"],["SU00081465","Leopard Faux Fur Boots","Footwear","frozen","boot","ott"],["SU00057271","Faux Fur Winter Boots","Footwear","frozen","boot"],["SU00057272","Fur Lined Snow Boots","Footwear","frozen","boot"],["SUMECOL00026","Faux Fur Collar Jacket","Jackets","frozen","jacket","sofa"],["SUWOCOJ00648","Hooded Two-Piece Faux Leather Jacket","Jackets","frozen","jacket"],["SUFAAHF00280","Satin-Lined Knit Beanie","Headwear","frozen","beanie","pillow"],["SU00143415","Spiderweb Jacquard Beanie","Headwear","frozen","beanie","side"],["SU00068007","Distressed Union Flag Beanie","Headwear","frozen","beanie"]].map(([n,t,e,i,s,r])=>({id:n,name:t,cat:e,st:i,sh:s,hot:r,imgs:Bv[n]||[],mdl:(window.__MDL||{})[n]})),Es={neon:"Neon Tower",fog:"Fog Glass",aero:"Aero Outdoors",frozen:"Frozen"};{let H={"CCD Digital Camera": "neon", "Retro Handheld Console": "neon", "Chrome Wired Earphones (USB-C)": "neon", "Square Digital Watch": "neon", "Rainbow Dial Digital Watch": "neon", "Classic Digital Watch": "neon", "Digital Clock Night Light Charger": "neon", "Crystal Phone Charm": "neon", "Distressed Faux Leather Underarm Bag": "fog", "Croc Pattern Crossbody Bag": "fog", "Hooded Two-Piece Faux Leather Jacket": "fog", "Spine Faux Leather Jacket": "fog", "Washed Loose Cargo Pants": "day", "Straight Leg Cargo Pants": "day", "Y2K Camisole Crop Top": "day", "Bell Cuff V-Neck Crop Top": "day", "Lace Patchwork Crop Top": "day", "Low-Rise Flared Jeans": "golden", "Low-Rise Bootcut Jeans": "golden", "Rhinestone Low-Rise Jeans": "golden", "Washed Denim Shoulder Bag": "golden", "Punk Denim Mini Skirt": "aero", "Denim Skirt Set": "aero", "Distressed Denim Mini Skirt": "aero", "Star Studded Denim Belt": "aero", "Heart Buckle Wide Belt": "aero", "Leopard Faux Fur Boots": "frozen", "Faux Fur Winter Boots": "frozen", "Fur Lined Snow Boots": "frozen", "Faux Fur Collar Jacket": "frozen", "Satin-Lined Knit Beanie": "frozen", "Spiderweb Jacquard Beanie": "frozen", "Distressed Union Flag Beanie": "frozen"};Mn.forEach(p=>{if(H[p.name])p.st=H[p.name]});Es.day="Day Tower";Es.golden="Golden Hour";Es.lounge="Social Lounge";Es.desert="Desert Window";Es.forest="Forest Window";Es.coast="Coastal Window"}window.__setJr=n=>{Jr=n};window.__setRn=n=>{rn=n};window.__setYe=n=>{ye=n};window.__rp={studios:we,prods:Mn,stn:Es,ctx:()=>({live:Zn,openIdx:Nt,entered:Xe,ov:tu.classList.contains("open"),cls:document.body.className})};rU();var Ov={top:'<path d="M30 18L42 12Q50 24 58 12L70 18L84 38L72 44L67 37V66H33V37L28 44L16 38Z"/>',jacket:'<path d="M34 14L44 10Q50 20 56 10L66 14L90 34L84 82H72L68 46V90H32V46L28 82H16L10 34Z"/><path d="M50 20V90" fill="none"/>',jeans:'<path d="M30 10H70L75 90H56L50 38L44 90H25Z"/><path d="M30 18H70" fill="none"/>',cargo:'<path d="M28 10H72L78 90H55L50 40L45 90H22Z"/><rect x="29" y="52" width="13" height="16" rx="2"/><rect x="58" y="52" width="13" height="16" rx="2"/>',skirt:'<path d="M32 16H68L86 84H14Z"/><path d="M32 24H68" fill="none"/>',bag:'<path d="M34 40Q34 14 50 14Q66 14 66 40" fill="none" stroke-width="3"/><rect x="18" y="38" width="64" height="46" rx="6"/><path d="M18 52H82" fill="none"/>',boot:'<path d="M36 8H60V50L86 60Q92 64 90 78H28Q24 78 24 70Z"/><path d="M36 22H60" fill="none"/>',beanie:'<path d="M20 62Q20 26 50 24Q80 26 80 62Z"/><rect x="17" y="60" width="66" height="16" rx="4"/><circle cx="50" cy="20" r="7"/>',belt:'<rect x="6" y="42" width="88" height="16" rx="3"/><rect x="40" y="34" width="20" height="32" rx="4" fill="none" stroke-width="3"/>',camera:'<rect x="12" y="34" width="76" height="46" rx="6"/><rect x="28" y="26" width="20" height="10" rx="2"/><circle cx="50" cy="57" r="16" fill="rgba(10,20,40,.55)"/><circle cx="50" cy="57" r="8"/>',watch:'<path d="M38 8H62L64 34H36Z"/><path d="M36 66H64L62 92H38Z"/><rect x="26" y="32" width="48" height="36" rx="6"/><rect x="33" y="40" width="34" height="20" rx="2" fill="rgba(10,20,40,.55)"/>',clock:'<rect x="10" y="30" width="80" height="44" rx="6"/><rect x="20" y="40" width="60" height="24" rx="2" fill="rgba(10,20,40,.55)"/>',charm:'<path d="M30 6Q20 22 38 34" fill="none" stroke-width="2.5"/><path d="M50 36L70 58L50 86L30 58Z"/><path d="M30 58H70" fill="none"/>',console:'<rect x="14" y="24" width="72" height="52" rx="10"/><rect x="34" y="32" width="32" height="24" rx="2" fill="rgba(10,20,40,.55)"/><circle cx="24" cy="50" r="4"/><circle cx="76" cy="50" r="4"/>',earbuds:'<path d="M32 16Q32 60 50 72Q68 60 68 16" fill="none" stroke-width="3"/><circle cx="32" cy="14" r="7"/><circle cx="68" cy="14" r="7"/><rect x="46" y="72" width="8" height="18" rx="3"/>'},Oi=(n,t)=>`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="url(#pg-${t})" stroke="rgba(255,255,255,.9)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">${Ov[n]}</g></svg>`,Ei={neon:["#ffffff","#2ff3ff","#9a2fd0"],fog:["#ffffff","#9ff0f0","#2e8f95"],aero:["#ffffff","#a4f0c0","#1fae5a"],frozen:["#ffffff","#bfe0ff","#4a9fe0"]};document.body.insertAdjacentHTML("beforeend",`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(Ei).map(([n,t])=>`<linearGradient id="pg-${n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t[0]}"/><stop offset=".45" stop-color="${t[1]}"/><stop offset="1" stop-color="${t[2]}"/></linearGradient>`).join("")}</defs></svg>
<button id="closetbtn" class="ui">Open closet</button>
<aside id="pcard" role="dialog" aria-label="Product"></aside>
<section id="closet" aria-label="Closet"><div class="cl-top"><div class="cl-tt">Closet <b id="cl-n"></b></div><div id="cl-st" class="chips"></div><div id="cl-cat" class="chips"></div><button class="cl-x" data-clx>Close &times;</button></div>
<div id="cl-rail"><div class="cl-bar"></div><div id="cl-items"></div></div><div id="cl-name"></div><p class="cl-hint">Drag, scroll or use the arrow keys to spin. Click the front item to view it.</p></section>`);var _U={shelf:[230,540],shelf2:[310,700],ott:[735,695],side:[900,850],pillow:[1490,840],sofa:[440,800]};we.forEach((n,t)=>{let e=tn[t+1],i=Mn.filter(r=>r.st===n.id&&r.hot);if(!e||!i.length)return;let s=document.createElement("div");s.className="hs",s.innerHTML=i.map(r=>`<button data-pp="${r.id}" style="left:${_U[r.hot][0]}px;top:${_U[r.hot][1]}px" aria-label="${r.name}"><span>${r.name}</span></button>`).join(""),e.box.appendChild(s),e.hs=s});var ns=mt("#closet"),He=mt("#pcard"),YU=mt("#cl-items"),vU=mt("#cl-name"),Xd=mt("#closetbtn"),xt={list:[],rot:0,tgt:null,drag:!1,moved:0,lastI:0,raf:0,st:"all",cat:"all",last:0,front:-1,vx:0};YU.innerHTML=Mn.map(n=>`<button class="ci" data-p="${n.id}" aria-label="${n.name}"><i class="hk"></i>${Oi(n.sh,n.st)}</button>`).join("");var ZU=Object.fromEntries([...YU.children].map(n=>[n.dataset.p,n])),Kr=n=>Mn.find(t=>t.id===n);function Yd(){mt("#cl-st").innerHTML=["all",...Object.keys(Es)].map(t=>`<button data-fst="${t}" class="${xt.st===t?"on":""}">${t==="all"?"All studios":Es[t]}</button>`).join("");let n=[...new Set(Mn.filter(t=>xt.st==="all"||t.st===xt.st).map(t=>t.cat))];mt("#cl-cat").innerHTML=["all",...n].map(t=>`<button data-fcat="${t}" class="${xt.cat===t?"on":""}">${t==="all"?"Everything":t}</button>`).join("")}function Zd(){xt.list=Mn.filter(t=>(xt.st==="all"||t.st===xt.st)&&(xt.cat==="all"||t.cat===xt.cat));let n=new Set(xt.list.map(t=>t.id));Mn.forEach(t=>{ZU[t.id].style.display=n.has(t.id)?"":"none"}),mt("#cl-n").textContent=xt.list.length+(xt.list.length===1?" piece":" pieces"),xt.rot=0,xt.tgt=null,xt.lastI=performance.now()}function Hv(){let n=xt.list.length,t=innerWidth,e=innerHeight,i=6.2832/Math.max(n,1),s=Math.max(90,Math.min(e*.38,300)*Math.min(1,Math.pow(9/n,.4))),r=Math.min(t*.44,n<5?t*.12*n:760),a=e*.34,o=-2,l=-1;if(xt.list.forEach((c,h)=>{let d=xt.rot+h*i,f=Math.cos(d),u=Math.sin(d),m=(f+1)/2,y=.46+.54*m,U=ZU[c.id];U.style.width=s+"px",U.style.transform=`translate(${t/2+u*r-s/2}px,${a+(1-f)*10}px) scale(${y})`,U.style.opacity=(.1+.9*Math.pow(m,2)).toFixed(3),U.style.zIndex=Math.round(f*100)+100,U.style.pointerEvents=f>-.2?"auto":"none",f>o&&(o=f,l=h)}),l!==xt.front){xt.front=l;let c=xt.list[l];vU.innerHTML=c?`<b>${c.name}</b><span>${c.cat} &middot; ${Es[c.st]} &middot; \xA3 TBC</span>`:""}vU.style.top=a+s*1.05+30+"px"}function JU(n){if(!ns.classList.contains("open")){xt.raf=0;return}let t=Math.min(.05,(n-(xt.last||n))/1e3);xt.last=n;let e=xt.list.length,i=6.2832/Math.max(e,1);if(!xt.drag)if(xt.tgt!==null){let s=xt.tgt-xt.rot;xt.rot+=s*(1-Math.exp(-t*9)),Math.abs(s)<8e-4&&(xt.rot=xt.tgt,xt.tgt=null)}else Math.abs(xt.vx)>4e-4?(xt.rot+=xt.vx,xt.vx*=Math.pow(.02,t),Math.abs(xt.vx)<8e-4&&(xt.tgt=-Math.round(xt.rot/i)*i,xt.vx=0)):!De&&!He.classList.contains("open")&&performance.now()-xt.lastI>3500&&(xt.rot-=t*.07);Hv(),xt.raf=requestAnimationFrame(JU)}function Qr(n){xt.st=n&&Es[n]?n:"all",xt.cat="all",Yd(),Zd(),document.body.classList.add("clo"),ns.classList.add("open"),He.classList.remove("open"),xt.last=0,xt.raf||(xt.raf=requestAnimationFrame(JU)),$e("open",.5)}function go(){ns.classList.remove("open"),He.classList.remove("open"),document.body.classList.remove("clo")}function jU(n){He.style.setProperty("--pa",Vc[n.st]||"#8fb6ff"),He.innerHTML=`<button class="pc-x" data-pcx aria-label="Close">&times;</button><div class="pc-img">${Oi(n.sh,n.st)}<small>Placeholder cut-out</small></div><p class="pc-k">${Es[n.st]} &middot; ${n.cat}</p><h4>${n.name}</h4><p class="pc-p">\xA3 TBC <small>temporary, real prices after shipping check</small></p><div class="pc-b"><button data-pv>View product</button><button data-pcx>Close</button></div><p class="pc-n" hidden>Product pages will come from Shopify.</p>`,He.classList.add("open"),$e("enter",.4)}function kv(n){n>.97&&(window.__rvE>.97||(window.__rvAt=performance.now())),window.__rvE=n;let t=Nt&&we[Nt-1]&&Mn.some(i=>i.st===we[Nt-1].id),e=!!t&&Xe&&n>.92&&!document.body.classList.contains("clo");Xd.classList.toggle("on",e),Xd.dataset.st=t?we[Nt-1].id:""}document.addEventListener("click",n=>{let t=n.target.closest("[data-pp]");if(t){if(!(Nt&&Xe&&window.__rvE>.97&&performance.now()-Qd>1500&&performance.now()-(window.__rvAt||0)>600))return;$c(t,Kr(t.dataset.pp));return}if(n.target.closest("#closetbtn")){Qr(Xd.dataset.st);return}if(n.target.closest("[data-closet]")){n.preventDefault(),Zn&&Qr("all");return}if(n.target.closest("[data-clx]")){go();return}if(n.target.closest("[data-pcx]")){document.body.classList.contains("pz")?ir():He.classList.remove("open");return}if(n.target.closest("[data-pv]")){let r=mt("#pcard .pc-n");r&&(r.hidden=!1);return}let e=n.target.closest("[data-fst]");if(e){xt.st=e.dataset.fst,xt.cat="all",Yd(),Zd();return}let i=n.target.closest("[data-fcat]");if(i){xt.cat=i.dataset.fcat,Yd(),Zd();return}let s=n.target.closest(".ci");if(s&&ns.contains(s)){if(!ns.classList.contains("open")||xt.moved>6)return;let r=xt.list.findIndex(l=>l.id===s.dataset.p),a=xt.list.length,o=6.2832/a;if(r===xt.front)jU(xt.list[r]);else{let l=-r*o-xt.rot;l-=Math.round(l/6.2832)*6.2832,xt.tgt=xt.rot+l,xt.lastI=performance.now()}}});var Jd=0;ns.addEventListener("pointerdown",n=>{n.target.closest("button:not(.ci),.chips")||(xt.drag=!0,xt.moved=0,Jd=n.clientX,xt.vx=0,xt.tgt=null,xt.lastI=performance.now())});addEventListener("pointermove",n=>{if(!xt.drag)return;let t=n.clientX-Jd;Jd=n.clientX,xt.moved+=Math.abs(t);let e=t/Math.max(300,innerWidth*.4)*1.3;xt.rot+=e,xt.vx=e,xt.lastI=performance.now()});addEventListener("pointerup",()=>{if(!xt.drag)return;xt.drag=!1;let n=6.2832/Math.max(xt.list.length,1);Math.abs(xt.vx)<.004&&(xt.tgt=-Math.round(xt.rot/n)*n,xt.vx=0)});ns.addEventListener("wheel",n=>{n.preventDefault(),xt.tgt=null,xt.vx=0,xt.rot-=(n.deltaX+n.deltaY)*.0016,xt.lastI=performance.now()},{passive:!1});addEventListener("keydown",n=>{if(window.__rpEsc&&window.__rpEsc(n))return;if(n.key==="Escape"){if(document.body.classList.contains("pz")){Wt.rev?lu(!1):ir(),n.stopImmediatePropagation(),n.preventDefault();return}if(He.classList.contains("open")){He.classList.remove("open"),n.stopImmediatePropagation(),n.preventDefault();return}if(ns.classList.contains("open")){go(),n.stopImmediatePropagation(),n.preventDefault();return}}if(ns.classList.contains("open")&&(n.key==="ArrowLeft"||n.key==="ArrowRight")){let t=6.2832/Math.max(xt.list.length,1),e=xt.tgt!==null?xt.tgt:-Math.round(xt.rot/t)*t;xt.tgt=e+(n.key==="ArrowRight"?-t:t),xt.lastI=performance.now(),n.preventDefault()}},!0);document.body.insertAdjacentHTML("beforeend",'<div id="pstage" aria-hidden="true"><div id="pst-in"></div><p id="pst-n">Placeholder &middot; 3D model slot &middot; drag to turn</p></div>');var tr=mt("#pstage"),Fi=mt("#pst-in"),Wt={r:null,ry:0,drag:!1,x0:0,last:0,raf:0},MU={neon:["#2ff3ff","#ff4fd8","#f2f5ff"],fog:["#9ff0f0","#e8eef7","#2e8f95"],aero:["#a4f0c0","#f2f5ff","#1fae5a"],frozen:["#bfe0ff","#f2f5ff","#4a9fe0"]},zv=n=>/Tops|Jackets|Trousers|Denim|Skirts/.test(n),Gv=n=>/Footwear/.test(n);function KU(n){if(!document.body.classList.contains("pz")){Wt.raf=0;return}if(!Wt.drag&&!De&&(Wt.ry=Math.sin(n/1700)*18),Wt.m){let t=performance.now(),e=Math.min(.25,Math.max(0,(n-(Wt.lt||n))/1e3));Wt.lt=n,!Wt.drag&&t-(Wt.rel||0)>700&&si.relax(1-Math.exp(-e*6)),Wt.sa=(Wt.sa||0)+((Wt.drag||De||si.off()>.6||t-(Wt.rel||0)<700?0:14)-(Wt.sa||0))*.06,si.frame(Math.sin(n/1700)*(Wt.sa||0),Math.sin(n/1100)*.035),Fi.style.transform="none"}else Fi.style.transform=`translateY(${Math.sin(n/1100)*6}px) rotateY(${Wt.ry}deg)`;Wt.raf=requestAnimationFrame(KU)}function $c(n,t){let e=n?tn[Nt]:null;if(n&&!e)return;if(Wt.r=e,Wt.p=t,e){let l=n.getBoundingClientRect(),c=innerWidth,h=innerHeight,d=c<760,f=2.2,u=c/2,m=h/2,y=l.left+l.width/2,U=l.top+l.height/2,p=d?c/2:c*.3,_=d?h*.26:h*.5,x=p-(u+(y-u)*f),v=_-(m+(U-m)*f),b=Math.max(c/1920,h/1080),M=b*f,g=960*M,S=540*M;x=Math.min(g-u,Math.max(u-g,x)),v=Math.min(S-m,Math.max(m-S,v)),e.box.style.transition="transform 1.1s cubic-bezier(.2,.7,.15,1),filter 1.1s",e.box.style.transform=`translate(-50%,-50%) translate(${x}px,${v}px) scale(${M})`,e.box.style.filter="blur(3px) saturate(.92)"}if(Fi.innerHTML=Oi(t.sh,t.st),Fi.dataset.sh=t.sh,Wt.ry=0,Wt.m=!1,Wt.rev=!1,Fi.classList.remove("d3"),si.can(t.sh))try{Fi.classList.add("d3"),si.mount(Fi,t.sh,(Ei[t.st]||Ei.neon)[2],Vc[t.st],t.name),Wt.m=!0}catch{Fi.classList.remove("d3"),Fi.innerHTML=Oi(t.sh,t.st)}mt("#pst-n").textContent=(Wt.m?"Hand-built 3D":"Placeholder")+" \xB7 drag to turn";let i=MU[t.st]||MU.neon,s=Gv(t.cat)?["UK 4","UK 5","UK 6","UK 7"]:zv(t.cat)?["S","M","L","XL"]:["One size"];He.style.setProperty("--pa",Vc[t.st]||"#8fb6ff"),He.classList.add("pp");let r=t.imgs||[],a=r.length||4,o=`<div class="pp-gm" data-gm>${r[0]?`<img src="${r[0]}" alt="">`:`<span>Photo slot 1 of ${a}<small>supplier or own photos</small></span>`}</div><div class="pp-gt">${Array.from({length:a},(l,c)=>`<button data-gt="${c}"${c?"":' class="on"'} aria-label="Photo ${c+1}">${r[c]?`<img src="${r[c]}" alt="">`:c+1}</button>`).join("")}</div>`;Wt.imgs=r,Wt.gn=a,He.innerHTML=`<button class="pp-b" data-pcx>&larr; Back</button><h4>${t.name}</h4><p class="pc-k">${Es[t.st]} &middot; ${t.cat}</p>
 <div class="pp-g">${o}</div>
 <div class="pp-r"><span>Colour</span><div class="pp-sw"><button class="on" data-pgrad style="background:${(Ei[t.st]||Ei.neon)[2]}" aria-label="Default"></button>${i.map(l=>`<button data-pcol="${l}" style="background:${l}" aria-label="${l}"></button>`).join("")}</div></div>
 <div class="pp-r"><span>Size</span><div class="pp-sz">${s.map((l,c)=>`<button data-psz${c?"":' class="on"'}>${l}</button>`).join("")}</div></div>
 <div class="pp-r"><span>Price</span><div>&pound; TBC <small>temporary &middot; set after the shipping check</small></div></div>
 <button class="pp-add" data-addbag="${t.id}">Add to bag</button>
 <div class="pp-more">
  <div class="pp-r"><span>About</span><div class="pp-d">Placeholder description. The final text comes from the product listing in Shopify.</div></div>
  <div class="pp-r"><span>Details</span><div class="pp-d">Material, fit, sizing and care appear here from the product data, checked before launch.<br>SKU ${t.id}</div></div>
  <div class="pp-r"><span>Delivery</span><div class="pp-d">Shipping times and returns come from the store policy.</div></div></div>`,document.body.classList.add("pz"),He.classList.add("open"),tr.classList.add("on"),$e("enter",.4),Wt.raf||(Wt.raf=requestAnimationFrame(KU))}function lu(n){Wt.rev=n===void 0?!Wt.rev:n,He.classList.toggle("rv",Wt.rev),setTimeout(()=>{let t=He.querySelector(".pp-more");t&&He.scrollTo({top:Wt.rev?Math.max(0,t.offsetTop-24):0,behavior:"smooth"})},Wt.rev?140:0)}function ir(){let n=Wt.r;He.classList.remove("rv"),Wt.rev=!1,si.hide(),Wt.m=!1,document.body.classList.remove("pz"),He.classList.remove("open"),tr.classList.add("off"),tr.classList.remove("on"),n?(n.box.style.filter="",jd(),setTimeout(()=>{document.body.classList.contains("pz")||(n.box.style.transition=""),tr.classList.remove("off"),He.classList.remove("pp")},1150)):setTimeout(()=>{document.body.classList.contains("pz")||(tr.classList.remove("off"),He.classList.remove("pp"))},600)}document.addEventListener("click",n=>{if(!document.body.classList.contains("pz"))return;let t=n.target.closest("[data-pcol],[data-pgrad]"),e=n.target.closest("[data-psz]");if(t&&Wt.m&&si.setColor(t.dataset.pcol||(Ei[Wt.p.st]||Ei.neon)[2]),t){He.querySelectorAll(".pp-sw button").forEach(r=>r.classList.toggle("on",r===t));let s=Fi.querySelector("g");s&&s.setAttribute("fill",t.dataset.pcol||`url(#pg-${Wt.p.st||"neon"})`)}n.target.closest("[data-prev]")&&lu();let i=n.target.closest("[data-gt]");if(i){let s=+i.dataset.gt,r=He.querySelector("[data-gm]");He.querySelectorAll(".pp-gt button").forEach(a=>a.classList.toggle("on",a===i)),r&&(r.innerHTML=Wt.imgs[s]?`<img src="${Wt.imgs[s]}" alt="">`:`<span>Photo slot ${s+1} of ${Wt.gn}<small>supplier or own photos</small></span>`)}e&&He.querySelectorAll(".pp-sz button").forEach(s=>s.classList.toggle("on",s===e))});tr.addEventListener("pointerdown",n=>{Wt.drag=!0,Wt.rel=performance.now(),Wt.x0=n.clientX,Wt.y0=n.clientY,Wt.sx=n.clientX,Wt.sy=n.clientY});tr.addEventListener("pointerup",n=>{Math.hypot(n.clientX-Wt.sx,n.clientY-Wt.sy)<6&&n.target.closest("#pst-in")&&lu()});addEventListener("pointermove",n=>{if(!Wt.drag)return;let t=n.clientX-Wt.x0,e=n.clientY-Wt.y0;Wt.m?si.rotate(t*.5,e*.5):Wt.ry+=t*.5,Wt.x0=n.clientX,Wt.y0=n.clientY});addEventListener("pointerup",()=>{Wt.drag=!1,Wt.rel=performance.now()});window.__pz={push:n=>{let t=Kr(n),e=document.querySelector(`[data-pp="${n}"]`);e&&t&&$c(e,t)},out:()=>ir(),card:n=>{let t=Kr(n);t&&$c(null,t)}};window.CL_READY=!0;window.__cl={open:Qr,card:n=>jU(Kr(n)),CL:xt};{let n=mt("#s-closet .bg");if(n){let t=[["jacket","neon"],["cargo","aero"],["camera","neon"],["boot","frozen"],["bag","fog"],["beanie","frozen"],["skirt","aero"]];n.innerHTML=`<div class="cbg"><div class="bar"></div>${t.map(([i,s],r)=>`<div class="cit" style="left:${40+r*9.2}%;--d:${r%3*.5}s;--s:${.8+r*37%5*.07}">${Oi(i,s)}</div>`).join("")}</div>`;let e=mt("#s-closet .enter span");e&&(e.textContent="Open closet")}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
