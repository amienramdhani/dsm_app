(()=>{var Ll=0,eo=1,Dl=2;var En=1,Nl=2,si=3,cn=0,Jt=1,ee=2,Tn=0,ri=1,no=2,io=3,so=4,Fl=5;var wn=100,Bl=101,Ol=102,zl=103,Vl=104,kl=200,Gl=201,Hl=202,Wl=203,ro=204,ao=205,Xl=206,Ql=207,Yl=208,Jl=209,ql=210,Zl=211,Kl=212,$l=213,jl=214,zs=0,Vs=1,ks=2,Qn=3,Gs=4,Hs=5,Ws=6,Xs=7,Sr=0,Ac=1,tc=2,Pe=0,oo=1,lo=2,co=3,ho=4,uo=5,fo=6,po=7;var mo=300,Je=301,hn=302,Zi=303,Ki=304,Qs=1e3,Se=1001,Ys=1002,St=1003,br=1004;var go=1005;var Xt=1006,ec=1007;var Rn=1008;var Zt=1009,_o=1010,xo=1011,ai=1012,Er=1013,de=1014,re=1015,fe=1016,Tr=1017,wr=1018,Cn=1020,yo=35902,vo=35899,Mo=1021,So=1022,pe=1023,Te=1026,Ue=1027,bo=1028,Rr=1029,un=1030,Cr=1031;var Ir=1033,$i=33776,ji=33777,As=33778,ts=33779,Pr=35840,Ur=35841,Lr=35842,Dr=35843,Nr=36196,Fr=37492,Br=37496,Or=37488,zr=37489,es=37490,Vr=37491,kr=37808,Gr=37809,Hr=37810,Wr=37811,Xr=37812,Qr=37813,Yr=37814,Jr=37815,qr=37816,Zr=37817,Kr=37818,$r=37819,jr=37820,Aa=37821,ta=36492,ea=36494,na=36495,ia=36283,sa=36284,ns=36285,ra=36286;var xi=2300,Js=2301,Bs=2302,Wa=2303,Xa=2400,Qa=2401,Ya=2402;var nc=3200;var aa=0,ic=1,qe="",Ht="srgb",yi="srgb-linear",vi="linear",ct="srgb";var Os=7680;var sc=519,rc=512,ac=513,oc=514,Eo=515,lc=516,cc=517,To=518,wo=519,hc=35044;var Ro="300 es",se=2e3,Yn=2001;function nh(n){for(let A=n.length-1;A>=0;--A)if(n[A]>=65535)return!0;return!1}var ih={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ih.Float16Array=Float16Array);function sh(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Mi(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function uc(){let n=Mi("canvas");return n.style.display="block",n}var jo={},Jn=null;function Co(...n){let A="THREE."+n.shift();Jn?Jn("log",A,...n):console.log(A,...n)}function dc(n){let A=n[0];if(typeof A=="string"&&A.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function WA(...n){n=dc(n);let A="THREE."+n.shift();if(Jn)Jn("warn",A,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(A)):console.warn(A,...n)}}function GA(...n){n=dc(n);let A="THREE."+n.shift();if(Jn)Jn("error",A,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(A)):console.error(A,...n)}}function be(...n){let A=n.join(" ");A in jo||(jo[A]=!0,WA(...n))}function fc(n,A,t){return new Promise(function(e,i){function s(){switch(n.clientWaitSync(A,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:e()}}setTimeout(s,t)})}var pc={[zs]:zs,[ks]:Ws,[Gs]:Gs,[Qn]:Hs,[Vs]:Vs,[Ws]:ks,[Xs]:Xs,[Hs]:Qn},we=class{addEventListener(A,t){this._listeners===void 0&&(this._listeners={});let e=this._listeners;e[A]===void 0&&(e[A]=[]),e[A].indexOf(t)===-1&&e[A].push(t)}hasEventListener(A,t){let e=this._listeners;return e===void 0?!1:e[A]!==void 0&&e[A].indexOf(t)!==-1}removeEventListener(A,t){let e=this._listeners;if(e===void 0)return;let i=e[A];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(A){let t=this._listeners;if(t===void 0)return;let e=t[A.type];if(e!==void 0){A.target=this;let i=e.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,A);A.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ga=Math.PI/180,qs=180/Math.PI;function oi(){let n=Math.random()*4294967295|0,A=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0;return(zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]+"-"+zt[A&255]+zt[A>>8&255]+"-"+zt[A>>16&15|64]+zt[A>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[e&255]+zt[e>>8&255]+zt[e>>16&255]+zt[e>>24&255]).toLowerCase()}function At(n,A,t){return Math.max(A,Math.min(t,n))}function rh(n,A){return(n%A+A)%A}function _a(n,A,t){return(1-t)*n+t*A}function oa(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Io(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ah(n,A){if(A.constructor===Float32Array||typeof Float16Array<"u"&&A.constructor===Float16Array)return n;let t=Io(A);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function oh(n,A){if(A.constructor===Float32Array||typeof Float16Array<"u"&&A.constructor===Float16Array)return n;let t=Io(A);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Fo=class Fo{constructor(A=0,t=0){this.x=A,this.y=t}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,t){return this.x=A,this.y=t,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let t=this.x,e=this.y,i=A.elements;return this.x=i[0]*t+i[3]*e+i[6],this.y=i[1]*t+i[4]*e+i[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,t){return this.x=At(this.x,A.x,t.x),this.y=At(this.y,A.y,t.y),this}clampScalar(A,t){return this.x=At(this.x,A,t),this.y=At(this.y,A,t),this}clampLength(A,t){let e=this.length();return this.divideScalar(e||1).multiplyScalar(At(e,A,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let t=Math.sqrt(this.lengthSq()*A.lengthSq());if(t===0)return Math.PI/2;let e=this.dot(A)/t;return Math.acos(At(e,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let t=this.x-A.x,e=this.y-A.y;return t*t+e*e}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this}lerpVectors(A,t,e){return this.x=A.x+(t.x-A.x)*e,this.y=A.y+(t.y-A.y)*e,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this}rotateAround(A,t){let e=Math.cos(t),i=Math.sin(t),s=this.x-A.x,r=this.y-A.y;return this.x=s*e-r*i+A.x,this.y=s*i+r*e+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fo.prototype.isVector2=!0;var pA=Fo,Re=class{constructor(A=0,t=0,e=0,i=1){this.isQuaternion=!0,this._x=A,this._y=t,this._z=e,this._w=i}static slerpFlat(A,t,e,i,s,r,a){let o=e[i+0],l=e[i+1],c=e[i+2],u=e[i+3],h=s[r+0],d=s[r+1],g=s[r+2],y=s[r+3];if(u!==y||o!==h||l!==d||c!==g){let p=o*h+l*d+c*g+u*y;p<0&&(h=-h,d=-d,g=-g,y=-y,p=-p);let m=1-a;if(p<.9995){let E=Math.acos(p),T=Math.sin(E);m=Math.sin(m*E)/T,a=Math.sin(a*E)/T,o=o*m+h*a,l=l*m+d*a,c=c*m+g*a,u=u*m+y*a}else{o=o*m+h*a,l=l*m+d*a,c=c*m+g*a,u=u*m+y*a;let E=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=E,l*=E,c*=E,u*=E}}A[t]=o,A[t+1]=l,A[t+2]=c,A[t+3]=u}static multiplyQuaternionsFlat(A,t,e,i,s,r){let a=e[i],o=e[i+1],l=e[i+2],c=e[i+3],u=s[r],h=s[r+1],d=s[r+2],g=s[r+3];return A[t]=a*g+c*u+o*d-l*h,A[t+1]=o*g+c*h+l*u-a*d,A[t+2]=l*g+c*d+a*h-o*u,A[t+3]=c*g-a*u-o*h-l*d,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,t,e,i){return this._x=A,this._y=t,this._z=e,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,t=!0){let e=A._x,i=A._y,s=A._z,r=A._order,a=Math.cos,o=Math.sin,l=a(e/2),c=a(i/2),u=a(s/2),h=o(e/2),d=o(i/2),g=o(s/2);switch(r){case"XYZ":this._x=h*c*u+l*d*g,this._y=l*d*u-h*c*g,this._z=l*c*g+h*d*u,this._w=l*c*u-h*d*g;break;case"YXZ":this._x=h*c*u+l*d*g,this._y=l*d*u-h*c*g,this._z=l*c*g-h*d*u,this._w=l*c*u+h*d*g;break;case"ZXY":this._x=h*c*u-l*d*g,this._y=l*d*u+h*c*g,this._z=l*c*g+h*d*u,this._w=l*c*u-h*d*g;break;case"ZYX":this._x=h*c*u-l*d*g,this._y=l*d*u+h*c*g,this._z=l*c*g-h*d*u,this._w=l*c*u+h*d*g;break;case"YZX":this._x=h*c*u+l*d*g,this._y=l*d*u+h*c*g,this._z=l*c*g-h*d*u,this._w=l*c*u-h*d*g;break;case"XZY":this._x=h*c*u-l*d*g,this._y=l*d*u-h*c*g,this._z=l*c*g+h*d*u,this._w=l*c*u+h*d*g;break;default:WA("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,t){let e=t/2,i=Math.sin(e);return this._x=A.x*i,this._y=A.y*i,this._z=A.z*i,this._w=Math.cos(e),this._onChangeCallback(),this}setFromRotationMatrix(A){let t=A.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10],h=e+a+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(e>a&&e>u){let d=2*Math.sqrt(1+e-a-u);this._w=(c-o)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-e-u);this._w=(s-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+u-e-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(A,t){let e=A.dot(t)+1;return e<1e-8?(e=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=e):(this._x=0,this._y=-A.z,this._z=A.y,this._w=e)):(this._x=A.y*t.z-A.z*t.y,this._y=A.z*t.x-A.x*t.z,this._z=A.x*t.y-A.y*t.x,this._w=e),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(At(this.dot(A),-1,1)))}rotateTowards(A,t){let e=this.angleTo(A);if(e===0)return this;let i=Math.min(1,t/e);return this.slerp(A,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,t){let e=A._x,i=A._y,s=A._z,r=A._w,a=t._x,o=t._y,l=t._z,c=t._w;return this._x=e*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-e*l,this._z=s*c+r*l+e*o-i*a,this._w=r*c-e*a-i*o-s*l,this._onChangeCallback(),this}slerp(A,t){let e=A._x,i=A._y,s=A._z,r=A._w,a=this.dot(A);a<0&&(e=-e,i=-i,s=-s,r=-r,a=-a);let o=1-t;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+e*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+e*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(A,t,e){return this.copy(A).slerp(t,e)}random(){let A=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),e=Math.random(),i=Math.sqrt(1-e),s=Math.sqrt(e);return this.set(i*Math.sin(A),i*Math.cos(A),s*Math.sin(t),s*Math.cos(t))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,t=0){return this._x=A[t],this._y=A[t+1],this._z=A[t+2],this._w=A[t+3],this._onChangeCallback(),this}toArray(A=[],t=0){return A[t]=this._x,A[t+1]=this._y,A[t+2]=this._z,A[t+3]=this._w,A}fromBufferAttribute(A,t){return this._x=A.getX(t),this._y=A.getY(t),this._z=A.getZ(t),this._w=A.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bo=class Bo{constructor(A=0,t=0,e=0){this.x=A,this.y=t,this.z=e}set(A,t,e){return e===void 0&&(e=this.z),this.x=A,this.y=t,this.z=e,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this.z=A.z+t.z,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this.z+=A.z*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this.z=A.z-t.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,t){return this.x=A.x*t.x,this.y=A.y*t.y,this.z=A.z*t.z,this}applyEuler(A){return this.applyQuaternion(Al.setFromEuler(A))}applyAxisAngle(A,t){return this.applyQuaternion(Al.setFromAxisAngle(A,t))}applyMatrix3(A){let t=this.x,e=this.y,i=this.z,s=A.elements;return this.x=s[0]*t+s[3]*e+s[6]*i,this.y=s[1]*t+s[4]*e+s[7]*i,this.z=s[2]*t+s[5]*e+s[8]*i,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let t=this.x,e=this.y,i=this.z,s=A.elements,r=1/(s[3]*t+s[7]*e+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*e+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*e+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*e+s[10]*i+s[14])*r,this}applyQuaternion(A){let t=this.x,e=this.y,i=this.z,s=A.x,r=A.y,a=A.z,o=A.w,l=2*(r*i-a*e),c=2*(a*t-s*i),u=2*(s*e-r*t);return this.x=t+o*l+r*u-a*c,this.y=e+o*c+a*l-s*u,this.z=i+o*u+s*c-r*l,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let t=this.x,e=this.y,i=this.z,s=A.elements;return this.x=s[0]*t+s[4]*e+s[8]*i,this.y=s[1]*t+s[5]*e+s[9]*i,this.z=s[2]*t+s[6]*e+s[10]*i,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,t){return this.x=At(this.x,A.x,t.x),this.y=At(this.y,A.y,t.y),this.z=At(this.z,A.z,t.z),this}clampScalar(A,t){return this.x=At(this.x,A,t),this.y=At(this.y,A,t),this.z=At(this.z,A,t),this}clampLength(A,t){let e=this.length();return this.divideScalar(e||1).multiplyScalar(At(e,A,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this.z+=(A.z-this.z)*t,this}lerpVectors(A,t,e){return this.x=A.x+(t.x-A.x)*e,this.y=A.y+(t.y-A.y)*e,this.z=A.z+(t.z-A.z)*e,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,t){let e=A.x,i=A.y,s=A.z,r=t.x,a=t.y,o=t.z;return this.x=i*o-s*a,this.y=s*r-e*o,this.z=e*a-i*r,this}projectOnVector(A){let t=A.lengthSq();if(t===0)return this.set(0,0,0);let e=A.dot(this)/t;return this.copy(A).multiplyScalar(e)}projectOnPlane(A){return xa.copy(this).projectOnVector(A),this.sub(xa)}reflect(A){return this.sub(xa.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let t=Math.sqrt(this.lengthSq()*A.lengthSq());if(t===0)return Math.PI/2;let e=this.dot(A)/t;return Math.acos(At(e,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let t=this.x-A.x,e=this.y-A.y,i=this.z-A.z;return t*t+e*e+i*i}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,t,e){let i=Math.sin(t)*A;return this.x=i*Math.sin(e),this.y=Math.cos(t)*A,this.z=i*Math.cos(e),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,t,e){return this.x=A*Math.sin(t),this.y=e,this.z=A*Math.cos(t),this}setFromMatrixPosition(A){let t=A.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(A){let t=this.setFromMatrixColumn(A,0).length(),e=this.setFromMatrixColumn(A,1).length(),i=this.setFromMatrixColumn(A,2).length();return this.x=t,this.y=e,this.z=i,this}setFromMatrixColumn(A,t){return this.fromArray(A.elements,t*4)}setFromMatrix3Column(A,t){return this.fromArray(A.elements,t*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this.z=A[t+2],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A[t+2]=this.z,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this.z=A.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,t=Math.random()*2-1,e=Math.sqrt(1-t*t);return this.x=e*Math.cos(A),this.y=t,this.z=e*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bo.prototype.isVector3=!0;var B=Bo,xa=new B,Al=new Re,Oo=class Oo{constructor(A,t,e,i,s,r,a,o,l){this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,t,e,i,s,r,a,o,l)}set(A,t,e,i,s,r,a,o,l){let c=this.elements;return c[0]=A,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=e,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let t=this.elements,e=A.elements;return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],this}extractBasis(A,t,e){return A.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),e.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let t=A.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,t){let e=A.elements,i=t.elements,s=this.elements,r=e[0],a=e[3],o=e[6],l=e[1],c=e[4],u=e[7],h=e[2],d=e[5],g=e[8],y=i[0],p=i[3],m=i[6],E=i[1],T=i[4],b=i[7],C=i[2],S=i[5],f=i[8];return s[0]=r*y+a*E+o*C,s[3]=r*p+a*T+o*S,s[6]=r*m+a*b+o*f,s[1]=l*y+c*E+u*C,s[4]=l*p+c*T+u*S,s[7]=l*m+c*b+u*f,s[2]=h*y+d*E+g*C,s[5]=h*p+d*T+g*S,s[8]=h*m+d*b+g*f,this}multiplyScalar(A){let t=this.elements;return t[0]*=A,t[3]*=A,t[6]*=A,t[1]*=A,t[4]*=A,t[7]*=A,t[2]*=A,t[5]*=A,t[8]*=A,this}determinant(){let A=this.elements,t=A[0],e=A[1],i=A[2],s=A[3],r=A[4],a=A[5],o=A[6],l=A[7],c=A[8];return t*r*c-t*a*l-e*s*c+e*a*o+i*s*l-i*r*o}invert(){let A=this.elements,t=A[0],e=A[1],i=A[2],s=A[3],r=A[4],a=A[5],o=A[6],l=A[7],c=A[8],u=c*r-a*l,h=a*o-c*s,d=l*s-r*o,g=t*u+e*h+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return A[0]=u*y,A[1]=(i*l-c*e)*y,A[2]=(a*e-i*r)*y,A[3]=h*y,A[4]=(c*t-i*o)*y,A[5]=(i*s-a*t)*y,A[6]=d*y,A[7]=(e*o-l*t)*y,A[8]=(r*t-e*s)*y,this}transpose(){let A,t=this.elements;return A=t[1],t[1]=t[3],t[3]=A,A=t[2],t[2]=t[6],t[6]=A,A=t[5],t[5]=t[7],t[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let t=this.elements;return A[0]=t[0],A[1]=t[3],A[2]=t[6],A[3]=t[1],A[4]=t[4],A[5]=t[7],A[6]=t[2],A[7]=t[5],A[8]=t[8],this}setUvTransform(A,t,e,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(e*o,e*l,-e*(o*r+l*a)+r+A,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(A,t){return be("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ya.makeScale(A,t)),this}rotate(A){return be("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ya.makeRotation(-A)),this}translate(A,t){return be("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ya.makeTranslation(A,t)),this}makeTranslation(A,t){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,t,0,0,1),this}makeRotation(A){let t=Math.cos(A),e=Math.sin(A);return this.set(t,-e,0,e,t,0,0,0,1),this}makeScale(A,t){return this.set(A,0,0,0,t,0,0,0,1),this}equals(A){let t=this.elements,e=A.elements;for(let i=0;i<9;i++)if(t[i]!==e[i])return!1;return!0}fromArray(A,t=0){for(let e=0;e<9;e++)this.elements[e]=A[e+t];return this}toArray(A=[],t=0){let e=this.elements;return A[t]=e[0],A[t+1]=e[1],A[t+2]=e[2],A[t+3]=e[3],A[t+4]=e[4],A[t+5]=e[5],A[t+6]=e[6],A[t+7]=e[7],A[t+8]=e[8],A}clone(){return new this.constructor().fromArray(this.elements)}};Oo.prototype.isMatrix3=!0;var YA=Oo,ya=new YA,tl=new YA().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new YA().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lh(){let n={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ct&&(i.r=We(i.r),i.g=We(i.g),i.b=We(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ct&&(i.r=Xn(i.r),i.g=Xn(i.g),i.b=Xn(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qe?vi:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},A=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],e=[.3127,.329];return n.define({[yi]:{primaries:A,whitePoint:e,transfer:vi,toXYZ:tl,fromXYZ:el,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:A,whitePoint:e,transfer:ct,toXYZ:tl,fromXYZ:el,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),n}var st=lh();function We(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Un,Zs=class{static getDataURL(A,t="image/png"){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let e;if(A instanceof HTMLCanvasElement)e=A;else{Un===void 0&&(Un=Mi("canvas")),Un.width=A.width,Un.height=A.height;let i=Un.getContext("2d");A instanceof ImageData?i.putImageData(A,0,0):i.drawImage(A,0,0,A.width,A.height),e=Un}return e.toDataURL(t)}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let t=Mi("canvas");t.width=A.width,t.height=A.height;let e=t.getContext("2d");e.drawImage(A,0,0,A.width,A.height);let i=e.getImageData(0,0,A.width,A.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=We(s[r]/255)*255;return e.putImageData(i,0,0),t}else if(A.data){let t=A.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(We(t[e]/255)*255):t[e]=We(t[e]);return{data:t,width:A.width,height:A.height}}else return WA("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},ch=0,qn=class{constructor(A=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ch++}),this.uuid=oi(),this.data=A,this.dataReady=!0,this.version=0}getSize(A){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?A.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?A.set(t.displayWidth,t.displayHeight,0):t!==null?A.set(t.width||0,t.height||0,t.depth||0):A.set(0,0,0),A}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let t=A===void 0||typeof A=="string";if(!t&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let e={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(va(i[r].image)):s.push(va(i[r]))}else s=va(i);e.url=s}return t||(A.images[this.uuid]=e),e}};function va(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zs.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(WA("Texture: Unable to serialize Texture."),{})}var hh=0,Ma=new B,Qt=class n extends we{constructor(A=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,e=Se,i=Se,s=Xt,r=Rn,a=pe,o=Zt,l=n.DEFAULT_ANISOTROPY,c=qe){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=oi(),this.name="",this.source=new qn(A),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=e,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new pA(0,0),this.repeat=new pA(1,1),this.center=new pA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new YA,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(A&&A.depth&&A.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ma).x}get height(){return this.source.getSize(Ma).y}get depth(){return this.source.getSize(Ma).z}get image(){return this.source.data}set image(A){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(A,t){this.updateRanges.push({start:A,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.normalized=A.normalized,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.mipmapsAutoUpdate=A.mipmapsAutoUpdate,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.renderTarget=A.renderTarget,this.isRenderTargetTexture=A.isRenderTargetTexture,this.isPMREMTexture=A.isPMREMTexture,this.isArrayTexture=A.isArrayTexture,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}setValues(A){for(let t in A){let e=A[t];if(e===void 0){WA(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){WA(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&e&&i.isVector2&&e.isVector2||i&&e&&i.isVector3&&e.isVector3||i&&e&&i.isMatrix3&&e.isMatrix3?i.copy(e):this[t]=e}}toJSON(A){let t=A===void 0||typeof A=="string";if(!t&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let e={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(e.userData=this.userData),t||(A.textures[this.uuid]=e),e}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==mo)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case Qs:A.x=A.x-Math.floor(A.x);break;case Se:A.x=A.x<0?0:1;break;case Ys:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case Qs:A.y=A.y-Math.floor(A.y);break;case Se:A.y=A.y<0?0:1;break;case Ys:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=mo;Qt.DEFAULT_ANISOTROPY=1;var zo=class zo{constructor(A=0,t=0,e=0,i=1){this.x=A,this.y=t,this.z=e,this.w=i}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,t,e,i){return this.x=A,this.y=t,this.z=e,this.w=i,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this.z=A.z+t.z,this.w=A.w+t.w,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this.z+=A.z*t,this.w+=A.w*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this.z=A.z-t.z,this.w=A.w-t.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let t=this.x,e=this.y,i=this.z,s=this.w,r=A.elements;return this.x=r[0]*t+r[4]*e+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*e+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*e+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*e+r[11]*i+r[15]*s,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){let t=At(A.w,-1,1);this.w=2*Math.acos(t);let e=Math.sqrt(1-t*t);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/e,this.y=A.y/e,this.z=A.z/e),this}setAxisAngleFromRotationMatrix(A){let t,e,i,s,o=A.elements,l=o[0],c=o[4],u=o[8],h=o[1],d=o[5],g=o[9],y=o[2],p=o[6],m=o[10];if(Math.abs(c-h)<.01&&Math.abs(u-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+y)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,b=(d+1)/2,C=(m+1)/2,S=(c+h)/4,f=(u+y)/4,v=(g+p)/4;return T>b&&T>C?T<.01?(e=0,i=.707106781,s=.707106781):(e=Math.sqrt(T),i=S/e,s=f/e):b>C?b<.01?(e=.707106781,i=0,s=.707106781):(i=Math.sqrt(b),e=S/i,s=v/i):C<.01?(e=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),e=f/s,i=v/s),this.set(e,i,s,t),this}let E=Math.sqrt((p-g)*(p-g)+(u-y)*(u-y)+(h-c)*(h-c));return Math.abs(E)<.001&&(E=1),this.x=(p-g)/E,this.y=(u-y)/E,this.z=(h-c)/E,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(A){let t=A.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,t){return this.x=At(this.x,A.x,t.x),this.y=At(this.y,A.y,t.y),this.z=At(this.z,A.z,t.z),this.w=At(this.w,A.w,t.w),this}clampScalar(A,t){return this.x=At(this.x,A,t),this.y=At(this.y,A,t),this.z=At(this.z,A,t),this.w=At(this.w,A,t),this}clampLength(A,t){let e=this.length();return this.divideScalar(e||1).multiplyScalar(At(e,A,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this.z+=(A.z-this.z)*t,this.w+=(A.w-this.w)*t,this}lerpVectors(A,t,e){return this.x=A.x+(t.x-A.x)*e,this.y=A.y+(t.y-A.y)*e,this.z=A.z+(t.z-A.z)*e,this.w=A.w+(t.w-A.w)*e,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this.z=A[t+2],this.w=A[t+3],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A[t+2]=this.z,A[t+3]=this.w,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this.z=A.getZ(t),this.w=A.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zo.prototype.isVector4=!0;var gt=zo,Ks=class extends we{constructor(A=1,t=1,e={}){super(),e=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},e),this.isRenderTarget=!0,this.width=A,this.height=t,this.depth=e.depth,this.scissor=new gt(0,0,A,t),this.scissorTest=!1,this.viewport=new gt(0,0,A,t),this.textures=[];let i=e.count;for(let s=0;s<i;s++)this.textures[s]=new Qt({width:A,height:t,depth:e.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(e),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=e.depthTexture,this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture}_setTextureOptions(A={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};A.mapping!==void 0&&(t.mapping=A.mapping),A.wrapS!==void 0&&(t.wrapS=A.wrapS),A.wrapT!==void 0&&(t.wrapT=A.wrapT),A.wrapR!==void 0&&(t.wrapR=A.wrapR),A.magFilter!==void 0&&(t.magFilter=A.magFilter),A.minFilter!==void 0&&(t.minFilter=A.minFilter),A.format!==void 0&&(t.format=A.format),A.type!==void 0&&(t.type=A.type),A.anisotropy!==void 0&&(t.anisotropy=A.anisotropy),A.colorSpace!==void 0&&(t.colorSpace=A.colorSpace),A.flipY!==void 0&&(t.flipY=A.flipY),A.generateMipmaps!==void 0&&(t.generateMipmaps=A.generateMipmaps),A.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=A.mipmapsAutoUpdate),A.internalFormat!==void 0&&(t.internalFormat=A.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}set depthTexture(A){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),A!==null&&A.renderTarget===null&&(A.renderTarget=this),this._depthTexture=A}get depthTexture(){return this._depthTexture}setSize(A,t,e=1){if(this.width!==A||this.height!==t||this.depth!==e){this.width=A,this.height=t,this.depth=e;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;o.width=A,o.height=t,o.depth=e,a.isData3DTexture!==!0&&(a.isArrayTexture=o.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=A,i.image.height=t,i.image.depth=e),this.dispose()}this.viewport.set(0,0,A,t),this.scissor.set(0,0,A,t)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let t=0,e=A.textures.length;t<e;t++){this.textures[t]=A.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},A.textures[t].image);this.textures[t].source=new qn(i)}if(this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveColorBuffer=A.resolveColorBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this.storeMultisampledColorBuffer=A.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=A.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=A.storeMultisampledStencilBuffer,A.depthTexture!==null)if(A.depthTexture.renderTarget===A){let t=A.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=A.depthTexture;else this.depthTexture=null;return this.samples=A.samples,this.multiview=A.multiview,this.useArrayDepthTexture=A.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends Ks{constructor(A=1,t=1,e={}){super(A,t,e),this.isWebGLRenderTarget=!0}},Si=class extends Qt{constructor(A=null,t=1,e=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:t,height:e,depth:i},this.magFilter=St,this.minFilter=St,this.wrapR=Se,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var $s=class extends Qt{constructor(A=null,t=1,e=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:t,height:e,depth:i},this.magFilter=St,this.minFilter=St,this.wrapR=Se,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}};var Mr=class Mr{constructor(A,t,e,i,s,r,a,o,l,c,u,h,d,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,t,e,i,s,r,a,o,l,c,u,h,d,g,y,p)}set(A,t,e,i,s,r,a,o,l,c,u,h,d,g,y,p){let m=this.elements;return m[0]=A,m[4]=t,m[8]=e,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=o,m[2]=l,m[6]=c,m[10]=u,m[14]=h,m[3]=d,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mr().fromArray(this.elements)}copy(A){let t=this.elements,e=A.elements;return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],this}copyPosition(A){let t=this.elements,e=A.elements;return t[12]=e[12],t[13]=e[13],t[14]=e[14],this}setFromMatrix3(A){let t=A.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(A,t,e){return this.determinantAffine()===0?(A.set(1,0,0),t.set(0,1,0),e.set(0,0,1),this):(A.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),e.setFromMatrixColumn(this,2),this)}makeBasis(A,t,e){return this.set(A.x,t.x,e.x,0,A.y,t.y,e.y,0,A.z,t.z,e.z,0,0,0,0,1),this}extractRotation(A){if(A.determinantAffine()===0)return this.identity();let t=this.elements,e=A.elements,i=1/Ln.setFromMatrixColumn(A,0).length(),s=1/Ln.setFromMatrixColumn(A,1).length(),r=1/Ln.setFromMatrixColumn(A,2).length();return t[0]=e[0]*i,t[1]=e[1]*i,t[2]=e[2]*i,t[3]=0,t[4]=e[4]*s,t[5]=e[5]*s,t[6]=e[6]*s,t[7]=0,t[8]=e[8]*r,t[9]=e[9]*r,t[10]=e[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(A){let t=this.elements,e=A.x,i=A.y,s=A.z,r=Math.cos(e),a=Math.sin(e),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(A.order==="XYZ"){let h=r*c,d=r*u,g=a*c,y=a*u;t[0]=o*c,t[4]=-o*u,t[8]=l,t[1]=d+g*l,t[5]=h-y*l,t[9]=-a*o,t[2]=y-h*l,t[6]=g+d*l,t[10]=r*o}else if(A.order==="YXZ"){let h=o*c,d=o*u,g=l*c,y=l*u;t[0]=h+y*a,t[4]=g*a-d,t[8]=r*l,t[1]=r*u,t[5]=r*c,t[9]=-a,t[2]=d*a-g,t[6]=y+h*a,t[10]=r*o}else if(A.order==="ZXY"){let h=o*c,d=o*u,g=l*c,y=l*u;t[0]=h-y*a,t[4]=-r*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=r*c,t[9]=y-h*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(A.order==="ZYX"){let h=r*c,d=r*u,g=a*c,y=a*u;t[0]=o*c,t[4]=g*l-d,t[8]=h*l+y,t[1]=o*u,t[5]=y*l+h,t[9]=d*l-g,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(A.order==="YZX"){let h=r*o,d=r*l,g=a*o,y=a*l;t[0]=o*c,t[4]=y-h*u,t[8]=g*u+d,t[1]=u,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*u+g,t[10]=h-y*u}else if(A.order==="XZY"){let h=r*o,d=r*l,g=a*o,y=a*l;t[0]=o*c,t[4]=-u,t[8]=l*c,t[1]=h*u+y,t[5]=r*c,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*c,t[10]=y*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(A){return this.compose(uh,A,dh)}lookAt(A,t,e){let i=this.elements;return Kt.subVectors(A,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),je.crossVectors(e,Kt),je.lengthSq()===0&&(Math.abs(e.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),je.crossVectors(e,Kt)),je.normalize(),cs.crossVectors(Kt,je),i[0]=je.x,i[4]=cs.x,i[8]=Kt.x,i[1]=je.y,i[5]=cs.y,i[9]=Kt.y,i[2]=je.z,i[6]=cs.z,i[10]=Kt.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,t){let e=A.elements,i=t.elements,s=this.elements,r=e[0],a=e[4],o=e[8],l=e[12],c=e[1],u=e[5],h=e[9],d=e[13],g=e[2],y=e[6],p=e[10],m=e[14],E=e[3],T=e[7],b=e[11],C=e[15],S=i[0],f=i[4],v=i[8],z=i[12],P=i[1],D=i[5],Y=i[9],L=i[13],G=i[2],X=i[6],eA=i[10],H=i[14],iA=i[3],J=i[7],sA=i[11],mA=i[15];return s[0]=r*S+a*P+o*G+l*iA,s[4]=r*f+a*D+o*X+l*J,s[8]=r*v+a*Y+o*eA+l*sA,s[12]=r*z+a*L+o*H+l*mA,s[1]=c*S+u*P+h*G+d*iA,s[5]=c*f+u*D+h*X+d*J,s[9]=c*v+u*Y+h*eA+d*sA,s[13]=c*z+u*L+h*H+d*mA,s[2]=g*S+y*P+p*G+m*iA,s[6]=g*f+y*D+p*X+m*J,s[10]=g*v+y*Y+p*eA+m*sA,s[14]=g*z+y*L+p*H+m*mA,s[3]=E*S+T*P+b*G+C*iA,s[7]=E*f+T*D+b*X+C*J,s[11]=E*v+T*Y+b*eA+C*sA,s[15]=E*z+T*L+b*H+C*mA,this}multiplyScalar(A){let t=this.elements;return t[0]*=A,t[4]*=A,t[8]*=A,t[12]*=A,t[1]*=A,t[5]*=A,t[9]*=A,t[13]*=A,t[2]*=A,t[6]*=A,t[10]*=A,t[14]*=A,t[3]*=A,t[7]*=A,t[11]*=A,t[15]*=A,this}determinant(){let A=this.elements,t=A[0],e=A[4],i=A[8],s=A[12],r=A[1],a=A[5],o=A[9],l=A[13],c=A[2],u=A[6],h=A[10],d=A[14],g=A[3],y=A[7],p=A[11],m=A[15],E=o*d-l*h,T=a*d-l*u,b=a*h-o*u,C=r*d-l*c,S=r*h-o*c,f=r*u-a*c;return t*(y*E-p*T+m*b)-e*(g*E-p*C+m*S)+i*(g*T-y*C+m*f)-s*(g*b-y*S+p*f)}determinantAffine(){let A=this.elements,t=A[0],e=A[4],i=A[8],s=A[1],r=A[5],a=A[9],o=A[2],l=A[6],c=A[10];return t*(r*c-a*l)-e*(s*c-a*o)+i*(s*l-r*o)}transpose(){let A=this.elements,t;return t=A[1],A[1]=A[4],A[4]=t,t=A[2],A[2]=A[8],A[8]=t,t=A[6],A[6]=A[9],A[9]=t,t=A[3],A[3]=A[12],A[12]=t,t=A[7],A[7]=A[13],A[13]=t,t=A[11],A[11]=A[14],A[14]=t,this}setPosition(A,t,e){let i=this.elements;return A.isVector3?(i[12]=A.x,i[13]=A.y,i[14]=A.z):(i[12]=A,i[13]=t,i[14]=e),this}invert(){let A=this.elements,t=A[0],e=A[1],i=A[2],s=A[3],r=A[4],a=A[5],o=A[6],l=A[7],c=A[8],u=A[9],h=A[10],d=A[11],g=A[12],y=A[13],p=A[14],m=A[15],E=t*a-e*r,T=t*o-i*r,b=t*l-s*r,C=e*o-i*a,S=e*l-s*a,f=i*l-s*o,v=c*y-u*g,z=c*p-h*g,P=c*m-d*g,D=u*p-h*y,Y=u*m-d*y,L=h*m-d*p,G=E*L-T*Y+b*D+C*P-S*z+f*v;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/G;return A[0]=(a*L-o*Y+l*D)*X,A[1]=(i*Y-e*L-s*D)*X,A[2]=(y*f-p*S+m*C)*X,A[3]=(h*S-u*f-d*C)*X,A[4]=(o*P-r*L-l*z)*X,A[5]=(t*L-i*P+s*z)*X,A[6]=(p*b-g*f-m*T)*X,A[7]=(c*f-h*b+d*T)*X,A[8]=(r*Y-a*P+l*v)*X,A[9]=(e*P-t*Y-s*v)*X,A[10]=(g*S-y*b+m*E)*X,A[11]=(u*b-c*S-d*E)*X,A[12]=(a*z-r*D-o*v)*X,A[13]=(t*D-e*z+i*v)*X,A[14]=(y*T-g*C-p*E)*X,A[15]=(c*C-u*T+h*E)*X,this}scale(A){let t=this.elements,e=A.x,i=A.y,s=A.z;return t[0]*=e,t[4]*=i,t[8]*=s,t[1]*=e,t[5]*=i,t[9]*=s,t[2]*=e,t[6]*=i,t[10]*=s,t[3]*=e,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let A=this.elements,t=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],e=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],i=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(t,e,i))}makeTranslation(A,t,e){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,t,0,0,1,e,0,0,0,1),this}makeRotationX(A){let t=Math.cos(A),e=Math.sin(A);return this.set(1,0,0,0,0,t,-e,0,0,e,t,0,0,0,0,1),this}makeRotationY(A){let t=Math.cos(A),e=Math.sin(A);return this.set(t,0,e,0,0,1,0,0,-e,0,t,0,0,0,0,1),this}makeRotationZ(A){let t=Math.cos(A),e=Math.sin(A);return this.set(t,-e,0,0,e,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,t){let e=Math.cos(t),i=Math.sin(t),s=1-e,r=A.x,a=A.y,o=A.z,l=s*r,c=s*a;return this.set(l*r+e,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+e,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+e,0,0,0,0,1),this}makeScale(A,t,e){return this.set(A,0,0,0,0,t,0,0,0,0,e,0,0,0,0,1),this}makeShear(A,t,e,i,s,r){return this.set(1,e,s,0,A,1,r,0,t,i,1,0,0,0,0,1),this}compose(A,t,e){let i=this.elements,s=t._x,r=t._y,a=t._z,o=t._w,l=s+s,c=r+r,u=a+a,h=s*l,d=s*c,g=s*u,y=r*c,p=r*u,m=a*u,E=o*l,T=o*c,b=o*u,C=e.x,S=e.y,f=e.z;return i[0]=(1-(y+m))*C,i[1]=(d+b)*C,i[2]=(g-T)*C,i[3]=0,i[4]=(d-b)*S,i[5]=(1-(h+m))*S,i[6]=(p+E)*S,i[7]=0,i[8]=(g+T)*f,i[9]=(p-E)*f,i[10]=(1-(h+y))*f,i[11]=0,i[12]=A.x,i[13]=A.y,i[14]=A.z,i[15]=1,this}decompose(A,t,e){let i=this.elements;A.x=i[12],A.y=i[13],A.z=i[14];let s=this.determinantAffine();if(s===0)return e.set(1,1,1),t.identity(),this;let r=Ln.set(i[0],i[1],i[2]).length(),a=Ln.set(i[4],i[5],i[6]).length(),o=Ln.set(i[8],i[9],i[10]).length();s<0&&(r=-r),oe.copy(this);let l=1/r,c=1/a,u=1/o;return oe.elements[0]*=l,oe.elements[1]*=l,oe.elements[2]*=l,oe.elements[4]*=c,oe.elements[5]*=c,oe.elements[6]*=c,oe.elements[8]*=u,oe.elements[9]*=u,oe.elements[10]*=u,t.setFromRotationMatrix(oe),e.x=r,e.y=a,e.z=o,this}makePerspective(A,t,e,i,s,r,a=se,o=!1){let l=this.elements,c=2*s/(t-A),u=2*s/(e-i),h=(t+A)/(t-A),d=(e+i)/(e-i),g,y;if(o)g=s/(r-s),y=r*s/(r-s);else if(a===se)g=-(r+s)/(r-s),y=-2*r*s/(r-s);else if(a===Yn)g=-r/(r-s),y=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(A,t,e,i,s,r,a=se,o=!1){let l=this.elements,c=2/(t-A),u=2/(e-i),h=-(t+A)/(t-A),d=-(e+i)/(e-i),g,y;if(o)g=1/(r-s),y=r/(r-s);else if(a===se)g=-2/(r-s),y=-(r+s)/(r-s);else if(a===Yn)g=-1/(r-s),y=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(A){let t=this.elements,e=A.elements;for(let i=0;i<16;i++)if(t[i]!==e[i])return!1;return!0}fromArray(A,t=0){for(let e=0;e<16;e++)this.elements[e]=A[e+t];return this}toArray(A=[],t=0){let e=this.elements;return A[t]=e[0],A[t+1]=e[1],A[t+2]=e[2],A[t+3]=e[3],A[t+4]=e[4],A[t+5]=e[5],A[t+6]=e[6],A[t+7]=e[7],A[t+8]=e[8],A[t+9]=e[9],A[t+10]=e[10],A[t+11]=e[11],A[t+12]=e[12],A[t+13]=e[13],A[t+14]=e[14],A[t+15]=e[15],A}};Mr.prototype.isMatrix4=!0;var mt=Mr,Ln=new B,oe=new mt,uh=new B(0,0,0),dh=new B(1,1,1),je=new B,cs=new B,Kt=new B,nl=new mt,il=new Re,Xe=class n{constructor(A=0,t=0,e=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=t,this._z=e,this._order=i}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,t,e,i=this._order){return this._x=A,this._y=t,this._z=e,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,t=this._order,e=!0){let i=A.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],u=i[2],h=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-At(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(At(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(o,s));break;case"ZYX":this._y=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(o,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-At(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,d),this._y=0);break;default:WA("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,e===!0&&this._onChangeCallback(),this}setFromQuaternion(A,t,e){return nl.makeRotationFromQuaternion(A),this.setFromRotationMatrix(nl,t,e)}setFromVector3(A,t=this._order){return this.set(A.x,A.y,A.z,t)}reorder(A){return il.setFromEuler(this),this.setFromQuaternion(il,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],t=0){return A[t]=this._x,A[t+1]=this._y,A[t+2]=this._z,A[t+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xe.DEFAULT_ORDER="XYZ";var Zn=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},fh=0,sl=new B,Dn=new Re,Oe=new mt,hs=new B,ui=new B,ph=new B,mh=new Re,rl=new B(1,0,0),al=new B(0,1,0),ol=new B(0,0,1),ll={type:"added"},gh={type:"removed"},Nn={type:"childadded",child:null},Sa={type:"childremoved",child:null},ba=!0,Ea=!0,qt=class n extends we{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fh++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let A=new B,t=new Xe,e=new Re,i=new B(1,1,1);function s(){e.setFromEuler(t,!1)}function r(){t.setFromQuaternion(e,void 0,!1)}t._onChange(s),e._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:e},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mt},normalMatrix:{value:new YA}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=ba,this.matrixWorldAutoUpdate=Ea,this.matrixWorldNeedsUpdate=!1,this.layers=new Zn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,t){this.quaternion.setFromAxisAngle(A,t)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,t){return Dn.setFromAxisAngle(A,t),this.quaternion.multiply(Dn),this}rotateOnWorldAxis(A,t){return Dn.setFromAxisAngle(A,t),this.quaternion.premultiply(Dn),this}rotateX(A){return this.rotateOnAxis(rl,A)}rotateY(A){return this.rotateOnAxis(al,A)}rotateZ(A){return this.rotateOnAxis(ol,A)}translateOnAxis(A,t){return sl.copy(A).applyQuaternion(this.quaternion),this.position.add(sl.multiplyScalar(t)),this}translateX(A){return this.translateOnAxis(rl,A)}translateY(A){return this.translateOnAxis(al,A)}translateZ(A){return this.translateOnAxis(ol,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(Oe.copy(this.matrixWorld).invert())}lookAt(A,t,e){A.isVector3?hs.copy(A):hs.set(A,t,e);let i=this.parent;this.updateWorldMatrix(!0,!1),ui.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oe.lookAt(ui,hs,this.up):Oe.lookAt(hs,ui,this.up),this.quaternion.setFromRotationMatrix(Oe),i&&(Oe.extractRotation(i.matrixWorld),Dn.setFromRotationMatrix(Oe),this.quaternion.premultiply(Dn.invert()))}add(A){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return A===this?(GA("Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(ll),Nn.child=A,this.dispatchEvent(Nn),Nn.child=null):GA("Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(A);return t!==-1&&(A.parent=null,this.children.splice(t,1),A.dispatchEvent(gh),Sa.child=A,this.dispatchEvent(Sa),Sa.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),Oe.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),Oe.multiply(A.parent.matrixWorld)),A.applyMatrix4(Oe),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(ll),Nn.child=A,this.dispatchEvent(Nn),Nn.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,t){if(this[A]===t)return this;for(let e=0,i=this.children.length;e<i;e++){let r=this.children[e].getObjectByProperty(A,t);if(r!==void 0)return r}}getObjectsByProperty(A,t,e=[]){this[A]===t&&e.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(A,t,e);return e}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ui,A,ph),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ui,mh,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return A.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(A){A(this);let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].traverseVisible(A)}traverseAncestors(A){let t=this.parent;t!==null&&(A(t),t.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let A=this.pivot;if(A!==null){let t=A.x,e=A.y,i=A.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*e-s[8]*i,s[13]+=e-s[1]*t-s[5]*e-s[9]*i,s[14]+=i-s[2]*t-s[6]*e-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].updateMatrixWorld(A)}updateWorldMatrix(A,t,e=!1){let i=this.parent;if(A===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(e=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,e)}return e}toJSON(A){let t=A===void 0||typeof A=="string",e={};t&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},e.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(A))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(A),i.indirectTexture=this._indirectTexture.toJSON(A),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,o){return a[o.uuid]===void 0&&(a[o.uuid]=o.toJSON(A)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(A.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let u=o[l];s(A.shapes,u)}else s(A.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(A.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(A.materials,this.material[o]));i.material=a}else i.material=s(A.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(A).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(A.animations,o))}}if(t){let a=r(A.geometries),o=r(A.materials),l=r(A.textures),c=r(A.images),u=r(A.shapes),h=r(A.skeletons),d=r(A.animations),g=r(A.nodes);a.length>0&&(e.geometries=a),o.length>0&&(e.materials=o),l.length>0&&(e.textures=l),c.length>0&&(e.images=c),u.length>0&&(e.shapes=u),h.length>0&&(e.skeletons=h),d.length>0&&(e.animations=d),g.length>0&&(e.nodes=g)}return e.object=i,e;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(A){return new this.constructor().copy(this,A)}copy(A,t=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.pivot=A.pivot!==null?A.pivot.clone():null,this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.static=A.static,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),t===!0)for(let e=0;e<A.children.length;e++){let i=A.children[e];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return be('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ba}static set DEFAULT_MATRIX_AUTO_UPDATE(A){be('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ba=A}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return be('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ea}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(A){be('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ea=A}};qt.DEFAULT_UP=new B(0,1,0);var He=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},_h={type:"move"},Kn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(A){return this._targetRay!==null&&this._targetRay.dispatchEvent(A),this._grip!==null&&this._grip.dispatchEvent(A),this._hand!==null&&this._hand.dispatchEvent(A),this}connect(A){if(A&&A.hand){let t=this._hand;if(t)for(let e of A.hand.values())this._getHandJoint(t,e)}return this.dispatchEvent({type:"connected",data:A}),this}disconnect(A){return this.dispatchEvent({type:"disconnected",data:A}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(A,t,e){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(A&&t.session.visibilityState!=="visible-blurred"){if(l&&A.hand){r=!0;for(let y of A.hand.values()){let p=t.getJointPose(y,e),m=this._getHandJoint(l,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:A.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:A.handedness,target:this}))}else o!==null&&A.gripSpace&&(s=t.getPose(A.gripSpace,e),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:A,target:this})));a!==null&&(i=t.getPose(A.targetRaySpace,e),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_h)))}return a!==null&&(a.visible=i!==null),o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(A,t){if(A.joints[t.jointName]===void 0){let e=new He;e.matrixAutoUpdate=!1,e.visible=!1,A.joints[t.jointName]=e,A.add(e)}return A.joints[t.jointName]}},mc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},le={h:0,s:0,l:0},mn={h:0,s:0,l:0};function Ta(n,A,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(A-n)*6*t:t<1/2?A:t<2/3?n+(A-n)*6*(2/3-t):n}var tt=class{constructor(A,t,e){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,t,e)}set(A,t,e){if(t===void 0&&e===void 0){let i=A;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(A,t,e);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,t=Ht){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(A,t,e,i=st.workingColorSpace){return this.r=A,this.g=t,this.b=e,st.colorSpaceToWorking(this,i),this}setHSL(A,t,e,i=st.workingColorSpace){if(A=rh(A,1),t=At(t,0,1),e=At(e,0,1),t===0)this.r=this.g=this.b=e;else{let s=e<=.5?e*(1+t):e+t-e*t,r=2*e-s;this.r=Ta(r,s,A+1/3),this.g=Ta(r,s,A),this.b=Ta(r,s,A-1/3)}return st.colorSpaceToWorking(this,i),this}setStyle(A,t=Ht){function e(s){s!==void 0&&parseFloat(s)<1&&WA("Color: Alpha component of "+A+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(A)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return e(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return e(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return e(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:WA("Color: Unknown color model "+A)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(A)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);WA("Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,t);return this}setColorName(A,t=Ht){let e=mc[A.toLowerCase()];return e!==void 0?this.setHex(e,t):WA("Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=We(A.r),this.g=We(A.g),this.b=We(A.b),this}copyLinearToSRGB(A){return this.r=Xn(A.r),this.g=Xn(A.g),this.b=Xn(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=Ht){return st.workingToColorSpace(Vt.copy(this),A),Math.round(At(Vt.r*255,0,255))*65536+Math.round(At(Vt.g*255,0,255))*256+Math.round(At(Vt.b*255,0,255))}getHexString(A=Ht){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,t=st.workingColorSpace){st.workingToColorSpace(Vt.copy(this),t);let e=Vt.r,i=Vt.g,s=Vt.b,r=Math.max(e,i,s),a=Math.min(e,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let u=r-a;switch(l=c<=.5?u/(r+a):u/(2-r-a),r){case e:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-e)/u+2;break;case s:o=(e-i)/u+4;break}o/=6}return A.h=o,A.s=l,A.l=c,A}getRGB(A,t=st.workingColorSpace){return st.workingToColorSpace(Vt.copy(this),t),A.r=Vt.r,A.g=Vt.g,A.b=Vt.b,A}getStyle(A=Ht){st.workingToColorSpace(Vt.copy(this),A);let t=Vt.r,e=Vt.g,i=Vt.b;return A!==Ht?`color(${A} ${t.toFixed(3)} ${e.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(e*255)},${Math.round(i*255)})`}offsetHSL(A,t,e){return this.getHSL(le),this.setHSL(le.h+A,le.s+t,le.l+e)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,t){return this.r=A.r+t.r,this.g=A.g+t.g,this.b=A.b+t.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,t){return this.r+=(A.r-this.r)*t,this.g+=(A.g-this.g)*t,this.b+=(A.b-this.b)*t,this}lerpColors(A,t,e){return this.r=A.r+(t.r-A.r)*e,this.g=A.g+(t.g-A.g)*e,this.b=A.b+(t.b-A.b)*e,this}lerpHSL(A,t){this.getHSL(le),A.getHSL(mn),le.s===0&&(le.h=mn.h),mn.s===0&&(mn.h=le.h);let e=_a(le.h,mn.h,t),i=_a(le.s,mn.s,t),s=_a(le.l,mn.l,t);return this.setHSL(e,i,s),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let t=this.r,e=this.g,i=this.b,s=A.elements;return this.r=s[0]*t+s[3]*e+s[6]*i,this.g=s[1]*t+s[4]*e+s[7]*i,this.b=s[2]*t+s[5]*e+s[8]*i,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,t=0){return this.r=A[t],this.g=A[t+1],this.b=A[t+2],this}toArray(A=[],t=0){return A[t]=this.r,A[t+1]=this.g,A[t+2]=this.b,A}fromBufferAttribute(A,t){return this.r=A.getX(t),this.g=A.getY(t),this.b=A.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new tt;tt.NAMES=mc;var bi=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,t){return super.copy(A,t),this.background=A.background!==null?A.background.clone():null,this.environment=A.environment!==null?A.environment.clone():null,this.fog=A.fog!==null?A.fog.clone():null,this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),this.overrideMaterial=A.overrideMaterial!==null?A.overrideMaterial.clone():null,this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let t=super.toJSON(A);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ce=new B,ze=new B,wa=new B,Ve=new B,Fn=new B,Bn=new B,cl=new B,Ra=new B,Ca=new B,Ia=new B,Pa=new gt,Ua=new gt,La=new gt,Ei=class n{constructor(A=new B,t=new B,e=new B){this.a=A,this.b=t,this.c=e}static getNormal(A,t,e,i){i.subVectors(e,t),ce.subVectors(A,t),i.cross(ce);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(A,t,e,i,s){ce.subVectors(i,t),ze.subVectors(e,t),wa.subVectors(A,t);let r=ce.dot(ce),a=ce.dot(ze),o=ce.dot(wa),l=ze.dot(ze),c=ze.dot(wa),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(l*o-a*c)*h,g=(r*c-a*o)*h;return s.set(1-d-g,g,d)}static containsPoint(A,t,e,i){return this.getBarycoord(A,t,e,i,Ve)===null?!1:Ve.x>=0&&Ve.y>=0&&Ve.x+Ve.y<=1}static getInterpolation(A,t,e,i,s,r,a,o){return this.getBarycoord(A,t,e,i,Ve)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(s,Ve.x),o.addScaledVector(r,Ve.y),o.addScaledVector(a,Ve.z),o)}static getInterpolatedAttribute(A,t,e,i,s,r){return Pa.setScalar(0),Ua.setScalar(0),La.setScalar(0),Pa.fromBufferAttribute(A,t),Ua.fromBufferAttribute(A,e),La.fromBufferAttribute(A,i),r.setScalar(0),r.addScaledVector(Pa,s.x),r.addScaledVector(Ua,s.y),r.addScaledVector(La,s.z),r}static isFrontFacing(A,t,e,i){return ce.subVectors(e,t),ze.subVectors(A,t),ce.cross(ze).dot(i)<0}set(A,t,e){return this.a.copy(A),this.b.copy(t),this.c.copy(e),this}setFromPointsAndIndices(A,t,e,i){return this.a.copy(A[t]),this.b.copy(A[e]),this.c.copy(A[i]),this}setFromAttributeAndIndices(A,t,e,i){return this.a.fromBufferAttribute(A,t),this.b.fromBufferAttribute(A,e),this.c.fromBufferAttribute(A,i),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return ce.subVectors(this.c,this.b),ze.subVectors(this.a,this.b),ce.cross(ze).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return n.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,t){return n.getBarycoord(A,this.a,this.b,this.c,t)}getInterpolation(A,t,e,i,s){return n.getInterpolation(A,this.a,this.b,this.c,t,e,i,s)}containsPoint(A){return n.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return n.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,t){let e=this.a,i=this.b,s=this.c,r,a;Fn.subVectors(i,e),Bn.subVectors(s,e),Ra.subVectors(A,e);let o=Fn.dot(Ra),l=Bn.dot(Ra);if(o<=0&&l<=0)return t.copy(e);Ca.subVectors(A,i);let c=Fn.dot(Ca),u=Bn.dot(Ca);if(c>=0&&u<=c)return t.copy(i);let h=o*u-c*l;if(h<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(e).addScaledVector(Fn,r);Ia.subVectors(A,s);let d=Fn.dot(Ia),g=Bn.dot(Ia);if(g>=0&&d<=g)return t.copy(s);let y=d*l-o*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(e).addScaledVector(Bn,a);let p=c*g-d*u;if(p<=0&&u-c>=0&&d-g>=0)return cl.subVectors(s,i),a=(u-c)/(u-c+(d-g)),t.copy(i).addScaledVector(cl,a);let m=1/(p+y+h);return r=y*m,a=h*m,t.copy(e).addScaledVector(Fn,r).addScaledVector(Bn,a)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},nn=class{constructor(A=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=t}set(A,t){return this.min.copy(A),this.max.copy(t),this}setFromArray(A){this.makeEmpty();for(let t=0,e=A.length;t<e;t+=3)this.expandByPoint(he.fromArray(A,t));return this}setFromBufferAttribute(A){this.makeEmpty();for(let t=0,e=A.count;t<e;t++)this.expandByPoint(he.fromBufferAttribute(A,t));return this}setFromPoints(A){this.makeEmpty();for(let t=0,e=A.length;t<e;t++)this.expandByPoint(A[t]);return this}setFromCenterAndSize(A,t){let e=he.copy(t).multiplyScalar(.5);return this.min.copy(A).sub(e),this.max.copy(A).add(e),this}setFromObject(A,t=!1){return this.makeEmpty(),this.expandByObject(A,t)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,t=!1){A.updateWorldMatrix(!1,!1);let e=A.geometry;if(e!==void 0){let s=e.getAttribute("position");if(t===!0&&s!==void 0&&A.isInstancedMesh!==!0&&A.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++)A.isMesh===!0?A.getVertexPosition(r,he):he.fromBufferAttribute(s,r),he.applyMatrix4(A.matrixWorld),this.expandByPoint(he);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),us.copy(A.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),us.copy(e.boundingBox)),us.applyMatrix4(A.matrixWorld),this.union(us)}let i=A.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,t){return t.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return A.isEmpty()?!1:(this.clampPoint(A.center,he),he.distanceToSquared(A.center)<=A.radius*A.radius)}intersectsPlane(A){let t,e;return A.normal.x>0?(t=A.normal.x*this.min.x,e=A.normal.x*this.max.x):(t=A.normal.x*this.max.x,e=A.normal.x*this.min.x),A.normal.y>0?(t+=A.normal.y*this.min.y,e+=A.normal.y*this.max.y):(t+=A.normal.y*this.max.y,e+=A.normal.y*this.min.y),A.normal.z>0?(t+=A.normal.z*this.min.z,e+=A.normal.z*this.max.z):(t+=A.normal.z*this.max.z,e+=A.normal.z*this.min.z),t<=-A.constant&&e>=-A.constant}intersectsTriangle(A){if(this.isEmpty()||(this.getCenter(di),ds.subVectors(this.max,di),On.subVectors(A.a,di),zn.subVectors(A.b,di),Vn.subVectors(A.c,di),!Da(xh,On,zn,Vn,ds)))return!1;An.subVectors(zn,On),tn.subVectors(Vn,zn),gn.subVectors(On,Vn);let t=[0,-An.z,An.y,0,-tn.z,tn.y,0,-gn.z,gn.y,An.z,0,-An.x,tn.z,0,-tn.x,gn.z,0,-gn.x,-An.y,An.x,0,-tn.y,tn.x,0,-gn.y,gn.x,0];return Da(t,On,zn,Vn,ds)?(fs.crossVectors(An,tn),t=[fs.x,fs.y,fs.z],Da(t,On,zn,Vn,ds)):!1}clampPoint(A,t){return t.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,he).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(he).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(ke[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),ke[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),ke[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),ke[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),ke[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),ke[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),ke[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),ke[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(ke),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(A){return this.min.fromArray(A.min),this.max.fromArray(A.max),this}},ke=[new B,new B,new B,new B,new B,new B,new B,new B],he=new B,us=new nn,On=new B,zn=new B,Vn=new B,An=new B,tn=new B,gn=new B,di=new B,ds=new B,fs=new B,_n=new B,xh=[1,0,0,0,1,0,0,0,1];function Da(n,A,t,e,i){for(let s=0,r=n.length-3;s<=r;s+=3){_n.fromArray(n,s);let a=i.x*Math.abs(_n.x)+i.y*Math.abs(_n.y)+i.z*Math.abs(_n.z),o=A.dot(_n),l=t.dot(_n),c=e.dot(_n);if(Math.max(-Math.max(o,l,c),Math.min(o,l,c))>a)return!1}return!0}var It=new B,ps=new pA,yh=0,Ee=class extends we{constructor(A,t,e=!1){if(super(),Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yh++}),this.name="",this.array=A,this.itemSize=t,this.count=A!==void 0?A.length/t:0,this.normalized=e,this.usage=hc,this.updateRanges=[],this.gpuType=re,this.version=0,this._normalizationScale=A!==void 0?Io(A):void 0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,t){this.updateRanges.push({start:A,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this._normalizationScale=A._normalizationScale,this}copyAt(A,t,e){A*=this.itemSize,e*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[A+i]=t.array[e+i];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let t=0,e=this.count;t<e;t++)ps.fromBufferAttribute(this,t),ps.applyMatrix3(A),this.setXY(t,ps.x,ps.y);else if(this.itemSize===3)for(let t=0,e=this.count;t<e;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(A),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(A){for(let t=0,e=this.count;t<e;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(A),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(A){for(let t=0,e=this.count;t<e;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(A),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(A){for(let t=0,e=this.count;t<e;t++)It.fromBufferAttribute(this,t),It.transformDirection(A),this.setXYZ(t,It.x,It.y,It.z);return this}set(A,t=0){return this.array.set(A,t),this}getComponent(A,t){let e=this.array[A*this.itemSize+t];return this.normalized&&(e=this._denormalize(e)),e}setComponent(A,t,e){return this.normalized&&(e=this._normalize(e)),this.array[A*this.itemSize+t]=e,this}getX(A){let t=this.array[A*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize]=t,this}getY(A){let t=this.array[A*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize+1]=t,this}getZ(A){let t=this.array[A*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize+2]=t,this}getW(A){let t=this.array[A*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize+3]=t,this}setXY(A,t,e){return A*=this.itemSize,this.normalized&&(t=this._normalize(t),e=this._normalize(e)),this.array[A+0]=t,this.array[A+1]=e,this}setXYZ(A,t,e,i){return A*=this.itemSize,this.normalized&&(t=this._normalize(t),e=this._normalize(e),i=this._normalize(i)),this.array[A+0]=t,this.array[A+1]=e,this.array[A+2]=i,this}setXYZW(A,t,e,i,s){return A*=this.itemSize,this.normalized&&(t=this._normalize(t),e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[A+0]=t,this.array[A+1]=e,this.array[A+2]=i,this.array[A+3]=s,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return A.name=this.name,A.usage=this.usage,A.gpuType=this.gpuType,A}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(A){let t=this._normalizationScale;return t!==void 0?Math.max(A/t,-1):ah(A,this.array)}_normalize(A){let t=this._normalizationScale;return t!==void 0?Math.round(A*t):oh(A,this.array)}};var Ti=class extends Ee{constructor(A,t,e){super(new Uint16Array(A),t,e)}};var wi=class extends Ee{constructor(A,t,e){super(new Uint32Array(A),t,e)}};var Ft=class extends Ee{constructor(A,t,e){super(new Float32Array(A),t,e)}},vh=new nn,fi=new B,Na=new B,$n=class{constructor(A=new B,t=-1){this.isSphere=!0,this.center=A,this.radius=t}set(A,t){return this.center.copy(A),this.radius=t,this}setFromPoints(A,t){let e=this.center;t!==void 0?e.copy(t):vh.setFromPoints(A).getCenter(e);let i=0;for(let s=0,r=A.length;s<r;s++)i=Math.max(i,e.distanceToSquared(A[s]));return this.radius=Math.sqrt(i),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return this.radius>=0&&A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){if(this.isEmpty()||A.isEmpty())return!1;let t=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=t*t}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,t){let e=this.center.distanceToSquared(A);return t.copy(A),e>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;fi.subVectors(A,this.center);let t=fi.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),i=(e-this.radius)*.5;this.center.addScaledVector(fi,i/e),this.radius+=i}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(Na.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(fi.copy(A.center).add(Na)),this.expandByPoint(fi.copy(A.center).sub(Na))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(A){return this.radius=A.radius,this.center.fromArray(A.center),this}},Mh=0,ie=new mt,Fa=new qt,kn=new B,$t=new nn,pi=new nn,ve=new B,ms=new B,gs=new B,Ce=class n extends we{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(nh(A)?wi:Ti)(A,1):this.index=A,this}setIndirect(A,t=0){return this.indirect=A,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,t){return this.attributes[A]=t,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,t,e=0){this.groups.push({start:A,count:t,materialIndex:e})}clearGroups(){this.groups=[]}setDrawRange(A,t){this.drawRange.start=A,this.drawRange.count=t}applyMatrix4(A){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(A),t.needsUpdate=!0);let e=this.attributes.normal;if(e!==void 0){let s=new YA().getNormalMatrix(A);e.applyNormalMatrix(s),e.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(A),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(A){return ie.makeRotationFromQuaternion(A),this.applyMatrix4(ie),this}rotateX(A){return ie.makeRotationX(A),this.applyMatrix4(ie),this}rotateY(A){return ie.makeRotationY(A),this.applyMatrix4(ie),this}rotateZ(A){return ie.makeRotationZ(A),this.applyMatrix4(ie),this}translate(A,t,e){return ie.makeTranslation(A,t,e),this.applyMatrix4(ie),this}scale(A,t,e){return ie.makeScale(A,t,e),this.applyMatrix4(ie),this}lookAt(A){return Fa.lookAt(A),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kn).negate(),this.translate(kn.x,kn.y,kn.z),this}setFromPoints(A){let t=this.getAttribute("position");if(t===void 0){let e=[];for(let i=0,s=A.length;i<s;i++){let r=A[i];e.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ft(e,3))}else{let e=Math.min(A.length,t.count);for(let i=0;i<e;i++){let s=A[i];t.setXYZ(i,s.x,s.y,s.z||0)}A.length>t.count&&WA("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let A=this.attributes.position,t=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){GA("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),t)for(let e=0,i=t.length;e<i;e++){let s=t[e];$t.setFromBufferAttribute(s),this.morphTargetsRelative?(ms.addVectors(this.boundingBox.min,$t.min),gs.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(ms),this.boundingBox.expandByPoint(gs)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&GA('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let A=this.attributes.position,t=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){GA("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(A){let e=this.boundingSphere.center;if($t.setFromBufferAttribute(A),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];pi.setFromBufferAttribute(a),this.morphTargetsRelative?(ms.addVectors($t.min,pi.min),gs.addVectors($t.max,pi.max),$t.expandByPoint(ms),$t.expandByPoint(gs)):($t.expandByPoint(pi.min),$t.expandByPoint(pi.max))}$t.getCenter(e);let i=0;for(let s=0,r=A.count;s<r;s++)ve.fromBufferAttribute(A,s),i=Math.max(i,e.distanceToSquared(ve));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)ve.fromBufferAttribute(a,l),o&&(kn.fromBufferAttribute(A,l),ve.add(kn)),i=Math.max(i,e.distanceToSquared(ve))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&GA('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,t=this.attributes;if(A===null||t.position===void 0||t.normal===void 0||t.uv===void 0){GA("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let e=t.position,i=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==e.count)&&(r=new Ee(new Float32Array(4*e.count),4),this.setAttribute("tangent",r));let a=[],o=[],l=new Uint8Array(e.count);for(let z=0;z<e.count;z++)a[z]=new B,o[z]=new B;let c=new B,u=new B,h=new B,d=new pA,g=new pA,y=new pA,p=new B,m=new B;function E(z,P,D){l[z]=l[P]=l[D]=1,c.fromBufferAttribute(e,z),u.fromBufferAttribute(e,P),h.fromBufferAttribute(e,D),d.fromBufferAttribute(s,z),g.fromBufferAttribute(s,P),y.fromBufferAttribute(s,D),u.sub(c),h.sub(c),g.sub(d),y.sub(d);let Y=1/(g.x*y.y-y.x*g.y);isFinite(Y)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(h,-g.y).multiplyScalar(Y),m.copy(h).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(Y),a[z].add(p),a[P].add(p),a[D].add(p),o[z].add(m),o[P].add(m),o[D].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:A.count}]);for(let z=0,P=T.length;z<P;++z){let D=T[z],Y=D.start,L=D.count;for(let G=Y,X=Math.min(A.count,Y+L);G<X;G+=3)E(A.getX(G+0),A.getX(G+1),A.getX(G+2))}let b=new B,C=new B,S=new B,f=new B;function v(z){S.fromBufferAttribute(i,z),f.copy(S);let P=a[z];b.copy(P),b.sub(S.multiplyScalar(S.dot(P))).normalize(),b.lengthSq()===0&&(Math.abs(f.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(f,b).normalize()),C.crossVectors(f,P);let Y=C.dot(o[z])<0?-1:1;r.setXYZW(z,b.x,b.y,b.z,Y)}for(let z=0,P=e.count;z<P;++z)l[z]&&v(z);this._transformed=!0}computeVertexNormals(){let A=this.index,t=this.getAttribute("position");if(t!==void 0){let e=this.getAttribute("normal");if(e===void 0||e.count!==t.count)e=new Ee(new Float32Array(t.count*3),3),this.setAttribute("normal",e);else for(let h=0,d=e.count;h<d;h++)e.setXYZ(h,0,0,0);let i=new B,s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,u=new B;if(A)for(let h=0,d=A.count;h<d;h+=3){let g=A.getX(h+0),y=A.getX(h+1),p=A.getX(h+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,p),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(e,g),o.fromBufferAttribute(e,y),l.fromBufferAttribute(e,p),a.add(c),o.add(c),l.add(c),e.setXYZ(g,a.x,a.y,a.z),e.setXYZ(y,o.x,o.y,o.z),e.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),e.setXYZ(h+0,c.x,c.y,c.z),e.setXYZ(h+1,c.x,c.y,c.z),e.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),e.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let t=0,e=A.count;t<e;t++)ve.fromBufferAttribute(A,t),ve.normalize(),A.setXYZ(t,ve.x,ve.y,ve.z)}toNonIndexed(){function A(a,o){let l=a.array,c=a.itemSize,u=a.normalized,h=new l.constructor(o.length*c),d=0,g=0;for(let y=0,p=o.length;y<p;y++){a.isInterleavedBufferAttribute?d=o[y]*a.data.stride+a.offset:d=o[y]*c;for(let m=0;m<c;m++)h[g++]=l[d++]}return new Ee(h,c,u)}if(this.index===null)return WA("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,e=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=A(o,e);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,u=l.length;c<u;c++){let h=l[c],d=A(h,e);o.push(d)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let A={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,A.name=this.name,Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(A[l]=o[l]);return A}A.data={attributes:{}};let t=this.index;t!==null&&(A.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let e=this.attributes;for(let o in e){let l=e[o];A.data.attributes[o]=l.toJSON(A.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let u=0,h=l.length;u<h;u++){let d=l[u];c.push(d.toJSON(A.data))}c.length>0&&(i[o]=c,s=!0)}s&&(A.data.morphAttributes=i,A.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(A.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(A.data.boundingSphere=a.toJSON()),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=A.name;let e=A.index;e!==null&&this.setIndex(e.clone());let i=A.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=A.morphAttributes;for(let l in s){let c=[],u=s[l];for(let h=0,d=u.length;h<d;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=A.morphTargetsRelative;let r=A.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=A.boundingBox;a!==null&&(this.boundingBox=a.clone());let o=A.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this._transformed=A._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ba=new B,Sh=new B,bh=new YA,ue=class{constructor(A=new B(1,0,0),t=0){this.isPlane=!0,this.normal=A,this.constant=t}set(A,t){return this.normal.copy(A),this.constant=t,this}setComponents(A,t,e,i){return this.normal.set(A,t,e),this.constant=i,this}setFromNormalAndCoplanarPoint(A,t){return this.normal.copy(A),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(A,t,e){let i=Ba.subVectors(e,t).cross(Sh.subVectors(A,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,t){return t.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,t,e=!0){let i=A.delta(Ba),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(A.start)===0?t.copy(A.start):null;let r=-(A.start.dot(this.normal)+this.constant)/s;return e===!0&&(r<0||r>1)?null:t.copy(A.start).addScaledVector(i,r)}intersectsLine(A){let t=this.distanceToPoint(A.start),e=this.distanceToPoint(A.end);return t<0&&e>0||e<0&&t>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,t){let e=t||bh.getNormalMatrix(A),i=this.coplanarPoint(Ba).applyMatrix4(A),s=this.normal.applyMatrix3(e).normalize();return this.constant=-i.dot(s),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(A){return this.normal.fromArray(A.normal),this.constant=A.constant,this}},Eh=0,Qe=class extends we{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=ri,this.side=cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ro,this.blendDst=ao,this.blendEquation=wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Qn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let t in A){let e=A[t];if(e===void 0){WA(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){WA(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(e):i&&i.isVector2&&e&&e.isVector2||i&&i.isEuler&&e&&e.isEuler||i&&i.isVector3&&e&&e.isVector3?i.copy(e):this[t]=e}}toJSON(A){let t=A===void 0||typeof A=="string";t&&(A={textures:{},images:{}});let e={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};e.uuid=this.uuid,e.type=this.type,e.blending=this.blending,e.side=this.side,e.shadowSide=this.shadowSide,e.vertexColors=this.vertexColors,e.opacity=this.opacity,e.transparent=this.transparent,e.blendSrc=this.blendSrc,e.blendDst=this.blendDst,e.blendEquation=this.blendEquation,e.blendSrcAlpha=this.blendSrcAlpha,e.blendDstAlpha=this.blendDstAlpha,e.blendEquationAlpha=this.blendEquationAlpha,e.blendColor=this.blendColor.getHex(),e.blendAlpha=this.blendAlpha,e.depthFunc=this.depthFunc,e.depthTest=this.depthTest,e.depthWrite=this.depthWrite,e.colorWrite=this.colorWrite,e.clipIntersection=this.clipIntersection,e.clipShadows=this.clipShadows,e.stencilWriteMask=this.stencilWriteMask,e.stencilFunc=this.stencilFunc,e.stencilRef=this.stencilRef,e.stencilFuncMask=this.stencilFuncMask,e.stencilFail=this.stencilFail,e.stencilZFail=this.stencilZFail,e.stencilZPass=this.stencilZPass,e.stencilWrite=this.stencilWrite,e.polygonOffset=this.polygonOffset,e.polygonOffsetFactor=this.polygonOffsetFactor,e.polygonOffsetUnits=this.polygonOffsetUnits,e.dithering=this.dithering,e.alphaTest=this.alphaTest,e.alphaHash=this.alphaHash,e.alphaToCoverage=this.alphaToCoverage,e.premultipliedAlpha=this.premultipliedAlpha,e.forceSinglePass=this.forceSinglePass,e.allowOverride=this.allowOverride,e.visible=this.visible,e.toneMapped=this.toneMapped,e.name=this.name,this.color&&this.color.isColor&&(e.color=this.color.getHex()),this.roughness!==void 0&&(e.roughness=this.roughness),this.metalness!==void 0&&(e.metalness=this.metalness),this.sheen!==void 0&&(e.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(e.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(e.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(e.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(e.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(e.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(e.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(e.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(e.shininess=this.shininess),this.clearcoat!==void 0&&(e.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(e.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(e.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(e.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(A).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(e.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(e.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(e.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,e.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(e.sheenColorMap=this.sheenColorMap.toJSON(A).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(e.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(A).uuid),this.dispersion!==void 0&&(e.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(e.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(e.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(e.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(e.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(e.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(e.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(e.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(e.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(e.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(e.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(e.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(e.lightMap=this.lightMap.toJSON(A).uuid,e.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(e.aoMap=this.aoMap.toJSON(A).uuid,e.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(e.bumpMap=this.bumpMap.toJSON(A).uuid,e.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(e.normalMap=this.normalMap.toJSON(A).uuid,e.normalMapType=this.normalMapType,e.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(e.displacementMap=this.displacementMap.toJSON(A).uuid,e.displacementScale=this.displacementScale,e.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(e.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(e.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(e.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(e.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(e.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(e.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(e.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(e.combine=this.combine)),this.envMapRotation!==void 0&&(e.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(e.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(e.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(e.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(e.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(e.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(e.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(e.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(e.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&(e.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(e.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(e.size=this.size),this.sizeAttenuation!==void 0&&(e.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(e.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(e.rotation=this.rotation),this.depthPacking!==void 0&&(e.depthPacking=this.depthPacking),this.linewidth!==void 0&&(e.linewidth=this.linewidth),this.linecap!==void 0&&(e.linecap=this.linecap),this.linejoin!==void 0&&(e.linejoin=this.linejoin),this.dashSize!==void 0&&(e.dashSize=this.dashSize),this.gapSize!==void 0&&(e.gapSize=this.gapSize),this.scale!==void 0&&(e.scale=this.scale),this.wireframe!==void 0&&(e.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(e.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(e.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(e.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(e.flatShading=this.flatShading),this.fog!==void 0&&(e.fog=this.fog),Object.keys(this.userData).length>0&&(e.userData=this.userData);function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(A.textures),r=i(A.images);s.length>0&&(e.textures=s),r.length>0&&(e.images=r)}return e}fromJSON(A,t){if(A.uuid!==void 0&&(this.uuid=A.uuid),A.name!==void 0&&(this.name=A.name),A.color!==void 0&&this.color!==void 0&&this.color.setHex(A.color),A.roughness!==void 0&&(this.roughness=A.roughness),A.metalness!==void 0&&(this.metalness=A.metalness),A.sheen!==void 0&&(this.sheen=A.sheen),A.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(A.sheenColor)),A.sheenRoughness!==void 0&&(this.sheenRoughness=A.sheenRoughness),A.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(A.emissive),A.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(A.specular),A.specularIntensity!==void 0&&(this.specularIntensity=A.specularIntensity),A.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(A.specularColor),A.shininess!==void 0&&(this.shininess=A.shininess),A.clearcoat!==void 0&&(this.clearcoat=A.clearcoat),A.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=A.clearcoatRoughness),A.diffuseRoughness!==void 0&&(this.diffuseRoughness=A.diffuseRoughness),A.dispersion!==void 0&&(this.dispersion=A.dispersion),A.retroreflectivity!==void 0&&(this.retroreflectivity=A.retroreflectivity),A.iridescence!==void 0&&(this.iridescence=A.iridescence),A.iridescenceIOR!==void 0&&(this.iridescenceIOR=A.iridescenceIOR),A.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=A.iridescenceThicknessMinimum),A.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=A.iridescenceThicknessMaximum),A.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=A.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=A.iridescenceThicknessRange[1]),A.transmission!==void 0&&(this.transmission=A.transmission),A.thickness!==void 0&&(this.thickness=A.thickness),A.attenuationDistance!==void 0&&(this.attenuationDistance=A.attenuationDistance===null?1/0:A.attenuationDistance),A.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(A.attenuationColor),A.anisotropy!==void 0&&(this.anisotropy=A.anisotropy),A.anisotropyRotation!==void 0&&(this.anisotropyRotation=A.anisotropyRotation),A.fog!==void 0&&(this.fog=A.fog),A.flatShading!==void 0&&(this.flatShading=A.flatShading),A.blending!==void 0&&(this.blending=A.blending),A.combine!==void 0&&(this.combine=A.combine),A.side!==void 0&&(this.side=A.side),A.shadowSide!==void 0&&(this.shadowSide=A.shadowSide),A.opacity!==void 0&&(this.opacity=A.opacity),A.transparent!==void 0&&(this.transparent=A.transparent),A.alphaTest!==void 0&&(this.alphaTest=A.alphaTest),A.alphaHash!==void 0&&(this.alphaHash=A.alphaHash),A.depthFunc!==void 0&&(this.depthFunc=A.depthFunc),A.depthTest!==void 0&&(this.depthTest=A.depthTest),A.depthWrite!==void 0&&(this.depthWrite=A.depthWrite),A.colorWrite!==void 0&&(this.colorWrite=A.colorWrite),A.clippingPlanes!==void 0&&(this.clippingPlanes=A.clippingPlanes.map(e=>new ue().fromJSON(e))),A.clipIntersection!==void 0&&(this.clipIntersection=A.clipIntersection),A.clipShadows!==void 0&&(this.clipShadows=A.clipShadows),A.depthPacking!==void 0&&(this.depthPacking=A.depthPacking),A.blendSrc!==void 0&&(this.blendSrc=A.blendSrc),A.blendDst!==void 0&&(this.blendDst=A.blendDst),A.blendEquation!==void 0&&(this.blendEquation=A.blendEquation),A.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=A.blendSrcAlpha),A.blendDstAlpha!==void 0&&(this.blendDstAlpha=A.blendDstAlpha),A.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=A.blendEquationAlpha),A.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(A.blendColor),A.blendAlpha!==void 0&&(this.blendAlpha=A.blendAlpha),A.stencilWriteMask!==void 0&&(this.stencilWriteMask=A.stencilWriteMask),A.stencilFunc!==void 0&&(this.stencilFunc=A.stencilFunc),A.stencilRef!==void 0&&(this.stencilRef=A.stencilRef),A.stencilFuncMask!==void 0&&(this.stencilFuncMask=A.stencilFuncMask),A.stencilFail!==void 0&&(this.stencilFail=A.stencilFail),A.stencilZFail!==void 0&&(this.stencilZFail=A.stencilZFail),A.stencilZPass!==void 0&&(this.stencilZPass=A.stencilZPass),A.stencilWrite!==void 0&&(this.stencilWrite=A.stencilWrite),A.wireframe!==void 0&&(this.wireframe=A.wireframe),A.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=A.wireframeLinewidth),A.wireframeLinecap!==void 0&&(this.wireframeLinecap=A.wireframeLinecap),A.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=A.wireframeLinejoin),A.rotation!==void 0&&(this.rotation=A.rotation),A.linewidth!==void 0&&(this.linewidth=A.linewidth),A.linecap!==void 0&&(this.linecap=A.linecap),A.linejoin!==void 0&&(this.linejoin=A.linejoin),A.dashSize!==void 0&&(this.dashSize=A.dashSize),A.gapSize!==void 0&&(this.gapSize=A.gapSize),A.scale!==void 0&&(this.scale=A.scale),A.polygonOffset!==void 0&&(this.polygonOffset=A.polygonOffset),A.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=A.polygonOffsetFactor),A.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=A.polygonOffsetUnits),A.dithering!==void 0&&(this.dithering=A.dithering),A.alphaToCoverage!==void 0&&(this.alphaToCoverage=A.alphaToCoverage),A.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=A.premultipliedAlpha),A.forceSinglePass!==void 0&&(this.forceSinglePass=A.forceSinglePass),A.allowOverride!==void 0&&(this.allowOverride=A.allowOverride),A.visible!==void 0&&(this.visible=A.visible),A.toneMapped!==void 0&&(this.toneMapped=A.toneMapped),A.userData!==void 0&&(this.userData=A.userData),A.vertexColors!==void 0&&(typeof A.vertexColors=="number"?this.vertexColors=A.vertexColors>0:this.vertexColors=A.vertexColors),A.size!==void 0&&(this.size=A.size),A.sizeAttenuation!==void 0&&(this.sizeAttenuation=A.sizeAttenuation),A.map!==void 0&&(this.map=t[A.map]||null),A.matcap!==void 0&&(this.matcap=t[A.matcap]||null),A.alphaMap!==void 0&&(this.alphaMap=t[A.alphaMap]||null),A.bumpMap!==void 0&&(this.bumpMap=t[A.bumpMap]||null),A.bumpScale!==void 0&&(this.bumpScale=A.bumpScale),A.normalMap!==void 0&&(this.normalMap=t[A.normalMap]||null),A.normalMapType!==void 0&&(this.normalMapType=A.normalMapType),A.normalScale!==void 0){let e=A.normalScale;Array.isArray(e)===!1&&(e=[e,e]),this.normalScale=new pA().fromArray(e)}return A.displacementMap!==void 0&&(this.displacementMap=t[A.displacementMap]||null),A.displacementScale!==void 0&&(this.displacementScale=A.displacementScale),A.displacementBias!==void 0&&(this.displacementBias=A.displacementBias),A.roughnessMap!==void 0&&(this.roughnessMap=t[A.roughnessMap]||null),A.metalnessMap!==void 0&&(this.metalnessMap=t[A.metalnessMap]||null),A.emissiveMap!==void 0&&(this.emissiveMap=t[A.emissiveMap]||null),A.emissiveIntensity!==void 0&&(this.emissiveIntensity=A.emissiveIntensity),A.specularMap!==void 0&&(this.specularMap=t[A.specularMap]||null),A.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[A.specularIntensityMap]||null),A.specularColorMap!==void 0&&(this.specularColorMap=t[A.specularColorMap]||null),A.envMap!==void 0&&(this.envMap=t[A.envMap]||null),A.envMapRotation!==void 0&&this.envMapRotation.fromArray(A.envMapRotation),A.envMapIntensity!==void 0&&(this.envMapIntensity=A.envMapIntensity),A.reflectivity!==void 0&&(this.reflectivity=A.reflectivity),A.refractionRatio!==void 0&&(this.refractionRatio=A.refractionRatio),A.lightMap!==void 0&&(this.lightMap=t[A.lightMap]||null),A.lightMapIntensity!==void 0&&(this.lightMapIntensity=A.lightMapIntensity),A.aoMap!==void 0&&(this.aoMap=t[A.aoMap]||null),A.aoMapIntensity!==void 0&&(this.aoMapIntensity=A.aoMapIntensity),A.gradientMap!==void 0&&(this.gradientMap=t[A.gradientMap]||null),A.clearcoatMap!==void 0&&(this.clearcoatMap=t[A.clearcoatMap]||null),A.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[A.clearcoatRoughnessMap]||null),A.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[A.clearcoatNormalMap]||null),A.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pA().fromArray(A.clearcoatNormalScale)),A.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[A.diffuseRoughnessMap]||null),A.iridescenceMap!==void 0&&(this.iridescenceMap=t[A.iridescenceMap]||null),A.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[A.iridescenceThicknessMap]||null),A.transmissionMap!==void 0&&(this.transmissionMap=t[A.transmissionMap]||null),A.thicknessMap!==void 0&&(this.thicknessMap=t[A.thicknessMap]||null),A.anisotropyMap!==void 0&&(this.anisotropyMap=t[A.anisotropyMap]||null),A.sheenColorMap!==void 0&&(this.sheenColorMap=t[A.sheenColorMap]||null),A.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[A.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let t=A.clippingPlanes,e=null;if(t!==null){let i=t.length;e=new Array(i);for(let s=0;s!==i;++s)e[s]=t[s].clone()}return this.clippingPlanes=e,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.allowOverride=A.allowOverride,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}};var Ge=new B,Oa=new B,_s=new B,xs=new B,Ri=class{constructor(A=new B,t=new B(0,0,-1)){this.origin=A,this.direction=t}set(A,t){return this.origin.copy(A),this.direction.copy(t),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,t){return t.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,Ge)),this}closestPointToPoint(A,t){t.subVectors(A,this.origin);let e=t.dot(this.direction);return e<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,e)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let t=Ge.subVectors(A,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(A):(Ge.copy(this.origin).addScaledVector(this.direction,t),Ge.distanceToSquared(A))}distanceSqToSegment(A,t,e,i){Oa.copy(A).add(t).multiplyScalar(.5),_s.copy(t).sub(A).normalize(),xs.copy(this.origin).sub(Oa);let s=A.distanceTo(t)*.5,r=-this.direction.dot(_s),a=xs.dot(this.direction),o=-xs.dot(_s),l=xs.lengthSq(),c=Math.abs(1-r*r),u,h,d,g;if(c>0)if(u=r*o-a,h=r*a-o,g=s*c,u>=0)if(h>=-g)if(h<=g){let y=1/c;u*=y,h*=y,d=u*(u+r*h+2*a)+h*(r*u+h+2*o)+l}else h=s,u=Math.max(0,-(r*h+a)),d=-u*u+h*(h+2*o)+l;else h=-s,u=Math.max(0,-(r*h+a)),d=-u*u+h*(h+2*o)+l;else h<=-g?(u=Math.max(0,-(-r*s+a)),h=u>0?-s:Math.min(Math.max(-s,-o),s),d=-u*u+h*(h+2*o)+l):h<=g?(u=0,h=Math.min(Math.max(-s,-o),s),d=h*(h+2*o)+l):(u=Math.max(0,-(r*s+a)),h=u>0?s:Math.min(Math.max(-s,-o),s),d=-u*u+h*(h+2*o)+l);else h=r>0?-s:s,u=Math.max(0,-(r*h+a)),d=-u*u+h*(h+2*o)+l;return e&&e.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Oa).addScaledVector(_s,h),d}intersectSphere(A,t){if(A.radius<0)return null;Ge.subVectors(A.center,this.origin);let e=Ge.dot(this.direction),i=Ge.dot(Ge)-e*e,s=A.radius*A.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=e-r,o=e+r;return o<0?null:a<0?this.at(o,t):this.at(a,t)}intersectsSphere(A){return A.radius<0?!1:this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let t=A.normal.dot(this.direction);if(t===0)return A.distanceToPoint(this.origin)===0?0:null;let e=-(this.origin.dot(A.normal)+A.constant)/t;return e>=0?e:null}intersectPlane(A,t){let e=this.distanceToPlane(A);return e===null?null:this.at(e,t)}intersectsPlane(A){let t=A.distanceToPoint(this.origin);return t===0||A.normal.dot(this.direction)*t<0}intersectBox(A,t){let e,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(e=(A.min.x-h.x)*l,i=(A.max.x-h.x)*l):(e=(A.max.x-h.x)*l,i=(A.min.x-h.x)*l),c>=0?(s=(A.min.y-h.y)*c,r=(A.max.y-h.y)*c):(s=(A.max.y-h.y)*c,r=(A.min.y-h.y)*c),e>r||s>i||((s>e||isNaN(e))&&(e=s),(r<i||isNaN(i))&&(i=r),u>=0?(a=(A.min.z-h.z)*u,o=(A.max.z-h.z)*u):(a=(A.max.z-h.z)*u,o=(A.min.z-h.z)*u),e>o||a>i)||((a>e||e!==e)&&(e=a),(o<i||i!==i)&&(i=o),i<0)?null:this.at(e>=0?e:i,t)}intersectsBox(A){return this.intersectBox(A,Ge)!==null}intersectTriangle(A,t,e,i,s){let r=this.origin,a=this.direction,o=a.x,l=a.y,c=a.z,u=A.x-r.x,h=A.y-r.y,d=A.z-r.z,g=t.x-r.x,y=t.y-r.y,p=t.z-r.z,m=e.x-r.x,E=e.y-r.y,T=e.z-r.z,b=Math.abs(o),C=Math.abs(l),S=Math.abs(c),f,v,z,P,D,Y,L,G,X,eA,H,iA;if(b>=C&&b>=S?(z=o,Y=u,X=g,iA=m,o>=0?(f=l,v=c,P=h,D=d,L=y,G=p,eA=E,H=T):(f=c,v=l,P=d,D=h,L=p,G=y,eA=T,H=E)):C>=S?(z=l,Y=h,X=y,iA=E,l>=0?(f=c,v=o,P=d,D=u,L=p,G=g,eA=T,H=m):(f=o,v=c,P=u,D=d,L=g,G=p,eA=m,H=T)):(z=c,Y=d,X=p,iA=T,c>=0?(f=o,v=l,P=u,D=h,L=g,G=y,eA=m,H=E):(f=l,v=o,P=h,D=u,L=y,G=g,eA=E,H=m)),z===0)return null;let J=f/z,sA=v/z,mA=1/z,bA=P-J*Y,IA=D-sA*Y,O=L-J*X,_A=G-sA*X,TA=eA-J*iA,NA=H-sA*iA,xA=TA*_A-NA*O,BA=bA*NA-IA*TA,ut=O*IA-_A*bA;if(i){if(xA<0||BA<0||ut<0)return null}else if((xA<0||BA<0||ut<0)&&(xA>0||BA>0||ut>0))return null;let OA=xA+BA+ut;if(OA===0)return null;let JA=mA*(xA*Y+BA*X+ut*iA);return(OA>0?JA<0:JA>0)?null:this.at(JA/OA,s)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends Qe{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=Sr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}},hl=new mt,xn=new Ri,ys=new $n,ul=new B,vs=new B,Ms=new B,Ss=new B,dl=new B,fl=new B,pl=new B,bs=new pA,Es=new pA,Ts=new pA,za=new gt,ws=new gt,ml=new B,Rs=new B,Yt=class extends qt{constructor(A=new Ce,t=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(A,t){return super.copy(A,t),A.morphTargetInfluences!==void 0?this.morphTargetInfluences=A.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,A.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this.count=A.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(A,t){return this.getVertexAttribute("position",A,t)}getVertexAttribute(A,t,e){let i=this.geometry,s=i.attributes[A],r=i.morphAttributes[A],a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ws.setScalar(0);for(let l=0,c=r.length;l<c;l++){let u=o[l];u!==0&&(za.fromBufferAttribute(r[l],t),a?ws.addScaledVector(za,u):ws.addScaledVector(za.sub(e),u))}e.add(ws)}return e}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,t){let e=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere),ys.applyMatrix4(s),xn.copy(A.ray).recast(A.near),!(ys.containsPoint(xn.origin)===!1&&(xn.intersectSphere(ys,ul)===null||xn.origin.distanceToSquared(ul)>(A.far-A.near)**2))&&(hl.copy(s).invert(),xn.copy(A.ray).applyMatrix4(hl),!(e.boundingBox!==null&&xn.intersectsBox(e.boundingBox)===!1)&&this._computeIntersections(A,t,xn)))}_computeIntersections(A,t,e){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,y=h.length;g<y;g++){let p=h[g],m=r[p.materialIndex],E=Math.max(p.start,d.start),T=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let b=E,C=T;b<C;b+=3){let S=a.getX(b),f=a.getX(b+1),v=a.getX(b+2);i=Cs(this,m,A,e,l,c,u,S,f,v),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let E=a.getX(p),T=a.getX(p+1),b=a.getX(p+2);i=Cs(this,r,A,e,l,c,u,E,T,b),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(r))for(let g=0,y=h.length;g<y;g++){let p=h[g],m=r[p.materialIndex],E=Math.max(p.start,d.start),T=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let b=E,C=T;b<C;b+=3){let S=b,f=b+1,v=b+2;i=Cs(this,m,A,e,l,c,u,S,f,v),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let E=p,T=p+1,b=p+2;i=Cs(this,r,A,e,l,c,u,E,T,b),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Th(n,A,t,e,i,s,r,a){let o;if(A.side===Jt?o=e.intersectTriangle(r,s,i,!0,a):o=e.intersectTriangle(i,s,r,A.side===cn,a),o===null)return null;Rs.copy(a),Rs.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Rs);return l<t.near||l>t.far?null:{distance:l,point:Rs.clone(),object:n}}function Cs(n,A,t,e,i,s,r,a,o,l){n.getVertexAttribute("position",a,vs),n.getVertexAttribute("position",o,Ms),n.getVertexAttribute("position",l,Ss);let c=Th(n,A,t,e,vs,Ms,Ss,ml);if(c){let u=new B;Ei.getBarycoord(ml,vs,Ms,Ss,u),i&&(n.getVertexAttribute("uv",a,bs),n.getVertexAttribute("uv",o,Es),n.getVertexAttribute("uv",l,Ts),c.uv=new pA().addScaledVector(bs,u.x).addScaledVector(Es,u.y).addScaledVector(Ts,u.z)),s&&(n.getVertexAttribute("uv1",a,bs),n.getVertexAttribute("uv1",o,Es),n.getVertexAttribute("uv1",l,Ts),c.uv1=new pA().addScaledVector(bs,u.x).addScaledVector(Es,u.y).addScaledVector(Ts,u.z)),r&&(n.getVertexAttribute("normal",a,dl),n.getVertexAttribute("normal",o,fl),n.getVertexAttribute("normal",l,pl),c.normal=new B().addScaledVector(dl,u.x).addScaledVector(fl,u.y).addScaledVector(pl,u.z),c.normal.dot(e.direction)>0&&c.normal.multiplyScalar(-1));let h={a,b:o,c:l,normal:new B,materialIndex:0};Ei.getNormal(vs,Ms,Ss,h.normal),c.face=h,c.barycoord=u}return c}var js=class extends Qt{constructor(A=null,t=1,e=1,i,s,r,a,o,l=St,c=St,u,h){super(null,r,a,o,l,c,i,s,u,h),this.isDataTexture=!0,this.image={data:A,width:t,height:e},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=new $n,wh=new pA(.5,.5),Is=new B,sn=class{constructor(A=new ue,t=new ue,e=new ue,i=new ue,s=new ue,r=new ue){this.planes=[A,t,e,i,s,r]}set(A,t,e,i,s,r){let a=this.planes;return a[0].copy(A),a[1].copy(t),a[2].copy(e),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(A){let t=this.planes;for(let e=0;e<6;e++)t[e].copy(A.planes[e]);return this}setFromProjectionMatrix(A,t=se,e=!1){let i=this.planes,s=A.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],g=s[8],y=s[9],p=s[10],m=s[11],E=s[12],T=s[13],b=s[14],C=s[15];if(i[0].setComponents(l-r,d-c,m-g,C-E).normalize(),i[1].setComponents(l+r,d+c,m+g,C+E).normalize(),i[2].setComponents(l+a,d+u,m+y,C+T).normalize(),i[3].setComponents(l-a,d-u,m-y,C-T).normalize(),e)i[4].setComponents(o,h,p,b).normalize(),i[5].setComponents(l-o,d-h,m-p,C-b).normalize();else if(i[4].setComponents(l-o,d-h,m-p,C-b).normalize(),t===se)i[5].setComponents(l+o,d+h,m+p,C+b).normalize();else if(t===Yn)i[5].setComponents(o,h,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),yn.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let t=A.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yn.copy(t.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(yn)}intersectsSprite(A){yn.center.set(0,0,0);let t=wh.distanceTo(A.center);return yn.radius=.7071067811865476+t,yn.applyMatrix4(A.matrixWorld),this.intersectsSphere(yn)}intersectsSphere(A){let t=this.planes,e=A.center,i=-A.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<i)return!1;return!0}intersectsBox(A){let t=this.planes;for(let e=0;e<6;e++){let i=t[e];if(Is.x=i.normal.x>0?A.max.x:A.min.x,Is.y=i.normal.y>0?A.max.y:A.min.y,Is.z=i.normal.z>0?A.max.z:A.min.z,i.distanceToPoint(Is)<0)return!1}return!0}containsPoint(A){let t=this.planes;for(let e=0;e<6;e++)if(t[e].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gl=new mt,Ar=class n{constructor(){this.coordinateSystem=se,this._frustums=[],this._count=0}setFromArrayCamera(A){let t=A.cameras,e=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];gl.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),e[i]===void 0&&(e[i]=new sn),e[i].setFromProjectionMatrix(gl,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(A){return this._frustums[A]}intersectsObject(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsObject(A))return!0;return!1}intersectsSprite(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsSprite(A))return!0;return!1}intersectsSphere(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsSphere(A))return!0;return!1}intersectsBox(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsBox(A))return!0;return!1}containsPoint(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].containsPoint(A))return!0;return!1}copy(A){this.coordinateSystem=A.coordinateSystem;let t=this._frustums,e=A._frustums;for(let i=0;i<A._count;i++)t[i]===void 0&&(t[i]=new sn),t[i].copy(e[i]);return this._count=A._count,this}clone(){return new n().copy(this)}};var Ci=class extends Qt{constructor(A=[],t=Je,e,i,s,r,a,o,l,c){super(A,t,e,i,s,r,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},Ii=class extends Qt{constructor(A,t,e,i,s,r,a,o,l){super(A,t,e,i,s,r,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ye=class extends Qt{constructor(A,t,e=de,i,s,r,a=St,o=St,l,c=Te,u=1){if(c!==Te&&c!==Ue)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:A,height:t,depth:u};super(h,i,s,r,a,o,c,e,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.source=new qn(Object.assign({},A.image)),this.compareFunction=A.compareFunction,this}toJSON(A){let t=super.toJSON(A);return t.compareFunction=this.compareFunction,t}},Pi=class extends Ye{constructor(A,t=de,e=Je,i,s,r=St,a=St,o,l=Te){let c={width:A,height:A,depth:1},u=[c,c,c,c,c,c];super(A,A,t,e,i,s,r,a,o,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(A){this.image=A}},Ui=class extends Qt{constructor(A=null){super(),this.sourceTexture=A,this.isExternalTexture=!0}copy(A){return super.copy(A),this.sourceTexture=A.sourceTexture,this}},jn=class n extends Ce{constructor(A=1,t=1,e=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:t,depth:e,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],u=[],h=0,d=0;g("z","y","x",-1,-1,e,t,A,r,s,0),g("z","y","x",1,-1,e,t,-A,r,s,1),g("x","z","y",1,1,A,e,t,i,r,2),g("x","z","y",1,-1,A,e,-t,i,r,3),g("x","y","z",1,-1,A,t,e,i,s,4),g("x","y","z",-1,-1,A,t,-e,i,s,5),this.setIndex(o),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(u,2));function g(y,p,m,E,T,b,C,S,f,v,z){let P=b/f,D=C/v,Y=b/2,L=C/2,G=S/2,X=f+1,eA=v+1,H=0,iA=0,J=new B;for(let sA=0;sA<eA;sA++){let mA=sA*D-L;for(let bA=0;bA<X;bA++){let IA=bA*P-Y;J[y]=IA*E,J[p]=mA*T,J[m]=G,l.push(J.x,J.y,J.z),J[y]=0,J[p]=0,J[m]=S>0?1:-1,c.push(J.x,J.y,J.z),u.push(bA/f),u.push(1-sA/v),H+=1}}for(let sA=0;sA<v;sA++)for(let mA=0;mA<f;mA++){let bA=h+mA+X*sA,IA=h+mA+X*(sA+1),O=h+(mA+1)+X*(sA+1),_A=h+(mA+1)+X*sA;o.push(bA,IA,_A),o.push(IA,O,_A),iA+=6}a.addGroup(d,iA,z),d+=iA,h+=H}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}};var Ae=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){WA("Curve: .getPoint() not implemented.")}getPointAt(A,t){let e=this.getUtoTmapping(A);return this.getPoint(e,t)}getPoints(A=5){let t=[];for(let e=0;e<=A;e++)t.push(this.getPoint(e/A));return t}getSpacedPoints(A=5){let t=[];for(let e=0;e<=A;e++)t.push(this.getPointAt(e/A));return t}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],e,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=A;r++)e=this.getPoint(r/A),s+=e.distanceTo(i),t.push(s),i=e;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,t=null){let e=this.getLengths(),i=0,s=e.length,r;t?r=t:r=A*e[s-1];let a=0,o=s-1,l;for(;a<=o;)if(i=Math.floor(a+(o-a)/2),l=e[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,e[i]===r)return i/(s-1);let c=e[i],h=e[i+1]-c,d=(r-c)/h;return(i+d)/(s-1)}getTangent(A,t){let i=A-1e-4,s=A+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new pA:new B);return o.copy(a).sub(r).normalize(),o}getTangentAt(A,t){let e=this.getUtoTmapping(A);return this.getTangent(e,t)}computeFrenetFrames(A,t=!1){let e=new B,i=[],s=[],r=[],a=new B,o=new mt;for(let d=0;d<=A;d++){let g=d/A;i[d]=this.getTangentAt(g,new B)}s[0]=new B,r[0]=new B;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),h=Math.abs(i[0].z);c<=l&&(l=c,e.set(1,0,0)),u<=l&&(l=u,e.set(0,1,0)),h<=l&&e.set(0,0,1),a.crossVectors(i[0],e).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=A;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(At(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(o.makeRotationAxis(a,g))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(At(s[0].dot(s[A]),-1,1));d/=A,i[0].dot(a.crossVectors(s[0],s[A]))>0&&(d=-d);for(let g=1;g<=A;g++)s[g].applyMatrix4(o.makeRotationAxis(i[g],d*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let A={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this.cacheArcLengths=null,this}},Ai=class extends Ae{constructor(A=0,t=0,e=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=t,this.xRadius=e,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(A,t=new pA){let e=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+A*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=o-this.aX,d=l-this.aY;o=h*c-d*u+this.aX,l=h*u+d*c+this.aY}return e.set(o,l)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}},tr=class extends Ai{constructor(A,t,e,i,s,r){super(A,t,e,e,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Po(){let n=0,A=0,t=0,e=0;function i(s,r,a,o){n=s,A=a,t=-3*s+3*r-2*a-o,e=2*s-2*r+a+o}return{initCatmullRom:function(s,r,a,o,l){i(r,a,l*(a-s),l*(o-r))},initNonuniformCatmullRom:function(s,r,a,o,l,c,u){let h=(r-s)/l-(a-s)/(l+c)+(a-r)/c,d=(a-r)/c-(o-r)/(c+u)+(o-a)/u;h*=c,d*=c,i(r,a,h,d)},calc:function(s){let r=s*s,a=r*s;return n+A*s+t*r+e*a}}}var _l=new B,xl=new B,Va=new Po,ka=new Po,Ga=new Po,er=class extends Ae{constructor(A=[],t=!1,e="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=t,this.curveType=e,this.tension=i}getPoint(A,t=new B){let e=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*A,a=Math.floor(r),o=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:o===0&&a===s-1&&(a=s-2,o=1);let l,c;this.closed||a>0?l=i[(a-1)%s]:(xl.subVectors(i[0],i[1]).add(i[0]),l=xl);let u=i[a%s],h=i[(a+1)%s];if(this.closed||a+2<s?c=i[(a+2)%s]:(_l.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=_l),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(h),d),p=Math.pow(h.distanceToSquared(c),d);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),Va.initNonuniformCatmullRom(l.x,u.x,h.x,c.x,g,y,p),ka.initNonuniformCatmullRom(l.y,u.y,h.y,c.y,g,y,p),Ga.initNonuniformCatmullRom(l.z,u.z,h.z,c.z,g,y,p)}else this.curveType==="catmullrom"&&(Va.initCatmullRom(l.x,u.x,h.x,c.x,this.tension),ka.initCatmullRom(l.y,u.y,h.y,c.y,this.tension),Ga.initCatmullRom(l.z,u.z,h.z,c.z,this.tension));return e.set(Va.calc(o),ka.calc(o),Ga.calc(o)),e}copy(A){super.copy(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(i.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let t=0,e=this.points.length;t<e;t++){let i=this.points[t];A.points.push(i.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(new B().fromArray(i))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};function yl(n,A,t,e,i){let s=(e-A)*.5,r=(i-t)*.5,a=n*n,o=n*a;return(2*t-2*e+s+r)*o+(-3*t+3*e-2*s-r)*a+s*n+t}function Rh(n,A){let t=1-n;return t*t*A}function Ch(n,A){return 2*(1-n)*n*A}function Ih(n,A){return n*n*A}function gi(n,A,t,e){return Rh(n,A)+Ch(n,t)+Ih(n,e)}function Ph(n,A){let t=1-n;return t*t*t*A}function Uh(n,A){let t=1-n;return 3*t*t*n*A}function Lh(n,A){return 3*(1-n)*n*n*A}function Dh(n,A){return n*n*n*A}function _i(n,A,t,e,i){return Ph(n,A)+Uh(n,t)+Lh(n,e)+Dh(n,i)}var Li=class extends Ae{constructor(A=new pA,t=new pA,e=new pA,i=new pA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=t,this.v2=e,this.v3=i}getPoint(A,t=new pA){let e=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return e.set(_i(A,i.x,s.x,r.x,a.x),_i(A,i.y,s.y,r.y,a.y)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},nr=class extends Ae{constructor(A=new B,t=new B,e=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=t,this.v2=e,this.v3=i}getPoint(A,t=new B){let e=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return e.set(_i(A,i.x,s.x,r.x,a.x),_i(A,i.y,s.y,r.y,a.y),_i(A,i.z,s.z,r.z,a.z)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},Di=class extends Ae{constructor(A=new pA,t=new pA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=t}getPoint(A,t=new pA){let e=t;return A===1?e.copy(this.v2):(e.copy(this.v2).sub(this.v1),e.multiplyScalar(A).add(this.v1)),e}getPointAt(A,t){return this.getPoint(A,t)}getTangent(A,t=new pA){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,t){return this.getTangent(A,t)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},ir=class extends Ae{constructor(A=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=t}getPoint(A,t=new B){let e=t;return A===1?e.copy(this.v2):(e.copy(this.v2).sub(this.v1),e.multiplyScalar(A).add(this.v1)),e}getPointAt(A,t){return this.getPoint(A,t)}getTangent(A,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,t){return this.getTangent(A,t)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Ni=class extends Ae{constructor(A=new pA,t=new pA,e=new pA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=t,this.v2=e}getPoint(A,t=new pA){let e=t,i=this.v0,s=this.v1,r=this.v2;return e.set(gi(A,i.x,s.x,r.x),gi(A,i.y,s.y,r.y)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},sr=class extends Ae{constructor(A=new B,t=new B,e=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=t,this.v2=e}getPoint(A,t=new B){let e=t,i=this.v0,s=this.v1,r=this.v2;return e.set(gi(A,i.x,s.x,r.x),gi(A,i.y,s.y,r.y),gi(A,i.z,s.z,r.z)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Fi=class extends Ae{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,t=new pA){let e=t,i=this.points,s=(i.length-1)*A,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return e.set(yl(a,o.x,l.x,c.x,u.x),yl(a,o.y,l.y,c.y,u.y)),e}copy(A){super.copy(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(i.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let t=0,e=this.points.length;t<e;t++){let i=this.points[t];A.points.push(i.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(new pA().fromArray(i))}return this}},Ja=Object.freeze({__proto__:null,ArcCurve:tr,CatmullRomCurve3:er,CubicBezierCurve:Li,CubicBezierCurve3:nr,EllipseCurve:Ai,LineCurve:Di,LineCurve3:ir,QuadraticBezierCurve:Ni,QuadraticBezierCurve3:sr,SplineCurve:Fi}),rr=class extends Ae{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(A){this.curves.push(A)}closePath(){let A=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(t)){let e=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ja[e](t,A))}return this}getPoint(A,t){let e=A*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=e){let r=i[s]-e,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let A=[],t=0;for(let e=0,i=this.curves.length;e<i;e++)t+=this.curves[e].getLength(),A.push(t);return this.cacheLengths=A,A}getSpacedPoints(A=40){let t=[];for(let e=0;e<=A;e++)t.push(this.getPoint(e/A));return this.autoClose&&t.push(t[0]),t}getPoints(A=12){let t=[],e;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?A*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?A*r.points.length:A,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];e&&e.equals(c)||(t.push(c),e=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(A){super.copy(A),this.curves=[];for(let t=0,e=A.curves.length;t<e;t++){let i=A.curves[t];this.curves.push(i.clone())}return this.autoClose=A.autoClose,this.cacheLengths=null,this}toJSON(){let A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let t=0,e=this.curves.length;t<e;t++){let i=this.curves[t];A.curves.push(i.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let t=0,e=A.curves.length;t<e;t++){let i=A.curves[t];this.curves.push(new Ja[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Sn=class extends rr{constructor(A){super(),this.type="Path",this.currentPoint=new pA,A&&this.setFromPoints(A)}setFromPoints(A){this.moveTo(A[0].x,A[0].y);for(let t=1,e=A.length;t<e;t++)this.lineTo(A[t].x,A[t].y);return this}moveTo(A,t){return this.currentPoint.set(A,t),this}lineTo(A,t){let e=new Di(this.currentPoint.clone(),new pA(A,t));return this.curves.push(e),this.currentPoint.set(A,t),this}quadraticCurveTo(A,t,e,i){let s=new Ni(this.currentPoint.clone(),new pA(A,t),new pA(e,i));return this.curves.push(s),this.currentPoint.set(e,i),this}bezierCurveTo(A,t,e,i,s,r){let a=new Li(this.currentPoint.clone(),new pA(A,t),new pA(e,i),new pA(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(A){let t=[this.currentPoint.clone()].concat(A),e=new Fi(t);return this.curves.push(e),this.currentPoint.copy(A[A.length-1]),this}arc(A,t,e,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(A+a,t+o,e,i,s,r),this}absarc(A,t,e,i,s,r){return this.absellipse(A,t,e,e,i,s,r),this}ellipse(A,t,e,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(A+l,t+c,e,i,s,r,a,o),this}absellipse(A,t,e,i,s,r,a,o){let l=new Ai(A,t,e,i,s,r,a,o);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(A){return super.copy(A),this.currentPoint.copy(A.currentPoint),this}toJSON(){let A=super.toJSON();return A.currentPoint=this.currentPoint.toArray(),A}fromJSON(A){return super.fromJSON(A),this.currentPoint.fromArray(A.currentPoint),this}},ti=class extends Sn{constructor(A){super(A),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(A){let t=[];for(let e=0,i=this.holes.length;e<i;e++)t[e]=this.holes[e].getPoints(A);return t}extractPoints(A){return{shape:this.getPoints(A),holes:this.getPointsHoles(A)}}copy(A){super.copy(A),this.holes=[];for(let t=0,e=A.holes.length;t<e;t++){let i=A.holes[t];this.holes.push(i.clone())}return this}toJSON(){let A=super.toJSON();A.uuid=this.uuid,A.holes=[];for(let t=0,e=this.holes.length;t<e;t++){let i=this.holes[t];A.holes.push(i.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.uuid=A.uuid,this.holes=[];for(let t=0,e=A.holes.length;t<e;t++){let i=A.holes[t];this.holes.push(new Sn().fromJSON(i))}return this}};function Nh(n,A,t=2){let e=A&&A.length,i=e?A[0]*t:n.length,s=gc(n,0,i,t,!0),r=[];if(!s||s.next===s.prev)return r;let a,o,l;if(e&&(s=Vh(n,A,s,t)),n.length>80*t){a=n[0],o=n[1];let c=a,u=o;for(let h=t;h<i;h+=t){let d=n[h],g=n[h+1];d<a&&(a=d),g<o&&(o=g),d>c&&(c=d),g>u&&(u=g)}l=Math.max(c-a,u-o),l=l!==0?32767/l:0}return Bi(s,r,t,a,o,l,0),r}function gc(n,A,t,e,i){let s;if(i===Kh(n,A,t,e)>0)for(let r=A;r<t;r+=e)s=vl(r/e|0,n[r],n[r+1],s);else for(let r=t-e;r>=A;r-=e)s=vl(r/e|0,n[r],n[r+1],s);return s&&ei(s,s.next)&&(zi(s),s=s.next),s}function bn(n,A){if(!n)return n;A||(A=n);let t=n,e;do if(e=!1,!t.steiner&&(ei(t,t.next)||Mt(t.prev,t,t.next)===0)){if(zi(t),t=A=t.prev,t===t.next)break;e=!0}else t=t.next;while(e||t!==A);return A}function Bi(n,A,t,e,i,s,r){if(!n)return;!r&&s&&Xh(n,e,i,s);let a=n;for(;n.prev!==n.next;){let o=n.prev,l=n.next;if(s?Bh(n,e,i,s):Fh(n)){A.push(o.i,n.i,l.i),zi(n),n=l.next,a=l.next;continue}if(n=l,n===a){r?r===1?(n=Oh(bn(n),A),Bi(n,A,t,e,i,s,2)):r===2&&zh(n,A,t,e,i,s):Bi(bn(n),A,t,e,i,s,1);break}}}function Fh(n){let A=n.prev,t=n,e=n.next;if(Mt(A,t,e)>=0)return!1;let i=A.x,s=t.x,r=e.x,a=A.y,o=t.y,l=e.y,c=Math.min(i,s,r),u=Math.min(a,o,l),h=Math.max(i,s,r),d=Math.max(a,o,l),g=e.next;for(;g!==A;){if(g.x>=c&&g.x<=h&&g.y>=u&&g.y<=d&&mi(i,a,s,o,r,l,g.x,g.y)&&Mt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bh(n,A,t,e){let i=n.prev,s=n,r=n.next;if(Mt(i,s,r)>=0)return!1;let a=i.x,o=s.x,l=r.x,c=i.y,u=s.y,h=r.y,d=Math.min(a,o,l),g=Math.min(c,u,h),y=Math.max(a,o,l),p=Math.max(c,u,h),m=qa(d,g,A,t,e),E=qa(y,p,A,t,e),T=n.prevZ,b=n.nextZ;for(;T&&T.z>=m&&b&&b.z<=E;){if(T.x>=d&&T.x<=y&&T.y>=g&&T.y<=p&&T!==i&&T!==r&&mi(a,c,o,u,l,h,T.x,T.y)&&Mt(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=d&&b.x<=y&&b.y>=g&&b.y<=p&&b!==i&&b!==r&&mi(a,c,o,u,l,h,b.x,b.y)&&Mt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=m;){if(T.x>=d&&T.x<=y&&T.y>=g&&T.y<=p&&T!==i&&T!==r&&mi(a,c,o,u,l,h,T.x,T.y)&&Mt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=E;){if(b.x>=d&&b.x<=y&&b.y>=g&&b.y<=p&&b!==i&&b!==r&&mi(a,c,o,u,l,h,b.x,b.y)&&Mt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Oh(n,A){let t=n;do{let e=t.prev,i=t.next.next;!ei(e,i)&&xc(e,t,t.next,i)&&Oi(e,i)&&Oi(i,e)&&(A.push(e.i,t.i,i.i),zi(t),zi(t.next),t=n=i),t=t.next}while(t!==n);return bn(t)}function zh(n,A,t,e,i,s){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Jh(r,a)){let o=yc(r,a);r=bn(r,r.next),o=bn(o,o.next),Bi(r,A,t,e,i,s,0),Bi(o,A,t,e,i,s,0);return}a=a.next}r=r.next}while(r!==n)}function Vh(n,A,t,e){let i=[];for(let s=0,r=A.length;s<r;s++){let a=A[s]*e,o=s<r-1?A[s+1]*e:n.length,l=gc(n,a,o,e,!1);l===l.next&&(l.steiner=!0),i.push(Yh(l))}i.sort(kh);for(let s=0;s<i.length;s++)t=Gh(i[s],t);return t}function kh(n,A){let t=n.x-A.x;if(t===0&&(t=n.y-A.y,t===0)){let e=(n.next.y-n.y)/(n.next.x-n.x),i=(A.next.y-A.y)/(A.next.x-A.x);t=e-i}return t}function Gh(n,A){let t=Hh(n,A);if(!t)return A;let e=yc(t,n);return bn(e,e.next),bn(t,t.next)}function Hh(n,A){let t=A,e=n.x,i=n.y,s=-1/0,r;if(ei(n,t))return t;do{if(ei(n,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=e&&u>s&&(s=u,r=t.x<t.next.x?t:t.next,u===e))return r}t=t.next}while(t!==A);if(!r)return null;let a=r,o=r.x,l=r.y,c=1/0;t=r;do{if(e>=t.x&&t.x>=o&&e!==t.x&&_c(i<l?e:s,i,o,l,i<l?s:e,i,t.x,t.y)){let u=Math.abs(i-t.y)/(e-t.x);Oi(t,n)&&(u<c||u===c&&(t.x>r.x||t.x===r.x&&Wh(r,t)))&&(r=t,c=u)}t=t.next}while(t!==a);return r}function Wh(n,A){return Mt(n.prev,n,A.prev)<0&&Mt(A.next,n,n.next)<0}function Xh(n,A,t,e){let i=n;do i.z===0&&(i.z=qa(i.x,i.y,A,t,e)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==n);i.prevZ.nextZ=null,i.prevZ=null,Qh(i)}function Qh(n){let A,t=1;do{let e=n,i;n=null;let s=null;for(A=0;e;){A++;let r=e,a=0;for(let l=0;l<t&&(a++,r=r.nextZ,!!r);l++);let o=t;for(;a>0||o>0&&r;)a!==0&&(o===0||!r||e.z<=r.z)?(i=e,e=e.nextZ,a--):(i=r,r=r.nextZ,o--),s?s.nextZ=i:n=i,i.prevZ=s,s=i;e=r}s.nextZ=null,t*=2}while(A>1);return n}function qa(n,A,t,e,i){return n=(n-t)*i|0,A=(A-e)*i|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,A=(A|A<<8)&16711935,A=(A|A<<4)&252645135,A=(A|A<<2)&858993459,A=(A|A<<1)&1431655765,n|A<<1}function Yh(n){let A=n,t=n;do(A.x<t.x||A.x===t.x&&A.y<t.y)&&(t=A),A=A.next;while(A!==n);return t}function _c(n,A,t,e,i,s,r,a){return(i-r)*(A-a)>=(n-r)*(s-a)&&(n-r)*(e-a)>=(t-r)*(A-a)&&(t-r)*(s-a)>=(i-r)*(e-a)}function mi(n,A,t,e,i,s,r,a){return!(n===r&&A===a)&&_c(n,A,t,e,i,s,r,a)}function Jh(n,A){return n.next.i!==A.i&&n.prev.i!==A.i&&!qh(n,A)&&(Oi(n,A)&&Oi(A,n)&&Zh(n,A)&&(Mt(n.prev,n,A.prev)||Mt(n,A.prev,A))||ei(n,A)&&Mt(n.prev,n,n.next)>0&&Mt(A.prev,A,A.next)>0)}function Mt(n,A,t){return(A.y-n.y)*(t.x-A.x)-(A.x-n.x)*(t.y-A.y)}function ei(n,A){return n.x===A.x&&n.y===A.y}function xc(n,A,t,e){let i=Us(Mt(n,A,t)),s=Us(Mt(n,A,e)),r=Us(Mt(t,e,n)),a=Us(Mt(t,e,A));return!!(i!==s&&r!==a||i===0&&Ps(n,t,A)||s===0&&Ps(n,e,A)||r===0&&Ps(t,n,e)||a===0&&Ps(t,A,e))}function Ps(n,A,t){return A.x<=Math.max(n.x,t.x)&&A.x>=Math.min(n.x,t.x)&&A.y<=Math.max(n.y,t.y)&&A.y>=Math.min(n.y,t.y)}function Us(n){return n>0?1:n<0?-1:0}function qh(n,A){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==A.i&&t.next.i!==A.i&&xc(t,t.next,n,A))return!0;t=t.next}while(t!==n);return!1}function Oi(n,A){return Mt(n.prev,n,n.next)<0?Mt(n,A,n.next)>=0&&Mt(n,n.prev,A)>=0:Mt(n,A,n.prev)<0||Mt(n,n.next,A)<0}function Zh(n,A){let t=n,e=!1,i=(n.x+A.x)/2,s=(n.y+A.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(e=!e),t=t.next;while(t!==n);return e}function yc(n,A){let t=Za(n.i,n.x,n.y),e=Za(A.i,A.x,A.y),i=n.next,s=A.prev;return n.next=A,A.prev=n,t.next=i,i.prev=t,e.next=t,t.prev=e,s.next=e,e.prev=s,e}function vl(n,A,t,e){let i=Za(n,A,t);return e?(i.next=e.next,i.prev=e,e.next.prev=i,e.next=i):(i.prev=i,i.next=i),i}function zi(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Za(n,A,t){return{i:n,x:A,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kh(n,A,t,e){let i=0;for(let s=A,r=t-e;s<t;s+=e)i+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return i}var Ka=class{static triangulate(A,t,e=2){return Nh(A,t,e)}},vn=class n{static area(A){let t=A.length,e=0;for(let i=t-1,s=0;s<t;i=s++)e+=A[i].x*A[s].y-A[s].x*A[i].y;return e*.5}static isClockWise(A){return n.area(A)<0}static triangulateShape(A,t){let e=[],i=[],s=[];Ml(A),Sl(e,A);let r=A.length;t.forEach(Ml);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,Sl(e,t[o]);let a=Ka.triangulate(e,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}};function Ml(n){let A=n.length;A>2&&n[A-1].equals(n[0])&&n.pop()}function Sl(n,A){for(let t=0;t<A.length;t++)n.push(A[t].x),n.push(A[t].y)}var Vi=class n extends Ce{constructor(A=new ti([new pA(.5,.5),new pA(-.5,.5),new pA(-.5,-.5),new pA(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:A,options:t},A=Array.isArray(A)?A:[A];let e=this,i=[],s=[];for(let a=0,o=A.length;a<o;a++){let l=A[a];r(l)}this.setAttribute("position",new Ft(i,3)),this.setAttribute("uv",new Ft(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:$h,T,b=!1,C,S,f,v;if(m){T=m.getSpacedPoints(c),b=!0,h=!1;let nA=m.isCatmullRomCurve3?m.closed:!1;C=m.computeFrenetFrames(c,nA),S=new B,f=new B,v=new B}h||(p=0,d=0,g=0,y=0);let z=a.extractPoints(l),P=z.shape,D=z.holes;!vn.isClockWise(P)&&(P=P.reverse());for(let nA=0,dA=D.length;nA<dA;nA++){let hA=D[nA];vn.isClockWise(hA)&&(D[nA]=hA.reverse())}function L(nA){let hA=10000000000000001e-36,RA=nA[0];for(let gA=1;gA<=nA.length;gA++){let XA=gA%nA.length,DA=nA[XA],ZA=DA.x-RA.x,$A=DA.y-RA.y,nt=ZA*ZA+$A*$A,U=Math.max(Math.abs(DA.x),Math.abs(DA.y),Math.abs(RA.x),Math.abs(RA.y)),vt=hA*U*U;if(nt<=vt){nA.splice(XA,1),gA--;continue}RA=DA}}L(P),D.forEach(L);let G=D.length,X=P;for(let nA=0;nA<G;nA++){let dA=D[nA];P=P.concat(dA)}function eA(nA,dA,hA){return dA||GA("ExtrudeGeometry: vec does not exist"),nA.clone().addScaledVector(dA,hA)}let H=P.length;function iA(nA,dA,hA){let RA,gA,XA,DA=nA.x-dA.x,ZA=nA.y-dA.y,$A=hA.x-nA.x,nt=hA.y-nA.y,U=DA*DA+ZA*ZA,vt=DA*nt-ZA*$A;if(Math.abs(vt)>Number.EPSILON){let qA=Math.sqrt(U),at=Math.sqrt($A*$A+nt*nt),uA=dA.x-ZA/qA,ft=dA.y+DA/qA,zA=hA.x-nt/at,HA=hA.y+$A/at,M=((zA-uA)*nt-(HA-ft)*$A)/(DA*nt-ZA*$A);RA=uA+DA*M-nA.x,gA=ft+ZA*M-nA.y;let _=RA*RA+gA*gA;if(_<=2)return new pA(RA,gA);XA=Math.sqrt(_/2)}else{let qA=!1;DA>Number.EPSILON?$A>Number.EPSILON&&(qA=!0):DA<-Number.EPSILON?$A<-Number.EPSILON&&(qA=!0):Math.sign(ZA)===Math.sign(nt)&&(qA=!0),qA?(RA=-ZA,gA=DA,XA=Math.sqrt(U)):(RA=DA,gA=ZA,XA=Math.sqrt(U/2))}return new pA(RA/XA,gA/XA)}let J=[];for(let nA=0,dA=X.length,hA=dA-1,RA=nA+1;nA<dA;nA++,hA++,RA++)hA===dA&&(hA=0),RA===dA&&(RA=0),J[nA]=iA(X[nA],X[hA],X[RA]);let sA=[],mA,bA=J.concat();for(let nA=0,dA=G;nA<dA;nA++){let hA=D[nA];mA=[];for(let RA=0,gA=hA.length,XA=gA-1,DA=RA+1;RA<gA;RA++,XA++,DA++)XA===gA&&(XA=0),DA===gA&&(DA=0),mA[RA]=iA(hA[RA],hA[XA],hA[DA]);sA.push(mA),bA=bA.concat(mA)}let IA;if(p===0)IA=vn.triangulateShape(X,D);else{let nA=[],dA=[];for(let hA=0;hA<p;hA++){let RA=hA/p,gA=d*Math.cos(RA*Math.PI/2),XA=g*Math.sin(RA*Math.PI/2)+y;for(let DA=0,ZA=X.length;DA<ZA;DA++){let $A=eA(X[DA],J[DA],XA);BA($A.x,$A.y,-gA),RA===0&&nA.push($A)}for(let DA=0,ZA=G;DA<ZA;DA++){let $A=D[DA];mA=sA[DA];let nt=[];for(let U=0,vt=$A.length;U<vt;U++){let qA=eA($A[U],mA[U],XA);BA(qA.x,qA.y,-gA),RA===0&&nt.push(qA)}RA===0&&dA.push(nt)}}IA=vn.triangulateShape(nA,dA)}let O=IA.length,_A=g+y;for(let nA=0;nA<H;nA++){let dA=h?eA(P[nA],bA[nA],_A):P[nA];b?(f.copy(C.normals[0]).multiplyScalar(dA.x),S.copy(C.binormals[0]).multiplyScalar(dA.y),v.copy(T[0]).add(f).add(S),BA(v.x,v.y,v.z)):BA(dA.x,dA.y,0)}for(let nA=1;nA<=c;nA++)for(let dA=0;dA<H;dA++){let hA=h?eA(P[dA],bA[dA],_A):P[dA];b?(f.copy(C.normals[nA]).multiplyScalar(hA.x),S.copy(C.binormals[nA]).multiplyScalar(hA.y),v.copy(T[nA]).add(f).add(S),BA(v.x,v.y,v.z)):BA(hA.x,hA.y,u/c*nA)}for(let nA=p-1;nA>=0;nA--){let dA=nA/p,hA=d*Math.cos(dA*Math.PI/2),RA=g*Math.sin(dA*Math.PI/2)+y;for(let gA=0,XA=X.length;gA<XA;gA++){let DA=eA(X[gA],J[gA],RA);BA(DA.x,DA.y,u+hA)}for(let gA=0,XA=D.length;gA<XA;gA++){let DA=D[gA];mA=sA[gA];for(let ZA=0,$A=DA.length;ZA<$A;ZA++){let nt=eA(DA[ZA],mA[ZA],RA);b?BA(nt.x,nt.y+T[c-1].y,T[c-1].x+hA):BA(nt.x,nt.y,u+hA)}}}TA(),NA();function TA(){let nA=i.length/3;if(h){let dA=0,hA=H*dA;for(let RA=0;RA<O;RA++){let gA=IA[RA];ut(gA[2]+hA,gA[1]+hA,gA[0]+hA)}dA=c+p*2,hA=H*dA;for(let RA=0;RA<O;RA++){let gA=IA[RA];ut(gA[0]+hA,gA[1]+hA,gA[2]+hA)}}else{for(let dA=0;dA<O;dA++){let hA=IA[dA];ut(hA[2],hA[1],hA[0])}for(let dA=0;dA<O;dA++){let hA=IA[dA];ut(hA[0]+H*c,hA[1]+H*c,hA[2]+H*c)}}e.addGroup(nA,i.length/3-nA,0)}function NA(){let nA=i.length/3,dA=0;xA(X,dA),dA+=X.length;for(let hA=0,RA=D.length;hA<RA;hA++){let gA=D[hA];xA(gA,dA),dA+=gA.length}e.addGroup(nA,i.length/3-nA,1)}function xA(nA,dA){let hA=nA.length;for(;--hA>=0;){let RA=hA,gA=hA-1;gA<0&&(gA=nA.length-1);for(let XA=0,DA=c+p*2;XA<DA;XA++){let ZA=H*XA,$A=H*(XA+1),nt=dA+RA+ZA,U=dA+gA+ZA,vt=dA+gA+$A,qA=dA+RA+$A;OA(nt,U,vt,qA)}}}function BA(nA,dA,hA){o.push(nA),o.push(dA),o.push(hA)}function ut(nA,dA,hA){JA(nA),JA(dA),JA(hA);let RA=i.length/3,gA=E.generateTopUV(e,i,RA-3,RA-2,RA-1);et(gA[0]),et(gA[1]),et(gA[2])}function OA(nA,dA,hA,RA){JA(nA),JA(dA),JA(RA),JA(dA),JA(hA),JA(RA);let gA=i.length/3,XA=E.generateSideWallUV(e,i,gA-6,gA-3,gA-2,gA-1);et(XA[0]),et(XA[1]),et(XA[3]),et(XA[1]),et(XA[2]),et(XA[3])}function JA(nA){i.push(o[nA*3+0]),i.push(o[nA*3+1]),i.push(o[nA*3+2])}function et(nA){s.push(nA.x),s.push(nA.y)}}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}toJSON(){let A=super.toJSON(),t=this.parameters.shapes,e=this.parameters.options;return jh(t,e,A)}static fromJSON(A,t){let e=[];for(let s=0,r=A.shapes.length;s<r;s++){let a=t[A.shapes[s]];e.push(a)}let i=A.options.extrudePath;return i!==void 0&&(A.options.extrudePath=new Ja[i.type]().fromJSON(i)),new n(e,A.options)}},$h={generateTopUV:function(n,A,t,e,i){let s=A[t*3],r=A[t*3+1],a=A[e*3],o=A[e*3+1],l=A[i*3],c=A[i*3+1];return[new pA(s,r),new pA(a,o),new pA(l,c)]},generateSideWallUV:function(n,A,t,e,i,s){let r=A[t*3],a=A[t*3+1],o=A[t*3+2],l=A[e*3],c=A[e*3+1],u=A[e*3+2],h=A[i*3],d=A[i*3+1],g=A[i*3+2],y=A[s*3],p=A[s*3+1],m=A[s*3+2];return Math.abs(a-c)<Math.abs(r-l)?[new pA(r,1-o),new pA(l,1-u),new pA(h,1-g),new pA(y,1-m)]:[new pA(a,1-o),new pA(c,1-u),new pA(d,1-g),new pA(p,1-m)]}};function jh(n,A,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},A),A.extrudePath!==void 0&&(t.options.extrudePath=A.extrudePath.toJSON()),t}var rn=class n extends Ce{constructor(A=1,t=1,e=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:t,widthSegments:e,heightSegments:i};let s=A/2,r=t/2,a=Math.floor(e),o=Math.floor(i),l=a+1,c=o+1,u=A/a,h=t/o,d=[],g=[],y=[],p=[];for(let m=0;m<c;m++){let E=m*h-r;for(let T=0;T<l;T++){let b=T*u-s;g.push(b,-E,0),y.push(0,0,1),p.push(T/a),p.push(1-m/o)}}for(let m=0;m<o;m++)for(let E=0;E<a;E++){let T=E+l*m,b=E+l*(m+1),C=E+1+l*(m+1),S=E+1+l*m;d.push(T,b,S),d.push(b,C,S)}this.setIndex(d),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(y,3)),this.setAttribute("uv",new Ft(p,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.width,A.height,A.widthSegments,A.heightSegments)}},ki=class n extends Ce{constructor(A=.5,t=1,e=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:A,outerRadius:t,thetaSegments:e,phiSegments:i,thetaStart:s,thetaLength:r},e=Math.max(3,e),i=Math.max(1,i);let a=[],o=[],l=[],c=[],u=A,h=(t-A)/i,d=new B,g=new pA;for(let y=0;y<=i;y++){for(let p=0;p<=e;p++){let m=s+p/e*r;d.x=u*Math.cos(m),d.y=u*Math.sin(m),o.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,c.push(g.x,g.y)}u+=h}for(let y=0;y<i;y++){let p=y*(e+1);for(let m=0;m<e;m++){let E=m+p,T=E,b=E+e+1,C=E+e+2,S=E+1;a.push(T,b,S),a.push(b,C,S)}}this.setIndex(a),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(c,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.innerRadius,A.outerRadius,A.thetaSegments,A.phiSegments,A.thetaStart,A.thetaLength)}};var Gi=class extends Qe{constructor(A){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new tt(0),this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.fog=A.fog,this}};function In(n){let A={};for(let t in n){A[t]={};for(let e in n[t]){let i=n[t][e];if(bl(i))i.isRenderTargetTexture?(WA("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[t][e]=null):A[t][e]=i.clone();else if(Array.isArray(i))if(bl(i[0])){let s=[];for(let r=0,a=i.length;r<a;r++)s[r]=i[r].clone();A[t][e]=s}else A[t][e]=i.slice();else A[t][e]=i}}return A}function kt(n){let A={};for(let t=0;t<n.length;t++){let e=In(n[t]);for(let i in e)A[i]=e[i]}return A}function bl(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Au(n){let A=[];for(let t=0;t<n.length;t++)A.push(n[t].clone());return A}function Uo(n){let A=n.getRenderTarget();return A===null?n.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:st.workingColorSpace}var vc={clone:In,merge:kt},tu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ie=class extends Qe{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tu,this.fragmentShader=eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=In(A.uniforms),this.uniformsGroups=Au(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.linewidth=A.linewidth,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this.defaultAttributeValues=Object.assign({},A.defaultAttributeValues),this.index0AttributeName=A.index0AttributeName,this.uniformsNeedUpdate=A.uniformsNeedUpdate,this}toJSON(A){let t=super.toJSON(A);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(A).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let e={};for(let i in this.extensions)this.extensions[i]===!0&&(e[i]=!0);return Object.keys(e).length>0&&(t.extensions=e),t}fromJSON(A,t){if(super.fromJSON(A,t),A.uniforms!==void 0)for(let e in A.uniforms){let i=A.uniforms[e];switch(this.uniforms[e]={},i.type){case"t":this.uniforms[e].value=t[i.value]||null;break;case"c":this.uniforms[e].value=new tt().setHex(i.value);break;case"v2":this.uniforms[e].value=new pA().fromArray(i.value);break;case"v3":this.uniforms[e].value=new B().fromArray(i.value);break;case"v4":this.uniforms[e].value=new gt().fromArray(i.value);break;case"m3":this.uniforms[e].value=new YA().fromArray(i.value);break;case"m4":this.uniforms[e].value=new mt().fromArray(i.value);break;default:this.uniforms[e].value=i.value}}if(A.defines!==void 0&&(this.defines=A.defines),A.vertexShader!==void 0&&(this.vertexShader=A.vertexShader),A.fragmentShader!==void 0&&(this.fragmentShader=A.fragmentShader),A.glslVersion!==void 0&&(this.glslVersion=A.glslVersion),A.extensions!==void 0)for(let e in A.extensions)this.extensions[e]=A.extensions[e];return A.lights!==void 0&&(this.lights=A.lights),A.clipping!==void 0&&(this.clipping=A.clipping),this}},ar=class extends Ie{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ni=class extends Qe{constructor(A){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new pA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=Sr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.envMapIntensity=A.envMapIntensity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},or=class extends Qe{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},lr=class extends Qe{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};function Gn(n,A){return!n||n.constructor===A?n:typeof A.BYTES_PER_ELEMENT=="number"?new A(n):Array.prototype.slice.call(n)}function Ls(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var an=class{constructor(A,t,e,i){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(e),this.sampleValues=t,this.valueSize=e,this.settings=null,this.DefaultSettings_={}}evaluate(A){let t=this.parameterPositions,e=this._cachedIndex,i=t[e],s=t[e-1];e:{A:{let r;t:{n:if(!(A<i)){for(let a=e+2;;){if(i===void 0){if(A<s)break n;return e=t.length,this._cachedIndex=e,this.copySampleValue_(e-1)}if(e===a)break;if(s=i,i=t[++e],A<i)break A}r=t.length;break t}if(!(A>=s)){let a=t[1];A<a&&(e=2,s=a);for(let o=e-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(e===o)break;if(i=s,s=t[--e-1],A>=s)break A}r=e,e=0;break t}break e}for(;e<r;){let a=e+r>>>1;A<t[a]?r=a:e=a+1}if(i=t[e],s=t[e-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return e=t.length,this._cachedIndex=e,this.copySampleValue_(e-1)}this._cachedIndex=e,this.intervalChanged_(e,s,i)}return this.interpolate_(e,s,A,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let t=this.resultBuffer,e=this.sampleValues,i=this.valueSize,s=A*i;for(let r=0;r!==i;++r)t[r]=e[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cr=class extends an{constructor(A,t,e,i){super(A,t,e,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xa,endingEnd:Xa}}intervalChanged_(A,t,e){let i=this.parameterPositions,s=A-2,r=A+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Qa:s=A,a=2*t-e;break;case Ya:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=A,a=e}if(o===void 0)switch(this.getSettings_().endingEnd){case Qa:r=A,o=2*e-t;break;case Ya:r=1,o=e+i[1]-i[0];break;default:r=A-1,o=t}let l=(e-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-e),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=A*a,l=o-a,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(e-t)/(i-t),y=g*g,p=y*g,m=-h*p+2*h*y-h*g,E=(1+h)*p+(-1.5-2*h)*y+(-.5+h)*g+1,T=(-1-d)*p+(1.5+d)*y+.5*g,b=d*p-d*y;for(let C=0;C!==a;++C)s[C]=m*r[c+C]+E*r[l+C]+T*r[o+C]+b*r[u+C];return s}},hr=class extends an{constructor(A,t,e,i){super(A,t,e,i)}interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=A*a,l=o-a,c=(e-t)/(i-t),u=1-c;for(let h=0;h!==a;++h)s[h]=r[l+h]*u+r[o+h]*c;return s}},ur=class extends an{constructor(A,t,e,i){super(A,t,e,i)}interpolate_(A){return this.copySampleValue_(A-1)}},dr=class extends an{interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=A*a,l=o-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let g=(e-t)/(i-t),y=1-g;for(let p=0;p!==a;++p)s[p]=r[l+p]*y+r[o+p]*g;return s}let h=a*2,d=A-1;for(let g=0;g!==a;++g){let y=r[l+g],p=r[o+g],m=d*h+g*2,E=u[m],T=u[m+1],b=A*h+g*2,C=c[b],S=c[b+1],f=iu(e,t,E,C,i);s[g]=Mc(f,y,T,S,p)}return s}};function Mc(n,A,t,e,i){let s=1-n;return s*s*s*A+3*s*s*n*t+3*s*n*n*e+n*n*n*i}function nu(n,A,t,e,i){let s=1-n;return 3*s*s*(t-A)+6*s*n*(e-t)+3*n*n*(i-e)}function iu(n,A,t,e,i){let s=(n-A)/(i-A);for(let r=0;r<8;r++){let a=Mc(s,A,t,e,i)-n;if(Math.abs(a)<1e-10)break;let o=nu(s,A,t,e,i);if(Math.abs(o)<1e-10)break;s=Math.max(0,Math.min(1,s-a/o))}return s}var te=class{constructor(A,t,e,i){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=Gn(t,this.TimeBufferType),this.values=Gn(e,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(A){let t=A.constructor,e;if(t.toJSON!==this.toJSON)e=t.toJSON(A);else{e={name:A.name,times:Gn(A.times,Array),values:Gn(A.values,Array)};let i=A.getInterpolation();i!==A.DefaultInterpolation&&(e.interpolation=i),Ls(A.settings)&&(e.settings={inTangents:Gn(A.settings.inTangents,Array),outTangents:Gn(A.settings.outTangents,Array)})}return e.type=A.ValueTypeName,e}InterpolantFactoryMethodDiscrete(A){return new ur(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new hr(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new cr(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodBezier(A){let t=new dr(this.times,this.values,this.getValueSize(),A);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(A){let t;switch(A){case xi:t=this.InterpolantFactoryMethodDiscrete;break;case Js:t=this.InterpolantFactoryMethodLinear;break;case Bs:t=this.InterpolantFactoryMethodSmooth;break;case Wa:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let e="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(e);return WA("KeyframeTrack:",e),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xi;case this.InterpolantFactoryMethodLinear:return Js;case this.InterpolantFactoryMethodSmooth:return Bs;case this.InterpolantFactoryMethodBezier:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let t=this.times;for(let e=0,i=t.length;e!==i;++e)t[e]+=A;Ls(this.settings)&&(El(this.settings.inTangents,A),El(this.settings.outTangents,A))}return this}scale(A){if(A!==1){let t=this.times;for(let e=0,i=t.length;e!==i;++e)t[e]*=A;Ls(this.settings)&&(Tl(this.settings.inTangents,A),Tl(this.settings.outTangents,A))}return this}trim(A,t){let e=this.times,i=e.length,s=0,r=i-1;for(;s!==i&&e[s]<A;)++s;for(;r!==-1&&e[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=e.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let A=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(GA("KeyframeTrack: Invalid value size in track.",this),A=!1);let e=this.times,i=this.values,s=e.length;s===0&&(GA("KeyframeTrack: Track is empty.",this),A=!1);let r=null;for(let a=0;a!==s;a++){let o=e[a];if(typeof o=="number"&&isNaN(o)){GA("KeyframeTrack: Time is not a valid number.",this,a,o),A=!1;break}if(r!==null&&r>o){GA("KeyframeTrack: Out of order keys.",this,a,o,r),A=!1;break}r=o}if(i!==void 0&&sh(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){GA("KeyframeTrack: Value is not a valid number.",this,a,l),A=!1;break}}return A}optimize(){let A=this.times.slice(),t=this.values.slice(),e=this.getValueSize(),i=this.getInterpolation()===Bs,s=A.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=A[a],c=A[a+1];if(l!==c&&(a!==1||l!==A[0]))if(i)o=!0;else{let u=a*e,h=u-e,d=u+e;for(let g=0;g!==e;++g){let y=t[u+g];if(y!==t[h+g]||y!==t[d+g]){o=!0;break}}}if(o){if(a!==r){A[r]=A[a];let u=a*e,h=r*e;for(let d=0;d!==e;++d)t[h+d]=t[u+d]}++r}}if(s>0){A[r]=A[s];for(let a=s*e,o=r*e,l=0;l!==e;++l)t[o+l]=t[a+l];++r}return r!==A.length?(this.times=A.slice(0,r),this.values=t.slice(0,r*e)):(this.times=A,this.values=t),this}clone(){let A=this.times.slice(),t=this.values.slice(),e=this.constructor,i=new e(this.name,A,t);return i.createInterpolant=this.createInterpolant,Ls(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function El(n,A){for(let t=0,e=n.length;t!==e;t+=2)n[t]+=A}function Tl(n,A){for(let t=0,e=n.length;t!==e;t+=2)n[t]*=A}te.prototype.ValueTypeName="";te.prototype.TimeBufferType=Float32Array;te.prototype.ValueBufferType=Float32Array;te.prototype.DefaultInterpolation=Js;var on=class extends te{constructor(A,t,e){super(A,t,e)}};on.prototype.ValueTypeName="bool";on.prototype.ValueBufferType=Array;on.prototype.DefaultInterpolation=xi;on.prototype.InterpolantFactoryMethodLinear=void 0;on.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends te{constructor(A,t,e,i){super(A,t,e,i)}};fr.prototype.ValueTypeName="color";var pr=class extends te{constructor(A,t,e,i){super(A,t,e,i)}};pr.prototype.ValueTypeName="number";var mr=class extends an{constructor(A,t,e,i){super(A,t,e,i)}interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(e-t)/(i-t),l=A*a;for(let c=l+a;l!==c;l+=4)Re.slerpFlat(s,0,r,l-a,r,l,o);return s}},Hi=class extends te{constructor(A,t,e,i){super(A,t,e,i)}InterpolantFactoryMethodLinear(A){return new mr(this.times,this.values,this.getValueSize(),A)}};Hi.prototype.ValueTypeName="quaternion";Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var ln=class extends te{constructor(A,t,e){super(A,t,e)}};ln.prototype.ValueTypeName="string";ln.prototype.ValueBufferType=Array;ln.prototype.DefaultInterpolation=xi;ln.prototype.InterpolantFactoryMethodLinear=void 0;ln.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends te{constructor(A,t,e,i){super(A,t,e,i)}};gr.prototype.ValueTypeName="vector";var _r=class{constructor(A,t,e){let i=this,s=!1,r=0,a=0,o,l=[];this.onStart=void 0,this.onLoad=A,this.onProgress=t,this.onError=e,this._abortController=null,this.itemStart=function(c){a++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,a),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sc=new _r,xr=class{constructor(A){this.manager=A!==void 0?A:Sc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(A,t){let e=this;return new Promise(function(i,s){e.load(A,i,t,s)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}setPriority(A){return this.priority=A,this}setCache(A){return this.cache=A,this}abort(){return this}};xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wi=class extends qt{static registerNode(A){this.prototype._lightNode=A}constructor(A,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(A),this.intensity=t}copy(A,t){return super.copy(A,t),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let t=super.toJSON(A);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xi=class extends Wi{constructor(A,t,e){super(A,e),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(A,t){return super.copy(A,t),this.groundColor.copy(A.groundColor),this}toJSON(A){let t=super.toJSON(A);return t.object.groundColor=this.groundColor.getHex(),t}},Ha=new mt,wl=new B,Rl=new B,yr=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pA(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sn,this._frameExtents=new pA(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(A){let t=this.camera;wl.setFromMatrixPosition(A.matrixWorld),t.position.copy(wl),Rl.setFromMatrixPosition(A.target.matrixWorld),t.lookAt(Rl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(A,t,e,i){Ha.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),e.setFromProjectionMatrix(Ha,A.coordinateSystem,A.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;A.coordinateSystem===Yn||A.reversedDepth?t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Ha)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.autoUpdate=A.autoUpdate,this.needsUpdate=A.needsUpdate,this.normalBias=A.normalBias,this.blurSamples=A.blurSamples,this.mapSize.copy(A.mapSize),this.mapType=A.mapType,this.biasNode=A.biasNode,this.filterNode=A.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return A.intensity=this.intensity,A.bias=this.bias,A.normalBias=this.normalBias,A.radius=this.radius,A.autoUpdate=this.autoUpdate,A.blurSamples=this.blurSamples,A.mapSize=this.mapSize.toArray(),A.mapType=this.mapType,A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},Ds=new B,Ns=new Re,Me=new B,Qi=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=se,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(A,t){return super.copy(A,t),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorld.decompose(Ds,Ns,Me),Me.x===1&&Me.y===1&&Me.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ds,Ns,Me.set(1,1,1)).invert()}updateWorldMatrix(A,t,e=!1){let i=super.updateWorldMatrix(A,t,e);return this.matrixWorld.decompose(Ds,Ns,Me),Me.x===1&&Me.y===1&&Me.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ds,Ns,Me.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},en=new B,Cl=new pA,Il=new pA,Wt=class extends Qi{constructor(A=50,t=1,e=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=e,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,t){return super.copy(A,t),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let t=.5*this.getFilmHeight()/A;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,t,e){en.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(en.x,en.y).multiplyScalar(-A/en.z),en.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(en.x,en.y).multiplyScalar(-A/en.z)}getViewSize(A,t){return this.getViewBounds(A,Cl,Il),t.subVectors(Il,Cl)}setViewOffset(A,t,e,i,s,r){this.aspect=A/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=t,this.view.offsetX=e,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,t=A*Math.tan(ga*.5*this.fov)/this.zoom,e=2*t,i=this.aspect*e,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let o=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/o,t-=r.offsetY*e/l,i*=r.width/o,e*=r.height/l}let a=this.filmOffset;a!==0&&(s+=A*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-e,A,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let t=super.toJSON(A);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yi=class extends Qi{constructor(A=-1,t=1,e=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=t,this.top=e,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(A,t){return super.copy(A,t),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,t,e,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=t,this.view.offsetX=e,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),e=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=e-A,r=e+A,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let t=super.toJSON(A);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$a=class extends yr{constructor(){super(new Yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ji=class extends Wi{constructor(A,t){super(A,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new $a}dispose(){super.dispose(),this.shadow.dispose()}copy(A,t){return super.copy(A,t),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}toJSON(A){let t=super.toJSON(A);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Hn=-90,Wn=1,ii=class extends qt{constructor(A,t,e){super(),this.type="CubeCamera",this.renderTarget=e,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Wt(Hn,Wn,A,t);i.layers=this.layers,this.add(i);let s=new Wt(Hn,Wn,A,t);s.layers=this.layers,this.add(s);let r=new Wt(Hn,Wn,A,t);r.layers=this.layers,this.add(r);let a=new Wt(Hn,Wn,A,t);a.layers=this.layers,this.add(a);let o=new Wt(Hn,Wn,A,t);o.layers=this.layers,this.add(o);let l=new Wt(Hn,Wn,A,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let A=this.coordinateSystem,t=this.children.concat(),[e,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(A===se)e.up.set(0,1,0),e.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(A===Yn)e.up.set(0,-1,0),e.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let l of t)this.add(l),l.updateMatrixWorld()}update(A,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:e,activeMipmapLevel:i}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[s,r,a,o,l,c]=this.children,u=A.getRenderTarget(),h=A.getActiveCubeFace(),d=A.getActiveMipmapLevel(),g=A.xr.enabled;A.xr.enabled=!1;let y=e.texture.mipmapsAutoUpdate;e.texture.mipmapsAutoUpdate=!1;let p=!1;A.isWebGLRenderer===!0?p=A.state.buffers.depth.getReversed():p=A.reversedDepthBuffer,A.setRenderTarget(e,0,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,s),A.setRenderTarget(e,1,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,r),A.setRenderTarget(e,2,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,a),A.setRenderTarget(e,3,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,o),A.setRenderTarget(e,4,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,l),e.texture.mipmapsAutoUpdate=y,A.setRenderTarget(e,5,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,c),A.setRenderTarget(u,h,d),A.xr.enabled=g,e.texture.needsPMREMUpdate=!0}},vr=class extends Wt{constructor(A=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=A,this.perCameraFrustumCulled=!1}};var Lo="\\[\\]\\.:\\/",su=new RegExp("["+Lo+"]","g"),Do="[^"+Lo+"]",ru="[^"+Lo.replace("\\.","")+"]",au=/((?:WC+[\/:])*)/.source.replace("WC",Do),ou=/(WCOD+)?/.source.replace("WCOD",ru),lu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Do),cu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Do),hu=new RegExp("^"+au+ou+lu+cu+"$"),uu=["material","materials","bones","map"],Fs=["__proto__","constructor","prototype"],ja=class{constructor(A,t,e){let i=e||yt.parseTrackName(t);this._targetGroup=A,this._bindings=A.subscribe_(t,i)}getValue(A,t){this.bind();let e=this._targetGroup.nCachedObjects_,i=this._bindings[e];i!==void 0&&i.getValue(A,t)}setValue(A,t){let e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=e.length;i!==s;++i)e[i].setValue(A,t)}bind(){let A=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=A.length;t!==e;++t)A[t].bind()}unbind(){let A=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=A.length;t!==e;++t)A[t].unbind()}},yt=class n{constructor(A,t,e){this.path=t,this.parsedPath=e||n.parseTrackName(t),this.node=n.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,t,e){return A&&A.isAnimationObjectGroup?new n.Composite(A,t,e):new n(A,t,e)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(su,"")}static parseTrackName(A){let t=hu.exec(A);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+A);let e={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=e.nodeName&&e.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=e.nodeName.substring(i+1);uu.indexOf(s)!==-1&&(e.nodeName=e.nodeName.substring(0,i),e.objectName=s)}if(e.propertyName===null||e.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+A);return e}static findNode(A,t){if(t===void 0||t===""||t==="."||t===-1||t===A.name||t===A.uuid)return A;if(A.skeleton){let e=A.skeleton.getBoneByName(t);if(e!==void 0)return e}if(A.children){let e=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=e(a.children);if(o)return o}return null},i=e(A.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,t){A[t]=this.targetObject[this.propertyName]}_getValue_array(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)A[t++]=e[i]}_getValue_arrayElement(A,t){A[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,t){this.resolvedProperty.toArray(A,t)}_setValue_direct(A,t){this.targetObject[this.propertyName]=A[t]}_setValue_direct_setNeedsUpdate(A,t){this.targetObject[this.propertyName]=A[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,t){this.targetObject[this.propertyName]=A[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)e[i]=A[t++]}_setValue_array_setNeedsUpdate(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)e[i]=A[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)e[i]=A[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,t){this.resolvedProperty[this.propertyIndex]=A[t]}_setValue_arrayElement_setNeedsUpdate(A,t){this.resolvedProperty[this.propertyIndex]=A[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,t){this.resolvedProperty[this.propertyIndex]=A[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,t){this.resolvedProperty.fromArray(A,t)}_setValue_fromArray_setNeedsUpdate(A,t){this.resolvedProperty.fromArray(A,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,t){this.resolvedProperty.fromArray(A,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,t){this.bind(),this.getValue(A,t)}_setValue_unbound(A,t){this.bind(),this.setValue(A,t)}bind(){let A=this.node,t=this.parsedPath,e=t.objectName,i=t.propertyName,s=t.propertyIndex;if(A||(A=n.findNode(this.rootNode,t.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){WA("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fs.includes(e)||Fs.includes(t.objectIndex)||Fs.includes(i)||Fs.includes(s)){GA("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(e){let l=t.objectIndex;switch(e){case"materials":if(!A.material){GA("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){GA("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){GA("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let c=0;c<A.length;c++)if(A[c].name===l){l=c;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){GA("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){GA("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[e]===void 0){GA("PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[e]}if(l!==void 0){if(A[l]===void 0){GA("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[l]}}let r=A[i];if(r===void 0){let l=t.nodeName;GA("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",A);return}let a=this.Versioning.None;this.targetObject=A,A.isMaterial===!0?a=this.Versioning.NeedsUpdate:A.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!A.geometry){GA("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){GA("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[s]!==void 0&&(s=A.morphTargetDictionary[s])}if(r[s]===void 0){GA("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",A);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(o=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=ja;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var om=new Float32Array(1);var Pl=new mt,qi=class{constructor(A,t,e=0,i=1/0){this.ray=new Ri(A,t),this.near=e,this.far=i,this.camera=null,this.layers=new Zn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,t){this.ray.set(A,t)}setFromCamera(A,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):GA("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(A){return Pl.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pl),this}intersectObject(A,t=!0,e=[]){return Ao(A,this,e,t),e.sort(Ul),e}intersectObjects(A,t=!0,e=[]){for(let i=0,s=A.length;i<s;i++)Ao(A[i],this,e,t);return e.sort(Ul),e}};function Ul(n,A){return n.distance-A.distance}function Ao(n,A,t,e){let i=!0;if(n.layers.test(A.layers)&&n.raycast(A,t)===!1&&(i=!1),i===!0&&e===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Ao(s[r],A,t,!0)}}var Vo=class Vo{constructor(A,t,e,i){this.elements=[1,0,0,1],A!==void 0&&this.set(A,t,e,i)}identity(){return this.set(1,0,0,1),this}fromArray(A,t=0){for(let e=0;e<4;e++)this.elements[e]=A[e+t];return this}set(A,t,e,i){let s=this.elements;return s[0]=A,s[2]=t,s[1]=e,s[3]=i,this}};Vo.prototype.isMatrix2=!0;var to=Vo;function No(n,A,t,e){let i=du(e);switch(t){case Mo:return n*A;case bo:return n*A/i.components*i.byteLength;case Rr:return n*A/i.components*i.byteLength;case un:return n*A*2/i.components*i.byteLength;case Cr:return n*A*2/i.components*i.byteLength;case So:return n*A*3/i.components*i.byteLength;case pe:return n*A*4/i.components*i.byteLength;case Ir:return n*A*4/i.components*i.byteLength;case $i:case ji:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*8;case As:case ts:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case Ur:case Dr:return Math.max(n,16)*Math.max(A,8)/4;case Pr:case Lr:return Math.max(n,8)*Math.max(A,8)/2;case Nr:case Fr:case Or:case zr:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*8;case Br:case es:case Vr:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case kr:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case Gr:return Math.floor((n+4)/5)*Math.floor((A+3)/4)*16;case Hr:return Math.floor((n+4)/5)*Math.floor((A+4)/5)*16;case Wr:return Math.floor((n+5)/6)*Math.floor((A+4)/5)*16;case Xr:return Math.floor((n+5)/6)*Math.floor((A+5)/6)*16;case Qr:return Math.floor((n+7)/8)*Math.floor((A+4)/5)*16;case Yr:return Math.floor((n+7)/8)*Math.floor((A+5)/6)*16;case Jr:return Math.floor((n+7)/8)*Math.floor((A+7)/8)*16;case qr:return Math.floor((n+9)/10)*Math.floor((A+4)/5)*16;case Zr:return Math.floor((n+9)/10)*Math.floor((A+5)/6)*16;case Kr:return Math.floor((n+9)/10)*Math.floor((A+7)/8)*16;case $r:return Math.floor((n+9)/10)*Math.floor((A+9)/10)*16;case jr:return Math.floor((n+11)/12)*Math.floor((A+9)/10)*16;case Aa:return Math.floor((n+11)/12)*Math.floor((A+11)/12)*16;case ta:case ea:case na:return Math.ceil(n/4)*Math.ceil(A/4)*16;case ia:case sa:return Math.ceil(n/4)*Math.ceil(A/4)*8;case ns:case ra:return Math.ceil(n/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function du(n){switch(n){case Zt:case _o:return{byteLength:1,components:1};case ai:case xo:case fe:return{byteLength:2,components:1};case Tr:case wr:return{byteLength:2,components:4};case de:case Er:case re:return{byteLength:4,components:1};case yo:case vo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?WA("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Xc(){let n=null,A=!1,t=null,e=null;function i(s,r){e=n.requestAnimationFrame(i),t(s,r)}return{start:function(){A!==!0&&t!==null&&n!==null&&(e=n.requestAnimationFrame(i),A=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(e),A=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function pu(n){let A=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function e(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort(i);let d=0;for(let g=1;g<h.length;g++){let y=h[d],p=h[g];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++d,h[d]=p)}h.length=d+1;for(let g=0,y=h.length;g<y;g++){let p=h[g];n.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o,l){return o.start-l.start}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),A.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=A.get(o);l&&(n.deleteBuffer(l.buffer),A.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=A.get(o);(!u||u.version<o.version)&&A.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=A.get(o);if(c===void 0)A.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");e(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var mu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gu=`#ifdef USE_ALPHAHASH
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
#endif`,_u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Su=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bu=`#ifdef USE_BATCHING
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
#endif`,Eu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ru=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cu=`#ifdef USE_IRIDESCENCE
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
#endif`,Iu=`#ifdef USE_BUMPMAP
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
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zu=`#define PI 3.141592653589793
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
} // validated`,Vu=`vec3 transformedNormal = objectNormal;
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
#endif`,ku=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yu=`#ifdef USE_ENVMAP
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
#endif`,Ju=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qu=`#ifdef USE_ENVMAP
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
#endif`,Zu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ku=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ju=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ad=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,td=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ed=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,nd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ad=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ud=`PhysicalMaterial material;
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
#endif`,dd=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,fd=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,md=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gd=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,_d=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Md=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ed=`#if defined( USE_POINTS_UV )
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
#endif`,Td=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Id=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`#ifdef USE_MORPHTARGETS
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
#endif`,Ud=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ld=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Od=`#ifdef USE_NORMALMAP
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
#endif`,zd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,$d=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Af=`float getShadowMask() {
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
}`,tf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ef=`#ifdef USE_SKINNING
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
#endif`,nf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sf=`#ifdef USE_SKINNING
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
#endif`,rf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,af=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,of=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cf=`#ifdef USE_TRANSMISSION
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
#endif`,hf=`#ifdef USE_TRANSMISSION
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
#endif`,uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gf=`uniform sampler2D t2D;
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
}`,_f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mf=`#include <common>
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
}`,Sf=`#if DEPTH_PACKING == 3200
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
}`,bf=`#define DISTANCE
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
}`,Ef=`#define DISTANCE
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
}`,Tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rf=`uniform float scale;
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
}`,Cf=`uniform vec3 diffuse;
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
}`,If=`#include <common>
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
}`,Pf=`uniform vec3 diffuse;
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
}`,Uf=`#define LAMBERT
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
}`,Lf=`#define LAMBERT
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
}`,Df=`#define MATCAP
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
}`,Nf=`#define MATCAP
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
}`,Ff=`#define NORMAL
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
}`,Bf=`#define NORMAL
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
}`,Of=`#define PHONG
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
}`,zf=`#define PHONG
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
}`,Vf=`#define STANDARD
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
}`,kf=`#define STANDARD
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
}`,Gf=`#define TOON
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
}`,Hf=`#define TOON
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
}`,Wf=`uniform float size;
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
}`,Xf=`uniform vec3 diffuse;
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
}`,Qf=`#include <common>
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
}`,Yf=`uniform vec3 color;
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
}`,Jf=`uniform float rotation;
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
}`,qf=`uniform vec3 diffuse;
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
}`,KA={alphahash_fragment:mu,alphahash_pars_fragment:gu,alphamap_fragment:_u,alphamap_pars_fragment:xu,alphatest_fragment:yu,alphatest_pars_fragment:vu,aomap_fragment:Mu,aomap_pars_fragment:Su,batching_pars_vertex:bu,batching_vertex:Eu,begin_vertex:Tu,beginnormal_vertex:wu,bsdfs:Ru,iridescence_fragment:Cu,bumpmap_pars_fragment:Iu,clipping_planes_fragment:Pu,clipping_planes_pars_fragment:Uu,clipping_planes_pars_vertex:Lu,clipping_planes_vertex:Du,color_fragment:Nu,color_pars_fragment:Fu,color_pars_vertex:Bu,color_vertex:Ou,common:zu,defaultnormal_vertex:Vu,displacementmap_pars_vertex:ku,displacementmap_vertex:Gu,emissivemap_fragment:Hu,emissivemap_pars_fragment:Wu,colorspace_fragment:Xu,colorspace_pars_fragment:Qu,envmap_fragment:Yu,envmap_common_pars_fragment:Ju,envmap_pars_fragment:qu,envmap_pars_vertex:Zu,envmap_physical_pars_fragment:ad,envmap_vertex:Ku,fog_vertex:$u,fog_pars_vertex:ju,fog_fragment:Ad,fog_pars_fragment:td,gradientmap_pars_fragment:ed,lightmap_pars_fragment:nd,lights_lambert_fragment:id,lights_lambert_pars_fragment:sd,lights_pars_begin:rd,lights_toon_fragment:od,lights_toon_pars_fragment:ld,lights_phong_fragment:cd,lights_phong_pars_fragment:hd,lights_physical_fragment:ud,lights_physical_pars_fragment:dd,lights_fragment_begin:fd,lights_fragment_maps:pd,lights_fragment_end:md,lightprobes_pars_fragment:gd,logdepthbuf_fragment:_d,logdepthbuf_pars_fragment:xd,logdepthbuf_pars_vertex:yd,logdepthbuf_vertex:vd,map_fragment:Md,map_pars_fragment:Sd,map_particle_fragment:bd,map_particle_pars_fragment:Ed,metalnessmap_fragment:Td,metalnessmap_pars_fragment:wd,morphinstance_vertex:Rd,morphcolor_vertex:Cd,morphnormal_vertex:Id,morphtarget_pars_vertex:Pd,morphtarget_vertex:Ud,normal_fragment_begin:Ld,normal_fragment_maps:Dd,normal_pars_fragment:Nd,normal_pars_vertex:Fd,normal_vertex:Bd,normalmap_pars_fragment:Od,clearcoat_normal_fragment_begin:zd,clearcoat_normal_fragment_maps:Vd,clearcoat_pars_fragment:kd,iridescence_pars_fragment:Gd,opaque_fragment:Hd,packing:Wd,premultiplied_alpha_fragment:Xd,project_vertex:Qd,dithering_fragment:Yd,dithering_pars_fragment:Jd,roughnessmap_fragment:qd,roughnessmap_pars_fragment:Zd,shadowmap_pars_fragment:Kd,shadowmap_pars_vertex:$d,shadowmap_vertex:jd,shadowmask_pars_fragment:Af,skinbase_vertex:tf,skinning_pars_vertex:ef,skinning_vertex:nf,skinnormal_vertex:sf,specularmap_fragment:rf,specularmap_pars_fragment:af,tonemapping_fragment:of,tonemapping_pars_fragment:lf,transmission_fragment:cf,transmission_pars_fragment:hf,uv_pars_fragment:uf,uv_pars_vertex:df,uv_vertex:ff,worldpos_vertex:pf,background_vert:mf,background_frag:gf,backgroundCube_vert:_f,backgroundCube_frag:xf,cube_vert:yf,cube_frag:vf,depth_vert:Mf,depth_frag:Sf,distance_vert:bf,distance_frag:Ef,equirect_vert:Tf,equirect_frag:wf,linedashed_vert:Rf,linedashed_frag:Cf,meshbasic_vert:If,meshbasic_frag:Pf,meshlambert_vert:Uf,meshlambert_frag:Lf,meshmatcap_vert:Df,meshmatcap_frag:Nf,meshnormal_vert:Ff,meshnormal_frag:Bf,meshphong_vert:Of,meshphong_frag:zf,meshphysical_vert:Vf,meshphysical_frag:kf,meshtoon_vert:Gf,meshtoon_frag:Hf,points_vert:Wf,points_frag:Xf,shadow_vert:Qf,shadow_frag:Yf,sprite_vert:Jf,sprite_frag:qf},rs=class extends jt{constructor(A=1,t={}){super(A,A,t),this.isWebGLCubeRenderTarget=!0;let e={width:A,height:A,depth:1},i=[e,e,e,e,e,e];this.texture=new Ci(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(A,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let e={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new jn(5,5,5),s=new Ie({name:"CubemapFromEquirect",uniforms:In(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Jt,blending:Tn});s.uniforms.tEquirect.value=t;let r=new Yt(i,s),a=t.minFilter;return t.minFilter===Rn&&(t.minFilter=Xt),new ii(1,10,this).update(A,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(A,t=!0,e=!0,i=!0){let s=A.getRenderTarget();for(let r=0;r<6;r++)A.setRenderTarget(this,r),A.clear(t,e,i);A.setRenderTarget(s)}},ha=class{constructor(A,t){this._renderer=A,this._name=t,this._cubeCamera=new ii(1,10,null),this._boxMesh=new Yt(new jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(A,t){let e;return A.mapping===Je||A.mapping===hn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ec(this._name)),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bc(this._name)),e=this._equirectMaterial),e.uniforms.envMap.value=A,this.render(t,0,e),t}render(A,t,e){let i=this._boxMesh,s=this._cubeCamera;i.material=e,s.renderTarget=A,s.activeMipmapLevel=t;let r=A.width>>t;A.viewport.set(0,0,r,r),s.update(this._renderer,i),A.viewport.set(0,0,A.width,A.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ec(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(A){this._boxMesh.material=A,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ua(n,A,t){return new rs(n,{minFilter:Rn,generateMipmaps:A,type:fe,colorSpace:yi,depthBuffer:t})}function ci(n,A,t){return new Ie({name:n,uniforms:A,vertexShader:KA.cube_vert,fragmentShader:t,side:Jt,blending:Tn,depthTest:!1,depthWrite:!1})}function bc(n){return ci(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ec(n){return ci(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zf=256,Tc=256,Kf=512,Ho=class{constructor(A){this._cubeMapGenerator=new ha(A,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(A,t,e=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(oa(6/s),16),Zf),a=Math.min(2*r,Tc),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),.25*l);e!==null&&e.width!==r&&(e.dispose(),e=null),e===null&&(e=ua(r,!1,!1),e.texture.minFilter=Xt);let u=this._getSourceTarget(A);this._blurMaterial===null&&(this._blurMaterial=$f());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(u.width/a),h.sourceSize.value=a,h.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(e,0,this._blurMaterial),e}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(A){let t=A.image,i=A.mapping===Je||A.mapping===hn?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(oa(i),Tc),Kf);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ua(s,!0,!1)),this._cubeMapGenerator.fromTexture(A,this._sourceTarget),this._sourceTarget}};function $f(){return ci("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var EA={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new YA},alphaMap:{value:null},alphaMapTransform:{value:new YA},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new YA}},envmap:{envMap:{value:null},envMapRotation:{value:new YA},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new YA}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new YA}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new YA},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new YA},normalScale:{value:new pA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new YA},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new YA}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new YA}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new YA}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new YA},alphaTest:{value:0},uvTransform:{value:new YA}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new pA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new YA},alphaMap:{value:null},alphaMapTransform:{value:new YA},alphaTest:{value:0}}},De={basic:{uniforms:kt([EA.common,EA.specularmap,EA.envmap,EA.aomap,EA.lightmap,EA.fog]),vertexShader:KA.meshbasic_vert,fragmentShader:KA.meshbasic_frag},lambert:{uniforms:kt([EA.common,EA.specularmap,EA.envmap,EA.aomap,EA.lightmap,EA.emissivemap,EA.bumpmap,EA.normalmap,EA.displacementmap,EA.fog,EA.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:KA.meshlambert_vert,fragmentShader:KA.meshlambert_frag},phong:{uniforms:kt([EA.common,EA.specularmap,EA.envmap,EA.aomap,EA.lightmap,EA.emissivemap,EA.bumpmap,EA.normalmap,EA.displacementmap,EA.fog,EA.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:KA.meshphong_vert,fragmentShader:KA.meshphong_frag},standard:{uniforms:kt([EA.common,EA.envmap,EA.aomap,EA.lightmap,EA.emissivemap,EA.bumpmap,EA.normalmap,EA.displacementmap,EA.roughnessmap,EA.metalnessmap,EA.fog,EA.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:KA.meshphysical_vert,fragmentShader:KA.meshphysical_frag},toon:{uniforms:kt([EA.common,EA.aomap,EA.lightmap,EA.emissivemap,EA.bumpmap,EA.normalmap,EA.displacementmap,EA.gradientmap,EA.fog,EA.lights,{emissive:{value:new tt(0)}}]),vertexShader:KA.meshtoon_vert,fragmentShader:KA.meshtoon_frag},matcap:{uniforms:kt([EA.common,EA.bumpmap,EA.normalmap,EA.displacementmap,EA.fog,{matcap:{value:null}}]),vertexShader:KA.meshmatcap_vert,fragmentShader:KA.meshmatcap_frag},points:{uniforms:kt([EA.points,EA.fog]),vertexShader:KA.points_vert,fragmentShader:KA.points_frag},dashed:{uniforms:kt([EA.common,EA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:KA.linedashed_vert,fragmentShader:KA.linedashed_frag},depth:{uniforms:kt([EA.common,EA.displacementmap]),vertexShader:KA.depth_vert,fragmentShader:KA.depth_frag},normal:{uniforms:kt([EA.common,EA.bumpmap,EA.normalmap,EA.displacementmap,{opacity:{value:1}}]),vertexShader:KA.meshnormal_vert,fragmentShader:KA.meshnormal_frag},sprite:{uniforms:kt([EA.sprite,EA.fog]),vertexShader:KA.sprite_vert,fragmentShader:KA.sprite_frag},background:{uniforms:{uvTransform:{value:new YA},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:KA.background_vert,fragmentShader:KA.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new YA}},vertexShader:KA.backgroundCube_vert,fragmentShader:KA.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:KA.cube_vert,fragmentShader:KA.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:KA.equirect_vert,fragmentShader:KA.equirect_frag},distance:{uniforms:kt([EA.common,EA.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:KA.distance_vert,fragmentShader:KA.distance_frag},shadow:{uniforms:kt([EA.lights,EA.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:KA.shadow_vert,fragmentShader:KA.shadow_frag}};De.physical={uniforms:kt([De.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new YA},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new YA},clearcoatNormalScale:{value:new pA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new YA},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new YA},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new YA},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new YA},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new YA},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new YA},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new YA},transmissionSamplerSize:{value:new pA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new YA},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new YA},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new YA},anisotropyVector:{value:new pA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new YA}}]),vertexShader:KA.meshphysical_vert,fragmentShader:KA.meshphysical_frag};var la={r:0,b:0,g:0},jf=new mt,Qc=new YA;Qc.set(-1,0,0,0,1,0,0,0,1);function Ap(n,A,t,e,i,s){let r=new tt(0),a=i===!0?0:1,o,l,c=null,u=0,h=null,d=new WeakMap,g=null;function y(C){let S=C.isScene===!0?C.background:null;if(S&&S.isTexture){let f=S.mapping;(f===Je||f===hn||f===Zi||f===Ki)&&C.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(C):S=A.get(S)}return S}function p(C){let S=C.background,f=d.get(C);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},d.set(C,f));let v=C.backgroundBlurriness;if(f.texture!==S||f.version!==S.pmremVersion||f.blurriness!==v){let z=S.image;if(!(z&&(S.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;g===null&&(g=new Ho(n)),f.renderTarget=g.fromTexture(S,v,f.renderTarget),f.texture!==S&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),S.addEventListener("dispose",f.onTextureDispose),f.texture=S),f.version=S.pmremVersion,f.blurriness=v}return f.renderTarget.texture}function m(C){let S=!1,f=y(C);f===null?T(r,a):f&&f.isColor&&(T(f,1),S=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function E(C,S){let f=y(S);f&&f.isCubeTexture?(l===void 0&&(l=new Yt(new jn(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:In(De.backgroundCube.uniforms),vertexShader:De.backgroundCube.vertexShader,fragmentShader:De.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,z,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),e.update(l)),l.material.uniforms.envMap.value=f,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(jf.makeRotationFromEuler(S.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qc),l.material.toneMapped=st.getTransfer(f.colorSpace)!==ct,(c!==f||u!==f.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,c=f,u=f.version,h=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new Yt(new rn(2,2),new Ie({name:"BackgroundMaterial",uniforms:In(De.background.uniforms),vertexShader:De.background.vertexShader,fragmentShader:De.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),e.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.toneMapped=st.getTransfer(f.colorSpace)!==ct,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),(c!==f||u!==f.version||h!==n.toneMapping)&&(o.material.needsUpdate=!0,c=f,u=f.version,h=n.toneMapping),o.layers.enableAll(),C.unshift(o,o.geometry,o.material,0,0,null))}function T(C,S){C.getRGB(la,Uo(n)),t.buffers.color.setClear(la.r,la.g,la.b,S,s)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return r},setClearColor:function(C,S=1){r.set(C),a=S,T(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,T(r,a)},render:m,addToRenderList:E,dispose:b}}function tp(n,A){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),e={},i=h(null),s=i,r=!1;function a(D,Y,L,G,X){let eA=!1,H=u(D,G,L,Y);s!==H&&(s=H,l(s.object)),eA=d(D,G,L,X),eA&&g(D,G,L,X),X!==null&&A.update(X,n.ELEMENT_ARRAY_BUFFER),(eA||r)&&(r=!1,b(D,Y,L,G),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,A.get(X).buffer))}function o(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function c(D){return n.deleteVertexArray(D)}function u(D,Y,L,G){let X=G.wireframe===!0,eA=e[Y.id];eA===void 0&&(eA={},e[Y.id]=eA);let H=D.isInstancedMesh===!0?D.id:0,iA=eA[H];iA===void 0&&(iA={},eA[H]=iA);let J=iA[L.id];J===void 0&&(J={},iA[L.id]=J);let sA=J[X];return sA===void 0&&(sA=h(o()),J[X]=sA),sA}function h(D){let Y=[],L=[],G=[];for(let X=0;X<t;X++)Y[X]=0,L[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:L,attributeDivisors:G,object:D,attributes:{},index:null}}function d(D,Y,L,G){let X=s.attributes,eA=Y.attributes,H=0,iA=L.getAttributes();for(let J in iA)if(iA[J].location>=0){let mA=X[J],bA=eA[J];if(bA===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(bA=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(bA=D.instanceColor)),mA===void 0||mA.attribute!==bA||bA&&mA.data!==bA.data)return!0;H++}return s.attributesNum!==H||s.index!==G}function g(D,Y,L,G){let X={},eA=Y.attributes,H=0,iA=L.getAttributes();for(let J in iA)if(iA[J].location>=0){let mA=eA[J];mA===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(mA=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(mA=D.instanceColor));let bA={};bA.attribute=mA,mA&&mA.data&&(bA.data=mA.data),X[J]=bA,H++}s.attributes=X,s.attributesNum=H,s.index=G}function y(){let D=s.newAttributes;for(let Y=0,L=D.length;Y<L;Y++)D[Y]=0}function p(D){m(D,0)}function m(D,Y){let L=s.newAttributes,G=s.enabledAttributes,X=s.attributeDivisors;L[D]=1,G[D]===0&&(n.enableVertexAttribArray(D),G[D]=1),X[D]!==Y&&(n.vertexAttribDivisor(D,Y),X[D]=Y)}function E(){let D=s.newAttributes,Y=s.enabledAttributes;for(let L=0,G=Y.length;L<G;L++)Y[L]!==D[L]&&(n.disableVertexAttribArray(L),Y[L]=0)}function T(D,Y,L,G,X,eA,H){H===!0?n.vertexAttribIPointer(D,Y,L,X,eA):n.vertexAttribPointer(D,Y,L,G,X,eA)}function b(D,Y,L,G){y();let X=G.attributes,eA=L.getAttributes(),H=Y.defaultAttributeValues;for(let iA in eA){let J=eA[iA];if(J.location>=0){let sA=X[iA];if(sA===void 0&&(iA==="instanceMatrix"&&D.instanceMatrix&&(sA=D.instanceMatrix),iA==="instanceColor"&&D.instanceColor&&(sA=D.instanceColor)),sA!==void 0){let mA=sA.normalized,bA=sA.itemSize,IA=A.get(sA);if(IA===void 0)continue;let O=IA.buffer,_A=IA.type,TA=IA.bytesPerElement,NA=_A===n.INT||_A===n.UNSIGNED_INT||sA.gpuType===Er;if(sA.isInterleavedBufferAttribute){let xA=sA.data,BA=xA.isInterleavedBuffer===!0?xA.stride:xA.itemSize,ut=sA.offset;if(xA.isInstancedInterleavedBuffer||xA.isInstancedBufferAttribute){for(let OA=0;OA<J.locationSize;OA++)m(J.location+OA,xA.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=xA.meshPerAttribute*xA.count)}else for(let OA=0;OA<J.locationSize;OA++)p(J.location+OA);n.bindBuffer(n.ARRAY_BUFFER,O);for(let OA=0;OA<J.locationSize;OA++)T(J.location+OA,bA/J.locationSize,_A,mA,BA*TA,(ut+bA/J.locationSize*OA)*TA,NA)}else{if(sA.isInstancedBufferAttribute){for(let xA=0;xA<J.locationSize;xA++)m(J.location+xA,sA.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=sA.meshPerAttribute*sA.count)}else for(let xA=0;xA<J.locationSize;xA++)p(J.location+xA);n.bindBuffer(n.ARRAY_BUFFER,O);for(let xA=0;xA<J.locationSize;xA++)T(J.location+xA,bA/J.locationSize,_A,mA,bA*TA,bA/J.locationSize*xA*TA,NA)}}else if(H!==void 0){let mA=H[iA];if(mA!==void 0)switch(mA.length){case 2:n.vertexAttrib2fv(J.location,mA);break;case 3:n.vertexAttrib3fv(J.location,mA);break;case 4:n.vertexAttrib4fv(J.location,mA);break;default:n.vertexAttrib1fv(J.location,mA)}}}}E()}function C(){z();for(let D in e){let Y=e[D];for(let L in Y){let G=Y[L];for(let X in G){let eA=G[X];for(let H in eA)c(eA[H].object),delete eA[H];delete G[X]}}delete e[D]}}function S(D){if(e[D.id]===void 0)return;let Y=e[D.id];for(let L in Y){let G=Y[L];for(let X in G){let eA=G[X];for(let H in eA)c(eA[H].object),delete eA[H];delete G[X]}}delete e[D.id]}function f(D){for(let Y in e){let L=e[Y];for(let G in L){let X=L[G];if(X[D.id]===void 0)continue;let eA=X[D.id];for(let H in eA)c(eA[H].object),delete eA[H];delete X[D.id]}}}function v(D){for(let Y in e){let L=e[Y],G=D.isInstancedMesh===!0?D.id:0,X=L[G];if(X!==void 0){for(let eA in X){let H=X[eA];for(let iA in H)c(H[iA].object),delete H[iA];delete X[eA]}delete L[G],Object.keys(L).length===0&&delete e[Y]}}}function z(){P(),r=!0,s!==i&&(s=i,l(s.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:z,resetDefaultState:P,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:p,disableUnusedAttributes:E}}function ep(n,A,t){let e;function i(o){e=o}function s(o,l){n.drawArrays(e,o,l),t.update(l,e,1)}function r(o,l,c){c!==0&&(n.drawArraysInstanced(e,o,l,c),t.update(l,e,c))}function a(o,l,c){if(c===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(e,o,0,l,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,e,1)}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a}function np(n,A,t,e){let i;function s(){if(i!==void 0)return i;if(A.has("EXT_texture_filter_anisotropic")===!0){let f=A.get("EXT_texture_filter_anisotropic");i=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(f){return!(f!==pe&&e.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(f){let v=f===fe&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(f!==Zt&&f!==re&&!v&&e.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=o(l);c!==l&&(WA("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.reversedDepthBuffer===!0&&A.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&WA("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&WA("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:b,maxSamples:C,samples:S}}function ip(n){let A=this,t=null,e=0,i=!1,s=!1,r=new ue,a=new YA,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||e!==0||i;return i=h,e=u.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,d){let g=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!i||g===null||g.length===0||s&&!p)s?c(null):l();else{let E=s?0:e,T=E*4,b=m.clippingState||null;o.value=b,b=c(g,h,T,d);for(let C=0;C!==T;++C)b[C]=t[C];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=e>0),A.numPlanes=e,A.numIntersection=0}function c(u,h,d,g){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=o.value,g!==!0||p===null){let m=d+y*4,E=h.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,b=d;T!==y;++T,b+=4)r.copy(u[T]).applyMatrix4(E,a),r.normal.toArray(p,b),p[b+3]=r.constant}o.value=p,o.needsUpdate=!0}return A.numPlanes=y,A.numIntersection=0,p}}var wc=256,sp=3,rp=20,Yc=256,Jc=16,ap=3,op=new B,lp=new tt,da=class n{constructor(A){this._renderer=A,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ha(A,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(A,t=0,e=.1,i=100,s={}){let{size:r=256,position:a=op}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,h=o.autoClearColor,d=o.autoClearDepth,g=o.autoClearStencil,y=A.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,y===null&&(A.background=o.getClearColor(lp));let p=new ii(e,i,c);return p.position.copy(a),p.update(o,A),o.autoClear=u,o.autoClearColor=h,o.autoClearDepth=d,o.autoClearStencil=g,A.background=y,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(A,t=null){return this._fromTexture(A,t)}fromCubemap(A,t=null){return this._fromTexture(A,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(A,t){return t>0?1-Math.sqrt(1-A/t):0}_setSize(A){this._cubeSize=Math.max(wc,oa(A))}_fromTexture(A,t){A.mapping===Je||A.mapping===hn?this._setSize(A.image.length===0?wc:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4);let e=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(A,this._getSourceTarget()),this._applyPMREM(e),e}_allocateTarget(){let A=this._cubeSize,t=ua(A,!1,!1),e=Math.log2(A)-sp;for(let i=0;i<=e;i++)t.texture.mipmaps.push({width:A>>i,height:A>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(A=!1){let t=this._cubeSize,e=this._sourceTarget;return(e===null||e.width!==t||A&&e.depthBuffer===!1)&&(e!==null&&e.dispose(),this._sourceTarget=ua(t,!0,A)),this._sourceTarget}_applyPMREM(A){this._ggxMaterial===null&&(this._ggxMaterial=cp(),this._integrationMaterial=hp());let t=this._cubeSize,e=A.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Jc);for(let r=0;r<=e;r++){let a=n.lodToRoughness(r,e);if(r>e-ap)s.roughness.value=a,this._cubeMapGenerator.render(A,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(Yc*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(A,r,this._ggxMaterial)}}}_blur(A,t){this._blurMaterial===null&&(this._blurMaterial=up());let e=this._blurMaterial,i=e.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(A,0,e),i.envMap.value=A.texture,this._cubeMapGenerator.render(s,0,e)}};function cp(){return ci("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yc}u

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
	`)}function hp(){return ci("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jc}},`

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
	`)}function up(){return ci("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rp}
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
	`)}function dp(n){let A=new WeakMap,t=new WeakMap,e=null;function i(h,d=!1){return h==null?null:d?r(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Zi||d===Ki)if(A.has(h)){let g=A.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let y=new rs(g.height);return y.fromEquirectangularTexture(n,h),A.set(h,y),h.addEventListener("dispose",l),a(y.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,g=d===Zi||d===Ki,y=d===Je||d===hn;if(g||y){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return e===null&&(e=new da(n)),p=g?e.fromEquirectangular(h,p):e.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let E=h.image;return g&&E&&E.height>0||y&&E&&o(E)?(e===null&&(e=new da(n)),p=g?e.fromEquirectangular(h):e.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",c),p.texture):null}}}return h}function a(h,d){return d===Zi?h.mapping=Je:d===Ki&&(h.mapping=hn),h}function o(h){let d=0,g=6;for(let y=0;y<g;y++)h[y]!==void 0&&d++;return d===g}function l(h){let d=h.target;d.removeEventListener("dispose",l);let g=A.get(d);g!==void 0&&(A.delete(d),g.dispose())}function c(h){let d=h.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){A=new WeakMap,t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:u}}function fp(n){let A={};function t(e){if(A[e]!==void 0)return A[e];let i=n.getExtension(e);return A[e]=i,i}return{has:function(e){return t(e)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(e){let i=t(e);return i===null&&be("WebGLRenderer: "+e+" extension not supported."),i}}}function pp(n,A,t,e){let i={},s=new WeakMap,r=new FinalizationRegistry(g=>delete i[g]);function a(g){o(g.target)}function o(g){g.index!==null&&A.remove(g.index);for(let p in g.attributes)A.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete i[g.id],r.unregister(g);let y=s.get(g);y&&(A.remove(y),s.delete(g)),e.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,y){return i[y.id]!==void 0||(y.addEventListener("dispose",a),i[y.id]=new WeakRef(y),r.register(y,y.id,y),t.memory.geometries++),y}function c(g){let y=g.attributes;for(let p in y)A.update(y[p],n.ARRAY_BUFFER)}function u(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let E=y!==null?y.count:p.count-1,T=p.count>=65535?wi:Ti,b=new T(Math.ceil(E/3)*6,1),C=b.array;if(y!==null){let f=y.array;m=y.version;for(let v=0,z=0;v<E;v+=3){let P=f[v+0],D=f[v+1],Y=f[v+2];C[z++]=P,C[z++]=D,C[z++]=D,C[z++]=Y,C[z++]=Y,C[z++]=P}}else{m=p.version;for(let f=0,v=0;f<E;f+=3){let z=f+0,P=f+1,D=f+2;C[v++]=z,C[v++]=P,C[v++]=P,C[v++]=D,C[v++]=D,C[v++]=z}}b.version=m;let S=s.get(g);S&&A.remove(S),s.set(g,b)}function h(g){let y=s.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&u(g)}else u(g);return s.get(g)}function d(){for(let g in i){let y=i[g].deref();y!==void 0&&o(y)}}return{get:l,update:c,getWireframeAttribute:h,dispose:d}}function mp(n,A,t){let e;function i(u){e=u}let s,r;function a(u){s=u.type,r=u.bytesPerElement}function o(u,h){n.drawElements(e,h,s,u*r),t.update(h,e,1)}function l(u,h,d){d!==0&&(n.drawElementsInstanced(e,h,s,u*r,d),t.update(h,e,d))}function c(u,h,d){if(d===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(e,h,0,s,u,0,d);let y=0;for(let p=0;p<d;p++)y+=h[p];t.update(y,e,1)}this.setMode=i,this.setIndex=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function gp(n){let A={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function e(s,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:GA("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:A,render:t,programs:null,autoReset:!0,reset:i,update:e}}function _p(n,A,t){let e=new WeakMap,i=new gt;function s(r,a,o){let l=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,h=e.get(a);if(h===void 0||h.count!==u){let z=function(){f.dispose(),e.delete(a),a.removeEventListener("dispose",z)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],T=0;d===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let b=a.attributes.position.count*T,C=1;b>A.maxTextureSize&&(C=Math.ceil(b/A.maxTextureSize),b=A.maxTextureSize);let S=new Float32Array(b*C*4*u),f=new Si(S,b,C,u);f.type=re,f.needsUpdate=!0;let v=T*4;for(let P=0;P<u;P++){let D=p[P],Y=m[P],L=E[P],G=b*C*4*P;for(let X=0;X<D.count;X++){let eA=X*v;d===!0&&(i.fromBufferAttribute(D,X),S[G+eA+0]=i.x,S[G+eA+1]=i.y,S[G+eA+2]=i.z,S[G+eA+3]=0),g===!0&&(i.fromBufferAttribute(Y,X),S[G+eA+4]=i.x,S[G+eA+5]=i.y,S[G+eA+6]=i.z,S[G+eA+7]=0),y===!0&&(i.fromBufferAttribute(L,X),S[G+eA+8]=i.x,S[G+eA+9]=i.y,S[G+eA+10]=i.z,S[G+eA+11]=L.itemSize===4?i.w:1)}}h={count:u,texture:f,size:new pA(b,C)},e.set(a,h),a.addEventListener("dispose",z)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let g=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",g),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function xp(n,A,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=A.get(l,u);if(s.get(h)!==c&&(A.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var yp={[oo]:"LINEAR_TONE_MAPPING",[lo]:"REINHARD_TONE_MAPPING",[co]:"CINEON_TONE_MAPPING",[ho]:"ACES_FILMIC_TONE_MAPPING",[fo]:"AGX_TONE_MAPPING",[po]:"NEUTRAL_TONE_MAPPING",[uo]:"CUSTOM_TONE_MAPPING"};function vp(n,A,t,e,i,s){let r=new jt(A,t,{type:n,depthBuffer:i,stencilBuffer:s,samples:e?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,o=null,l=null,c=new Ce;c.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let u=new ar({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Yt(c,u),d=new Yi(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,E=null,T=[],b=!1,C=performance.now();this.setSize=function(S,f){r.setSize(S,f),a!==null&&a.setSize(S,f),o!==null&&o.setSize(S,f);for(let v=0;v<T.length;v++){let z=T[v];z.setSize&&z.setSize(S,f)}},this.setEffects=function(S){T=S,b=T.length>0&&T[0].isRenderPass===!0;let f=r.width,v=r.height;T.length>0&&a===null&&(a=new jt(f,v,{type:fe,depthBuffer:!1,stencilBuffer:!1}),o=new jt(f,v,{type:fe,depthBuffer:!1,stencilBuffer:!1}));let z=i===!0&&T.some(P=>P.needsDepthTexture===!0);z!==(r.depthTexture!==null)&&(z===!0&&l===null&&(l=new Ye(f,v),s===!0&&(l.format=Ue,l.type=Cn)),r.dispose(),r.depthTexture=z?l:null,r.resolveDepthBuffer=z,r.storeMultisampledDepthBuffer=z);for(let P=0;P<T.length;P++){let D=T[P];D.setSize&&D.setSize(f,v),z&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(S,f){if(p||S.toneMapping===Pe&&T.length===0)return!1;if(E=f,f!==null){let v=f.width,z=f.height;(r.width!==v||r.height!==z)&&this.setSize(v,z)}return b===!1&&S.setRenderTarget(r),m=S.toneMapping,S.toneMapping=Pe,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=m,p=!0;let f=performance.now(),v=(f-C)/1e3;C=f;let z=r,P=a;for(let D=0;D<T.length;D++){let Y=T[D];Y.enabled!==!1&&(Y.render(S,P,z,v),Y.needsSwap!==!1&&(z=P,P=P===a?o:a))}if(g!==S.outputColorSpace||y!==S.toneMapping){g=S.outputColorSpace,y=S.toneMapping,u.defines={},st.getTransfer(g)===ct&&(u.defines.SRGB_TRANSFER="");let D=yp[y];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=z.texture,S.setRenderTarget(E),S.render(h,d),E=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var qc=new Qt,Zc=new Ye(1,1),Kc=new Pi(1),$c=new Si,jc=new $s,Ah=new Ci,Rc=[],Cc=[],Ic=new Float32Array(16),Pc=new Float32Array(9),Uc=new Float32Array(4);function hi(n,A,t){let e=n[0];if(e<=0||e>0)return n;let i=A*t,s=Rc[i];if(s===void 0&&(s=new Float32Array(i),Rc[i]=s),A!==0){e.toArray(s,0);for(let r=1,a=0;r!==A;++r)a+=t,n[r].toArray(s,a)}return s}function Ut(n,A){if(n.length!==A.length)return!1;for(let t=0,e=n.length;t<e;t++)if(n[t]!==A[t])return!1;return!0}function Lt(n,A){for(let t=0,e=A.length;t<e;t++)n[t]=A[t]}function pa(n,A){let t=Cc[A];t===void 0&&(t=new Int32Array(A),Cc[A]=t);for(let e=0;e!==A;++e)t[e]=n.allocateTextureUnit();return t}function Mp(n,A){let t=this.cache;t[0]!==A&&(n.uniform1f(this.addr,A),t[0]=A)}function Sp(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(n.uniform2f(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if(Ut(t,A))return;n.uniform2fv(this.addr,A),Lt(t,A)}}function bp(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(n.uniform3f(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else if(A.r!==void 0)(t[0]!==A.r||t[1]!==A.g||t[2]!==A.b)&&(n.uniform3f(this.addr,A.r,A.g,A.b),t[0]=A.r,t[1]=A.g,t[2]=A.b);else{if(Ut(t,A))return;n.uniform3fv(this.addr,A),Lt(t,A)}}function Ep(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(n.uniform4f(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if(Ut(t,A))return;n.uniform4fv(this.addr,A),Lt(t,A)}}function Tp(n,A){let t=this.cache,e=A.elements;if(e===void 0){if(Ut(t,A))return;n.uniformMatrix2fv(this.addr,!1,A),Lt(t,A)}else{if(Ut(t,e))return;Uc.set(e),n.uniformMatrix2fv(this.addr,!1,Uc),Lt(t,e)}}function wp(n,A){let t=this.cache,e=A.elements;if(e===void 0){if(Ut(t,A))return;n.uniformMatrix3fv(this.addr,!1,A),Lt(t,A)}else{if(Ut(t,e))return;Pc.set(e),n.uniformMatrix3fv(this.addr,!1,Pc),Lt(t,e)}}function Rp(n,A){let t=this.cache,e=A.elements;if(e===void 0){if(Ut(t,A))return;n.uniformMatrix4fv(this.addr,!1,A),Lt(t,A)}else{if(Ut(t,e))return;Ic.set(e),n.uniformMatrix4fv(this.addr,!1,Ic),Lt(t,e)}}function Cp(n,A){let t=this.cache;A=Number(A),t[0]!==A&&(n.uniform1i(this.addr,A),t[0]=A)}function Ip(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(n.uniform2i(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if(Ut(t,A))return;n.uniform2iv(this.addr,A),Lt(t,A)}}function Pp(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(n.uniform3i(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else{if(Ut(t,A))return;n.uniform3iv(this.addr,A),Lt(t,A)}}function Up(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(n.uniform4i(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if(Ut(t,A))return;n.uniform4iv(this.addr,A),Lt(t,A)}}function Lp(n,A){let t=this.cache;t[0]!==A&&(n.uniform1ui(this.addr,A),t[0]=A)}function Dp(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(n.uniform2ui(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if(Ut(t,A))return;n.uniform2uiv(this.addr,A),Lt(t,A)}}function Np(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(n.uniform3ui(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else{if(Ut(t,A))return;n.uniform3uiv(this.addr,A),Lt(t,A)}}function Fp(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(n.uniform4ui(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if(Ut(t,A))return;n.uniform4uiv(this.addr,A),Lt(t,A)}}function ma(n){return n.version===0&&(n.compareFunction=wo,n.needsUpdate=!0),n}function Bp(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?s=ma(Zc):s=qc,t.setTexture2D(A||s,i)}function Op(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i),t.setTexture3D(A||jc,i)}function zp(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=ma(Kc):s=Ah,t.setTextureCube(A||s,i)}function Vp(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i),t.setTexture2DArray(A||$c,i)}function kp(n){switch(n){case 5126:return Mp;case 35664:return Sp;case 35665:return bp;case 35666:return Ep;case 35674:return Tp;case 35675:return wp;case 35676:return Rp;case 5124:case 35670:return Cp;case 35667:case 35671:return Ip;case 35668:case 35672:return Pp;case 35669:case 35673:return Up;case 5125:return Lp;case 36294:return Dp;case 36295:return Np;case 36296:return Fp;case 35678:case 36198:case 36298:case 36306:case 35682:return Bp;case 35679:case 36299:case 36307:return Op;case 35680:case 36300:case 36308:case 36293:return zp;case 36289:case 36303:case 36311:case 36292:return Vp}}function Gp(n,A){n.uniform1fv(this.addr,A)}function Hp(n,A){let t=hi(A,this.size,2);n.uniform2fv(this.addr,t)}function Wp(n,A){let t=hi(A,this.size,3);n.uniform3fv(this.addr,t)}function Xp(n,A){let t=hi(A,this.size,4);n.uniform4fv(this.addr,t)}function Qp(n,A){let t=hi(A,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Yp(n,A){let t=hi(A,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Jp(n,A){let t=hi(A,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qp(n,A){n.uniform1iv(this.addr,A)}function Zp(n,A){n.uniform2iv(this.addr,A)}function Kp(n,A){n.uniform3iv(this.addr,A)}function $p(n,A){n.uniform4iv(this.addr,A)}function jp(n,A){n.uniform1uiv(this.addr,A)}function A1(n,A){n.uniform2uiv(this.addr,A)}function t1(n,A){n.uniform3uiv(this.addr,A)}function e1(n,A){n.uniform4uiv(this.addr,A)}function n1(n,A,t){let e=this.cache,i=A.length,s=pa(t,i);Ut(e,s)||(n.uniform1iv(this.addr,s),Lt(e,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=ma(Zc):r=qc;for(let a=0;a!==i;++a)t.setTexture2D(A[a]||r,s[a])}function i1(n,A,t){let e=this.cache,i=A.length,s=pa(t,i);Ut(e,s)||(n.uniform1iv(this.addr,s),Lt(e,s));for(let r=0;r!==i;++r)t.setTexture3D(A[r]||jc,s[r])}function s1(n,A,t){let e=this.cache,i=A.length,s=pa(t,i);Ut(e,s)||(n.uniform1iv(this.addr,s),Lt(e,s));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ma(Kc):r=Ah;for(let a=0;a!==i;++a)t.setTextureCube(A[a]||r,s[a])}function r1(n,A,t){let e=this.cache,i=A.length,s=pa(t,i);Ut(e,s)||(n.uniform1iv(this.addr,s),Lt(e,s));for(let r=0;r!==i;++r)t.setTexture2DArray(A[r]||$c,s[r])}function a1(n){switch(n){case 5126:return Gp;case 35664:return Hp;case 35665:return Wp;case 35666:return Xp;case 35674:return Qp;case 35675:return Yp;case 35676:return Jp;case 5124:case 35670:return qp;case 35667:case 35671:return Zp;case 35668:case 35672:return Kp;case 35669:case 35673:return $p;case 5125:return jp;case 36294:return A1;case 36295:return t1;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return r1}}var Wo=class{constructor(A,t,e){this.id=A,this.addr=e,this.cache=[],this.type=t.type,this.setValue=kp(t.type)}},Xo=class{constructor(A,t,e){this.id=A,this.addr=e,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a1(t.type)}},Qo=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,t,e){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(A,t[a.id],e)}}},ko=/(\w+)(\])?(\[|\.)?/g;function Lc(n,A){n.seq.push(A),n.map[A.id]=A}function o1(n,A,t){let e=n.name,i=e.length;for(ko.lastIndex=0;;){let s=ko.exec(e),r=ko.lastIndex,a=s[1],o=s[2]==="]",l=s[3];if(o&&(a=a|0),l===void 0||l==="["&&r+2===i){Lc(t,l===void 0?new Wo(a,n,A):new Xo(a,n,A));break}else{let u=t.map[a];u===void 0&&(u=new Qo(a),Lc(t,u)),t=u}}}var li=class{constructor(A,t){this.seq=[],this.map={};let e=A.getProgramParameter(t,A.ACTIVE_UNIFORMS);for(let r=0;r<e;++r){let a=A.getActiveUniform(t,r),o=A.getUniformLocation(t,a.name);o1(a,o,this)}let i=[],s=[];for(let r of this.seq)r.type===A.SAMPLER_2D_SHADOW||r.type===A.SAMPLER_CUBE_SHADOW||r.type===A.SAMPLER_2D_ARRAY_SHADOW?i.push(r):s.push(r);i.length>0&&(this.seq=i.concat(s))}setValue(A,t,e,i){let s=this.map[t];s!==void 0&&s.setValue(A,e,i)}setOptional(A,t,e){let i=t[e];i!==void 0&&this.setValue(A,e,i)}static upload(A,t,e,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=e[a.id];o.needsUpdate!==!1&&a.setValue(A,o.value,i)}}static seqWithValue(A,t){let e=[];for(let i=0,s=A.length;i!==s;++i){let r=A[i];r.id in t&&e.push(r)}return e}};function Dc(n,A,t){let e=n.createShader(A);return n.shaderSource(e,t),n.compileShader(e),e}var l1=37297,c1=0;function h1(n,A){let t=n.split(`
`),e=[],i=Math.max(A-6,0),s=Math.min(A+6,t.length);for(let r=i;r<s;r++){let a=r+1;e.push(`${a===A?">":" "} ${a}: ${t[r]}`)}return e.join(`
`)}var Nc=new YA;function u1(n){st._getMatrix(Nc,st.workingColorSpace,n);let A=`mat3( ${Nc.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case vi:return[A,"LinearTransferOETF"];case ct:return[A,"sRGBTransferOETF"];default:return WA("WebGLProgram: Unsupported color space: ",n),[A,"LinearTransferOETF"]}}function Fc(n,A,t){let e=n.getShaderParameter(A,n.COMPILE_STATUS),s=(n.getShaderInfoLog(A)||"").trim();if(e&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+h1(n.getShaderSource(A),a)}else return s}function d1(n,A){let t=u1(A);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var f1={[oo]:"Linear",[lo]:"Reinhard",[co]:"Cineon",[ho]:"ACESFilmic",[fo]:"AgX",[po]:"Neutral",[uo]:"Custom"};function p1(n,A){let t=f1[A];return t===void 0?(WA("WebGLProgram: Unsupported toneMapping:",A),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ca=new B;function m1(){st.getLuminanceCoefficients(ca);let n=ca.x.toFixed(4),A=ca.y.toFixed(4),t=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${A}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ss).join(`
`)}function _1(n){let A=[];for(let t in n){let e=n[t];e!==!1&&A.push("#define "+t+" "+e)}return A.join(`
`)}function x1(n,A){let t={},e=n.getProgramParameter(A,n.ACTIVE_ATTRIBUTES);for(let i=0;i<e;i++){let s=n.getActiveAttrib(A,i),r=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[r]={type:s.type,location:n.getAttribLocation(A,r),locationSize:a}}return t}function ss(n){return n!==""}function Bc(n,A){let t=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,A.numSunLights).replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,A.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,A.numLightProbeGrids)}function Oc(n,A){return n.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(n){return n.replace(y1,v1)}function v1(n,A){let t=KA[A];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+A+">");return Yo(t)}var M1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zc(n){return n.replace(M1,S1)}function S1(n,A,t,e){let i="";for(let s=parseInt(A);s<parseInt(t);s++)i+=e.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Vc(n){let A=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?A+=`
#define HIGH_PRECISION`:n.precision==="mediump"?A+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(A+=`
#define LOW_PRECISION`),A}var b1={[En]:"SHADOWMAP_TYPE_PCF",[si]:"SHADOWMAP_TYPE_VSM"};function E1(n){return b1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var T1={[hn]:"ENVMAP_MODE_REFRACTION"};function w1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":T1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R1={[Sr]:"ENVMAP_BLENDING_MULTIPLY",[Ac]:"ENVMAP_BLENDING_MIX",[tc]:"ENVMAP_BLENDING_ADD"};function C1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":R1[n.combine]||"ENVMAP_BLENDING_NONE"}function I1(n,A,t,e){let i=n.getContext(),s=t.defines,r=t.vertexShader,a=t.fragmentShader,o=E1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=w1(t),u=C1(t),h=g1(t),d=_1(s),g=i.createProgram(),y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ss).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ss).join(`
`),p.length>0&&(p+=`
`)):(y=[Vc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ss).join(`
`),p=[Vc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pe?"#define TONE_MAPPING":"",t.toneMapping!==Pe?KA.tonemapping_pars_fragment:"",t.toneMapping!==Pe?p1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",KA.colorspace_pars_fragment,d1("linearToOutputTexel",t.outputColorSpace),m1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ss).join(`
`)),r=Yo(r),r=Bc(r,t),r=Oc(r,t),a=Yo(a),a=Bc(a,t),a=Oc(a,t),r=zc(r),a=zc(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Ro?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ro?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=m+y+r,T=m+p+a,b=Dc(i,i.VERTEX_SHADER,E),C=Dc(i,i.FRAGMENT_SHADER,T);i.attachShader(g,b),i.attachShader(g,C),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function S(P){if(n.debug.checkShaderErrors){let D=i.getProgramInfoLog(g)||"",Y=i.getShaderInfoLog(b)||"",L=i.getShaderInfoLog(C)||"",G=D.trim(),X=Y.trim(),eA=L.trim(),H=!0,iA=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,g,b,C);else{let J=Fc(i,b,"vertex"),sA=Fc(i,C,"fragment");GA("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+J+`
`+sA)}else G!==""?WA("WebGLProgram: Program Info Log:",G):(X===""||eA==="")&&(iA=!1);iA&&(P.diagnostics={runnable:H,programLog:G,vertexShader:{log:X,prefix:y},fragmentShader:{log:eA,prefix:p}})}i.deleteShader(b),i.deleteShader(C),f=new li(i,g),v=x1(i,g)}let f;this.getUniforms=function(){return f===void 0&&S(this),f};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=i.getProgramParameter(g,l1)),z},this.destroy=function(){e.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c1++,this.cacheKey=A,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=C,this}var P1=0,Jo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A,t,e){let i=this._getShaderCacheForMaterial(A);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(e)===!1&&(i.add(e),e.usedTimes++),this}remove(A){let t=this.materialCache.get(A);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(A),this}getVertexShaderStage(A){return this._getShaderStage(A.vertexShader)}getFragmentShaderStage(A){return this._getShaderStage(A.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){let t=this.materialCache,e=t.get(A);return e===void 0&&(e=new Set,t.set(A,e)),e}_getShaderStage(A){let t=this.shaderCache,e=t.get(A);return e===void 0&&(e=new qo(A),t.set(A,e)),e}},qo=class{constructor(A){this.id=P1++,this.code=A,this.usedTimes=0}};function U1(n){return n===un||n===es||n===ns}function L1(n,A,t,e,i,s){let r=new Zn,a=new Jo,o=new Set,l=[],c=new Map,u=e.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(f){return o.add(f),f===0?"uv":`uv${f}`}function g(f,v,z,P,D,Y){let L=P.fog,G=D.geometry,X=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?P.environment:null,eA=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,H=A.get(f.envMap||X,eA),iA=h[f.type],J=e.precision;f.precision!==null&&(J=e.getMaxPrecision(f.precision),J!==f.precision&&WA("WebGLProgram.getParameters:",f.precision,"not supported, using",J,"instead."));let sA=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,mA=sA!==void 0?sA.length:0,bA=0;G.morphAttributes.position!==void 0&&(bA=1),G.morphAttributes.normal!==void 0&&(bA=2),G.morphAttributes.color!==void 0&&(bA=3);let IA,O,_A,TA;if(iA){let $=De[iA];IA=$.vertexShader,O=$.fragmentShader}else{IA=f.vertexShader,O=f.fragmentShader;let $=a.getVertexShaderStage(f),W=a.getFragmentShaderStage(f);a.update(f,$,W),_A=$.id,TA=W.id}let NA=n.getRenderTarget(),xA=n.state.buffers.depth.getReversed(),BA=D.isInstancedMesh===!0,ut=D.isBatchedMesh===!0,OA=!!f.map,JA=!!f.matcap,et=!!H,nA=et&&H.isPMREMTexture===!0,dA=!!f.aoMap,hA=!!f.lightMap,RA=!!f.bumpMap&&f.wireframe===!1,gA=!!f.normalMap,XA=!!f.displacementMap,DA=!!f.emissiveMap,ZA=!!f.metalnessMap,$A=!!f.roughnessMap,nt=f.anisotropy>0,U=f.clearcoat>0,vt=f.diffuseRoughness>0,qA=f.dispersion>0,at=f.retroreflectivity>0,uA=f.iridescence>0,ft=f.sheen>0,zA=f.transmission>0,HA=nt&&!!f.anisotropyMap,M=U&&!!f.clearcoatMap,_=U&&!!f.clearcoatNormalMap,N=U&&!!f.clearcoatRoughnessMap,rA=vt&&!!f.diffuseRoughnessMap,j=uA&&!!f.iridescenceMap,oA=uA&&!!f.iridescenceThicknessMap,fA=ft&&!!f.sheenColorMap,K=ft&&!!f.sheenRoughnessMap,AA=!!f.specularMap,cA=!!f.specularColorMap,CA=!!f.specularIntensityMap,w=zA&&!!f.transmissionMap,q=zA&&!!f.thicknessMap,aA=!!f.gradientMap,lA=!!f.alphaMap,yA=f.alphaTest>0,SA=!!f.alphaHash,F=!!f.extensions,R=Pe;f.toneMapped&&(NA===null||NA.isXRRenderTarget===!0)&&(R=n.toneMapping);let tA=nA?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Z={shaderID:iA,shaderType:f.type,shaderName:f.name,vertexShader:IA,fragmentShader:O,defines:f.defines,customVertexShaderID:_A,customFragmentShaderID:TA,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:J,batching:ut,batchingColor:ut&&D._colorsTexture!==null,instancing:BA,instancingColor:BA&&D.instanceColor!==null,instancingMorph:BA&&D.morphTexture!==null,outputColorSpace:NA===null?n.outputColorSpace:NA.isXRRenderTarget===!0?NA.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:OA,matcap:JA,envMap:et,envMapMode:et&&H.mapping,envMapPMREM:nA,envMapMaxLod:nA?tA.length-1:null,envMapSize:nA?tA[0].width:null,aoMap:dA,lightMap:hA,bumpMap:RA,normalMap:gA,displacementMap:XA,emissiveMap:DA,normalMapObjectSpace:gA&&f.normalMapType===ic,normalMapTangentSpace:gA&&f.normalMapType===aa,packedNormalMap:gA&&f.normalMapType===aa&&U1(f.normalMap.format),metalnessMap:ZA,roughnessMap:$A,anisotropy:nt,anisotropyMap:HA,clearcoat:U,clearcoatMap:M,clearcoatNormalMap:_,clearcoatRoughnessMap:N,diffuseRoughness:vt,diffuseRoughnessMap:rA,dispersion:qA,retroreflection:at,iridescence:uA,iridescenceMap:j,iridescenceThicknessMap:oA,sheen:ft,sheenColorMap:fA,sheenRoughnessMap:K,specularMap:AA,specularColorMap:cA,specularIntensityMap:CA,transmission:zA,transmissionMap:w,thicknessMap:q,gradientMap:aA,opaque:f.transparent===!1&&f.blending===ri&&f.alphaToCoverage===!1,alphaMap:lA,alphaTest:yA,alphaHash:SA,combine:f.combine,mapUv:OA&&d(f.map.channel),aoMapUv:dA&&d(f.aoMap.channel),lightMapUv:hA&&d(f.lightMap.channel),bumpMapUv:RA&&d(f.bumpMap.channel),normalMapUv:gA&&d(f.normalMap.channel),displacementMapUv:XA&&d(f.displacementMap.channel),emissiveMapUv:DA&&d(f.emissiveMap.channel),metalnessMapUv:ZA&&d(f.metalnessMap.channel),roughnessMapUv:$A&&d(f.roughnessMap.channel),anisotropyMapUv:HA&&d(f.anisotropyMap.channel),clearcoatMapUv:M&&d(f.clearcoatMap.channel),clearcoatNormalMapUv:_&&d(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&d(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rA&&d(f.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(f.iridescenceMap.channel),iridescenceThicknessMapUv:oA&&d(f.iridescenceThicknessMap.channel),sheenColorMapUv:fA&&d(f.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(f.sheenRoughnessMap.channel),specularMapUv:AA&&d(f.specularMap.channel),specularColorMapUv:cA&&d(f.specularColorMap.channel),specularIntensityMapUv:CA&&d(f.specularIntensityMap.channel),transmissionMapUv:w&&d(f.transmissionMap.channel),thicknessMapUv:q&&d(f.thicknessMap.channel),alphaMapUv:lA&&d(f.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(gA||nt),vertexNormals:!!G.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(OA||lA),fog:!!L,useFog:f.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||G.attributes.normal===void 0&&gA===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xA,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:mA,morphTextureStride:bA,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter($=>$.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:R,decodeVideoTexture:OA&&f.map.isVideoTexture===!0&&st.getTransfer(f.map.colorSpace)===ct,decodeVideoTextureEmissive:DA&&f.emissiveMap.isVideoTexture===!0&&st.getTransfer(f.emissiveMap.colorSpace)===ct,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===ee,flipSided:f.side===Jt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:F&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(F&&f.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Z.vertexUv1s=o.has(1),Z.vertexUv2s=o.has(2),Z.vertexUv3s=o.has(3),o.clear(),Z}function y(f){let v=[];if(f.shaderID?v.push(f.shaderID):(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==void 0)for(let z in f.defines)v.push(z),v.push(f.defines[z]);return f.isRawShaderMaterial===!1&&(p(v,f),m(v,f)),v.push(f.customProgramCacheKey),v.join()}function p(f,v){f.push(v.precision),f.push(v.outputColorSpace),f.push(v.envMapMode),f.push(v.envMapPMREM),f.push(v.envMapMaxLod),f.push(v.envMapSize),f.push(v.mapUv),f.push(v.alphaMapUv),f.push(v.lightMapUv),f.push(v.aoMapUv),f.push(v.bumpMapUv),f.push(v.normalMapUv),f.push(v.displacementMapUv),f.push(v.emissiveMapUv),f.push(v.metalnessMapUv),f.push(v.roughnessMapUv),f.push(v.anisotropyMapUv),f.push(v.clearcoatMapUv),f.push(v.clearcoatNormalMapUv),f.push(v.clearcoatRoughnessMapUv),f.push(v.diffuseRoughnessMapUv),f.push(v.iridescenceMapUv),f.push(v.iridescenceThicknessMapUv),f.push(v.sheenColorMapUv),f.push(v.sheenRoughnessMapUv),f.push(v.specularMapUv),f.push(v.specularColorMapUv),f.push(v.specularIntensityMapUv),f.push(v.transmissionMapUv),f.push(v.thicknessMapUv),f.push(v.combine),f.push(v.fogExp2),f.push(v.sizeAttenuation),f.push(v.morphTargetsCount),f.push(v.numSunLights),f.push(v.numDirLights),f.push(v.numPointLights),f.push(v.numSpotLights),f.push(v.numSpotLightMaps),f.push(v.numHemiLights),f.push(v.numRectAreaLights),f.push(v.numSunLightShadows),f.push(v.numDirLightShadows),f.push(v.numPointLightShadows),f.push(v.numSpotLightShadows),f.push(v.numSpotLightShadowsWithMaps),f.push(v.numLightProbeGrids),f.push(v.shadowMapType),f.push(v.toneMapping),f.push(v.numClippingPlanes),f.push(v.numClipIntersection),f.push(v.depthPacking)}function m(f,v){r.disableAll(),v.instancing&&r.enable(0),v.instancingColor&&r.enable(1),v.instancingMorph&&r.enable(2),v.matcap&&r.enable(3),v.envMap&&r.enable(4),v.normalMapObjectSpace&&r.enable(5),v.normalMapTangentSpace&&r.enable(6),v.clearcoat&&r.enable(7),v.iridescence&&r.enable(8),v.alphaTest&&r.enable(9),v.vertexColors&&r.enable(10),v.vertexAlphas&&r.enable(11),v.vertexUv1s&&r.enable(12),v.vertexUv2s&&r.enable(13),v.vertexUv3s&&r.enable(14),v.vertexTangents&&r.enable(15),v.anisotropy&&r.enable(16),v.alphaHash&&r.enable(17),v.batching&&r.enable(18),v.dispersion&&r.enable(19),v.retroreflection&&r.enable(24),v.diffuseRoughness&&r.enable(25),v.batchingColor&&r.enable(20),v.gradientMap&&r.enable(21),v.packedNormalMap&&r.enable(22),v.vertexNormals&&r.enable(23),f.push(r.mask),r.disableAll(),v.fog&&r.enable(0),v.useFog&&r.enable(1),v.flatShading&&r.enable(2),v.logarithmicDepthBuffer&&r.enable(3),v.reversedDepthBuffer&&r.enable(4),v.skinning&&r.enable(5),v.morphTargets&&r.enable(6),v.morphNormals&&r.enable(7),v.morphColors&&r.enable(8),v.premultipliedAlpha&&r.enable(9),v.shadowMapEnabled&&r.enable(10),v.doubleSided&&r.enable(11),v.flipSided&&r.enable(12),v.useDepthPacking&&r.enable(13),v.dithering&&r.enable(14),v.transmission&&r.enable(15),v.sheen&&r.enable(16),v.opaque&&r.enable(17),v.pointsUvs&&r.enable(18),v.decodeVideoTexture&&r.enable(19),v.decodeVideoTextureEmissive&&r.enable(20),v.alphaToCoverage&&r.enable(21),v.numLightProbeGrids>0&&r.enable(22),v.hasPositionAttribute&&r.enable(23),f.push(r.mask)}function E(f){let v=h[f.type],z;if(v){let P=De[v];z=vc.clone(P.uniforms)}else z=f.uniforms;return z}function T(f,v){let z=c.get(v);return z!==void 0?++z.usedTimes:(z=new I1(n,v,f,i),l.push(z),c.set(v,z)),z}function b(f){if(--f.usedTimes===0){let v=l.indexOf(f);l[v]=l[l.length-1],l.pop(),c.delete(f.cacheKey),f.destroy()}}function C(f){a.remove(f)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:E,acquireProgram:T,releaseProgram:b,releaseShaderCache:C,programs:l,dispose:S}}function D1(){let n=new WeakMap;function A(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{has:A,get:t,remove:e,update:i,dispose:s}}function N1(n,A){return n.groupOrder!==A.groupOrder?n.groupOrder-A.groupOrder:n.renderOrder!==A.renderOrder?n.renderOrder-A.renderOrder:n.material.id!==A.material.id?n.material.id-A.material.id:n.materialVariant!==A.materialVariant?n.materialVariant-A.materialVariant:n.z!==A.z?n.z-A.z:n.id-A.id}function kc(n,A){return n.groupOrder!==A.groupOrder?n.groupOrder-A.groupOrder:n.renderOrder!==A.renderOrder?n.renderOrder-A.renderOrder:n.z!==A.z?A.z-n.z:n.id-A.id}function Gc(){let n=[],A=0,t=[],e=[],i=[];function s(){A=0,t.length=0,e.length=0,i.length=0}function r(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,g,y,p,m){let E=n[A];return E===void 0?(E={id:h.id,object:h,geometry:d,material:g,materialVariant:r(h),groupOrder:y,renderOrder:h.renderOrder,z:p,group:m},n[A]=E):(E.id=h.id,E.object=h,E.geometry=d,E.material=g,E.materialVariant=r(h),E.groupOrder=y,E.renderOrder=h.renderOrder,E.z=p,E.group=m),A++,E}function o(h,d,g,y,p,m,E){E.reversedDepth===!0&&(p=-p);let T=a(h,d,g,y,p,m);g.transmission>0?e.push(T):g.transparent===!0?i.push(T):t.push(T)}function l(h,d,g,y,p,m){let E=a(h,d,g,y,p,m);g.transmission>0?e.unshift(E):g.transparent===!0?i.unshift(E):t.unshift(E)}function c(h,d){t.length>1&&t.sort(h||N1),e.length>1&&e.sort(d||kc),i.length>1&&i.sort(d||kc)}function u(){for(let h=A,d=n.length;h<d;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:e,transparent:i,init:s,push:o,unshift:l,finish:u,sort:c}}function F1(){let n=new WeakMap;function A(e,i){let s=n.get(e),r;return s===void 0?(r=new Gc,n.set(e,[r])):i>=s.length?(r=new Gc,s.push(r)):r=s[i],r}function t(){n=new WeakMap}return{get:A,dispose:t}}function B1(){let n={};return{get:function(A){if(n[A.id]!==void 0)return n[A.id];let t;switch(A.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new tt};break;case"SpotLight":t={position:new B,direction:new B,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[A.id]=t,t}}}function O1(){let n={};return{get:function(A){if(n[A.id]!==void 0)return n[A.id];let t;switch(A.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pA};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pA};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pA,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[A.id]=t,t}}}var z1=0;function V1(n,A){return(A.castShadow?2:0)-(n.castShadow?2:0)+(A.map?1:0)-(n.map?1:0)}function k1(n){let A=new B1,t=O1(),e={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,s=new mt,r=new mt;function a(l){let c=0,u=0,h=0,d=0,g=0,y=0,p=0,m=0,E=0,T=0,b=0,C=0,S=0,f=0,v=0,z=0;l.sort(V1);for(let D=0,Y=l.length;D<Y;D++){let L=l[D],G=L.color,X=L.intensity,eA=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===un?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=G.r*X,u+=G.g*X,h+=G.b*X;else if(L.isSunLight){let iA=A.get(L);if(iA.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,sA=t.get(L);sA.shadowIntensity=J.intensity,sA.shadowBias=J.bias,sA.shadowNormalBias=J.normalBias,sA.shadowRadius=J.radius,sA.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),e.sunShadow[g]=sA,e.sunShadowMap[g]=H;let mA=J.getViewportCount();for(let bA=0;bA<mA;bA++)e.sunShadowMatrix[y+bA]=J.getMatrix(bA),e.sunShadowCascade[y+bA]=J._cascadeData[bA];y+=mA,g++}e.sun[d]=iA,d++}else if(L.isDirectionalLight){let iA=A.get(L);if(iA.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,sA=t.get(L);sA.shadowIntensity=J.intensity,sA.shadowBias=J.bias,sA.shadowNormalBias=J.normalBias,sA.shadowRadius=J.radius,sA.shadowMapSize=J.mapSize,e.directionalShadow[p]=sA,e.directionalShadowMap[p]=H,e.directionalShadowMatrix[p]=L.shadow.matrix,C++}e.directional[p]=iA,p++}else if(L.isSpotLight){let iA=A.get(L);iA.position.setFromMatrixPosition(L.matrixWorld),iA.color.copy(G).multiplyScalar(X),iA.distance=eA,iA.coneCos=Math.cos(L.angle),iA.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),iA.decay=L.decay,e.spot[E]=iA;let J=L.shadow;if(L.map&&(e.spotLightMap[v]=L.map,v++,J.updateMatrices(L),L.castShadow&&z++),e.spotLightMatrix[E]=J.matrix,L.castShadow){let sA=t.get(L);sA.shadowIntensity=J.intensity,sA.shadowBias=J.bias,sA.shadowNormalBias=J.normalBias,sA.shadowRadius=J.radius,sA.shadowMapSize=J.mapSize,e.spotShadow[E]=sA,e.spotShadowMap[E]=H,f++}E++}else if(L.isRectAreaLight){let iA=A.get(L);iA.color.copy(G).multiplyScalar(X),iA.halfWidth.set(L.width*.5,0,0),iA.halfHeight.set(0,L.height*.5,0),e.rectArea[T]=iA,T++}else if(L.isPointLight){let iA=A.get(L);if(iA.color.copy(L.color).multiplyScalar(L.intensity),iA.distance=L.distance,iA.decay=L.decay,L.castShadow){let J=L.shadow,sA=t.get(L);sA.shadowIntensity=J.intensity,sA.shadowBias=J.bias,sA.shadowNormalBias=J.normalBias,sA.shadowRadius=J.radius,sA.shadowMapSize=J.mapSize,sA.shadowCameraNear=J.camera.near,sA.shadowCameraFar=J.camera.far,e.pointShadow[m]=sA,e.pointShadowMap[m]=H,e.pointShadowMatrix[m]=L.shadow.matrix,S++}e.point[m]=iA,m++}else if(L.isHemisphereLight){let iA=A.get(L);iA.skyColor.copy(L.color).multiplyScalar(X),iA.groundColor.copy(L.groundColor).multiplyScalar(X),e.hemi[b]=iA,b++}}T>0&&(n.has("OES_texture_float_linear")===!0?(e.rectAreaLTC1=EA.LTC_FLOAT_1,e.rectAreaLTC2=EA.LTC_FLOAT_2):(e.rectAreaLTC1=EA.LTC_HALF_1,e.rectAreaLTC2=EA.LTC_HALF_2)),e.ambient[0]=c,e.ambient[1]=u,e.ambient[2]=h;let P=e.hash;(P.sunLength!==d||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==E||P.rectAreaLength!==T||P.hemiLength!==b||P.numSunShadows!==g||P.numDirectionalShadows!==C||P.numPointShadows!==S||P.numSpotShadows!==f||P.numSpotMaps!==v)&&(e.sun.length=d,e.directional.length=p,e.spot.length=E,e.rectArea.length=T,e.point.length=m,e.hemi.length=b,e.sunShadow.length=g,e.sunShadowMap.length=g,e.sunShadowMatrix.length=y,e.sunShadowCascade.length=y,e.directionalShadow.length=C,e.directionalShadowMap.length=C,e.directionalShadowMatrix.length=C,e.pointShadow.length=S,e.pointShadowMap.length=S,e.pointShadowMatrix.length=S,e.spotShadow.length=f,e.spotShadowMap.length=f,e.spotLightMatrix.length=f+v-z,e.spotLightMap.length=v,e.numSpotLightShadowsWithMaps=z,P.sunLength=d,P.directionalLength=p,P.pointLength=m,P.spotLength=E,P.rectAreaLength=T,P.hemiLength=b,P.numSunShadows=g,P.numDirectionalShadows=C,P.numPointShadows=S,P.numSpotShadows=f,P.numSpotMaps=v,e.version=z1++)}function o(l,c){let u=0,h=0,d=0,g=0,y=0,p=0,m=c.matrixWorldInverse;for(let E=0,T=l.length;E<T;E++){let b=l[E];if(b.isSunLight){let C=e.sun[u];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(m),u++}else if(b.isDirectionalLight){let C=e.directional[h];C.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(m),h++}else if(b.isSpotLight){let C=e.spot[g];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let C=e.rectArea[y];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(m),r.identity(),s.copy(b.matrixWorld),s.premultiply(m),r.extractRotation(s),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(r),C.halfHeight.applyMatrix4(r),y++}else if(b.isPointLight){let C=e.point[d];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let C=e.hemi[p];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:a,setupView:o,state:e}}function Hc(n){let A=new k1(n),t=[],e=[],i=[];function s(u){c.camera=u,t.length=0,e.length=0,i.length=0}function r(u){u.isLightProbeGrid?i.push(u):t.push(u)}function a(u){e.push(u)}function o(){A.setup(t),i.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){A.setupView(t,u)}let c={lightsArray:t,shadowsArray:e,lightProbeGridArray:i,camera:null,lights:A,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function G1(n){let A=new WeakMap;function t(i,s=0){let r=A.get(i),a;return r===void 0?(a=new Hc(n),A.set(i,[a])):s>=r.length?(a=new Hc(n),r.push(a)):a=r[s],a}function e(){A=new WeakMap}return{get:t,dispose:e}}var H1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,X1=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Q1=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Wc=new mt,is=new B,Go=new B;function Y1(n,A,t){let e=new sn,i=new pA,s=new pA,r=new gt,a=new or,o=new lr,l={},c=t.maxTextureSize,u={[cn]:Jt,[Jt]:cn,[ee]:ee},h=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pA},radius:{value:4}},vertexShader:H1,fragmentShader:W1}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Yt(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=En;let m=this.type;this.render=function(S,f,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Nl&&(WA("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=En);let z=n.getRenderTarget(),P=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(Tn),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let L=m!==this.type;L&&f.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(X=>X.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,X=S.length;G<X;G++){let eA=S[G],H=eA.shadow;if(H===void 0){WA("WebGLShadowMap:",eA,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let iA=H.getFrameExtents();i.multiply(iA),s.copy(H.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/iA.x),i.x=s.x*iA.x,H.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/iA.y),i.y=s.y*iA.y,H.mapSize.y=s.y));let J=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=J,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===si){if(eA.isPointLight){WA("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new jt(i.x,i.y,{format:un,type:fe,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),H.map.texture.name=eA.name+".shadowMap",H.map.depthTexture=new Ye(i.x,i.y,re),H.map.depthTexture.name=eA.name+".shadowMapDepth",H.map.depthTexture.format=Te,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=St,H.map.depthTexture.magFilter=St}else eA.isPointLight?(H.map=new rs(i.x),H.map.depthTexture=new Pi(i.x,de)):(H.map=new jt(i.x,i.y),H.map.depthTexture=new Ye(i.x,i.y,de)),H.map.depthTexture.name=eA.name+".shadowMap",H.map.depthTexture.format=Te,this.type===En?(H.map.depthTexture.compareFunction=J?To:Eo,H.map.depthTexture.minFilter=Xt,H.map.depthTexture.magFilter=Xt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=St,H.map.depthTexture.magFilter=St);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let sA=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();eA.isPointLight!==!0&&H.updateMatrices(eA,v);let mA=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:v.layers;for(let bA=0;bA<sA;bA++){let IA=H.getCamera(bA);if(eA.isPointLight){let O=H.camera,_A=H.matrix,TA=eA.distance||O.far;TA!==O.far&&(O.far=TA,O.updateProjectionMatrix()),is.setFromMatrixPosition(eA.matrixWorld),O.position.copy(is),Go.copy(O.position),Go.add(X1[bA]),O.up.copy(Q1[bA]),O.lookAt(Go),O.updateMatrixWorld(),_A.makeTranslation(-is.x,-is.y,-is.z),Wc.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Wc,O.coordinateSystem,O.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,bA),n.clear();else{bA===0&&(n.setRenderTarget(H.map),n.clear());let O=H.getViewport(bA);r.set(s.x*O.x,s.y*O.y,s.x*O.z,s.y*O.w),Y.viewport(r)}e=H.getFrustum(bA),b(f,v,IA,eA,mA,this.type)}H.isPointLightShadow!==!0&&this.type===si&&E(H,v),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(z,P,D)};function E(S,f){let v=A.update(y);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new jt(i.x,i.y,{format:un,type:fe}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(f,null,v,h,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(f,null,v,d,y,null)}function T(S,f,v,z){let P=null,D=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)P=D;else if(P=v.isPointLight===!0?o:a,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let Y=P.uuid,L=f.uuid,G=l[Y];G===void 0&&(G={},l[Y]=G);let X=G[L];X===void 0&&(X=P.clone(),G[L]=X,f.addEventListener("dispose",C)),P=X}if(P.visible=f.visible,P.wireframe=f.wireframe,z===si?P.side=f.shadowSide!==null?f.shadowSide:f.side:P.side=f.shadowSide!==null?f.shadowSide:u[f.side],P.alphaMap=f.alphaMap,P.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,P.map=f.map,P.clipShadows=f.clipShadows,P.clippingPlanes=f.clippingPlanes,P.clipIntersection=f.clipIntersection,P.displacementMap=f.displacementMap,P.displacementScale=f.displacementScale,P.displacementBias=f.displacementBias,P.wireframeLinewidth=f.wireframeLinewidth,P.linewidth=f.linewidth,v.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let Y=n.properties.get(P);Y.light=v}return P}function b(S,f,v,z,P,D){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===si)&&(!S.frustumCulled||S.intersectsFrustum(e))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let G=A.update(S),X=S.material;if(Array.isArray(X)){let eA=G.groups;for(let H=0,iA=eA.length;H<iA;H++){let J=eA[H],sA=X[J.materialIndex];if(sA&&sA.visible){let mA=T(S,sA,z,D);S.onBeforeShadow(n,S,f,v,G,mA,J),n.renderBufferDirect(v,null,G,mA,S,J),S.onAfterShadow(n,S,f,v,G,mA,J)}}}else if(X.visible){let eA=T(S,X,z,D);S.onBeforeShadow(n,S,f,v,G,eA,null),n.renderBufferDirect(v,null,G,eA,S,null),S.onAfterShadow(n,S,f,v,G,eA,null)}}let L=S.children;for(let G=0,X=L.length;G<X;G++)b(L[G],f,v,z,P,D)}function C(S){S.target.removeEventListener("dispose",C);for(let v in l){let z=l[v],P=S.target.uuid;P in z&&(z[P].dispose(),delete z[P])}}}function J1(n,A){function t(){let w=!1,q=new gt,aA=null,lA=new gt(0,0,0,0);return{setMask:function(yA){aA!==yA&&!w&&(n.colorMask(yA,yA,yA,yA),aA=yA)},setLocked:function(yA){w=yA},setClear:function(yA,SA,F,R,tA){tA===!0&&(yA*=R,SA*=R,F*=R),q.set(yA,SA,F,R),lA.equals(q)===!1&&(n.clearColor(yA,SA,F,R),lA.copy(q))},reset:function(){w=!1,aA=null,lA.set(-1,0,0,0)}}}function e(){let w=!1,q=!1,aA=null,lA=null,yA=null;return{setReversed:function(SA){if(q!==SA){let F=A.get("EXT_clip_control");SA?F.clipControlEXT(F.LOWER_LEFT_EXT,F.ZERO_TO_ONE_EXT):F.clipControlEXT(F.LOWER_LEFT_EXT,F.NEGATIVE_ONE_TO_ONE_EXT),q=SA;let R=yA;yA=null,this.setClear(R)}},getReversed:function(){return q},setTest:function(SA){SA?xA(n.DEPTH_TEST):BA(n.DEPTH_TEST)},setMask:function(SA){aA!==SA&&!w&&(n.depthMask(SA),aA=SA)},setFunc:function(SA){if(q&&(SA=pc[SA]),lA!==SA){switch(SA){case zs:n.depthFunc(n.NEVER);break;case Vs:n.depthFunc(n.ALWAYS);break;case ks:n.depthFunc(n.LESS);break;case Qn:n.depthFunc(n.LEQUAL);break;case Gs:n.depthFunc(n.EQUAL);break;case Hs:n.depthFunc(n.GEQUAL);break;case Ws:n.depthFunc(n.GREATER);break;case Xs:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lA=SA}},setLocked:function(SA){w=SA},setClear:function(SA){yA!==SA&&(yA=SA,q&&(SA=1-SA),n.clearDepth(SA))},reset:function(){w=!1,aA=null,lA=null,yA=null,q=!1}}}function i(){let w=!1,q=null,aA=null,lA=null,yA=null,SA=null,F=null,R=null,tA=null;return{setTest:function(Z){w||(Z?xA(n.STENCIL_TEST):BA(n.STENCIL_TEST))},setMask:function(Z){q!==Z&&!w&&(n.stencilMask(Z),q=Z)},setFunc:function(Z,$,W){(aA!==Z||lA!==$||yA!==W)&&(n.stencilFunc(Z,$,W),aA=Z,lA=$,yA=W)},setOp:function(Z,$,W){(SA!==Z||F!==$||R!==W)&&(n.stencilOp(Z,$,W),SA=Z,F=$,R=W)},setLocked:function(Z){w=Z},setClear:function(Z){tA!==Z&&(n.clearStencil(Z),tA=Z)},reset:function(){w=!1,q=null,aA=null,lA=null,yA=null,SA=null,F=null,R=null,tA=null}}}let s=new t,r=new e,a=new i,o={},l=new WeakMap,c={},u={},h={},d=new WeakMap,g=[],y=null,p=!1,m=null,E=null,T=null,b=null,C=null,S=null,f=null,v=new tt(0,0,0),z=0,P=!1,D=null,Y=null,L=null,G=null,X=null,eA=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,iA=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(iA=parseFloat(/^WebGL (\d)/.exec(J)[1]),H=iA>=1):J.indexOf("OpenGL ES")!==-1&&(iA=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),H=iA>=2);let sA=null,mA={},bA=n.getParameter(n.SCISSOR_BOX),IA=n.getParameter(n.VIEWPORT),O=new gt().fromArray(bA),_A=new gt().fromArray(IA);function TA(w,q,aA,lA){let yA=new Uint8Array(4),SA=n.createTexture();n.bindTexture(w,SA),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let F=0;F<aA;F++)w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?n.texImage3D(q,0,n.RGBA,1,1,lA,0,n.RGBA,n.UNSIGNED_BYTE,yA):n.texImage2D(q+F,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yA);return SA}let NA={};NA[n.TEXTURE_2D]=TA(n.TEXTURE_2D,n.TEXTURE_2D,1),NA[n.TEXTURE_CUBE_MAP]=TA(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),NA[n.TEXTURE_2D_ARRAY]=TA(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),NA[n.TEXTURE_3D]=TA(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),xA(n.DEPTH_TEST),r.setFunc(Qn),gA(!1),XA(eo),xA(n.CULL_FACE),hA(Tn);function xA(w){c[w]!==!0&&(n.enable(w),c[w]=!0)}function BA(w){c[w]!==!1&&(n.disable(w),c[w]=!1)}function ut(w,q){return w===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===q&&h[n.READ_FRAMEBUFFER]===q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,q),h[n.DRAW_FRAMEBUFFER]=q,h[n.READ_FRAMEBUFFER]=q,!0):h[w]===q?!1:(n.bindFramebuffer(w,q),h[w]=q,!0)}function OA(w){return w===n.FRAMEBUFFER&&(w=n.DRAW_FRAMEBUFFER),h[w]||null}function JA(w,q){let aA=g,lA=!1;if(w){aA=d.get(q),aA===void 0&&(aA=[],d.set(q,aA));let yA=w.textures;if(aA.length!==yA.length||aA[0]!==n.COLOR_ATTACHMENT0){for(let SA=0,F=yA.length;SA<F;SA++)aA[SA]=n.COLOR_ATTACHMENT0+SA;aA.length=yA.length,lA=!0}}else aA[0]!==n.BACK&&(aA[0]=n.BACK,lA=!0);lA&&n.drawBuffers(aA)}function et(w){return y!==w?(n.useProgram(w),y=w,!0):!1}let nA={[wn]:n.FUNC_ADD,[Bl]:n.FUNC_SUBTRACT,[Ol]:n.FUNC_REVERSE_SUBTRACT};nA[zl]=n.MIN,nA[Vl]=n.MAX;let dA={[kl]:n.ZERO,[Gl]:n.ONE,[Hl]:n.SRC_COLOR,[ro]:n.SRC_ALPHA,[ql]:n.SRC_ALPHA_SATURATE,[Yl]:n.DST_COLOR,[Xl]:n.DST_ALPHA,[Wl]:n.ONE_MINUS_SRC_COLOR,[ao]:n.ONE_MINUS_SRC_ALPHA,[Jl]:n.ONE_MINUS_DST_COLOR,[Ql]:n.ONE_MINUS_DST_ALPHA,[Zl]:n.CONSTANT_COLOR,[Kl]:n.ONE_MINUS_CONSTANT_COLOR,[$l]:n.CONSTANT_ALPHA,[jl]:n.ONE_MINUS_CONSTANT_ALPHA};function hA(w,q,aA,lA,yA,SA,F,R,tA,Z){if(w===Tn){p===!0&&(BA(n.BLEND),p=!1);return}if(p===!1&&(xA(n.BLEND),p=!0),w!==Fl){if(w!==m||Z!==P){if((E!==wn||C!==wn)&&(n.blendEquation(n.FUNC_ADD),E=wn,C=wn),Z)switch(w){case ri:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case no:n.blendFunc(n.ONE,n.ONE);break;case io:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case so:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:GA("WebGLState: Invalid blending: ",w);break}else switch(w){case ri:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case no:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case io:GA("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case so:GA("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:GA("WebGLState: Invalid blending: ",w);break}T=null,b=null,S=null,f=null,v.set(0,0,0),z=0,m=w,P=Z}return}yA=yA||q,SA=SA||aA,F=F||lA,(q!==E||yA!==C)&&(n.blendEquationSeparate(nA[q],nA[yA]),E=q,C=yA),(aA!==T||lA!==b||SA!==S||F!==f)&&(n.blendFuncSeparate(dA[aA],dA[lA],dA[SA],dA[F]),T=aA,b=lA,S=SA,f=F),(R.equals(v)===!1||tA!==z)&&(n.blendColor(R.r,R.g,R.b,tA),v.copy(R),z=tA),m=w,P=!1}function RA(w,q){w.side===ee?BA(n.CULL_FACE):xA(n.CULL_FACE);let aA=w.side===Jt;q&&(aA=!aA),gA(aA),w.blending===ri&&w.transparent===!1?hA(Tn):hA(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),r.setFunc(w.depthFunc),r.setTest(w.depthTest),r.setMask(w.depthWrite),s.setMask(w.colorWrite);let lA=w.stencilWrite;a.setTest(lA),lA&&(a.setMask(w.stencilWriteMask),a.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),a.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),ZA(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?xA(n.SAMPLE_ALPHA_TO_COVERAGE):BA(n.SAMPLE_ALPHA_TO_COVERAGE)}function gA(w){D!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),D=w)}function XA(w){w!==Ll?(xA(n.CULL_FACE),w!==Y&&(w===eo?n.cullFace(n.BACK):w===Dl?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):BA(n.CULL_FACE),Y=w}function DA(w){w!==L&&(H&&n.lineWidth(w),L=w)}function ZA(w,q,aA){w?(xA(n.POLYGON_OFFSET_FILL),(G!==q||X!==aA)&&(G=q,X=aA,r.getReversed()&&(q=-q,aA=-aA),n.polygonOffset(q,aA))):BA(n.POLYGON_OFFSET_FILL)}function $A(w){w?xA(n.SCISSOR_TEST):BA(n.SCISSOR_TEST)}function nt(w){w===void 0&&(w=n.TEXTURE0+eA-1),sA!==w&&(n.activeTexture(w),sA=w)}function U(w,q,aA){aA===void 0&&(sA===null?aA=n.TEXTURE0+eA-1:aA=sA);let lA=mA[aA];lA===void 0&&(lA={type:void 0,texture:void 0},mA[aA]=lA),(lA.type!==w||lA.texture!==q)&&(sA!==aA&&(n.activeTexture(aA),sA=aA),n.bindTexture(w,q||NA[w]),lA.type=w,lA.texture=q)}function vt(){let w=mA[sA];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function qA(){try{n.compressedTexImage2D(...arguments)}catch(w){GA("WebGLState:",w)}}function at(){try{n.compressedTexImage3D(...arguments)}catch(w){GA("WebGLState:",w)}}function uA(){try{n.texSubImage2D(...arguments)}catch(w){GA("WebGLState:",w)}}function ft(){try{n.texSubImage3D(...arguments)}catch(w){GA("WebGLState:",w)}}function zA(){try{n.compressedTexSubImage2D(...arguments)}catch(w){GA("WebGLState:",w)}}function HA(){try{n.compressedTexSubImage3D(...arguments)}catch(w){GA("WebGLState:",w)}}function M(){try{n.texStorage2D(...arguments)}catch(w){GA("WebGLState:",w)}}function _(){try{n.texStorage3D(...arguments)}catch(w){GA("WebGLState:",w)}}function N(){try{n.texImage2D(...arguments)}catch(w){GA("WebGLState:",w)}}function rA(){try{n.texImage3D(...arguments)}catch(w){GA("WebGLState:",w)}}function j(w){return u[w]!==void 0?u[w]:n.getParameter(w)}function oA(w,q){u[w]!==q&&(n.pixelStorei(w,q),u[w]=q)}function fA(w){O.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),O.copy(w))}function K(w){_A.equals(w)===!1&&(n.viewport(w.x,w.y,w.z,w.w),_A.copy(w))}function AA(w,q){let aA=l.get(q);aA===void 0&&(aA=new WeakMap,l.set(q,aA));let lA=aA.get(w);lA===void 0&&(lA=n.getUniformBlockIndex(q,w.name),n.uniformBlockBinding(q,lA,lA),aA.set(w,lA))}function cA(w,q,aA){let yA=l.get(q).get(w);o[yA]!==aA&&(n.bindBufferBase(n.UNIFORM_BUFFER,yA,aA),o[yA]=aA)}function CA(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},u={},sA=null,mA={},h={},o={},d=new WeakMap,g=[],y=null,p=!1,m=null,E=null,T=null,b=null,C=null,S=null,f=null,v=new tt(0,0,0),z=0,P=!1,D=null,Y=null,L=null,G=null,X=null,O.set(0,0,n.canvas.width,n.canvas.height),_A.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:xA,disable:BA,bindFramebuffer:ut,getBoundFramebuffer:OA,drawBuffers:JA,useProgram:et,setBlending:hA,setMaterial:RA,setFlipSided:gA,setCullFace:XA,setLineWidth:DA,setPolygonOffset:ZA,setScissorTest:$A,activeTexture:nt,bindTexture:U,unbindTexture:vt,compressedTexImage2D:qA,compressedTexImage3D:at,texImage2D:N,texImage3D:rA,pixelStorei:oA,getParameter:j,updateUBOMapping:AA,uniformBlockBinding:cA,texStorage2D:M,texStorage3D:_,texSubImage2D:uA,texSubImage3D:ft,compressedTexSubImage2D:zA,compressedTexSubImage3D:HA,scissor:fA,viewport:K,reset:CA}}function q1(n,A,t,e,i,s,r){let a=A.has("WEBGL_multisampled_render_to_texture")?A.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pA,c=new WeakMap,u=new Set,h,d=new WeakMap,g=new Set,y=new FinalizationRegistry(M=>g.delete(M)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(M,_){return p?new OffscreenCanvas(M,_):Mi("canvas")}function E(M,_,N){let rA=1,j=HA(M);if((j.width>N||j.height>N)&&(rA=N/Math.max(j.width,j.height)),rA<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let oA=Math.floor(rA*j.width),fA=Math.floor(rA*j.height);h===void 0&&(h=m(oA,fA));let K=_?m(oA,fA):h;return K.width=oA,K.height=fA,K.getContext("2d").drawImage(M,0,0,oA,fA),WA("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+oA+"x"+fA+")."),K}else return"data"in M&&WA("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),M;return M}function T(M){return M.type===re&&(A.has("OES_texture_float_linear")===!1||A.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function b(M){n.generateMipmap(M)}function C(M){return M.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?n.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(M,_,N,rA,j,oA=!1){if(M!==null){if(n[M]!==void 0)return n[M];WA("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let fA;rA&&(fA=A.get("EXT_texture_norm16"),fA||WA("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=_;if(_===n.RED&&(N===n.FLOAT&&(K=n.R32F),N===n.HALF_FLOAT&&(K=n.R16F),N===n.UNSIGNED_BYTE&&(K=n.R8),N===n.UNSIGNED_SHORT&&fA&&(K=fA.R16_EXT),N===n.SHORT&&fA&&(K=fA.R16_SNORM_EXT)),_===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(K=n.R8UI),N===n.UNSIGNED_SHORT&&(K=n.R16UI),N===n.UNSIGNED_INT&&(K=n.R32UI),N===n.BYTE&&(K=n.R8I),N===n.SHORT&&(K=n.R16I),N===n.INT&&(K=n.R32I)),_===n.RG&&(N===n.FLOAT&&(K=n.RG32F),N===n.HALF_FLOAT&&(K=n.RG16F),N===n.UNSIGNED_BYTE&&(K=n.RG8),N===n.UNSIGNED_SHORT&&fA&&(K=fA.RG16_EXT),N===n.SHORT&&fA&&(K=fA.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(K=n.RG8UI),N===n.UNSIGNED_SHORT&&(K=n.RG16UI),N===n.UNSIGNED_INT&&(K=n.RG32UI),N===n.BYTE&&(K=n.RG8I),N===n.SHORT&&(K=n.RG16I),N===n.INT&&(K=n.RG32I)),_===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(K=n.RGB8UI),N===n.UNSIGNED_SHORT&&(K=n.RGB16UI),N===n.UNSIGNED_INT&&(K=n.RGB32UI),N===n.BYTE&&(K=n.RGB8I),N===n.SHORT&&(K=n.RGB16I),N===n.INT&&(K=n.RGB32I)),_===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),N===n.UNSIGNED_INT&&(K=n.RGBA32UI),N===n.BYTE&&(K=n.RGBA8I),N===n.SHORT&&(K=n.RGBA16I),N===n.INT&&(K=n.RGBA32I)),_===n.RGB&&(N===n.UNSIGNED_SHORT&&fA&&(K=fA.RGB16_EXT),N===n.SHORT&&fA&&(K=fA.RGB16_SNORM_EXT),N===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),N===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),_===n.RGBA){let AA=oA?vi:st.getTransfer(j);N===n.FLOAT&&(K=n.RGBA32F),N===n.HALF_FLOAT&&(K=n.RGBA16F),N===n.UNSIGNED_BYTE&&(K=AA===ct?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT&&fA&&(K=fA.RGBA16_EXT),N===n.SHORT&&fA&&(K=fA.RGBA16_SNORM_EXT),N===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&A.get("EXT_color_buffer_float"),K}function f(M,_){let N;return M?_===null||_===de||_===Cn?N=n.DEPTH24_STENCIL8:_===re?N=n.DEPTH32F_STENCIL8:_===ai&&(N=n.DEPTH24_STENCIL8,WA("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===de||_===Cn?N=n.DEPTH_COMPONENT24:_===re?N=n.DEPTH_COMPONENT32F:_===ai&&(N=n.DEPTH_COMPONENT16),N}function v(M,_){return T(M)===!0||M.isFramebufferTexture&&M.minFilter!==St&&M.minFilter!==Xt?Math.log2(Math.max(_.width,_.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?_.mipmaps.length:1}function z(M){let _=new WeakRef(M);e.get(M).__ref=_,g.add(_),y.register(M,_,_)}function P(M){let _=e.get(M).__ref;_!==void 0&&(g.delete(_),y.unregister(_))}function D(M){L(M.target)}function Y(M){G(M.target)}function L(M){M.removeEventListener("dispose",D),P(M),eA(M),M.isVideoTexture&&c.delete(M),M.isHTMLTexture&&u.delete(M)}function G(M){M.removeEventListener("dispose",Y),P(M),iA(M)}function X(){for(let M of g){let _=M.deref();_!==void 0&&(_.isRenderTarget===!0?G(_):L(_))}g.clear(),u.clear()}function eA(M){let _=e.get(M);if(_.__webglInit===void 0)return;let N=M.source,rA=d.get(N);if(rA){let j=rA[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&H(M),Object.keys(rA).length===0&&d.delete(N)}e.remove(M)}function H(M){let _=e.get(M);n.deleteTexture(_.__webglTexture);let N=M.source,rA=d.get(N);delete rA[_.__cacheKey],r.memory.textures--}function iA(M){let _=e.get(M);_.__depthDisposeCallback&&_.__depthDisposeCallback();let N=M.depthTexture;if(N&&N.renderTarget===M&&L(N),M.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(_.__webglFramebuffer[j]))for(let oA=0;oA<_.__webglFramebuffer[j].length;oA++)n.deleteFramebuffer(_.__webglFramebuffer[j][oA]);else n.deleteFramebuffer(_.__webglFramebuffer[j]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[j])}else{if(Array.isArray(_.__webglFramebuffer))for(let j=0;j<_.__webglFramebuffer.length;j++)n.deleteFramebuffer(_.__webglFramebuffer[j]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let j=0;j<_.__webglColorRenderbuffer.length;j++)_.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[j]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let rA=M.textures;for(let j=0,oA=rA.length;j<oA;j++){let fA=e.get(rA[j]);fA.__webglTexture&&(n.deleteTexture(fA.__webglTexture),r.memory.textures--),e.remove(rA[j])}e.remove(M)}let J=0;function sA(){J=0}function mA(){return J}function bA(M){J=M}function IA(){let M=J;return M>=i.maxTextures&&WA("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+i.maxTextures),J+=1,M}function O(M){let _=[];return _.push(M.wrapS),_.push(M.wrapT),_.push(M.wrapR||0),_.push(M.magFilter),_.push(M.minFilter),_.push(M.anisotropy),_.push(M.internalFormat),_.push(M.format),_.push(M.type),_.push(M.generateMipmaps),_.push(M.mipmapsAutoUpdate),_.push(M.premultiplyAlpha),_.push(M.flipY),_.push(M.unpackAlignment),_.push(M.colorSpace),_.join()}function _A(M,_){let N=e.get(M);if(M.isVideoTexture&&ft(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&N.__version!==M.version){let rA=M.image;if(rA===null)WA("WebGLRenderer: Texture marked for update but no image data found.");else if(rA.complete===!1)WA("WebGLRenderer: Texture marked for update but image is incomplete");else{hA(N,M,_);return}}else M.isExternalTexture&&(N.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+_)}function TA(M,_){let N=e.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){hA(N,M,_);return}else M.isExternalTexture&&(N.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+_)}function NA(M,_){let N=e.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){hA(N,M,_);return}t.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+_)}function xA(M,_){let N=e.get(M);if(M.version>0&&N.__version!==M.version){RA(N,M,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+_)}let BA={[Qs]:n.REPEAT,[Se]:n.CLAMP_TO_EDGE,[Ys]:n.MIRRORED_REPEAT},ut={[St]:n.NEAREST,[br]:n.NEAREST_MIPMAP_NEAREST,[go]:n.NEAREST_MIPMAP_LINEAR,[Xt]:n.LINEAR,[ec]:n.LINEAR_MIPMAP_NEAREST,[Rn]:n.LINEAR_MIPMAP_LINEAR},OA={[rc]:n.NEVER,[wo]:n.ALWAYS,[ac]:n.LESS,[Eo]:n.LEQUAL,[oc]:n.EQUAL,[To]:n.GEQUAL,[lc]:n.GREATER,[cc]:n.NOTEQUAL};function JA(M,_){let N=_.magFilter,rA=_.minFilter;if(_.type===re&&_.format!==Te&&_.format!==Ue&&A.has("OES_texture_float_linear")===!1&&((N!==St||rA!==St&&rA!==br)&&be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=St,rA=rA!==St&&rA!==Xt&&_.mipmaps.length>0?br:St),n.texParameteri(M,n.TEXTURE_WRAP_S,BA[_.wrapS]),n.texParameteri(M,n.TEXTURE_WRAP_T,BA[_.wrapT]),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,BA[_.wrapR]),n.texParameteri(M,n.TEXTURE_MAG_FILTER,ut[N]),n.texParameteri(M,n.TEXTURE_MIN_FILTER,ut[rA]),_.compareFunction&&(n.texParameteri(M,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(M,n.TEXTURE_COMPARE_FUNC,OA[_.compareFunction])),A.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===St||_.minFilter!==go&&_.minFilter!==Rn||_.type===re&&A.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||e.get(_).__currentAnisotropy){let j=A.get("EXT_texture_filter_anisotropic");n.texParameterf(M,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),e.get(_).__currentAnisotropy=_.anisotropy}}}function et(M,_){let N=!1;M.__webglInit===void 0&&(M.__webglInit=!0,_.addEventListener("dispose",D),z(_));let rA=_.source,j=d.get(rA);j===void 0&&(j={},d.set(rA,j));let oA=O(_);if(oA!==M.__cacheKey){j[oA]===void 0&&(j[oA]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,N=!0),j[oA].usedTimes++;let fA=j[M.__cacheKey];fA!==void 0&&(j[M.__cacheKey].usedTimes--,fA.usedTimes===0&&H(_)),M.__cacheKey=oA,M.__webglTexture=j[oA].texture}return N}function nA(M,_,N){return Math.floor(Math.floor(M/N)/_)}function dA(M,_,N,rA){let oA=M.updateRanges;if(oA.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,N,rA,_.data);else{oA.sort((CA,w)=>CA.start-w.start);let fA=0;for(let CA=1;CA<oA.length;CA++){let w=oA[fA],q=oA[CA],aA=w.start+w.count,lA=nA(q.start,_.width,4),yA=nA(w.start,_.width,4);q.start<=aA+1&&lA===yA&&nA(q.start+q.count-1,_.width,4)===lA?w.count=Math.max(w.count,q.start+q.count-w.start):(++fA,oA[fA]=q)}oA.length=fA+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),AA=t.getParameter(n.UNPACK_SKIP_PIXELS),cA=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let CA=0,w=oA.length;CA<w;CA++){let q=oA[CA],aA=Math.floor(q.start/4),lA=Math.ceil(q.count/4),yA=aA%_.width,SA=Math.floor(aA/_.width),F=lA,R=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,yA),t.pixelStorei(n.UNPACK_SKIP_ROWS,SA),t.texSubImage2D(n.TEXTURE_2D,0,yA,SA,F,R,N,rA,_.data)}M.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,AA),t.pixelStorei(n.UNPACK_SKIP_ROWS,cA)}}function hA(M,_,N){let rA=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(rA=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(rA=n.TEXTURE_3D);let j=et(M,_),oA=_.source;t.bindTexture(rA,M.__webglTexture,n.TEXTURE0+N);let fA=e.get(oA);if(oA.version!==fA.__version||j===!0){if(t.activeTexture(n.TEXTURE0+N),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let R=st.getPrimaries(st.workingColorSpace),tA=_.colorSpace===qe?null:st.getPrimaries(_.colorSpace),Z=_.colorSpace===qe||R===tA?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let AA=E(_.image,!1,i.maxTextureSize);AA=zA(_,AA);let cA=s.convert(_.format,_.colorSpace),CA=s.convert(_.type),w=S(_.internalFormat,cA,CA,_.normalized,_.colorSpace,_.isVideoTexture);JA(rA,_);let q,aA=_.mipmaps,lA=_.isVideoTexture!==!0,yA=fA.__version===void 0||j===!0,SA=oA.dataReady,F=v(_,AA);if(_.isDepthTexture)w=f(_.format===Ue,_.type),yA&&(lA?t.texStorage2D(n.TEXTURE_2D,1,w,AA.width,AA.height):t.texImage2D(n.TEXTURE_2D,0,w,AA.width,AA.height,0,cA,CA,null));else if(_.isDataTexture)if(aA.length>0){lA&&yA&&t.texStorage2D(n.TEXTURE_2D,F,w,aA[0].width,aA[0].height);for(let R=0,tA=aA.length;R<tA;R++)q=aA[R],lA?SA&&t.texSubImage2D(n.TEXTURE_2D,R,0,0,q.width,q.height,cA,CA,q.data):t.texImage2D(n.TEXTURE_2D,R,w,q.width,q.height,0,cA,CA,q.data);_.generateMipmaps=!1}else lA?(yA&&t.texStorage2D(n.TEXTURE_2D,F,w,AA.width,AA.height),SA&&dA(_,AA,cA,CA)):t.texImage2D(n.TEXTURE_2D,0,w,AA.width,AA.height,0,cA,CA,AA.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){lA&&yA&&t.texStorage3D(n.TEXTURE_2D_ARRAY,F,w,aA[0].width,aA[0].height,AA.depth);for(let R=0,tA=aA.length;R<tA;R++)if(q=aA[R],_.format!==pe)if(cA!==null)if(lA){if(SA)if(_.layerUpdates.size>0){let Z=No(q.width,q.height,_.format,_.type);for(let $ of _.layerUpdates){let W=q.data.subarray($*Z/q.data.BYTES_PER_ELEMENT,($+1)*Z/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,R,0,0,$,q.width,q.height,1,cA,W)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,R,0,0,0,q.width,q.height,AA.depth,cA,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,R,w,q.width,q.height,AA.depth,0,q.data,0,0);else WA("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lA?SA&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,R,0,0,0,q.width,q.height,AA.depth,cA,CA,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,R,w,q.width,q.height,AA.depth,0,cA,CA,q.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{lA&&yA&&t.texStorage2D(n.TEXTURE_2D,F,w,aA[0].width,aA[0].height);for(let R=0,tA=aA.length;R<tA;R++)q=aA[R],_.format!==pe?cA!==null?lA?SA&&t.compressedTexSubImage2D(n.TEXTURE_2D,R,0,0,q.width,q.height,cA,q.data):t.compressedTexImage2D(n.TEXTURE_2D,R,w,q.width,q.height,0,q.data):WA("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lA?SA&&t.texSubImage2D(n.TEXTURE_2D,R,0,0,q.width,q.height,cA,CA,q.data):t.texImage2D(n.TEXTURE_2D,R,w,q.width,q.height,0,cA,CA,q.data)}else if(_.isDataArrayTexture)if(lA){if(yA&&t.texStorage3D(n.TEXTURE_2D_ARRAY,F,w,AA.width,AA.height,AA.depth),SA)if(_.layerUpdates.size>0){let R=No(AA.width,AA.height,_.format,_.type);for(let tA of _.layerUpdates){let Z=AA.data.subarray(tA*R/AA.data.BYTES_PER_ELEMENT,(tA+1)*R/AA.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tA,AA.width,AA.height,1,cA,CA,Z)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,AA.width,AA.height,AA.depth,cA,CA,AA.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,w,AA.width,AA.height,AA.depth,0,cA,CA,AA.data);else if(_.isData3DTexture)lA?(yA&&t.texStorage3D(n.TEXTURE_3D,F,w,AA.width,AA.height,AA.depth),SA&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,AA.width,AA.height,AA.depth,cA,CA,AA.data)):t.texImage3D(n.TEXTURE_3D,0,w,AA.width,AA.height,AA.depth,0,cA,CA,AA.data);else if(_.isFramebufferTexture){if(yA)if(lA)t.texStorage2D(n.TEXTURE_2D,F,w,AA.width,AA.height);else{let R=AA.width,tA=AA.height;for(let Z=0;Z<F;Z++)t.texImage2D(n.TEXTURE_2D,Z,w,R,tA,0,cA,CA,null),R>>=1,tA>>=1}}else if(_.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let R=n.canvas;if(R.getAttribute("content")!=="drawable"&&R.setAttribute("content","drawable"),AA.hasAttribute("drawable")||AA.setAttribute("drawable",""),AA.parentNode!==R){R.appendChild(AA),u.add(_),R.onpaint=W=>{let PA=W.changedElements;for(let kA of u)PA.includes(kA.image)&&(kA.needsUpdate=!0)},R.requestPaint();return}let tA;try{tA=R.getElementImageDefaultSize(AA)}catch(W){if(W.name!=="InvalidStateError")throw W;R.requestPaint();return}let Z=Math.ceil(tA.width),$=Math.ceil(tA.height);if(Z===0||$===0)return;(yA||M.__width!==Z||M.__height!==$)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Z,$,0,n.RGBA,n.UNSIGNED_BYTE,null),M.__width=Z,M.__height=$),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,AA,{width:Z,height:$}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(aA.length>0){if(lA&&yA){let R=HA(aA[0]);t.texStorage2D(n.TEXTURE_2D,F,w,R.width,R.height)}for(let R=0,tA=aA.length;R<tA;R++)q=aA[R],lA?SA&&t.texSubImage2D(n.TEXTURE_2D,R,0,0,cA,CA,q):t.texImage2D(n.TEXTURE_2D,R,w,cA,CA,q);_.generateMipmaps=!1}else if(lA){if(yA){let R=HA(AA);t.texStorage2D(n.TEXTURE_2D,F,w,R.width,R.height)}SA&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,cA,CA,AA)}else t.texImage2D(n.TEXTURE_2D,0,w,cA,CA,AA);T(_)&&_.mipmapsAutoUpdate===!0&&b(rA),fA.__version=oA.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function RA(M,_,N){if(_.image.length!==6)return;let rA=et(M,_),j=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+N);let oA=e.get(j);if(j.version!==oA.__version||rA===!0){t.activeTexture(n.TEXTURE0+N);let fA=st.getPrimaries(st.workingColorSpace),K=_.colorSpace===qe?null:st.getPrimaries(_.colorSpace),AA=_.colorSpace===qe||fA===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,AA);let cA=_.isCompressedTexture||_.image[0].isCompressedTexture,CA=_.image[0]&&_.image[0].isDataTexture,w=[];for(let $=0;$<6;$++)!cA&&!CA?w[$]=E(_.image[$],!0,i.maxCubemapSize):w[$]=CA?_.image[$].image:_.image[$],w[$]=zA(_,w[$]);let q=w[0],aA=s.convert(_.format,_.colorSpace),lA=s.convert(_.type),yA=S(_.internalFormat,aA,lA,_.normalized,_.colorSpace),SA=_.isVideoTexture!==!0,F=oA.__version===void 0||rA===!0,R=j.dataReady,tA=v(_,q);JA(n.TEXTURE_CUBE_MAP,_);let Z;if(_.isDepthTexture){if(yA=f(_.format===Ue,_.type),F)if(SA)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,yA,q.width,q.height);else for(let $=0;$<6;$++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,yA,q.width,q.height,0,aA,lA,null)}else if(cA){SA&&F&&t.texStorage2D(n.TEXTURE_CUBE_MAP,tA,yA,q.width,q.height);for(let $=0;$<6;$++){Z=w[$].mipmaps;for(let W=0;W<Z.length;W++){let PA=Z[W];_.format!==pe?aA!==null?SA?R&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,W,0,0,PA.width,PA.height,aA,PA.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,W,yA,PA.width,PA.height,0,PA.data):WA("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):SA?R&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,W,0,0,PA.width,PA.height,aA,lA,PA.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,W,yA,PA.width,PA.height,0,aA,lA,PA.data)}}}else{if(Z=_.mipmaps,SA&&F){Z.length>0&&tA++;let $=HA(w[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,tA,yA,$.width,$.height)}for(let $=0;$<6;$++)if(CA){SA?R&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,w[$].width,w[$].height,aA,lA,w[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,yA,w[$].width,w[$].height,0,aA,lA,w[$].data);for(let W=0;W<Z.length;W++){let kA=Z[W].image[$].image;SA?R&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,W+1,0,0,kA.width,kA.height,aA,lA,kA.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,W+1,yA,kA.width,kA.height,0,aA,lA,kA.data)}}else{SA?R&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,aA,lA,w[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,yA,aA,lA,w[$]);for(let W=0;W<Z.length;W++){let PA=Z[W];SA?R&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,W+1,0,0,aA,lA,PA.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,W+1,yA,aA,lA,PA.image[$])}}}T(_)&&_.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),oA.__version=j.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function gA(M,_,N,rA,j,oA){let fA=s.convert(N.format,N.colorSpace),K=s.convert(N.type),AA=S(N.internalFormat,fA,K,N.normalized,N.colorSpace),cA=e.get(_),CA=e.get(N);if(CA.__renderTarget=_,!cA.__hasExternalTextures){let w=Math.max(1,_.width>>oA),q=Math.max(1,_.height>>oA);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,oA,AA,w,q,_.depth,0,fA,K,null):t.texImage2D(j,oA,AA,w,q,0,fA,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,M),uA(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rA,j,CA.__webglTexture,0,at(_)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rA,j,CA.__webglTexture,oA),t.bindFramebuffer(n.FRAMEBUFFER,null)}function XA(M,_,N){if(n.bindRenderbuffer(n.RENDERBUFFER,M),_.depthBuffer){let rA=_.depthTexture,j=rA&&rA.isDepthTexture?rA.type:null,oA=f(_.stencilBuffer,j),fA=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;uA(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at(_),oA,_.width,_.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,at(_),oA,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,oA,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fA,n.RENDERBUFFER,M)}else{let rA=_.textures;for(let j=0;j<rA.length;j++){let oA=rA[j],fA=s.convert(oA.format,oA.colorSpace),K=s.convert(oA.type),AA=S(oA.internalFormat,fA,K,oA.normalized,oA.colorSpace);uA(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at(_),AA,_.width,_.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,at(_),AA,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,AA,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function DA(M,_,N){let rA=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,M),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=e.get(_.depthTexture);j.__renderTarget=_;let oA=rA?_.depthTexture.image[0]:_.depthTexture.image;(!j.__webglTexture||oA.width!==_.width||oA.height!==_.height)&&(oA.width=_.width,oA.height=_.height,_.depthTexture.needsUpdate=!0),rA?xA(_.depthTexture,0):_A(_.depthTexture,0);let fA=j.__webglTexture,K=at(_),AA=rA?n.TEXTURE_CUBE_MAP_POSITIVE_X+N:n.TEXTURE_2D,cA=_.depthTexture.format===Ue?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Te)uA(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,cA,AA,fA,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,cA,AA,fA,0);else if(_.depthTexture.format===Ue)uA(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,cA,AA,fA,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,cA,AA,fA,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ZA(M){let _=e.get(M),N=M.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==M.depthTexture){let rA=M.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),rA){let j=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,rA.removeEventListener("dispose",j)};rA.addEventListener("dispose",j),_.__depthDisposeCallback=j}_.__boundDepthTexture=rA}if(M.depthTexture&&!_.__autoAllocateDepthBuffer)if(N)for(let rA=0;rA<6;rA++)DA(_.__webglFramebuffer[rA],M,rA);else M.texture.mipmaps.length>0?DA(_.__webglFramebuffer[0],M,0):DA(_.__webglFramebuffer,M,0);else if(N){_.__webglDepthbuffer=[];for(let rA=0;rA<6;rA++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[rA]),_.__webglDepthbuffer[rA]===void 0)_.__webglDepthbuffer[rA]=n.createRenderbuffer(),XA(_.__webglDepthbuffer[rA],M,!1);else{let j=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oA=_.__webglDepthbuffer[rA];n.bindRenderbuffer(n.RENDERBUFFER,oA),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,oA)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),XA(_.__webglDepthbuffer,M,!1);else{let j=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oA=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oA),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,oA)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $A(M,_,N){let rA=e.get(M);_!==void 0&&gA(rA.__webglFramebuffer,M,M.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&ZA(M)}function nt(M){let _=M.texture,N=e.get(M),rA=e.get(_);M.addEventListener("dispose",Y),z(M);let j=M.textures,oA=M.isWebGLCubeRenderTarget===!0,fA=j.length>1;if(fA||(rA.__webglTexture===void 0&&(rA.__webglTexture=n.createTexture()),rA.__version=_.version,r.memory.textures++),oA){N.__webglFramebuffer=[];for(let K=0;K<6;K++)if(_.mipmaps.length>0){N.__webglFramebuffer[K]=[];for(let AA=0;AA<_.mipmaps.length;AA++)N.__webglFramebuffer[K][AA]=n.createFramebuffer()}else N.__webglFramebuffer[K]=n.createFramebuffer()}else{if(_.mipmaps.length>0){N.__webglFramebuffer=[];for(let K=0;K<_.mipmaps.length;K++)N.__webglFramebuffer[K]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(fA)for(let K=0,AA=j.length;K<AA;K++){let cA=e.get(j[K]);cA.__webglTexture===void 0&&(cA.__webglTexture=n.createTexture(),r.memory.textures++)}if(M.samples>0&&uA(M)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let AA=j[K];N.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[K]);let cA=s.convert(AA.format,AA.colorSpace),CA=s.convert(AA.type),w=S(AA.internalFormat,cA,CA,AA.normalized,AA.colorSpace,M.isXRRenderTarget===!0),q=at(M);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,w,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,N.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),M.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),XA(N.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oA){t.bindTexture(n.TEXTURE_CUBE_MAP,rA.__webglTexture),JA(n.TEXTURE_CUBE_MAP,_);for(let K=0;K<6;K++)if(_.mipmaps.length>0)for(let AA=0;AA<_.mipmaps.length;AA++)gA(N.__webglFramebuffer[K][AA],M,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,AA);else gA(N.__webglFramebuffer[K],M,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(_)?b(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(fA){for(let K=0,AA=j.length;K<AA;K++){let cA=j[K],CA=e.get(cA),w=n.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(w=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(w,CA.__webglTexture),JA(w,cA),gA(N.__webglFramebuffer,M,cA,n.COLOR_ATTACHMENT0+K,w,0),T(cA)&&b(w)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(K=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,rA.__webglTexture),JA(K,_),_.mipmaps.length>0)for(let AA=0;AA<_.mipmaps.length;AA++)gA(N.__webglFramebuffer[AA],M,_,n.COLOR_ATTACHMENT0,K,AA);else gA(N.__webglFramebuffer,M,_,n.COLOR_ATTACHMENT0,K,0);T(_)?b(K):_.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&ZA(M)}function U(M){let _=M.textures;for(let N=0,rA=_.length;N<rA;N++){let j=_[N];if(T(j)&&j.mipmapsAutoUpdate===!0){let oA=C(M),fA=e.get(j).__webglTexture;t.bindTexture(oA,fA),b(oA),t.unbindTexture()}}}let vt=[];function qA(M){if(M.samples>0){if(uA(M)===!1){let _=M.textures,N=M.width,rA=M.height,j=n.COLOR_BUFFER_BIT,oA=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fA=e.get(M),K=_.length>1;if(K)for(let cA=0;cA<_.length;cA++)t.bindFramebuffer(n.FRAMEBUFFER,fA.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+cA,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fA.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+cA,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fA.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fA.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fA.__webglFramebuffer);for(let cA=0;cA<_.length;cA++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fA.__webglColorRenderbuffer[cA]);let CA=e.get(_[cA]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,CA,0)}n.blitFramebuffer(0,0,N,rA,0,0,N,rA,j,n.NEAREST),o===!0&&(vt.length=0,vt.push(n.COLOR_ATTACHMENT0+cA),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&vt.push(oA),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let cA=0;cA<_.length;cA++){t.bindFramebuffer(n.FRAMEBUFFER,fA.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+cA,n.RENDERBUFFER,fA.__webglColorRenderbuffer[cA]);let CA=e.get(_[cA]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fA.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+cA,n.TEXTURE_2D,CA,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fA.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&o){let _=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function at(M){return Math.min(i.maxSamples,M.samples)}function uA(M){let _=e.get(M);return M.samples>0&&A.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ft(M){let _=r.render.frame;c.get(M)!==_&&(c.set(M,_),M.update())}function zA(M,_){let N=M.colorSpace,rA=M.format,j=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||N!==yi&&N!==qe&&(st.getTransfer(N)===ct?(rA!==pe||j!==Zt)&&WA("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):GA("WebGLTextures: Unsupported texture color space:",N)),_}function HA(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=IA,this.resetTextureUnits=sA,this.getTextureUnits=mA,this.setTextureUnits=bA,this.setTexture2D=_A,this.setTexture2DArray=TA,this.setTexture3D=NA,this.setTextureCube=xA,this.rebindTextures=$A,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=qA,this.setupDepthRenderbuffer=ZA,this.setupFrameBufferTexture=gA,this.useMultisampledRTT=uA,this.dispose=X}function Z1(n,A){function t(e,i=qe){let s,r=st.getTransfer(i);if(e===Zt)return n.UNSIGNED_BYTE;if(e===Tr)return n.UNSIGNED_SHORT_4_4_4_4;if(e===wr)return n.UNSIGNED_SHORT_5_5_5_1;if(e===yo)return n.UNSIGNED_INT_5_9_9_9_REV;if(e===vo)return n.UNSIGNED_INT_10F_11F_11F_REV;if(e===_o)return n.BYTE;if(e===xo)return n.SHORT;if(e===ai)return n.UNSIGNED_SHORT;if(e===Er)return n.INT;if(e===de)return n.UNSIGNED_INT;if(e===re)return n.FLOAT;if(e===fe)return n.HALF_FLOAT;if(e===Mo)return n.ALPHA;if(e===So)return n.RGB;if(e===pe)return n.RGBA;if(e===Te)return n.DEPTH_COMPONENT;if(e===Ue)return n.DEPTH_STENCIL;if(e===bo)return n.RED;if(e===Rr)return n.RED_INTEGER;if(e===un)return n.RG;if(e===Cr)return n.RG_INTEGER;if(e===Ir)return n.RGBA_INTEGER;if(e===$i||e===ji||e===As||e===ts)if(r===ct)if(s=A.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(e===$i)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===ji)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===As)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===ts)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=A.get("WEBGL_compressed_texture_s3tc"),s!==null){if(e===$i)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===ji)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===As)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===ts)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(e===Pr||e===Ur||e===Lr||e===Dr)if(s=A.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(e===Pr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===Ur)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===Lr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Dr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(e===Nr||e===Fr||e===Br||e===Or||e===zr||e===es||e===Vr)if(s=A.get("WEBGL_compressed_texture_etc"),s!==null){if(e===Nr||e===Fr)return r===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(e===Br)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(e===Or)return s.COMPRESSED_R11_EAC;if(e===zr)return s.COMPRESSED_SIGNED_R11_EAC;if(e===es)return s.COMPRESSED_RG11_EAC;if(e===Vr)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(e===kr||e===Gr||e===Hr||e===Wr||e===Xr||e===Qr||e===Yr||e===Jr||e===qr||e===Zr||e===Kr||e===$r||e===jr||e===Aa)if(s=A.get("WEBGL_compressed_texture_astc"),s!==null){if(e===kr)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===Gr)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Hr)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Wr)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Xr)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===Qr)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===Yr)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===Jr)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===qr)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===Zr)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===Kr)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===$r)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===jr)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===Aa)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(e===ta||e===ea||e===na)if(s=A.get("EXT_texture_compression_bptc"),s!==null){if(e===ta)return r===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===ea)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===na)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(e===ia||e===sa||e===ns||e===ra)if(s=A.get("EXT_texture_compression_rgtc"),s!==null){if(e===ia)return s.COMPRESSED_RED_RGTC1_EXT;if(e===sa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===ns)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===ra)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return e===Cn?n.UNSIGNED_INT_24_8:n[e]!==void 0?n[e]:null}return{convert:t}}var K1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$1=`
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

}`,Zo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(A,t){if(this.texture===null){let e=new Ui(A.texture);(A.depthNear!==t.depthNear||A.depthFar!==t.depthFar)&&(this.depthNear=A.depthNear,this.depthFar=A.depthFar),this.texture=e}}getMesh(A){if(this.texture!==null&&this.mesh===null){let t=A.cameras[0].viewport,e=new Ie({vertexShader:K1,fragmentShader:$1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Yt(new rn(20,20),e)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ko=class extends we{constructor(A,t){super();let e=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,u=null,h=null,d=null,g=null,y=typeof XRWebGLBinding<"u",p=new Zo,m={},E=t.getContextAttributes(),T=null,b=null,C=[],S=[],f=new pA,v=null,z=null,P=new Wt;P.viewport=new gt;let D=new Wt;D.viewport=new gt;let Y=[P,D],L=new vr,G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let _A=C[O];return _A===void 0&&(_A=new Kn,C[O]=_A),_A.getTargetRaySpace()},this.getControllerGrip=function(O){let _A=C[O];return _A===void 0&&(_A=new Kn,C[O]=_A),_A.getGripSpace()},this.getHand=function(O){let _A=C[O];return _A===void 0&&(_A=new Kn,C[O]=_A),_A.getHandSpace()};function eA(O){let _A=S.indexOf(O.inputSource);if(_A===-1)return;let TA=C[_A];TA!==void 0&&(TA.update(O.inputSource,O.frame,l||r),TA.dispatchEvent({type:O.type,data:O.inputSource}))}function H(){i.removeEventListener("select",eA),i.removeEventListener("selectstart",eA),i.removeEventListener("selectend",eA),i.removeEventListener("squeeze",eA),i.removeEventListener("squeezestart",eA),i.removeEventListener("squeezeend",eA),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",iA);for(let O=0;O<C.length;O++){let _A=S[O];_A!==null&&(S[O]=null,C[O].disconnect(_A))}G=null,X=null,p.reset();for(let O in m)delete m[O];if(A.setRenderTarget(T),d=null,h=null,u=null,i=null,b=null,IA.stop(),e.isPresenting=!1,A.setPixelRatio(v),A.setSize(f.width,f.height,!1),z!==null){let O=z.camera;O.fov=z.fov,O.zoom=z.zoom,O.updateProjectionMatrix(),z=null}e.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){s=O,e.isPresenting===!0&&WA("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,e.isPresenting===!0&&WA("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(T=A.getRenderTarget(),i.addEventListener("select",eA),i.addEventListener("selectstart",eA),i.addEventListener("selectend",eA),i.addEventListener("squeeze",eA),i.addEventListener("squeezestart",eA),i.addEventListener("squeezeend",eA),i.addEventListener("end",H),i.addEventListener("inputsourceschange",iA),E.xrCompatible!==!0&&await t.makeXRCompatible(),v=A.getPixelRatio(),A.getSize(f),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let TA=null,NA=null,xA=null;E.depth&&(xA=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,TA=E.stencil?Ue:Te,NA=E.stencil?Cn:de);let BA={colorFormat:t.RGBA8,depthFormat:xA,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(BA),i.updateRenderState({layers:[h]}),A.setPixelRatio(1),A.setSize(h.textureWidth,h.textureHeight,!1),b=new jt(h.textureWidth,h.textureHeight,{format:pe,type:Zt,depthTexture:new Ye(h.textureWidth,h.textureHeight,NA,void 0,void 0,void 0,void 0,void 0,void 0,TA),stencilBuffer:E.stencil,colorSpace:A.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let TA={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,TA),i.updateRenderState({baseLayer:d}),A.setPixelRatio(1),A.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new jt(d.framebufferWidth,d.framebufferHeight,{format:pe,type:Zt,colorSpace:A.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),IA.setContext(i),IA.start(),e.isPresenting=!0,e.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function iA(O){for(let _A=0;_A<O.removed.length;_A++){let TA=O.removed[_A],NA=S.indexOf(TA);NA>=0&&(S[NA]=null,C[NA].disconnect(TA))}for(let _A=0;_A<O.added.length;_A++){let TA=O.added[_A],NA=S.indexOf(TA);if(NA===-1){for(let BA=0;BA<C.length;BA++)if(BA>=S.length){S.push(TA),NA=BA;break}else if(S[BA]===null){S[BA]=TA,NA=BA;break}if(NA===-1)break}let xA=C[NA];xA&&xA.connect(TA)}}function J(O,_A){_A===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(_A.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;let _A=O.near,TA=O.far;p.texture!==null&&(p.depthNear>0&&(_A=p.depthNear),p.depthFar>0&&(TA=p.depthFar)),L.near=D.near=P.near=_A,L.far=D.far=P.far=TA,(G!==L.near||X!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),G=L.near,X=L.far),L.layers.mask=O.layers.mask|6,P.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let NA=O.parent,xA=L.cameras;J(L,NA);for(let BA=0;BA<xA.length;BA++)J(xA[BA],NA);L.projectionMatrix.copy(P.projectionMatrix),L.projectionMatrixInverse.copy(P.projectionMatrixInverse),z===null&&O.isPerspectiveCamera&&(z={camera:O,fov:O.fov,zoom:O.zoom}),sA(O,L,NA)};function sA(O,_A,TA){TA===null?O.matrix.copy(_A.matrixWorld):(O.matrix.copy(TA.matrixWorld),O.matrix.invert(),O.matrix.multiply(_A.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(_A.projectionMatrix),O.projectionMatrixInverse.copy(_A.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=qs*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return o},this.setFoveation=function(O){o=O,h!==null&&(h.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(O){return m[O]};let mA=null;function bA(O,_A){if(c=_A.getViewerPose(l||r),g=_A,c!==null){let TA=c.views;d!==null&&(A.setRenderTargetFramebuffer(b,d.framebuffer),A.setRenderTarget(b));let NA=!1;TA.length!==L.cameras.length&&(L.cameras.length=0,NA=!0);for(let OA=0;OA<TA.length;OA++){let JA=TA[OA],et=null;if(d!==null)et=d.getViewport(JA);else{let dA=u.getViewSubImage(h,JA);et=dA.viewport,OA===0&&(A.setRenderTargetTextures(b,dA.colorTexture,dA.depthStencilTexture),A.setRenderTarget(b))}let nA=Y[OA];nA===void 0&&(nA=new Wt,nA.layers.enable(OA),nA.viewport=new gt,Y[OA]=nA),nA.matrix.fromArray(JA.transform.matrix),nA.matrix.decompose(nA.position,nA.quaternion,nA.scale),nA.projectionMatrix.fromArray(JA.projectionMatrix),nA.projectionMatrixInverse.copy(nA.projectionMatrix).invert(),nA.viewport.set(et.x,et.y,et.width,et.height),OA===0&&(L.matrix.copy(nA.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),NA===!0&&L.cameras.push(nA)}let xA=i.enabledFeatures;if(xA&&xA.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){u=e.getBinding();let OA=u.getDepthInformation(TA[0]);OA&&OA.isValid&&OA.texture&&p.init(OA,i.renderState)}if(xA&&xA.includes("camera-access")&&y){A.state.unbindTexture(),u=e.getBinding();for(let OA=0;OA<TA.length;OA++){let JA=TA[OA].camera;if(JA){let et=m[JA];et||(et=new Ui,m[JA]=et);let nA=u.getCameraImage(JA);et.sourceTexture=nA}}}}for(let TA=0;TA<C.length;TA++){let NA=S[TA],xA=C[TA];NA!==null&&xA!==void 0&&xA.update(NA,_A,l||r)}mA&&mA(O,_A),_A.detectedPlanes&&e.dispatchEvent({type:"planesdetected",data:_A}),g=null}let IA=new Xc;IA.setAnimationLoop(bA),this.setAnimationLoop=function(O){mA=O},this.dispose=function(){}}},j1=new mt,th=new YA;th.set(-1,0,0,0,1,0,0,0,1);function Am(n,A){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function e(p,m){m.color.getRGB(p.fogColor.value,Uo(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,E,T,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),c(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),h(p,m),m.isMeshPhysicalMaterial&&d(p,m,b)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),y(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?o(p,m,E,T):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Jt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Jt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let E=A.get(m),T=E.envMap,b=E.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(j1.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(th),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function o(p,m,E,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*E,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,E){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let E=A.get(m).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:e,refreshMaterialUniforms:i}}function tm(n,A,t,e){let i={},s={};function r(E,T){let b=T.program;e.uniformBlockBinding(E,b,i[E.id])}function a(E,T){let b=i[E.id];b===void 0&&(g(E),b=o(E),i[E.id]=b,E.addEventListener("dispose",p));let C=T.program;e.updateUBOMapping(E,C);let S=A.render.frame;s[E.id]!==S&&(l(E),s[E.id]=S)}function o(E){let T=n.createBuffer(),b=E.__size,C=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,b,C),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function l(E){let T=i[E.id],b=E.uniforms,C=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let S=0,f=b.length;S<f;S++){let v=b[S];if(Array.isArray(v))for(let z=0,P=v.length;z<P;z++)c(v[z],S,z,C);else c(v,S,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(E,T,b,C){if(h(E,T,b,C)===!0){let S=E.__offset,f=E.value;if(Array.isArray(f)){let v=0;for(let z=0;z<f.length;z++){let P=f[z],D=y(P,!0);u(P,E.__data,v),v+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(f,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,E.__data)}}function u(E,T,b){typeof E=="number"||typeof E=="boolean"?T[b]=E:E.isMatrix3?(T[b]=E.elements[0],T[b+1]=E.elements[1],T[b+2]=E.elements[2],T[b+3]=0,T[b+4]=E.elements[3],T[b+5]=E.elements[4],T[b+6]=E.elements[5],T[b+7]=0,T[b+8]=E.elements[6],T[b+9]=E.elements[7],T[b+10]=E.elements[8],T[b+11]=0):ArrayBuffer.isView(E)?T.set(E.subarray(0,T.length-b),b):E.toArray(T,b)}function h(E,T,b,C){let S=E.value,f=T+"_"+b;if(Array.isArray(S)){C[f]===void 0&&(C[f]=[]);let v=C[f],z=!1;for(let P=0;P<S.length;P++)d(S[P],v,P)===!0&&(z=!0);return z}return d(S,C,f)}function d(E,T,b){if(T[b]===void 0)return typeof E=="number"||typeof E=="boolean"?T[b]=E:ArrayBuffer.isView(E)?T[b]=E.slice():T[b]=E.clone(),!0;{let C=T[b];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return T[b]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(C.equals(E)===!1)return C.copy(E),!0}}return!1}function g(E){let T=E.uniforms,b=0,C=16;for(let f=0,v=T.length;f<v;f++){let z=Array.isArray(T[f])?T[f]:[T[f]];for(let P=0,D=z.length;P<D;P++){let Y=z[P],L=Array.isArray(Y.value)?Y.value:[Y.value],G=Array.isArray(T[f])||Array.isArray(Y.value),X=b;for(let H=0,iA=L.length;H<iA;H++){let J=L[H],sA=y(J,G),mA=b%C,bA=mA%sA.boundary,IA=mA+bA;b+=bA,IA!==0&&C-IA<sA.storage&&(b+=C-IA),H===0&&(X=b),b+=sA.storage}let eA=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new eA((b-X)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=X}}let S=b%C;return S>0&&(b+=C-S),E.__size=b,E.__cache={},this}function y(E,T){let b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=16,b.storage=48):E.isMatrix4?(b.boundary=16,b.storage=64):E.isTexture?WA("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(b.boundary=16,b.storage=E.byteLength):WA("WebGLRenderer: Unsupported uniform value type.",E),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(E){let T=E.target;T.removeEventListener("dispose",p),n.deleteBuffer(i[T.id]),delete i[T.id],delete s[T.id]}function m(){for(let E in i)n.deleteBuffer(i[E]);i={},s={}}return{bind:r,update:a,dispose:m}}var em=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Le=null;function nm(){return Le===null&&(Le=new js(em,16,16,un,fe),Le.name="DFG_LUT",Le.minFilter=Xt,Le.magFilter=Xt,Le.wrapS=Se,Le.wrapT=Se,Le.generateMipmaps=!1,Le.needsUpdate=!0),Le}var fa=class{constructor(A={}){let{canvas:t=uc(),context:e=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Zt}=A;this.isWebGLRenderer=!0;let g;if(e!==null){if(typeof WebGLRenderingContext<"u"&&e instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=e.getContextAttributes().alpha}else g=r;let y=d,p=new Set([Ir,Cr,Rr]),m=new Set([Zt,de,ai,Cn,Tr,wr]),E=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,S=null,f=[],v=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pe,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,Y=null,L=null,G=null,X=null;this._outputColorSpace=Ht;let eA=0,H=0,iA=null,J=-1,sA=null,mA=new gt,bA=new gt,IA=null,O=new tt(0),_A=0,TA=t.width,NA=t.height,xA=1,BA=null,ut=null,OA=new gt(0,0,TA,NA),JA=new gt(0,0,TA,NA),et=!1,nA=new sn,dA=new Ar,hA=!1,RA=!1,gA=new mt,XA=new B,DA=new gt,ZA={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$A=!1;function nt(){return iA===null?xA:1}let U=e;function vt(x,I){return t.getContext(x,I)}let qA,at,uA,ft,zA,HA,M,_,N,rA,j,oA,fA,K,AA,cA,CA,w,q,aA,lA,yA,SA;try{let x={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",tA,!1),t.addEventListener("webglcontextrestored",Z,!1),t.addEventListener("webglcontextcreationerror",$,!1),U===null){let I="webgl2";if(U=vt(I,x),U===null)throw vt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}F()}catch(x){throw t.removeEventListener("webglcontextlost",tA,!1),t.removeEventListener("webglcontextrestored",Z,!1),t.removeEventListener("webglcontextcreationerror",$,!1),GA("WebGLRenderer: "+x.message),x}function F(){qA=new fp(U),qA.init(),lA=new Z1(U,qA),at=new np(U,qA,A,lA),uA=new J1(U,qA),at.reversedDepthBuffer&&h&&uA.buffers.depth.setReversed(!0),L=U.createFramebuffer(),G=U.createFramebuffer(),X=U.createFramebuffer(),ft=new gp(U),zA=new D1,HA=new q1(U,qA,uA,zA,at,lA,ft),M=new dp(P),_=new pu(U),yA=new tp(U,_),N=new pp(U,_,ft,yA),rA=new xp(U,N,_,yA,ft),w=new _p(U,at,HA),AA=new ip(zA),j=new L1(P,M,qA,at,yA,AA),oA=new Am(P,zA),fA=new F1,K=new G1(qA),CA=new Ap(P,M,uA,rA,g,o),cA=new Y1(P,rA,at),SA=new tm(U,ft,at,uA),q=new ep(U,qA,ft),aA=new mp(U,qA,ft),ft.programs=j.programs,P.capabilities=at,P.extensions=qA,P.properties=zA,P.renderLists=fA,P.shadowMap=cA,P.state=uA,P.info=ft}y!==Zt&&(z=new vp(y,t.width,t.height,a,i,s));let R=new Ko(P,U);this.xr=R,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let x=qA.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=qA.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return xA},this.setPixelRatio=function(x){x===void 0||x===xA||(xA=x,this.setSize(TA,NA,!1))},this.getSize=function(x){return x.set(TA,NA)},this.setSize=function(x,I,Q=!0){if(R.isPresenting){WA("WebGLRenderer: Can't change size while VR device is presenting.");return}TA=x,NA=I,t.width=Math.floor(x*xA),t.height=Math.floor(I*xA),Q===!0&&(t.style.width=x+"px",t.style.height=I+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,x,I)},this.getDrawingBufferSize=function(x){return x.set(TA*xA,NA*xA).floor()},this.setDrawingBufferSize=function(x,I,Q){TA=x,NA=I,xA=Q,t.width=Math.floor(x*Q),t.height=Math.floor(I*Q),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,x,I)},this.setEffects=function(x){if(y===Zt){GA("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let I=0;I<x.length;I++)if(x[I].isOutputPass===!0){WA("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(mA)},this.getViewport=function(x){return x.copy(OA)},this.setViewport=function(x,I,Q,V){x.isVector4?OA.set(x.x,x.y,x.z,x.w):OA.set(x,I,Q,V),uA.viewport(mA.copy(OA).multiplyScalar(nt()).round())},this.getScissor=function(x){return x.copy(JA)},this.setScissor=function(x,I,Q,V){x.isVector4?JA.set(x.x,x.y,x.z,x.w):JA.set(x,I,Q,V),uA.scissor(bA.copy(JA).multiplyScalar(nt()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(x){uA.setScissorTest(et=x)},this.setOpaqueSort=function(x){BA=x},this.setTransparentSort=function(x){ut=x},this.getClearColor=function(x){return x.copy(CA.getClearColor())},this.setClearColor=function(){CA.setClearColor(...arguments)},this.getClearAlpha=function(){return CA.getClearAlpha()},this.setClearAlpha=function(){CA.setClearAlpha(...arguments)},this.clear=function(x=!0,I=!0,Q=!0){let V=0;if(x){let k=!1;if(iA!==null){let vA=iA.texture.format;k=p.has(vA)}if(k){let vA=iA.texture.type,UA=m.has(vA),MA=CA.getClearColor(),wA=CA.getClearAlpha(),VA=MA.r,QA=MA.g,it=MA.b;UA?(E[0]=VA,E[1]=QA,E[2]=it,E[3]=wA,U.clearBufferuiv(U.COLOR,0,E)):(T[0]=VA,T[1]=QA,T[2]=it,T[3]=wA,U.clearBufferiv(U.COLOR,0,T))}else V|=U.COLOR_BUFFER_BIT}I&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),Y=x},this.dispose=function(){t.removeEventListener("webglcontextlost",tA,!1),t.removeEventListener("webglcontextrestored",Z,!1),t.removeEventListener("webglcontextcreationerror",$,!1),z!==null&&z.dispose(),CA.dispose(),fA.dispose(),K.dispose(),HA.dispose(),zA.dispose(),M.dispose(),rA.dispose(),N.dispose(),yA.dispose(),SA.dispose(),j.dispose(),R.dispose(),R.removeEventListener("sessionstart",Tt),R.removeEventListener("sessionend",ht),_t.stop()};function tA(x){x.preventDefault(),Co("WebGLRenderer: Context Lost."),D=!0}function Z(){Co("WebGLRenderer: Context Restored."),D=!1;let x=ft.autoReset,I=cA.enabled,Q=cA.autoUpdate,V=cA.needsUpdate,k=cA.type;F(),ft.autoReset=x,cA.enabled=I,cA.autoUpdate=Q,cA.needsUpdate=V,cA.type=k}function $(x){GA("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function W(x){let I=x.target;I.removeEventListener("dispose",W),PA(I)}function PA(x){kA(x),zA.remove(x)}function kA(x){let I=zA.get(x).programs;I!==void 0&&(I.forEach(function(Q){j.releaseProgram(Q)}),(x.isShaderMaterial||x.isNodeMaterial)&&j.releaseShaderCache(x))}this.renderBufferDirect=function(x,I,Q,V,k,vA){I===null&&(I=ZA);let UA=k.isMesh&&k.matrixWorld.determinantAffine()<0,MA=ne(x,I,Q,V,k);uA.setMaterial(V,UA);let wA=Q.index,VA=1;if(V.wireframe===!0){if(wA=N.getWireframeAttribute(Q),wA===void 0)return;VA=2}let QA=Q.drawRange,it=Q.attributes.position,FA=QA.start*VA,jA=(QA.start+QA.count)*VA;vA!==null&&(FA=Math.max(FA,vA.start*VA),jA=Math.min(jA,(vA.start+vA.count)*VA)),wA!==null?(FA=Math.max(FA,0),jA=Math.min(jA,wA.count)):it!=null&&(FA=Math.max(FA,0),jA=Math.min(jA,it.count));let bt=jA-FA;if(bt<0||bt===1/0)return;yA.setup(k,V,MA,Q,wA);let pt,dt=q;if(wA!==null&&(pt=_.get(wA),dt=aA,dt.setIndex(pt)),k.isMesh)V.wireframe===!0?(uA.setLineWidth(V.wireframeLinewidth*nt()),dt.setMode(U.LINES)):dt.setMode(U.TRIANGLES);else if(k.isLine){let Bt=V.linewidth;Bt===void 0&&(Bt=1),uA.setLineWidth(Bt*nt()),k.isLineSegments?dt.setMode(U.LINES):k.isLineLoop?dt.setMode(U.LINE_LOOP):dt.setMode(U.LINE_STRIP)}else k.isPoints?dt.setMode(U.POINTS):k.isSprite&&dt.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(qA.get("WEBGL_multi_draw"))dt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Bt=k._multiDrawStarts,LA=k._multiDrawCounts,Gt=k._multiDrawCount,lt=wA?_.get(wA).bytesPerElement:1,fn=zA.get(V).currentProgram.getUniforms();for(let Ot=0;Ot<Gt;Ot++)fn.setValue(U,"_gl_DrawID",Ot),dt.render(Bt[Ot]/lt,LA[Ot])}else if(k.isInstancedMesh)dt.renderInstances(FA,bt,k.count);else if(Q.isInstancedBufferGeometry){let Bt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,LA=Math.min(Q.instanceCount,Bt);dt.renderInstances(FA,bt,LA)}else dt.render(FA,bt)};function ot(x,I,Q,V){Y!==null&&x.isNodeMaterial&&Y.setObject(V,x),hA===!0&&AA.setState(x,Q,!1),x.transparent===!0&&x.side===ee&&x.forceSinglePass===!1?(x.side=Jt,x.needsUpdate=!0,Be(x,I,V),x.side=cn,x.needsUpdate=!0,Be(x,I,V),x.side=ee):Be(x,I,V)}this.compile=function(x,I,Q=null){Q===null&&(Q=x),Y!==null&&Y.renderStart(x,I,Q),S=K.get(Q),S.init(I),v.push(S),Q.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),x!==Q&&x.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),S.setupLights(),Y!==null&&Y.updateLights(S.state.lightsArray),RA=this.localClippingEnabled,hA=AA.init(this.clippingPlanes,RA),hA===!0&&AA.setGlobalState(this.clippingPlanes,I),Y!==null&&cA.render(S.state.shadowsArray,Q,I);let V=new Set;return x.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let vA=k.material;if(vA)if(Array.isArray(vA))for(let UA=0;UA<vA.length;UA++){let MA=vA[UA];ot(MA,Q,I,k),V.add(MA)}else ot(vA,Q,I,k),V.add(vA)}),S=v.pop(),Y!==null&&Y.renderEnd(),V},this.compileAsync=function(x,I,Q=null){let V=this.compile(x,I,Q);return new Promise(k=>{function vA(){if(V.forEach(function(UA){let wA=zA.get(UA).currentProgram;(wA===void 0||wA.isReady())&&V.delete(UA)}),V.size===0){k(x);return}setTimeout(vA,10)}qA.get("KHR_parallel_shader_compile")!==null?vA():setTimeout(vA,10)})};let Rt=null;function Et(x){Rt&&Rt(x)}function Tt(){_t.stop()}function ht(){_t.start()}let _t=new Xc;_t.setAnimationLoop(Et),typeof self<"u"&&_t.setContext(self),this.setAnimationLoop=function(x){Rt=x,R.setAnimationLoop(x),x===null?_t.stop():_t.start()},R.addEventListener("sessionstart",Tt),R.addEventListener("sessionend",ht),this.render=function(x,I){if(I!==void 0&&I.isCamera!==!0){GA("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;Y!==null&&Y.renderStart(x,I);let Q=R.enabled===!0&&R.isPresenting===!0,V=z!==null&&(iA===null||Q)&&z.begin(P,iA);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),R.enabled===!0&&R.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(R.cameraAutoUpdate===!0&&R.updateCamera(I),I=R.getCamera()),x.isScene===!0&&x.onBeforeRender(P,x,I,iA),S=K.get(x,v.length),S.init(I),S.state.textureUnits=HA.getTextureUnits(),v.push(S),gA.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?dA.setFromArrayCamera(I):nA.setFromProjectionMatrix(gA,se,I.reversedDepth),RA=this.localClippingEnabled,hA=AA.init(this.clippingPlanes,RA),C=fA.get(x,f.length),C.init(),f.push(C),this.info.render.frame++,R.enabled===!0&&R.isPresenting===!0){let UA=P.xr.getDepthSensingMesh();UA!==null&&wt(UA,I,-1/0,P.sortObjects)}wt(x,I,0,P.sortObjects),C.finish(),Y!==null&&Y.updateLights(S.state.lightsArray),P.sortObjects===!0&&C.sort(BA,ut),$A=R.enabled===!1||R.isPresenting===!1||R.hasDepthSensing()===!1,$A&&CA.addToRenderList(C,x),this.info.autoReset===!0&&this.info.reset(),hA===!0&&AA.beginShadows();let k=S.state.shadowsArray;if(cA.render(k,x,I),hA===!0&&AA.endShadows(),(V&&z.hasRenderPass())===!1){let UA=C.opaque,MA=C.transmissive;if(S.setupLights(),I.isArrayCamera){let wA=I.cameras;if(MA.length>0)for(let VA=0,QA=wA.length;VA<QA;VA++){let it=wA[VA];me(UA,MA,x,it)}$A&&CA.render(x);for(let VA=0,QA=wA.length;VA<QA;VA++){let it=wA[VA];Dt(C,x,it,it.viewport)}}else MA.length>0&&me(UA,MA,x,I),$A&&CA.render(x),Dt(C,x,I)}iA!==null&&H===0&&(HA.updateMultisampleRenderTarget(iA),HA.updateRenderTargetMipmap(iA)),V&&z.end(P),x.isScene===!0&&x.onAfterRender(P,x,I),yA.resetDefaultState(),J=-1,sA=null,v.pop(),v.length>0?(S=v[v.length-1],HA.setTextureUnits(S.state.textureUnits),hA===!0&&AA.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,f.pop(),f.length>0?C=f[f.length-1]:C=null,Y!==null&&Y.renderEnd()};function wt(x,I,Q,V){if(x.visible===!1)return;if(x.layers.test(I.layers)){if(x.isGroup)Q=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(I);else if(x.isLight)S.pushLight(x),x.castShadow&&S.pushShadow(x);else if(x.isSprite){let UA=I.isArrayCamera?dA:nA;if(!x.frustumCulled||x.intersectsFrustum(UA)){V&&DA.setFromMatrixPosition(x.matrixWorld).applyMatrix4(gA);let MA=rA.update(x),wA=x.material;wA.visible&&C.push(x,MA,wA,Q,DA.z,null,I)}}else if(x.isMesh||x.isLine||x.isPoints){let UA=I.isArrayCamera?dA:nA;if(!x.frustumCulled||x.intersectsFrustum(UA)){let MA=rA.update(x),wA=x.material;if(V&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),DA.copy(x.boundingSphere.center)):(MA.boundingSphere===null&&MA.computeBoundingSphere(),DA.copy(MA.boundingSphere.center)),DA.applyMatrix4(x.matrixWorld).applyMatrix4(gA)),Array.isArray(wA)){let VA=MA.groups;for(let QA=0,it=VA.length;QA<it;QA++){let FA=VA[QA],jA=wA[FA.materialIndex];jA&&jA.visible&&C.push(x,MA,jA,Q,DA.z,FA,I)}}else wA.visible&&C.push(x,MA,wA,Q,DA.z,null,I)}}}let vA=x.children;for(let UA=0,MA=vA.length;UA<MA;UA++)wt(vA[UA],I,Q,V)}function Dt(x,I,Q,V){let{opaque:k,transmissive:vA,transparent:UA}=x;S.setupLightsView(Q),hA===!0&&AA.setGlobalState(P.clippingPlanes,Q),V&&uA.viewport(mA.copy(V)),k.length>0&&Fe(k,I,Q),vA.length>0&&Fe(vA,I,Q),UA.length>0&&Fe(UA,I,Q),uA.buffers.depth.setTest(!0),uA.buffers.depth.setMask(!0),uA.buffers.color.setMask(!0),uA.setPolygonOffset(!1)}function me(x,I,Q,V){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let FA=qA.has("EXT_color_buffer_half_float")||qA.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new jt(1,1,{generateMipmaps:!0,type:FA?fe:Zt,minFilter:Rn,samples:Math.max(4,at.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let vA=S.state.transmissionRenderTarget[V.id],UA=V.viewport||mA;vA.setSize(UA.z*P.transmissionResolutionScale,UA.w*P.transmissionResolutionScale);let MA=P.getRenderTarget(),wA=P.getActiveCubeFace(),VA=P.getActiveMipmapLevel();P.setRenderTarget(vA),P.getClearColor(O),_A=P.getClearAlpha(),_A<1&&P.setClearColor(16777215,.5),P.clear(),$A&&CA.render(Q);let QA=P.toneMapping;P.toneMapping=Pe;let it=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),hA===!0&&AA.setGlobalState(P.clippingPlanes,V),Fe(x,Q,V),HA.updateMultisampleRenderTarget(vA),HA.updateRenderTargetMipmap(vA),qA.has("WEBGL_multisampled_render_to_texture")===!1){let FA=!1;for(let jA=0,bt=I.length;jA<bt;jA++){let pt=I[jA],{object:dt,geometry:Bt,material:LA,group:Gt}=pt;if(LA.side===ee&&dt.layers.test(V.layers)){let lt=LA.side;LA.side=Jt,LA.needsUpdate=!0,ge(dt,Q,V,Bt,LA,Gt),LA.side=lt,LA.needsUpdate=!0,FA=!0}}FA===!0&&(HA.updateMultisampleRenderTarget(vA),HA.updateRenderTargetMipmap(vA))}P.setRenderTarget(MA,wA,VA),P.setClearColor(O,_A),it!==void 0&&(V.viewport=it),P.toneMapping=QA}function Fe(x,I,Q){let V=I.isScene===!0?I.overrideMaterial:null;for(let k=0,vA=x.length;k<vA;k++){let UA=x[k],{object:MA,geometry:wA,group:VA}=UA,QA=UA.material;QA.allowOverride===!0&&V!==null&&(QA=V),MA.layers.test(Q.layers)&&ge(MA,I,Q,wA,QA,VA)}}function ge(x,I,Q,V,k,vA){Y!==null&&k.isNodeMaterial&&Y.setObject(x,k),x.onBeforeRender(P,I,Q,V,k,vA),x.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),k.onBeforeRender(P,I,Q,V,x,vA),k.transparent===!0&&k.side===ee&&k.forceSinglePass===!1?(k.side=Jt,k.needsUpdate=!0,P.renderBufferDirect(Q,I,V,k,x,vA),k.side=cn,k.needsUpdate=!0,P.renderBufferDirect(Q,I,V,k,x,vA),k.side=ee):P.renderBufferDirect(Q,I,V,k,x,vA),x.onAfterRender(P,I,Q,V,k,vA)}function Ze(x){let I=0;for(let Q of x)Q.texture!==null&&I++;return I}function Be(x,I,Q){I.isScene!==!0&&(I=ZA);let V=zA.get(x),k=S.state.lights,vA=S.state.shadowsArray,UA=k.state.version,MA=j.getParameters(x,k.state,vA,I,Q,S.state.lightProbeGridArray),wA=j.getProgramCacheKey(MA),VA=V.programs;V.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,V.fog=I.fog;let QA=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;V.envMap=M.get(x.envMap||V.environment,QA),V.envMapRotation=V.environment!==null&&x.envMap===null?I.environmentRotation:x.envMapRotation,VA===void 0&&(x.addEventListener("dispose",W),VA=new Map,V.programs=VA,V.programVariants=new Map);let it=VA.get(wA);if(it!==void 0){if(V.currentProgram===it&&V.lightsStateVersion===UA)return Pn(x,MA),it}else MA.uniforms=j.getUniforms(x),Y!==null&&x.isNodeMaterial&&Y.build(x,Q,MA),x.onBeforeCompile(MA,P),it=j.acquireProgram(MA,wA),VA.set(wA,it),V.uniforms=MA.uniforms;let FA=V.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(FA.clippingPlanes=AA.uniform),Pn(x,MA),V.needsLights=Ke(x),V.lightsStateVersion=UA,V.needsLights&&(FA.ambientLightColor.value=k.state.ambient,FA.sunLights.value=k.state.sun,FA.sunLightShadows.value=k.state.sunShadow,FA.directionalLights.value=k.state.directional,FA.directionalLightShadows.value=k.state.directionalShadow,FA.spotLights.value=k.state.spot,FA.spotLightShadows.value=k.state.spotShadow,FA.rectAreaLights.value=k.state.rectArea,FA.ltc_1.value=k.state.rectAreaLTC1,FA.ltc_2.value=k.state.rectAreaLTC2,FA.pointLights.value=k.state.point,FA.pointLightShadows.value=k.state.pointShadow,FA.hemisphereLights.value=k.state.hemi,FA.sunShadowMatrix.value=k.state.sunShadowMatrix,FA.sunShadowCascade.value=k.state.sunShadowCascade,FA.directionalShadowMatrix.value=k.state.directionalShadowMatrix,FA.spotLightMatrix.value=k.state.spotLightMatrix,FA.spotLightMap.value=k.state.spotLightMap,FA.pointShadowMatrix.value=k.state.pointShadowMatrix),V.numLightProbeGrids=Ze(S.state.lightProbeGridArray),V.currentProgram=it,V.uniformsList=null,it}function _e(x,I,Q,V,k){let vA=zA.get(x),UA=vA.currentProgram.id+","+V+","+k,MA=vA.programVariants.get(UA);return MA===void 0?(MA=Be(x,I,Q),vA.programVariants.set(UA,MA)):(vA.currentProgram=MA,vA.uniformsList=null,vA.outputColorSpace=V,vA.toneMapping=k),MA}function xe(x){if(x.uniformsList===null){let I=x.currentProgram.getUniforms();x.uniformsList=li.seqWithValue(I.seq,x.uniforms)}return x.uniformsList}function Pn(x,I){let Q=zA.get(x);Q.outputColorSpace=I.outputColorSpace,Q.batching=I.batching,Q.batchingColor=I.batchingColor,Q.instancing=I.instancing,Q.instancingColor=I.instancingColor,Q.instancingMorph=I.instancingMorph,Q.skinning=I.skinning,Q.morphTargets=I.morphTargets,Q.morphNormals=I.morphNormals,Q.morphColors=I.morphColors,Q.morphTargetsCount=I.morphTargetsCount,Q.numClippingPlanes=I.numClippingPlanes,Q.numIntersection=I.numClipIntersection,Q.vertexAlphas=I.vertexAlphas,Q.vertexTangents=I.vertexTangents,Q.toneMapping=I.toneMapping}function ne(x,I,Q,V,k){I.isScene!==!0&&(I=ZA),HA.resetTextureUnits();let vA=I.fog,UA=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?I.environment:null,MA=iA===null?P.outputColorSpace:iA.isXRRenderTarget===!0?iA.texture.colorSpace:st.workingColorSpace,wA=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,VA=M.get(V.envMap||UA,wA),QA=V.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,it=!!Q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),FA=!!Q.morphAttributes.position,jA=!!Q.morphAttributes.normal,bt=!!Q.morphAttributes.color,pt=Pe;V.toneMapped&&(iA===null||iA.isXRRenderTarget===!0)&&(pt=P.toneMapping);let dt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Bt=dt!==void 0?dt.length:0,LA=zA.get(V),Gt=S.state.lights;if(hA===!0&&(RA===!0||x!==sA)){let xt=x===sA&&V.id===J;AA.setState(V,x,xt)}let lt=!1,fn=!1;V.version===LA.__version?LA.needsLights&&LA.lightsStateVersion!==Gt.state.version||k.isBatchedMesh&&LA.batching===!1||!k.isBatchedMesh&&LA.batching===!0||k.isBatchedMesh&&LA.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&LA.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&LA.instancing===!1||!k.isInstancedMesh&&LA.instancing===!0||k.isSkinnedMesh&&LA.skinning===!1||!k.isSkinnedMesh&&LA.skinning===!0||k.isInstancedMesh&&LA.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&LA.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&LA.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&LA.instancingMorph===!1&&k.morphTexture!==null||LA.envMap!==VA||V.fog===!0&&LA.fog!==vA||LA.numClippingPlanes!==void 0&&(LA.numClippingPlanes!==AA.numPlanes||LA.numIntersection!==AA.numIntersection)||LA.vertexAlphas!==QA||LA.vertexTangents!==it||LA.morphTargets!==FA||LA.morphNormals!==jA||LA.morphColors!==bt||LA.morphTargetsCount!==Bt||LA.numLightProbeGrids!==Ze(S.state.lightProbeGridArray)?lt=!0:(LA.outputColorSpace!==MA||LA.toneMapping!==pt)&&(fn=!0):(lt=!0,LA.__version=V.version);let Ot=LA.currentProgram;(lt===!0||fn===!0)&&(Ot=fn===!0?_e(V,I,k,MA,pt):Be(V,I,k),Y&&V.isNodeMaterial&&Y.onUpdateProgram(V,Ot,LA));let ls=!1,$e=!1,pn=!1,rt=Ot.getUniforms(),Nt=LA.uniforms;if(uA.useProgram(Ot.program)&&(ls=!0,$e=!0,pn=!0),V.id!==J&&(J=V.id,$e=!0),ls||sA!==x){uA.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),rt.setValue(U,"projectionMatrix",x.projectionMatrix),rt.setValue(U,"viewMatrix",x.matrixWorldInverse);let Pt=rt.map.cameraPosition;Pt!==void 0&&Pt.setValue(U,XA.setFromMatrixPosition(x.matrixWorld)),at.logarithmicDepthBuffer&&rt.setValue(U,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&rt.setValue(U,"isOrthographic",x.isOrthographicCamera===!0),sA!==x&&(sA=x,$e=!0,pn=!0)}if(LA.needsLights&&(Gt.state.sunShadowMap.length>0&&rt.setValue(U,"sunShadowMap",Gt.state.sunShadowMap,HA),Gt.state.directionalShadowMap.length>0&&rt.setValue(U,"directionalShadowMap",Gt.state.directionalShadowMap,HA),Gt.state.spotShadowMap.length>0&&rt.setValue(U,"spotShadowMap",Gt.state.spotShadowMap,HA),Gt.state.pointShadowMap.length>0&&rt.setValue(U,"pointShadowMap",Gt.state.pointShadowMap,HA)),k.isSkinnedMesh){rt.setOptional(U,k,"bindMatrix"),rt.setOptional(U,k,"bindMatrixInverse");let xt=k.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),rt.setValue(U,"boneTexture",xt.boneTexture,HA))}k.isBatchedMesh&&(rt.setOptional(U,k,"batchingTexture"),rt.setValue(U,"batchingTexture",k._matricesTexture,HA),rt.setOptional(U,k,"batchingIdTexture"),rt.setValue(U,"batchingIdTexture",k._indirectTexture,HA),rt.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&rt.setValue(U,"batchingColorTexture",k._colorsTexture,HA));let ae=Q.morphAttributes;if((ae.position!==void 0||ae.normal!==void 0||ae.color!==void 0)&&w.update(k,Q,Ot),($e||LA.receiveShadow!==k.receiveShadow)&&(LA.receiveShadow=k.receiveShadow,rt.setValue(U,"receiveShadow",k.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&I.environment!==null&&(Nt.envMapIntensity.value=I.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=nm()),$e){if(rt.setValue(U,"toneMappingExposure",P.toneMappingExposure),LA.needsLights&&dn(Nt,pn),vA&&V.fog===!0&&oA.refreshFogUniforms(Nt,vA),oA.refreshMaterialUniforms(Nt,V,xA,NA,S.state.transmissionRenderTarget[x.id]),LA.needsLights&&LA.numLightProbeGrids>0){let xt=b,Pt=0;for(let ye of S.state.lightProbeGridArray)ye.texture!==null&&(xt.textures[Pt]=ye.texture,xt.min[Pt]=ye.boundingBox.min,xt.max[Pt]=ye.boundingBox.max,xt.resolution[Pt]=ye.resolution,xt.intensity[Pt]=ye.intensity,Pt++);for(let ye in xt)xt[ye].length=Pt;Nt.probesSH.value=xt.textures,Nt.probesMin.value=xt.min,Nt.probesMax.value=xt.max,Nt.probesResolution.value=xt.resolution,Nt.probesIntensity.value=xt.intensity}li.upload(U,xe(LA),Nt,HA)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(li.upload(U,xe(LA),Nt,HA),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&rt.setValue(U,"center",k.center),rt.setValue(U,"modelViewMatrix",k.modelViewMatrix),rt.setValue(U,"normalMatrix",k.normalMatrix),rt.setValue(U,"modelMatrix",k.matrixWorld),V.uniformsGroups!==void 0){let xt=V.uniformsGroups;for(let Pt=0,ye=xt.length;Pt<ye;Pt++){let $o=xt[Pt];SA.update($o,Ot),SA.bind($o,Ot)}}return Ot}function dn(x,I){x.ambientLightColor.needsUpdate=I,x.sunLights.needsUpdate=I,x.sunLightShadows.needsUpdate=I,x.directionalLights.needsUpdate=I,x.directionalLightShadows.needsUpdate=I,x.pointLights.needsUpdate=I,x.pointLightShadows.needsUpdate=I,x.spotLights.needsUpdate=I,x.spotLightShadows.needsUpdate=I,x.rectAreaLights.needsUpdate=I,x.hemisphereLights.needsUpdate=I}function Ke(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return eA},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return iA},this.setRenderTargetTextures=function(x,I,Q){let V=zA.get(x);V.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),zA.get(x.texture).__webglTexture=I,zA.get(x.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,I){let Q=zA.get(x);Q.__webglFramebuffer=I,Q.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(x,I=0,Q=0){iA=x,eA=I,H=Q;let V=null,k=!1,vA=!1;if(x){let MA=zA.get(x);if(MA.__useDefaultFramebuffer!==void 0){uA.bindFramebuffer(U.FRAMEBUFFER,MA.__webglFramebuffer),mA.copy(x.viewport),bA.copy(x.scissor),IA=x.scissorTest,uA.viewport(mA),uA.scissor(bA),uA.setScissorTest(IA),J=-1;return}else if(MA.__webglFramebuffer===void 0)HA.setupRenderTarget(x);else if(MA.__hasExternalTextures)HA.rebindTextures(x,zA.get(x.texture).__webglTexture,zA.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let QA=x.depthTexture;if(MA.__boundDepthTexture!==QA){if(QA!==null&&zA.has(QA)&&(x.width!==QA.image.width||x.height!==QA.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");HA.setupDepthRenderbuffer(x)}}let wA=x.texture;(wA.isData3DTexture||wA.isDataArrayTexture||wA.isCompressedArrayTexture)&&(vA=!0);let VA=zA.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(VA[I])?V=VA[I][Q]:V=VA[I],k=!0):x.samples>0&&HA.useMultisampledRTT(x)===!1?V=zA.get(x).__webglMultisampledFramebuffer:Array.isArray(VA)?V=VA[Q]:V=VA,mA.copy(x.viewport),bA.copy(x.scissor),IA=x.scissorTest}else mA.copy(OA).multiplyScalar(xA).round(),bA.copy(JA).multiplyScalar(xA).round(),IA=et;if(Q!==0&&(V=L),uA.bindFramebuffer(U.FRAMEBUFFER,V)&&uA.drawBuffers(x,V),uA.viewport(mA),uA.scissor(bA),uA.setScissorTest(IA),k){let MA=zA.get(x.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+I,MA.__webglTexture,Q)}else if(vA){let MA=I;for(let wA=0;wA<x.textures.length;wA++){let VA=zA.get(x.textures[wA]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+wA,VA.__webglTexture,Q,MA)}}else if(x!==null&&Q!==0){let MA=zA.get(x.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,MA.__webglTexture,Q)}J=-1};function Ct(x){let I=zA.get(x);return(I.__readFormat!==x.format||I.__readType!==x.type)&&(I.__readFormat=x.format,I.__readType=x.type,I.__formatReadable=at.textureFormatReadable(x.format),I.__typeReadable=at.textureTypeReadable(x.type)),I}this.readRenderTargetPixels=function(x,I,Q,V,k,vA,UA,MA=0){if(!(x&&x.isWebGLRenderTarget)){GA("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wA=zA.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&UA!==void 0&&(wA=wA[UA]),Array.isArray(wA)&&(wA=wA[0]),wA){let VA=uA.getBoundFramebuffer(U.READ_FRAMEBUFFER);uA.bindFramebuffer(U.READ_FRAMEBUFFER,wA);try{let QA=x.textures[MA],it=QA.format,FA=QA.type;x.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+MA);let jA=Ct(QA);if(jA.__formatReadable===!1){GA("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jA.__typeReadable===!1){GA("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=x.width-V&&Q>=0&&Q<=x.height-k&&U.readPixels(I,Q,V,k,lA.convert(it),lA.convert(FA),vA)}finally{uA.bindFramebuffer(U.READ_FRAMEBUFFER,VA)}}},this.readRenderTargetPixelsAsync=async function(x,I,Q,V,k,vA,UA,MA=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wA=zA.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&UA!==void 0&&(wA=wA[UA]),Array.isArray(wA)&&(wA=wA[0]),wA)if(I>=0&&I<=x.width-V&&Q>=0&&Q<=x.height-k){let VA=uA.getBoundFramebuffer(U.READ_FRAMEBUFFER);uA.bindFramebuffer(U.READ_FRAMEBUFFER,wA);let QA=x.textures[MA],it=QA.format,FA=QA.type;x.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+MA);let jA=Ct(QA);if(jA.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jA.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.bufferData(U.PIXEL_PACK_BUFFER,vA.byteLength,U.STREAM_READ),U.readPixels(I,Q,V,k,lA.convert(it),lA.convert(FA),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),uA.bindFramebuffer(U.READ_FRAMEBUFFER,VA);let pt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await fc(U,pt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,vA),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(bt),U.deleteSync(pt),vA}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,I=null,Q=0){let V=Math.pow(2,-Q),k=Math.floor(x.image.width*V),vA=Math.floor(x.image.height*V),UA=I!==null?I.x:0,MA=I!==null?I.y:0;HA.setTexture2D(x,0),uA.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,Q,0,0,UA,MA,k,vA),uA.unbindTexture()},this.copyTextureToTexture=function(x,I,Q=null,V=null,k=0,vA=0){let UA,MA,wA,VA,QA,it,FA,jA,bt,pt=x.isCompressedTexture?x.mipmaps[vA]:x.image;if(Q!==null)UA=Q.max.x-Q.min.x,MA=Q.max.y-Q.min.y,wA=Q.isBox3?Q.max.z-Q.min.z:1,VA=Q.min.x,QA=Q.min.y,it=Q.isBox3?Q.min.z:0;else{let rt=Math.pow(2,-k);UA=Math.floor(x.width*rt),MA=Math.floor(x.height*rt),x.isDataArrayTexture?wA=pt.depth:x.isData3DTexture?wA=Math.floor(pt.depth*rt):wA=1,VA=0,QA=0,it=0}V!==null?(FA=V.x,jA=V.y,bt=V.z):(FA=0,jA=0,bt=0);let dt=lA.convert(I.format),Bt=lA.convert(I.type),LA;I.isData3DTexture?(HA.setTexture3D(I,0),LA=U.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(HA.setTexture2DArray(I,0),LA=U.TEXTURE_2D_ARRAY):(HA.setTexture2D(I,0),LA=U.TEXTURE_2D),uA.activeTexture(U.TEXTURE0),uA.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,I.flipY),uA.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),uA.pixelStorei(U.UNPACK_ALIGNMENT,I.unpackAlignment);let Gt=uA.getParameter(U.UNPACK_ROW_LENGTH),lt=uA.getParameter(U.UNPACK_IMAGE_HEIGHT),fn=uA.getParameter(U.UNPACK_SKIP_PIXELS),Ot=uA.getParameter(U.UNPACK_SKIP_ROWS),ls=uA.getParameter(U.UNPACK_SKIP_IMAGES);uA.pixelStorei(U.UNPACK_ROW_LENGTH,pt.width),uA.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pt.height),uA.pixelStorei(U.UNPACK_SKIP_PIXELS,VA),uA.pixelStorei(U.UNPACK_SKIP_ROWS,QA),uA.pixelStorei(U.UNPACK_SKIP_IMAGES,it);let $e=x.isDataArrayTexture||x.isData3DTexture,pn=I.isDataArrayTexture||I.isData3DTexture;if(x.isDepthTexture){let rt=zA.get(x),Nt=zA.get(I),ae=zA.get(rt.__renderTarget),xt=zA.get(Nt.__renderTarget);uA.bindFramebuffer(U.READ_FRAMEBUFFER,ae.__webglFramebuffer),uA.bindFramebuffer(U.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Pt=0;Pt<wA;Pt++)$e&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zA.get(x).__webglTexture,k,it+Pt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zA.get(I).__webglTexture,vA,bt+Pt)),U.blitFramebuffer(VA,QA,VA+UA,QA+MA,FA,jA,FA+UA,jA+MA,U.DEPTH_BUFFER_BIT,U.NEAREST);uA.bindFramebuffer(U.READ_FRAMEBUFFER,null),uA.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||x.isRenderTargetTexture||zA.has(x)){let rt=zA.get(x),Nt=zA.get(I);uA.bindFramebuffer(U.READ_FRAMEBUFFER,G),uA.bindFramebuffer(U.DRAW_FRAMEBUFFER,X);for(let ae=0;ae<wA;ae++)$e?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,rt.__webglTexture,k,it+ae):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,rt.__webglTexture,k),pn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nt.__webglTexture,vA,bt+ae):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Nt.__webglTexture,vA),k!==0?U.blitFramebuffer(VA,QA,VA+UA,QA+MA,FA,jA,FA+UA,jA+MA,U.COLOR_BUFFER_BIT,U.NEAREST):pn?U.copyTexSubImage3D(LA,vA,FA,jA,bt+ae,VA,QA,UA,MA):U.copyTexSubImage2D(LA,vA,FA,jA,VA,QA,UA,MA);uA.bindFramebuffer(U.READ_FRAMEBUFFER,null),uA.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else pn?x.isDataTexture||x.isData3DTexture?U.texSubImage3D(LA,vA,FA,jA,bt,UA,MA,wA,dt,Bt,pt.data):I.isCompressedArrayTexture?U.compressedTexSubImage3D(LA,vA,FA,jA,bt,pt.width,pt.height,wA,dt,pt.data):U.texSubImage3D(LA,vA,FA,jA,bt,UA,MA,wA,dt,Bt,pt):x.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,vA,FA,jA,UA,MA,dt,Bt,pt.data):x.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,vA,FA,jA,pt.width,pt.height,dt,pt.data):U.texSubImage2D(U.TEXTURE_2D,vA,FA,jA,UA,MA,dt,Bt,pt);uA.pixelStorei(U.UNPACK_ROW_LENGTH,Gt),uA.pixelStorei(U.UNPACK_IMAGE_HEIGHT,lt),uA.pixelStorei(U.UNPACK_SKIP_PIXELS,fn),uA.pixelStorei(U.UNPACK_SKIP_ROWS,Ot),uA.pixelStorei(U.UNPACK_SKIP_IMAGES,ls),vA===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&U.generateMipmap(LA),uA.unbindTexture()},this.initRenderTarget=function(x){zA.get(x).__webglFramebuffer===void 0&&HA.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?HA.setTextureCube(x,0):x.isData3DTexture?HA.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?HA.setTexture2DArray(x,0):HA.setTexture2D(x,0),uA.unbindTexture()},this.resetState=function(){eA=0,H=0,iA=null,uA.reset(),yA.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return se}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(A){this._outputColorSpace=A;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(A),t.unpackColorSpace=st._getUnpackColorSpace()}};var eh={type:"FeatureCollection",features:[{type:"Feature",properties:{r:"KALIMANTAN",p:"Kalimantan Timur"},geometry:{type:"MultiPolygon",coordinates:[[[[117.705,4.165],[117.84,4.04],[117.935,4.06],[117.905,4.155],[117.705,4.165]]],[[[116.575,-2.365],[116.605,-2.225],[116.53,-2.17],[116.395,-2.19],[116.36,-2.095],[116.465,-2.02],[116.465,-1.905],[116.325,-1.705],[116.555,-1.605],[116.54,-1.48],[116.61,-1.42],[116.76,-1.365],[116.82,-1.26],[116.96,-1.24],[117.025,-1.205],[117.165,-.98],[117.25,-.91],[117.3,-.815],[117.365,-.88],[117.45,-.865],[117.49,-.8],[117.615,-.785],[117.54,-.695],[117.575,-.63],[117.595,-.425],[117.475,-.51],[117.49,-.385],[117.435,-.265],[117.485,-.09],[117.53,-.03],[117.475,.06],[117.515,.29],[117.62,.425],[117.62,.5],[117.725,.655],[117.745,.74],[117.81,.81],[117.915,.84],[117.995,.79],[118.03,.86],[117.975,.985],[118.19,.875],[118.43,.84],[118.565,.805],[118.685,.845],[118.8,.805],[119.005,.96],[119.005,1.04],[118.935,1.075],[118.855,1.06],[118.775,1.2],[118.615,1.35],[118.525,1.375],[118.425,1.485],[118.125,1.655],[118.01,1.785],[117.925,1.82],[117.87,1.925],[117.86,2.04],[117.975,2.19],[118.09,2.26],[118.065,2.365],[117.825,2.605],[117.785,2.76],[117.635,2.81],[117.655,2.995],[117.615,3.085],[117.48,3.1],[117.455,3.17],[117.355,3.185],[117.37,3.305],[117.44,3.375],[117.445,3.435],[117.325,3.435],[117.2,3.555],[117.22,3.645],[117.43,3.635],[117.495,3.61],[117.545,3.665],[117.65,3.63],[117.75,3.635],[117.825,3.705],[117.775,3.8],[117.52,4.05],[117.51,4.125],[117.355,4.26],[117.215,4.355],[117.165,4.335],[116.805,4.33],[116.68,4.34],[116.495,4.325],[116.39,4.295],[116.31,4.385],[116.23,4.355],[116.125,4.38],[116.02,4.27],[115.985,4.32],[115.88,4.35],[115.815,4.28],[115.645,4.17],[115.62,4.04],[115.54,3.9],[115.59,3.86],[115.55,3.71],[115.55,3.605],[115.6,3.44],[115.52,3.355],[115.485,3.205],[115.515,3.155],[115.465,3.03],[115.34,2.99],[115.24,3.04],[115.065,2.83],[115.055,2.61],[115.16,2.59],[115.195,2.49],[115.125,2.48],[114.92,2.295],[114.78,2.245],[114.755,2.135],[114.78,2.035],[114.845,2.025],[114.83,1.905],[114.67,1.82],[114.67,1.695],[114.565,1.535],[114.57,1.47],[114.5,1.435],[114.4,1.505],[114.205,1.44],[114.19,1.215],[113.865,.975],[113.865,.9],[113.95,.86],[113.92,.735],[113.775,.56],[113.97,.605],[114.035,.645],[114.185,.65],[114.38,.59],[114.665,.62],[114.735,.675],[114.975,.735],[115.055,.635],[115.075,.535],[114.97,.365],[114.955,.285],[115.02,.06],[114.965,-.1],[115.005,-.18],[115.085,-.12],[115.185,.005],[115.275,.03],[115.345,0],[115.275,-.22],[115.275,-.31],[115.33,-.51],[115.38,-.58],[115.415,-.775],[115.46,-.885],[115.63,-.98],[115.74,-1.105],[115.805,-1.085],[115.8,-1.295],[115.72,-1.425],[115.68,-1.425],[115.605,-1.465],[115.69,-1.635],[115.74,-1.785],[115.75,-2],[115.83,-2.045],[115.815,-2.185],[115.875,-2.35],[115.995,-2.27],[116.045,-2.29],[116.39,-2.315],[116.575,-2.365]]],[[[117.625,3.44],[117.54,3.43],[117.57,3.315],[117.665,3.27],[117.68,3.415],[117.625,3.44]]],[[[117.515,3.475],[117.395,3.565],[117.27,3.595],[117.255,3.505],[117.515,3.475]]],[[[117.7,4.11],[117.595,4.065],[117.665,3.985],[117.74,4.025],[117.7,4.11]]]]}},{type:"Feature",properties:{r:"JAWA TIMUR",p:"Nusa Tenggara Timur"},geometry:{type:"MultiPolygon",coordinates:[[[[124.26,-9.5],[124.195,-9.375],[124.12,-9.425],[123.99,-9.35],[123.865,-9.49],[123.69,-9.61],[123.65,-9.89],[123.59,-9.93],[123.575,-10.015],[123.745,-10.05],[123.75,-10.1],[123.545,-10.185],[123.495,-10.245],[123.515,-10.335],[123.615,-10.365],[123.825,-10.365],[123.935,-10.295],[124.035,-10.275],[124.12,-10.175],[124.42,-10.165],[124.5,-10.11],[124.54,-10.035],[124.735,-9.9],[124.845,-9.75],[124.97,-9.66],[125,-9.535],[125.06,-9.485],[125.02,-9.34],[124.975,-9.305],[124.975,-9.19],[125.145,-9.19],[125.16,-9.06],[125.05,-9.035],[124.95,-9.08],[124.87,-8.995],[124.69,-9.07],[124.565,-9.17],[124.45,-9.18],[124.43,-9.29],[124.35,-9.375],[124.31,-9.49],[124.26,-9.5]]],[[[120.79,-9.96],[120.67,-9.885],[120.58,-9.735],[120.435,-9.63],[120.33,-9.67],[120.255,-9.615],[120.245,-9.51],[120.07,-9.44],[119.945,-9.29],[119.82,-9.38],[119.68,-9.37],[119.63,-9.34],[119.53,-9.375],[119.455,-9.36],[119.17,-9.385],[119.025,-9.44],[118.94,-9.57],[119.035,-9.675],[119.175,-9.74],[119.285,-9.74],[119.405,-9.79],[119.475,-9.75],[119.675,-9.8],[119.695,-9.855],[119.975,-9.99],[120.085,-10.165],[120.155,-10.22],[120.39,-10.265],[120.45,-10.31],[120.565,-10.23],[120.71,-10.205],[120.825,-10.09],[120.79,-9.96]]],[[[119.725,-8.62],[119.625,-8.715],[119.725,-8.76],[119.725,-8.62]]],[[[119.56,-8.52],[119.425,-8.49],[119.38,-8.575],[119.445,-8.68],[119.56,-8.52]]],[[[123.35,-8.27],[123.235,-8.235],[123.125,-8.26],[123.035,-8.33],[123.04,-8.41],[123.32,-8.385],[123.35,-8.27]]],[[[123.025,-8.29],[122.98,-8.145],[122.865,-8.07],[122.795,-8.11],[122.79,-8.23],[122.875,-8.185],[122.88,-8.285],[122.76,-8.36],[122.6,-8.395],[122.495,-8.475],[122.5,-8.575],[122.29,-8.635],[122.14,-8.54],[122.025,-8.5],[122.03,-8.43],[121.895,-8.495],[121.835,-8.475],[121.68,-8.51],[121.51,-8.6],[121.38,-8.57],[121.29,-8.475],[121.03,-8.395],[120.975,-8.335],[120.745,-8.33],[120.655,-8.26],[120.455,-8.275],[120.275,-8.27],[120.215,-8.295],[120.11,-8.39],[119.92,-8.46],[119.805,-8.595],[119.825,-8.78],[119.975,-8.815],[120.13,-8.77],[120.245,-8.825],[120.38,-8.795],[120.595,-8.795],[120.64,-8.845],[120.765,-8.865],[120.835,-8.815],[120.925,-8.925],[121.065,-8.94],[121.165,-8.895],[121.34,-8.92],[121.395,-8.795],[121.69,-8.85],[121.795,-8.885],[122.005,-8.8],[122.115,-8.73],[122.255,-8.75],[122.41,-8.74],[122.565,-8.67],[122.805,-8.61],[122.85,-8.55],[122.805,-8.485],[122.905,-8.445],[122.905,-8.365],[123,-8.34],[123.025,-8.29]]],[[[123.39,-10.59],[123.395,-10.51],[123.335,-10.49],[123.225,-10.545],[123.16,-10.635],[123.05,-10.71],[122.815,-10.78],[122.84,-10.92],[122.97,-10.905],[122.99,-10.865],[123.21,-10.815],[123.245,-10.74],[123.35,-10.675],[123.39,-10.59]]],[[[121.94,-10.43],[121.86,-10.44],[121.73,-10.595],[121.86,-10.605],[121.99,-10.52],[121.94,-10.43]]],[[[123.465,-10.15],[123.405,-10.16],[123.32,-10.27],[123.39,-10.33],[123.495,-10.2],[123.465,-10.15]]],[[[123.93,-8.225],[123.8,-8.18],[123.645,-8.275],[123.605,-8.365],[123.515,-8.335],[123.36,-8.41],[123.225,-8.525],[123.325,-8.535],[123.4,-8.585],[123.575,-8.49],[123.655,-8.405],[123.73,-8.395],[123.775,-8.305],[123.94,-8.265],[123.93,-8.225]]],[[[124.31,-8.22],[124.26,-8.18],[124.095,-8.375],[124.06,-8.305],[123.985,-8.34],[124.085,-8.555],[124.165,-8.53],[124.21,-8.425],[124.3,-8.32],[124.31,-8.22]]],[[[125.135,-8.215],[125.095,-8.16],[124.665,-8.17],[124.57,-8.13],[124.45,-8.15],[124.395,-8.22],[124.41,-8.305],[124.335,-8.415],[124.42,-8.465],[124.65,-8.405],[124.765,-8.41],[125.125,-8.35],[125.135,-8.215]]]]}},{type:"Feature",properties:{r:"KALIMANTAN",p:"Kalimantan Barat"},geometry:{type:"MultiPolygon",coordinates:[[[[114.205,1.44],[114.055,1.465],[113.91,1.44],[113.81,1.34],[113.65,1.235],[113.505,1.315],[113.4,1.295],[113.325,1.35],[113.16,1.39],[113.09,1.43],[112.975,1.415],[113.025,1.535],[112.855,1.585],[112.77,1.55],[112.47,1.57],[112.18,1.45],[112.185,1.37],[112.1,1.155],[111.91,1.115],[111.825,1.01],[111.765,.995],[111.655,1.03],[111.54,1],[111.35,1.015],[111.2,1.075],[110.855,.995],[110.785,.91],[110.615,.895],[110.555,.85],[110.425,.91],[110.35,.985],[110.255,1.04],[110.17,1.175],[110.095,1.19],[109.975,1.29],[109.935,1.38],[109.845,1.405],[109.675,1.575],[109.64,1.635],[109.645,1.76],[109.545,1.815],[109.53,1.89],[109.56,1.99],[109.34,1.935],[109.35,1.81],[109.255,1.67],[109.095,1.56],[109.06,1.5],[109.06,1.385],[108.925,1.14],[108.98,.995],[108.94,.885],[108.855,.83],[108.875,.715],[108.925,.64],[108.91,.53],[108.945,.445],[108.92,.34],[109.1,.245],[109.165,.11],[109.155,.02],[109.185,-.08],[109.175,-.21],[109.09,-.285],[109.125,-.5],[109.26,-.59],[109.345,-.585],[109.365,-.65],[109.245,-.695],[109.275,-.855],[109.405,-.91],[109.44,-.845],[109.58,-.895],[109.6,-.95],[109.675,-.985],[109.735,-.955],[109.835,-1.085],[109.925,-1.105],[109.93,-1.225],[110.03,-1.285],[110.07,-1.435],[110.035,-1.645],[109.995,-1.73],[109.92,-1.77],[109.955,-1.875],[110.075,-1.92],[110.13,-2.07],[110.095,-2.195],[110.14,-2.29],[110.16,-2.435],[110.22,-2.535],[110.205,-2.64],[110.245,-2.785],[110.205,-2.895],[110.265,-3.005],[110.51,-2.875],[110.615,-2.91],[110.66,-3.08],[110.795,-2.945],[110.96,-2.885],[111.065,-2.765],[111.14,-2.735],[111.14,-2.405],[111.01,-2.125],[110.995,-1.985],[111.025,-1.865],[111.015,-1.66],[110.92,-1.615],[111.01,-1.525],[111.135,-1.53],[111.24,-1.42],[111.325,-1.375],[111.415,-1.27],[111.575,-1.185],[111.585,-1.1],[111.65,-1.015],[111.97,-.825],[112.06,-.795],[112.12,-.735],[112.38,-.755],[112.495,-.7],[112.58,-.705],[112.755,-.635],[113.005,-.52],[113.085,-.52],[113.16,-.47],[113.255,-.55],[113.3,-.425],[113.25,-.36],[113.325,-.25],[113.43,-.19],[113.48,-.05],[113.455,.065],[113.325,.245],[113.415,.275],[113.53,.26],[113.625,.31],[113.645,.41],[113.775,.56],[113.92,.735],[113.95,.86],[113.865,.9],[113.865,.975],[114.19,1.215],[114.205,1.44]]],[[[108.965,-1.575],[108.9,-1.535],[108.805,-1.565],[108.83,-1.66],[108.935,-1.64],[108.965,-1.575]]],[[[109.76,-1.105],[109.76,-1.03],[109.705,-.985],[109.655,-1.005],[109.59,-.97],[109.45,-1.005],[109.445,-1.17],[109.415,-1.255],[109.48,-1.3],[109.7,-1.19],[109.76,-1.105]]]]}},{type:"Feature",properties:{r:"",p:"Papua"},geometry:{type:"MultiPolygon",coordinates:[[[[134.875,-4.255],[135.185,-4.45],[135.27,-4.46],[135.43,-4.43],[135.725,-4.495],[135.795,-4.485],[135.97,-4.52],[136.035,-4.585],[136.265,-4.675],[136.355,-4.675],[136.82,-4.93],[136.955,-4.925],[137.265,-5],[137.37,-5.045],[137.58,-5.18],[137.705,-5.22],[137.82,-5.365],[137.915,-5.385],[137.985,-5.47],[138.11,-5.535],[138.06,-5.575],[138.07,-5.73],[138.16,-5.775],[138.27,-5.885],[138.275,-5.945],[138.365,-6.09],[138.39,-6.235],[138.465,-6.4],[138.68,-6.605],[138.675,-6.695],[138.82,-6.805],[138.74,-6.895],[138.58,-6.89],[138.57,-6.94],[138.76,-7.115],[138.905,-7.2],[138.69,-7.195],[138.885,-7.36],[138.96,-7.505],[139.095,-7.56],[139.005,-7.755],[138.995,-7.865],[138.91,-7.925],[138.905,-8.045],[138.92,-8.08],[138.86,-8.1],[138.84,-8.14],[138.915,-8.29],[139.09,-8.135],[139.2,-8.095],[139.355,-8.2],[139.515,-8.18],[139.63,-8.125],[139.93,-8.11],[140.03,-8.245],[140.25,-8.41],[140.505,-8.64],[140.62,-8.805],[140.855,-9.05],[140.975,-9.105],[140.975,-7.96],[140.975,-6.895],[140.915,-6.865],[140.85,-6.705],[140.86,-6.61],[140.945,-6.51],[140.975,-6.335],[140.975,-5.62],[140.975,-4.595],[140.975,-3.8],[140.97,-3.25],[140.975,-2.6],[140.735,-2.635],[140.73,-2.49],[140.61,-2.44],[140.5,-2.435],[140.39,-2.395],[140.33,-2.455],[140.21,-2.4],[140.105,-2.32],[140.06,-2.355],[139.865,-2.37],[139.285,-2.12],[139.105,-2.015],[138.805,-1.92],[138.665,-1.79],[138.355,-1.71],[138.23,-1.65],[138.075,-1.61],[137.925,-1.485],[137.795,-1.485],[137.53,-1.6],[137.35,-1.71],[137.145,-1.785],[137.1,-1.89],[137.205,-1.95],[137.225,-2.075],[137.155,-2.11],[136.95,-2.14],[136.76,-2.25],[136.685,-2.26],[136.48,-2.21],[136.405,-2.22],[136.34,-2.29],[136.35,-2.35],[136.29,-2.45],[136.265,-2.56],[136.195,-2.625],[136.025,-2.71],[135.965,-2.775],[135.91,-2.985],[135.845,-3.01],[135.72,-3.15],[135.64,-3.18],[135.565,-3.29],[135.47,-3.365],[135.32,-3.385],[135.11,-3.36],[134.985,-3.33],[134.88,-3.245],[134.825,-3.05],[134.77,-2.98],[134.7,-2.96],[134.67,-2.84],[134.445,-3.025],[134.45,-3.08],[134.33,-3.19],[134.255,-3.31],[134.26,-3.4],[135.265,-3.76],[134.875,-4.255]]],[[[138.895,-8.335],[138.84,-8.275],[138.83,-8.185],[138.69,-8.18],[138.565,-8.305],[138.56,-8.365],[138.7,-8.395],[138.895,-8.405],[138.895,-8.335]]],[[[138.94,-7.54],[138.805,-7.375],[138.62,-7.365],[138.395,-7.405],[138.245,-7.455],[138.03,-7.61],[137.965,-7.74],[137.895,-7.815],[137.8,-8.04],[137.76,-8.075],[137.635,-8.39],[137.675,-8.425],[137.85,-8.38],[138.18,-8.385],[138.295,-8.42],[138.445,-8.38],[138.605,-8.255],[138.66,-8.17],[138.745,-8.15],[138.82,-8.095],[138.905,-8.075],[138.885,-7.935],[138.985,-7.83],[138.99,-7.74],[139.045,-7.56],[138.94,-7.54]]],[[[136.85,-1.765],[136.705,-1.73],[136.39,-1.725],[136.19,-1.655],[135.895,-1.65],[135.585,-1.615],[135.465,-1.59],[135.485,-1.675],[135.72,-1.705],[136.075,-1.84],[136.185,-1.855],[136.275,-1.91],[136.34,-1.86],[136.455,-1.895],[136.535,-1.87],[136.645,-1.875],[136.73,-1.825],[136.87,-1.82],[136.85,-1.765]]],[[[135.285,-1.475],[135.11,-1.475],[135.105,-1.52],[135.275,-1.52],[135.285,-1.475]]],[[[135,-1.02],[134.94,-.96],[134.835,-.955],[134.8,-1.03],[134.85,-1.11],[134.955,-1.13],[135,-1.02]]],[[[136.375,-1.095],[136.295,-1.055],[136.195,-1.065],[136.065,-.87],[135.845,-.695],[135.78,-.75],[135.675,-.685],[135.37,-.655],[135.395,-.725],[135.485,-.755],[135.64,-.88],[135.74,-.82],[135.78,-.875],[135.835,-1.05],[135.83,-1.11],[135.905,-1.19],[135.99,-1.17],[136.145,-1.225],[136.295,-1.185],[136.375,-1.095]]]]}},{type:"Feature",properties:{r:"JAWA TIMUR",p:"Jawa Timur"},geometry:{type:"MultiPolygon",coordinates:[[[[111.675,-6.735],[111.63,-6.8],[111.6,-6.96],[111.61,-7.155],[111.46,-7.275],[111.445,-7.31],[111.22,-7.25],[111.195,-7.31],[111.185,-7.53],[111.215,-7.615],[111.19,-7.705],[111.265,-7.73],[111.31,-7.84],[111.23,-7.94],[111.1,-8.01],[110.965,-8.115],[110.945,-8.225],[111.115,-8.24],[111.17,-8.285],[111.285,-8.25],[111.44,-8.275],[111.675,-8.37],[111.715,-8.295],[111.79,-8.255],[111.925,-8.305],[112.365,-8.34],[112.44,-8.39],[112.52,-8.39],[112.675,-8.445],[112.835,-8.375],[112.905,-8.405],[112.985,-8.325],[113.2,-8.275],[113.345,-8.325],[113.415,-8.39],[113.64,-8.46],[113.725,-8.53],[114.195,-8.645],[114.305,-8.61],[114.385,-8.665],[114.39,-8.75],[114.595,-8.775],[114.59,-8.665],[114.46,-8.62],[114.36,-8.41],[114.405,-8.16],[114.445,-8.015],[114.465,-7.83],[114.38,-7.755],[114.26,-7.7],[114.14,-7.7],[114.015,-7.62],[113.945,-7.68],[113.855,-7.675],[113.805,-7.72],[113.53,-7.7],[113.3,-7.79],[113.24,-7.74],[113.135,-7.73],[113.035,-7.655],[112.845,-7.595],[112.76,-7.53],[112.805,-7.405],[112.825,-7.265],[112.785,-7.205],[112.7,-7.255],[112.585,-6.99],[112.605,-6.905],[112.5,-6.91],[112.365,-6.87],[112.195,-6.905],[112.07,-6.895],[111.975,-6.785],[111.88,-6.81],[111.715,-6.77],[111.675,-6.735]]],[[[115.57,-6.905],[115.46,-6.845],[115.275,-6.835],[115.22,-6.905],[115.265,-6.985],[115.38,-6.91],[115.555,-6.94],[115.57,-6.905]]],[[[112.7,-5.725],[112.585,-5.795],[112.605,-5.845],[112.7,-5.85],[112.74,-5.785],[112.7,-5.725]]],[[[114.045,-6.915],[113.925,-6.865],[113.525,-6.895],[113.445,-6.88],[113.145,-6.895],[112.915,-6.89],[112.845,-6.925],[112.695,-7.06],[112.745,-7.16],[112.82,-7.16],[113.13,-7.23],[113.27,-7.215],[113.55,-7.235],[113.585,-7.155],[113.665,-7.11],[113.835,-7.13],[113.91,-7.05],[114.095,-6.985],[114.045,-6.915]]]]}},{type:"Feature",properties:{r:"",p:"Maluku"},geometry:{type:"MultiPolygon",coordinates:[[[[128.23,-8.25],[128.195,-8.2],[128.105,-8.21],[128.105,-8.275],[128.23,-8.25]]],[[[131.175,-7.405],[131.025,-7.415],[131.095,-7.48],[131.175,-7.405]]],[[[134.705,-6.59],[134.63,-6.71],[134.67,-6.775],[134.74,-6.63],[134.705,-6.59]]],[[[134.61,-6.42],[134.44,-6.285],[134.36,-6.38],[134.465,-6.425],[134.51,-6.515],[134.61,-6.42]]],[[[134.38,-6.255],[134.335,-6.235],[134.235,-6.13],[134.225,-6.03],[134.125,-6.035],[134.12,-6.12],[134.19,-6.15],[134.235,-6.24],[134.325,-6.31],[134.38,-6.255]]],[[[127.77,-3.165],[127.705,-3.155],[127.68,-3.25],[127.78,-3.245],[127.77,-3.165]]],[[[128.09,-8.13],[128.02,-8.145],[127.835,-8.1],[127.8,-8.175],[127.995,-8.25],[128.12,-8.18],[128.09,-8.13]]],[[[131.11,-8.13],[131.04,-8.085],[130.92,-8.2],[130.99,-8.235],[131.11,-8.13]]],[[[129.84,-7.88],[129.845,-7.835],[129.725,-7.795],[129.59,-7.835],[129.595,-7.925],[129.695,-8.04],[129.775,-8.055],[129.86,-7.935],[129.84,-7.88]]],[[[126.835,-7.725],[126.815,-7.67],[126.72,-7.67],[126.63,-7.565],[126.505,-7.59],[126.33,-7.695],[126.205,-7.715],[125.95,-7.68],[125.87,-7.815],[125.81,-7.865],[125.81,-8.01],[125.925,-7.91],[126.075,-7.885],[126.19,-7.925],[126.275,-7.91],[126.42,-7.935],[126.465,-7.965],[126.56,-7.82],[126.715,-7.745],[126.835,-7.725]]],[[[131.7,-7.225],[131.64,-7.11],[131.53,-7.17],[131.45,-7.31],[131.345,-7.44],[131.255,-7.47],[131.18,-7.65],[131.12,-7.735],[131.16,-7.81],[131.085,-7.87],[131.115,-8],[131.23,-8.005],[131.285,-7.935],[131.36,-7.945],[131.39,-7.845],[131.56,-7.705],[131.645,-7.6],[131.7,-7.415],[131.645,-7.255],[131.7,-7.225]]],[[[131.98,-7.19],[131.92,-7.105],[131.755,-7.11],[131.77,-7.165],[131.98,-7.19]]],[[[128.67,-7.135],[128.62,-7.065],[128.535,-7.15],[128.64,-7.22],[128.67,-7.135]]],[[[134.485,-6.575],[134.45,-6.44],[134.35,-6.4],[134.295,-6.3],[134.125,-6.17],[134.1,-6.225],[134.125,-6.325],[134.085,-6.64],[134.055,-6.775],[134.075,-6.825],[134.185,-6.92],[134.31,-6.86],[134.4,-6.72],[134.5,-6.64],[134.485,-6.575]]],[[[132.8,-5.785],[132.735,-5.655],[132.64,-5.645],[132.685,-5.75],[132.67,-5.89],[132.74,-5.95],[132.805,-5.86],[132.8,-5.785]]],[[[134.76,-6.16],[134.77,-6.09],[134.725,-6.03],[134.725,-5.92],[134.765,-5.89],[134.725,-5.71],[134.76,-5.67],[134.695,-5.535],[134.58,-5.425],[134.49,-5.45],[134.405,-5.64],[134.35,-5.715],[134.36,-5.85],[134.29,-5.925],[134.32,-5.965],[134.275,-6.085],[134.335,-6.22],[134.5,-6.3],[134.61,-6.37],[134.7,-6.32],[134.76,-6.16]]],[[[133.185,-5.31],[133.11,-5.31],[133.025,-5.55],[133.005,-5.645],[132.93,-5.7],[132.855,-5.99],[132.95,-5.875],[132.95,-5.795],[133.035,-5.655],[133.115,-5.595],[133.185,-5.31]]],[[[128.53,-3.535],[128.41,-3.545],[128.39,-3.625],[128.565,-3.59],[128.53,-3.535]]],[[[128.33,-3.51],[128.24,-3.52],[128.16,-3.585],[128.035,-3.59],[127.915,-3.695],[127.985,-3.77],[128.045,-3.72],[128.125,-3.75],[128.235,-3.72],[128.335,-3.61],[128.33,-3.51]]],[[[128.72,-3.525],[128.57,-3.53],[128.62,-3.61],[128.72,-3.525]]],[[[127.24,-3.47],[127.26,-3.37],[127.16,-3.335],[127.095,-3.36],[127.045,-3.305],[127.095,-3.2],[126.895,-3.125],[126.84,-3.075],[126.72,-3.06],[126.42,-3.07],[126.295,-3.105],[126.185,-3.18],[126.09,-3.11],[126.015,-3.17],[125.99,-3.25],[126.005,-3.36],[126.055,-3.445],[126.15,-3.525],[126.175,-3.605],[126.59,-3.815],[126.74,-3.86],[126.945,-3.765],[127.12,-3.655],[127.205,-3.66],[127.245,-3.605],[127.24,-3.47]]],[[[130.875,-3.575],[130.76,-3.405],[130.665,-3.405],[130.635,-3.34],[130.62,-3.215],[130.58,-3.125],[130.49,-3.085],[130.345,-2.98],[130.045,-2.99],[129.61,-2.805],[129.445,-2.785],[129.36,-2.855],[129.12,-2.96],[129.065,-2.895],[129.055,-2.805],[128.865,-2.86],[128.6,-2.855],[128.515,-2.835],[128.38,-2.86],[128.175,-2.855],[128.105,-2.975],[128.105,-3.065],[128.01,-3.075],[127.905,-3.15],[127.875,-3.21],[127.93,-3.325],[128.02,-3.37],[128.065,-3.195],[128.135,-3.075],[128.2,-3.11],[128.18,-3.19],[128.28,-3.22],[128.4,-3.41],[128.485,-3.46],[128.68,-3.43],[128.695,-3.35],[128.875,-3.205],[128.955,-3.22],[128.96,-3.355],[129.115,-3.35],[129.235,-3.4],[129.36,-3.41],[129.485,-3.465],[129.565,-3.44],[129.5,-3.335],[129.545,-3.3],[129.89,-3.335],[129.96,-3.38],[129.985,-3.46],[130.125,-3.535],[130.42,-3.635],[130.605,-3.78],[130.82,-3.87],[130.83,-3.695],[130.875,-3.575]]]]}},{type:"Feature",properties:{r:"JAWA TIMUR",p:"Nusa Tenggara Barat"},geometry:{type:"MultiPolygon",coordinates:[[[[117.665,-8.15],[117.495,-8.175],[117.485,-8.345],[117.565,-8.365],[117.665,-8.15]]],[[[116.635,-8.275],[116.375,-8.2],[116.27,-8.25],[116.1,-8.41],[116.03,-8.445],[116.075,-8.58],[116.06,-8.715],[116.025,-8.75],[115.89,-8.755],[115.83,-8.79],[116,-8.9],[116.07,-8.855],[116.205,-8.92],[116.31,-8.9],[116.565,-8.895],[116.5,-8.805],[116.68,-8.555],[116.685,-8.48],[116.745,-8.39],[116.705,-8.315],[116.635,-8.275]]],[[[119.205,-8.61],[119.075,-8.65],[119.03,-8.55],[119.05,-8.47],[118.99,-8.31],[118.815,-8.295],[118.695,-8.37],[118.645,-8.29],[118.505,-8.25],[118.445,-8.26],[118.365,-8.345],[118.245,-8.33],[118.115,-8.115],[117.895,-8.09],[117.73,-8.16],[117.705,-8.23],[117.825,-8.355],[118.005,-8.475],[118.055,-8.45],[118.29,-8.605],[118.19,-8.66],[118.07,-8.655],[117.97,-8.75],[117.885,-8.7],[117.805,-8.72],[117.77,-8.605],[117.65,-8.55],[117.63,-8.455],[117.56,-8.405],[117.445,-8.41],[117.355,-8.445],[117.195,-8.36],[116.985,-8.495],[116.79,-8.585],[116.75,-8.665],[116.82,-8.785],[116.735,-8.875],[116.765,-9.015],[117.01,-9.105],[117.125,-9.09],[117.225,-9.025],[117.335,-9.06],[117.56,-9],[117.74,-8.91],[117.89,-8.935],[118.08,-8.845],[118.16,-8.87],[118.3,-8.76],[118.34,-8.69],[118.415,-8.855],[118.465,-8.865],[118.745,-8.775],[118.765,-8.71],[118.9,-8.69],[118.99,-8.755],[119.15,-8.74],[119.205,-8.61]]]]}},{type:"Feature",properties:{r:"SULAWESI SELATAN",p:"Sulawesi Selatan"},geometry:{type:"MultiPolygon",coordinates:[[[[120.76,-7.075],[120.62,-7],[120.62,-7.11],[120.67,-7.15],[120.76,-7.075]]],[[[121.085,-2.91],[121.165,-2.875],[121.28,-2.88],[121.475,-3.02],[121.6,-2.975],[121.77,-2.8],[121.785,-2.67],[121.74,-2.61],[121.64,-2.56],[121.45,-2.39],[121.35,-2.35],[120.805,-2.24],[120.625,-2.105],[120.45,-1.865],[120.29,-1.9],[120.155,-1.86],[120.05,-1.86],[119.875,-1.955],[119.825,-2.045],[119.645,-2.175],[119.625,-2.295],[119.705,-2.355],[119.74,-2.565],[119.785,-2.695],[119.66,-2.76],[119.56,-2.745],[119.545,-2.905],[119.64,-3.12],[119.41,-3.215],[119.455,-3.28],[119.49,-3.485],[119.51,-3.55],[119.455,-3.715],[119.585,-3.97],[119.63,-3.97],[119.6,-4.24],[119.625,-4.315],[119.59,-4.565],[119.49,-4.755],[119.525,-4.885],[119.46,-5.075],[119.38,-5.19],[119.355,-5.355],[119.44,-5.52],[119.52,-5.56],[119.545,-5.63],[119.635,-5.615],[119.65,-5.68],[119.805,-5.69],[119.915,-5.57],[120.1,-5.595],[120.325,-5.51],[120.415,-5.615],[120.46,-5.6],[120.38,-5.335],[120.265,-5.15],[120.305,-4.995],[120.31,-4.87],[120.385,-4.83],[120.445,-4.625],[120.4,-4.575],[120.405,-4.47],[120.36,-4.385],[120.385,-4.33],[120.38,-4.165],[120.35,-4.1],[120.355,-3.93],[120.445,-3.73],[120.42,-3.665],[120.395,-3.38],[120.42,-3.27],[120.39,-3.215],[120.285,-3.165],[120.23,-2.95],[120.545,-2.745],[120.585,-2.68],[120.775,-2.615],[121.005,-2.66],[121.065,-2.75],[121.025,-2.825],[121.085,-2.91]]],[[[120.545,-5.94],[120.49,-5.765],[120.45,-5.845],[120.45,-6.14],[120.525,-6.195],[120.555,-6.11],[120.545,-5.94]]]]}},{type:"Feature",properties:{r:"JAWA TENGAH",p:"Jawa Tengah"},geometry:{type:"MultiPolygon",coordinates:[[[[111.675,-6.735],[111.61,-6.665],[111.495,-6.625],[111.43,-6.7],[111.345,-6.715],[111.155,-6.69],[111.12,-6.65],[111.05,-6.455],[110.925,-6.405],[110.73,-6.455],[110.665,-6.565],[110.645,-6.69],[110.57,-6.835],[110.47,-6.945],[110.355,-6.975],[110.2,-6.89],[109.985,-6.925],[109.895,-6.92],[109.725,-6.865],[109.53,-6.835],[109.35,-6.875],[109.145,-6.855],[109,-6.79],[108.895,-6.815],[108.8,-6.935],[108.79,-7.06],[108.695,-7.14],[108.595,-7.14],[108.545,-7.28],[108.705,-7.39],[108.74,-7.535],[108.735,-7.605],[108.8,-7.665],[109.015,-7.735],[109.1,-7.685],[109.37,-7.715],[109.425,-7.775],[109.655,-7.78],[110.045,-7.89],[110.115,-7.76],[110.135,-7.675],[110.3,-7.67],[110.44,-7.57],[110.505,-7.785],[110.58,-7.82],[110.755,-7.835],[110.785,-7.875],[110.8,-8.12],[110.845,-8.2],[110.945,-8.225],[110.965,-8.115],[111.1,-8.01],[111.23,-7.94],[111.31,-7.84],[111.265,-7.73],[111.19,-7.705],[111.215,-7.615],[111.185,-7.53],[111.195,-7.31],[111.22,-7.25],[111.445,-7.31],[111.46,-7.275],[111.61,-7.155],[111.6,-6.96],[111.63,-6.8],[111.675,-6.735]]],[[[109.02,-7.76],[108.82,-7.68],[108.795,-7.72],[109,-7.775],[109.02,-7.76]]]]}},{type:"Feature",properties:{r:"JABODETABEK",p:"Jakarta Raya"},geometry:{type:"Polygon",coordinates:[[[106.73,-6.06],[106.685,-6.1],[106.7,-6.21],[106.765,-6.3],[106.77,-6.32],[106.78,-6.315],[106.79,-6.335],[106.925,-6.38],[106.985,-6.235],[106.99,-6.145],[106.99,-6.08],[106.84,-6.105],[106.73,-6.06]]]}},{type:"Feature",properties:{r:"JABODETABEK",p:"Banten"},geometry:{type:"Polygon",coordinates:[[[106.73,-6.06],[106.665,-6.01],[106.495,-6.035],[106.255,-5.94],[106.175,-6.015],[106.12,-5.985],[106.055,-5.88],[105.89,-6.07],[105.83,-6.23],[105.825,-6.435],[105.78,-6.51],[105.71,-6.535],[105.645,-6.48],[105.63,-6.615],[105.455,-6.81],[105.365,-6.665],[105.26,-6.765],[105.31,-6.81],[105.555,-6.855],[105.705,-6.835],[105.775,-6.85],[105.96,-6.82],[106.055,-6.835],[106.2,-6.915],[106.285,-6.985],[106.405,-6.99],[106.45,-6.835],[106.51,-6.77],[106.49,-6.75],[106.475,-6.745],[106.43,-6.68],[106.405,-6.525],[106.425,-6.465],[106.43,-6.35],[106.63,-6.385],[106.765,-6.37],[106.77,-6.32],[106.765,-6.3],[106.7,-6.21],[106.685,-6.1],[106.73,-6.06]]]}},{type:"Feature",properties:{r:"JAWA TENGAH",p:"Yogyakarta"},geometry:{type:"Polygon",coordinates:[[[110.045,-7.89],[110.475,-8.11],[110.69,-8.175],[110.845,-8.2],[110.8,-8.12],[110.785,-7.875],[110.755,-7.835],[110.58,-7.82],[110.505,-7.785],[110.44,-7.57],[110.3,-7.67],[110.135,-7.675],[110.115,-7.76],[110.045,-7.89]]]}},{type:"Feature",properties:{r:"SULAWESI SELATAN",p:"Sulawesi Tenggara"},geometry:{type:"MultiPolygon",coordinates:[[[[121.085,-2.91],[121.05,-3.065],[121.065,-3.195],[120.98,-3.265],[120.87,-3.445],[120.895,-3.54],[121.105,-3.73],[121.16,-3.795],[121.24,-3.81],[121.355,-3.97],[121.555,-4.02],[121.63,-4.085],[121.585,-4.235],[121.535,-4.23],[121.52,-4.44],[121.48,-4.58],[121.485,-4.655],[121.555,-4.745],[121.705,-4.835],[121.825,-4.815],[121.99,-4.855],[122.11,-4.795],[122.045,-4.71],[122.05,-4.625],[122.11,-4.52],[122.24,-4.465],[122.43,-4.415],[122.5,-4.435],[122.6,-4.395],[122.68,-4.48],[122.77,-4.48],[122.9,-4.39],[122.905,-4.195],[122.815,-4.135],[122.675,-4.125],[122.625,-3.95],[122.655,-3.89],[122.53,-3.865],[122.44,-3.73],[122.355,-3.73],[122.25,-3.655],[122.2,-3.555],[122.26,-3.53],[122.29,-3.45],[122.25,-3.375],[122.34,-3.24],[122.205,-3.11],[122.06,-3.095],[121.78,-2.985],[121.6,-2.975],[121.475,-3.02],[121.28,-2.88],[121.165,-2.875],[121.085,-2.91]]],[[[123.54,-5.245],[123.56,-5.35],[123.64,-5.345],[123.625,-5.265],[123.54,-5.245]]],[[[122.065,-5.215],[121.985,-5.08],[121.855,-5.1],[121.805,-5.26],[121.88,-5.39],[121.97,-5.47],[122.055,-5.43],[122.065,-5.215]]],[[[122.78,-4.915],[122.755,-4.845],[122.735,-4.645],[122.655,-4.625],[122.5,-4.725],[122.405,-4.74],[122.325,-4.835],[122.405,-5.06],[122.34,-5.11],[122.275,-5.33],[122.3,-5.385],[122.405,-5.355],[122.545,-5.43],[122.605,-5.415],[122.655,-5.325],[122.605,-5.235],[122.645,-5.08],[122.78,-4.915]]],[[[123.15,-5.225],[122.985,-5.09],[122.965,-4.995],[123.015,-4.93],[123.045,-4.755],[123.15,-4.72],[123.205,-4.61],[123.15,-4.51],[123.02,-4.39],[122.91,-4.475],[122.85,-4.65],[122.855,-4.82],[122.765,-5.21],[122.565,-5.505],[122.64,-5.66],[122.72,-5.63],[122.83,-5.675],[122.92,-5.525],[122.875,-5.46],[122.98,-5.395],[123.065,-5.42],[123.145,-5.385],[123.215,-5.3],[123.15,-5.225]]],[[[123.205,-3.995],[123.1,-4.01],[123.015,-3.98],[122.95,-4.045],[122.98,-4.13],[123.085,-4.235],[123.17,-4.22],[123.255,-4.09],[123.205,-3.995]]]]}},{type:"Feature",properties:{r:"",p:"Papua Barat"},geometry:{type:"MultiPolygon",coordinates:[[[[134.67,-2.84],[134.66,-2.565],[134.555,-2.465],[134.475,-2.58],[134.535,-2.835],[134.465,-2.855],[134.4,-2.745],[134.33,-2.52],[134.195,-2.38],[134.16,-2.31],[134.15,-2.175],[134.12,-2.135],[134.155,-2.04],[134.085,-1.685],[134.205,-1.575],[134.23,-1.435],[134.28,-1.35],[134.205,-1.215],[134.125,-1.15],[134.035,-.96],[134.1,-.815],[133.975,-.725],[133.745,-.75],[133.605,-.725],[133.56,-.745],[133.39,-.725],[133.155,-.53],[132.905,-.455],[132.71,-.36],[132.435,-.345],[132.27,-.385],[132.1,-.47],[131.885,-.68],[131.59,-.755],[131.49,-.745],[131.245,-.82],[131.29,-.915],[131.255,-1.08],[131.18,-1.215],[131.03,-1.275],[131.005,-1.455],[131.125,-1.455],[131.205,-1.525],[131.325,-1.47],[131.375,-1.395],[131.43,-1.5],[131.575,-1.48],[131.82,-1.6],[131.925,-1.705],[131.93,-1.805],[131.975,-1.965],[132.075,-2.105],[132.215,-2.165],[132.28,-2.25],[132.35,-2.27],[132.56,-2.185],[132.635,-2.275],[132.7,-2.305],[132.815,-2.245],[132.945,-2.285],[133.17,-2.215],[133.295,-2.205],[133.55,-2.245],[133.71,-2.175],[133.94,-2.11],[133.865,-2.22],[133.95,-2.295],[133.92,-2.39],[133.735,-2.515],[133.705,-2.6],[133.605,-2.53],[133.545,-2.56],[133.485,-2.515],[133.32,-2.49],[133.26,-2.415],[133.175,-2.42],[133.035,-2.48],[132.835,-2.735],[132.735,-2.81],[132.68,-2.8],[132.585,-2.715],[132.2,-2.675],[132.12,-2.7],[132.035,-2.795],[131.995,-2.915],[132.075,-2.96],[132.19,-2.915],[132.325,-2.945],[132.555,-3.105],[132.605,-3.24],[132.69,-3.34],[132.73,-3.285],[132.81,-3.28],[132.83,-3.46],[132.93,-3.555],[132.88,-3.645],[132.755,-3.63],[132.73,-3.68],[132.785,-3.795],[132.79,-3.925],[132.91,-4.09],[132.97,-4.11],[133.08,-4.06],[133.21,-4.08],[133.27,-4.05],[133.455,-3.845],[133.41,-3.72],[133.585,-3.565],[133.57,-3.48],[133.665,-3.36],[133.67,-3.12],[133.88,-2.965],[133.845,-3.085],[133.685,-3.235],[133.695,-3.425],[133.64,-3.46],[133.71,-3.61],[133.8,-3.69],[133.845,-3.64],[133.915,-3.73],[133.96,-3.84],[134.09,-3.825],[134.175,-3.79],[134.19,-3.945],[134.315,-4.02],[134.36,-3.925],[134.43,-3.91],[134.535,-4.02],[134.69,-3.915],[134.66,-4.135],[134.74,-4.205],[134.875,-4.255],[135.265,-3.76],[134.26,-3.4],[134.255,-3.31],[134.33,-3.19],[134.45,-3.08],[134.445,-3.025],[134.67,-2.84]]],[[[130.385,-1.89],[130.44,-1.85],[130.35,-1.74],[130.355,-1.68],[130.22,-1.735],[130.01,-1.75],[129.745,-1.865],[129.745,-1.91],[129.925,-2.005],[130.065,-2.025],[130.125,-2.065],[130.375,-2.015],[130.435,-1.965],[130.385,-1.89]]],[[[131.055,-1],[131.035,-.915],[130.915,-.895],[130.68,-.955],[130.75,-1.225],[130.855,-1.33],[130.985,-1.35],[131.035,-1.225],[131.075,-1.08],[131.055,-1]]],[[[130.915,-.78],[130.875,-.765],[130.735,-.825],[130.63,-.805],[130.52,-.84],[130.545,-.915],[130.82,-.87],[130.915,-.78]]],[[[130.68,-.435],[130.63,-.41],[130.515,-.52],[130.64,-.53],[130.68,-.435]]],[[[131.3,-.235],[131.295,-.16],[131.155,-.085],[130.825,-.005],[130.625,-.05],[130.5,-.065],[130.37,-.12],[130.28,-.105],[130.315,-.26],[130.455,-.27],[130.58,-.335],[130.68,-.34],[130.735,-.44],[130.865,-.43],[130.95,-.365],[130.885,-.295],[130.81,-.32],[130.625,-.125],[130.695,-.08],[130.785,-.18],[130.795,-.24],[130.88,-.255],[130.95,-.345],[131.025,-.365],[131.16,-.335],[131.24,-.39],[131.34,-.28],[131.3,-.235]]]]}},{type:"Feature",properties:{r:"SULAWESI TENGAH",p:"Sulawesi Tengah"},geometry:{type:"MultiPolygon",coordinates:[[[[121.6,-2.975],[121.78,-2.985],[122.06,-3.095],[122.205,-3.11],[122.34,-3.24],[122.435,-3.245],[122.47,-3.16],[122.385,-3.13],[122.28,-3.04],[122.315,-2.925],[122.195,-2.865],[122.175,-2.805],[122.015,-2.695],[122.02,-2.615],[121.885,-2.415],[121.825,-2.285],[121.7,-2.18],[121.555,-2.135],[121.535,-2.06],[121.325,-1.92],[121.31,-1.785],[121.44,-1.815],[121.54,-1.925],[121.69,-1.91],[121.755,-1.835],[121.8,-1.72],[121.955,-1.665],[122.035,-1.615],[122.185,-1.615],[122.37,-1.495],[122.48,-1.38],[122.65,-1.16],[122.72,-1.11],[122.81,-.925],[123.06,-.88],[123.24,-1.025],[123.31,-1.05],[123.385,-1.005],[123.4,-.895],[123.455,-.76],[123.405,-.645],[123.24,-.57],[123.075,-.555],[123.025,-.6],[122.825,-.61],[122.78,-.685],[122.885,-.695],[122.91,-.765],[122.715,-.79],[122.61,-.75],[122.21,-.765],[122.155,-.8],[122.105,-.925],[122,-.92],[121.925,-.955],[121.715,-.935],[121.66,-.815],[121.5,-.86],[121.265,-1.15],[121.195,-1.205],[121.165,-1.325],[121.075,-1.42],[120.99,-1.38],[120.89,-1.395],[120.805,-1.345],[120.675,-1.395],[120.565,-1.215],[120.58,-1.105],[120.5,-.975],[120.41,-.905],[120.325,-.94],[120.245,-.89],[120.09,-.655],[120.02,-.365],[119.995,-.21],[120.025,-.07],[120.085,.005],[120.13,.18],[120.275,.38],[120.375,.48],[120.505,.53],[120.68,.53],[120.89,.425],[120.985,.445],[121.12,.41],[121.165,.455],[121.285,.485],[121.335,.46],[121.335,.575],[121.255,.585],[121.16,.685],[121.235,.725],[121.305,.825],[121.38,.86],[121.51,.845],[121.84,.97],[122.045,.945],[122.195,1.03],[122.09,1.06],[121.97,1.03],[121.925,1.1],[121.63,1.06],[121.48,1.12],[121.43,1.235],[121.38,1.255],[121.265,1.23],[121.16,1.305],[120.965,1.345],[120.82,1.31],[120.805,1.07],[120.735,.98],[120.685,.99],[120.57,.78],[120.47,.795],[120.34,.87],[120.345,.965],[120.28,.995],[120.235,.83],[120.185,.785],[120.065,.745],[120.025,.665],[120.03,.515],[119.91,.475],[119.855,.34],[119.87,.285],[119.795,.195],[119.89,.07],[119.825,-.09],[119.78,-.075],[119.675,.03],[119.64,-.05],[119.73,-.12],[119.79,-.105],[119.76,-.47],[119.79,-.605],[119.865,-.79],[119.81,-.835],[119.735,-.64],[119.68,-.735],[119.565,-.835],[119.57,-1.05],[119.6,-1.15],[119.525,-1.225],[119.495,-1.33],[119.64,-1.395],[119.695,-1.46],[119.725,-1.615],[119.82,-1.73],[119.825,-1.87],[119.875,-1.955],[120.05,-1.86],[120.155,-1.86],[120.29,-1.9],[120.45,-1.865],[120.625,-2.105],[120.805,-2.24],[121.35,-2.35],[121.45,-2.39],[121.64,-2.56],[121.74,-2.61],[121.785,-2.67],[121.77,-2.8],[121.6,-2.975]]],[[[123.505,-1.265],[123.35,-1.23],[123.255,-1.375],[123.2,-1.305],[123.245,-1.225],[123.2,-1.155],[122.9,-1.185],[122.835,-1.275],[122.81,-1.445],[122.875,-1.585],[122.995,-1.51],[123.095,-1.345],[123.165,-1.31],[123.185,-1.485],[123.11,-1.555],[123.18,-1.62],[123.225,-1.595],[123.26,-1.465],[123.325,-1.42],[123.41,-1.515],[123.53,-1.435],[123.55,-1.285],[123.505,-1.265]]],[[[121.855,-.4],[121.74,-.43],[121.725,-.485],[121.88,-.51],[121.855,-.4]]],[[[122.03,-.33],[121.87,-.335],[121.875,-.395],[122.025,-.405],[122.03,-.33]]],[[[123.6,-1.605],[123.545,-1.495],[123.475,-1.565],[123.485,-1.7],[123.575,-1.72],[123.6,-1.605]]]]}},{type:"Feature",properties:{r:"",p:"Maluku Utara"},geometry:{type:"MultiPolygon",coordinates:[[[[126.07,-2.385],[125.975,-2.18],[126,-2.015],[125.955,-1.97],[125.88,-2.02],[125.865,-2.085],[125.905,-2.23],[125.945,-2.27],[125.965,-2.4],[126.045,-2.475],[126.07,-2.385]]],[[[126.33,-1.82],[125.995,-1.785],[125.705,-1.82],[125.495,-1.805],[125.4,-1.775],[125.335,-1.85],[125.425,-1.875],[125.44,-1.935],[125.98,-1.9],[126.27,-1.865],[126.33,-1.82]]],[[[125.315,-1.78],[125.285,-1.73],[125.185,-1.705],[125.025,-1.725],[124.635,-1.63],[124.385,-1.67],[124.33,-1.825],[124.335,-1.89],[124.405,-2.005],[124.545,-2.005],[124.855,-1.895],[125.015,-1.945],[125.11,-1.895],[125.32,-1.865],[125.315,-1.78]]],[[[128.145,-1.595],[128.045,-1.545],[127.9,-1.425],[127.805,-1.42],[127.765,-1.37],[127.625,-1.33],[127.405,-1.49],[127.38,-1.63],[127.535,-1.73],[127.65,-1.725],[127.705,-1.69],[127.935,-1.685],[128.05,-1.715],[128.15,-1.67],[128.145,-1.595]]],[[[127.295,-.745],[127.215,-.615],[127.155,-.77],[127.295,-.745]]],[[[127.89,-.765],[127.79,-.69],[127.655,-.705],[127.605,-.63],[127.685,-.46],[127.58,-.325],[127.53,-.305],[127.46,-.405],[127.36,-.325],[127.315,-.34],[127.305,-.51],[127.4,-.62],[127.47,-.82],[127.625,-.75],[127.655,-.825],[127.75,-.885],[127.82,-.865],[127.89,-.765]]],[[[127.235,-.49],[127.275,-.375],[127.235,-.25],[127.11,-.29],[127.1,-.44],[127.18,-.525],[127.235,-.49]]],[[[127.665,-.21],[127.71,-.285],[127.85,-.365],[128.05,-.715],[128.25,-.795],[128.25,-.865],[128.405,-.89],[128.23,-.71],[128.045,-.415],[128.015,-.315],[127.89,-.015],[127.885,.065],[127.92,.145],[127.88,.3],[127.91,.44],[127.96,.485],[128.15,.455],[128.26,.39],[128.475,.385],[128.54,.325],[128.86,.245],[128.825,.31],[128.705,.33],[128.685,.54],[128.485,.6],[128.435,.64],[128.315,.67],[128.215,.775],[128.3,.825],[128.315,.9],[128.44,.93],[128.645,1.055],[128.7,1.07],[128.7,1.17],[128.74,1.405],[128.685,1.445],[128.72,1.57],[128.645,1.58],[128.46,1.545],[128.365,1.505],[128.185,1.375],[128.14,1.3],[128.195,1.195],[128.16,1.13],[128.055,1.12],[127.935,1.005],[127.925,.87],[127.795,.8],[127.655,.89],[127.64,1],[127.835,1.145],[127.895,1.155],[127.975,1.3],[128.035,1.54],[127.995,1.625],[128.015,1.72],[127.94,1.8],[127.85,1.825],[127.865,1.93],[127.945,1.98],[128.05,2.15],[127.915,2.17],[127.69,1.925],[127.58,1.75],[127.57,1.655],[127.52,1.53],[127.54,1.475],[127.405,1.23],[127.425,1.13],[127.49,1.055],[127.51,.885],[127.625,.83],[127.555,.74],[127.525,.56],[127.57,.42],[127.715,.275],[127.68,.16],[127.7,.05],[127.665,-.21]]],[[[128.685,2.485],[128.595,2.61],[128.465,2.595],[128.32,2.46],[128.195,2.265],[128.23,2.245],[128.245,2.105],[128.345,2.04],[128.49,2.055],[128.565,2.11],[128.64,2.26],[128.695,2.44],[128.685,2.485]]]]}},{type:"Feature",properties:{r:"SUMATERA BAG. TENGAH",p:"Kepulauan Riau"},geometry:{type:"MultiPolygon",coordinates:[[[[103.49,.775],[103.4,.88],[103.345,.765],[103.415,.655],[103.46,.66],[103.49,.775]]],[[[104.145,1.16],[104.04,1.18],[103.905,1.09],[103.95,1.015],[104.05,.985],[104.13,1.05],[104.145,1.16]]],[[[104.655,1.095],[104.59,1.145],[104.585,1.22],[104.475,1.18],[104.4,1.205],[104.23,1.095],[104.245,1.015],[104.315,1.005],[104.45,1.06],[104.45,.94],[104.485,.86],[104.6,.835],[104.66,.935],[104.655,1.095]]],[[[105.8,2.995],[105.725,2.975],[105.695,2.885],[105.81,2.905],[105.8,2.995]]],[[[108.395,3.875],[108.39,3.995],[108.255,4.13],[108.17,4.18],[107.985,4.01],[108.06,3.855],[108.18,3.815],[108.095,3.695],[108.175,3.65],[108.32,3.685],[108.395,3.875]]],[[[104.55,-.4],[104.47,-.33],[104.385,-.4],[104.325,-.365],[104.255,-.475],[104.335,-.545],[104.52,-.595],[104.59,-.485],[104.55,-.4]]],[[[104.93,-.235],[104.85,-.14],[104.765,-.19],[104.735,-.125],[104.62,-.005],[104.525,-.01],[104.495,-.135],[104.435,-.18],[104.54,-.27],[104.67,-.21],[104.735,-.215],[104.85,-.3],[104.93,-.235]]],[[[104.69,.07],[104.55,.225],[104.535,.17],[104.605,.09],[104.69,.07]]]]}},{type:"Feature",properties:{r:"SUMATERA BAG. TENGAH",p:"Riau"},geometry:{type:"MultiPolygon",coordinates:[[[[100.315,2.555],[100.28,2.355],[100.315,2.175],[100.305,1.88],[100.375,1.815],[100.44,1.6],[100.35,1.525],[100.105,1.415],[100.07,1.36],[100.15,1.225],[100.225,1.145],[100.21,.865],[100.175,.76],[100.165,.65],[100.265,.45],[100.37,.41],[100.51,.445],[100.845,.185],[100.845,-.03],[100.75,-.065],[100.79,-.205],[100.855,-.32],[101,-.4],[101.04,-.475],[101.235,-.705],[101.435,-.845],[101.525,-.93],[101.675,-.965],[101.77,-1.04],[101.88,-1],[102.015,-.88],[102.19,-.855],[102.26,-.88],[102.355,-1.01],[102.45,-1.07],[102.54,-1.085],[102.68,-.905],[102.805,-.795],[102.915,-.765],[103.1,-.77],[103.44,-.745],[103.375,-.725],[103.375,-.65],[103.42,-.52],[103.575,-.475],[103.59,-.425],[103.48,-.375],[103.4,-.385],[103.495,-.255],[103.465,-.185],[103.495,-.12],[103.67,-.015],[103.79,-.015],[103.8,.035],[103.76,.24],[103.71,.31],[103.59,.375],[103.54,.435],[103.36,.535],[103.225,.49],[103.165,.41],[103.075,.385],[102.905,.27],[102.765,.23],[102.715,.26],[103.075,.44],[103.055,.56],[102.955,.675],[102.875,.725],[102.665,.75],[102.55,.74],[102.425,.805],[102.24,.98],[102.195,1.065],[102.2,1.18],[102.145,1.25],[102.12,1.385],[102.02,1.44],[101.78,1.645],[101.71,1.67],[101.59,1.655],[101.425,1.71],[101.38,1.775],[101.3,2.045],[101.065,2.22],[101.05,2.29],[100.91,2.3],[100.815,2.25],[100.805,2.16],[100.885,2.035],[100.855,2],[100.665,2.135],[100.56,2.155],[100.435,2.275],[100.38,2.355],[100.315,2.555]]],[[[103.295,.625],[103.21,.71],[103.16,.665],[103.135,.575],[103.17,.515],[103.28,.54],[103.295,.625]]],[[[103.05,.795],[103.02,.845],[102.765,1.01],[102.665,.995],[102.555,1.125],[102.47,1.065],[102.5,.975],[102.405,.875],[102.56,.78],[102.68,.805],[102.85,.8],[102.93,.77],[103.005,.695],[103.05,.795]]],[[[103.125,.93],[103.035,1.045],[102.8,1.165],[102.715,1.155],[102.635,1.04],[102.79,1.03],[102.905,.97],[103.085,.84],[103.125,.93]]],[[[102.475,1.24],[102.29,1.405],[102.215,1.41],[102.2,1.3],[102.24,1.22],[102.235,1.1],[102.335,.965],[102.4,.93],[102.465,.965],[102.445,1.1],[102.475,1.24]]],[[[102.495,1.365],[102.49,1.49],[102.35,1.555],[102.15,1.58],[102.07,1.625],[102.005,1.585],[102.135,1.455],[102.33,1.415],[102.435,1.3],[102.495,1.365]]],[[[101.72,2.06],[101.65,2.13],[101.53,2.055],[101.44,2.065],[101.395,1.93],[101.46,1.765],[101.575,1.71],[101.715,1.78],[101.775,1.95],[101.72,2.06]]],[[[103.715,-.27],[103.56,-.225],[103.46,-.335],[103.615,-.385],[103.71,-.345],[103.715,-.27]]]]}},{type:"Feature",properties:{r:"SULAWESI UTARA",p:"Gorontalo"},geometry:{type:"Polygon",coordinates:[[[121.335,.46],[121.51,.485],[121.53,.535],[121.69,.525],[121.8,.425],[121.985,.45],[122.04,.48],[122.165,.47],[122.325,.495],[122.565,.495],[122.61,.48],[122.83,.49],[122.98,.485],[123.075,.515],[123.24,.325],[123.39,.3],[123.46,.31],[123.5,.43],[123.48,.555],[123.44,.61],[123.325,.665],[123.245,.735],[123.205,.835],[123.095,.93],[122.97,.965],[122.92,.86],[122.85,.82],[122.625,.965],[122.455,1.02],[122.195,1.03],[122.045,.945],[121.84,.97],[121.51,.845],[121.38,.86],[121.305,.825],[121.235,.725],[121.16,.685],[121.255,.585],[121.335,.575],[121.335,.46]]]}},{type:"Feature",properties:{r:"SULAWESI UTARA",p:"Sulawesi Utara"},geometry:{type:"MultiPolygon",coordinates:[[[[123.46,.31],[123.57,.305],[123.63,.265],[123.745,.31],[124.07,.35],[124.32,.4],[124.515,.505],[124.505,.535],[124.665,.805],[124.82,.94],[124.9,.975],[125.035,1.175],[125.095,1.35],[125.145,1.42],[125.25,1.485],[125.17,1.585],[125.18,1.665],[125.045,1.68],[124.975,1.725],[124.835,1.59],[124.85,1.49],[124.69,1.4],[124.62,1.415],[124.55,1.36],[124.595,1.195],[124.39,1.185],[124.315,1.04],[124.155,.945],[124.01,.9],[123.95,.84],[123.83,.83],[123.565,.865],[123.37,.925],[123.095,.93],[123.205,.835],[123.245,.735],[123.325,.665],[123.44,.61],[123.48,.555],[123.5,.43],[123.46,.31]]],[[[125.655,3.47],[125.515,3.71],[125.44,3.64],[125.52,3.575],[125.505,3.48],[125.625,3.4],[125.655,3.47]]],[[[126.87,4.33],[126.885,4.455],[126.815,4.545],[126.735,4.535],[126.705,4.425],[126.71,4.265],[126.79,4.24],[126.72,4.095],[126.665,4.035],[126.76,3.995],[126.81,4.035],[126.81,4.155],[126.92,4.28],[126.87,4.33]]]]}},{type:"Feature",properties:{r:"SULAWESI SELATAN",p:"Sulawesi Barat"},geometry:{type:"Polygon",coordinates:[[[119.875,-1.955],[119.825,-1.87],[119.82,-1.73],[119.725,-1.615],[119.695,-1.46],[119.64,-1.395],[119.495,-1.33],[119.525,-1.225],[119.6,-1.15],[119.57,-1.05],[119.565,-.835],[119.525,-.86],[119.455,-1.095],[119.33,-1.215],[119.3,-1.39],[119.335,-1.575],[119.31,-1.695],[119.365,-1.83],[119.355,-1.935],[119.215,-2.01],[119.135,-2.205],[119.14,-2.44],[119.045,-2.515],[119.015,-2.575],[118.915,-2.65],[118.825,-2.62],[118.755,-2.775],[118.77,-2.86],[118.88,-2.86],[118.855,-3.055],[118.765,-3.09],[118.81,-3.165],[118.855,-3.295],[118.84,-3.35],[118.925,-3.565],[119.025,-3.51],[119.21,-3.49],[119.3,-3.43],[119.49,-3.485],[119.455,-3.28],[119.41,-3.215],[119.64,-3.12],[119.545,-2.905],[119.56,-2.745],[119.66,-2.76],[119.785,-2.695],[119.74,-2.565],[119.705,-2.355],[119.625,-2.295],[119.645,-2.175],[119.825,-2.045],[119.875,-1.955]]]}},{type:"Feature",properties:{r:"SUMATERA BAG. TENGAH",p:"Jambi"},geometry:{type:"Polygon",coordinates:[[[101.77,-1.04],[101.785,-1.13],[101.84,-1.165],[101.795,-1.24],[101.68,-1.29],[101.675,-1.5],[101.52,-1.64],[101.475,-1.7],[101.225,-1.73],[101.115,-1.705],[101.14,-1.92],[101.26,-2.08],[101.335,-2.295],[101.435,-2.235],[101.515,-2.305],[101.565,-2.45],[101.735,-2.635],[101.9,-2.74],[102.065,-2.78],[102.235,-2.685],[102.26,-2.64],[102.4,-2.71],[102.485,-2.73],[102.62,-2.67],[102.79,-2.57],[102.865,-2.46],[102.86,-2.355],[103.125,-2.4],[103.205,-2.36],[103.17,-2.285],[103.215,-2.185],[103.42,-2.395],[103.465,-2.35],[103.46,-2.24],[103.525,-2.225],[103.535,-1.97],[103.885,-1.795],[103.96,-1.79],[104.125,-1.83],[104.32,-1.805],[104.43,-1.695],[104.53,-1.735],[104.455,-1.53],[104.445,-1.305],[104.395,-1.19],[104.375,-1.03],[104.21,-1.075],[103.955,-.975],[103.84,-1.035],[103.65,-.945],[103.44,-.745],[103.1,-.77],[102.915,-.765],[102.805,-.795],[102.68,-.905],[102.54,-1.085],[102.45,-1.07],[102.355,-1.01],[102.26,-.88],[102.19,-.855],[102.015,-.88],[101.88,-1],[101.77,-1.04]]]}},{type:"Feature",properties:{r:"SUMATERA BAG. SELATAN",p:"Sumatera Selatan"},geometry:{type:"Polygon",coordinates:[[[102.065,-2.78],[102.225,-2.955],[102.24,-3.06],[102.43,-3.09],[102.49,-3.15],[102.46,-3.25],[102.565,-3.345],[102.63,-3.375],[102.765,-3.28],[102.87,-3.375],[102.975,-3.395],[103.015,-3.485],[102.995,-3.585],[102.895,-3.63],[102.7,-3.79],[102.63,-3.815],[102.77,-3.96],[102.91,-3.99],[102.98,-4.035],[103.105,-4.02],[103.14,-4.045],[103.185,-4.245],[103.39,-4.335],[103.615,-4.42],[103.62,-4.505],[103.695,-4.64],[103.725,-4.755],[103.765,-4.805],[103.855,-4.855],[103.89,-4.935],[104.08,-4.945],[104.21,-4.895],[104.3,-4.89],[104.335,-4.815],[104.265,-4.71],[104.31,-4.63],[104.31,-4.44],[104.525,-4.32],[104.675,-4.295],[104.84,-4.22],[105.01,-4.17],[105.11,-4.06],[105.13,-3.955],[105.265,-3.885],[105.31,-3.755],[105.515,-3.87],[105.71,-4.15],[105.83,-4.16],[105.87,-4.005],[105.95,-3.835],[105.85,-3.745],[105.82,-3.675],[105.88,-3.45],[105.93,-3.365],[106.065,-3.265],[106.055,-3.045],[106.015,-2.97],[105.88,-2.95],[105.79,-2.86],[105.78,-2.69],[105.675,-2.665],[105.61,-2.55],[105.625,-2.4],[105.2,-2.345],[105.115,-2.38],[104.885,-2.285],[104.77,-2.43],[104.745,-2.34],[104.875,-2.165],[104.875,-2.08],[104.775,-2],[104.665,-2.03],[104.635,-1.92],[104.565,-1.86],[104.53,-1.735],[104.43,-1.695],[104.32,-1.805],[104.125,-1.83],[103.96,-1.79],[103.885,-1.795],[103.535,-1.97],[103.525,-2.225],[103.46,-2.24],[103.465,-2.35],[103.42,-2.395],[103.215,-2.185],[103.17,-2.285],[103.205,-2.36],[103.125,-2.4],[102.86,-2.355],[102.865,-2.46],[102.79,-2.57],[102.62,-2.67],[102.485,-2.73],[102.4,-2.71],[102.26,-2.64],[102.235,-2.685],[102.065,-2.78]]]}},{type:"Feature",properties:{r:"SUMATERA BAG. SELATAN",p:"Lampung"},geometry:{type:"Polygon",coordinates:[[[103.765,-4.805],[103.61,-4.915],[103.655,-4.98],[103.79,-5.03],[103.915,-5.14],[103.9,-5.22],[104,-5.265],[103.995,-5.315],[104.11,-5.445],[104.26,-5.54],[104.3,-5.645],[104.385,-5.69],[104.54,-5.84],[104.56,-5.93],[104.7,-5.93],[104.69,-5.81],[104.535,-5.56],[104.625,-5.49],[104.71,-5.525],[104.79,-5.61],[105.075,-5.745],[105.12,-5.78],[105.2,-5.68],[105.18,-5.58],[105.24,-5.57],[105.25,-5.46],[105.31,-5.465],[105.485,-5.66],[105.545,-5.66],[105.6,-5.81],[105.785,-5.83],[105.83,-5.655],[105.835,-5.385],[105.865,-5.255],[105.865,-5.04],[105.91,-4.945],[105.87,-4.85],[105.905,-4.47],[105.82,-4.3],[105.83,-4.16],[105.71,-4.15],[105.515,-3.87],[105.31,-3.755],[105.265,-3.885],[105.13,-3.955],[105.11,-4.06],[105.01,-4.17],[104.84,-4.22],[104.675,-4.295],[104.525,-4.32],[104.31,-4.44],[104.31,-4.63],[104.265,-4.71],[104.335,-4.815],[104.3,-4.89],[104.21,-4.895],[104.08,-4.945],[103.89,-4.935],[103.855,-4.855],[103.765,-4.805]]]}},{type:"Feature",properties:{r:"SUMATERA BAG. SELATAN",p:"Bengkulu"},geometry:{type:"MultiPolygon",coordinates:[[[[101.335,-2.295],[101.17,-2.365],[101.025,-2.48],[101.105,-2.585],[101.325,-2.74],[101.42,-2.925],[101.565,-3.16],[101.635,-3.25],[102.065,-3.55],[102.22,-3.645],[102.265,-3.795],[102.305,-3.845],[102.285,-3.93],[102.315,-3.99],[102.7,-4.27],[102.875,-4.42],[102.92,-4.495],[103.05,-4.545],[103.175,-4.62],[103.395,-4.815],[103.415,-4.87],[103.51,-4.87],[103.61,-4.915],[103.765,-4.805],[103.725,-4.755],[103.695,-4.64],[103.62,-4.505],[103.615,-4.42],[103.39,-4.335],[103.185,-4.245],[103.14,-4.045],[103.105,-4.02],[102.98,-4.035],[102.91,-3.99],[102.77,-3.96],[102.63,-3.815],[102.7,-3.79],[102.895,-3.63],[102.995,-3.585],[103.015,-3.485],[102.975,-3.395],[102.87,-3.375],[102.765,-3.28],[102.63,-3.375],[102.565,-3.345],[102.46,-3.25],[102.49,-3.15],[102.43,-3.09],[102.24,-3.06],[102.225,-2.955],[102.065,-2.78],[101.9,-2.74],[101.735,-2.635],[101.565,-2.45],[101.515,-2.305],[101.435,-2.235],[101.335,-2.295]]],[[[102.405,-5.405],[102.275,-5.31],[102.17,-5.28],[102.1,-5.335],[102.3,-5.475],[102.405,-5.405]]]]}},{type:"Feature",properties:{r:"SUMATERA BAG. TENGAH",p:"Sumatera Barat"},geometry:{type:"MultiPolygon",coordinates:[[[[100.175,.76],[99.825,.87],[99.795,.78],[99.82,.71],[99.915,.57],[99.91,.505],[99.815,.47],[99.685,.5],[99.585,.565],[99.34,.475],[99.15,.25],[99.245,.215],[99.315,.245],[99.41,.165],[99.49,.155],[99.61,.1],[99.745,-.03],[99.76,-.17],[99.815,-.295],[100,-.455],[100.16,-.67],[100.3,-.815],[100.355,-.975],[100.415,-1.04],[100.365,-1.15],[100.425,-1.195],[100.405,-1.265],[100.57,-1.33],[100.57,-1.445],[100.635,-1.51],[100.645,-1.595],[100.785,-1.815],[100.86,-1.89],[100.885,-2.035],[100.83,-2.14],[100.925,-2.335],[101.025,-2.48],[101.17,-2.365],[101.335,-2.295],[101.26,-2.08],[101.14,-1.92],[101.115,-1.705],[101.225,-1.73],[101.475,-1.7],[101.52,-1.64],[101.675,-1.5],[101.68,-1.29],[101.795,-1.24],[101.84,-1.165],[101.785,-1.13],[101.77,-1.04],[101.675,-.965],[101.525,-.93],[101.435,-.845],[101.235,-.705],[101.04,-.475],[101,-.4],[100.855,-.32],[100.79,-.205],[100.75,-.065],[100.845,-.03],[100.845,.185],[100.51,.445],[100.37,.41],[100.265,.45],[100.165,.65],[100.175,.76]]],[[[100.4,-3.185],[100.475,-3.115],[100.47,-3.015],[100.255,-2.79],[100.19,-2.79],[100.19,-2.965],[100.255,-3.055],[100.4,-3.185]]],[[[100.205,-2.695],[99.985,-2.485],[99.96,-2.555],[99.995,-2.64],[100.01,-2.82],[100.14,-2.82],[100.22,-2.74],[100.205,-2.695]]],[[[99.825,-2.295],[99.72,-2.16],[99.695,-2.07],[99.595,-2.015],[99.53,-2.155],[99.715,-2.315],[99.825,-2.295]]],[[[99.275,-1.635],[99.21,-1.575],[99.165,-1.415],[99.115,-1.365],[98.98,-1.095],[98.94,-1.065],[98.885,-.915],[98.77,-.955],[98.66,-.965],[98.645,-1.095],[98.595,-1.2],[98.81,-1.53],[98.825,-1.61],[98.885,-1.68],[99.1,-1.8],[99.245,-1.78],[99.21,-1.64],[99.275,-1.635]]]]}},{type:"Feature",properties:{r:"SUMATERA BAG. UTARA",p:"Sumatera Utara"},geometry:{type:"MultiPolygon",coordinates:[[[[100.315,2.555],[100.205,2.71],[100.13,2.68],[100.02,2.73],[99.98,2.95],[99.78,3.12],[99.75,3.18],[99.59,3.23],[99.49,3.335],[99.18,3.545],[98.96,3.67],[98.795,3.725],[98.71,3.805],[98.675,3.915],[98.51,4.005],[98.475,4.045],[98.305,4.08],[98.265,4.175],[98.27,4.29],[98.19,4.295],[98.065,4.24],[98,3.98],[97.89,3.915],[97.895,3.85],[97.785,3.745],[97.845,3.58],[97.915,3.485],[97.905,3.435],[97.99,3.33],[97.865,3.255],[97.935,3.14],[97.895,3.085],[97.925,2.91],[98.055,2.81],[98.07,2.675],[98.025,2.575],[98.065,2.445],[98.13,2.325],[98.1,2.19],[98.355,2.005],[98.445,1.99],[98.535,1.935],[98.66,1.765],[98.76,1.765],[98.82,1.62],[98.73,1.515],[98.79,1.415],[98.915,1.115],[98.975,.92],[98.98,.83],[99.04,.775],[99.04,.65],[99.09,.62],[99.125,.51],[99.15,.25],[99.34,.475],[99.585,.565],[99.685,.5],[99.815,.47],[99.91,.505],[99.915,.57],[99.82,.71],[99.795,.78],[99.825,.87],[100.175,.76],[100.21,.865],[100.225,1.145],[100.15,1.225],[100.07,1.36],[100.105,1.415],[100.35,1.525],[100.44,1.6],[100.375,1.815],[100.305,1.88],[100.315,2.175],[100.28,2.355],[100.315,2.555]]],[[[98.5,-.46],[98.505,-.365],[98.45,-.26],[98.37,-.35],[98.365,-.44],[98.315,-.535],[98.39,-.575],[98.485,-.51],[98.5,-.46]]],[[[98.48,-.16],[98.445,-.05],[98.345,-.045],[98.405,-.17],[98.51,-.32],[98.56,-.28],[98.48,-.16]]],[[[97.93,.995],[97.835,1.07],[97.79,1.145],[97.695,1.185],[97.485,1.475],[97.35,1.545],[97.32,1.475],[97.235,1.415],[97.08,1.43],[97.235,1.275],[97.31,1.175],[97.39,1.02],[97.39,.95],[97.485,.915],[97.615,.825],[97.705,.575],[97.825,.565],[97.885,.645],[97.9,.905],[97.93,.995]]],[[[98.55,.16],[98.54,.09],[98.69,.07],[98.845,.085],[98.835,.14],[98.715,.175],[98.55,.16]]]]}},{type:"Feature",properties:{r:"SUMATERA BAG. UTARA",p:"Aceh"},geometry:{type:"MultiPolygon",coordinates:[[[[98.27,4.29],[98.275,4.425],[98.205,4.5],[98.055,4.555],[98.005,4.635],[97.965,4.79],[97.91,4.89],[97.665,5.075],[97.525,5.24],[97.495,5.25],[97.27,5.155],[96.975,5.275],[96.83,5.28],[96.65,5.215],[96.36,5.225],[96.29,5.26],[96.125,5.28],[95.93,5.415],[95.89,5.51],[95.76,5.575],[95.61,5.625],[95.51,5.605],[95.415,5.65],[95.195,5.545],[95.25,5.395],[95.2,5.295],[95.29,5.19],[95.425,4.825],[95.56,4.645],[95.615,4.63],[95.905,4.345],[96.01,4.225],[96.115,4.145],[96.19,4.125],[96.43,3.825],[96.56,3.745],[96.76,3.75],[96.885,3.68],[96.92,3.605],[97.02,3.525],[97.185,3.245],[97.27,3.215],[97.33,3.03],[97.42,2.93],[97.605,2.865],[97.645,2.67],[97.66,2.41],[97.745,2.28],[97.88,2.25],[97.955,2.27],[98.1,2.19],[98.13,2.325],[98.065,2.445],[98.025,2.575],[98.07,2.675],[98.055,2.81],[97.925,2.91],[97.895,3.085],[97.935,3.14],[97.865,3.255],[97.99,3.33],[97.905,3.435],[97.915,3.485],[97.845,3.58],[97.785,3.745],[97.895,3.85],[97.89,3.915],[98,3.98],[98.065,4.24],[98.19,4.295],[98.27,4.29]]],[[[97.33,2.15],[97.245,2.23],[97.205,2.175],[97.305,2.055],[97.33,2.15]]],[[[96.48,2.415],[96.445,2.49],[96.245,2.6],[96.09,2.76],[95.98,2.79],[95.885,2.92],[95.775,2.905],[95.7,2.78],[95.93,2.595],[96.065,2.58],[96.24,2.45],[96.31,2.375],[96.41,2.345],[96.48,2.415]]],[[[95.34,5.895],[95.275,5.805],[95.34,5.78],[95.385,5.84],[95.34,5.895]]]]}},{type:"Feature",properties:{r:"KALIMANTAN",p:"Kalimantan Tengah"},geometry:{type:"Polygon",coordinates:[[[113.775,.56],[113.645,.41],[113.625,.31],[113.53,.26],[113.415,.275],[113.325,.245],[113.455,.065],[113.48,-.05],[113.43,-.19],[113.325,-.25],[113.25,-.36],[113.3,-.425],[113.255,-.55],[113.16,-.47],[113.085,-.52],[113.005,-.52],[112.755,-.635],[112.58,-.705],[112.495,-.7],[112.38,-.755],[112.12,-.735],[112.06,-.795],[111.97,-.825],[111.65,-1.015],[111.585,-1.1],[111.575,-1.185],[111.415,-1.27],[111.325,-1.375],[111.24,-1.42],[111.135,-1.53],[111.01,-1.525],[110.92,-1.615],[111.015,-1.66],[111.025,-1.865],[110.995,-1.985],[111.01,-2.125],[111.14,-2.405],[111.14,-2.735],[111.065,-2.765],[110.96,-2.885],[110.805,-2.96],[110.755,-3.01],[110.905,-3.085],[111.06,-3.06],[111.295,-2.935],[111.45,-2.93],[111.585,-3.01],[111.76,-2.91],[111.835,-3.06],[111.815,-3.19],[111.845,-3.36],[111.82,-3.545],[111.905,-3.57],[112.115,-3.38],[112.205,-3.33],[112.305,-3.315],[112.39,-3.34],[112.525,-3.44],[112.62,-3.425],[113.02,-3.165],[112.95,-3.085],[113.035,-2.995],[113.185,-3.075],[113.24,-3.175],[113.345,-3.245],[113.44,-3.24],[113.465,-3.185],[113.62,-3.185],[113.645,-3.3],[113.63,-3.455],[113.715,-3.475],[113.885,-3.43],[114.04,-3.355],[114.11,-3.345],[114.31,-3.435],[114.47,-3.005],[114.505,-2.88],[114.63,-2.82],[114.675,-2.76],[114.785,-2.69],[114.82,-2.56],[114.91,-2.42],[114.88,-2.325],[114.905,-2.265],[115.13,-2.21],[115.33,-2.035],[115.31,-1.99],[115.36,-1.905],[115.34,-1.765],[115.405,-1.475],[115.425,-1.435],[115.68,-1.36],[115.68,-1.425],[115.72,-1.425],[115.8,-1.295],[115.805,-1.085],[115.74,-1.105],[115.63,-.98],[115.46,-.885],[115.415,-.775],[115.38,-.58],[115.33,-.51],[115.275,-.31],[115.275,-.22],[115.345,0],[115.275,.03],[115.185,.005],[115.085,-.12],[115.005,-.18],[114.965,-.1],[115.02,.06],[114.955,.285],[114.97,.365],[115.075,.535],[115.055,.635],[114.975,.735],[114.735,.675],[114.665,.62],[114.38,.59],[114.185,.65],[114.035,.645],[113.97,.605],[113.775,.56]]]}},{type:"Feature",properties:{r:"KALIMANTAN",p:"Kalimantan Selatan"},geometry:{type:"MultiPolygon",coordinates:[[[[115.68,-1.425],[115.68,-1.36],[115.425,-1.435],[115.405,-1.475],[115.34,-1.765],[115.36,-1.905],[115.31,-1.99],[115.33,-2.035],[115.13,-2.21],[114.905,-2.265],[114.88,-2.325],[114.91,-2.42],[114.82,-2.56],[114.785,-2.69],[114.675,-2.76],[114.63,-2.82],[114.505,-2.88],[114.47,-3.005],[114.31,-3.435],[114.41,-3.485],[114.525,-3.475],[114.535,-3.565],[114.61,-3.685],[114.605,-3.855],[114.63,-4.015],[114.605,-4.13],[114.715,-4.17],[114.875,-4.07],[115.06,-3.985],[115.585,-3.78],[115.76,-3.695],[115.835,-3.635],[115.97,-3.61],[116.01,-3.45],[116.085,-3.305],[116.17,-3.265],[116.165,-3.175],[116.265,-3.135],[116.19,-3.065],[116.11,-2.93],[116.215,-2.94],[116.245,-3.01],[116.335,-2.925],[116.37,-2.825],[116.365,-2.655],[116.39,-2.59],[116.31,-2.515],[116.54,-2.515],[116.575,-2.365],[116.39,-2.315],[116.045,-2.29],[115.995,-2.27],[115.875,-2.35],[115.815,-2.185],[115.83,-2.045],[115.75,-2],[115.74,-1.785],[115.69,-1.635],[115.605,-1.465],[115.68,-1.425]]],[[[116.4,-3.395],[116.325,-3.535],[116.395,-3.63],[116.435,-3.41],[116.4,-3.395]]],[[[116.305,-3.72],[116.265,-3.405],[116.27,-3.22],[116.125,-3.32],[116.055,-3.48],[116.015,-3.65],[116.02,-3.725],[116.075,-3.8],[116.055,-4.04],[116.115,-4.035],[116.31,-3.88],[116.305,-3.72]]]]}},{type:"Feature",properties:{r:"JAWA TIMUR",p:"Bali"},geometry:{type:"MultiPolygon",coordinates:[[[[115.55,-8.665],[115.47,-8.725],[115.59,-8.805],[115.625,-8.77],[115.55,-8.665]]],[[[115.62,-8.29],[115.5,-8.175],[115.215,-8.06],[115.135,-8.075],[115.025,-8.175],[114.86,-8.195],[114.69,-8.135],[114.45,-8.12],[114.47,-8.22],[114.55,-8.335],[114.64,-8.4],[114.795,-8.405],[114.925,-8.465],[115.155,-8.66],[115.185,-8.72],[115.135,-8.85],[115.235,-8.82],[115.255,-8.715],[115.325,-8.625],[115.605,-8.5],[115.715,-8.375],[115.62,-8.29]]]]}},{type:"Feature",properties:{r:"SUMATERA BAG. SELATAN",p:"Bangka-Belitung"},geometry:{type:"MultiPolygon",coordinates:[[[[106.91,-2.93],[106.815,-2.89],[106.725,-2.965],[106.86,-3.03],[106.91,-2.93]]],[[[108.295,-2.85],[108.265,-2.755],[108.2,-2.68],[108.065,-2.595],[107.79,-2.555],[107.67,-2.56],[107.645,-2.75],[107.595,-2.785],[107.61,-2.92],[107.58,-3.01],[107.64,-3.12],[107.605,-3.23],[107.755,-3.2],[107.89,-3.085],[107.965,-3.15],[107.995,-3.24],[108.075,-3.225],[108.09,-3.16],[108.19,-3.135],[108.205,-3.005],[108.295,-2.85]]],[[[106.77,-2.56],[106.355,-2.465],[106.265,-2.35],[106.2,-2.18],[106.165,-2.005],[106.175,-1.88],[106.035,-1.68],[106.035,-1.575],[105.875,-1.49],[105.72,-1.525],[105.76,-1.645],[105.715,-1.775],[105.65,-1.705],[105.61,-1.54],[105.46,-1.565],[105.35,-1.65],[105.395,-1.74],[105.375,-1.82],[105.155,-1.935],[105.125,-2.005],[105.145,-2.08],[105.23,-2.07],[105.305,-2.135],[105.45,-2.125],[105.565,-2.065],[105.605,-2.115],[105.75,-2.135],[105.795,-2.17],[105.83,-2.395],[105.945,-2.5],[105.9,-2.63],[105.985,-2.82],[106.095,-2.84],[106.3,-2.915],[106.35,-2.96],[106.445,-2.98],[106.53,-3.105],[106.6,-3.07],[106.705,-3.095],[106.745,-3.02],[106.615,-2.945],[106.61,-2.87],[106.675,-2.7],[106.77,-2.56]]]]}},{type:"Feature",properties:{r:"JAWA BARAT",p:"Jawa Barat"},geometry:{type:"Polygon",coordinates:[[[108.895,-6.815],[108.835,-6.79],[108.75,-6.81],[108.605,-6.76],[108.54,-6.485],[108.455,-6.44],[108.37,-6.34],[108.36,-6.245],[108.215,-6.24],[108.14,-6.325],[108.095,-6.325],[107.81,-6.19],[107.68,-6.24],[107.62,-6.185],[107.47,-6.145],[107.355,-5.975],[107.28,-5.955],[107.15,-5.975],[107.03,-5.92],[107.135,-6.065],[107.285,-6.135],[107.275,-6.265],[107.22,-6.33],[107.215,-6.46],[107.165,-6.5],[107.215,-6.635],[107.135,-6.67],[107.045,-6.655],[107,-6.73],[106.905,-6.79],[106.725,-6.72],[106.63,-6.755],[106.57,-6.725],[106.49,-6.75],[106.51,-6.77],[106.45,-6.835],[106.405,-6.99],[106.45,-6.955],[106.535,-6.985],[106.54,-7.055],[106.4,-7.21],[106.375,-7.31],[106.525,-7.41],[107.105,-7.455],[107.21,-7.485],[107.41,-7.495],[107.59,-7.57],[107.685,-7.66],[107.805,-7.685],[107.865,-7.745],[107.955,-7.74],[108.325,-7.815],[108.455,-7.82],[108.54,-7.69],[108.8,-7.665],[108.735,-7.605],[108.74,-7.535],[108.705,-7.39],[108.545,-7.28],[108.595,-7.14],[108.695,-7.14],[108.79,-7.06],[108.8,-6.935],[108.895,-6.815]]]}},{type:"Feature",properties:{r:"JABODETABEK",p:"Bodebek"},geometry:{type:"Polygon",coordinates:[[[106.77,-6.32],[106.765,-6.37],[106.63,-6.385],[106.43,-6.35],[106.425,-6.465],[106.405,-6.525],[106.43,-6.68],[106.475,-6.745],[106.49,-6.75],[106.57,-6.725],[106.63,-6.755],[106.725,-6.72],[106.905,-6.79],[107,-6.73],[107.045,-6.655],[107.135,-6.67],[107.215,-6.635],[107.165,-6.5],[107.215,-6.46],[107.22,-6.33],[107.275,-6.265],[107.285,-6.135],[107.135,-6.065],[107.03,-5.92],[107,-6.005],[106.99,-6.145],[106.985,-6.235],[106.925,-6.38],[106.79,-6.335],[106.78,-6.315],[106.77,-6.32]]]}}]};var Ne={w:384,h:144,b:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABCRAPDQYBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADGy0tLyIKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADHz9APTUaBgEBAAAAAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACFj1RT0gyGxINCAYGCQ0LBQECBAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCVJZmdPPjw6MCUeICQfFA0OEgsCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAhM0WGphVlhkZ1Y9OkY9Kh8dHxkMAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBgYBAAAAAAAAAAAAAAAABRYyS0U8QENGPykkMzYkCgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAhIqQExaVDQaBgAAAAAAAAAAAAAABxAEAQQJDR0hEAkCAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAAQSKiAPGzI+MREPIiofCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcXKSwiHRMKBgAAAAAAAAAAAAAAAAIAAAAACyIYAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEExUEBBAfGwUCCxkaBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEDQ4EAgEAAQAAAAAAAAAAAAAAAAAAAAAAAwsIAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABA4LAQEEBgEAAQoOAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQKAgAAAAAAAAECAAIDAQEAAAAAAAEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAQsPCwwHCAUBAgwRDgQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABhskHh8dHRcOEB0oIxAEAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwcBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAQAAAAADAQACAAEGDRkfGAgBCSM+RTw+QzYfFBASCwYRDgQBAQEAAAAAAAIIBwYKCwsQEh4zKyIRCg4YGQsCAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgQFBAIBDSMwKSAkIhQIBgMCAQABAAAAAAAAAAAAAAAAAAAAAAABAQUKBwUCAAACAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwkPCwYHBAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEEDw8MCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABA8bLiURBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQIDAwMFAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBETE/QywKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQYNExkdHR4gEAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAELExEPKkdTSzAOAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABRIfKjU6Q0tGMxwFAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAw8oOzw6RU1OQSUIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQgSGyEmN05VTzgXDwcBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACSI9UVhgWFJGLBECAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBAUHESg8SUY5Mx4GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADShATlRhW084FQIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgkYMUlYVjoYBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAACDyU7P0BLRjIYBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEGD1VV0YqDgEAAAAAAAAAAAAAAAAAAAAAAAAAAAACCRowMioqJhADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABhgmLSYWBwAAAAAAAAAAAAAAAAAAAAAAAAAAAQMGEiAlGg0LCQIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIECAYCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgUMGBkOBQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgEAAAAAAAAAAAAAAQACBAQBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBwMAAAAAAAAAAAAEBwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgAAAAAAAAAAAQQNCwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADCAsKAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADBQIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",box:[94.5,141.1,-11.2,6.4],tw:3100,th:1170};var os={"SUMATERA BAG. UTARA":[98.7,3.1,125,-38],"SUMATERA BAG. TENGAH":[101.7,.6,150,-52],"SUMATERA BAG. SELATAN":[104.2,-3.2,-190,70],JABODETABEK:[106.6,-6.35,-150,62],"JAWA BARAT":[107.9,-6.95,-34,98],"JAWA TENGAH":[110.2,-7.2,-15,-92],"JAWA TIMUR":[112.4,-7.65,40,98],KALIMANTAN:[113.4,-1,-45,-125],"SULAWESI UTARA":[124.3,.85,60,-62],"SULAWESI TENGAH":[120.4,-1.2,196,4],"SULAWESI SELATAN":[120,-3.9,175,66]},as=n=>n==null||!isFinite(n)?"\u2014":n.toLocaleString("id-ID",{minimumFractionDigits:1,maximumFractionDigits:1})+"%",rm=n=>String(n??"").replace(/[&<>"']/g,A=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[A]);function am(n,A={}){let t=F=>n.querySelector(`[data-pt="${F}"]`),e=matchMedia("(prefers-reduced-motion:reduce)").matches,i=F=>{try{if(F===void 0)return localStorage.getItem("dsm-peta-putar");localStorage.setItem("dsm-peta-putar",F)}catch{}return null},s={sel:null,gs:!0,put:i()!=="0",tur:!1},r=1,a=1,o={T:!1,noo:!1,L:"",tg:0,F:F=>String(F),gr:()=>"",rows:[],tot:{m:0,df:0}},l=[],c=o.tot,u=t("pt"),h=A.dasar||"assets/peta/",d=new bi,g=new Wt(30,1,1,300),y=null;try{y=new fa({antialias:!0,alpha:!0})}catch{}let[p,m,E,T]=Ne.box,b=Ne.tw,C=Ne.th,S=F=>F-111,f=F=>-(F+2.4),v=.42,z=1.15,P=Uint8Array.from(atob(Ne.b),F=>F.charCodeAt(0)),D=(F,R)=>{let tA=Math.min(Ne.w-1.001,Math.max(0,(F-p)/(m-p)*Ne.w-.5)),Z=Math.min(Ne.h-1.001,Math.max(0,(T-R)/(T-E)*Ne.h-.5)),$=tA|0,W=Z|0,PA=tA-$,kA=Z-W,ot=(Rt,Et)=>P[Et*Ne.w+Rt];return((ot($,W)*(1-PA)+ot($+1,W)*PA)*(1-kA)+(ot($,W+1)*(1-PA)+ot($+1,W+1)*PA)*kA)/255*z};d.add(new Xi(16777215,14274500,2.2));let Y=new Ji(16777215,1.6);Y.position.set(-14,30,-10),Y.castShadow=!0,Y.shadow.mapSize.set(2048,2048),Object.assign(Y.shadow.camera,{left:-26,right:34,top:22,bottom:-22,near:5,far:70}),Y.shadow.radius=5,Y.shadow.bias=-.001,d.add(Y);let L=new Yt(new rn(200,200),new Gi({color:1323087,opacity:.26}));L.rotation.x=-Math.PI/2,L.position.y=-.28,L.receiveShadow=!0,d.add(L);let G={},X=[];for(let F of eh.features){let R=F.properties.r||"_",tA=G[R]||(X.push(G[R]={k:R,g:new He,pol:[],y:0,yt:0,v:{value:0},vt:0,bb:[1e9,-1e9,1e9,-1e9]}),G[R]);(F.geometry.type==="Polygon"?[F.geometry.coordinates]:F.geometry.coordinates).forEach($=>{tA.pol.push($),$[0].forEach(W=>{tA.bb=[Math.min(tA.bb[0],W[0]),Math.max(tA.bb[1],W[0]),Math.min(tA.bb[2],W[1]),Math.max(tA.bb[3],W[1])]})})}function eA(F,R){return F.onBeforeCompile=tA=>{tA.uniforms.uP=R,tA.fragmentShader=`uniform float uP;
`+tA.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.33)))*.35+vec3(.52,.57,.62),uP);
#include <opaque_fragment>`)},F}function H(F){X.forEach(R=>{let[tA,Z,$,W]=R.bb,PA=.06,kA=tA-PA,ot=Z+PA,Rt=$-PA,Et=W+PA,Tt=b/(m-p),ht=Math.ceil((ot-kA)*Tt),_t=Math.ceil((Et-Rt)*Tt),wt=document.createElement("canvas");wt.width=ht,wt.height=_t;let Dt=wt.getContext("2d"),me=Ct=>(Ct-kA)*Tt,Fe=Ct=>(Et-Ct)*Tt;Dt.beginPath(),R.pol.forEach(Ct=>Ct.forEach(x=>{x.forEach((I,Q)=>Q?Dt.lineTo(me(I[0]),Fe(I[1])):Dt.moveTo(me(I[0]),Fe(I[1]))),Dt.closePath()})),Dt.save(),Dt.clip("evenodd"),Dt.drawImage(F,-(kA-p)*Tt,-(T-Et)*Tt),Dt.lineWidth=3,Dt.strokeStyle="rgba(226,240,206,.62)",Dt.stroke(),Dt.restore();let ge=new Ii(wt);ge.colorSpace=Ht,ge.anisotropy=4;let Ze=Math.max(8,Math.round((ot-kA)*11)),Be=Math.max(8,Math.round((Et-Rt)*11)),_e=new rn(ot-kA,Et-Rt,Ze,Be);_e.rotateX(-Math.PI/2);let xe=_e.attributes.position,Pn=(kA+ot)/2,ne=(Rt+Et)/2;for(let Ct=0;Ct<xe.count;Ct++){let x=xe.getX(Ct)+Pn,I=ne-xe.getZ(Ct);xe.setXYZ(Ct,S(x),v+.012+D(x,I),f(I))}R.top=new Yt(_e,eA(new Mn({map:ge,alphaTest:.5,side:ee}),R.v));let dn=R.pol.map(Ct=>{let x=new ti(Ct[0].map(I=>new pA(S(I[0]),-f(I[1]))));return Ct.slice(1).forEach(I=>x.holes.push(new Sn(I.map(Q=>new pA(S(Q[0]),-f(Q[1])))))),x}),Ke=new Vi(dn,{depth:v,bevelEnabled:!1});Ke.rotateX(-Math.PI/2),R.side=new Yt(Ke,[eA(new ni({color:"#7E9A50"}),R.v),eA(new ni({color:"#7A5B43"}),R.v)]),R.side.castShadow=!0,R.side.userData.r=R.k,R.g.add(R.top,R.side),d.add(R.g)}),iA=!0,zA(),A.siap&&A.siap()}let iA=!1,J=new Image;J.onload=()=>H(J),J.onerror=()=>A.gagal&&A.gagal(),J.src=h+"tanah.jpg?v="+(A.v||"");for(let F in os){let R=G[F],tA=os[F];R.x=S(tA[0]),R.z=f(tA[1]),R.top0=v+D(tA[0],tA[1]),R.lebar=Math.max(R.bb[1]-R.bb[0],(R.bb[3]-R.bb[2])*1.5),R.cx=S((R.bb[0]+R.bb[1])/2),R.cz=f((R.bb[2]+R.bb[3])/2)}let sA=[0,1,2].map(()=>{let F=new Yt(new ki(.84,1,48),new Mn({color:"#E5362F",transparent:!0,side:ee,depthTest:!1}));return F.rotation.x=-Math.PI/2,F.renderOrder=3,F.visible=!1,d.add(F),F}),mA=()=>Math.max(1,2.5*a/r),bA=()=>({x:6.4,z:.4,r:38.5*mA(),po:.52}),IA={x:0,z:0,r:70,po:.12,az:-.7},O={...bA(),az:0},_A=0,TA=-1e9,NA=0,xA=()=>{Object.assign(O,bA()),O.az=Math.round(O.az/(2*Math.PI))*2*Math.PI,_A=O.az,TA=performance.now()},BA=1;function ut(){BA+=((s.sel?1:1+.85*Math.sin(IA.az)**2)-BA)*(e?1:.12);let F=IA.r*BA;g.position.set(IA.x+F*Math.sin(IA.po)*Math.sin(IA.az),F*Math.cos(IA.po),IA.z+F*Math.sin(IA.po)*Math.cos(IA.az)),g.lookAt(IA.x,.3,IA.z),g.updateMatrixWorld()}function OA(){r=u.clientWidth,a=u.clientHeight,y&&(y.setPixelRatio(Math.min(2,devicePixelRatio)),y.setSize(r,a,!1)),g.aspect=r/a||1,et(),nt(),!s.sel&&performance.now()-TA>1e5&&(O.r=bA().r)}let JA=0;function et(){let F=s.sel?165:0;JA+=(F-JA)*(e?1:.12),g.setViewOffset(r,a,JA,0,r,a),g.updateProjectionMatrix()}let nA={},dA=t("lbs"),hA=t("grs"),RA="http://www.w3.org/2000/svg",gA=new ResizeObserver(()=>nt());Object.keys(os).forEach((F,R)=>{let tA=document.createElement("button");tA.className="pl0",tA.dataset.r=F,dA.append(tA);let Z=document.createElementNS(RA,"polyline");hA.append(Z);let $=document.createElement("button");$.className="pin",$.dataset.r=F,$.tabIndex=-1,$.setAttribute("aria-label",F),$.innerHTML='<svg width="24" height="32" viewBox="0 0 24 32"><path d="M12 31C10 24 1.5 19 1.5 11.5a10.5 10.5 0 0121 0C22.500 19 14 24 12 31z" fill="#E03A36" stroke="#fff" stroke-width="1.3"/><circle cx="12" cy="11.500" r="4.600" fill="#fff"/></svg>',$.style.setProperty("--d",700+R*90+"ms"),dA.append($),gA.observe(tA),nA[F]={e:tA,l:Z,o:$,off:!0,x:0,y:0,w:90,h:40,i:R}});let XA=new B,DA=!1;function ZA(F){let R=Math.cos(IA.az);if(DA=!s.sel&&F.length>1&&(DA?R<.985:R<.97),!DA){F.forEach(([,PA])=>{PA.sisi=0,PA.kx=null});return}let tA=[...F].sort((PA,kA)=>PA[1].ax+(PA[1].sisi||0)*14-(kA[1].ax+(kA[1].sisi||0)*14)),Z=Math.ceil(tA.length/2),$=Math.min(...F.map(PA=>PA[1].ax)),W=Math.max(...F.map(PA=>PA[1].ax));[[tA.slice(0,Z),-1],[tA.slice(Z),1]].forEach(([PA,kA])=>{PA.sort((ht,_t)=>ht[1].ay-_t[1].ay);let ot=118,Rt=a-56,Et=ot;PA.forEach(([,ht])=>{ht.sisi=kA,ht.kx=kA<0?$-ht.w/2-52:W+ht.w/2+52,ht.ky=Math.max(Et,ht.ay-ht.h+10),Et=ht.ky+ht.h+7});let Tt=Rt;for(let ht=PA.length-1;ht>=0;ht--){let _t=PA[ht][1];_t.ky=Math.max(ot,Math.min(_t.ky,Tt-_t.h)),Tt=_t.ky-7}})}function $A(F){let R=[];for(let $ in nA){let W=nA[$],PA=G[$];XA.set(PA.x,PA.top0+PA.y,PA.z).project(g),W.ax=(XA.x+1)/2*r,W.ay=(1-XA.y)/2*a,W.o.style.transform=`translate(${(W.ax-12).toFixed(1)}px,${(W.ay-31).toFixed(1)}px)`;let kA=W.off||W.ax<-6||W.ax>r+6||W.ay<34||W.ay>a+20;W.e.classList.toggle("lr",kA),W.o.classList.toggle("lr",kA),W.l.classList.toggle("lr",kA),kA||R.push([$,W])}ZA(R);let tA=Math.min(1,r/1180),Z=R.map(([$,W])=>({x:W.ax,y:W.ay-30,w:18,h:28,pin:1,k:$}));Z.push({x:r-26,y:0,w:52,h:118},{x:185,y:a-48,w:380,h:48}),R.sort(($,W)=>(W[0]===s.sel)-($[0]===s.sel)||$[1].i-W[1].i);for(let[$,W]of R){let PA=os[$],kA=W.w/2,ot=ne=>Math.min(r-kA-4,Math.max(kA+4,ne)),Rt=ne=>Math.min(a-W.h-4,Math.max(4,ne)),Et=s.sel===$,Tt=DA&&W.kx!=null,ht=ot(Tt?W.kx:Et?W.ax:W.ax+PA[2]*tA),_t=Rt(Tt?W.ky:Et?W.ay-W.h-42:W.ay+PA[3]*tA-W.h/2),wt=Tt?[ht,_t]:null,Dt=1e9;if(!Tt)for(let ne=0;ne<26;ne++){let dn=ne*9;if(dn>Dt)break;for(let Ke=0;Ke<(ne?14:1);Ke++){let Ct=Ke/14*6.283,x=ot(ht+Math.cos(Ct)*dn),I=Rt(_t+Math.sin(Ct)*dn);if(Z.some(k=>Math.abs(k.x-x)<(k.w+W.w)/2+3&&I<k.y+k.h+2&&I+W.h+2>k.y))continue;let V=Math.hypot(x-ht,I-_t)+Math.hypot(x-(W.tx??x),I-(W.ty??I))*.3;V<Dt&&(Dt=V,wt=[x,I])}}wt=wt||[ht,_t],W.tx=wt[0],W.ty=wt[1],Z.push({x:wt[0],y:wt[1],w:W.w,h:W.h}),W.x+=(wt[0]-W.x)*F,W.y+=(wt[1]-W.y)*F,W.e.style.transform=`translate(${(W.x-kA).toFixed(1)}px,${W.y.toFixed(1)}px)`;let me=(W.pw||W.w)/2,Fe=W.y+W.h-(W.ph||26)/2,ge=W.ax<W.x-me-6,Ze=W.ax>W.x+me+6,Be=W.ay<W.y,_e=ge?W.x-me:Ze?W.x+me:W.x,xe=ge||Ze?Fe:Be?W.y:W.y+W.h,Pn=ge?_e-12:Ze?_e+12:_e;W.l.setAttribute("points",`${_e.toFixed(1)},${xe.toFixed(1)} ${Pn.toFixed(1)},${xe.toFixed(1)} ${W.ax.toFixed(1)},${W.ay.toFixed(1)}`),W.l.style.opacity=s.sel&&!Et?0:1}}let nt=()=>{for(let F in nA){let R=nA[F];R.w=R.e.offsetWidth||90,R.h=R.e.offsetHeight||44;let tA=R.e.querySelector("b");R.pw=tA&&tA.offsetWidth,R.ph=tA&&tA.offsetHeight}},U=!0,vt=0,qA=0,at=0,uA=0,ft=!1,zA=()=>{!ft&&U&&iA&&y&&(ft=!0,vt=performance.now(),requestAnimationFrame(HA))};U=!1,new IntersectionObserver(F=>{let R=F[F.length-1];U=NA?R.isIntersecting:R.intersectionRatio>.35,zA()},{threshold:[0,.4]}).observe(u);function HA(F){if(!U||!n.isConnected){ft=!1;return}requestAnimationFrame(HA),NA||(NA=F,u.classList.add("siap"));let R=Math.max(0,F-vt)/1e3,tA=Math.min(.05,R);vt=F,s.put&&!N&&F-TA>3500&&!s.sel&&!s.tur&&(O.az+=(_A+Math.sin((F-NA)/4500)*.2-O.az)*Math.min(1,tA*1.2));let Z=e?1:1-Math.exp(-tA*3.4);for(let W in IA)IA[W]+=(O[W]-IA[W])*Z;X.forEach((W,PA)=>{let kA=e?1:Math.min(1,Math.max(0,(F-NA-PA*70)/900)),ot=1-Math.pow(1-kA,3);W.y+=(W.yt-W.y)*Z*1.3,W.v.value+=(W.vt-W.v.value)*Z*1.3,W.g.position.y=W.y-(1-ot)*2.2,W.g.scale.y=Math.max(.02,ot)}),sA.forEach((W,PA)=>{let kA=W.userData.q;if(W.visible=!!kA&&F-NA>1700&&(!s.sel||s.sel===kA.k),!W.visible)return;let ot=e?.5:(F/1900+PA*.33)%1;W.position.set(kA.x,kA.top0+kA.y+.05,kA.z),W.scale.setScalar(.2+ot*1.15),W.material.opacity=(1-ot)*.95});let $=c.g||0;qA+=((o.T?c.cap||0:$)-qA)*Z,at+=((c.proj||0)-at)*Z,uA+=(c.m-uA)*Z,M(),et(),ut(),y&&y.render(d,g),$A(F-NA<700||e?1:1-Math.exp(-R*8))}function M(){let F=Math.abs(c.m-uA)<Math.max(.5,c.m*.001)?c.m:uA,R=o.T?`${o.L} <b>${as(qA)}</b> \u2022 TIME GONE <b>${as(o.tg)}</b> \u2022 PROYEKSI <b>${as(at)}</b>`:`${o.L} <b>${o.F(F)}</b> \u2022 ${o.noo?`<b class="${c.df<0?"dn":"up"}">${c.df>0?"+":""}${o.F(c.df)}</b>`:c.g==null?"pembanding belum ada":`<b class="${c.g>=0?"up":"dn"}">${c.g>=0?"\u25B2":"\u25BC"} ${as(Math.abs(qA))}</b>`} vs bulan lalu`,tA=t("sub");tA._h!==R&&(tA.innerHTML=R,tA._h=R)}let _=new qi,N=null,rA=0,j=new Map,oA=y&&y.domElement,fA=F=>{O.r=Math.min(bA().r*1.2,Math.max(12,F)),TA=performance.now()},K=()=>{let[F,R]=[...j.values()];return Math.max(20,Math.hypot(F.clientX-R.clientX,F.clientY-R.clientY))};if(oA){y.shadowMap.enabled=!0,y.shadowMap.type=En,u.prepend(oA),oA.addEventListener("pointerdown",Z=>{j.set(Z.pointerId,Z);try{oA.setPointerCapture(Z.pointerId)}catch{}N={x:Z.clientX,y:Z.clientY,g:0},oA.classList.add("g"),j.size===2&&(rA=K())}),oA.addEventListener("pointermove",Z=>{if(!j.has(Z.pointerId))return;if(j.set(Z.pointerId,Z),j.size===2){let PA=K();fA(O.r*rA/PA),rA=PA,N.g=99;return}let $=Z.clientX-N.x,W=Z.clientY-N.y;if(N.x=Z.clientX,N.y=Z.clientY,N.g+=Math.abs($)+Math.abs(W),!(N.g<5)){if(s.tur&&w(!1),s.gs!==!!(Z.buttons&2||Z.shiftKey)){let PA=O.r*2*Math.tan(Math.PI/12)/a,kA=Math.cos(IA.az),ot=Math.sin(IA.az);O.x+=(-$*kA-W*ot)*PA,O.z+=($*ot-W*kA)*PA,O.x=Math.min(30,Math.max(-17,O.x)),O.z=Math.min(9,Math.max(-9,O.z)),TA=performance.now();return}O.az-=$*.0075,_A=O.az,Z.pointerType==="mouse"&&(O.po=Math.min(1.3,Math.max(.08,O.po-W*.005))),TA=performance.now()}});let F=Z=>{if(j.delete(Z.pointerId)){if(j.size){let $=[...j.values()][0];N={x:$.clientX,y:$.clientY,g:99};return}N&&N.g<5&&Z.type==="pointerup"&&Z.button===0&&AA(Z),N=null,oA.classList.remove("g")}};oA.addEventListener("pointerup",F),oA.addEventListener("pointercancel",F);let R=!1,tA=0;u.addEventListener("pointermove",()=>{performance.now()-tA>250&&(R=!0)}),u.addEventListener("pointerleave",()=>{R=!1}),addEventListener("wheel",Z=>{(!R||!u.contains(Z.target))&&(tA=performance.now())},{passive:!0,capture:!0}),u.addEventListener("wheel",Z=>{let $=n.classList.contains("penuh");if(!R&&!$&&!Z.ctrlKey)return;let W=bA().r*1.2;if(Z.deltaY>0&&O.r>=W-.01&&!$&&!Z.ctrlKey)return;Z.preventDefault();let PA=Math.exp(Math.max(-60,Math.min(60,Z.deltaY))*.0022),kA=O.r;fA(O.r*PA);let ot=1-O.r/kA,Rt=oA.getBoundingClientRect();_.setFromCamera(new pA((Z.clientX-Rt.left)/Rt.width*2-1,1-(Z.clientY-Rt.top)/Rt.height*2),g);let Et=_.ray.origin,Tt=_.ray.direction,ht=-Et.y/Tt.y;if(ht>0){let _t=bA();if(ot>0)O.x+=(Et.x+Tt.x*ht-O.x)*ot,O.z+=(Et.z+Tt.z*ht-O.z)*ot;else if(!s.sel){let wt=Math.min(1,Math.max(0,(O.r-kA)/(_t.r-kA||1)));O.x+=(_t.x-O.x)*wt,O.z+=(_t.z-O.z)*wt}}},{passive:!1}),oA.addEventListener("contextmenu",Z=>Z.preventDefault())}else u.classList.add("no3d");function AA(F){let R=oA.getBoundingClientRect();_.setFromCamera(new pA((F.clientX-R.left)/R.width*2-1,1-(F.clientY-R.top)/R.height*2),g);let tA=_.intersectObjects(X.map($=>$.side))[0],Z=tA&&tA.object.userData.r;s.tur&&w(!1),cA(Z&&G[Z].ada&&Z!==s.sel?Z:null)}function cA(F){s.sel=F;let R=G[F];R?(O.x=R.cx,O.z=R.cz,O.r=11+R.lebar*1.5,O.po=.66):xA(),lA(),SA()}let CA=0;function w(F){if(s.tur=F,clearTimeout(CA),!t("tur")||(t("tur").classList.toggle("on",F),t("tur").textContent=F?"HENTIKAN TUR":"TUR REGION",!F))return;let R=aA(),tA=0;(function Z(){if(s.tur){if(tA>=R.length){w(!1),cA(null);return}cA(R[tA++].a),CA=setTimeout(function(){if(!n.isConnected||!U){w(!1);return}Z()},3800)}})()}let q=F=>!!G[F]&&F!=="_"&&!!nA[F],aA=()=>l.filter(F=>q(F.a)).sort((F,R)=>o.T?(F.proj??1e9)-(R.proj??1e9):o.noo?F.df-R.df:(F.g??1e9)-(R.g??1e9));function lA(){let F=new Set(l.map(R=>R.a));X.forEach(R=>{let tA=s.sel===R.k,Z=q(R.k)&&F.has(R.k);R.ada=Z,R.yt=tA?.75:0,R.vt=Z?s.sel&&!tA?.8:0:.84});for(let R in nA){let tA=nA[R];tA.off=!F.has(R),tA.e.classList.toggle("on",s.sel===R);for(let Z of[tA.e,tA.o])Z.classList.toggle("rd",!!s.sel&&s.sel!==R),Z.tabIndex=tA.off||Z===tA.o?-1:0}nt()}function yA(){l.forEach(R=>{let tA=nA[R.a];tA&&(tA.e.innerHTML=`<span>${rm(R.a)}</span><b>${o.F(R.m)}<i></i>${o.T?R.cap==null?"\u2014":as(R.cap):o.gr(R)}</b>`)});let F=o.T?aA().filter(R=>R.proj!=null&&R.proj<100).slice(0,3):[];sA.forEach((R,tA)=>R.userData.q=F[tA]?G[F[tA].a]:null),lA()}function SA(){n.classList.toggle("ada",!!s.sel),A.pilih&&A.pilih(s.sel)}n.addEventListener("click",F=>{let R=F.target.closest("button");if(!R||!n.contains(R))return;let tA=R.dataset.pt;tA==="put"?(s.put=!s.put,i(s.put?"1":"0"),R.classList.toggle("on",s.put),TA=-1e9):tA==="tur"?w(!s.tur):tA==="gsr"?(s.gs=!s.gs,R.classList.toggle("on",!s.gs),u.classList.toggle("gs",s.gs)):tA==="z+"?fA(O.r*.8):tA==="z-"?fA(O.r*1.25):tA==="z0"||tA==="tutup"?(w(!1),cA(null)):R.dataset.r&&(w(!1),cA(R.dataset.r===s.sel?null:R.dataset.r))}),document.addEventListener("keydown",F=>{if(!n.isConnected||!U)return;let R=n.classList.contains("penuh"),tA={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[F.key];if(tA&&(u.matches(":hover")||R)&&!/SELECT|INPUT|TEXTAREA/.test(F.target.tagName)){F.preventDefault();let Z=O.r*.07,$=Math.cos(IA.az),W=Math.sin(IA.az);O.x=Math.min(30,Math.max(-17,O.x+(tA[0]*$+tA[1]*W)*Z)),O.z=Math.min(9,Math.max(-9,O.z+(-tA[0]*W+tA[1]*$)*Z)),TA=performance.now();return}F.key==="Escape"&&!/SELECT|INPUT/.test(F.target.tagName)&&(R?A.keluar&&A.keluar():s.sel&&u.matches(":hover")&&(w(!1),cA(null)))}),new ResizeObserver(OA).observe(u);{let F=t("put");F&&F.classList.toggle("on",s.put)}return xA(),{gl:!!y,ada:F=>q(F),atur(F){o=F,l=F.rows,c=F.tot,s.sel&&!l.some(R=>R.a===s.sel)&&(w(!1),s.sel=null,xA()),yA(),SA(),OA(),!y&&A.siap&&A.siap()},pilih(F){w(!1),cA(F&&q(F)?F:null)},pilihan:()=>s.sel}}window.dsmPeta3d={buat:am,region:Object.keys(os)};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
