(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var gr=1e3,il=1001,al=1002,dl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,ee=1023,te=1026,ne=1027,w=1028,T=1029,re=1030,E=1031,ie=1033,ae=33776,oe=33777,D=33778,se=33779,ce=35840,le=35841,O=35842,ue=35843,de=36196,fe=37492,pe=37496,me=37488,he=37489,ge=37490,_e=37491,ve=37808,ye=37809,be=37810,xe=37811,Se=37812,Ce=37813,we=37814,Te=37815,Ee=37816,et=37817,tt=37818,nt=37819,rt=37820,it=37821,at=36492,ot=36494,st=36495,ct=36283,lt=36284,ut=36285,dt=36286,ft=2300,pt=2301,mt=2302,ht=2303,k=2400,gt=2401,_t=2402,vt=3200,yt=`srgb`,A=`srgb-linear`,bt=`linear`,xt=`srgb`,St=7680,Ct=35044,wt=2e3;function Tt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Et={};function en(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function nn(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function rn(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function an(...e){let t=e.join(` `);t in Et||(Et[t]=!0,nn(...e))}var on={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},cn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ln=1234567,un=Math.PI/180,dn=180/Math.PI;function fn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(cn[e&255]+cn[e>>8&255]+cn[e>>16&255]+cn[e>>24&255]+`-`+cn[t&255]+cn[t>>8&255]+`-`+cn[t>>16&15|64]+cn[t>>24&255]+`-`+cn[n&63|128]+cn[n>>8&255]+`-`+cn[n>>16&255]+cn[n>>24&255]+cn[r&255]+cn[r>>8&255]+cn[r>>16&255]+cn[r>>24&255]).toLowerCase()}function pn(e,t,n){return Math.max(t,Math.min(n,e))}function mn(e,t){return(e%t+t)%t}function hn(e,t,n){return(1-n)*e+n*t}function gn(e){return 2**Math.floor(Math.log2(e))}function _n(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function vn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_n(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function yn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_n(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var bn={DEG2RAD:un,RAD2DEG:dn,generateUUID:fn,clamp:pn,euclideanModulo:mn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:hn,damp:function(e,t,n,r){return hn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(mn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ln=e);let t=ln+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*un},radToDeg:function(e){return e*dn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:gn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:nn(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:yn,denormalize:vn},j=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pn(this.x,e.x,t.x),this.y=pn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pn(this.x,e,t),this.y=pn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:nn(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pn(this.x,e.x,t.x),this.y=pn(this.y,e.y,t.y),this.z=pn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pn(this.x,e,t),this.y=pn(this.y,e,t),this.z=pn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sn.copy(this).projectOnVector(e),this.sub(Sn)}reflect(e){return this.sub(Sn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sn=new M,Cn=new xn,wn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return an(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Tn.makeScale(e,t)),this}rotate(e){return an(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Tn.makeRotation(-e)),this}translate(e,t){return an(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Tn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tn=new wn,En=new wn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),er=new wn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),tr=function(){let e={enabled:!0,workingColorSpace:A,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=nr(e.r),e.g=nr(e.g),e.b=nr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=rr(e.r),e.g=rr(e.g),e.b=rr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?bt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[A]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:En,fromXYZ:er,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:t,whitePoint:r,transfer:xt,toXYZ:En,fromXYZ:er,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),e}();function nr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function rr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ir,ar=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ir===void 0&&(ir=Tt(`canvas`)),ir.width=e.width,ir.height=e.height;let t=ir.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Tt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=nr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(nr(t[e]/255)*255):t[e]=nr(t[e]);return{data:t,width:e.width,height:e.height}}return nn(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},or=0,sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(cr(r[t].image)):e.push(cr(r[t]))}else e=cr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function cr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ar.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(nn(`Texture: Unable to serialize Texture.`),{})}var lr=0,ur=new M,dr=class e extends sn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=il,i=il,a=o,s=c,u=ee,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lr++}),this.uuid=fn(),this.name=``,this.source=new sr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new j(0,0),this.repeat=new j(1,1),this.center=new j(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ur).x}get height(){return this.source.getSize(ur).y}get depth(){return this.source.getSize(ur).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?nn(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gr:e.x-=Math.floor(e.x);break;case il:e.x=e.x<0?0:1;break;case al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case gr:e.y-=Math.floor(e.y);break;case il:e.y=e.y<0?0:1;break;case al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dr.DEFAULT_IMAGE=null,dr.DEFAULT_MAPPING=300,dr.DEFAULT_ANISOTROPY=1;var fr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pn(this.x,e.x,t.x),this.y=pn(this.y,e.y,t.y),this.z=pn(this.z,e.z,t.z),this.w=pn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pn(this.x,e,t),this.y=pn(this.y,e,t),this.z=pn(this.z,e,t),this.w=pn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pr=class extends sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new fr(0,0,e,t),this.scissorTest=!1,this.viewport=new fr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new dr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},mr=class extends pr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hr=class extends dr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dl,this.minFilter=dl,this.wrapR=il,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends dr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dl,this.minFilter=dl,this.wrapR=il,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},_r=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/vr.setFromMatrixColumn(e,0).length(),i=1/vr.setFromMatrixColumn(e,1).length(),a=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(br,e,xr)}lookAt(e,t,n){let r=this.elements;return wr.subVectors(e,t),wr.lengthSq()===0&&(wr.z=1),wr.normalize(),Sr.crossVectors(n,wr),Sr.lengthSq()===0&&(Math.abs(n.z)===1?wr.x+=1e-4:wr.z+=1e-4,wr.normalize(),Sr.crossVectors(n,wr)),Sr.normalize(),Cr.crossVectors(wr,Sr),r[0]=Sr.x,r[4]=Cr.x,r[8]=wr.x,r[1]=Sr.y,r[5]=Cr.y,r[9]=wr.y,r[2]=Sr.z,r[6]=Cr.z,r[10]=wr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],ee=r[12],te=r[1],ne=r[5],w=r[9],T=r[13],re=r[2],E=r[6],ie=r[10],ae=r[14],oe=r[3],D=r[7],se=r[11],ce=r[15];return i[0]=a*x+o*te+s*re+c*oe,i[4]=a*S+o*ne+s*E+c*D,i[8]=a*C+o*w+s*ie+c*se,i[12]=a*ee+o*T+s*ae+c*ce,i[1]=l*x+u*te+d*re+f*oe,i[5]=l*S+u*ne+d*E+f*D,i[9]=l*C+u*w+d*ie+f*se,i[13]=l*ee+u*T+d*ae+f*ce,i[2]=p*x+m*te+h*re+g*oe,i[6]=p*S+m*ne+h*E+g*D,i[10]=p*C+m*w+h*ie+g*se,i[14]=p*ee+m*T+h*ae+g*ce,i[3]=_*x+v*te+y*re+b*oe,i[7]=_*S+v*ne+y*E+b*D,i[11]=_*C+v*w+y*ie+b*se,i[15]=_*ee+v*T+y*ae+b*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,ee=l*h-d*p,te=l*g-f*p,ne=u*h-d*m,w=u*g-f*m,T=d*g-f*h,re=_*T-v*w+y*ne+b*te-x*ee+S*C;if(re===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/re;return e[0]=(o*T-s*w+c*ne)*E,e[1]=(r*w-n*T-i*ne)*E,e[2]=(m*S-h*x+g*b)*E,e[3]=(d*x-u*S-f*b)*E,e[4]=(s*te-a*T-c*ee)*E,e[5]=(t*T-r*te+i*ee)*E,e[6]=(h*y-p*S-g*v)*E,e[7]=(l*S-d*y+f*v)*E,e[8]=(a*w-o*te+c*C)*E,e[9]=(n*te-t*w-i*C)*E,e[10]=(p*x-m*y+g*_)*E,e[11]=(u*y-l*x-f*_)*E,e[12]=(o*ee-a*ne-s*C)*E,e[13]=(t*ne-n*ee+r*C)*E,e[14]=(m*v-p*b-h*_)*E,e[15]=(l*b-u*v+d*_)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=vr.set(r[0],r[1],r[2]).length(),o=vr.set(r[4],r[5],r[6]).length(),s=vr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),yr.copy(this);let c=1/a,l=1/o,u=1/s;return yr.elements[0]*=c,yr.elements[1]*=c,yr.elements[2]*=c,yr.elements[4]*=l,yr.elements[5]*=l,yr.elements[6]*=l,yr.elements[8]*=u,yr.elements[9]*=u,yr.elements[10]*=u,t.setFromRotationMatrix(yr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vr=new M,yr=new _r,br=new M(0,0,0),xr=new M(1,1,1),Sr=new M,Cr=new M,wr=new M,Tr=new _r,Er=new xn,ei=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-pn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(pn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:nn(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Er.setFromEuler(this),this.setFromQuaternion(Er,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER=`XYZ`;var ti=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ni=0,ri=new M,ii=new xn,ai=new _r,oi=new M,si=new M,ci=new M,li=new xn,ui=new M(1,0,0),di=new M(0,1,0),fi=new M(0,0,1),pi={type:`added`},mi={type:`removed`},hi={type:`childadded`,child:null},gi={type:`childremoved`,child:null},_i=!0,vi=!0,yi=class e extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ni++}),this.uuid=fn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new M,n=new ei,r=new xn,i=new M(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _r},normalMatrix:{value:new wn}}),this.matrix=new _r,this.matrixWorld=new _r,this.matrixAutoUpdate=_i,this.matrixWorldAutoUpdate=vi,this.matrixWorldNeedsUpdate=!1,this.layers=new ti,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.multiply(ii),this}rotateOnWorldAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.premultiply(ii),this}rotateX(e){return this.rotateOnAxis(ui,e)}rotateY(e){return this.rotateOnAxis(di,e)}rotateZ(e){return this.rotateOnAxis(fi,e)}translateOnAxis(e,t){return ri.copy(e).applyQuaternion(this.quaternion),this.position.add(ri.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ui,e)}translateY(e){return this.translateOnAxis(di,e)}translateZ(e){return this.translateOnAxis(fi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oi.copy(e):oi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),si.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(si,oi,this.up):ai.lookAt(oi,si,this.up),this.quaternion.setFromRotationMatrix(ai),r&&(ai.extractRotation(r.matrixWorld),ii.setFromRotationMatrix(ai),this.quaternion.premultiply(ii.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?rn(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null):rn(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mi),gi.child=e,this.dispatchEvent(gi),gi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(si,e,ci),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(si,li,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return an(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_i}static set DEFAULT_MATRIX_AUTO_UPDATE(e){an(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_i=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return an(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),vi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){an(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),vi=e}};yi.DEFAULT_UP=new M(0,1,0);var bi=class extends yi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},xi={type:`move`},Si=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new M,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new M),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new M,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new M,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ci={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},wi={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function Ei(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ea=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tr.workingColorSpace){return this.r=e,this.g=t,this.b=n,tr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tr.workingColorSpace){if(e=mn(e,1),t=pn(t,0,1),n=pn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ei(i,r,e+1/3),this.g=Ei(i,r,e),this.b=Ei(i,r,e-1/3)}return tr.colorSpaceToWorking(this,r),this}setStyle(e,t=yt){function n(t){t!==void 0&&parseFloat(t)<1&&nn(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:nn(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);nn(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=Ci[e.toLowerCase()];return n===void 0?nn(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return tr.workingToColorSpace(ta.copy(this),e),Math.round(pn(ta.r*255,0,255))*65536+Math.round(pn(ta.g*255,0,255))*256+Math.round(pn(ta.b*255,0,255))}getHexString(e=yt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tr.workingColorSpace){tr.workingToColorSpace(ta.copy(this),t);let n=ta.r,r=ta.g,i=ta.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=tr.workingColorSpace){return tr.workingToColorSpace(ta.copy(this),t),e.r=ta.r,e.g=ta.g,e.b=ta.b,e}getStyle(e=yt){tr.workingToColorSpace(ta.copy(this),e);let t=ta.r,n=ta.g,r=ta.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Ti),wi.s===0&&(wi.h=Ti.h),Ti.s===0&&(Ti.h=wi.h);let n=hn(wi.h,Ti.h,t),r=hn(wi.s,Ti.s,t),i=hn(wi.l,Ti.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ta=new ea;ea.NAMES=Ci;var na=class extends yi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ra=new M,ia=new M,aa=new M,oa=new M,sa=new M,ca=new M,la=new M,ua=new M,da=new M,fa=new M,pa=new fr,ma=new fr,ha=new fr,ga=class e{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ra.subVectors(e,t),r.cross(ra);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ra.subVectors(r,t),ia.subVectors(n,t),aa.subVectors(e,t);let a=ra.dot(ra),o=ra.dot(ia),s=ra.dot(aa),c=ia.dot(ia),l=ia.dot(aa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,oa)!==null&&oa.x>=0&&oa.y>=0&&oa.x+oa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,oa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,oa.x),s.addScaledVector(a,oa.y),s.addScaledVector(o,oa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return pa.setScalar(0),ma.setScalar(0),ha.setScalar(0),pa.fromBufferAttribute(e,t),ma.fromBufferAttribute(e,n),ha.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(pa,i.x),a.addScaledVector(ma,i.y),a.addScaledVector(ha,i.z),a}static isFrontFacing(e,t,n,r){return ra.subVectors(n,t),ia.subVectors(e,t),ra.cross(ia).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ra.subVectors(this.c,this.b),ia.subVectors(this.a,this.b),ra.cross(ia).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;sa.subVectors(r,n),ca.subVectors(i,n),ua.subVectors(e,n);let s=sa.dot(ua),c=ca.dot(ua);if(s<=0&&c<=0)return t.copy(n);da.subVectors(e,r);let l=sa.dot(da),u=ca.dot(da);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(sa,a);fa.subVectors(e,i);let f=sa.dot(fa),p=ca.dot(fa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ca,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return la.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(la,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(sa,a).addScaledVector(ca,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_a=class{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ya.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ya.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ya.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ya):ya.fromBufferAttribute(r,t),ya.applyMatrix4(e.matrixWorld),this.expandByPoint(ya);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ya),ya.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(eo),to.subVectors(this.max,eo),xa.subVectors(e.a,eo),Sa.subVectors(e.b,eo),Ca.subVectors(e.c,eo),!ao(io,xa,Sa,Ca,to)))return!1;wa.subVectors(Sa,xa),Ta.subVectors(Ca,Sa),Ea.subVectors(xa,Ca);let t=[0,-wa.z,wa.y,0,-Ta.z,Ta.y,0,-Ea.z,Ea.y,wa.z,0,-wa.x,Ta.z,0,-Ta.x,Ea.z,0,-Ea.x,-wa.y,wa.x,0,-Ta.y,Ta.x,0,-Ea.y,Ea.x,0];return ao(t,xa,Sa,Ca,to)?(no.crossVectors(wa,Ta),t=[no.x,no.y,no.z],ao(t,xa,Sa,Ca,to)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ya).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ya).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(va)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},va=[new M,new M,new M,new M,new M,new M,new M,new M],ya=new M,ba=new _a,xa=new M,Sa=new M,Ca=new M,wa=new M,Ta=new M,Ea=new M,eo=new M,to=new M,no=new M,ro=new M,io=[1,0,0,0,1,0,0,0,1];function ao(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ro.fromArray(e,a);let o=i.x*Math.abs(ro.x)+i.y*Math.abs(ro.y)+i.z*Math.abs(ro.z),s=t.dot(ro),c=n.dot(ro),l=r.dot(ro);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var oo=new M,so=new j,co=0,lo=class extends sn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:co++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ct,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:_n(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix4(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyNormalMatrix(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.transformDirection(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.array):Math.round(e*t)}},uo=class extends lo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},fo=class extends lo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},po=class extends lo{constructor(e,t,n){super(new Float32Array(e),t,n)}},mo=new _a,ho=new M,go=new M,_o=class{constructor(e=new M,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?mo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ho,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(go)),this.expandByPoint(ho.copy(e.center).sub(go)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vo=0,yo=new _r,bo=new yi,xo=new M,So=new _a,Co=new _a,wo=new M,To=new M,Eo=new M,es=class e extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vo++}),this.uuid=fn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?fo:uo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new wn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yo.makeRotationFromQuaternion(e),this.applyMatrix4(yo),this}rotateX(e){return yo.makeRotationX(e),this.applyMatrix4(yo),this}rotateY(e){return yo.makeRotationY(e),this.applyMatrix4(yo),this}rotateZ(e){return yo.makeRotationZ(e),this.applyMatrix4(yo),this}translate(e,t,n){return yo.makeTranslation(e,t,n),this.applyMatrix4(yo),this}scale(e,t,n){return yo.makeScale(e,t,n),this.applyMatrix4(yo),this}lookAt(e){return bo.lookAt(e),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new po(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&nn(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _a);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)rn(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];So.setFromBufferAttribute(n),this.morphTargetsRelative?(To.addVectors(this.boundingBox.min,So.min),Eo.addVectors(this.boundingBox.max,So.max),this.boundingBox.expandByPoint(To),this.boundingBox.expandByPoint(Eo)):(this.boundingBox.expandByPoint(So.min),this.boundingBox.expandByPoint(So.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rn(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _o);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)rn(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new M,1/0);else if(e){let n=this.boundingSphere.center;if(So.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Co.setFromBufferAttribute(n),this.morphTargetsRelative?(To.addVectors(So.min,Co.min),Eo.addVectors(So.max,Co.max),So.expandByPoint(To),So.expandByPoint(Eo)):(So.expandByPoint(Co.min),So.expandByPoint(Co.max))}So.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)wo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(wo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)wo.fromBufferAttribute(a,t),o&&(xo.fromBufferAttribute(e,t),wo.add(xo)),r=Math.max(r,n.distanceToSquared(wo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rn(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rn(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new lo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new M,s[e]=new M;let l=new M,u=new M,d=new M,f=new j,p=new j,m=new j,h=new M,g=new M;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new M,b=new M,x=new M,S=new M;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new lo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new M,i=new M,a=new M,o=new M,s=new M,c=new M,l=new M,u=new M;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wo.fromBufferAttribute(e,t),wo.normalize(),e.setXYZ(t,wo.x,wo.y,wo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new lo(a,r,i)}if(this.index===null)return nn(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ts=new M,ns=new M,rs=new wn,is=class{constructor(e=new M(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ts.subVectors(n,t).cross(ns.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ts),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rs.getNormalMatrix(e),r=this.coplanarPoint(ts).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},as=0,os=class extends sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:as++}),this.uuid=fn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ea(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=St,this.stencilZFail=St,this.stencilZPass=St,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nn(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?nn(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ea().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new is().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new j().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new j().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ss=new M,cs=new M,ls=new M,us=new M,ds=class{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){cs.copy(e).add(t).multiplyScalar(.5),ls.copy(t).sub(e).normalize(),us.copy(this.origin).sub(cs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ls),o=us.dot(this.direction),s=-us.dot(ls),c=us.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(cs).addScaledVector(ls,d),f}intersectSphere(e,t){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);let n=ss.dot(this.direction),r=ss.dot(ss)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,ee,te,ne,w,T,re,E,ie,ae,oe;if(y>=b&&y>=x?(ee=s,w=u,E=p,oe=g,s>=0?(S=c,C=l,te=d,ne=f,T=m,re=h,ie=_,ae=v):(S=l,C=c,te=f,ne=d,T=h,re=m,ie=v,ae=_)):b>=x?(ee=c,w=d,E=m,oe=_,c>=0?(S=l,C=s,te=f,ne=u,T=h,re=p,ie=v,ae=g):(S=s,C=l,te=u,ne=f,T=p,re=h,ie=g,ae=v)):(ee=l,w=f,E=h,oe=v,l>=0?(S=s,C=c,te=u,ne=d,T=p,re=m,ie=g,ae=_):(S=c,C=s,te=d,ne=u,T=m,re=p,ie=_,ae=g)),ee===0)return null;let D=S/ee,se=C/ee,ce=1/ee,le=te-D*w,O=ne-se*w,ue=T-D*E,de=re-se*E,fe=ie-D*oe,pe=ae-se*oe,me=fe*de-pe*ue,he=le*pe-O*fe,ge=ue*O-de*le;if(r){if(me<0||he<0||ge<0)return null}else if((me<0||he<0||ge<0)&&(me>0||he>0||ge>0))return null;let _e=me+he+ge;if(_e===0)return null;let ve=ce*(me*w+he*E+ge*oe);return(_e>0?ve<0:ve>0)?null:this.at(ve/_e,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fs=class extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new ea(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ps=new _r,ms=new ds,hs=new _o,gs=new M,_s=new M,vs=new M,ys=new M,bs=new M,xs=new M,Ss=new M,Cs=new j,ws=new j,Ts=new j,Es=new fr,ec=new fr,tc=new M,nc=new M,rc=class extends yi{constructor(e=new es,t=new fs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ec.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Es.fromBufferAttribute(a[e],t),o?ec.addScaledVector(Es,r):ec.addScaledVector(Es.sub(n),r))}n.add(ec)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hs.copy(n.boundingSphere),hs.applyMatrix4(i),ms.copy(e.ray).recast(e.near),hs.containsPoint(ms.origin)===!1&&(ms.intersectSphere(hs,gs)===null||ms.origin.distanceToSquared(gs)>(e.far-e.near)**2)||(ps.copy(i).invert(),ms.copy(e.ray).applyMatrix4(ps),(n.boundingBox===null||ms.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ic(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ic(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ic(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ic(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ic(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,_s),e.getVertexAttribute(`position`,c,vs),e.getVertexAttribute(`position`,l,ys);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;nc.copy(s),nc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(nc);return c<n.near||c>n.far?null:{distance:c,point:nc.clone(),object:e}}(e,t,n,r,_s,vs,ys,tc);if(u){let t=new M;ga.getBarycoord(tc,_s,vs,ys,t),i&&(e.getVertexAttribute(`uv`,s,Cs),e.getVertexAttribute(`uv`,c,ws),e.getVertexAttribute(`uv`,l,Ts),u.uv=new j().addScaledVector(Cs,t.x).addScaledVector(ws,t.y).addScaledVector(Ts,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Cs),e.getVertexAttribute(`uv1`,c,ws),e.getVertexAttribute(`uv1`,l,Ts),u.uv1=new j().addScaledVector(Cs,t.x).addScaledVector(ws,t.y).addScaledVector(Ts,t.z)),o&&(e.getVertexAttribute(`normal`,s,bs),e.getVertexAttribute(`normal`,c,xs),e.getVertexAttribute(`normal`,l,Ss),u.normal=new M().addScaledVector(bs,t.x).addScaledVector(xs,t.y).addScaledVector(Ss,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new M,materialIndex:0};ga.getNormal(_s,vs,ys,n.normal),u.face=n,u.barycoord=t}return u}var ac=class extends dr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=dl,l=dl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},oc=class extends lo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sc=new _r,cc=new _r,lc=[],uc=new _a,dc=new _r,fc=new rc,pc=new _o,mc=class extends rc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,dc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _a),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sc),uc.copy(e.boundingBox).applyMatrix4(sc),this.boundingBox.union(uc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _o),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sc),pc.copy(e.boundingSphere).applyMatrix4(sc),this.boundingSphere.union(pc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fc.geometry=this.geometry,fc.material=this.material,fc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pc.copy(this.boundingSphere),pc.applyMatrix4(n),e.ray.intersectsSphere(pc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,sc),cc.multiplyMatrices(n,sc),fc.matrixWorld=cc,fc.raycast(e,lc);for(let e=0,n=lc.length;e<n;e++){let n=lc[e];n.instanceId=i,n.object=this,t.push(n)}lc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new oc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ac(new Float32Array(r*this.count),r,this.count,w,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hc=new _o,gc=new j(.5,.5),_c=new M,vc=class{constructor(e=new is,t=new is,n=new is,r=new is,i=new is,a=new is){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hc)}intersectsSprite(e){return hc.center.set(0,0,0),hc.radius=.7071067811865476+gc.distanceTo(e.center),hc.applyMatrix4(e.matrixWorld),this.intersectsSphere(hc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_c.x=r.normal.x>0?e.max.x:e.min.x,_c.y=r.normal.y>0?e.max.y:e.min.y,_c.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_c)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yc=new _r,bc=class e{constructor(){this.coordinateSystem=wt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];yc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new vc),n[e].setFromProjectionMatrix(yc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new vc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},xc=class extends dr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sc=class extends dr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cc=class extends dr{constructor(e,t,n=m,r,i,a,o=dl,s=dl,c,l=te,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wc=class extends Cc{constructor(e,t=m,n=301,r,i,a=dl,o=dl,s,c=te){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tc=class extends dr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ec=class e extends es{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new po(c,3)),this.setAttribute(`normal`,new po(l,3)),this.setAttribute(`uv`,new po(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,ee=g+1,te=0,ne=0,w=new M;for(let a=0;a<ee;a++){let o=a*y-x;for(let s=0;s<C;s++)w[e]=(s*v-b)*r,w[t]=o*i,w[n]=S,c.push(w.x,w.y,w.z),w[e]=0,w[t]=0,w[n]=m>0?1:-1,l.push(w.x,w.y,w.z),u.push(s/h),u.push(1-a/g),te+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),ne+=6}o.addGroup(f,ne,_),f+=ne,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},el=class e extends es{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new M,g=new M;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new po(o,3)),this.setAttribute(`normal`,new po(s,3)),this.setAttribute(`uv`,new po(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},tl=class e extends es{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new M,_=new M,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new po(u,3)),this.setAttribute(`normal`,new po(d,3)),this.setAttribute(`uv`,new po(f,2));function _(n){let i=p,a=new j,m=new M,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nn(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new j:new M);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new M,r=[],i=[],a=[],o=new M,s=new _r;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new M)}i[0]=new M,a[0]=new M;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(pn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(pn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},rl=class extends nl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new j){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends rl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ol=new M,sl=new M,cl=new n,ll=new n,ul=new n,r=class extends nl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new M){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(sl.subVectors(n[0],n[1]).add(n[0]),s=sl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(ol.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=ol),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),cl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),ll.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),ul.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(cl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),ll.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),ul.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(cl.calc(o),ll.calc(o),ul.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new M().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function pl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function ml(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var hl=class extends nl{constructor(e=new j,t=new j,n=new j,r=new j){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new j){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ml(e,n.x,r.x,i.x,a.x),ml(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gl=class extends nl{constructor(e=new M,t=new M,n=new M,r=new M){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new M){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ml(e,n.x,r.x,i.x,a.x),ml(e,n.y,r.y,i.y,a.y),ml(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_l=class extends nl{constructor(e=new j,t=new j){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new j){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends nl{constructor(e=new M,t=new M){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new M){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new M){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends nl{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=this.v0,r=this.v1,i=this.v2;return t.set(pl(e,n.x,r.x,i.x),pl(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends nl{constructor(e=new M,t=new M,n=new M){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new M){let n=this.v0,r=this.v1,i=this.v2;return t.set(pl(e,n.x,r.x,i.x),pl(e,n.y,r.y,i.y),pl(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends nl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new j){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(fl(a,o.x,s.x,c.x,l.x),fl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new j().fromArray(n))}return this}},Sl=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:r,CubicBezierCurve:hl,CubicBezierCurve3:gl,EllipseCurve:rl,LineCurve:_l,LineCurve3:vl,QuadraticBezierCurve:yl,QuadraticBezierCurve3:bl,SplineCurve:xl}),Cl=class extends nl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Sl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Sl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},wl=class extends Cl{constructor(e){super(),this.type=`Path`,this.currentPoint=new j,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _l(this.currentPoint.clone(),new j(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new yl(this.currentPoint.clone(),new j(e,t),new j(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new hl(this.currentPoint.clone(),new j(e,t),new j(n,r),new j(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new xl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new rl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Tl=class extends wl{constructor(e){super(e),this.uuid=fn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new wl().fromJSON(n))}return this}};function El(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=eu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=eu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(du(o))}i.sort(su);for(let e=0;e<i.length;e++)n=cu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return nu(a,o,n,s,c,l,0),o}function eu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Su(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Su(i/r|0,e[i],e[i+1],a);return a&&gu(a,a.next)&&(Cu(a),a=a.next),a}function tu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(gu(n,n.next)||hu(n.prev,n,n.next)===0)){if(Cu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function nu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=uu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?iu(e,r,i,a):ru(e))t.push(c.i,e.i,l.i),Cu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=au(tu(e),t),nu(e,t,n,r,i,a,2)):o===2&&ou(e,t,n,r,i,a):nu(tu(e),t,n,r,i,a,1);break}}}function ru(e){let t=e.prev,n=e.next;if(hu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&pu(r,o,i,s,a,c,p.x,p.y)&&hu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function iu(e,t,n,r){let i=e.prev,a=e.next;if(hu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=uu(f,p,t,n,r),_=uu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&pu(o,l,s,u,c,d,v.x,v.y)&&hu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&pu(o,l,s,u,c,d,y.x,y.y)&&hu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&pu(o,l,s,u,c,d,v.x,v.y)&&hu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&pu(o,l,s,u,c,d,y.x,y.y)&&hu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function au(e,t){let n=e;do{let r=n.prev,i=n.next.next;!gu(r,i)&&_u(r,n,n.next,i)&&bu(r,i)&&bu(i,r)&&(t.push(r.i,n.i,i.i),Cu(n),Cu(n.next),n=e=i),n=n.next}while(n!==e);return tu(n)}function ou(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&mu(o,e)){let s=xu(o,e);o=tu(o,o.next),s=tu(s,s.next),nu(o,t,n,r,i,a,0),nu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function su(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function cu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(gu(e,n))return n;do{if(gu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&fu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);bu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&lu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=xu(n,e);return tu(r,r.next),tu(n,n.next)}function lu(e,t){return hu(e.prev,e,t.prev)<0&&hu(t.next,e,e.next)<0}function uu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function du(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function fu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function pu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&fu(e,t,n,r,i,a,o,s)}function mu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&_u(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(bu(e,t)&&bu(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(hu(e.prev,e,t.prev)||hu(e,t.prev,t))||gu(e,t)&&hu(e.prev,e,e.next)>0&&hu(t.prev,t,t.next)>0)}function hu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function gu(e,t){return e.x===t.x&&e.y===t.y}function _u(e,t,n,r){let i=yu(hu(e,t,n)),a=yu(hu(e,t,r)),o=yu(hu(n,r,e)),s=yu(hu(n,r,t));return!!(i!==a&&o!==s||i===0&&vu(e,n,t)||a===0&&vu(e,r,t)||o===0&&vu(n,e,r)||s===0&&vu(n,t,r))}function vu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function yu(e){return e>0?1:e<0?-1:0}function bu(e,t){return hu(e.prev,e,e.next)<0?hu(e,t,e.next)>=0&&hu(e,e.prev,t)>=0:hu(e,t,e.prev)<0||hu(e,e.next,t)<0}function xu(e,t){let n=wu(e.i,e.x,e.y),r=wu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Su(e,t,n,r){let i=wu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Cu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function wu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Tu=class{static triangulate(e,t,n=2){return El(e,t,n)}},Eu=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ed(e),td(n,e);let a=e.length;t.forEach(ed);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,td(n,t[e]);let o=Tu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ed(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function td(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var nd=class e extends es{constructor(e=[new j(0,-.5),new j(.5,0),new j(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=pn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new M,d=new j,f=new M,p=new M,m=new M,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new po(a,3)),this.setAttribute(`uv`,new po(o,2)),this.setAttribute(`normal`,new po(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},rd=class e extends es{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new po(p,3)),this.setAttribute(`normal`,new po(m,3)),this.setAttribute(`uv`,new po(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},id=class e extends es{constructor(e=new Tl([new j(0,.5),new j(-.5,-.5),new j(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new po(r,3)),this.setAttribute(`normal`,new po(i,3)),this.setAttribute(`uv`,new po(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Eu.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Eu.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Eu.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},ad=class e extends es{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new M,d=new M,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new po(p,3)),this.setAttribute(`normal`,new po(m,3)),this.setAttribute(`uv`,new po(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},od=class e extends es{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new M,f=new M,p=new M;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new po(c,3)),this.setAttribute(`normal`,new po(l,3)),this.setAttribute(`uv`,new po(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function sd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ld(i))i.isRenderTargetTexture?(nn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ld(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function cd(e){let t={};for(let n=0;n<e.length;n++){let r=sd(e[n]);for(let e in r)t[e]=r[e]}return t}function ld(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ud(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:tr.workingColorSpace}var dd={clone:sd,merge:cd},fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,md=class extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new ea().setHex(r.value);break;case`v2`:this.uniforms[n].value=new j().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new M().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new fr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new wn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new _r().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hd=class extends md{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gd=class extends os{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new ea(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ea(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_d=class extends os{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new ea(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ea(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vd=class extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=vt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yd=class extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function xd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Sd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Cd=class extends Sd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:k,endingEnd:k}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gt:i=e,o=2*t-n;break;case _t:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gt:a=e,s=2*n-t;break;case _t:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},wd=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Td=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ed=class extends Sd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=nf(n,t,g,y,r);i[p]=ef(x,o,_,b,m)}return i}};function ef(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function tf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function nf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ef(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=tf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var rf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=bd(t,this.TimeBufferType),this.values=bd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bd(e.times,Array),values:bd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),xd(e.settings)&&(n.settings={inTangents:bd(e.settings.inTangents,Array),outTangents:bd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ed(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ft:t=this.InterpolantFactoryMethodDiscrete;break;case pt:t=this.InterpolantFactoryMethodLinear;break;case mt:t=this.InterpolantFactoryMethodSmooth;break;case ht:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return nn(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ft;case this.InterpolantFactoryMethodLinear:return pt;case this.InterpolantFactoryMethodSmooth:return mt;case this.InterpolantFactoryMethodBezier:return ht}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;xd(this.settings)&&(af(this.settings.inTangents,e),af(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;xd(this.settings)&&(of(this.settings.inTangents,e),of(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rn(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(rn(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){rn(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){rn(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){rn(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===mt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,xd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function af(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function of(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}rf.prototype.ValueTypeName=``,rf.prototype.TimeBufferType=Float32Array,rf.prototype.ValueBufferType=Float32Array,rf.prototype.DefaultInterpolation=pt;var sf=class extends rf{constructor(e,t,n){super(e,t,n)}};sf.prototype.ValueTypeName=`bool`,sf.prototype.ValueBufferType=Array,sf.prototype.DefaultInterpolation=ft,sf.prototype.InterpolantFactoryMethodLinear=void 0,sf.prototype.InterpolantFactoryMethodSmooth=void 0;var cf=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}};cf.prototype.ValueTypeName=`color`;var lf=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}};lf.prototype.ValueTypeName=`number`;var uf=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)xn.slerpFlat(i,0,a,c-o,a,c,s);return i}},df=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new uf(this.times,this.values,this.getValueSize(),e)}};df.prototype.ValueTypeName=`quaternion`,df.prototype.InterpolantFactoryMethodSmooth=void 0;var ff=class extends rf{constructor(e,t,n){super(e,t,n)}};ff.prototype.ValueTypeName=`string`,ff.prototype.ValueBufferType=Array,ff.prototype.DefaultInterpolation=ft,ff.prototype.InterpolantFactoryMethodLinear=void 0,ff.prototype.InterpolantFactoryMethodSmooth=void 0;var pf=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}};pf.prototype.ValueTypeName=`vector`;var mf=class extends yi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new ea(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hf=class extends mf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ea(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gf=new _r,_f=new M,vf=new M,yf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new j(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new _r,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vc,this._frameExtents=new j(1,1),this._viewportCount=1,this._viewports=[new fr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_f.setFromMatrixPosition(e.matrixWorld),t.position.copy(_f),vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bf=new M,xf=new xn,Sf=new M,Cf=class extends yi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new _r,this.projectionMatrix=new _r,this.projectionMatrixInverse=new _r,this.coordinateSystem=wt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bf,xf,Sf),Sf.x===1&&Sf.y===1&&Sf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bf,xf,Sf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(bf,xf,Sf),Sf.x===1&&Sf.y===1&&Sf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bf,xf,Sf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},wf=new M,Tf=new j,Ef=new j,ep=class extends Cf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(un*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dn*2*Math.atan(Math.tan(un*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wf.x,wf.y).multiplyScalar(-e/wf.z),wf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wf.x,wf.y).multiplyScalar(-e/wf.z)}getViewSize(e,t){return this.getViewBounds(e,Tf,Ef),t.subVectors(Ef,Tf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(un*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tp=class extends yf{constructor(){super(new ep(90,1,.5,500)),this.isPointLightShadow=!0}},np=class extends mf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new tp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rp=class extends Cf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ip=class extends yf{constructor(){super(new rp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ap=class extends mf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.target=new yi,this.shadow=new ip}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},op=-90,sp=1,cp=class extends yi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ep(op,sp,e,t);r.layers=this.layers,this.add(r);let i=new ep(op,sp,e,t);i.layers=this.layers,this.add(i);let a=new ep(op,sp,e,t);a.layers=this.layers,this.add(a);let o=new ep(op,sp,e,t);o.layers=this.layers,this.add(o);let s=new ep(op,sp,e,t);s.layers=this.layers,this.add(s);let c=new ep(op,sp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lp=class extends ep{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},up=RegExp(`[\\[\\]\\.:\\/]`,`g`),dp=`[^\\[\\]\\.:\\/]`,fp=`((?:WC+[\\/:])*)`.replace(`WC`,dp),pp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,dp),mp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,dp),hp=RegExp(`^`+fp+`([^\\[\\]:\\/]+)?`+pp+mp+`$`),gp=[`material`,`materials`,`bones`,`map`],_p=[`__proto__`,`constructor`,`prototype`],vp=class{constructor(e,t,n){let r=n||yp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(up,``)}static parseTrackName(e){let t=hp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);gp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){nn(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(_p.includes(r)||_p.includes(n.objectIndex)||_p.includes(i)||_p.includes(a)){rn(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){rn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){rn(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){rn(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){rn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){rn(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){rn(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){rn(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){rn(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){rn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){rn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){rn(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yp.Composite=vp,yp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yp.prototype.GetterByBindingType=[yp.prototype._getValue_direct,yp.prototype._getValue_array,yp.prototype._getValue_arrayElement,yp.prototype._getValue_toArray],yp.prototype.SetterByBindingTypeAndVersioning=[[yp.prototype._setValue_direct,yp.prototype._setValue_direct_setNeedsUpdate,yp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yp.prototype._setValue_array,yp.prototype._setValue_array_setNeedsUpdate,yp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yp.prototype._setValue_arrayElement,yp.prototype._setValue_arrayElement_setNeedsUpdate,yp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yp.prototype._setValue_fromArray,yp.prototype._setValue_fromArray_setNeedsUpdate,yp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bp=new _r,xp=class{constructor(e,t,n=0,r=1/0){this.ray=new ds(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ti,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rn(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return bp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bp),this}intersectObject(e,t=!0,n=[]){return Cp(e,this,n,t),n.sort(Sp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Cp(e[r],this,n,t);return n.sort(Sp),n}};function Sp(e,t){return e.distance-t.distance}function Cp(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Cp(r[e],t,n,!0)}}function wp(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case w:case T:return e*t/i.components*i.byteLength;case re:case E:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case ee:case ie:return e*t*4/i.components*i.byteLength;case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case D:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:case ue:return Math.max(e,16)*Math.max(t,8)/4;case ce:case O:return Math.max(e,8)*Math.max(t,8)/2;case de:case fe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pe:case ge:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case be:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case it:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case at:case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ut:case dt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?nn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Tp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ep(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var em={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},tm=class extends mr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ec(5,5,5),i=new md({name:`CubemapFromEquirect`,uniforms:sd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new rc(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new cp(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},nm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new cp(1,10,null),this._boxMesh=new rc(new Ec(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=om(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=am(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=om(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=am(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rm(e,t,n){return new tm(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:A,depthBuffer:n})}function im(e,t,n){return new md({name:e,uniforms:t,vertexShader:em.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function am(e){return im(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function om(e){return im(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sm=256,cm=256,lm=512,um=class{constructor(e){this._cubeMapGenerator=new nm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(gn(6/i),16),sm),s=Math.min(2*a,cm),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rm(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=im(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(gn(n),cm),lm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},N={common:{diffuse:{value:new ea(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new wn},alphaMap:{value:null},alphaMapTransform:{value:new wn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wn}},envmap:{envMap:{value:null},envMapRotation:{value:new wn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wn},normalScale:{value:new j(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ea(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ea(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wn},alphaTest:{value:0},uvTransform:{value:new wn}},sprite:{diffuse:{value:new ea(0xffffff)},opacity:{value:1},center:{value:new j(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wn},alphaMap:{value:null},alphaMapTransform:{value:new wn},alphaTest:{value:0}}},dm={basic:{uniforms:cd([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.fog]),vertexShader:em.meshbasic_vert,fragmentShader:em.meshbasic_frag},lambert:{uniforms:cd([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.fog,N.lights,{emissive:{value:new ea(0)},envMapIntensity:{value:1}}]),vertexShader:em.meshlambert_vert,fragmentShader:em.meshlambert_frag},phong:{uniforms:cd([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.fog,N.lights,{emissive:{value:new ea(0)},specular:{value:new ea(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:em.meshphong_vert,fragmentShader:em.meshphong_frag},standard:{uniforms:cd([N.common,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.roughnessmap,N.metalnessmap,N.fog,N.lights,{emissive:{value:new ea(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:em.meshphysical_vert,fragmentShader:em.meshphysical_frag},toon:{uniforms:cd([N.common,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.gradientmap,N.fog,N.lights,{emissive:{value:new ea(0)}}]),vertexShader:em.meshtoon_vert,fragmentShader:em.meshtoon_frag},matcap:{uniforms:cd([N.common,N.bumpmap,N.normalmap,N.displacementmap,N.fog,{matcap:{value:null}}]),vertexShader:em.meshmatcap_vert,fragmentShader:em.meshmatcap_frag},points:{uniforms:cd([N.points,N.fog]),vertexShader:em.points_vert,fragmentShader:em.points_frag},dashed:{uniforms:cd([N.common,N.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:em.linedashed_vert,fragmentShader:em.linedashed_frag},depth:{uniforms:cd([N.common,N.displacementmap]),vertexShader:em.depth_vert,fragmentShader:em.depth_frag},normal:{uniforms:cd([N.common,N.bumpmap,N.normalmap,N.displacementmap,{opacity:{value:1}}]),vertexShader:em.meshnormal_vert,fragmentShader:em.meshnormal_frag},sprite:{uniforms:cd([N.sprite,N.fog]),vertexShader:em.sprite_vert,fragmentShader:em.sprite_frag},background:{uniforms:{uvTransform:{value:new wn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:em.background_vert,fragmentShader:em.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wn}},vertexShader:em.backgroundCube_vert,fragmentShader:em.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:em.cube_vert,fragmentShader:em.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:em.equirect_vert,fragmentShader:em.equirect_frag},distance:{uniforms:cd([N.common,N.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:em.distance_vert,fragmentShader:em.distance_frag},shadow:{uniforms:cd([N.lights,N.fog,{color:{value:new ea(0)},opacity:{value:1}}]),vertexShader:em.shadow_vert,fragmentShader:em.shadow_frag}};dm.physical={uniforms:cd([dm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wn},clearcoatNormalScale:{value:new j(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wn},sheen:{value:0},sheenColor:{value:new ea(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wn},transmissionSamplerSize:{value:new j},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wn},attenuationDistance:{value:0},attenuationColor:{value:new ea(0)},specularColor:{value:new ea(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wn},anisotropyVector:{value:new j},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wn}}]),vertexShader:em.meshphysical_vert,fragmentShader:em.meshphysical_frag};var fm={r:0,b:0,g:0},pm=new _r,mm=new wn;mm.set(-1,0,0,0,1,0,0,0,1);function hm(e,t,n,r,i,a){let o=new ea(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new um(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(fm,ud(e)),n.buffers.color.setClear(fm.r,fm.g,fm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new rc(new Ec(1,1,1),new md({name:`BackgroundCubeMaterial`,uniforms:sd(dm.backgroundCube.uniforms),vertexShader:dm.backgroundCube.vertexShader,fragmentShader:dm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mm),l.material.toneMapped=tr.getTransfer(i.colorSpace)!==xt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new rc(new rd(2,2),new md({name:`BackgroundMaterial`,uniforms:sd(dm.background.uniforms),vertexShader:dm.background.vertexShader,fragmentShader:dm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=tr.getTransfer(i.colorSpace)!==xt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function gm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function _m(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function vm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(nn(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&nn(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&nn(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ym(e){let t=this,n=null,r=0,i=!1,a=!1,o=new is,s=new wn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var bm=256,xm=3,Sm=20,Cm=256,wm=16,Tm=3,Em=new M,eh=new ea,th=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Em}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(eh));let h=new cp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bm,gn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?bm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rm(e,!1,!1),n=Math.log2(e)-xm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=im(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cm}u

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
	`),this._integrationMaterial=im(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wm}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/wm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Tm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Cm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=im(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sm}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function nh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new th(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new th(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new tm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function rh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&an(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ih(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?fo:uo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ah(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function oh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:rn(`WebGLInfo: Unknown draw mode:`,r)}}}}function sh(e,t,n){let r=new WeakMap,i=new fr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new hr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new j(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ch(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var lh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function uh(e,t,n,r,i,a){let o=new mr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new es;u.setAttribute(`position`,new po([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new po([0,2,0,0,2,0],2));let d=new hd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new rc(u,d),p=new rp(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new mr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new mr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Cc(t,n),a===!0&&(l.format=ne,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},tr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=lh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var dh=new dr,fh=new Cc(1,1),ph=new wc(1),mh=new hr,hh=new e,gh=new xc,_h=[],vh=[],yh=new Float32Array(16),bh=new Float32Array(9),xh=new Float32Array(4);function Sh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_h[i];if(a===void 0&&(a=new Float32Array(i),_h[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ch(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function wh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Th(e,t){let n=vh[t];n===void 0&&(n=new Int32Array(t),vh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Eh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ch(n,t))return;e.uniform2fv(this.addr,t),wh(n,t)}}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ch(n,t))return;e.uniform3fv(this.addr,t),wh(n,t)}}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ch(n,t))return;e.uniform4fv(this.addr,t),wh(n,t)}}function rg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ch(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wh(n,t)}else{if(Ch(n,r))return;xh.set(r),e.uniformMatrix2fv(this.addr,!1,xh),wh(n,r)}}function ig(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ch(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wh(n,t)}else{if(Ch(n,r))return;bh.set(r),e.uniformMatrix3fv(this.addr,!1,bh),wh(n,r)}}function ag(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ch(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wh(n,t)}else{if(Ch(n,r))return;yh.set(r),e.uniformMatrix4fv(this.addr,!1,yh),wh(n,r)}}function og(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ch(n,t))return;e.uniform2iv(this.addr,t),wh(n,t)}}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ch(n,t))return;e.uniform3iv(this.addr,t),wh(n,t)}}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ch(n,t))return;e.uniform4iv(this.addr,t),wh(n,t)}}function ug(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ch(n,t))return;e.uniform2uiv(this.addr,t),wh(n,t)}}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ch(n,t))return;e.uniform3uiv(this.addr,t),wh(n,t)}}function pg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ch(n,t))return;e.uniform4uiv(this.addr,t),wh(n,t)}}function mg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function hg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?mg(fh):dh,n.setTexture2D(t||a,i)}function gg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hh,i)}function _g(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?mg(ph):gh,n.setTextureCube(t||a,i)}function vg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mh,i)}function yg(e,t){e.uniform1fv(this.addr,t)}function bg(e,t){let n=Sh(t,this.size,2);e.uniform2fv(this.addr,n)}function xg(e,t){let n=Sh(t,this.size,3);e.uniform3fv(this.addr,n)}function Sg(e,t){let n=Sh(t,this.size,4);e.uniform4fv(this.addr,n)}function Cg(e,t){let n=Sh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function wg(e,t){let n=Sh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Tg(e,t){let n=Sh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Eg(e,t){e.uniform1iv(this.addr,t)}function e_(e,t){e.uniform2iv(this.addr,t)}function t_(e,t){e.uniform3iv(this.addr,t)}function n_(e,t){e.uniform4iv(this.addr,t)}function r_(e,t){e.uniform1uiv(this.addr,t)}function i_(e,t){e.uniform2uiv(this.addr,t)}function a_(e,t){e.uniform3uiv(this.addr,t)}function o_(e,t){e.uniform4uiv(this.addr,t)}function s_(e,t,n){let r=this.cache,i=t.length,a=Th(n,i),o;Ch(r,a)||(e.uniform1iv(this.addr,a),wh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?mg(fh):dh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function c_(e,t,n){let r=this.cache,i=t.length,a=Th(n,i);Ch(r,a)||(e.uniform1iv(this.addr,a),wh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hh,a[e])}function l_(e,t,n){let r=this.cache,i=t.length,a=Th(n,i),o;Ch(r,a)||(e.uniform1iv(this.addr,a),wh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?mg(ph):gh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function u_(e,t,n){let r=this.cache,i=t.length,a=Th(n,i);Ch(r,a)||(e.uniform1iv(this.addr,a),wh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mh,a[e])}var d_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Eh;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return rg;case 35675:return ig;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return sg;case 35668:case 35672:return cg;case 35669:case 35673:return lg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return vg}}(t.type)}},f_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return yg;case 35664:return bg;case 35665:return xg;case 35666:return Sg;case 35674:return Cg;case 35675:return wg;case 35676:return Tg;case 5124:case 35670:return Eg;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return r_;case 36294:return i_;case 36295:return a_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return u_}}(t.type)}},p_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},m_=/(\w+)(\])?(\[|\.)?/g;function h_(e,t){e.seq.push(t),e.map[t.id]=t}function g_(e,t,n){let r=e.name,i=r.length;for(m_.lastIndex=0;;){let a=m_.exec(r),o=m_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){h_(n,l===void 0?new d_(s,e,t):new f_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new p_(s),h_(n,e)),n=e}}}var __=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);g_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function v_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var y_=37297,b_=0,x_=new wn;function S_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var C_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},w_=new M;function T_(e){return e!==``}function E_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function e1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t1=/^[ \t]*#include +<([\w\d./]+)>/gm;function n1(e){return e.replace(t1,r1)}function r1(e,t){let n=em[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return n1(n)}var i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a1(e){return e.replace(i1,o1)}function o1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function s1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var c1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},l1={302:`ENVMAP_MODE_REFRACTION`},u1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function d1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return c1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:l1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:u1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(T_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(T_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(T_).join(`
`)).length>0&&(g+=`
`)):(h=[s1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(T_).join(`
`),g=[s1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:em.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=C_[t];return n===void 0?(nn(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,em.colorspace_pars_fragment,function(e,t){let n=function(e){tr._getMatrix(x_,tr.workingColorSpace,e);let t=`mat3( ${x_.elements.map(e=>e.toFixed(4))} )`;switch(tr.getTransfer(e)){case bt:return[t,`LinearTransferOETF`];case xt:return[t,`sRGBTransferOETF`];default:return nn(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(tr.getLuminanceCoefficients(w_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${w_.x.toFixed(4)}, ${w_.y.toFixed(4)}, ${w_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(T_).join(`
`)),o=n1(o),o=E_(o,n),o=e1(o,n),s=n1(s),s=E_(s,n),s=e1(s,n),o=a1(o),s=a1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=v_(i,i.VERTEX_SHADER,v),x=v_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=S_(i,b,`vertex`),n=S_(i,x,`fragment`);rn(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):nn(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new __(i,m),ee=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let ee;this.getAttributes=function(){return ee===void 0&&S(this),ee};let te=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return te===!1&&(te=i.getProgramParameter(m,y_)),te},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=b_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var f1=0,p1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new m1(e),t.set(e,n)),n}},m1=class{constructor(e){this.id=f1++,this.code=e,this.usedTimes=0}};function h1(e,t,n,r,i,a){let o=new ti,s=new p1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&nn(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let ee=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,te=ee===void 0?0:ee.length,ne=0,w,T,re,E;if(v.morphAttributes.position!==void 0&&(ne=1),v.morphAttributes.normal!==void 0&&(ne=2),v.morphAttributes.color!==void 0&&(ne=3),S){let e=dm[S];w=e.vertexShader,T=e.fragmentShader}else{w=i.vertexShader,T=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),re=e.id,E=t.id}let ie=e.getRenderTarget(),ae=e.state.buffers.depth.getReversed(),oe=m.isInstancedMesh===!0,D=m.isBatchedMesh===!0,se=!!i.map,ce=!!i.matcap,le=!!x,O=le&&x.isPMREMTexture===!0,ue=!!i.aoMap,de=!!i.lightMap,fe=!!i.bumpMap&&i.wireframe===!1,pe=!!i.normalMap,me=!!i.displacementMap,he=!!i.emissiveMap,ge=!!i.metalnessMap,_e=!!i.roughnessMap,ve=i.anisotropy>0,ye=i.clearcoat>0,be=i.diffuseRoughness>0,xe=i.dispersion>0,Se=i.retroreflectivity>0,Ce=i.iridescence>0,we=i.sheen>0,Te=i.transmission>0,Ee=ve&&!!i.anisotropyMap,et=ye&&!!i.clearcoatMap,tt=ye&&!!i.clearcoatNormalMap,nt=ye&&!!i.clearcoatRoughnessMap,rt=be&&!!i.diffuseRoughnessMap,it=Ce&&!!i.iridescenceMap,at=Ce&&!!i.iridescenceThicknessMap,ot=we&&!!i.sheenColorMap,st=we&&!!i.sheenRoughnessMap,ct=!!i.specularMap,lt=!!i.specularColorMap,ut=!!i.specularIntensityMap,dt=Te&&!!i.transmissionMap,ft=Te&&!!i.thicknessMap,pt=!!i.gradientMap,mt=!!i.alphaMap,ht=i.alphaTest>0,k=!!i.alphaHash,gt=!!i.extensions,_t=0;i.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(_t=e.toneMapping);let vt=O?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,yt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:w,fragmentShader:T,defines:i.defines,customVertexShaderID:re,customFragmentShaderID:E,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:D,batchingColor:D&&m._colorsTexture!==null,instancing:oe,instancingColor:oe&&m.instanceColor!==null,instancingMorph:oe&&m.morphTexture!==null,outputColorSpace:ie===null?e.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:tr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:se,matcap:ce,envMap:le,envMapMode:le&&x.mapping,envMapPMREM:O,envMapMaxLod:O?vt.length-1:null,envMapSize:O?vt[0].width:null,aoMap:ue,lightMap:de,bumpMap:fe,normalMap:pe,displacementMap:me,emissiveMap:he,normalMapObjectSpace:pe&&i.normalMapType===1,normalMapTangentSpace:pe&&i.normalMapType===0,packedNormalMap:pe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ge,roughnessMap:_e,anisotropy:ve,anisotropyMap:Ee,clearcoat:ye,clearcoatMap:et,clearcoatNormalMap:tt,clearcoatRoughnessMap:nt,diffuseRoughness:be,diffuseRoughnessMap:rt,dispersion:xe,retroreflection:Se,iridescence:Ce,iridescenceMap:it,iridescenceThicknessMap:at,sheen:we,sheenColorMap:ot,sheenRoughnessMap:st,specularMap:ct,specularColorMap:lt,specularIntensityMap:ut,transmission:Te,transmissionMap:dt,thicknessMap:ft,gradientMap:pt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:mt,alphaTest:ht,alphaHash:k,combine:i.combine,mapUv:se&&p(i.map.channel),aoMapUv:ue&&p(i.aoMap.channel),lightMapUv:de&&p(i.lightMap.channel),bumpMapUv:fe&&p(i.bumpMap.channel),normalMapUv:pe&&p(i.normalMap.channel),displacementMapUv:me&&p(i.displacementMap.channel),emissiveMapUv:he&&p(i.emissiveMap.channel),metalnessMapUv:ge&&p(i.metalnessMap.channel),roughnessMapUv:_e&&p(i.roughnessMap.channel),anisotropyMapUv:Ee&&p(i.anisotropyMap.channel),clearcoatMapUv:et&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:tt&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:st&&p(i.sheenRoughnessMap.channel),specularMapUv:ct&&p(i.specularMap.channel),specularColorMapUv:lt&&p(i.specularColorMap.channel),specularIntensityMapUv:ut&&p(i.specularIntensityMap.channel),transmissionMapUv:dt&&p(i.transmissionMap.channel),thicknessMapUv:ft&&p(i.thicknessMap.channel),alphaMapUv:mt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(pe||ve),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(se||mt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&pe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ne,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:_t,decodeVideoTexture:se&&i.map.isVideoTexture===!0&&tr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:he&&i.emissiveMap.isVideoTexture===!0&&tr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:gt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(gt&&i.extensions.multiDraw===!0||D)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=dm[t];n=dd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new d1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function g1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function _1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function y1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||_1),r.length>1&&r.sort(t||v1),i.length>1&&i.sort(t||v1)}}}function b1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new y1,e.set(t,[i])):n>=r.length?(i=new y1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function x1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new M,color:new ea};break;case`SpotLight`:n={position:new M,direction:new M,color:new ea,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new M,color:new ea,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new M,skyColor:new ea,groundColor:new ea};break;case`RectAreaLight`:n={color:new ea,position:new M,halfWidth:new M,halfHeight:new M}}return e[t.id]=n,n}}}var S1=0;function C1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function w1(e){let t=new x1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new M,a=new _r,o=new _r;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(C1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,ee=x.distance,te=null;if(x.shadow&&x.shadow.map&&(te=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=te;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=te,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=ee,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=te,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=te,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=N.LTC_FLOAT_1,r.rectAreaLTC2=N.LTC_FLOAT_2):(r.rectAreaLTC1=N.LTC_HALF_1,r.rectAreaLTC2=N.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=S1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function T1(e){let t=new w1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function E1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new T1(e),t.set(n,[a])):r>=i.length?(a=new T1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var e0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t0=`uniform sampler2D shadow_pass;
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
}`,n0=[new M(1,0,0),new M(-1,0,0),new M(0,1,0),new M(0,-1,0),new M(0,0,1),new M(0,0,-1)],r0=[new M(0,-1,0),new M(0,-1,0),new M(0,0,1),new M(0,0,-1),new M(0,-1,0),new M(0,-1,0)],i0=new _r,a0=new M,o0=new M;function s0(e,t,n){let r=new vc,i=new j,a=new j,s=new fr,c=new vd,l=new yd,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new md({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new j},radius:{value:4}},vertexShader:e0,fragmentShader:t0}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new es;v.setAttribute(`position`,new lo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new rc(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(nn(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){nn(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){nn(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new mr(i.x,i.y,{format:re,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new Cc(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=te,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=dl,f.map.depthTexture.magFilter=dl}else u.isPointLight?(f.map=new tm(i.x),f.map.depthTexture=new wc(i.x,m)):(f.map=new mr(i.x,i.y),f.map.depthTexture=new Cc(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=te,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=dl,f.map.depthTexture.magFilter=dl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),a0.setFromMatrixPosition(u.matrixWorld),e.position.copy(a0),o0.copy(e.position),o0.add(n0[t]),e.up.copy(r0[t]),e.lookAt(o0),e.updateMatrixWorld(),n.makeTranslation(-a0.x,-a0.y,-a0.z),i0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(i0,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),ee(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new mr(i.x,i.y,{format:re,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,ne)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function ee(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)ee(l[e],i,a,o,s,c)}function ne(e){e.target.removeEventListener(`dispose`,ne);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function c0(e,t){let n=new function(){let t=!1,n=new fr,r=null,i=new fr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?fe(e.DEPTH_TEST):pe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=on[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?fe(e.STENCIL_TEST):pe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ea(0,0,0),S=0,C=!1,ee=null,te=null,ne=null,w=null,T=null,re=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,ie=0,ae=e.getParameter(e.VERSION);ae.indexOf(`WebGL`)===-1?ae.indexOf(`OpenGL ES`)!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),E=ie>=2):(ie=parseFloat(/^WebGL (\d)/.exec(ae)[1]),E=ie>=1);let oe=null,D={},se=e.getParameter(e.SCISSOR_BOX),ce=e.getParameter(e.VIEWPORT),le=new fr().fromArray(se),O=new fr().fromArray(ce);function ue(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let de={};de[e.TEXTURE_2D]=ue(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),fe(e.DEPTH_TEST),r.setFunc(3),_e(!1),ve(1),fe(e.CULL_FACE),ge(0);function fe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function pe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(pe(e.BLEND),p=!1);else if(p===!1&&(fe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:rn(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:rn(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:rn(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:rn(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(me[n],me[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function _e(t){ee!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),ee=t)}function ve(t){t===0?pe(e.CULL_FACE):(fe(e.CULL_FACE),t!==te&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),te=t}function ye(t,n,i){t?(fe(e.POLYGON_OFFSET_FILL),(w!==n||T!==i)&&(w=n,T=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):pe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:fe,disable:pe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ge,setMaterial:function(t,a){t.side===2?pe(e.CULL_FACE):fe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),_e(o),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?fe(e.SAMPLE_ALPHA_TO_COVERAGE):pe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:_e,setCullFace:ve,setLineWidth:function(t){t!==ne&&(E&&e.lineWidth(t),ne=t)},setPolygonOffset:ye,setScissorTest:function(t){t?fe(e.SCISSOR_TEST):pe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+re-1),oe!==t&&(e.activeTexture(t),oe=t)},bindTexture:function(t,n,r){r===void 0&&(r=oe===null?e.TEXTURE0+re-1:oe);let i=D[r];i===void 0&&(i={type:void 0,texture:void 0},D[r]=i),(i.type!==t||i.texture!==n)&&(oe!==r&&(e.activeTexture(r),oe=r),e.bindTexture(t,n||de[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=D[oe];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){rn(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){rn(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){rn(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){rn(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){rn(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){rn(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){rn(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){rn(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){rn(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){rn(`WebGLState:`,e)}},scissor:function(t){le.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),le.copy(t))},viewport:function(t){O.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),O.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},oe=null,D={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ea(0,0,0),S=0,C=!1,ee=null,te=null,ne=null,w=null,T=null,le.set(0,0,e.canvas.width,e.canvas.height),O.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function l0(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new j,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):Tt(`canvas`)}function C(e,t,n){let r=1,i=et(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),nn(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&nn(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function ee(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function te(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];nn(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||nn(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?bt:tr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function re(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,nn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return ee(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ie(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ae(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function oe(e){se(e.target)}function D(e){ce(e.target)}function se(e){e.removeEventListener(`dispose`,oe),ae(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&le(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ce(t){t.removeEventListener(`dispose`,D),ae(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&se(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function le(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let O=0;function ue(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)nn(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)nn(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function de(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ge(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=tr.getPrimaries(tr.workingColorSpace),r=i.colorSpace===``?null:tr.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Ee(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=T(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=E(i,h),w;if(he(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=re(i.format===ne,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){w=m[t].mipmaps;for(let r=0;r<w.length;r++){let a=w[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?nn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(w=i.mipmaps,y&&b){w.length>0&&S++;let t=et(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<w.length;r++){let i=w[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<w.length;r++){let i=w[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}ee(i)&&i.mipmapsAutoUpdate===!0&&te(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let fe={[gr]:e.REPEAT,[il]:e.CLAMP_TO_EDGE,[al]:e.MIRRORED_REPEAT},pe={[dl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&an(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=dl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:dl),e.texParameteri(n,e.TEXTURE_WRAP_S,fe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,fe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,fe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,oe),ie(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ge(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=tr.getPrimaries(tr.workingColorSpace),r=i.colorSpace===``?null:tr.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=Ee(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=T(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);he(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=E(i,r);if(i.isDepthTexture)m=re(i.format===ne,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=_e(n.start,r.width,4),c=_e(t.start,r.width,4);n.start<=i+1&&a===c&&_e(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=wp(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else nn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?nn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=wp(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=et(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=et(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);ee(i)&&i.mipmapsAutoUpdate===!0&&te(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ye(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=T(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Te(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,we(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=re(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Te(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=T(a.internalFormat,o,s,a.normalized,a.colorSpace);Te(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?de(i.depthTexture,0):ue(i.depthTexture,0);let l=s.__webglTexture,u=we(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Te(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)Te(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)xe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?xe(i.__webglFramebuffer[0],t,0):xe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),be(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),be(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(l.maxSamples,e.samples)}function Te(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(tr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&nn(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):rn(`WebGLTextures: Unsupported texture color space:`,n)),t}function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=O;return e>=l.maxTextures&&nn(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),O+=1,e},this.resetTextureUnits=function(){O=0},this.getTextureUnits=function(){return O},this.setTextureUnits=function(e){O=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=de,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ye(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Se(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,D),ie(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&Te(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=T(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=we(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),be(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),he(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ye(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ye(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);ee(i)?te(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),he(l,o),ye(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),ee(o)&&te(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),he(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ye(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ye(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);ee(i)?te(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(ee(a)&&a.mipmapsAutoUpdate===!0){let t=w(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),te(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Te(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(Ce.length=0,Ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ce.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ce(t):se(t))}y.clear(),g.clear()}}function u0(e,t){return{convert:function(n,r=``){let i,a=tr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var d0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f0=`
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

}`,p0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new md({vertexShader:d0,fragmentShader:f0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rc(new rd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},m0=class extends sn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new p0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],w=[],T=new j,re=null,E=null,ie=new ep;ie.viewport=new fr;let ae=new ep;ae.viewport=new fr;let oe=[ie,ae],D=new lp,se=null,ce=null;function le(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function O(){r.removeEventListener(`select`,le),r.removeEventListener(`selectstart`,le),r.removeEventListener(`selectend`,le),r.removeEventListener(`squeeze`,le),r.removeEventListener(`squeezestart`,le),r.removeEventListener(`squeezeend`,le),r.removeEventListener(`end`,O),r.removeEventListener(`inputsourceschange`,ue);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}se=null,ce=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(re),e.setSize(T.width,T.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}function ue(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function de(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Si,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Si,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Si,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&nn(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&nn(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,le),r.addEventListener(`selectstart`,le),r.addEventListener(`selectend`,le),r.addEventListener(`squeeze`,le),r.addEventListener(`squeezestart`,le),r.addEventListener(`squeezeend`,le),r.addEventListener(`end`,O),r.addEventListener(`inputsourceschange`,ue),b.xrCompatible!==!0&&await t.makeXRCompatible(),re=e.getPixelRatio(),e.getSize(T),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?ne:te,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new mr(f.textureWidth,f.textureHeight,{format:ee,type:l,depthTexture:new Cc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new mr(p.framebufferWidth,p.framebufferHeight,{format:ee,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),pe.setContext(r),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),D.near=ae.near=ie.near=t,D.far=ae.far=ie.far=n,(se!==D.near||ce!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),se=D.near,ce=D.far),D.layers.mask=e.layers.mask|6,ie.layers.mask=D.layers.mask&-5,ae.layers.mask=D.layers.mask&-3;let i=e.parent,a=D.cameras;de(D,i);for(let e=0;e<a.length;e++)de(a[e],i);D.projectionMatrix.copy(ie.projectionMatrix),D.projectionMatrixInverse.copy(ie.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=dn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,D,i)},this.getCamera=function(){return D},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(D)},this.getCameraTexture=function(e){return v[e]};let fe=null,pe=new Tp;pe.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=oe[n];o===void 0&&(o=new ep,o.layers.enable(n),o.viewport=new fr,oe[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Tc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}fe&&fe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){fe=e},this.dispose=function(){}}},h0=new _r,g0=new wn;g0.set(-1,0,0,0,1,0,0,0,1);function _0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(h0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(g0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ud(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function v0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?nn(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):nn(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var y0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),b0=null,x0=class{constructor(e={}){let{canvas:t=function(){let e=Tt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,ee=new Set([ie,E,T]),te=new Set([l,m,f,y,_,v]),ne=new Uint32Array(4),w=new Int32Array(4),ae={textures:[],min:[],max:[],resolution:[],intensity:[]},oe=null,D=null,se=[],ce=[],le=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,ue=!1,de=null,fe=null,pe=null,me=null;this._outputColorSpace=yt;let he=0,ge=0,_e=null,ve=-1,ye=null,be=new fr,xe=new fr,Se=null,Ce=new ea(0),we=0,Te=t.width,Ee=t.height,et=1,tt=null,nt=null,rt=new fr(0,0,Te,Ee),it=new fr(0,0,Te,Ee),at=!1,ot=new vc,st=new bc,ct=!1,lt=!1,ut=new _r,dt=new M,ft=new fr,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function ht(){return _e===null?et:1}let k=n;function gt(e,n){return t.getContext(e,n)}let _t,vt,A,bt,xt,St,Ct,Et,tn,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn,gn,_n,vn;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,j,!1),t.addEventListener(`webglcontextrestored`,xn,!1),t.addEventListener(`webglcontextcreationerror`,Sn,!1),k===null){let t=`webgl2`;if((k=gt(t,e))===null)throw gt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}yn()}catch(e){throw t.removeEventListener(`webglcontextlost`,j,!1),t.removeEventListener(`webglcontextrestored`,xn,!1),t.removeEventListener(`webglcontextcreationerror`,Sn,!1),rn(`WebGLRenderer: `+e.message),e}function yn(){_t=new rh(k),_t.init(),gn=new u0(k,_t),vt=new vm(k,_t,e,gn),A=new c0(k,_t),vt.reversedDepthBuffer&&b&&A.buffers.depth.setReversed(!0),fe=k.createFramebuffer(),pe=k.createFramebuffer(),me=k.createFramebuffer(),bt=new oh(k),xt=new g1,St=new l0(k,_t,A,xt,vt,gn,bt),Ct=new nh(O),Et=new Ep(k),_n=new gm(k,Et),tn=new ih(k,Et,bt,_n),an=new ch(k,tn,Et,_n,bt),pn=new sh(k,vt,St),un=new ym(xt),on=new h1(O,Ct,_t,vt,_n,un),sn=new _0(O,xt),cn=new b1,ln=new E1(_t),fn=new hm(O,Ct,A,an,S,u),dn=new s0(O,an,vt),vn=new v0(k,bt,vt,A),mn=new _m(k,_t,bt),hn=new ah(k,_t,bt),bt.programs=on.programs,O.capabilities=vt,O.extensions=_t,O.properties=xt,O.renderLists=cn,O.shadowMap=dn,O.state=A,O.info=bt}C!==1009&&(le=new uh(C,t.width,t.height,s,r,i));let bn=new m0(O,k);function j(e){e.preventDefault(),en(`WebGLRenderer: Context Lost.`),ue=!0}function xn(){en(`WebGLRenderer: Context Restored.`),ue=!1;let e=bt.autoReset,t=dn.enabled,n=dn.autoUpdate,r=dn.needsUpdate,i=dn.type;yn(),bt.autoReset=e,dn.enabled=t,dn.autoUpdate=n,dn.needsUpdate=r,dn.type=i}function Sn(e){rn(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Cn(e){let t=e.target;t.removeEventListener(`dispose`,Cn),function(e){(function(e){let t=xt.get(e).programs;t!==void 0&&(t.forEach(function(e){on.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&on.releaseShaderCache(e)})(e),xt.remove(e)}(t)}function wn(e,t,n,r){de!==null&&e.isNodeMaterial&&de.setObject(r,e),ct===!0&&un.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,lr(e,t,r),e.side=0,e.needsUpdate=!0,lr(e,t,r),e.side=2):lr(e,t,r)}this.xr=bn,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let e=_t.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=_t.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(e){e!==void 0&&e!==et&&(et=e,this.setSize(Te,Ee,!1))},this.getSize=function(e){return e.set(Te,Ee)},this.setSize=function(e,n,r=!0){bn.isPresenting?nn(`WebGLRenderer: Can't change size while VR device is presenting.`):(Te=e,Ee=n,t.width=Math.floor(e*et),t.height=Math.floor(n*et),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),le!==null&&le.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Te*et,Ee*et).floor()},this.setDrawingBufferSize=function(e,n,r){Te=e,Ee=n,et=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),le!==null&&le.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)rn(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){nn(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}le.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(be)},this.getViewport=function(e){return e.copy(rt)},this.setViewport=function(e,t,n,r){e.isVector4?rt.set(e.x,e.y,e.z,e.w):rt.set(e,t,n,r),A.viewport(be.copy(rt).multiplyScalar(ht()).round())},this.getScissor=function(e){return e.copy(it)},this.setScissor=function(e,t,n,r){e.isVector4?it.set(e.x,e.y,e.z,e.w):it.set(e,t,n,r),A.scissor(xe.copy(it).multiplyScalar(ht()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(e){A.setScissorTest(at=e)},this.setOpaqueSort=function(e){tt=e},this.setTransparentSort=function(e){nt=e},this.getClearColor=function(e){return e.copy(fn.getClearColor())},this.setClearColor=function(){fn.setClearColor(...arguments)},this.getClearAlpha=function(){return fn.getClearAlpha()},this.setClearAlpha=function(){fn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(_e!==null){let t=_e.texture.format;e=ee.has(t)}if(e){let e=_e.texture.type,t=te.has(e),n=fn.getClearColor(),r=fn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(ne[0]=i,ne[1]=a,ne[2]=o,ne[3]=r,k.clearBufferuiv(k.COLOR,0,ne)):(w[0]=i,w[1]=a,w[2]=o,w[3]=r,k.clearBufferiv(k.COLOR,0,w))}else r|=k.COLOR_BUFFER_BIT}t&&(r|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&k.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),de=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,j,!1),t.removeEventListener(`webglcontextrestored`,xn,!1),t.removeEventListener(`webglcontextcreationerror`,Sn,!1),le!==null&&le.dispose(),fn.dispose(),cn.dispose(),ln.dispose(),St.dispose(),xt.dispose(),Ct.dispose(),an.dispose(),tn.dispose(),_n.dispose(),vn.dispose(),on.dispose(),bn.dispose(),bn.removeEventListener(`sessionstart`,En),bn.removeEventListener(`sessionend`,er),nr.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=pt);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=pt),St.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=_e===null?O.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:tr.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=Ct.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(_=O.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=xt.get(r),x=D.state.lights;if(ct===!0&&(lt===!0||e!==ye)){let t=e===ye&&r.id===ve;un.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==un.numPlanes||b.numIntersection!==un.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===cr(D.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let ee=b.currentProgram;(S===!0||C===!0)&&(ee=C===!0?function(e,t,n,r,i){let a=xt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=lr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):lr(r,t,i),de&&r.isNodeMaterial&&de.onUpdateProgram(r,ee,b));let te=!1,ne=!1,w=!1,T=ee.getUniforms(),E=b.uniforms;if(A.useProgram(ee.program)&&(w=ne=te=!0),r.id!==ve&&(ve=r.id,ne=!0),te||ye!==e){A.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(k,`projectionMatrix`,e.projectionMatrix),T.setValue(k,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(k,dt.setFromMatrixPosition(e.matrixWorld)),vt.logarithmicDepthBuffer&&T.setValue(k,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(k,`isOrthographic`,e.isOrthographicCamera===!0),ye!==e&&(ye=e,w=ne=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&T.setValue(k,`sunShadowMap`,x.state.sunShadowMap,St),x.state.directionalShadowMap.length>0&&T.setValue(k,`directionalShadowMap`,x.state.directionalShadowMap,St),x.state.spotShadowMap.length>0&&T.setValue(k,`spotShadowMap`,x.state.spotShadowMap,St),x.state.pointShadowMap.length>0&&T.setValue(k,`pointShadowMap`,x.state.pointShadowMap,St)),i.isSkinnedMesh){T.setOptional(k,i,`bindMatrix`),T.setOptional(k,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(k,`boneTexture`,e.boneTexture,St))}i.isBatchedMesh&&(T.setOptional(k,i,`batchingTexture`),T.setValue(k,`batchingTexture`,i._matricesTexture,St),T.setOptional(k,i,`batchingIdTexture`),T.setValue(k,`batchingIdTexture`,i._indirectTexture,St),T.setOptional(k,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(k,`batchingColorTexture`,i._colorsTexture,St));let ie=n.morphAttributes;if((ie.position!==void 0||ie.normal!==void 0||ie.color!==void 0)&&pn.update(i,n,ee),(ne||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,T.setValue(k,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=(b0===null&&(b0=new ac(y0,16,16,re,g),b0.name=`DFG_LUT`,b0.minFilter=o,b0.magFilter=o,b0.wrapS=il,b0.wrapT=il,b0.generateMipmaps=!1,b0.needsUpdate=!0),b0)),ne){if(T.setValue(k,`toneMappingExposure`,O.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(E,w),a&&r.fog===!0&&sn.refreshFogUniforms(E,a),sn.refreshMaterialUniforms(E,r,et,Ee,D.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ae,t=0;for(let n of D.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;E.probesSH.value=e.textures,E.probesMin.value=e.min,E.probesMax.value=e.max,E.probesResolution.value=e.resolution,E.probesIntensity.value=e.intensity}__.upload(k,ur(b),E,St)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(__.upload(k,ur(b),E,St),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(k,`center`,i.center),T.setValue(k,`modelViewMatrix`,i.modelViewMatrix),T.setValue(k,`normalMatrix`,i.normalMatrix),T.setValue(k,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];vn.update(n,ee),vn.bind(n,ee)}}return ee}(e,t,n,r,i);A.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=tn.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;_n.setup(i,r,c,n,l);let _,v=mn;if(l!==null&&(_=Et.get(l),(v=hn).setIndex(_)),i.isMesh)r.wireframe===!0?(A.setLineWidth(r.wireframeLinewidth*ht()),v.setMode(k.LINES)):v.setMode(k.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),A.setLineWidth(e*ht()),i.isLineSegments?v.setMode(k.LINES):i.isLineLoop?v.setMode(k.LINE_LOOP):v.setMode(k.LINE_STRIP)}else i.isPoints?v.setMode(k.POINTS):i.isSprite&&v.setMode(k.TRIANGLES);if(i.isBatchedMesh){if(_t.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?Et.get(l).bytesPerElement:1,o=xt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(k,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),de!==null&&de.renderStart(e,t,n),D=ln.get(n),D.init(t),ce.push(D),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),D.setupLights(),de!==null&&de.updateLights(D.state.lightsArray),lt=this.localClippingEnabled,(ct=un.init(this.clippingPlanes,lt))===!0&&un.setGlobalState(this.clippingPlanes,t),de!==null&&dn.render(D.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];wn(o,n,t,e),r.add(o)}else wn(i,n,t,e),r.add(i)}}),D=ce.pop(),de!==null&&de.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=xt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}_t.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Tn=null;function En(){nr.stop()}function er(){nr.start()}let nr=new Tp;function rr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)D.pushLight(e),e.castShadow&&D.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?st:ot;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ft.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ut);let i=an.update(e),a=e.material;a.visible&&oe.push(e,i,a,n,ft.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?st:ot;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=an.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ft.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ft.copy(e.boundingSphere.center)),ft.applyMatrix4(e.matrixWorld).applyMatrix4(ut)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&oe.push(e,i,c,n,ft.z,s,t)}}else a.visible&&oe.push(e,i,a,n,ft.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rr(i[e],t,n,r)}function ir(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;D.setupLightsView(n),ct===!0&&un.setGlobalState(O.clippingPlanes,n),r&&A.viewport(be.copy(r)),i.length>0&&or(i,t,n),a.length>0&&or(a,t,n),o.length>0&&or(o,t,n),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function ar(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[r.id]===void 0){let e=_t.has(`EXT_color_buffer_half_float`)||_t.has(`EXT_color_buffer_float`);D.state.transmissionRenderTarget[r.id]=new mr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,vt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tr.workingColorSpace})}let a=D.state.transmissionRenderTarget[r.id],o=r.viewport||be;a.setSize(o.z*O.transmissionResolutionScale,o.w*O.transmissionResolutionScale);let s=O.getRenderTarget(),u=O.getActiveCubeFace(),d=O.getActiveMipmapLevel();O.setRenderTarget(a),O.getClearColor(Ce),(we=O.getClearAlpha())<1&&O.setClearColor(0xffffff,.5),O.clear(),mt&&fn.render(n);let f=O.toneMapping;O.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),D.setupLightsView(r),ct===!0&&un.setGlobalState(O.clippingPlanes,r),or(e,n,r),St.updateMultisampleRenderTarget(a),St.updateRenderTargetMipmap(a),_t.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,sr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(St.updateMultisampleRenderTarget(a),St.updateRenderTargetMipmap(a))}O.setRenderTarget(s,u,d),O.setClearColor(Ce,we),p!==void 0&&(r.viewport=p),O.toneMapping=f}function or(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&sr(o,t,n,s,l,c)}}function sr(e,t,n,r,i,a){de!==null&&i.isNodeMaterial&&de.setObject(e,i),e.onBeforeRender(O,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(O,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=2):O.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(O,t,n,r,i,a)}function cr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function lr(e,t,n){t.isScene!==!0&&(t=pt);let r=xt.get(e),i=D.state.lights,a=D.state.shadowsArray,o=i.state.version,s=on.getParameters(e,i.state,a,t,n,D.state.lightProbeGridArray),c=on.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ct.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Cn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return dr(e,s),d}else s.uniforms=on.getUniforms(e),de!==null&&e.isNodeMaterial&&de.build(e,n,s),e.onBeforeCompile(s,O),d=on.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=un.uniform),dr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=cr(D.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ur(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=__.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function dr(e,t){let n=xt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pr(e){let t=xt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=vt.textureFormatReadable(e.format),t.__typeReadable=vt.textureTypeReadable(e.type)),t}nr.setAnimationLoop(function(e){Tn&&Tn(e)}),typeof self<`u`&&nr.setContext(self),this.setAnimationLoop=function(e){Tn=e,bn.setAnimationLoop(e),e===null?nr.stop():nr.start()},bn.addEventListener(`sessionstart`,En),bn.addEventListener(`sessionend`,er),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){rn(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ue===!0)return;de!==null&&de.renderStart(e,t);let n=bn.enabled===!0&&bn.isPresenting===!0,r=le!==null&&(_e===null||n)&&le.begin(O,_e);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),bn.enabled===!0&&bn.isPresenting===!0&&(le===null||le.isCompositing()===!1)&&(bn.cameraAutoUpdate===!0&&bn.updateCamera(t),t=bn.getCamera()),e.isScene===!0&&e.onBeforeRender(O,e,t,_e),D=ln.get(e,ce.length),D.init(t),D.state.textureUnits=St.getTextureUnits(),ce.push(D),ut.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?st.setFromArrayCamera(t):ot.setFromProjectionMatrix(ut,wt,t.reversedDepth),lt=this.localClippingEnabled,ct=un.init(this.clippingPlanes,lt),oe=cn.get(e,se.length),oe.init(),se.push(oe),this.info.render.frame++,bn.enabled===!0&&bn.isPresenting===!0){let e=O.xr.getDepthSensingMesh();e!==null&&rr(e,t,-1/0,O.sortObjects)}rr(e,t,0,O.sortObjects),oe.finish(),de!==null&&de.updateLights(D.state.lightsArray),O.sortObjects===!0&&oe.sort(tt,nt),(mt=bn.enabled===!1||bn.isPresenting===!1||bn.hasDepthSensing()===!1)&&fn.addToRenderList(oe,e),this.info.autoReset===!0&&this.info.reset(),ct===!0&&un.beginShadows();let i=D.state.shadowsArray;if(dn.render(i,e,t),ct===!0&&un.endShadows(),(r&&le.hasRenderPass())===!1){let n=oe.opaque,r=oe.transmissive;if(D.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ar(n,r,e,i[t]);mt&&fn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ir(oe,e,n,n.viewport)}}else r.length>0&&ar(n,r,e,t),mt&&fn.render(e),ir(oe,e,t)}_e!==null&&ge===0&&(St.updateMultisampleRenderTarget(_e),St.updateRenderTargetMipmap(_e)),r&&le.end(O),e.isScene===!0&&e.onAfterRender(O,e,t),_n.resetDefaultState(),ve=-1,ye=null,ce.pop(),ce.length>0?(D=ce[ce.length-1],St.setTextureUnits(D.state.textureUnits),ct===!0&&un.setGlobalState(O.clippingPlanes,D.state.camera)):D=null,se.pop(),oe=se.length>0?se[se.length-1]:null,de!==null&&de.renderEnd()},this.getActiveCubeFace=function(){return he},this.getActiveMipmapLevel=function(){return ge},this.getRenderTarget=function(){return _e},this.setRenderTargetTextures=function(e,t,n){let r=xt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),xt.get(e.texture).__webglTexture=t,xt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=xt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){_e=e,he=t,ge=n;let r=null,i=!1,a=!1;if(e){let o=xt.get(e);if(o.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(k.FRAMEBUFFER,o.__webglFramebuffer),be.copy(e.viewport),xe.copy(e.scissor),Se=e.scissorTest,A.viewport(be),A.scissor(xe),A.setScissorTest(Se),ve=-1;return}if(o.__webglFramebuffer===void 0)St.setupRenderTarget(e);else if(o.__hasExternalTextures)St.rebindTextures(e,xt.get(e.texture).__webglTexture,xt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&xt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);St.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=xt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&St.useMultisampledRTT(e)===!1?xt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,be.copy(e.viewport),xe.copy(e.scissor),Se=e.scissorTest}else be.copy(rt).multiplyScalar(et).round(),xe.copy(it).multiplyScalar(et).round(),Se=at;if(n!==0&&(r=fe),A.bindFramebuffer(k.FRAMEBUFFER,r)&&A.drawBuffers(e,r),A.viewport(be),A.scissor(xe),A.setScissorTest(Se),i){let r=xt.get(e.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=xt.get(e.textures[r]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=xt.get(e.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,t.__webglTexture,n)}ve=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){rn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=xt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=A.getBoundFramebuffer(k.READ_FRAMEBUFFER);A.bindFramebuffer(k.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+s);let u=pr(o);if(u.__formatReadable===!1){rn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){rn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&k.readPixels(t,n,r,i,gn.convert(c),gn.convert(l),a)}finally{A.bindFramebuffer(k.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=xt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=A.getBoundFramebuffer(k.READ_FRAMEBUFFER);A.bindFramebuffer(k.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+s);let f=pr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,p),k.bufferData(k.PIXEL_PACK_BUFFER,a.byteLength,k.STREAM_READ),k.readPixels(t,n,r,i,gn.convert(u),gn.convert(d),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),A.bindFramebuffer(k.READ_FRAMEBUFFER,o);let m=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(k,m,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,p),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,a),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(p),k.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;St.setTexture2D(e,0),A.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,n,0,0,o,s,i,a),A.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gn.convert(t.format),_=gn.convert(t.type),v;t.isData3DTexture?(St.setTexture3D(t,0),v=k.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(St.setTexture2DArray(t,0),v=k.TEXTURE_2D_ARRAY):(St.setTexture2D(t,0),v=k.TEXTURE_2D),A.activeTexture(k.TEXTURE0),A.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,t.flipY),A.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),A.pixelStorei(k.UNPACK_ALIGNMENT,t.unpackAlignment);let y=A.getParameter(k.UNPACK_ROW_LENGTH),b=A.getParameter(k.UNPACK_IMAGE_HEIGHT),x=A.getParameter(k.UNPACK_SKIP_PIXELS),S=A.getParameter(k.UNPACK_SKIP_ROWS),C=A.getParameter(k.UNPACK_SKIP_IMAGES);A.pixelStorei(k.UNPACK_ROW_LENGTH,h.width),A.pixelStorei(k.UNPACK_IMAGE_HEIGHT,h.height),A.pixelStorei(k.UNPACK_SKIP_PIXELS,l),A.pixelStorei(k.UNPACK_SKIP_ROWS,u),A.pixelStorei(k.UNPACK_SKIP_IMAGES,d);let ee=e.isDataArrayTexture||e.isData3DTexture,te=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=xt.get(e),r=xt.get(t),h=xt.get(n.__renderTarget),g=xt.get(r.__renderTarget);A.bindFramebuffer(k.READ_FRAMEBUFFER,h.__webglFramebuffer),A.bindFramebuffer(k.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)ee&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,xt.get(e).__webglTexture,i,d+n),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,xt.get(t).__webglTexture,a,m+n)),k.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,k.DEPTH_BUFFER_BIT,k.NEAREST);A.bindFramebuffer(k.READ_FRAMEBUFFER,null),A.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||xt.has(e)){let n=xt.get(e),r=xt.get(t);A.bindFramebuffer(k.READ_FRAMEBUFFER,pe),A.bindFramebuffer(k.DRAW_FRAMEBUFFER,me);for(let e=0;e<c;e++)ee?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,n.__webglTexture,i),te?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,r.__webglTexture,a),i===0?te?k.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):k.copyTexSubImage2D(v,a,f,p,l,u,o,s):k.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,k.COLOR_BUFFER_BIT,k.NEAREST);A.bindFramebuffer(k.READ_FRAMEBUFFER,null),A.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else te?e.isDataTexture||e.isData3DTexture?k.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?k.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):k.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):k.texSubImage2D(k.TEXTURE_2D,a,f,p,o,s,g,_,h);A.pixelStorei(k.UNPACK_ROW_LENGTH,y),A.pixelStorei(k.UNPACK_IMAGE_HEIGHT,b),A.pixelStorei(k.UNPACK_SKIP_PIXELS,x),A.pixelStorei(k.UNPACK_SKIP_ROWS,S),A.pixelStorei(k.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&k.generateMipmap(v),A.unbindTexture()},this.initRenderTarget=function(e){xt.get(e).__webglFramebuffer===void 0&&St.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?St.setTextureCube(e,0):e.isData3DTexture?St.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?St.setTexture2DArray(e,0):St.setTexture2D(e,0),A.unbindTexture()},this.resetState=function(){he=0,ge=0,_e=null,A.reset(),_n.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tr._getDrawingBufferColorSpace(e),t.unpackColorSpace=tr._getUnpackColorSpace()}},S0=class extends na{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new Ec;e.deleteAttribute(`uv`);let t=new gd({side:1}),n=new gd,r=new np(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new rc(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new mc(e,n,6),o=new yi;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new rc(e,C0(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new rc(e,C0(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new rc(e,C0(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new rc(e,C0(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new rc(e,C0(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new rc(e,C0(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function C0(e){return new _d({color:0,emissive:0xffffff,emissiveIntensity:e})}var w0=new M;function T0(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;w0.copy(t),w0[r]=0,w0.normalize();let l=.5*o/(o+s),u=1-w0.angleTo(e)/c;return Math.sign(w0[n])===1?u*l:s/(o+s)+l+l*(1-u)}var E0=class e extends Ec{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new M,c=new M,l=new M(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new M,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=T0(m,c,`z`,`y`,i,n),f[a+1]=1-T0(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-T0(m,c,`z`,`y`,i,n),f[a+1]=1-T0(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-T0(m,c,`x`,`z`,i,e),f[a+1]=T0(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-T0(m,c,`x`,`z`,i,e),f[a+1]=1-T0(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-T0(m,c,`x`,`y`,i,e),f[a+1]=1-T0(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=T0(m,c,`x`,`y`,i,e),f[a+1]=1-T0(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},ev=new Map,tv=new Map,nv=(e,t,n)=>(e.has(t)||e.set(t,n()),e.get(t)),rv=(e,{rough:t=.72,metal:n=0,glow:r=0,opacity:i=1,flat:a=!1,unlit:o=!1})=>new gd({color:o?`#000`:e,roughness:t,metalness:n,flatShading:a,emissive:r?e:`#000`,emissiveIntensity:r,transparent:i<1,opacity:i,depthWrite:i===1}),iv=(e,t={})=>t.own?rv(e,t):nv(tv,[e,t.rough,t.metal,t.glow,t.opacity,t.flat,t.unlit].join(),()=>rv(e,t));function av(e,t,n,r,i,a,o={}){let s=new rc(t,o.mat||iv(a,o));return s.position.set(n,r,i),o.rot&&s.rotation.set(...o.rot),o.s&&s.scale.set(...o.s),s.castShadow=o.shadow!==!1&&!(o.opacity<1),s.receiveShadow=!0,e.add(s),s}var P=(e,t,n,r,i,a,o,s,c={})=>{let l=Math.min(c.r??.05,Math.min(t,n,r)*.49);return av(e,nv(ev,`b${t},${n},${r},${l}`,()=>new E0(t,n,r,3,l)),i,a+n/2,o,s,c)},F=(e,t,n,r,i,a,o,s,c={})=>av(e,nv(ev,`c${t},${n},${r},${c.seg}`,()=>new tl(t,n,r,c.seg||28)),i,a+r/2,o,s,c),I=(e,t,n,r,i,a,o={})=>av(e,nv(ev,`s${t>.12}${!!o.half}`,()=>new ad(1,t>.12?28:14,t>.12?20:10,0,Math.PI*2,0,o.half?Math.PI/2:Math.PI)),n,r,i,a,{...o,s:(o.s||[1,1,1]).map(e=>e*t)}),L=(e,t,n,r,i,a,o,s={})=>av(e,nv(ev,`t${t},${n},${s.arc}`,()=>new od(t,n,10,32,s.arc||Math.PI*2)),r,i,a,o,s),R=(e,t,n,r,i,a,o,s={})=>av(e,nv(ev,`p${t},${n}`,()=>new el(t,n,6,18)),r,i,a,o,s),ov=(e,t,n,r,i,a,o={})=>av(e,nv(ev,`l${t}`,()=>new nd(t.map(e=>new j(...e)),32)),n,r,i,a,{...o,mat:o.mat||nv(tv,`ds${a}${o.rough}${o.metal}`,()=>{let e=rv(a,o);return e.side=2,e})}),sv=(e,t,n,r,i,a,o={})=>av(e,nv(ev,`sh${t}`,()=>new id(new Tl(t.map(e=>new j(...e))))),n,r,i,a,{...o,mat:nv(tv,`sh${a}${o.rough}`,()=>{let e=rv(a,o);return e.side=2,e})}),z=(e,t=0,n=0,r=0)=>{let i=new bi;return i.position.set(t,n,r),e.add(i),i},B={cab:`#5d958f`,cabD:`#467872`,top:`#fbf4e8`,wood:`#c98f56`,woodD:`#94613a`,woodL:`#e8c18c`,brass:`#d9a441`,steel:`#ccd4d8`,dark:`#3a3840`,red:`#d4453f`,redD:`#ad322f`,cream:`#fbf1dc`,white:`#fffdf8`,green:`#3f7d55`,greenD:`#2f6446`,pink:`#f4a9b0`,choc:`#6b4029`,dough:`#f3d9a8`,cookie:`#cf8d4a`,blue:`#7fb0cf`,yolk:`#f7bf47`,honey:`#eda62f`},V={metal:.65,rough:.32},H={metal:.6,rough:.35},cv=(e,t,n=0)=>{for(let r=0;r<e;r++)t(r/e*Math.PI*2+n,r)};function U(e,t,n,r,i,a,o,{ink:s=`#3b2a1c`,paper:c=null,font:l=`Georgia, serif`,rot:u,weight:d=`bold`}={}){let f=nv(tv,[`label`,t,n,r,s,c,l,d].join(),()=>{let e=new gd({roughness:.9,transparent:!c,color:c||`#fff`});if(typeof document>`u`)return e;let i=document.createElement(`canvas`);i.width=Math.ceil(n*220),i.height=Math.ceil(r*220);let a=i.getContext(`2d`),o=t.split(`
`);c&&(a.fillStyle=c,a.fillRect(0,0,i.width,i.height));let u=i.height/o.length*.8;return a.font=`${d} ${u}px ${l}`,u*=Math.min(1,i.width*.92/Math.max(...o.map(e=>a.measureText(e).width))),a.font=`${d} ${u}px ${l}`,a.fillStyle=s,a.textAlign=`center`,a.textBaseline=`middle`,o.forEach((e,t)=>a.fillText(e,i.width/2,i.height*(t+.5)/o.length)),e.map=new Sc(i),e.map.colorSpace=yt,e.map.anisotropy=8,e.color.set(`#fff`),e});return av(e,nv(ev,`pl${n},${r}`,()=>new rd(n,r)),i,a,o,`#fff`,{mat:f,rot:u,shadow:!1})}var lv=(e,t,n)=>{let r=t-(e.lt??t);return e.lt=t,e.c=(e.c||0)+r*n,e.c},uv=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},dv=(e,t,n,r,i=.05,a=`#ffb84d`)=>I(e,i,t,n,r,a,{glow:1,unlit:!0,rough:1,s:[1,1.9,1],shadow:!1}),fv=(e,t,n,r=0)=>{e.scale.y=t*1.9*(1+Math.sin(n*11+r*2.3)*.13)};function pv(e,t,n=0,r=0,i=0,a=B.choc){F(e,.12,.105,.24,n,r,i,t,{rough:.35}),F(e,.1,.1,.012,n,r+.235,i,a),L(e,.07,.022,n+.14,r+.12,i,t,{rough:.35})}var{PI:mv,sin:hv,cos:gv}=Math,_v={alive:!0,wave:!0,act:[`Wave`,`Stop waving`],tick:(e,t,n)=>{let r=t+e.seed;e.body.scale.y=1+hv(r*1.8)*.012,e.head.rotation.z=hv(r*.7)*.05+n*hv(r*5)*.07,e.head.rotation.y=hv(r*.43)*.16*(1-n),e.armR.rotation.x=e.rest[0]*(1-n),e.armR.rotation.z=e.rest[1]*(1-n)+n*(2.45+hv(r*8)*.25)}},vv={gryffindor:[`#a02c2c`,`#e2ab3c`],slytherin:[`#2d6b4b`,`#c5ccd0`],ravenclaw:[`#2d4f8c`,`#b9854b`],hufflepuff:[`#e6b52f`,`#3b3533`]},yv=`#f3c9a2`,bv=`#2b2430`,xv=`#35323c`;function Sv(e,t,n,r,i={}){let a=z(e,t,n,r),o=i.skin||yv,s=i.hair||`#4a3225`;if(I(a,.42,0,0,0,o,{s:[1.05,1,.98],rough:.85}),[-1,1].forEach(e=>{i.asleep?P(a,.1,.018,.02,e*.15,0,.392,bv,{r:.008}):I(a,.046,e*.15,.01,.385,bv,{s:[1,1.25,.6],rough:.2}),P(a,.12,.022,.03,e*.155,.105,.375,i.brow||s,{r:.01,rot:[0,0,e*(i.stern?.28:-.12)]}),I(a,.06,e*.25,-.11,.325,B.pink,{s:[1,.7,.4]}),I(a,.075,e*.43,-.03,0,o,{s:[.5,1,.8]}),i.freckles&&[[.19,-.07],[.24,-.05],[.215,-.1]].forEach(([t,n])=>I(a,.011,e*t,n,.372,`#c27f4c`)),i.glasses&&L(a,.1,.015,e*.15,.01,.415,i.glasses,{s:[1,i.halfMoon?.65:1,1]})}),i.glasses&&P(a,.08,.016,.016,0,.015,.43,i.glasses,{r:.006}),I(a,i.nose||.045,0,-.07,.415,o),i.stern?P(a,.13,.02,.02,0,-.19,.37,bv,{r:.008}):L(a,.055,.012,0,-.165,.383,bv,{arc:mv,rot:[0,0,mv]}),s!==`none`){I(a,.44,0,.075,-.07,s,{s:[1.06,1,1],rough:.95});let e=i.style;e===`messy`&&cv(9,(e,t)=>F(a,.005,.11,.24,gv(e)*.25,.3+t%2*.05,hv(e)*.22-.02,s,{seg:8,rot:[hv(e)*.9,0,-gv(e)*.9],rough:.95})),e===`bushy`&&(cv(11,(e,t)=>{hv(e)<.5&&I(a,.2,gv(e)*.4,-.08-t%3*.1,hv(e)*.32-.1,s,{rough:1})}),cv(6,e=>I(a,.17,gv(e)*.27,.32,hv(e)*.22-.08,s,{rough:1}))),e===`long`&&(R(a,.3,.42,0,-.27,-.2,s,{s:[1.25,1,.55],rough:.95}),[-1,1].forEach(e=>R(a,.09,.42,e*.39,-.2,.02,s,{rough:.95}))),e===`bun`&&I(a,.17,0,.45,-.22,s,{rough:.95}),e===`curls`&&cv(12,(e,t)=>{hv(e)<.75&&I(a,.13,gv(e)*.42,.02+t%2*.12,hv(e)*.38-.03,s,{rough:1})}),e===`fringe`&&[-.2,-.07,.07,.2].forEach((e,t)=>I(a,.12,e,.24-t%2*.02,.3,s,{s:[1,.8,.6],rough:.95})),e===`slick`&&P(a,.5,.05,.4,0,.42,.02,s,{r:.02,rot:[.25,0,0]})}if(i.beard&&(R(a,.21,i.beard,0,-.22-i.beard/2,.27,i.beardC||s,{s:[1,1,.6],rough:1}),[-1,1].forEach(e=>R(a,.05,.13,e*.09,-.14,.4,i.beardC||s,{rot:[0,0,e*1.2],rough:1}))),i.scar&&[[.04,.27,.6],[.055,.235,-.5],[.04,.2,.6]].forEach(([e,t,n])=>P(a,.016,.05,.02,e,t,.4-(t-.2)*.6,`#b8473d`,{r:.006,rot:[0,0,n]})),i.hat){let e=z(a,0,.27,-.05);e.rotation.set(-.12,0,.06),F(e,.62,.62,.04,0,0,0,i.hat,{rough:1}),F(e,.17,.38,.38,0,.03,0,i.hat,{rough:1}),F(e,.015,.175,.36,.05,.38,0,i.hat,{rough:1,rot:[0,0,-.28]}),F(e,.375,.385,.08,0,.04,0,i.band||B.brass),i.patch&&(P(e,.14,.13,.02,.12,.17,.3,`#b98d5a`,{r:.008,rot:[-.45,.3,.2]}),I(e,.06,-.3,.08,.32,B.green,{s:[1.6,.6,1]}))}return i.muffs&&(L(a,.47,.03,0,.02,-.02,B.dark,{arc:mv}),[-1,1].forEach(e=>I(a,.17,e*.47,0,-.02,i.muffs,{s:[.65,1,1],rough:1}))),a}function W(e,t,n={}){let r=z(e);r.scale.setScalar(n.s||1);let i=n.robe||xv,a=n.skin||yv;[-1,1].forEach(e=>I(r,.13,e*.15,.08,.1,`#4a3124`,{s:[1,.65,1.5]}));let o=z(r),s=n.wide||1;if(F(o,.21*s,.44*s,.95,0,.1,0,i,{rough:.95}),I(o,.215*s,0,1.05,0,i,{s:[1.15,.6,1],rough:.95}),n.front&&(F(o,.16*s,.31*s,.93,0,.12,.085*s,n.front,{rough:.95}),n.tie&&(P(o,.085,.4,.03,0,.66,.29,n.tie[0],{r:.012,rot:[-.18,0,0]}),[.72,.86].forEach(e=>P(o,.088,.04,.032,0,e,.305-(e-.72)*.17,n.tie[1],{r:.01,rot:[-.18,0,.35]})))),n.letter&&n.letter(o),n.apron&&(P(o,.46*s,.62,.06,0,.2,.37*s,n.apron,{r:.025,rough:1,rot:[-.24,0,0]}),L(o,.29*s,.03,0,.78,0,n.apron,{rot:[mv/2,0,0]})),n.scarf){L(o,.21,.08,0,1.12,.02,n.scarf[0],{rot:[mv/2,0,0],rough:1});for(let e=0;e<4;e++)P(o,.15,.13,.07,.15,.93-e*.12,.27+e*.022,n.scarf[e%2],{r:.02,rough:1,rot:[-.18,0,0]})}let c=e=>{let t=z(o,e*.24*s,1.02,.02);return F(t,.08,.125,.46,0,-.5,0,n.sleeve||i,{rough:.95}),I(t,.085,0,0,0,n.sleeve||i,{rough:.95}),I(t,.095,0,-.55,0,n.gloves||a),t.rotation.set(-.45,0,e*.36),t},l=c(-1),u=c(1),d=Sv(o,0,1.52,.02,n);return Object.assign(t,{b:r,body:o,head:d,armL:l,armR:u,rest:[u.rotation.x,u.rotation.z]}),t}var Cv=(e,t=`#6b4327`)=>F(e,.01,.022,.42,0,-.62,.3,t,{rot:[1.35,0,0]}),wv=vv.gryffindor,Tv={harry:{hair:`#2a2327`,style:`messy`,glasses:`#2a2327`,scar:!0,front:`#8f8a88`,tie:wv},ron:{hair:`#d8692d`,style:`fringe`,freckles:!0,front:`#8f8a88`,tie:wv},hermione:{hair:`#8a5a35`,style:`bushy`,front:`#8f8a88`,tie:wv},neville:{hair:`#5b3c26`,style:`fringe`,wide:1.12,front:`#8f8a88`,tie:wv},draco:{hair:`#f0e2b4`,style:`slick`,brow:`#c9b482`,stern:!0,front:`#8f8a88`,tie:vv.slytherin}},Ev={cat:`people`,kind:`floor`,size:[1.25,2.15,1.25],..._v},ey={...Ev,size:[1.5,3,1.5]};function ty(e,t,n=`#f7f4ee`,r=`#d9d2c4`){let i=z(e);t.owl=i,I(i,.24,0,.27,0,n,{s:[.95,1.15,.9],rough:1}),I(i,.2,0,.26,.07,r,{s:[.85,1,.8],rough:1});let a=z(i,0,.59,.02);t.oh=a,I(a,.2,0,0,0,n,{s:[1.1,.95,1],rough:1}),[-1,1].forEach(e=>{I(a,.085,e*.085,.02,.145,`#ffffff`,{s:[1,1,.5]}),I(a,.058,e*.085,.02,.18,B.honey,{s:[1,1,.5]}),I(a,.032,e*.085,.02,.205,bv,{s:[1,1,.5]})}),F(a,.032,.002,.08,0,-.08,.2,B.dark,{seg:8,rot:[-.3,0,0]}),t.wg=[-1,1].map(e=>{let t=z(i,e*.2,.42,0);return I(t,.2,e*.02,-.15,-.02,n,{s:[.35,1.05,.75],rough:1}),t}),[-1,1].forEach(e=>I(i,.045,e*.08,.03,.08,B.honey,{s:[1,.6,1.5]}))}function ny(e,t,n){let r=t+e.seed;e.oh.rotation.y=Math.max(-1,Math.min(1,hv(r*.6)*2))*.7*(1-n),e.wg.forEach((e,r)=>{e.rotation.z=(r?1:-1)*n*(1.2+hv(t*14)*.6)})}function ry(e,t,n,r,i,a=1){let[o,s]=vv[t],c=z(e,n,r,i);c.scale.set(a,a,a*.5);let l=(e,t,n)=>{F(c,e,e,.1,0,.08,n,t,{rot:[mv/2,0,0]}),P(c,e*2,e*.8,.1,0,.13,n,t,{r:.03}),P(c,e*1.32,e*1.32,.1,0,-.14-e*.62,n,t,{r:.04,rot:[0,0,mv/4]})};l(.42,s,0),l(.36,o,.04);let u=z(c,0,.05,.13);return t===`gryffindor`&&(cv(9,e=>I(u,.09,gv(e)*.15,hv(e)*.15,0,s)),I(u,.15,0,0,.03,`#f3cf7a`),[-1,1].forEach(e=>I(u,.022,e*.055,.03,.17,bv)),I(u,.035,0,-.04,.17,`#7a3b1c`)),t===`slytherin`&&(L(u,.1,.038,0,.1,0,s,{arc:mv*1.5,rot:[0,0,0]}),L(u,.1,.038,0,-.1,0,s,{arc:mv*1.5,rot:[0,0,mv]}),I(u,.06,.13,.08,.04,s,{s:[1.4,.9,1]}),I(u,.014,.16,.1,.1,bv)),t===`ravenclaw`&&(I(u,.09,0,-.02,0,s,{s:[.8,1.6,1]}),I(u,.06,0,.16,.02,s),[-1,1].forEach(e=>[0,1,2].forEach(t=>R(u,.03,.18,e*(.12+t*.05),.08-t*.05,0,s,{rot:[0,0,e*(-.7-t*.25)]})))),t===`hufflepuff`&&(I(u,.17,0,-.01,0,s,{s:[.95,1.1,1]}),P(u,.07,.32,.06,0,-.14,.14,`#ffffff`,{r:.025}),[-1,1].forEach(e=>{I(u,.06,e*.13,.15,0,s),I(u,.02,e*.075,.04,.165,`#fff`)}),I(u,.035,0,-.13,.19,bv)),c}var{PI:iy,sin:ay,cos:oy,abs:sy}=Math,cy=`#c4693f`,ly=`#4e3626`,uy=`#5f9a4c`,dy=`#7db35c`,fy=`#c49a68`,py=`#9c7446`,my=(e,t,n,r=0,i=0,a=cy,o=0)=>{F(e,t*.93,t*.68,n*.85,r,o,i,a,{rough:.95}),F(e,t,t*.97,n*.22,r,o+n*.78,i,a,{rough:.95}),F(e,t*.86,t*.86,.02,r,o+n*.985,i,ly,{rough:1})},hy=(e,t,n,r,i,a,o,s,c)=>{let l=z(e,r,i,a);l.rotation.set(0,o,0);let u=z(l);return u.rotation.z=-s,I(u,1,0,t/2,0,c,{s:[n*.25,t/2,n/2],rough:.85}),u};function gy(e,t,n){let r=t.m=z(e),i=t.root=z(r);I(i,.17,0,-.2,0,fy,{s:[1,1.05,.95],rough:1}),I(i,.15,0,-.42,0,fy,{s:[1,1.15,.9],rough:1}),[-1,1].forEach(e=>{I(i,.028,e*.065,-.17,.15,n?py:`#2b2430`,{s:n?[1.4,.35,.6]:[1,1.1,.7]}),P(i,.09,.022,.03,e*.068,-.125,.15,py,{r:.01,rot:[0,0,e*.4]}),R(i,.035,.14,e*.07,-.61,0,fy,{rot:[0,0,e*.2],rough:1})}),t.arms=[-1,1].map(e=>{let t=z(i,e*.12,-.36,.02);return R(t,.035,.16,e*.09,.02,0,fy,{rot:[0,0,-e*1.2],rough:1}),I(t,.045,e*.19,.05,0,fy),t}),t.mouth=I(i,.05,0,-.26,.145,`#5e2a26`,{s:[1,.3,.6]}),t.lv=[],cv(6,(e,n)=>t.lv.push(hy(r,.34+n%2*.1,.16,0,-.05,0,e,.75,n%2?uy:dy))),hy(r,.42,.14,0,-.05,0,0,.1,dy)}var _y=(e,t,n,r)=>{for(let i=0;i<t;i++){let[a,o,s,c]=n(i/(t-1),i);I(e,c,a,o,s,r,{rough:.8})}},vy=(e,t,n,r,i,a,o=B.yolk)=>{cv(5,o=>I(e,i*.55,t+oy(o)*i*.6,n,r+ay(o)*i*.6,a,{s:[1,.4,1]})),I(e,i*.38,t,n+i*.12,r,o)},yy={id:`greenhouse`,name:`Mandrake lesson`,height:5.5,day:`#c5dcb8`,night:`#1c3330`,done:`Class is ready. Earmuffs on!`,cats:[[`plants`,`Plants`],[`potting`,`Potting bench`],[`people`,`Class`],[`walls`,`On the wall`]],catalog:[{id:`g_mandrake`,name:`Mandrake`,cat:`plants`,kind:`small`,size:[.8,.95,.8],count:5,act:[`Pull up!`,`Replant`],shriek:!0,build(e,t){my(e,.3,.5),gy(z(e,0,.5,0),t)},tick(e,t,n){e.m.position.y=n*.72,e.root.scale.y=.68+.32*n,e.m.rotation.z=n*ay(t*17+e.seed)*.13,e.m.rotation.y=n*ay(t*6)*.35,e.arms.forEach((e,r)=>{e.rotation.z=n*ay(t*20+r*2)*.8}),e.mouth.scale.y=.05*(.3+n*(1.1+.4*ay(t*26))),e.lv.forEach((n,r)=>{n.rotation.z=-.75+ay(t*1.5+r+e.seed)*.05})}},{id:`g_asleep`,name:`Tucked-in mandrake`,cat:`plants`,kind:`small`,size:[.95,1.2,.95],build(e,t){my(e,.42,.55,0,0,`#8d6a9f`),gy(z(e,0,.86,0),t,!0),L(e,.17,.075,0,.56,0,B.red,{rot:[iy/2,0,0],rough:1}),P(e,.13,.26,.05,.12,.36,.41,B.red,{r:.02,rough:1})},tick(e,t){e.m.rotation.z=ay(t*.9)*.05,e.m.position.y=ay(t*1.8)*.012}},{id:`g_tentacula`,name:`Venomous Tentacula`,cat:`plants`,kind:`floor`,size:[2.25,3,2.25],act:[`Provoke`,`Calm down`],build(e,t){my(e,.55,.7,0,0,`#7f8a86`),I(e,.36,0,.95,0,`#7c3f58`,{s:[1,1.2,1],rough:.7}),t.arms=[],cv(7,(n,r)=>{let i=[],a=z(e,oy(n)*.2,1.05,ay(n)*.2);a.rotation.y=-n;for(let e=0;e<7;e++){let t=.105-e*.011;R(a,t,.2,0,.13,0,e%2?`#5f8f4a`:`#4d7c40`),e%2&&F(a,0,.025,.09,t,.12,0,B.red,{seg:6,rot:[0,0,-1.4]}),i.push(a),a=z(a,0,.27,0)}I(a,.075,0,.02,0,B.redD,{s:[1,1.4,1]}),t.arms.push([i,r])});let n=z(e,0,1.35,0);t.h=n,I(n,.3,0,.18,0,`#a5405a`,{s:[1,.9,1]}),[-1,1].forEach(e=>I(n,.03,e*.1,.27,.26,B.yolk));for(let e=0;e<5;e++)F(n,.03,0,.1,-.14+e*.07,.06,.27-sy(e-2)*.02,B.white,{seg:6})},tick(e,t,n){let r=lv(e,t,1+n*4);e.arms.forEach(([e,t])=>e.forEach((e,i)=>{e.rotation.z=(i?-.07:-.2)+ay(r*1.1+t*1.7+i*.55)*(.1+n*.1)+(i>3?.2:0)})),e.h.rotation.x=n*ay(r*3)*.12}},{id:`g_snare`,name:`Devil's Snare`,cat:`plants`,kind:`floor`,size:[2,1.25,2],act:[`Cast Lumos`,`Nox`],light:{y:1.6,z:0,color:`#eaf6ff`,power:7},build(e,t){t.n=z(e),I(t.n,.45,0,.16,0,`#2f4a35`,{s:[1.2,.5,1.2]}),cv(9,(e,n)=>_y(t.n,16,t=>{let r=t*.84,i=e+ay(t*5+n)*.45;return[oy(i)*r,.1+ay(t*iy)*(.45+n%3*.22),ay(i)*r,.095-t*.045]},n%2?`#3f6246`:`#34523c`)),t.l=I(e,.07,0,1.1,0,`#eef9ff`,{own:!0,glow:1.5,shadow:!1})},tick(e,t,n){e.n.scale.set(1-n*.42,1-n*.45+ay(t*1.3)*.03,1-n*.42),e.n.rotation.y=ay(t*.5)*.06,e.l.visible=n>.05,e.l.scale.setScalar(.07*n+.001)}},{id:`g_umbrella`,name:`Umbrella flowers`,cat:`plants`,kind:`floor`,size:[2,3.25,2],build(e,t){my(e,.5,.6),t.f=[[0,0,2.5,.78,`#8c6bb8`],[-.45,.35,1.75,.5,`#d987a5`],[.42,.42,1.4,.45,`#8c6bb8`]].map(([t,n,r,i,a])=>{let o=z(e,t*.3,.55,n*.3);return o.rotation.set(n*.35,0,-t*.35),F(o,.035,.05,r,0,0,0,uy),ov(o,[[.02,.5],[.45,.36],[.82,.12],[1,-.08],[.93,-.05]].map(([e,t])=>[e*i,t*i]),0,r-.12,0,a),cv(8,e=>I(o,i*.1,oy(e)*i,r-.12-i*.07,ay(e)*i,B.yolk)),o}),cv(5,(t,n)=>hy(e,.6,.3,0,.55,0,t,.95,n%2?uy:dy))},tick(e,t){e.f.forEach((e,n)=>{e.rotation.y=ay(t*.7+n)*.12})}},{id:`g_palm`,name:`Potted fern`,cat:`plants`,kind:`floor`,size:[1.5,2,1.5],count:2,build(e){my(e,.42,.65,0,0,`#c98a5a`),cv(14,(t,n)=>_y(e,9,e=>[oy(t)*e*.66,.65+(.95+n%3*.2)*ay(e*2.1),ay(t)*e*.66,.085-e*.045],n%2?uy:dy))}},{id:`g_puff`,name:`Puffapods`,cat:`plants`,kind:`small`,size:[.8,.65,.65],build(e){my(e,.27,.3),[[-.17,.42,.05],[.15,.4,.1],[0,.5,-.1],[.02,.36,.2]].forEach(([t,n,r],i)=>{I(e,.13,t,n,r,i%2?`#e88fb0`:`#f2abc4`,{s:[1,.85,1],rough:.4}),I(e,.03,t,n+.1,r,uy)}),[-1,1].forEach(t=>vy(e,t*.29,.03,.18,.07,`#f6c2d6`))}},{id:`g_bubo`,name:`Bubotuber`,cat:`plants`,kind:`small`,size:[.7,.8,.6],build(e){my(e,.27,.28,0,0,`#8a7f73`),[[-.1,.42,.13],[.1,.34,.12],[0,.26,.11]].forEach(([t,n,r],i)=>{R(e,r,n*.7,t,.26+n/2,i===2?.13:0,`#3d4a36`,{rot:[0,0,-t*1.2]});for(let a=0;a<6;a++)I(e,.032,t+oy(a*2.4)*r*.9,.3+a*n*.13,(i===2?.13:0)+sy(ay(a*2.4))*r*.9,`#c7cf5b`,{rough:.25})})}},{id:`g_mimbulus`,name:`Mimbulus mimbletonia`,cat:`plants`,kind:`small`,size:[.65,.75,.65],act:[`Poke`,`Leave alone`],build(e,t){my(e,.25,.28,0,0,`#5b7fa3`),t.n=z(e,0,.28,0),I(t.n,.21,0,.17,0,`#7d8a78`,{s:[1,1.05,1]});for(let e=0;e<18;e++){let n=1-e/18*1.4,r=Math.sqrt(1-n*n)*.2,i=e*2.4;I(t.n,.045,oy(i)*r,.17+n*.21,ay(i)*r,e%3?`#96a48c`:`#a98aa8`)}},tick(e,t,n){let r=1+ay(t*(2+n*14))*(.02+n*.05);e.n.scale.set(r,2-r,r)}},{id:`g_toad`,name:`Leaping toadstools`,cat:`plants`,kind:`small`,size:[.85,.5,.6],act:[`Leap`,`Settle`],build(e,t){P(e,.8,.1,.55,0,0,0,ly,{r:.05,rough:1}),t.f=[[-.24,.05,1],[.05,-.08,1.25],[.27,.1,.85]].map(([t,n,r])=>{let i=z(e,t,.09,n);return i.scale.setScalar(r),F(i,.045,.06,.15,0,0,0,B.cream),I(i,.12,0,.16,0,B.red,{s:[1,.65,1]}),cv(5,e=>I(i,.02,oy(e)*.075,.215,ay(e)*.075,B.white)),i})},tick(e,t,n){e.f.forEach((e,r)=>{e.position.y=.09+n*sy(ay(t*5+r*1.3))*.3})}},{id:`g_bench`,name:`Potting bench`,cat:`potting`,kind:`floor`,size:[4,1.5,1.5],count:2,surfaces:[[0,0,4,1.5,1.5]],build(e){[-1,0,1].forEach((t,n)=>P(e,4,.12,.48,0,1.38,t*.505,[`#a8825a`,`#b58e64`,`#9f7a53`][n],{r:.03,rough:.95})),[-1,1].forEach(t=>[-1,1].forEach(n=>P(e,.17,1.38,.17,t*1.75,0,n*.58,`#7d5c3b`,{r:.03}))),P(e,3.5,.08,1.15,0,.38,0,`#8d6a46`,{r:.02}),my(e,.27,.42,-1.2,.1,cy,.46),my(e,.22,.36,-.65,0,`#a9583a`,.46),P(e,.75,.42,.65,.75,.46,0,`#c9ab7e`,{r:.12,rough:1})}},{id:`g_stand`,name:`Plant stand`,cat:`potting`,kind:`floor`,hugsWall:!0,size:[2.25,2.25,2],surfaces:[[0,.665,2.25,.67,.75,1.4],[0,0,2.25,.67,1.5,1.4],[0,-.665,2.25,.67,2.25]],build(e){[[.665,.75],[0,1.5],[-.665,2.25]].forEach(([t,n])=>{P(e,2.25,.09,.66,0,n-.09,t,`#dfe6d3`,{r:.02}),[-1,1].forEach(r=>P(e,.07,n-.08,.07,r*1.02,0,t,`#8ba08a`,{r:.02}))}),[-1,1].forEach(t=>P(e,.06,.06,1.85,t*1.02,.25,0,`#8ba08a`,{r:.02}))}},{id:`g_pots`,name:`Stack of pots`,cat:`potting`,kind:`small`,size:[1.15,.95,.65],count:2,build(e){[0,1,2,3].forEach(t=>my(e,.27,.42,-.26,0,t%2?`#b75f39`:cy,t*.13)),my(e,.24,.36,.28,.02,`#a9583a`),my(e,.21,.32,.28,.02,cy,.2)}},{id:`g_seed`,name:`Seedling tray`,cat:`potting`,kind:`small`,size:[1.25,.4,.65],count:2,build(e){P(e,1.2,.14,.6,0,0,0,`#8d6a46`,{r:.03}),P(e,1.1,.03,.5,0,.125,0,ly,{r:.01,rough:1});for(let t=0;t<12;t++){let n=-.44+t%6*.176,r=t<6?-.13:.13;[-1,1].forEach(i=>hy(e,.17,.08,n,.14,r,i>0?.4:iy+.4,.5,t%3?dy:uy))}}},{id:`g_can`,name:`Watering can`,cat:`potting`,kind:`small`,size:[1,.85,.55],act:[`Pour`,`Stop`],build(e,t){let n=z(e,-.15,0,0),r=z(n);t.n=r,F(r,.22,.24,.42,-.1,0,0,`#7fa7a3`,{...V,rough:.5}),F(r,.035,.05,.5,.26,.12,0,`#7fa7a3`,{...V,rot:[0,0,-.75]}),F(r,.09,.035,.08,.42,.49,0,B.brass,{...H,rot:[0,0,-.75]}),L(r,.2,.025,-.1,.45,0,`#7fa7a3`,{arc:iy,...V}),t.d=Array.from({length:9},(e,t)=>I(n,.022,.5,.3,0,`#a9dcf0`,{rough:.1}))},tick(e,t,n){e.n.rotation.z=-n*.5,e.n.position.y=n*.28,e.d.forEach((e,r)=>{let i=(t*1.6+r/9)%1;e.visible=n>.5,e.position.set(.5+i*.14,.42*(1-i*i),(r%3-1)*.05)})}},{id:`g_muffs`,name:`Box of earmuffs`,cat:`potting`,kind:`small`,size:[1.1,.65,.75],build(e){P(e,1.05,.06,.7,0,0,0,`#a8825a`,{r:.02}),[-1,1].forEach(t=>{P(e,1.05,.36,.05,0,0,t*.33,`#b58e64`,{r:.02}),P(e,.05,.36,.7,t*.5,0,0,`#a8825a`,{r:.02})}),[[`#f2abc4`,-.3,0],[B.brass,.02,.6],[`#8c6bb8`,.32,.2]].forEach(([t,n,r])=>{let i=z(e,n,.35,0);i.rotation.y=r,L(i,.17,.018,0,0,0,B.dark,{arc:iy}),[-1,1].forEach(e=>I(i,.12,e*.17,-.02,0,t,{s:[.7,1,1],rough:1}))})}},{id:`g_tools`,name:`Trowels & twine`,cat:`potting`,kind:`small`,size:[.95,.2,.65],build(e){[[-.2,B.red],[.02,B.green]].forEach(([t,n],r)=>{R(e,.035,.18,t,.05,.18,n,{rot:[iy/2,0,0]}),F(e,.012,.012,.14,t,-.02,0,B.steel,{...V,rot:[iy/2,0,0]}),r?[-1,0,1].forEach(n=>P(e,.018,.02,.17,t+n*.04,.04,-.15,B.steel,{...V,r:.006})):I(e,.09,t,.05,-.14,B.steel,{...V,s:[.75,.3,1.2]})}),F(e,.1,.1,.15,.32,0,0,`#d9b98a`,{rough:1}),[.03,.075,.12].forEach(t=>L(e,.1,.014,.32,t,0,`#c4a06c`,{rot:[iy/2,0,0]}))}},{id:`g_compost`,name:`Dragon dung compost`,cat:`potting`,kind:`floor`,size:[1.5,1.25,1],build(e){P(e,.85,.95,.6,-.27,0,-.05,`#c9ab7e`,{r:.16,rough:1}),I(e,.3,-.27,.95,-.05,ly,{s:[1.05,.45,.7],rough:1}),P(e,.7,.4,.6,.35,0,.15,`#bd9d70`,{r:.14,rough:1}),U(e,`DRAGON
DUNG
COMPOST`,.6,.5,-.27,.48,.258,{ink:`#7c2f22`}),I(e,.1,.15,.06,.42,ly,{s:[1.5,.6,1]})}},{id:`g_barrow`,name:`Wheelbarrow`,cat:`potting`,kind:`floor`,size:[1.25,1.25,2.5],build(e){F(e,.25,.25,.1,0,.2,.92,B.dark,{rot:[0,0,iy/2],s:[1,1,1]}).position.set(0,.27,.92),P(e,1,.1,1.3,0,.42,.15,`#8d6a46`,{r:.03}),[-1,1].forEach(t=>{P(e,.07,.42,1.35,t*.52,.47,.15,`#a8825a`,{r:.02,rot:[0,0,-t*.14]}),P(e,.07,.07,2.2,t*.42,.4,-.1,`#7d5c3b`,{r:.02,rot:[.1,0,0]}),P(e,.07,.45,.07,t*.42,0,-.45,`#7d5c3b`,{r:.02})}),[.8,-.5].forEach(t=>P(e,1.02,.4,.07,0,.47,t,`#a8825a`,{r:.02})),I(e,.5,0,.72,.15,ly,{s:[.95,.45,1.15],rough:1}),[[-.2,.1],[.2,.35],[.05,-.2]].forEach(([t,n],r)=>{cv(5,i=>hy(e,.28,.12,t,.85,n,i+r,.7,r%2?uy:dy))})}},{id:`g_barrel`,name:`Water barrel`,cat:`potting`,kind:`floor`,size:[1,1.25,1],build(e){ov(e,[[0,0],[.38,0],[.47,.45],[.47,.75],[.4,1.18],[.35,1.18]],0,0,0,`#9b7146`,{rough:.9}),[.25,.92].forEach(t=>L(e,.445,.025,0,t,0,B.dark,{...V,rot:[iy/2,0,0]})),F(e,.4,.4,.02,0,1.08,0,`#7fb8cc`,{rough:.05}),[[.1,.05],[-.15,-.12]].forEach(([t,n])=>I(e,.1,t,1.105,n,dy,{s:[1,.12,1]})),vy(e,.12,1.13,.05,.08,`#f6c2d6`)}},{id:`g_book`,name:`Herbology textbook`,cat:`potting`,kind:`small`,size:[.8,.4,.65],count:2,build(e){P(e,.68,.12,.5,0,0,0,B.greenD,{r:.03}),P(e,.64,.09,.47,.03,.015,.02,B.cream,{r:.01}),P(e,.6,.11,.46,.02,.13,-.02,`#6d4a2c`,{r:.03,rot:[0,.2,0]}),U(e,`ONE THOUSAND
MAGICAL HERBS
& FUNGI`,.46,.3,.02,.246,-.02,{ink:`#f0d58c`,rot:[-iy/2,0,.2]})}},{id:`g_gloves`,name:`Dragon-hide gloves`,cat:`potting`,kind:`small`,size:[.7,.2,.6],build(e){[-1,1].forEach(t=>{let n=z(e,t*.16,.06,0);n.rotation.y=t*.2,P(n,.2,.1,.26,0,-.05,.06,`#5d7f56`,{r:.045,rough:.6}),P(n,.24,.12,.14,0,-.06,.2,`#4b6a46`,{r:.04});for(let e=0;e<4;e++)R(n,.026,.11,-.075+e*.05,0,-.13,`#5d7f56`,{rot:[iy/2,0,0]});R(n,.028,.07,-t*.12,0,0,`#5d7f56`,{rot:[iy/2,0,t*.7]})})}},{id:`g_lantern`,name:`Garden lantern`,cat:`potting`,kind:`small`,size:[.5,.9,.5],count:2,on:!0,act:[`Light`,`Put out`],light:{y:.4,z:0,color:`#ffc266`,power:4},build(e,t){F(e,.2,.22,.08,0,0,0,`#4d6b5a`,V),F(e,.15,.15,.36,0,.08,0,`#e8f6e8`,{opacity:.35,rough:.05}),cv(4,t=>F(e,.014,.014,.38,oy(t)*.17,.07,ay(t)*.17,`#4d6b5a`,V)),F(e,.05,.22,.14,0,.44,0,`#4d6b5a`,V),L(e,.13,.014,0,.68,0,B.brass,H),t.f=dv(e,0,.24,0,.055)},tick(e,t,n){e.f.visible=n>.1,fv(e.f,.055*n,t,e.seed)}},{id:`g_mat`,name:`Straw mat`,cat:`potting`,kind:`rug`,size:[3,.04,1.75],build(e){for(let t=0;t<10;t++)P(e,3,.03,.168,0,0,-.79+t*.1755,t%2?`#d9bd80`:`#c9a968`,{r:.014,rough:1})}},{...ey,id:`g_sprout`,name:`Professor Sprout`,size:[1.75,3,1.75],build(e,t){W(e,t,{s:1.22,wide:1.3,robe:`#7b6a45`,front:`#5e7f4d`,apron:`#c9a872`,hair:`#b9b1a6`,style:`curls`,hat:`#6d5a3c`,band:B.green,patch:!0,gloves:`#5d7f56`,muffs:`#f2abc4`})}},{...Ev,id:`g_harry`,name:`Harry`,build(e,t){W(e,t,{...Tv.harry,muffs:`#7f6a55`,gloves:`#5d7f56`})}},{...Ev,id:`g_ron`,name:`Ron`,build(e,t){W(e,t,{...Tv.ron,muffs:`#c9a872`,gloves:`#5d7f56`})}},{...Ev,id:`g_hermione`,name:`Hermione`,build(e,t){W(e,t,{...Tv.hermione,muffs:`#a7805f`,gloves:`#5d7f56`})}},{...Ev,id:`g_draco`,name:`Draco`,build(e,t){W(e,t,{...Tv.draco,muffs:`#5c6b62`,gloves:`#5d7f56`})}},{...Ev,id:`g_neville`,name:`Neville`,size:[1.5,2.15,2.25],wave:!1,act:[`Faint`,`Wake up`],build(e,t){t.z=z(e,0,0,-.35),W(t.z,t,{...Tv.neville,muffs:`#d9b98a`})},tick(e,t,n){e.head.rotation.y=ay(t*.6)*.15*(1-n),e.body.scale.y=1+ay(t*1.8)*.012,e.z.rotation.x=-n*iy*.46,e.z.position.set(0,n*.32,-.35+n*1.25),e.armR.rotation.z=e.rest[1]+n*.9,e.armL.rotation.z=-e.rest[1]-n*.9}},{id:`g_ivy`,name:`Climbing ivy`,cat:`walls`,kind:`wall`,size:[2.5,1.5,.35],count:2,build(e){_y(e,20,e=>[-1.15+e*2.3,1.3+ay(e*9)*.08,-.1,.045],`#6d5a3c`);for(let t=0;t<46;t++){let n=t*.618%1,r=t*.377%1*(.35+.65*sy(ay(n*7+.6)));I(e,.1,-1.1+n*2.2,1.32-r*1.15,-.03+t%3*.05,[uy,dy,B.green][t%3],{s:[1,1.1,.4],rough:.9})}}},{id:`g_basket`,name:`Hanging basket`,cat:`walls`,kind:`wall`,size:[1.1,1.65,1],count:2,build(e,t){P(e,.07,.35,.05,0,1.28,-.47,B.dark,{r:.02}),P(e,.05,.05,.55,0,1.55,-.22,B.dark,{r:.02}),t.n=z(e,0,1.55,.02),[-.25,.25].forEach(e=>F(t.n,.01,.01,.8,e/2,-.78,0,B.dark,{rot:[0,0,e*1.2]})),ov(t.n,[[0,-1.15],[.2,-1.1],[.33,-.92],[.36,-.75]],0,0,0,`#a07a4d`),cv(12,(e,n)=>{I(t.n,.14,oy(e)*.3,-.72,ay(e)*.28,n%2?uy:dy,{rough:1}),n%2?vy(t.n,oy(e)*.36,-.62,ay(e)*.32,.09,n%4==1?`#e2798f`:`#a98ad0`):I(t.n,.08,oy(e)*.38,-.98-n%3*.12,ay(e)*.34,dy)}),I(t.n,.2,0,-.62,0,uy)},tick(e,t){e.n.rotation.z=ay(t*.8+e.seed)*.03}},{id:`g_rail`,name:`Garden tools`,cat:`walls`,kind:`wall`,size:[2,1.9,.3],build(e){P(e,2,.14,.1,0,1.7,-.1,`#8d6a46`,{r:.03}),[[-.7,`fork`],[-.1,`spade`],[.55,`rake`]].forEach(([t,n])=>{if(F(e,.03,.03,1.15,t,.6,0,B.wood),L(e,.07,.022,t,1.74,0,B.wood),n===`spade`)P(e,.3,.42,.03,t,.22,0,B.steel,{...V,r:.014});else{P(e,n===`rake`?.55:.3,.05,.05,t,.56,0,B.steel,{...V,r:.02});for(let r=0;r<(n===`rake`?6:4);r++)P(e,.025,n===`rake`?.14:.36,.025,t+(n===`rake`?-.25+r*.1:-.13+r*.087),n===`rake`?.42:.22,0,B.steel,{...V,r:.01})}})}},{id:`g_shelf`,name:`Greenhouse shelf`,cat:`walls`,kind:`wall`,size:[2.5,.4,.75],count:2,surfaces:[[0,0,2.5,.75,.4]],build(e){P(e,2.5,.1,.75,0,.3,0,`#dfe6d3`,{r:.03}),[-.9,.9].forEach(t=>L(e,.27,.025,t,.3,-.36,`#8ba08a`,{arc:iy/2,rot:[iy,iy/2,0]}))}},{id:`g_chart`,name:`Mandrake chart`,cat:`walls`,kind:`wall`,size:[1.5,1.9,.2],build(e){[0,1.78].forEach(t=>R(e,.045,1.35,0,t+.06,-.03,B.wood,{rot:[0,0,iy/2]})),P(e,1.3,1.75,.03,0,.06,-.06,`#f0dfb6`,{r:.01,rough:1}),U(e,`MANDRAGORA`,1.1,.2,0,1.6,-.035);let t=z(e,0,1.18,-.03);t.scale.set(1.15,1.15,.2),gy(t,{}),U(e,`The cry is fatal
to all who hear it`,1.1,.26,0,.24,-.035,{ink:`#8c2f24`})}},{id:`g_sign`,name:`Greenhouse sign`,cat:`walls`,kind:`wall`,size:[1.75,.8,.2],build(e){P(e,1.7,.6,.1,0,.04,-.04,`#4d6b5a`,{r:.04}),U(e,`GREENHOUSE
THREE`,1.5,.5,0,.34,.015,{ink:`#f0e3b8`}),L(e,.13,.014,0,.64,-.04,B.dark,{arc:iy})}}],example:[[`g_mat`,-.2,3.5,0],[`g_stand`,-3.2,-4,0],[[`g_seed`,-.45,.665,0,0],[`g_toad`,.65,.665,0,0],[`g_mimbulus`,-.75,0,0,1],[`g_puff`,.02,0,0,1],[`g_bubo`,.77,0,0,1],[`g_book`,-.6,-.665,0,2],[`g_lantern`,.5,-.665,0,2]],[`g_bench`,.5,-4.25,0],[[`g_asleep`,-1.5,0,0],[`g_muffs`,-.47,0,0],[`g_can`,.6,-.4,0],[`g_tools`,.6,.35,0],[`g_mandrake`,1.55,0,0]],[`g_bench`,.3,.4,0],[[`g_mandrake`,-1.5,.33,0],[`g_mandrake`,-.5,.33,0],[`g_mandrake`,.5,.33,0],[`g_mandrake`,1.5,.33,0],[`g_pots`,-1.3,-.42,0],[`g_seed`,0,-.42,0],[`g_gloves`,1.1,-.42,0]],[`g_tentacula`,3.875,-3.875,0],[`g_palm`,4.2,-1.9,0],[`g_palm`,-2.2,4.2,0],[`g_compost`,-4.5,-2.2,1],[`g_barrel`,-4.5,-.95,0],[`g_snare`,-4,.6,0],[`g_umbrella`,-4,2.7,0],[`g_barrow`,4.2,3.4,0],[`g_sprout`,.3,-1.6,0],[`g_harry`,-1.4,2,0],[`g_hermione`,0,2,0],[`g_ron`,1.4,2,0],[`g_draco`,3.1,.4,0],[`g_neville`,2.3,3.8,0],[`g_ivy`,-3.2,3.8,0,`wall`],[`g_basket`,-1.3,3,0,`wall`],[`g_chart`,.2,2.4,0,`wall`],[`g_sign`,.2,4.5,0,`wall`],[`g_shelf`,2.9,3.1,0,`wall`],[[`g_lantern`,.6,0,0]],[`g_rail`,-2.2,1.9,1,`wall`],[`g_shelf`,.4,2.4,1,`wall`],[[`g_pots`,-.65,0,0],[`g_book`,.4,0,0]],[`g_ivy`,.5,3.9,1,`wall`],[`g_basket`,2.7,3.6,1,`wall`]]},{PI:by,sin:xy,cos:Sy,abs:Cy}=Math,wy=`#c3b69c`,Ty=`#a3967e`,Ey=`#6d4527`,e2=`#cf9c3c`,t2=`#2b2430`,n2=e=>{let t=e/5%2;return t<1?uv((t-.45)*1.9):1-uv((t-1.45)*1.9)},r2=(e,t,n,r,i,a)=>{P(e,i,.16,a,t,n,r,wy,{r:.03,rough:.9}),P(e,i*.96,.05,a*.6,t,n+.13,r,`#93302f`,{r:.02,rough:1})};function i2(e,t,n,r,i,a,o=e2){P(e,n-.06,r-.06,.04,0,.03,-.105,i,{r:.01,rough:1}),[0,r-.11].forEach(t=>P(e,n,.11,.17,0,t,-.03,o,{...H,r:.04})),[-1,1].forEach(t=>{P(e,.11,r,.17,t*(n-.11)/2,0,-.03,o,{...H,r:.04}),[.06,r-.06].forEach(r=>I(e,.085,t*(n/2-.06),r,.02,o,{...H,s:[1,1,.6]}))});let s=z(e,0,0,-.08);s.scale.z=.14,a(s,t)}function a2(e,t,n,r,i){let a=z(e,t,n,0);return a.scale.setScalar(r),I(a,.52,0,0,0,i.robe||`#5b3a5e`,{s:[1.15,.8,.8],rough:1}),i.collar&&L(a,.24,.08,0,.36,.2,i.collar,{rot:[by/2.3,0,0]}),Sv(a,0,.72,.15,i)}var o2=(e,t,n,r)=>{P(e,t,.16,.1,0,.06,0,r),I(e,t*.32,-t*.17,.12,.1,n,{half:!0,s:[1,.75,.5]}),I(e,t*.31,t*.18,.1,.3,r,{half:!0,s:[1,.65,.5]})},s2=(e,t)=>{let n=t+e.seed;e.h.rotation.z=xy(n*.6)*.09,e.h.rotation.y=xy(n*.35)*.35},c2=(e,t,n,r,i,a,o,s={})=>({id:e,name:t,cat:`paintings`,kind:`wall`,size:[n,r,.25],build:(e,t)=>i2(e,t,n,r,i,a,s.frame),tick:o,...s});function l2(e,t,n,r=wy){t.glow=P(e,1.62,2.3,.06,0,0,-.3,n,{own:!0,unlit:!0,rough:1,glow:.35,r:.01}),F(e,.81,.81,.06,0,2.27,-.3,n,{mat:t.glow.material,rot:[by/2,0,0]}),[-1,1].forEach(t=>{for(let n=0;n<5;n++)P(e,.32,.45,.55,t*.955,n*.46,-.1,n%2?r:Ty,{r:.035,rough:.95})});for(let t=0;t<9;t++){let n=(t+.5)/9*by;P(e,.31,.32,.55,Sy(n)*.95,2.14+xy(n)*.95,-.1,t%2?r:Ty,{r:.035,rough:.95,rot:[0,0,n-by/2]})}return t.hinge=z(e,-.78,0,-.18)}var u2=(e,t,n=.14)=>{P(e,1.54,2.27,n,.78,.02,0,t,{r:.02}),F(e,.77,.77,n,.78,2.27-n/2,0,t,{rot:[by/2,0,0]})},d2=(e,t,n)=>{e.hinge.rotation.y=-n*1.75,e.glow.material.emissiveIntensity=.25+n*.75},f2={cat:`houses`,kind:`wall`,door:!0,size:[2.25,3.5,.75]},p2=(e,t)=>({id:`h_banner_${e}`,name:`${t} banner`,cat:`houses`,kind:`wall`,size:[1.25,2.5,.25],build(t,n){let[r,i]=vv[e];R(t,.035,1.12,0,2.42,0,e2,{...H,rot:[0,0,by/2]}),n.n=z(t,0,2.42,0),P(n.n,1.02,1.95,.04,0,-1.95,0,r,{r:.015,rough:1}),[-1,1].forEach(e=>{P(n.n,.07,1.95,.05,e*.42,-1.95,0,i,{r:.015,rough:1}),F(n.n,.255,.255,.04,e*.255,-1.96,0,r,{seg:3,rot:[by/2,by,0],rough:1})}),ry(n.n,e,0,-.95,.03,.85)},tick(e,t){e.n.rotation.x=xy(t*.9+e.seed)*.012}}),m2=[{id:`h_stair`,name:`Moving staircase`,cat:`castle`,kind:`floor`,size:[3.5,3.4,3.5],count:2,on:!0,act:[`Let it move`,`Hold still`],surfaces:[[-1.3,-1.3,.85,.85,2.5]],build(e,t){[[1,0,.3],[.78,.28,2],[.9,2.2,.3]].forEach(([t,n,r])=>P(e,t*.88,r,t*.88,-1.3,n,-1.3,n?wy:Ty,{r:.05,rough:.95}));let n=t.f=z(e,-1.3,0,-1.3);for(let e=0;e<10;e++){let t=.5+e*.262,r=2.32-e*.232;r2(n,t,r,0,.3,.8),[-1,1].forEach(e=>{F(n,.028,.036,.5,t,r+.16,e*.35,wy,{seg:8}),P(n,.38,.09,.1,t,r+.63,e*.35,Ty,{r:.03,rot:[0,0,-.72]})})}P(n,3.3,.16,.6,1.68,1.04,0,Ty,{r:.04,rot:[0,0,-.725]}),[-1,1].forEach(e=>{P(n,.13,.95,.13,2.9,.12,e*.34,wy,{r:.03}),I(n,.1,2.9,1.12,e*.34,wy)})},tick(e,t,n){e.f.rotation.y=-n2(lv(e,t,n)+e.seed)*by/2}},{id:`h_flight`,name:`Wandering wall stairs`,cat:`castle`,kind:`wall`,size:[3.5,3,1.1],count:2,on:!0,act:[`Let it move`,`Hold still`],build(e,t){t.s=[];for(let n=0;n<12;n++){let r=z(e,-1.55+n*.282,0,0);r2(r,0,0,0,.3,.95),P(r,.29,.14,.8,0,-.1,0,Ty,{r:.04}),F(r,.03,.038,.5,0,.16,.42,wy,{seg:8}),P(r,.3,.09,.11,0,.64,.42,Ty,{r:.035}),t.s.push(r)}},tick(e,t,n){let r=n2(lv(e,t,n)+e.seed);e.s.forEach((e,t)=>{let n=uv(r*1.6-t/11*.6);e.position.y=.12+(t+(11-2*t)*n)*.19})}},{id:`h_armour`,name:`Suit of armour`,cat:`castle`,kind:`floor`,hugsWall:!0,size:[1.25,3,1.25],count:2,act:[`Salute`,`At ease`],build(e,t){let n=`#aeb8c0`,r=`#7f8a94`,i={metal:.7,rough:.35};P(e,1,.22,.95,0,0,0,Ty,{r:.05}),[-1,1].forEach(t=>{I(e,.14,t*.17,.3,.1,r,{...i,s:[.9,.6,1.5]}),F(e,.13,.1,.42,t*.17,.3,0,n,i),I(e,.13,t*.17,.74,.03,r,i),F(e,.16,.13,.35,t*.17,.78,0,n,i)}),F(e,.24,.34,.25,0,1.06,0,r,i),ov(e,[[.2,0],[.33,.25],[.36,.5],[.18,.72],[0,.74]],0,1.27,0,n,i),P(e,.03,.5,.03,0,1.4,.35,e2,H);let a=t=>{let a=z(e,t*.38,1.85,0);I(a,.17,0,0,0,r,i),F(a,.09,.09,.36,t*.05,-.42,0,n,i);let o=z(a,t*.06,-.42,0);return I(o,.1,0,0,0,r,i),F(o,.09,.07,.34,0,-.36,.02,n,i),I(o,.1,0,-.4,.03,r,i),[a,o]};a(-1),t.a=a(1),F(e,.025,.025,2.1,-.47,.22,.2,Ey),F(e,0,.07,.3,-.47,2.3,.2,n,i);let o=t.h=z(e,0,2.2,0);F(o,.2,.22,.32,0,-.14,0,n,i),I(o,.2,0,.18,0,n,i),P(o,.3,.05,.1,0,.05,.16,t2,{r:.02}),t.v=z(o,0,.12,0),F(t.v,.23,.19,.2,0,-.18,.05,r,i),I(o,.1,0,.42,-.06,`#a02c2c`,{s:[.6,1.4,1.4],rough:1})},tick(e,t,n){e.v.rotation.x=-n*.75,e.a[0].rotation.z=n*1.35,e.a[1].rotation.z=n*1.85,e.h.rotation.y=xy(t*.5+e.seed)*.25}},{id:`h_gargoyle`,name:`Griffin statue`,cat:`castle`,kind:`floor`,hugsWall:!0,size:[1.5,2.75,1.5],build(e){P(e,1.4,.25,1.4,0,0,0,Ty,{r:.05}),P(e,1.15,.65,1.15,0,.24,0,wy,{r:.05});let t=`#a79c8a`;I(e,.36,0,1.3,-.1,t,{s:[.95,1.25,1],rough:1}),[-1,1].forEach(n=>{R(e,.1,.42,n*.18,1.1600000000000001,.28,t,{rough:1}),I(e,.12,n*.18,.95,.36,t,{s:[1,.6,1.3]}),I(e,.2,n*.26,1.05,-.2,t,{rough:1});for(let r=0;r<4;r++)R(e,.06,.62-r*.1,n*(.32+r*.085),1.8599999999999999-r*.12,-.3,t,{rot:[0,0,-n*(.12+r*.2)],rough:1});F(e,0,.07,.18,n*.14,2.21,.02,t),I(e,.03,n*.1,2.05,.29,e2,{glow:.3})}),I(e,.25,0,2,.08,t,{rough:1}),F(e,.09,.01,.25,0,1.8,.34,t,{rot:[-.9,0,0],seg:10})}},{id:`h_plinth`,name:`Stone plinth`,cat:`castle`,kind:`floor`,size:[1.25,1.5,1.25],count:2,surfaces:[[0,0,1.25,1.25,1.5]],build(e){P(e,1.15,.2,1.15,0,0,0,Ty,{r:.04}),F(e,.4,.44,1.12,0,.18,0,wy,{seg:8,flat:!0,rough:.95}),P(e,1.25,.22,1.25,0,1.28,0,Ty,{r:.05})}},{id:`h_bench`,name:`Oak bench`,cat:`castle`,kind:`floor`,hugsWall:!0,size:[2.5,.9,1],surfaces:[[0,.05,2.3,.9,.9]],build(e){P(e,2.5,.12,.95,0,.78,0,Ey,{r:.04}),[-1,1].forEach(t=>{P(e,.14,.78,.85,+t,0,0,`#5a381f`,{r:.03}),F(e,.16,.16,.06,t*1.09,.42,0,Ey,{rot:[0,0,by/2]})}),P(e,1.95,.1,.1,0,.3,0,`#5a381f`,{r:.03})}},{id:`h_points`,name:`House points`,cat:`castle`,kind:`floor`,hugsWall:!0,size:[3,2.75,1],act:[`Ten points!`,`Take them back`],build(e,t){P(e,3,.4,.95,0,0,0,Ey,{r:.05}),P(e,3,.22,.95,0,2.5,0,Ey,{r:.05}),P(e,2.9,2.2,.08,0,.35,-.4,`#5a381f`,{r:.02}),t.g=[],Object.values(vv).forEach(([n,r],i)=>{let a=-1.08+i*.72,o=[.62,.45,.5,.36][i],s=F(e,.2,.2,1,a,.42,.05,n,{rough:.35,metal:.2});t.g.push([s,o]),ov(e,[[.22,0],[.26,.15],[.26,.75],[.09,1],[.26,1.3],[.26,1.85],[.2,2.05]],a,.42,.05,`#e8f4f6`,{mat:void 0,rough:.05}).material=t.glass||=P(e,.01,.01,.01,0,.2,0,`#e8f4f6`,{opacity:.25,rough:.05}).material,I(e,.2,a,2.12,.05,n,{s:[1,.6,1],rough:.35}),[.4,2.44].forEach(t=>F(e,.28,.28,.06,a,t,.05,e2,H)),I(e,.05,a,.2,.49,r)})},tick(e,t,n){e.g.forEach(([e,t],r)=>{let i=t+(r?0:n*.35);e.scale.y=i,e.position.y=.42+i/2})}},{id:`h_torch`,name:`Wall torch`,cat:`castle`,kind:`wall`,size:[.5,1.2,.6],count:4,on:!0,act:[`Light`,`Put out`],light:{y:1.1,z:.35,color:`#ff9f45`,power:8},build(e,t){P(e,.2,.4,.06,0,.1,-.26,B.dark,{r:.02}),R(e,.03,.22,0,.32,-.1,B.dark,{rot:[1.2,0,0]}),F(e,.07,.035,.5,0,.12,.04,Ey,{rot:[.12,0,0]}),L(e,.1,.025,0,.6,.07,B.dark,{rot:[by/2,0,0]}),t.f=[dv(e,0,.78,.07,.13,`#ff8a2e`),dv(e,0,.74,.09,.085,`#ffd45e`)]},tick(e,t,n){e.f.forEach((r,i)=>{r.visible=n>.05,fv(r,(i?.085:.13)*n,t,e.seed+i)})}},{id:`h_window`,name:`Gothic window`,cat:`castle`,kind:`wall`,size:[1.75,3.25,.35],light:{y:1.5,z:.8,color:`#9fc0ff`,power:3},on:!0,build(e,t){P(e,1.4,2.35,.03,0,.12,-.15,`#33507f`,{glow:.45,r:.01}),F(e,.7,.7,.03,0,2.43,-.15,`#33507f`,{glow:.45,rot:[by/2,0,0]}),I(e,.24,.28,2.3,-.13,`#fdf4cf`,{s:[1,1,.05],glow:.9});for(let t=0;t<12;t++)I(e,.016,-.6+t*.618%1*1.2,1.2+t*.37%1*1.6,-.13,`#ffffff`,{glow:.9});I(e,.6,0,.12,-.13,`#1f3350`,{half:!0,s:[1.1,.75,.03]}),t.o=z(e,0,1.7,-.09),t.o.scale.z=.2,I(t.o,.07,0,0,0,B.white),t.w=[-1,1].map(e=>{let n=z(t.o,0,.02,0);return I(n,.1,e*.1,0,0,B.white,{s:[1,.35,.5]}),n}),[-1,1].forEach(t=>P(e,.17,2.5,.3,t*.78,.08,-.02,wy,{r:.03})),L(e,.78,.09,0,2.43,-.02,wy,{arc:by}),P(e,1.75,.13,.35,0,0,0,Ty,{r:.03}),[-.24,.24].forEach(t=>P(e,.05,2.9,.05,t,.12,-.09,B.dark,{r:.015})),[.9,1.7,2.43].forEach(t=>P(e,1.4,.05,.05,0,t,-.09,B.dark,{r:.015}))},tick(e,t){let n=(t*.12+e.seed)%1;e.o.position.set(-.6+n*1.2,1.5+xy(n*9)*.12,-.09),e.w.forEach((e,n)=>{e.rotation.z=(n?1:-1)*xy(t*9)*.6})}},{id:`h_candles`,name:`Floating candles`,cat:`castle`,kind:`wall`,size:[2.5,1.5,1],count:2,on:!0,act:[`Light`,`Snuff`],light:{y:.9,z:.5,color:`#ffd08a`,power:5},build(e,t){t.c=Array.from({length:9},(t,n)=>{let r=z(e,-1.1+n*.275,0,n*.618%1*.8-.4),i=.26+n%3*.07;return F(r,.045,.05,i,0,0,0,B.cream),[r,dv(r,0,i+.06,0,.036),.12+n*.377%1*.75]})},tick(e,t,n){e.c.forEach(([e,r,i],a)=>{e.position.y=i+xy(t*.9+a*1.7)*.07,r.visible=n>.1,fv(r,.036*n,t,a)})}},{id:`h_carpet`,name:`Corridor carpet`,cat:`castle`,kind:`rug`,size:[5,.04,1.75],build(e){P(e,5,.028,1.75,0,0,0,e2,{r:.012,rough:1}),P(e,4.9,.034,1.5,0,0,0,`#8d2b30`,{r:.012,rough:1});for(let t=0;t<8;t++)P(e,.26,.038,.26,-2.1+t*.6,0,0,e2,{r:.012,rough:1,rot:[0,by/4,0]})}},{...f2,id:`h_gryffindor`,name:`Gryffindor: the Fat Lady`,act:[`Say the password`,`Close portrait`],light:{y:1.5,z:.9,color:`#ffb04f`,power:8},build(e,t){i2(z(l2(e,t,`#d9803a`),.8,.08,0),t,1.62,3,`#7d9a78`,e=>{o2(e,1.4,`#5f7f55`,`#6d8d5f`),[-1,1].forEach(t=>F(e,.09,.11,2.6,t*.6,.15,.1,`#e6dcc6`));let n=z(e,0,.95,.5);I(n,.62,0,-.32,0,`#e58fa3`,{s:[1,.85,.8]}),I(n,.42,0,.18,.1,`#f0a3b4`,{s:[1.15,.85,.8]}),[-1,1].forEach(e=>{I(n,.2,e*.46,.27,.1,`#f7c3cd`),R(n,.09,.3,e*.46,0,.3,`#f3c9a2`,{rot:[0,0,e*.5]})}),L(n,.2,.035,0,.46,.3,`#fff3dc`,{rot:[1.1,0,0]}),t.h=Sv(n,0,.9,.2,{hair:`#4a2a22`,style:`curls`}),cv(7,e=>I(t.h,.055,Sy(e)*.36,.33+Cy(xy(e))*.12,.24,e%2?`#e58fa3`:`#fff3dc`)),t.gl=z(n,.62,.02,.5),F(t.gl,.09,.03,.17,0,0,0,`#f7e3a4`),F(t.gl,.015,.05,.14,0,-.13,0,`#fff`)}),ry(e,`gryffindor`,0,3.16,.24,.52)},tick(e,t,n){d2(e,t,n),s2(e,t),e.gl.rotation.z=xy(t*1.4)*.2}},{...f2,id:`h_slytherin`,name:`Slytherin: dungeon wall`,act:[`Say the password`,`Seal the wall`],light:{y:1.5,z:.9,color:`#5fe08f`,power:8},build(e,t){let n=l2(e,t,`#2fa565`,`#8f9c93`);t.st=[];for(let e=0;e<7;e++)for(let r=0;r<2;r++){let i=.76*(e>5?.72:1),a=z(n,.78+(r?1:-1)*i/2,0,0);P(a,i-.02,.4,.2,0,e*.41+.01,0,(e+r)%2?`#7b8a82`:`#6c7b73`,{r:.03,rough:.95}),t.st.push([a,r?1:-1,e,a.position.x])}let r=t.sn=z(n,.78,0,.15);for(let e=0;e<26;e++){let t=e/25;I(r,.075-Cy(t-.6)*.045,xy(t*11)*.34*(1-t*.3),.35+t*1.75,0,e%2?`#c5ccd0`:`#9fb0a8`,V)}I(r,.12,xy(11)*.24,2.18,.04,`#c5ccd0`,{...V,s:[1.1,.8,.7]}),[-1,1].forEach(e=>I(r,.024,xy(11)*.24+e*.055,2.21,.12,`#4ff08c`,{glow:1})),ry(e,`slytherin`,0,3.16,.24,.52),[-1,1].forEach(t=>{I(e,.1,t*.95,2.05,.22,`#7dffb0`,{glow:.8})})},tick(e,t,n){e.st.forEach(([e,t,r,i])=>{let a=uv(n*1.6-r*.09);e.position.x=i+t*a*.33,e.scale.x=1-a*.86,e.position.z=a*.02}),e.sn.visible=n<.25,e.glow.material.emissiveIntensity=.25+n*.7}},{...f2,id:`h_ravenclaw`,name:`Ravenclaw: eagle knocker`,act:[`Answer the riddle`,`Close door`],light:{y:1.5,z:.9,color:`#7fb4ff`,power:8},build(e,t){let n=l2(e,t,`#4d86d6`);for(let t=0;t<16;t++)I(e,.022,-.65+t*.618%1*1.3,.5+t*.37%1*2.2,-.255,`#ffffff`,{glow:1});u2(n,`#2d4f8c`),[.28,.78,1.28].forEach(e=>P(n,.025,2.6,.02,e,.1,.075,`#223d6e`,{r:.008})),[.35,1.95].forEach(e=>P(n,1.4,.09,.03,.78,e,.08,`#b9854b`,{...H,r:.012}));let r=z(n,.78,1.45,.12);I(r,.13,0,0,0,`#b9854b`,{...H,s:[.9,1.3,.7]}),I(r,.1,0,.2,.05,`#b9854b`,H),F(r,.035,.004,.11,0,.13,.14,e2,{rot:[-.7,0,0],seg:8}),[-1,1].forEach(e=>{[0,1,2,3].forEach(t=>R(r,.032,.28-t*.04,e*(.17+t*.05),.09-t*.075,0,`#b9854b`,{...H,rot:[0,0,e*(-.9-t*.2)]})),I(r,.018,e*.045,.23,.14,`#bfe0ff`,{glow:.8})}),t.k=z(r,0,-.1,.1),L(t.k,.13,.025,0,-.13,0,e2,H),ry(e,`ravenclaw`,0,3.16,.24,.52)},tick(e,t,n){d2(e,t,n),e.k.rotation.x=-Cy(xy(t*5))*.5*(xy(t*.7)>.8)}},{...f2,id:`h_hufflepuff`,name:`Hufflepuff: the barrels`,act:[`Tap the rhythm`,`Close barrel`],light:{y:1,z:.9,color:`#ffd45e`,power:8},build(e,t){t.glow=F(e,.62,.62,.06,0,.72,-.12,`#f2b93b`,{own:!0,unlit:!0,rough:1,glow:.35,rot:[by/2,0,0]});let n=(t,n,r,i)=>{if(F(e,r*.96,r,.5,t,n-.25,-.1,`#9b6a3c`,{rot:[by/2,0,0],rough:.9}),L(e,r*.94,.045,t,n,.17,B.dark,V),i){for(let i=-2;i<=2;i++)P(e,r*.34,2*r*Math.sqrt(1-(i*.36)**2)*.86,.04,t+i*r*.36,n-r*Math.sqrt(1-(i*.36)**2)*.86,.16,i%2?`#b07e4a`:`#a5723f`,{r:.012});I(e,.05,t,n-r*.4,.2,e2,H)}};t.glow.position.z=.16,F(e,.72,.72,.5,0,.47,-.1,`#9b6a3c`,{rot:[by/2,0,0],rough:.9}),L(e,.68,.05,0,.75,.17,B.dark,V),[-1,1].forEach(t=>{n(t*.52,1.9,.51,!0),P(e,.2,.75,.5,t*.98,0,-.1,`#6d4527`,{r:.03})}),n(0,2.74,.5,!0),[-1,1].forEach(t=>{P(e,.5,.12,.6,t*.75,2.38,-.05,Ey,{r:.03}),F(e,.14,.1,.2,t*.8,2.5,0,`#c4693f`),cv(6,n=>I(e,.09,t*.8+Sy(n)*.1,2.78,xy(n)*.1,`#7db35c`))}),t.hinge=z(e,-.62,.75,.24);for(let e=-2;e<=2;e++){let n=Math.sqrt(1-(e*.37)**2)*.61;P(t.hinge,.235,n*2,.05,.62+e*.235,-n,0,e%2?`#c08d55`:`#b27f49`,{r:.014})}ry(t.hinge,`hufflepuff`,.62,.02,.05,.62)},tick(e,t,n){e.hinge.rotation.y=-n*1.9,e.glow.material.emissiveIntensity=.2+n*.8}},p2(`gryffindor`,`Gryffindor`),p2(`slytherin`,`Slytherin`),p2(`ravenclaw`,`Ravenclaw`),p2(`hufflepuff`,`Hufflepuff`),c2(`h_p_sleeper`,`Snoring wizard`,1.25,1.5,`#4d3b4f`,(e,t)=>{t.h=a2(e,0,.42,.72,{robe:`#3f5a84`,hair:`#d9d5cc`,beard:.3,asleep:!0,collar:`#cbb27a`}),F(t.h,.05,.4,.35,0,.3,0,`#3f5a84`),I(t.h,.09,.2,.62,.1,B.white),t.z=[0,1,2].map(t=>{let n=z(e,0,0,.6);return[[.05,0],[-.05,0]].forEach(([e])=>P(n,.1,.02,.1,0,e,0,`#fff`)),P(n,.13,.02,.1,0,0,0,`#fff`,{rot:[0,0,.8]}),n})},(e,t)=>{e.h.rotation.z=.22+xy(t*1.1)*.06,e.z.forEach((e,n)=>{let r=(t*.3+n/3)%1;e.position.set(.24+r*.18,.95+r*.36,.6),e.scale.setScalar(.4+r*.5)})}),c2(`h_p_head`,`Old headmaster`,1.5,1.75,`#59402c`,(e,t)=>{t.h=a2(e,0,.4,.74,{robe:`#6c5aa0`,hair:`#e4e2dd`,style:`long`,beard:.5,glasses:e2,halfMoon:!0,hat:`#6c5aa0`})},s2),c2(`h_p_cadogan`,`Sir Cadogan & pony`,1.75,1.25,`#a9c6d6`,(e,t)=>{o2(e,1.6,`#7ea05f`,`#91b06e`);let n=t.n=z(e,0,.42,.7),r=`#b9b0a4`;I(n,.2,0,0,0,r,{s:[1.35,.85,.8]}),I(n,.1,.29,.16,0,r),R(n,.07,.12,.23,.08,0,r,{rot:[0,0,-.7]}),I(n,.07,.36,.13,0,r),[-.17,-.09,.1,.18].forEach(e=>R(n,.032,.12,e,-.2,0,r)),R(n,.03,.14,-.3,0,0,`#6b5f54`,{rot:[0,0,-.5]}),F(n,.09,.12,.24,0,.12,.1,`#aeb8c0`,V),I(n,.1,0,.44,.1,`#aeb8c0`,V),P(n,.12,.025,.1,.03,.43,.2,t2),I(n,.05,-.04,.56,.1,B.red,{s:[1.4,1,1]}),t.sw=z(n,.1,.28,.2),P(t.sw,.025,.4,.05,0,0,0,`#dfe6ea`,V)},(e,t)=>{let n=t*.5+e.seed;e.n.position.x=xy(n)*.42,e.n.position.y=.42+Cy(xy(t*5))*.04,e.n.scale.x=Sy(n)>=0?1:-1,e.sw.rotation.z=-.5+xy(t*4)*.5}),c2(`h_p_fruit`,`Bowl of fruit`,1.5,1.25,`#3f4a45`,(e,t)=>{P(e,1.3,.25,.5,0,.08,0,`#7a4a2b`),ov(e,[[0,0],[.18,.02],[.42,.2],[.44,.24]],0,.3,.4,`#c9a24a`,H),I(e,.14,-.24,.6,.4,B.red),I(e,.13,.26,.58,.4,`#ee8a3a`),[[.14,.72],[.22,.79],[.08,.8],[.15,.86]].forEach(([t,n])=>I(e,.065,t,n,.3,`#6b4a8c`)),t.p=z(e,-.03,.52,.6),I(t.p,.15,0,.1,0,`#a9bf4b`),I(t.p,.095,0,.27,0,`#a9bf4b`),F(t.p,.012,.012,.09,0,.34,0,Ey),[-1,1].forEach(e=>I(t.p,.018,e*.045,.15,.2,t2)),L(t.p,.04,.01,0,.09,.2,t2,{arc:by,rot:[0,0,by]})},(e,t,n)=>{e.p.rotation.z=n*xy(t*16)*.25+xy(t)*.03,e.p.scale.y=1+n*xy(t*13)*.08},{act:[`Tickle the pear`,`Stop tickling`]}),c2(`h_p_quidditch`,`Quidditch match`,2,1.5,`#8fb8d8`,(e,t)=>{o2(e,1.8,`#6f9d56`,`#82ad62`),[[-.62,.95],[-.4,1.12],[-.18,.9]].forEach(([t,n])=>{L(e,.09,.016,t,n,.2,e2),F(e,.012,.012,n-.3,t,.22,.2,e2)}),I(e,.14,.6,1.2,0,B.white,{s:[1.7,.6,1]}),t.r=[[`#a02c2c`,0],[`#2d6b4b`,1.2],[`#a02c2c`,3]].map(([t,n])=>{let r=z(e,0,0,.8);return R(r,.012,.36,0,0,0,Ey,{rot:[0,0,by/2]}),F(r,.02,.06,.13,-.24,-.06,0,`#c9a35c`,{rot:[0,0,-by/2]}),I(r,.075,0,.07,0,t,{s:[1.3,.9,1]}),I(r,.055,.09,.15,0,`#f3c9a2`),[r,n]}),t.sn=I(e,.028,0,.8,1,e2,{glow:.6})},(e,t)=>{e.r.forEach(([e,n],r)=>{let i=t*(.6+r*.12)+n;e.position.set(Sy(i)*.62,.8+xy(i*1.6)*.3,.8),e.scale.x=xy(i)>0?-1:1}),e.sn.position.set(xy(t*1.9)*.7,.8+Sy(t*2.7)*.4,1)}),c2(`h_p_cat`,`Witch and her cat`,1.25,1.75,`#2f5a55`,(e,t)=>{t.h=a2(e,-.08,.5,.72,{robe:`#7a2f45`,hair:`#b7512f`,style:`long`,hat:`#7a2f45`});let n=t.c=z(e,.27,.42,.9);I(n,.15,0,-.06,0,t2,{s:[1,1.15,.8]}),I(n,.12,0,.17,0,t2),[-1,1].forEach(e=>{F(n,0,.045,.09,e*.07,.24,0,t2,{seg:6}),I(n,.022,e*.045,.18,.14,`#b7e04f`,{glow:.5})})},(e,t)=>{s2(e,t),e.c.rotation.z=xy(t*.8)*.12}),c2(`h_p_trolls`,`Trolls in tutus`,2,1.5,`#b8a27a`,(e,t)=>{P(e,1.8,.25,.3,0,.08,0,`#8a7350`),t.t=[-.55,0,.55].map((t,n)=>{let r=z(e,t,.33,.6),i=[`#7f9170`,`#8a9a78`,`#75876a`][n];return[-1,1].forEach(e=>{R(r,.05,.13,e*.08,.09,0,i),R(r,.045,.24,e*.2,.58,0,i,{rot:[0,0,-e*.7]})}),I(r,.2,0,.38,0,i,{s:[1,1.1,.8]}),F(r,.12,.3,.09,0,.22,0,`#f2abc4`,{rough:1}),I(r,.12,0,.7,0,i),[-1,1].forEach(e=>{I(r,.045,e*.12,.72,0,i),I(r,.016,e*.04,.73,.15,t2)}),I(r,.035,0,.68,.15,`#93a583`),r})},(e,t)=>{e.t.forEach((e,n)=>{e.position.y=.33+Cy(xy(t*2.6+n))*.1,e.rotation.z=xy(t*2.6+n)*.16})},{frame:`#8c5a30`}),c2(`h_p_ship`,`Ship in a storm`,1.75,1.25,`#56708a`,(e,t)=>{I(e,.2,-.45,1,0,`#8296a8`,{s:[1.8,.6,1]}),I(e,.2,.4,.95,0,`#74899d`,{s:[2,.6,1]});let n=t.s=z(e,0,.42,.4);P(n,.55,.14,.2,0,-.07,0,Ey),[-1,1].forEach(e=>P(n,.2,.08,.2,e*.27,.03,0,Ey,{rot:[0,0,e*.5]})),[[-.13,.4],[.12,.5]].forEach(([e,t])=>{F(n,.012,.012,t,e,.05,0,Ey),P(n,.2,t*.6,.1,e+.02,.15,.1,B.cream,{r:.04})}),t.w=[0,1,2].map(t=>{let n=z(e,0,.12+t*0,.5+t*.25);for(let e=0;e<7;e++)I(n,.16,-.72+e*.24,.12-t*.07,0,[`#4a7f9c`,`#3b6d8a`,`#2f5c78`][t],{s:[1,.85,.8]});return n})},(e,t)=>{e.s.rotation.z=xy(t*1.3)*.22,e.s.position.y=.42+xy(t*1.9)*.05,e.w.forEach((e,n)=>{e.position.x=xy(t*1.2+n*2)*.06})}),c2(`h_p_monks`,`Merry monks`,1.75,1.5,`#54402f`,(e,t)=>{t.m=[-.38,.38].map((t,n)=>a2(e,t,.42,.62,{robe:n?`#7a5a38`:`#6a4d30`,hair:n?`#8a6a48`:`#b9a58c`,style:`curls`,wide:1.2,nose:.07})),P(e,1.55,.2,.9,0,.08,.6,`#8b5a33`),t.c=[-.12,.12].map(t=>{let n=z(e,t,.36,1.4);return F(n,.07,.06,.16,0,0,0,`#cfd6da`,V),I(n,.075,0,.17,0,B.white,{s:[1,.5,1]}),n})},(e,t)=>{e.m.forEach((e,n)=>{e.rotation.z=xy(t*2+n*by)*.13}),e.c.forEach((e,n)=>{let r=Math.max(0,xy(t*2));e.position.x=(n?1:-1)*(.2-r*.12),e.position.y=.34+r*.1})}),c2(`h_p_visitor`,`Usually empty frame`,1.25,1.5,`#6f7d5c`,(e,t)=>{o2(e,1.1,`#5d6e4a`,`#687a54`),P(e,.5,.5,.2,0,.08,.2,`#7a3f34`,{r:.08}),t.n=z(e,0,0,.5),t.h=a2(t.n,0,.45,.66,{robe:`#35523f`,hair:`#3a2c26`,style:`slick`,beard:.12,collar:B.white})},(e,t)=>{let n=xy(t*.35+e.seed);e.n.visible=n>-.35,e.n.scale.x=Math.max(.05,uv((n+.35)*5)),s2(e,t)}),c2(`h_p_castle`,`Castle by moonlight`,2,1.25,`#22365e`,(e,t)=>{I(e,.15,.6,.92,0,`#fdf4cf`,{glow:.6}),o2(e,1.8,`#1c3a3c`,`#24494a`);let n=`#8494ad`;[[-.5,.42,.14],[-.28,.6,.12],[-.02,.42,.2],[.24,.52,.11]].forEach(([t,r,i])=>{P(e,i,r,.2,t,.3,.6,n,{r:.01}),F(e,0,i*.68,.2,t,.3+r,.6,`#4a5a7a`,{seg:12})}),P(e,.8,.26,.2,-.12,.28,.5,n,{r:.01}),t.w=Array.from({length:9},(t,n)=>I(e,.02,-.52+n%5*.19,.42+n*.37%1*.3,1.2,`#ffd36b`,{own:!0,glow:1}))},(e,t)=>{e.w.forEach((e,n)=>{e.material.emissiveIntensity=xy(t*.8+n*1.9)>-.4?1:.05})}),c2(`h_p_duchess`,`Disapproving duchess`,1,1.25,`#6a3440`,(e,t)=>{t.h=a2(e,0,.36,.6,{robe:`#2f2b3a`,hair:`#cfc8bd`,style:`bun`,stern:!0,collar:B.white})},s2),{...Ev,id:`h_harry`,name:`Harry`,build(e,t){W(e,t,{...Tv.harry,scarf:vv.gryffindor}),Cv(t.armL)}},{...Ev,id:`h_ron`,name:`Ron`,build(e,t){W(e,t,{...Tv.ron,scarf:vv.gryffindor})}},{...Ev,id:`h_hermione`,name:`Hermione`,build(e,t){W(e,t,{...Tv.hermione,scarf:vv.gryffindor}),P(t.armL,.3,.38,.12,.06,-.62,.14,`#7a2f45`,{r:.03})}},{...ey,id:`h_dumbledore`,name:`Professor Dumbledore`,size:[1.75,3.35,1.75],build(e,t){W(e,t,{s:1.32,robe:`#6c5aa0`,front:`#8d7cc0`,hair:`#e8e6e0`,style:`long`,beard:.5,glasses:e2,halfMoon:!0,hat:`#6c5aa0`})}},{...ey,id:`h_mcgonagall`,name:`Professor McGonagall`,size:[1.75,3.1,1.5],build(e,t){W(e,t,{s:1.25,robe:`#2f5c48`,front:`#26303a`,hair:`#5a4c44`,style:`bun`,glasses:`#3b3533`,stern:!0,hat:`#2b3a33`,band:`#2f5c48`})}},{id:`h_ghost`,name:`Nearly Headless Nick`,cat:`people`,kind:`floor`,size:[1.25,2.75,1.25],alive:!0,act:[`Show us how`,`Pop it back`],build(e,t){let n=`#cfe3f2`,r={opacity:.62,rough:.4,glow:.12},i=t.n=z(e,0,.35,0);ov(i,[[.05,0],[.3,.2],[.38,.6],[.22,1.15],[.12,1.3],[0,1.3]],0,0,0,n).material=I(i,.2,0,1.08,0,n,{...r,s:[1.6,.6,1]}).material,L(i,.2,.075,0,1.33,0,`#e9f4fb`,{...r,rot:[by/2,0,0]}),[-1,1].forEach(e=>{R(i,.08,.42,e*.36,.86,.12,n,{...r,rot:[-.5,0,e*.4]})});let a=z(t.h=z(i,.16,1.36,0),-.16,.38,0);I(a,.34,0,0,0,n,r),I(a,.36,0,.08,-.07,`#b4cde0`,r),[-1,1].forEach(e=>{I(a,.04,e*.12,.02,.32,`#3d536b`),R(a,.03,.12,e*.07,-.13,.31,`#b4cde0`,{...r,rot:[0,0,e*1.2]}),R(a,.09,.2,e*.31,-.18,0,`#b4cde0`,r)})},tick(e,t,n){e.n.position.y=.38+xy(t*1.2+e.seed)*.12,e.n.rotation.y=xy(t*.4)*.3,e.h.rotation.z=-n*1.5}},{id:`h_norris`,name:`Mrs Norris`,cat:`people`,kind:`small`,size:[.65,1,.9],alive:!0,build(e,t){let n=`#8d7f72`,r=`#6b5f55`;I(e,.24,0,.25,-.05,n,{s:[.95,1.15,1.1],rough:1}),[-1,1].forEach(t=>R(e,.055,.22,t*.1,.16,.17,n,{rough:1})),t.h=z(e,0,.62,.1),I(t.h,.2,0,0,0,n,{s:[1.1,.95,.95],rough:1}),[-1,1].forEach(e=>{F(t.h,0,.075,.16,e*.12,.13,0,r,{seg:8}),I(t.h,.042,e*.08,.02,.165,`#e0483b`,{glow:.5})}),I(t.h,.025,0,-.04,.2,B.pink),t.t=z(e,0,.12,-.25),R(t.t,.05,.4,0,.22,0,r,{rough:1})},tick(e,t){e.h.rotation.y=xy(t*.5)*.6,e.t.rotation.z=xy(t*1.4)*.35}},{id:`h_hedwig`,name:`Hedwig`,cat:`people`,kind:`small`,size:[.75,.85,.65],alive:!0,act:[`Flap`,`Fold wings`],build:(e,t)=>ty(e,t),tick:ny},{id:`h_hat`,name:`Sorting Hat`,cat:`things`,kind:`small`,size:[.95,1,.95],act:[`Sort someone`,`Hush`],build(e,t){let n=`#7a5634`,r=`#5c3f25`;ov(e,[[.46,0],[.45,.05],[.28,.08],[.22,.42],[.14,.6],[0,.62]],0,0,0,n,{rough:1}),t.t=z(e,0,.56,0),F(t.t,.07,.15,.2,.03,-.02,0,n,{rot:[0,0,-.3],rough:1}),F(t.t,.01,.075,.24,.13,.13,0,n,{rot:[0,0,-.9],rough:1}),[-1,1].forEach(t=>P(e,.13,.04,.06,t*.09,.42,.2,r,{r:.018,rot:[0,0,t*.4]})),t.m=P(e,.27,.07,.08,0,.22,.225,`#2f1e10`,{r:.03}),[.1,.32].forEach(t=>L(e,t>.2?.245:.28,.014,0,t,0,r,{rot:[by/2,0,0]}))},tick(e,t,n){e.m.scale.y=.5+n*(1+xy(t*9)),e.t.rotation.z=xy(t*1.1)*.1+n*xy(t*5)*.15}},{id:`h_cup`,name:`House Cup`,cat:`things`,kind:`small`,size:[.8,1.1,.6],build(e){F(e,.2,.24,.14,0,0,0,Ey),ov(e,[[.16,0],[.05,.12],[.05,.26],[.22,.42],[.27,.72],[.28,.82],[.25,.8]],0,.14,0,e2,H),[-1,1].forEach(t=>L(e,.13,.025,t*.27,.72,0,e2,{...H,arc:by*1.2,rot:[0,0,t>0?-by*.6:by*.4]})),I(e,.06,0,.7,.26,`#a02c2c`,{rough:.15})}},{id:`h_books`,name:`Spellbooks`,cat:`things`,kind:`small`,size:[.8,.65,.65],count:2,build(e){[`#7a2f45`,`#2d4f8c`,`#2f6446`,`#8c5a30`].forEach((t,n)=>{let r=z(e,0,n*.14,0);r.rotation.y=[.1,-.2,.15,-.05][n],P(r,.66-n*.03,.13,.5,0,0,0,t,{r:.03}),P(r,.62-n*.03,.09,.47,.03,.02,.025,B.cream,{r:.01}),[-.2,.2].forEach(e=>P(r,.03,.135,.505,e-.03,0,0,e2,{r:.01}))})}},{id:`h_trunk`,name:`School trunk`,cat:`things`,kind:`floor`,size:[1.75,1,1],surfaces:[[0,0,1.6,.9,1]],build(e){P(e,1.7,.62,.95,0,.04,0,`#7a4a2b`,{r:.04}),P(e,1.7,.32,.95,0,.67,0,`#8b5733`,{r:.1}),[-.55,.55].forEach(t=>{P(e,.1,.96,.98,t,.03,0,`#4d2f1b`,{r:.03}),P(e,.13,.14,.04,t,.6,.485,e2,H)}),U(e,`H.P.`,.4,.26,0,.36,.482,{ink:`#f0d58c`})}},{id:`h_snitch`,name:`Golden Snitch`,cat:`things`,kind:`small`,size:[.75,.95,.5],on:!0,act:[`Release`,`Catch`],build(e,t){F(e,.17,.2,.08,0,0,0,`#7a2f45`,{rough:1});let n=t.n=z(e,0,.2,0);I(n,.11,0,0,0,e2,H),L(n,.11,.012,0,0,0,`#a5772a`,{...H,rot:[0,0,.4]}),t.w=[-1,1].map(e=>{let t=z(n,e*.09,.03,0);return[0,1,2].forEach(n=>I(t,.12,e*.1,n*.035,0,`#fdf6e0`,{s:[1.1-n*.2,.16,.4],rot:[0,0,e*(.15+n*.25)]})),t})},tick(e,t,n){e.n.position.set(xy(t*2.3)*.1*n,.2+n*(.42+xy(t*3.1)*.12),Sy(t*1.9)*.08*n),e.w.forEach((e,r)=>{e.rotation.z=(r?1:-1)*(xy(t*40)*.5*n+(1-n)*.9)})}},{id:`h_broom`,name:`Racing broom`,cat:`things`,kind:`wall`,size:[2.5,.6,.4],build(e){R(e,.035,1.5,.35,.3,.02,`#7a4a2b`,{rot:[0,0,by/2]}),F(e,.05,.17,.62,-.82,0,.02,`#c9a35c`,{rot:[0,0,-by/2],rough:1}).position.y=.3,[-.52,-.62].forEach(t=>L(e,.07,.018,t,.3,.02,e2,{...H,rot:[0,by/2,0]})),[-.2,.8].forEach(t=>{P(e,.08,.2,.05,t,.12,-.17,B.dark,{r:.02}),P(e,.05,.05,.22,t,.18,-.06,B.dark,{r:.02})})}},{id:`h_cauldron`,name:`Bubbling cauldron`,cat:`things`,kind:`small`,size:[.8,.8,.8],act:[`Brew`,`Cool`],build(e,t){ov(e,[[0,.1],[.2,.12],[.35,.3],[.33,.52],[.28,.58],[.34,.63]],0,0,0,B.dark,{...V,rough:.55}),cv(3,t=>F(e,.035,.03,.18,Sy(t)*.2,0,xy(t)*.2,B.dark)),t.l=F(e,.28,.28,.02,0,.53,0,`#76d08a`,{own:!0,glow:.2}),t.b=Array.from({length:7},(t,n)=>I(e,.05,Sy(n*2.4)*.16,.55,xy(n*2.4)*.16,`#a5efb4`,{rough:.15}))},tick(e,t,n){e.l.material.emissiveIntensity=.1+n*.5,e.b.forEach((e,r)=>{let i=(t*.9+r*.29)%1;e.position.y=.54+i*.1*n,e.scale.setScalar(.001+.06*xy(i*by)*(.25+n*.75))})}},{id:`h_frogs`,name:`Chocolate frogs`,cat:`things`,kind:`small`,size:[.85,.5,.65],act:[`Hop!`,`Stay`],build(e,t){F(e,.24,.24,.12,-.14,0,0,`#3f4f94`,{seg:5}),F(e,.18,.24,.05,-.14,.12,0,e2,{seg:5,...H});let n=t.f=z(e,.24,0,.1);I(n,.1,0,.09,0,B.choc,{s:[1,.75,1.15],rough:.4}),[-1,1].forEach(e=>{I(n,.035,e*.05,.17,.05,B.choc,{rough:.4}),I(n,.05,e*.1,.05,-.04,B.choc,{s:[.7,.8,1.5]})})},tick(e,t,n){e.f.position.y=n*Cy(xy(t*4))*.28,e.f.rotation.y=xy(t*.8)*.5}}],h2=[[`h_carpet`,.2,2,0],[`h_stair`,-3,-3,0],[`h_stair`,3.2,3.2,0],[`h_slytherin`,-.1,0,0,`wall`],[`h_gryffindor`,3.7,0,0,`wall`],[`h_ravenclaw`,-.1,0,1,`wall`],[`h_hufflepuff`,3.7,0,1,`wall`],[`h_banner_gryffindor`,1.72,.7,0,`wall`],[`h_banner_slytherin`,-2.4,.9,0,`wall`],[`h_banner_ravenclaw`,-2.4,.9,1,`wall`],[`h_banner_hufflepuff`,1.72,.7,1,`wall`],[`h_armour`,1.72,-4.1,0],[`h_armour`,-4.1,1.72,1],[`h_flight`,-3.2,3.6,0,`wall`],[`h_flight`,3.25,3.75,1,`wall`],[`h_p_quidditch`,-.35,3.65,0,`wall`],[`h_p_sleeper`,1.35,3.65,0,`wall`],[`h_p_trolls`,3,3.65,0,`wall`],[`h_torch`,4.5,3.8,0,`wall`],[`h_p_monks`,.3,6.95,0,`wall`],[`h_p_visitor`,1.85,6.95,0,`wall`],[`h_p_duchess`,3.1,7,0,`wall`],[`h_torch`,4.4,7,0,`wall`],[`h_broom`,-3.2,7,0,`wall`],[`h_candles`,3.2,6.9,1,`wall`],[`h_torch`,-3,7.1,1,`wall`],[`h_p_head`,-.6,5.18,0,`wall`],[`h_p_cadogan`,1.05,5.4,0,`wall`],[`h_candles`,3.6,5.4,0,`wall`],[`h_window`,-3,3.7,1,`wall`],[`h_p_fruit`,-1.2,3.65,1,`wall`],[`h_p_ship`,-1.2,4.95,1,`wall`],[`h_p_cat`,.35,3.65,1,`wall`],[`h_p_castle`,.4,6.22,1,`wall`],[`h_torch`,1.225,3.6,1,`wall`],[`h_dumbledore`,.6,-1.4,0],[`h_mcgonagall`,2.6,-1.2,0],[`h_harry`,-1.6,1.4,0],[`h_ron`,-.2,2.2,0],[`h_hermione`,-1.9,2.9,0],[`h_ghost`,-.9,-.3,0],[`h_gargoyle`,4.2,-2.7,0],[`h_plinth`,4.3,-.6,0],[[`h_cup`,0,0,0]],[`h_plinth`,-3,.3,0],[[`h_hat`,0,0,0]],[`h_cauldron`,1,4.4,0],[`h_bench`,-.7,4.4,0],[[`h_books`,-.75,0,0],[`h_frogs`,.15,0,0]],[`h_norris`,.9,2.9,0],[`h_trunk`,4,.9,0],[[`h_hedwig`,-.4,0,0],[`h_snitch`,.4,0,0]]],g2={id:`hogwarts`,name:`Hogwarts staircase`,height:8.5,day:`#a9b3cf`,night:`#191f38`,done:`The corridor is complete. Ten points to every house!`,cats:[[`castle`,`Stairs & stone`],[`houses`,`Houses`],[`paintings`,`Portraits`],[`people`,`People`],[`things`,`Magical things`]],catalog:[...m2.filter(e=>e.door),...m2.filter(e=>!e.door)],example:h2},{PI:_2,sin:v2,cos:y2,abs:b2}=Math,x2=`#8d5c34`,S2=`#c4945c`,C2=`#c87345`,w2=`#46424c`,T2=`#d8692d`,E2=[`#c2574a`,`#d9a441`,`#6f9aa0`,`#8fae7e`,`#a9739a`,`#e0c08a`],e4=(e,t,n=w2)=>{F(e,t,t*.86,t*.34,0,-t*.17,0,n,V),F(e,t*.86,t*.86,.012,0,t*.165,0,`#2f2c34`,{rough:.5}),R(e,t*.11,t*1.15,t*1.65,t*.08,0,n===w2?x2:w2,{rot:[0,0,_2/2]})},t4=(e,t)=>n=>U(n,e,.26,.28,0,.62,.365,{ink:t,rot:[-.24,0,0]}),n4=(e,t,n,r,i,a=.12,o=.4,s=0)=>P(e,a,o,.3,t,n,r,i,{r:.02,rot:[0,0,s]}),r4=(e,t,n,r)=>({...r?ey:Ev,id:e,name:t,...r&&{size:r},build(e,t){W(e,t,{hair:T2,freckles:!0,...n})}}),i4=[[`Arthur`,`#5f7f8c`],[`Molly`,`#c2574a`],[`Bill`,`#7a4a8c`],[`Charlie`,`#8c5a30`],[`Percy`,`#35523f`],[`Fred`,`#d9a441`],[`George`,`#c98a2e`],[`Ron`,`#a02c2c`],[`Ginny`,`#e58fa3`]],a4=[`HOME`,`SCHOOL`,`WORK`,`TRAVELLING`,`LOST`,`HOSPITAL`,`PRISON`,`MORTAL PERIL`],o4={id:`burrow`,name:`The Burrow`,height:5.5,day:`#a9cfe0`,night:`#22304a`,done:`The whole family is home. Dinner time!`,cats:[[`magic`,`Enchanted`],[`home`,`Furniture`],[`clutter`,`Table & clutter`],[`people`,`Family`],[`walls`,`On the wall`]],catalog:[{id:`b_sink`,name:`Self-washing pans`,cat:`magic`,kind:`floor`,hugsWall:!0,size:[2.25,3.5,1.25],on:!0,act:[`Scourgify!`,`Finish up`],build(e,t){P(e,2.2,1.05,1.05,0,0,-.05,`#7f9f8a`,{r:.03}),[-1,0,1].forEach(t=>{P(e,.66,.8,.05,t*.71,.13,.49,`#6e8d79`,{r:.02}),I(e,.04,t*.71+.22,.6,.53,B.brass,H)}),P(e,2.25,.12,.25,0,1.35,-.49,S2,{r:.03}),[-1,1].forEach(t=>P(e,.45,.12,1.25,t*.9,1.35,0,S2,{r:.03})),P(e,1.4,.44,.12,0,1.03,.54,B.white,{r:.05,rough:.25}),[-1,1].forEach(t=>P(e,.1,.4,.9,t*.66,1.07,.05,B.white,{r:.04,rough:.25})),P(e,1.25,.05,.85,0,1.33,.06,`#bfe3ee`,{r:.01,rough:.05}),F(e,.04,.05,.4,0,1.45,-.45,B.brass,H),L(e,.14,.032,0,1.85,-.31,B.brass,{...H,arc:_2,rot:[0,_2/2,0]});for(let t=0;t<16;t++)I(e,.07+t%3*.03,y2(t*2.4)*.5,1.39,.08+v2(t*2.4)*.3,`#ffffff`,{rough:.3});t.pans=[[.3,C2],[.24,w2],[.27,B.blue]].map(([t,n],r)=>{let i=z(e,0,2,0),a=z(i);e4(a,t,n),a.rotation.x=1.1;let o=z(i,0,0,.18);return P(o,.2,.07,.09,0,0,0,S2,{r:.02}),P(o,.18,.05,.07,0,-.045,0,B.cream,{r:.015}),[i,o,t]}),t.bub=Array.from({length:8},()=>I(e,.05,0,1.6,0,`#eaf8ff`,{opacity:.55,rough:.05}))},tick(e,t,n){e.pans.forEach(([e,r,i],a)=>{let o=t*.55+a*_2*2/3;e.position.set(y2(o)*.55*n+(a-1)*.5*(1-n),1.62+n*(.85+v2(o*2)*.28),v2(o)*.22*n),e.rotation.y=n*v2(t*.8+a)*.4,e.rotation.z=n*v2(t*1.7+a)*.2,r.position.set(y2(t*9+a)*i*.5,v2(t*9+a)*i*.5,.2)}),e.bub.forEach((e,r)=>{let i=(t*.22+r/8)%1;e.visible=n>.2,e.position.set(v2(r*2.4+t)*.6,1.5+i*1.7,.1+y2(r*1.9)*.3),e.scale.setScalar((.035+r%3*.02)*(1-i*.4))})}},{id:`b_stove`,name:`Enchanted stove`,cat:`magic`,kind:`floor`,hugsWall:!0,size:[2,2.75,1.25],on:!0,act:[`Start breakfast`,`Rest`],light:{y:.6,z:1,color:`#ff8f3f`,power:5},build(e,t){P(e,1.95,1.4,1.1,0,.12,-.05,w2,{r:.05,rough:.5}),[-1,1].forEach(t=>P(e,.18,.14,.9,t*.8,0,-.05,B.dark)),P(e,2,.1,1.2,0,1.5,0,B.dark,{r:.03,rough:.35}),P(e,.8,.62,.06,-.45,.65,.5,`#5a5560`,{r:.03}),P(e,.75,1,.06,.5,.28,.5,`#5a5560`,{r:.03}),t.w=P(e,.5,.3,.03,-.45,.8,.53,`#ff7a28`,{own:!0,glow:.6,r:.01}),[-.13,0,.13].forEach(t=>P(e,.03,.32,.03,-.45+t,.79,.55,B.dark,{r:.01})),R(e,.03,.4,.5,1.12,.57,B.brass,{...H,rot:[0,0,_2/2]}),R(e,.025,1.6,0,1.44,.58,B.brass,{...H,rot:[0,0,_2/2]}),F(e,.16,.16,1.15,.72,1.55,-.42,w2,V),t.pan=z(e,-.42,1.72,.08),t.pan.rotation.y=.5,e4(t.pan,.34),t.egg=z(e,-.42,1.8,.08),F(t.egg,.17,.18,.025,0,0,0,B.white),I(t.egg,.07,.02,.03,0,B.yolk,{s:[1,.6,1]}),[[-.13,.1],[.1,.16]].forEach(([e,n])=>R(t.pan,.04,.14,e,.1,n-.25,`#a4552f`,{rot:[0,.4,_2/2]})),F(e,.25,.23,.32,.4,1.6,.15,B.red,{rough:.3}),F(e,.22,.22,.01,.4,1.915,.15,`#d98f3d`),t.sp=z(e,.4,1.9,.15),F(t.sp,.02,.02,.55,.09,-.1,0,S2,{rot:[0,0,-.25]})},tick(e,t,n){let r=t*.5%1,i=Math.max(0,v2(r*_2*2));e.egg.position.y=1.8+n*i*.65,e.egg.rotation.x=n*(r<.5?r*4*_2:0),e.pan.rotation.z=n*(r<.12||r>.9?.14:0),e.sp.rotation.y=-t*2.4*n,e.w.material.emissiveIntensity=.1+n*(.7+v2(t*7)*.12)}},{id:`b_clock`,name:`Weasley family clock`,cat:`magic`,kind:`floor`,hugsWall:!0,size:[1.75,4.25,1],act:[`Everyone out`,`Everyone home`],build(e,t){P(e,1.4,.4,.85,0,0,0,x2,{r:.05}),P(e,.95,1.7,.62,0,.38,0,x2,{r:.04}),P(e,.66,1.35,.04,0,.55,.3,`#2c1e14`,{r:.015}),t.pd=z(e,0,1.8,.35),F(t.pd,.015,.015,.95,0,-.95,0,B.brass,H),F(t.pd,.14,.14,.03,0,-1,0,B.brass,{...H,rot:[_2/2,0,0]}),P(e,1.7,1.7,.72,0,2.05,0,`#9b6739`,{r:.12}),F(e,.02,.85,.42,0,3.72,0,x2,{seg:4,rot:[0,0,0],s:[1,1,.5]}),[-1,1].forEach(t=>I(e,.09,t*.75,3.82,.2,B.brass,H)),F(e,.78,.78,.04,0,2.88,.37,B.brass,{...H,rot:[_2/2,0,0]}),F(e,.73,.73,.03,0,2.885,.39,`#f7ecd0`,{rot:[_2/2,0,0]}),a4.forEach((t,n)=>{let r=_2/2-n/8*_2*2;U(e,t,.4,.085,y2(r)*.57,2.9+v2(r)*.6,.412,{ink:n===7?`#b0302a`:`#3b2a1c`})}),t.h=i4.map(([,t],n)=>{let r=z(e,0,2.9,.42+n*.008);P(r,.028,.36,.008,0,0,0,B.brass,{...H,r:.003});let i=z(r,0,.42,.005);return i.scale.z=.12,I(i,.075,0,0,0,t),I(i,.052,0,0,.05,`#f3c9a2`),I(i,.054,0,.022,.03,T2),[r,i]}),I(e,.05,0,2.9,.48,B.brass,{...H,s:[1,1,.4]})},tick(e,t,n){e.pd.rotation.z=v2(t*2.6)*.2,e.h.forEach(([e,r],i)=>{let a=-(i-4)*.21,o=a+(-[2,.6,3,2.7,2.2,1,1.3,7,.9][i]*_2/4-a)*uv(n*1.4-i*.045)+v2(t*1.5+i)*.015;e.rotation.z=o,r.rotation.z=-o})}},{id:`b_knit`,name:`Self-knitting needles`,cat:`magic`,kind:`small`,size:[1,1.15,.7],on:!0,act:[`Knit`,`Rest`],build(e,t){ov(e,[[0,0],[.3,0],[.36,.22],[.34,.24]],0,0,0,S2,{rough:1}),[[-.13,B.red],[.13,B.yolk],[0,B.green]].forEach(([t,n],r)=>{I(e,.13,t,.24,r===2?.12:-.05,n,{rough:1}),L(e,.125,.012,t,.24,r===2?.12:-.05,n,{rot:[.6+r,.5,0]})}),t.n=z(e,0,.72,0),P(t.n,.38,.32,.05,0,-.32,0,`#8d2b30`,{r:.02,rough:1});for(let e=0;e<4;e++)P(t.n,.385,.025,.055,0,-.29+e*.075,0,B.yolk,{r:.01});t.s=[-1,1].map(e=>{let n=z(t.n,e*.05,.02,.02);return R(n,.016,.52,e*.14,.09,0,B.woodL,{rot:[0,0,-e*1.05]}),I(n,.035,e*.38,.23,0,B.red),n})},tick(e,t,n){e.n.position.y=.55+n*(.2+v2(t*1.4)*.03),e.s.forEach((e,r)=>{e.rotation.z=n*v2(t*13+r*_2)*.13,e.position.x=(r?.05:-.05)+n*v2(t*13)*.02})}},{id:`b_fire`,name:`Floo fireplace`,cat:`magic`,kind:`floor`,hugsWall:!0,size:[2.75,3,1.25],on:!0,act:[`Light the fire`,`Throw Floo powder`],light:{y:.7,z:1.1,color:`#ffa04a`,power:9},surfaces:[[0,.1,2.7,.66,2.45]],build(e,t){let n=[`#a85c42`,`#b5674a`,`#9d5a44`];P(e,2.7,.16,1.25,0,0,0,`#8d8375`,{r:.03});for(let t=0;t<7;t++)[-1,1].forEach(r=>[0,1].forEach(i=>P(e,.31,.24,.8,r*(.88+i*.32),.16+t*.25,-.15,n[(t+i+ +(r>0))%3],{r:.03,rough:1})));for(let t=0;t<9;t++)P(e,.28,.34,.8,-1.16+t*.29,1.92,-.15,n[t%3],{r:.03,rough:1});P(e,1.5,1.8,.1,0,.14,-.5,`#2f2624`),P(e,2.75,.18,1,0,2.27,-.05,x2,{r:.04}),P(e,1.7,.52,.35,0,2.45,-.42,`#b5674a`,{r:.05,rough:1}),[-.2,.15].forEach((t,n)=>R(e,.085,.75,0,.27+n*.03,t,x2,{rot:[0,.3-n*.6,_2/2]}));let r=t=>[[-.3,.17],[0,.26],[.28,.19],[-.13,.15],[.14,.14]].map(([n,r],i)=>[dv(e,n,.42+r*1.4,i>2?.16:-.05,r,i>2?t[1]:t[0]),r]);t.a=r([`#ff8a2e`,`#ffd45e`]),t.b=r([`#2fc46c`,`#a8ffb0`]),W(t.v=z(e,0,.35,0),{},{s:.62,robe:`#5f7f8c`,hair:T2,glasses:`#6b5a3a`})},tick(e,t,n){e.a.forEach(([e,r],i)=>{e.visible=n>.5,fv(e,r,t,i)}),e.b.forEach(([e,r],i)=>{e.visible=n<=.5,fv(e,r*1.25,t,i)}),e.v.visible=n<.45,e.v.rotation.y=n*14,e.v.scale.setScalar(Math.max(.01,1-n*1.8)),e.v.position.z=.25*(1-n)}},{id:`b_teapot`,name:`Pouring teapot`,cat:`magic`,kind:`small`,size:[1.1,1.15,.6],act:[`Tea, please`,`Enough`],build(e,t){pv(e,B.blue,.33,0,0,`#a4622f`),t.n=z(e,-.2,0,0),I(t.n,.2,0,.19,0,`#e8a9b4`,{s:[1.1,.92,1.1],rough:.3}),I(t.n,.12,0,.35,0,`#d98b9a`,{s:[1,.4,1],rough:.3}),I(t.n,.035,0,.42,0,B.brass),F(t.n,.03,.055,.25,.26,.13,0,`#e8a9b4`,{rot:[0,0,-.75],rough:.3}),L(t.n,.1,.022,-.23,.21,0,`#d98b9a`),t.w=F(e,.018,.022,.4,.33,.22,0,`#a4622f`,{rough:.1})},tick(e,t,n){e.n.position.set(-.2+n*.17,n*.5,0),e.n.rotation.z=-n*.62+n*v2(t*2)*.03,e.w.visible=n>.85}},{id:`b_knife`,name:`Chopping knife`,cat:`magic`,kind:`small`,size:[1.1,.75,.65],on:!0,act:[`Chop`,`Stop`],build(e,t){P(e,1.05,.06,.6,0,0,0,S2,{r:.02}),R(e,.06,.26,.23,.12,0,`#ee8a3a`,{rot:[0,0,_2/2]}),[-.08,-.17,-.26,-.35].forEach((t,n)=>F(e,.06,.06,.03,t,.06+n%2*.02,n%2*.1-.02,`#f19a4d`,{rot:[0,0,n*.2]})),[0,1,2].forEach(t=>I(e,.05,-.35+t*.12,.09,.2,B.green)),t.n=z(e,.04,.12,0),P(t.n,.03,.15,.36,0,0,.05,B.steel,{...V,r:.012}),R(t.n,.032,.14,0,.11,-.24,w2,{rot:[_2/2,0,0]})},tick(e,t,n){e.n.position.y=.1+n*b2(v2(t*7))*.24,e.n.position.x=.04+n*v2(t*.8)*.08}},{id:`b_pans`,name:`Flying pans`,cat:`magic`,kind:`wall`,size:[2.5,1.75,.75],on:!0,act:[`Fly`,`Hang up`],build(e,t){P(e,2.5,.12,.1,0,1.57,-.32,x2,{r:.03}),t.n=[[.27,C2],[.21,w2],[.24,C2],[.18,w2]].map(([t,n],r)=>{let i=-.92+r*.6;R(e,.02,.1,i,1.57,-.24,B.brass,{...H,rot:[_2/2,0,0]});let a=z(e,i,1.51,-.12),o=z(a);o.rotation.set(_2/2,0,0);let s=z(o);return s.rotation.y=_2/2,s.position.z=t*2.2,e4(s,t,n),[a,i]})},tick(e,t,n){e.n.forEach(([e,r],i)=>{e.position.set(r+n*v2(t*1.1+i*1.8)*.12,1.51-n*(.18+v2(t*1.9+i*2)*.12),-.12+n*(.14+y2(t*1.4+i)*.08)),e.rotation.z=n*v2(t*2.2+i)*.4})}},{id:`b_table`,name:`Scrubbed kitchen table`,cat:`home`,kind:`floor`,size:[4,1.5,2],surfaces:[[0,0,4,2,1.5]],build(e){for(let t=0;t<4;t++)P(e,4,.13,.49,0,1.37,-.75+t*.5,t%2?`#d3a56d`:`#c99a62`,{r:.03,rough:.9});P(e,3.5,.2,1.5,0,1.18,0,S2,{r:.03}),[-1,1].forEach(t=>[-1,1].forEach(n=>ov(e,[[.09,0],[.12,.1],[.08,.3],[.14,.6],[.1,.95],[.13,1.2]],t*1.6,0,n*.68,x2)))}},{id:`b_chairA`,name:`Ladderback chair`,cat:`home`,kind:`floor`,size:[1,2,1],count:3,surfaces:[[0,.05,.9,.85,.95,9]],build(e){[-1,1].forEach(t=>{P(e,.09,1.98,.09,t*.38,0,-.4,x2,{r:.03}),P(e,.09,.9,.09,t*.38,0,.38,x2,{r:.03}),P(e,.06,.06,.75,t*.38,.4,0,x2,{r:.02})}),P(e,.92,.1,.9,0,.85,0,`#d9bd80`,{r:.04,rough:1}),[1.2,1.48,1.76].forEach(t=>P(e,.75,.13,.06,0,t,-.4,S2,{r:.025}))}},{id:`b_chairB`,name:`Painted chair`,cat:`home`,kind:`floor`,size:[1,1.9,1],count:2,surfaces:[[0,.05,.9,.85,.95,9]],build(e){let t=`#6f9aa0`;[-1,1].forEach(n=>[-1,1].forEach(r=>F(e,.045,.05,.86,n*.33,0,r*.33,t,{rot:[-r*.05,0,n*.05]}))),F(e,.46,.44,.1,0,.85,0,t),F(e,.4,.4,.06,0,.92,0,`#c2574a`,{rough:1});for(let n=0;n<5;n++)F(e,.025,.025,.75,-.3+n*.15,.94,-.38,t);P(e,.85,.2,.08,0,1.66,-.39,t,{r:.035})}},{id:`b_stool`,name:`Milking stool`,cat:`home`,kind:`floor`,size:[.75,.9,.75],count:2,surfaces:[[0,0,.75,.75,.9]],build(e){cv(3,t=>F(e,.045,.04,.8,y2(t)*.22,0,v2(t)*.22,x2,{rot:[v2(t)*.12,0,-y2(t)*.12]})),F(e,.35,.33,.12,0,.78,0,S2)}},{id:`b_armchair`,name:`Molly's armchair`,cat:`home`,kind:`floor`,size:[1.75,2.1,1.5],surfaces:[[0,.15,1,1,.92,9]],build(e){let t=`#b0653f`;P(e,1.65,.5,1.35,0,.18,0,t,{r:.12,rough:1}),P(e,1.4,1.7,.4,0,.4,-.5,t,{r:.19,rough:1}),[-1,1].forEach(n=>{P(e,.34,.95,1.3,n*.68,.2,.02,t,{r:.16,rough:1}),[-.5,.5].forEach(t=>F(e,.07,.05,.2,n*.6,0,t,x2))}),P(e,1.02,.25,1.05,0,.67,.12,`#c97b50`,{r:.1,rough:1});for(let t=0;t<9;t++)P(e,.3,.26,.05,-.31+t%3*.31,1.25+(t/3|0)*.27,-.29,E2[t*5%6],{r:.02,rough:1})}},{id:`b_dresser`,name:`Crockery dresser`,cat:`home`,kind:`floor`,hugsWall:!0,size:[2.5,3.75,1.1],surfaces:[[0,.1,2.4,.8,1.45,.62]],build(e){P(e,2.45,1.4,1.05,0,0,0,x2,{r:.04}),P(e,2.5,.1,1.1,0,1.36,0,S2,{r:.03}),[-1,1].forEach(t=>{P(e,1.08,.7,.05,t*.58,.12,.53,`#9b6739`,{r:.02}),P(e,1.08,.3,.05,t*.58,.95,.53,`#9b6739`,{r:.02}),[.75,1.1].forEach(n=>I(e,.045,t*(n>1?.58:.16),n,.58,B.brass,H)),P(e,.1,2.25,.5,t*1.17,1.44,-.27,x2,{r:.03})}),P(e,2.4,2.2,.06,0,1.45,-.5,`#7a4e2b`,{r:.02}),[2.1,2.85].forEach((t,n)=>{P(e,2.3,.08,.5,0,t,-.27,x2,{r:.02});for(let r=0;r<5;r++)(r+n)%4==3?pv(e,E2[r],-.88+r*.44,t+.08,-.2):F(e,.25,.25,.03,-.88+r*.44,t+.3,-.4,[B.white,`#a9c9dd`,`#f0d9a8`,`#e8a9b4`][(r+n*2)%4],{rot:[_2/2-.15,0,0],rough:.3})}),P(e,2.5,.16,.6,0,3.6,-.24,S2,{r:.04}),[-.8,-.3,.3,.8].forEach((t,n)=>{let r=z(e,t,2.02,0);pv(r,E2[n],0,0,-.1),r.scale.setScalar(.7),r.position.y=1.86})}},{id:`b_shelf`,name:`Wonky shelf`,cat:`home`,kind:`wall`,size:[2.5,.4,.75],count:2,surfaces:[[0,0,2.5,.75,.4]],build(e){P(e,2.5,.1,.75,0,.3,0,S2,{r:.03}),[-.85,.8].forEach((t,n)=>P(e,.1,.34,.4,t,0,-.17,x2,{r:.04,rot:[0,0,n?.08:-.06]}))}},{id:`b_rug`,name:`Patchwork rug`,cat:`home`,kind:`rug`,size:[4,.04,2.5],build(e){P(e,4,.025,2.5,0,0,0,x2,{r:.012,rough:1});for(let t=0;t<40;t++)P(e,.48,.034,.46,-1.715+t%8*.49,0,-.94+(t/8|0)*.47,E2[(t*7+(t/8|0))%6],{r:.014,rough:1})}},{id:`b_window`,name:`Window & flying car`,cat:`home`,kind:`wall`,size:[2.25,2,.4],surfaces:[[0,.05,2.1,.3,.12,1.6]],build(e,t){P(e,2,1.8,.03,0,.12,-.18,`#9fcdea`,{glow:.25,r:.01}),I(e,.6,-.4,.2,-.155,`#8fb56a`,{half:!0,s:[1,.75,.03]}),I(e,.6,.45,.14,-.15,`#7da65c`,{half:!0,s:[.9,.7,.03]}),[[-.5,1.5],[.4,1.3]].forEach(([t,n])=>[-1,0,1].forEach(r=>I(e,.14-b2(r)*.03,t+r*.14,n,-.15,`#ffffff`,{s:[1,.8,.1]})));let n=t.n=z(e,0,1,-.1);n.scale.z=.15;let r=`#8ed0dc`;P(n,.52,.13,.4,0,-.06,0,r,{r:.05}),P(n,.28,.13,.36,-.03,.05,0,r,{r:.05}),[-.1,.05].forEach(e=>P(n,.1,.08,.1,e,.07,.17,`#e6f6fb`,{r:.02})),[-.15,.15].forEach(e=>{F(n,.06,.06,.1,e,-.11,.2,w2,{rot:[_2/2,0,0]})}),I(n,.03,.27,0,.1,`#fff3b0`,{glow:1}),[-1,1].forEach(t=>P(e,.15,1.9,.14,+t,.08,-.1,S2,{r:.03})),P(e,2.2,.15,.16,0,1.84,-.1,S2,{r:.03}),P(e,2.25,.12,.4,0,0,0,S2,{r:.03}),P(e,.06,1.8,.05,0,.12,-.04,S2,{r:.02}),[-1,1].forEach(t=>{for(let n=0;n<4;n++)R(e,.07,1.25-n*.1,t*(.98-n*.1),1.15+n*.05,.05,n%2?`#e0c08a`:`#c2574a`,{rough:1,s:[.8,1,.8]})})},tick(e,t){let n=(t*.09+e.seed)%1;e.n.visible=n<.75,e.n.position.set(-.75+n/.75*1.5,1.02+v2(n*14)*.13,-.1),e.n.rotation.z=y2(n*14)*.16}},{id:`b_breakfast`,name:`Full breakfast`,cat:`clutter`,kind:`small`,size:[.75,.2,.75],count:3,build(e){F(e,.35,.22,.05,0,0,0,B.white,{rough:.3}),F(e,.12,.13,.02,-.1,.05,.08,B.white),I(e,.05,-.1,.075,.08,B.yolk,{s:[1,.6,1]}),[0,1].forEach(t=>R(e,.038,.16,.1+t*.085,.09,-.02,`#a4552f`,{rot:[_2/2,0,.3]})),P(e,.2,.035,.16,-.08,.05,-.14,`#dba55e`,{r:.015}),I(e,.05,.03,.08,.2,B.red)}},{id:`b_toast`,name:`Mountain of toast`,cat:`clutter`,kind:`small`,size:[.75,.5,.75],build(e){F(e,.34,.24,.05,0,0,0,B.blue,{rough:.3});for(let t=0;t<9;t++)P(e,.3,.05,.28,y2(t*2.4)*(.13-t*.012),.05+t*.045,v2(t*2.4)*(.13-t*.012),t%2?`#dba55e`:`#e6b872`,{r:.02,rot:[0,t*.7,0]})}},{id:`b_jam`,name:`Jam & marmalade`,cat:`clutter`,kind:`small`,size:[.85,.4,.4],build(e){[[-.26,`#8c2f45`],[0,`#e08a2c`],[.26,`#5b3f7a`]].forEach(([t,n],r)=>{F(e,.11,.11,.22,t,0,0,n,{rough:.2}),F(e,.125,.14,.07,t,.22,0,E2[r],{rough:1}),P(e,.13,.1,.02,t,.06,.105,B.cream,{r:.006})})}},{id:`b_floo`,name:`Floo powder pot`,cat:`clutter`,kind:`small`,size:[.6,.6,.6],build(e){ov(e,[[0,0],[.18,0],[.25,.18],[.2,.38],[.24,.45]],0,0,0,`#7f6a55`,{rough:.6}),I(e,.19,0,.4,0,`#4fae74`,{s:[1,.6,1],rough:1}),U(e,`FLOO`,.26,.12,0,.2,.256,{ink:`#f0e3b8`})}},{id:`b_howler`,name:`Howler`,cat:`clutter`,kind:`small`,size:[.8,.95,.5],act:[`Open it`,`Hide it`],shriek:!0,build(e,t){let n=t.n=z(e,0,.02,0);P(n,.56,.38,.05,0,0,0,B.red,{r:.015}),t.f=z(n,0,.36,.02),P(t.f,.4,.4,.02,0,-.2,0,B.redD,{r:.008,rot:[0,0,_2/4],s:[1,1,1]}),t.f.scale.set(1,.62,1),t.m=P(n,.3,.1,.05,0,.09,.03,`#4a1512`,{r:.02}),[-1,0,1].forEach(e=>F(n,.035,0,.06,e*.08,.14,.06,B.white,{seg:4})),[-1,1].forEach(e=>I(n,.035,e*.1,.27,.04,`#2b1010`)),I(n,.05,0,.13,.03,B.redD,{s:[1,1,.5]})},tick(e,t,n){e.n.position.y=.02+n*.3,e.n.rotation.z=n*v2(t*24)*.09,e.m.scale.y=.3+n*(1+v2(t*19)*.7),e.f.rotation.x=-n*.5}},{id:`b_prophet`,name:`Daily Prophet`,cat:`clutter`,kind:`small`,size:[.9,.1,.75],build(e){P(e,.8,.045,.64,0,0,0,`#efe6cf`,{r:.015,rough:1}),U(e,`DAILY PROPHET`,.7,.13,0,.05,-.22,{rot:[-_2/2,0,0]}),U(e,`FLYING CAR
MYSTIFIES
MUGGLES`,.32,.3,-.19,.05,.08,{rot:[-_2/2,0,0]}),P(e,.3,.012,.3,.2,.042,.08,`#a7a090`,{r:.003})}},{id:`b_wireless`,name:`Wizarding wireless`,cat:`clutter`,kind:`small`,size:[.9,1.05,.5],act:[`Tune in`,`Switch off`],build(e,t){t.n=z(e),P(t.n,.8,.58,.4,0,0,0,x2,{r:.14}),F(t.n,.17,.17,.02,-.15,.3,.205,`#e0c08a`,{rot:[_2/2,0,0],rough:1}).position.y=.32,[-.08,0,.08].forEach(e=>P(t.n,.3,.02,.02,-.15,.31+e,.215,`#7a4e2b`,{r:.006})),[.2,.42].forEach(e=>F(t.n,.05,.05,.05,.22,e,.21,B.brass,{...H,rot:[_2/2,0,0]}).position.y=e),t.t=[0,1].map(t=>{let n=z(e,0,.6,.1);return I(n,.04,0,0,0,B.dark,{s:[1.2,.8,1]}),F(n,.01,.01,.16,.04,0,0,B.dark),n})},tick(e,t,n){e.n.scale.y=1+n*b2(v2(t*6))*.05,e.t.forEach((e,r)=>{let i=(t*.5+r/2)%1;e.visible=n>.3,e.position.set((r?.22:-.2)+v2(i*7)*.05,.6+i*.35,.1)})}},{id:`b_plugs`,name:`Arthur's Muggle plugs`,cat:`clutter`,kind:`small`,size:[.95,.45,.65],build(e){P(e,.9,.22,.6,0,0,0,`#c9ab7e`,{r:.02,rough:1});for(let t=0;t<7;t++){let n=z(e,-.3+t%4*.2,.24,t<4?-.12:.14);n.rotation.set(t*.4,t,t*.6),P(n,.12,.1,.08,0,0,0,t%3?B.white:w2,{r:.03}),[-1,1].forEach(e=>P(n,.015,.06,.03,e*.03,.09,0,B.brass,{...H,r:.005}))}U(e,`PLUGS`,.45,.14,0,.12,.304,{ink:`#7c2f22`})}},{id:`b_duck`,name:`Rubber duck`,cat:`clutter`,kind:`small`,size:[.45,.45,.5],build(e){I(e,.17,0,.15,-.02,B.yolk,{s:[1,.85,1.2],rough:.3}),I(e,.12,0,.32,.08,B.yolk,{rough:.3}),I(e,.05,0,.3,.2,`#ee8a3a`,{s:[1.2,.5,1]}),[-1,1].forEach(t=>I(e,.018,t*.055,.35,.185,B.dark))}},{id:`b_spells`,name:`Household spellbooks`,cat:`clutter`,kind:`small`,size:[1.15,.6,.45],build(e){[`#c2574a`,`#6f9aa0`,`#d9a441`,`#8fae7e`,`#a9739a`].forEach((t,n)=>n4(e,-.4+n*.145,0,0,t,.13,.42+n%3*.05)),n4(e,.4,.01,0,`#35523f`,.12,.45,.28)}},{id:`b_pumpkin`,name:`Garden pumpkin`,cat:`clutter`,kind:`small`,size:[.75,.65,.75],count:2,build(e){cv(8,t=>I(e,.2,y2(t)*.15,.22,v2(t)*.15,t%1.5>.7?`#e5842f`:`#dd7826`,{s:[.95,1.1,.95]})),F(e,.03,.05,.16,0,.42,0,`#6d7d3f`,{rot:[0,0,.25]})}},{id:`b_wellies`,name:`Row of wellies`,cat:`clutter`,kind:`floor`,size:[1.75,.7,.75],build(e){[[B.green,-.6,1],[B.red,0,.8],[`#d9a441`,.52,.65]].forEach(([t,n,r])=>[-1,1].forEach(i=>{let a=z(e,n+i*.12*r,0,0);a.scale.setScalar(r),F(a,.11,.1,.55,0,.05,-.08,t,{rough:.35}),I(a,.12,0,.09,.08,t,{s:[.9,.75,1.5],rough:.35}),F(a,.095,.095,.01,0,.6,-.08,w2)}))}},{id:`b_brooms`,name:`Broom bucket`,cat:`clutter`,kind:`floor`,size:[1,2.6,1],build(e){F(e,.36,.28,.6,0,0,0,`#8d9aa3`,{...V,rough:.5}),L(e,.36,.025,0,.6,0,`#707c85`,{...V,rot:[_2/2,0,0]}),[[.1,.06,.1],[-.12,.03,-.12],[0,-.12,.02]].forEach(([t,n,r],i)=>{let a=z(e,t,.1,n);a.rotation.set(n*.7,0,-r),F(a,.03,.03,1.65,0,0,0,i?S2:x2),F(a,.14,.05,.6,0,1.6,0,`#c9a35c`,{rough:1}),L(a,.065,.02,0,1.66,0,E2[i],{rot:[_2/2,0,0]})})}},r4(`b_molly`,`Molly Weasley`,{s:1.18,wide:1.25,robe:`#a9739a`,front:`#e0c08a`,apron:`#f0e3c8`,style:`curls`},[1.75,2.6,1.5]),r4(`b_arthur`,`Arthur Weasley`,{s:1.28,robe:`#5f7f55`,front:`#c9ab7e`,tie:[`#8c5a30`,`#d9a441`],glasses:`#6b5a3a`,hat:`#5a4a35`},[1.75,3.2,1.5]),{...Ev,id:`b_harry`,name:`Harry`,build(e,t){W(e,t,{...Tv.harry,robe:`#2f6446`,front:null,tie:null,letter:t4(`H`,`#f0d58c`)})}},{...Ev,id:`b_ron`,name:`Ron`,build(e,t){W(e,t,{...Tv.ron,robe:`#8d2b30`,front:null,tie:null,letter:t4(`R`,`#f0d58c`)})}},r4(`b_fred`,`Fred`,{s:1.05,robe:`#2d4f8c`,letter:t4(`F`,`#f7bf47`),style:`fringe`}),r4(`b_george`,`George`,{s:1.05,robe:`#2d4f8c`,letter:t4(`G`,`#f7bf47`),style:`fringe`}),r4(`b_ginny`,`Ginny`,{s:.9,robe:`#e58fa3`,style:`long`}),{id:`b_errol`,name:`Errol`,cat:`people`,kind:`small`,size:[.85,.85,.95],alive:!0,act:[`Crash land`,`Dust off`],build(e,t){ty(e,t,`#a59a8c`,`#cabfae`),F(e,.03,.03,.01,.3,0,.3,`#a59a8c`)},tick(e,t,n){ny(e,t,0),e.owl.rotation.x=n*1.45,e.owl.position.set(0,n*.17,-n*.35),e.wg.forEach((e,t)=>{e.rotation.z=(t?1:-1)*n*1.3})}},{id:`b_scabbers`,name:`Scabbers`,cat:`people`,kind:`small`,size:[.5,.35,.8],alive:!0,build(e,t){let n=`#a08a76`;I(e,.15,0,.13,-.05,n,{s:[.95,.85,1.35],rough:1}),t.h=z(e,0,.16,.15),I(t.h,.1,0,0,0,n,{s:[.9,.85,1.2],rough:1}),I(t.h,.02,0,0,.125,B.pink),[-1,1].forEach(e=>{I(t.h,.05,e*.075,.08,-.03,B.pink,{s:[1,1,.4]}),I(t.h,.016,e*.045,.03,.09,B.dark)}),R(e,.014,.26,.04,.03,-.25,B.pink,{rot:[_2/2,0,.3]})},tick(e,t){e.h.position.y=.16+v2(t*9)*.006,e.h.rotation.y=v2(t*.9)*.4}},{id:`b_gnome`,name:`Garden gnome`,cat:`people`,kind:`small`,size:[.65,.9,.6],alive:!0,act:[`Spin it`,`Let go`],build(e,t){let n=`#b08a62`,r=t.n=z(e);I(r,.24,0,.6,0,n,{s:[1,1.05,.95],rough:1}),I(r,.15,0,.27,0,n,{s:[1,1.15,.9],rough:1}),[-1,1].forEach(e=>{I(r,.08,e*.09,.06,.05,n,{s:[.9,.6,1.5]}),R(r,.035,.16,e*.18,.32,.03,n,{rot:[0,0,e*.7]}),I(r,.028,e*.08,.64,.21,B.dark),I(r,.06,e*.24,.58,0,n,{s:[.5,1.2,.8]})}),I(r,.06,0,.56,.24,`#c49a70`),P(r,.14,.03,.02,0,.46,.205,`#5e3a26`,{r:.008})},tick(e,t,n){e.n.rotation.y=n*t*11+v2(t*.7)*.3*(1-n),e.n.rotation.z=n*.18}},{id:`b_jumpers`,name:`Weasley jumpers`,cat:`walls`,kind:`wall`,size:[3,1.35,.25],build(e,t){R(e,.012,2.9,0,1.25,0,`#d9c9a8`,{rot:[0,0,_2/2]}),t.n=[[`P`,`#35523f`],[`F`,`#2d4f8c`],[`R`,`#8d2b30`],[`H`,`#2f6446`]].map(([t,n],r)=>{let i=z(e,-1.08+r*.72,1.25,0);return P(i,.42,.62,.09,0,-.72,0,n,{r:.04,rough:1}),[-1,1].forEach(e=>{P(i,.15,.55,.08,e*.26,-.68,0,n,{r:.035,rough:1,rot:[0,0,e*.22]}),P(i,.03,.12,.05,e*.14,-.08,.02,S2,{r:.01})}),P(i,.43,.06,.1,0,-.74,0,`#f0d58c`,{r:.02}),U(i,t,.26,.3,0,-.38,.048,{ink:`#f0d58c`}),i})},tick(e,t){e.n.forEach((e,n)=>{e.rotation.z=v2(t*.9+n)*.03})}},{id:`b_photo`,name:`Family photo`,cat:`walls`,kind:`wall`,size:[2,1.25,.2],build(e,t){P(e,2,1.25,.1,0,0,-.05,x2,{r:.04}),P(e,1.76,1.01,.03,0,.12,0,`#d9c49a`,{r:.01}),t.n=[[-.65,.42,.13],[-.4,.62,.14],[-.14,.7,.15],[.14,.66,.15],[.42,.6,.14],[.66,.42,.13],[-.24,.36,.12],[.08,.34,.11],[.36,.34,.11]].map(([t,n,r],i)=>{let a=z(e,t,n,.02);return a.scale.z=.12,I(a,r*1.1,0,-r*1.2,0,i4[i][1]),I(a,r,0,0,.2,`#f3c9a2`),I(a,r*1.05,0,r*.3,.1,T2),[-1,1].forEach(e=>I(a,r*.12,e*r*.35,-r*.05,.2+r,`#2b2430`)),[a,n]})},tick(e,t){e.n.forEach(([e,n],r)=>{e.position.y=n+b2(v2(t*1.6+r))*.03,e.rotation.z=v2(t*1.3+r*2)*.1})}},{id:`b_herbs`,name:`Drying herbs`,cat:`walls`,kind:`wall`,size:[2,1.1,.35],build(e){R(e,.03,1.85,0,1.03,0,x2,{rot:[0,0,_2/2]}),[[`#7d9a5a`,-.75],[`#a98ad0`,-.38],[`#8fae7e`,0],[`#e5d9c0`,.38],[`#c2574a`,.75]].forEach(([t,n],r)=>{F(e,.02,.02,.2,n,.82,0,`#d9c9a8`);for(let i=0;i<8;i++)I(e,r===3?.075:.06,n+y2(i*2.4)*.07,.75-i*.07,v2(i*2.4)*.07,t,{s:r===4?[.5,1.5,.5]:[1,1.1,1],rough:1})})}},{id:`b_lamp`,name:`Oil lamp`,cat:`walls`,kind:`wall`,size:[.6,1.1,.7],count:2,on:!0,act:[`Light`,`Put out`],light:{y:.7,z:.4,color:`#ffc46b`,power:6},build(e,t){F(e,.14,.14,.05,0,.3,-.32,B.brass,{...H,rot:[_2/2,0,0]}).position.y=.32,R(e,.025,.24,0,.32,-.15,B.brass,{...H,rot:[_2/2,0,0]}),ov(e,[[0,0],[.12,.03],[.17,.14],[.08,.24]],0,.18,.05,B.brass,H),t.f=dv(e,0,.6,.05,.06),ov(e,[[.09,0],[.16,.16],[.13,.32],[.07,.55]],0,.42,.05,`#fff`).material=I(e,.02,0,.2,.05,`#fff4d8`,{opacity:.35,rough:.05}).material},tick(e,t,n){e.f.visible=n>.1,fv(e.f,.06*n,t,e.seed)}},{id:`b_sampler`,name:`Home sweet Burrow`,cat:`walls`,kind:`wall`,size:[1.5,1.1,.2],build(e){P(e,1.5,1.1,.1,0,0,-.05,`#9b6739`,{r:.04}),P(e,1.3,.9,.03,0,.1,0,B.cream,{r:.01,rough:1}),U(e,`Home sweet
Burrow`,1.05,.5,0,.6,.018,{ink:`#a02c2c`}),[-.45,-.15,.15,.45].forEach((t,n)=>I(e,.05,t,.22,.02,E2[n],{s:[1,1,.3]}))}}],example:[[`b_rug`,.8,3.1,0],[`b_clock`,-4.1,-4.5,0],[`b_sink`,-2,-4.375,0],[`b_stove`,.2,-4.375,0],[`b_dresser`,2.6,-4.45,0],[[`b_plugs`,-.65,0,0],[`b_floo`,.4,0,0]],[`b_brooms`,4.4,-4.45,0],[`b_fire`,-4.375,-1.5,1],[[`b_wireless`,.75,0,0],[`b_duck`,-.9,0,0]],[`b_armchair`,-4.2,1.1,1],[`b_knit`,-4.2,2.6,1],[`b_wellies`,-4.6,4.1,1],[`b_table`,.8,-.6,0],[[`b_breakfast`,-1.4,.62,0],[`b_breakfast`,-.4,.62,0],[`b_breakfast`,.6,.62,0],[`b_toast`,1.55,.6,0],[`b_teapot`,-1.35,-.06,0],[`b_knife`,-1.35,-.67,0],[`b_jam`,-.2,0,0],[`b_prophet`,-.2,-.6,0],[`b_howler`,.68,-.05,0],[`b_errol`,1.54,-.45,0]],[`b_chairA`,-.2,-2.15,0],[`b_chairA`,1.8,-2.15,0],[`b_chairA`,3.4,-.6,3],[`b_chairB`,-.4,.95,2],[`b_chairB`,.8,.95,2],[`b_stool`,2,.95,0],[`b_molly`,-2.2,-2.4,0],[`b_arthur`,3.95,-2.5,0],[`b_harry`,-2.1,1.2,0],[`b_ron`,-.9,2.6,0],[`b_ginny`,.6,2.6,0],[`b_fred`,2.2,2.7,0],[`b_george`,3.6,2.7,0],[`b_scabbers`,-.1,3.9,0],[`b_gnome`,4.5,1.2,0],[`b_pumpkin`,4.5,4.4,0],[`b_pumpkin`,3.6,4.5,0],[`b_stool`,-2.6,3.6,0],[`b_pans`,.05,3.55,0,`wall`],[`b_herbs`,-2.2,4.2,0,`wall`],[`b_lamp`,4.4,3,0,`wall`],[`b_window`,.8,3.05,1,`wall`],[`b_photo`,-1.4,3.5,1,`wall`],[`b_sampler`,-3.2,3,1,`wall`],[`b_jumpers`,3.5,3.6,1,`wall`],[`b_lamp`,2.21,2.15,1,`wall`],[`b_shelf`,3.75,2,1,`wall`],[[`b_spells`,-.5,0,0]]]},{PI:s4,sin:c4,cos:l4,abs:u4}=Math,d4=`#7d5433`,f4=`#b5814f`,p4=`#4f3624`,m4=`#c87345`,h4=`#46424c`,g4=`#2b2430`,_4=`#e5842f`,v4=`#d97526`,y4=`#5f8a48`,b4=[`#8c4a3f`,`#c99a4a`,`#5f7f77`,`#7d8f5c`,`#7a5a76`,`#d6b98a`],x4=`#a5372f`,S4=`#4d5f58`,C4=`#7d9484`;function w4(e,t,n=0,r=0,i=0){cv(10,(a,o)=>I(e,t*.52,n+l4(a)*t*.46,r+t*.68,i+c4(a)*t*.46,o%2?_4:v4,{s:[1,1.28,1],rough:.6})),F(e,t*.07,t*.13,t*.36,n,r+t*1.24,i,`#6d7d3f`,{rot:[0,0,.3]})}var T4=(e,t,n,r,i)=>{I(e,i,t,n,r,y4,{s:[1.2,.18,1],rough:.9}),I(e,i*.7,t+i*.8,n+.01,r+i*.3,`#739f57`,{s:[1.1,.18,1]})};function E4(e,t){let n=t.d=z(e);I(n,.13,0,.1,0,S4,{rough:.6}),R(n,.055,.16,0,.26,.03,S4);let r=t.dh=z(n,0,.4,.05);I(r,.105,0,0,0,S4),I(r,.07,0,-.025,.1,C4,{s:[.9,.7,1.2]}),[-1,1].forEach(e=>{I(r,.032,e*.065,.035,.07,`#ffb03a`,{glow:.5}),I(r,.014,e*.07,.035,.1,g4),F(r,0,.022,.1,e*.05,.07,-.05,B.cream,{seg:6,rot:[-.5,0,0]}),I(r,.01,e*.025,-.01,.18,g4)}),t.dw=[-1,1].map(e=>{let t=z(n,e*.09,.2,-.04);return[0,1,2].forEach(n=>R(t,.013,.2,e*(.09+n*.012),.08-n*.07,0,S4,{rot:[0,0,-e*(.8+n*.4)]})),I(t,.11,e*.1,.03,-.005,C4,{s:[1,.85,.12]}),t})}function e3(e,t,n,r,i,a=1){let o=z(e,n,r,i);o.scale.setScalar(a),t.eg=o,I(o,.3,0,.3,0,`#3d3a44`,{half:!0,s:[1,1,1],rot:[s4,0,0],rough:.35,metal:.25}),t.top=z(o,0,.3,0),I(t.top,.3,0,0,0,`#3d3a44`,{half:!0,s:[1,1.4,1],rough:.35,metal:.25});for(let e=0;e<26;e++){let n=-.8+e/25*1.7,r=Math.sqrt(Math.max(0,1-n*n)),i=e*2.4,a=n>0;I(a?t.top:o,.042,l4(i)*r*.29,(a?0:.3)+n*(a?.41:.29),c4(i)*r*.29,e%3?`#5a4f63`:`#8a5a4a`,{rough:.3,metal:.3})}}var t3={id:`hagrid`,name:`Hagrid's hut`,height:6,day:`#c9cfa6`,night:`#1f2e33`,done:`All set. Put the kettle on, and mind the egg!`,cats:[[`beasts`,`Beasts`],[`hut`,`The hut`],[`giant`,`Giant things`],[`patch`,`Pumpkin patch`],[`tea`,`Tea & treats`],[`people`,`People`],[`walls`,`On the wall`]],catalog:[{id:`d_fang`,name:`Fang`,cat:`beasts`,kind:`floor`,size:[1.25,2,2.5],alive:!0,act:[`Good boy!`,`Sit, Fang`],build(e,t){let n=`#7b7d86`,r=`#9c9da5`,i={rough:.95};t.b=z(e),I(t.b,.42,0,.92,-.2,n,{...i,s:[.88,.95,1.6]}),I(t.b,.4,0,.98,.25,n,{...i,s:[.9,1.08,.95]}),I(t.b,.24,0,.88,.5,r,{...i,s:[.8,1.1,.6]}),[[-1,.35],[1,.35],[-1,-.62],[1,-.62]].forEach(([t,a])=>{R(e,.115,.48,t*.23,.38,a,n,i),I(e,.14,t*.23,.09,a+.08,r,{...i,s:[.95,.65,1.35]})}),R(t.b,.2,.3,0,1.3,.5,n,{...i,rot:[.55,0,0]}),L(t.b,.215,.045,0,1.24,.47,x4,{rot:[s4/2+.5,0,0]}),I(t.b,.055,0,1.12,.7,B.brass,H);let a=t.h=z(t.b,0,1.56,.66);I(a,.28,0,0,0,n,{...i,s:[1,.95,1.05]}),P(a,.33,.24,.36,0,-.2,.28,r,{r:.11,...i}),[-1,1].forEach(e=>{I(a,.125,e*.12,-.17,.32,r,{...i,s:[.8,1.15,1.1]}),I(a,.047,e*.12,.06,.235,g4,{rough:.2}),P(a,.12,.025,.04,e*.13,.13,.225,n,{r:.01,rot:[0,0,-e*.35]}),I(z(a,e*.24,.1,-.02),.16,e*.045,-.17,.02,`#63656e`,{...i,s:[.45,1.35,.9]})}),I(a,.075,0,0,.47,g4,{s:[1.2,.8,.8],rough:.25}),t.tg=P(a,.12,.26,.035,0,-.38,.42,`#e58a94`,{r:.016}),t.dr=I(a,.022,.13,-.3,.42,`#d5edf5`,{rough:.05}),t.t=z(t.b,0,1.08,-.82),R(t.t,.055,.42,0,.2,-.08,n,{...i,rot:[-.4,0,0]})},tick(e,t,n){e.t.rotation.z=c4(t*(3+n*13))*(.2+n*.4),e.b.position.y=n*u4(c4(t*6))*.05,e.h.rotation.z=c4(t*.7)*.1+n*.2,e.h.rotation.y=c4(t*.45)*.3*(1-n),e.tg.scale.y=.25+n*(.75+c4(t*9)*.1);let r=t*.35%1;e.dr.position.y=-.3-r*r*.5,e.dr.visible=r<.85}},{id:`d_egg`,name:`Dragon egg`,cat:`beasts`,kind:`small`,size:[.8,.85,.8],count:3,act:[`Hatch!`,`Back in the shell`],light:{y:.6,z:.3,color:`#ff9b45`,power:2},build(e,t){ov(e,[[0,0],[.26,.02],[.36,.13],[.33,.16]],0,0,0,`#c9a35c`,{rough:1});for(let t=0;t<12;t++)R(e,.014,.26,l4(t*2.4)*.28,.12,c4(t*2.4)*.28,`#dcbb75`,{rot:[s4/2,0,t*1.7]});e3(e,t,0,.06,0),E4(e,t),t.dy=.12},tick:function(e,t,n){e.eg.rotation.z=c4(t*13+e.seed)*.05*Math.max(0,c4(t*.9+e.seed)),e.top.position.y=.3+n*.42,e.top.rotation.z=-n*.35,e.d.visible=n>.03,e.d.scale.setScalar(.4+n*.6),e.d.position.y=e.dy+n*.16,e.dh.rotation.y=c4(t*1.4)*.5,e.dw.forEach((e,r)=>{e.rotation.z=(r?1:-1)*(.2+c4(t*9)*.35*n)})}},{id:`d_buckbeak`,name:`Buckbeak`,cat:`beasts`,kind:`floor`,size:[2.25,3,3],alive:!0,act:[`Bow politely`,`Stand tall`],build(e,t){let n=`#a3a5ad`,r=`#777a85`,i={rough:.95};I(e,.52,0,1.22,-.45,`#8d8278`,{...i,s:[.85,.9,1.4]}),[-1,1].forEach(t=>{R(e,.12,.72,t*.27,.62,-.9,`#8d8278`,i),F(e,.12,.15,.16,t*.27,0,-.88,h4)}),R(e,.05,.7,0,1,-1.2,r,{...i,rot:[.25,0,0],s:[1.8,1,1.4]});let a=t.n=z(e,0,1.2,-.2);I(a,.5,0,.1,.4,n,{...i,s:[.92,1.1,.95]});for(let e=0;e<14;e++)I(a,.13,l4(e*2.4)*.3,0+e%5*.09,.7-u4(l4(e*2.4))*.18,e%2?`#b9bbc2`:n,{...i,s:[.8,1.2,.5]});t.l=[-1,1].map(t=>{let n=z(e,t*.25,1.05,.35);return R(n,.09,.8,0,-.5,0,B.honey,{rough:.7}),[-1,0,1].forEach(e=>R(n,.035,.14,e*.08,-.99,.12,g4,{rot:[1.3,0,0]})),n}),R(a,.21,.55,0,.72,.62,n,{...i,rot:[.35,0,0]});let o=t.h=z(a,0,1.17,.78);I(o,.27,0,0,0,`#b9bbc2`,{...i,s:[.95,.95,1.1]}),F(o,.13,.02,.4,0,-.27,.36,`#4f4a52`,{rot:[-1.05,0,0],rough:.35}),[-1,1].forEach(e=>{I(o,.055,e*.19,.05,.17,`#f08a2c`,{rough:.15}),I(o,.028,e*.215,.05,.205,g4)}),[0,1,2,3].forEach(e=>R(o,.05,.2,0,.18-e*.12,-.23-e*.02,r,{...i,rot:[-.9,0,0]})),t.w=[-1,1].map(e=>{let t=z(a,e*.4,.38,.05);for(let a=0;a<6;a++)R(t,.075,.95-a*.09,e*(.06+a*.018),.05-a*.075,-.4+a*.02,a%2?n:r,{...i,rot:[1.35,0,0],s:[.55,1,1.2]});return t})},tick(e,t,n){e.n.rotation.x=n*.42,e.h.rotation.x=n*.35+c4(t*.8)*.05,e.h.rotation.y=c4(t*.5)*.35*(1-n),e.l[0].rotation.x=-n*.9,e.w.forEach((e,r)=>{e.rotation.z=(r?-1:1)*-(.06+c4(t*1.3)*.04+n*.3)})}},{id:`d_book`,name:`Monster Book of Monsters`,cat:`beasts`,kind:`small`,size:[.95,.7,1],alive:!0,act:[`Unbuckle`,`Stroke the spine`],build(e,t){let n=`#6d5237`;P(e,.8,.14,.62,0,0,0,n,{r:.05,rough:1}),P(e,.72,.1,.55,0,.12,.01,B.cream,{r:.02});let r=t.n=z(e,0,.2,-.3);P(r,.8,.13,.62,0,0,.3,n,{r:.05,rough:1});for(let e=0;e<22;e++)I(r,.075,-.34+e*.618%1*.68,.11,.03+e*.377%1*.54,e%2?n:`#80623f`,{s:[.8,.8,1.3],rough:1});[-.21,-.07,.07,.21].forEach((e,t)=>{I(r,.055,e,.18,.5-t%2*.05,B.white),I(r,.026,e,.2,.545-t%2*.05,g4)});for(let e=0;e<7;e++)F(r,.03,0,.1,-.3+e*.1,-.07,.59,B.white,{seg:5});P(e,.13,.04,.3,0,.12,.35,`#d1525c`,{r:.018})},tick(e,t,n){e.n.rotation.x=-n*u4(c4(t*7))*.75}},{id:`d_niffler`,name:`Niffler`,cat:`beasts`,kind:`small`,size:[.8,.6,.75],alive:!0,act:[`Show it gold`,`Hide the gold`],build(e,t){let n=`#3a3640`,r=t.n=z(e,-.08,0,-.05);I(r,.2,0,.2,0,n,{s:[1,1,1.1],rough:1}),I(r,.15,0,.36,.13,n,{rough:1}),I(r,.075,0,.32,.29,`#c9a08c`,{s:[1.1,.5,1.3]}),[-1,1].forEach(e=>{I(r,.022,e*.075,.4,.25,B.dark,{rough:.1}),I(r,.055,e*.15,.1,.2,`#c9a08c`,{s:[1,.6,1.3]})});for(let t=0;t<8;t++)F(e,.055,.055,.018,.22+l4(t*2.4)*.09,t*.012,.18+c4(t*2.4)*.08,B.brass,{...H,rot:[c4(t)*.25,0,l4(t)*.25]})},tick(e,t,n){e.n.position.x=-.08+n*.1,e.n.position.y=n*u4(c4(t*9))*.05,e.n.rotation.y=.4+c4(t*(.8+n*8))*.3}},{id:`d_skrewt`,name:`Crate of Skrewts`,cat:`beasts`,kind:`small`,size:[1.1,.7,1],act:[`Poke with a stick`,`Back away`],build(e,t){P(e,1,.06,.7,0,0,0,d4),[.08,.27].forEach(t=>{[-1,1].forEach(n=>{P(e,1.05,.14,.05,0,t,n*.35,f4,{r:.015}),P(e,.05,.14,.7,n*.5,t,0,f4,{r:.015})})}),t.s=[-.27,.05,.32].map((t,n)=>{let r=z(e,t,.18,n%2*.16-.08);[0,1,2].forEach(e=>I(r,.11-e*.012,0,0,-e*.09,e%2?`#a89a86`:`#8f8371`,{rough:.4}));let i=dv(r,0,0,-.34,.055,`#ff9b3a`);return i.rotation.x=s4/2,[r,i]}),U(e,`DO NOT PAT`,.75,.13,0,.34,.378,{ink:`#7c2f22`})},tick(e,t,n){e.s.forEach(([e,r],i)=>{e.position.y=.2+n*u4(c4(t*6+i*2))*.22,e.rotation.y=i+c4(t*1.2+i)*.4,r.visible=n>.2&&c4(t*8+i*2)>-.2})}},{id:`d_fire`,name:`Hearth & egg cauldron`,cat:`hut`,kind:`floor`,hugsWall:!0,size:[2.75,3.5,1.5],on:!0,act:[`Light the fire`,`Put it out`],light:{y:.8,z:1.2,color:`#ff9b45`,power:10},surfaces:[[0,.1,2.6,.7,2.6,1]],build(e,t){let n=[`#8f8a80`,`#7f7a72`,`#9c968a`,`#868178`];P(e,2.75,.16,1.45,0,0,0,`#6e6a63`,{r:.05,rough:1});for(let t=0;t<6;t++)[-1,1].forEach(r=>I(e,.33,r*(1+t%2*.03),.38+t*.33,-.2,n[(t+(r>0?2:0))%4],{s:[1.02,.62,1.45],rough:1}));P(e,1.6,2.2,.1,0,.14,-.66,`#2c2725`),P(e,2.5,.3,.95,0,2.12,-.2,`#7f7a72`,{r:.08,rough:1}),P(e,2.75,.2,1.15,0,2.4,-.1,d4,{r:.06}),[-.18,.12].forEach((t,n)=>R(e,.1,.85,0,.27,t,p4,{rot:[0,.3-n*.6,s4/2]})),t.f=[[-.3,.17],[0,.23],[.3,.17],[-.12,.13],[.15,.13]].map(([t,n],r)=>[dv(e,t,.33+n*1.3,r>2?.2:0,n,r>2?`#ffd45e`:`#ff8a2e`),n]),F(e,.02,.02,.75,0,1.55,0,h4),ov(e,[[0,0],[.24,.03],[.42,.22],[.4,.46],[.36,.5],[.42,.55]],0,.98,.05,h4,{...V,rough:.55}),L(e,.4,.02,0,1.5,.05,h4,{arc:s4,...V});let r={};e3(e,r,0,1.18,.05,.95),t.eg=r.eg,t.st=[0,1,2].map(()=>I(e,.07,0,1.7,.2,`#ffffff`,{opacity:.35}))},tick(e,t,n){e.f.forEach(([e,r],i)=>{e.visible=n>.05,fv(e,r*n,t,i)}),e.eg.rotation.z=n*c4(t*15)*.05,e.st.forEach((e,r)=>{let i=(t*.35+r/3)%1;e.visible=n>.2,e.position.set(c4(t+r*2)*.2,1.65+i*.6,.35),e.scale.setScalar(.001+.1*c4(i*s4))})}},{id:`d_bed`,name:`Hagrid's enormous bed`,cat:`hut`,kind:`floor`,hugsWall:!0,size:[2.75,2,4],surfaces:[[0,.5,2.2,2.4,1.2]],build(e){[-1.88,1.86].forEach((t,n)=>{[-1,1].forEach(r=>F(e,.12,.14,n?1.3:1.95,r*1.2,0,t,d4));for(let r=0;r<4;r++)P(e,.56,n?.8:1.35,.12,-.87+r*.58,.35,t,r%2?d4:`#8d6240`,{r:.04})}),P(e,2.45,.35,3.7,0,.4,0,d4,{r:.05}),P(e,2.4,.38,3.6,0,.72,0,B.cream,{r:.14,rough:1}),[-.58,.58].forEach(t=>P(e,1.05,.32,.65,t,1.05,-1.42,`#efe3c8`,{r:.15,rough:1})),P(e,2.55,.42,2.72,0,.72,.45,`#6b4a35`,{r:.13,rough:1});for(let t=0;t<20;t++)P(e,.57,.08,.5,-.9+t%4*.6,1.1,-.6+(t/4|0)*.53,b4[(t*5+(t/4|0))%6],{r:.03,rough:1})}},{id:`d_table`,name:`Giant oak table`,cat:`hut`,kind:`floor`,size:[3,1.75,2.25],surfaces:[[0,0,3,2.25,1.75]],build(e){for(let t=0;t<3;t++)P(e,3,.2,.74,0,1.55,-.75+t*.75,t%2?`#8d6240`:d4,{r:.06,rough:.95});[-1,1].forEach(t=>[-1,1].forEach(n=>F(e,.15,.2,1.56,t*1.15,0,n*.8,p4,{seg:9,flat:!0}))),P(e,2.4,.14,.16,0,.45,0,p4,{r:.04})}},{id:`d_chair`,name:`Hagrid's armchair`,cat:`hut`,kind:`floor`,size:[2,2.75,2],surfaces:[[0,.2,1.2,1.2,1.12]],build(e){let t=`#7a5a45`;P(e,1.85,.65,1.75,0,.22,0,t,{r:.15,rough:1}),P(e,1.65,2.2,.5,0,.5,-.68,t,{r:.24,rough:1}),[-1,1].forEach(n=>{P(e,.42,1.2,1.7,n*.77,.25,.04,t,{r:.2,rough:1}),[-.65,.65].forEach(t=>F(e,.1,.07,.25,n*.68,0,t,p4))}),P(e,1.18,.3,1.35,0,.82,.15,`#8f6b52`,{r:.12,rough:1}),P(e,.45,.4,.06,.25,1.7,-.43,b4[1],{r:.02,rough:1,rot:[0,0,.15]}),P(e,.35,.35,.06,-.3,1.35,-.43,b4[2],{r:.02,rough:1,rot:[0,0,-.1]})}},{id:`d_stump`,name:`Tree-stump seat`,cat:`hut`,kind:`floor`,size:[1,.9,1],count:3,surfaces:[[0,0,.8,.8,.9]],build(e){F(e,.42,.47,.86,0,0,0,p4,{seg:12,flat:!0,rough:1}),F(e,.39,.39,.03,0,.86,0,`#d9b98a`),[.27,.15].forEach(t=>L(e,t,.01,0,.892,0,f4,{rot:[s4/2,0,0]}))}},{id:`d_chest`,name:`Travelling chest`,cat:`hut`,kind:`floor`,hugsWall:!0,size:[1.75,1.1,1],surfaces:[[0,0,1.7,1,1.1]],build(e){P(e,1.7,.7,.95,0,0,0,d4,{r:.05}),P(e,1.72,.36,.97,0,.72,0,`#8d6240`,{r:.08}),[-.6,0,.6].forEach(t=>P(e,.1,1.08,1,t,.01,0,h4,{...V,r:.03})),P(e,.22,.24,.05,0,.58,.48,B.brass,H)}},{id:`d_logs`,name:`Log pile`,cat:`hut`,kind:`floor`,hugsWall:!0,size:[1.75,1.1,1],build(e){[[-.6,.18],[-.2,.18],[.2,.18],[.6,.18],[-.4,.5],[0,.5],[.4,.5],[-.2,.82],[.2,.82]].forEach(([t,n],r)=>{let i=z(e,t,n,r%3*.04-.04);F(i,.185,.185,.86,0,-.43,0,r%2?p4:`#5f422c`,{seg:10,rough:1}),i.rotation.x=s4/2,F(i,.15,.15,.88,0,-.44,0,`#d9b98a`,{seg:14})})}},{id:`d_rug`,name:`Shaggy rug`,cat:`hut`,kind:`rug`,size:[4,.04,2.75],build(e){P(e,3.9,.025,2.65,0,0,0,`#8c6a4c`,{r:.012,rough:1}),P(e,3.4,.032,2.15,0,0,0,`#a8845f`,{r:.012,rough:1}),P(e,2.8,.037,1.55,0,0,0,`#7a4a3a`,{r:.012,rough:1})}},{id:`d_shelf`,name:`Rough shelf`,cat:`hut`,kind:`wall`,size:[2.5,.4,.9],count:2,surfaces:[[0,0,2.5,.9,.4]],build(e){P(e,2.5,.13,.9,0,.27,0,d4,{r:.05,rough:1}),[-.85,.85].forEach(t=>F(e,.06,.06,.4,t,0,-.2,p4,{rot:[.95,0,0]}).position.set(t,.17,-.22))}},{id:`d_tie`,name:`Giant tie on a hanger`,cat:`giant`,kind:`wall`,size:[1.5,2.75,.35],build(e,t){F(e,.05,.05,.2,0,2.6,-.07,p4,{rot:[s4/2,0,0]}).position.set(0,2.67,-.08);let n=t.n=z(e,0,2.6,.03);L(n,.09,.018,0,-.03,0,B.steel,{...V,arc:s4*1.4,rot:[0,0,-.5]}),F(n,.018,.018,.14,0,-.25,0,B.steel,V),[-1,1].forEach(e=>R(n,.045,.62,e*.33,-.36,0,f4,{rot:[0,0,e*1.2]})),R(n,.035,1.1,0,-.48,0,f4,{rot:[0,0,s4/2]});let r=`#c98a2e`;P(n,.3,.13,.13,0,-.52,0,r,{r:.05,rough:1}),P(n,.2,1.1,.03,-.12,-1.6,-.05,`#a8701f`,{r:.014,rough:1});for(let e=0;e<9;e++)P(n,.27+e*.032,.185,.05,.05,-.68-e*.18,.055,e%3==1?`#7a3f34`:r,{r:.012,rough:1});P(n,.37,.37,.045,.05,-2.31,.055,r,{r:.012,rough:1,rot:[0,0,s4/4]}),[[0,-1],[.1,-1.55],[-.04,-1.85]].forEach(([e,t])=>I(n,.05,.05+e,t,.085,B.cream,{s:[1,1,.2]}))},tick(e,t){e.n.rotation.z=c4(t*.9+e.seed)*.035}},{id:`d_coat`,name:`Moleskin overcoat`,cat:`giant`,kind:`wall`,size:[2.25,3,.6],build(e){let t=`#5f4532`,n=`#4d3727`,r={rough:1};P(e,1.5,.14,.1,0,2.8,-.24,d4,{r:.03}),F(e,.45,.85,2.3,0,.35,-.02,t,{...r,s:[1,1,.28]}),[-1,1].forEach(i=>{R(e,.2,1.35,i*.72,1.75,-.02,t,{...r,rot:[0,0,i*.26],s:[1,1,.8]}),P(e,.3,.12,.3,i*.92,.9,0,n,{r:.04,...r}),P(e,.42,.42,.07,i*.37,.8,.2,n,{r:.03,...r}),I(e,.2,i*.19,2.6,.05,`#8a6a4c`,{...r,s:[1.1,.8,.8]})}),P(e,.035,2.05,.04,0,.4,.21,n,{r:.01,rot:[-.045,0,0]}),[.95,1.4,1.85].forEach(t=>I(e,.055,.1,t,.215-(t-.9)*.04,B.brass,{...H,s:[1,1,.5]})),I(e,.06,.42,1.2,.2,`#e58a94`,{s:[1,.7,.8]})}},{id:`d_boots`,name:`Enormous boots`,cat:`giant`,kind:`floor`,size:[1.5,1.5,1.4],build(e){[-1,1].forEach(t=>{let n=z(e,t*.36,0,0);n.rotation.y=t*.12,P(n,.54,.12,1.15,0,0,.05,g4,{r:.05}),I(n,.3,0,.3,.3,p4,{s:[.88,.8,1.05]}),F(n,.27,.25,1.15,0,.12,-.2,p4),L(n,.265,.045,0,1.27,-.2,`#8a6a4c`,{rot:[s4/2,0,0],rough:1}),F(n,.235,.235,.01,0,1.255,-.2,g4),[.55,.75,.95].forEach(e=>R(n,.018,.22,0,e,.07,`#d9b98a`,{rot:[0,0,s4/2+.2]}))})}},{id:`d_umbrella`,name:`Pink umbrella`,cat:`giant`,kind:`floor`,size:[1,2.5,1],act:[`Cast a spell`,`Just an umbrella`],build(e,t){F(e,.3,.26,.7,0,0,0,d4),[.15,.55].forEach(t=>L(e,.29,.025,0,t,0,h4,{...V,rot:[s4/2,0,0]}));let n=t.n=z(e,0,.15,0);n.rotation.z=-.1,F(n,.03,.03,2,0,0,0,d4),ov(n,[[.04,0],[.2,.75],[.25,1.2],[.12,1.5],[.04,1.62]],0,.1,0,`#ee8fb0`,{rough:.8}),cv(6,e=>R(n,.045,.85,l4(e)*.17,.85,c4(e)*.17,`#d9739a`,{rot:[-c4(e)*.14,0,l4(e)*.14]})),L(n,.12,.035,.12,2.05,0,`#d9739a`,{arc:s4}),t.s=Array.from({length:10},(t,n)=>I(e,.035,0,2,0,n%2?`#ffd1e4`:`#ffe58a`,{unlit:!0,glow:1,shadow:!1}))},tick(e,t,n){e.s.forEach((e,r)=>{let i=(t*.8+r/10)%1,a=r*2.4+t;e.visible=n>.1,e.position.set(l4(a)*i*.42,1.95+i*.6,c4(a)*i*.42),e.scale.setScalar(.04*(1-i)+.001)}),e.n.rotation.y=n*c4(t*3)*.3}},{id:`d_crossbow`,name:`Crossbow`,cat:`giant`,kind:`wall`,size:[2,1.75,.4],build(e){P(e,.17,1.6,.16,0,.05,0,d4,{r:.05}),[-1,1].forEach(t=>{[0,1,2,3].forEach(n=>R(e,.055-n*.006,.22,t*(.12+n*.21),1.38-n*n*.032,.03,p4,{rot:[0,0,-t*(s4/2+n*.3)]})),F(e,.009,.009,.845,0,0,0,B.cream,{rot:[0,0,-t*1.09]}).position.set(t*.375,.895,.08)}),F(e,.02,.02,1.1,0,.6,.12,f4),F(e,0,.06,.15,0,1.6,.12,B.steel,V),L(e,.09,.02,0,.42,.1,h4,V)}},{id:`d_mug`,name:`Bucket-sized mug`,cat:`giant`,kind:`small`,size:[.75,.6,.6],count:2,build(e){F(e,.24,.22,.48,-.07,0,0,`#8f9ba0`,{...V,rough:.5}),F(e,.21,.21,.012,-.07,.475,0,`#8a5228`),L(e,.13,.035,.2,.25,0,`#8f9ba0`,{...V,rough:.5})}},{id:`d_giant`,name:`Shed-sized pumpkin`,cat:`patch`,kind:`floor`,size:[2.25,1.9,2.25],build(e){w4(e,1.08),[[.5,1.5,.35,.2],[-.35,1.53,.4,.16]].forEach(t=>T4(e,...t));for(let t=0;t<9;t++)I(e,.035,l4(t*.7)*(.12+t*.05),1.56-t*.008,c4(t*.7)*(.12+t*.05),y4)}},{id:`d_pumpkin`,name:`Garden pumpkin`,cat:`patch`,kind:`floor`,size:[1.25,1.05,1.25],count:3,build(e){w4(e,.6),T4(e,.2,.86,.15,.13)}},{id:`d_small`,name:`Little pumpkin`,cat:`patch`,kind:`small`,size:[.7,.65,.7],count:3,build(e){w4(e,.34)}},{id:`d_jack`,name:`Carved pumpkin`,cat:`patch`,kind:`small`,size:[.9,.85,.9],count:2,on:!0,act:[`Light the candle`,`Blow it out`],light:{y:.5,z:1.1,color:`#ffa53a`,power:3},build(e,t){w4(e,.45);let n={own:!0,unlit:!0,rough:1,glow:1,shadow:!1};t.e=[-1,1].map(t=>F(e,.085,.085,.05,t*.15,.4,.405,`#ffc04a`,{...n,seg:3,rot:[s4/2,s4,0]})),t.e.push(P(e,.34,.08,.06,0,.19,.4,`#ffc04a`,{...n,r:.02})),[-.09,.07].forEach((t,n)=>P(e,.055,.05,.07,t,n?.185:.225,.405,v4,{r:.01})),t.e.forEach(e=>{e.position.y+=e===t.e[2]?0:.02})},tick(e,t,n){e.e.forEach(r=>{r.material.emissiveIntensity=.06+n*(.85+c4(t*9+e.seed)*.12)})}},{id:`d_cabbage`,name:`Cabbage basket`,cat:`patch`,kind:`floor`,size:[1.25,.9,1],build(e){ov(e,[[0,0],[.42,0],[.5,.42],[.47,.44]],0,0,0,`#b08a55`,{rough:1}),L(e,.49,.04,0,.43,0,`#94703f`,{rot:[s4/2,0,0]}),[[-.2,.05],[.2,.12],[.03,-.2]].forEach(([t,n],r)=>{I(e,.2,t,.54,n,`#a5c27a`,{rough:.8}),cv(5,i=>I(e,.15,t+l4(i)*.1,.5,n+c4(i)*.1,r%2?`#7fa65b`:`#8db56a`,{s:[1,1,.45],rot:[0,-i+s4/2,0]}))})}},{id:`d_can`,name:`Tin watering can`,cat:`patch`,kind:`floor`,size:[1.25,1,.75],build(e){F(e,.28,.32,.55,-.17,0,0,`#8f9ba0`,{...V,rough:.55}),F(e,.04,.06,.62,.28,.17,0,`#8f9ba0`,{...V,rot:[0,0,-.75]}),F(e,.11,.04,.1,.5,.62,0,B.brass,{...H,rot:[0,0,-.75]}),L(e,.26,.03,-.17,.6,0,`#8f9ba0`,{...V,arc:s4})}},{id:`d_cake`,name:`Harry's birthday cake`,cat:`tea`,kind:`small`,size:[1,.55,1],on:!0,act:[`Light candles`,`Make a wish`],build(e,t){F(e,.48,.44,.04,0,0,0,B.white),F(e,.42,.42,.24,0,.04,0,`#ee9ab4`,{rough:.9}),cv(14,t=>I(e,.05,l4(t)*.4,.07,c4(t)*.4,`#f7c3d3`)),U(e,`HAPPEE
BIRTHDAE
HARRY`,.62,.55,0,.287,.03,{ink:`#2f7a48`,rot:[-s4/2,0,0],font:`Comic Sans MS, Chalkboard, cursive`}),t.f=[-.32,-.16,0,.16,.32].map(t=>{let n=-Math.sqrt(.125-t*t);return F(e,.017,.017,.13,t,.28,n,`#7fb0cf`),dv(e,t,.44,n,.022)})},tick(e,t,n){e.f.forEach((e,r)=>{e.visible=n>.1,fv(e,.022*n,t,r)})}},{id:`d_rock`,name:`Rock cakes`,cat:`tea`,kind:`small`,size:[.9,.45,.9],build(e){F(e,.42,.3,.06,0,0,0,`#7f9a94`,{rough:.4});for(let t=0;t<9;t++){let n=t*2.4,r=t<6?.24:.1,i=t<6?.12:.25;I(e,.115,l4(n)*r,i,c4(n)*r,t%2?`#a87b4a`:`#97693c`,{flat:!0,s:[1,.75,1.1],rot:[t,t*2,0],rough:1}),I(e,.022,l4(n)*r*1.1,i+.08,c4(n)*r*1.1,g4)}}},{id:`d_kettle`,name:`Copper kettle`,cat:`tea`,kind:`small`,size:[1,.95,.7],act:[`Boil`,`Cool`],build(e,t){ov(e,[[0,0],[.32,0],[.35,.08],[.3,.36],[.16,.5],[0,.52]],-.05,0,0,m4,{metal:.6,rough:.3}),I(e,.05,-.05,.55,0,d4),F(e,.04,.08,.36,.3,.2,0,m4,{metal:.6,rough:.3,rot:[0,0,-.75]}),L(e,.27,.035,-.05,.52,0,d4,{arc:s4}),t.s=[0,1,2].map(()=>I(e,.05,.45,.6,0,`#ffffff`,{opacity:.4}))},tick(e,t,n){e.s.forEach((e,r)=>{let i=(t*.7+r/3)%1;e.visible=n>.1,e.position.set(.44+i*.05,.56+i*.35*n,0),e.scale.setScalar(.001+.07*c4(i*s4))})}},{id:`d_fudge`,name:`Treacle fudge`,cat:`tea`,kind:`small`,size:[.75,.35,.6],build(e){P(e,.7,.14,.55,0,0,0,`#8f9ba0`,{...V,r:.03});for(let t=0;t<9;t++)P(e,.16,.13,.13,-.2+t%3*.2,.1+(t===4?.08:0),-.16+(t/3|0)*.16,t%2?`#6b3f22`:`#7d4b29`,{r:.03,rot:[0,t,0]})}},{id:`d_dragonbook`,name:`Dragon-breeding book`,cat:`tea`,kind:`small`,size:[.9,.3,.7],build(e){P(e,.8,.2,.6,0,0,0,`#5a2f2a`,{r:.04}),P(e,.76,.15,.57,.035,.025,.03,B.cream,{r:.015}),U(e,`DRAGON BREEDING
for PLEASURE
and PROFIT`,.62,.42,0,.206,0,{ink:`#f0d58c`,rot:[-s4/2,0,0]})}},{id:`d_flute`,name:`Carved flute`,cat:`tea`,kind:`small`,size:[.95,.2,.4],act:[`Play`,`Hush`],build(e,t){t.n=z(e,0,.07,0),t.n.rotation.y=.2,R(t.n,.055,.72,0,0,0,f4,{rot:[0,0,s4/2]}),[-.2,-.08,.04,.16].forEach(e=>I(t.n,.018,e,.05,0,g4)),[-.3,.3].forEach(e=>L(t.n,.056,.012,e,0,0,x4,{rot:[0,s4/2,0]})),t.t=[0,1].map(()=>{let t=z(e);return I(t,.035,0,0,0,g4,{s:[1.2,.8,1]}),F(t,.009,.009,.14,.035,0,0,g4),t})},tick(e,t,n){e.t.forEach((e,r)=>{let i=(t*.5+r/2)%1;e.visible=n>.3,e.position.set((r?.2:-.2)+c4(i*7)*.05,.12+i*.45*n,0)})}},{...Ev,id:`d_hagrid`,name:`Rubeus Hagrid`,size:[2.75,3.9,2.25],build(e,t){W(e,t,{s:1.8,wide:1.35,robe:`#5f4532`,front:`#7a5a42`,sleeve:`#5f4532`,hair:`#33261f`,style:`bushy`,beard:.2,nose:.065}),cv(9,(e,n)=>{c4(e)>-.25||I(t.head,.15,l4(e)*.3,-.18+c4(e)*.2,.24,`#33261f`,{rough:1})}),P(t.body,.72,.09,.62,0,.42,.02,p4,{r:.03}),P(t.body,.16,.13,.05,0,.4,.43,B.brass,H)}},{...Ev,id:`d_harry`,name:`Harry`,build(e,t){W(e,t,{...Tv.harry,scarf:vv.gryffindor})}},{...Ev,id:`d_ron`,name:`Ron`,build(e,t){W(e,t,{...Tv.ron,scarf:vv.gryffindor})}},{...Ev,id:`d_hermione`,name:`Hermione`,build(e,t){W(e,t,{...Tv.hermione,scarf:vv.gryffindor})}},{id:`d_window`,name:`Window with a spy`,cat:`walls`,kind:`wall`,size:[2,2,.4],surfaces:[[0,.05,1.9,.3,.14,1.5]],act:[`Who's there?`,`Draw them off`],build(e,t){P(e,1.75,1.75,.03,0,.14,-.18,`#34507a`,{glow:.35,r:.01}),I(e,.16,.5,1.5,-.16,`#fdf4cf`,{s:[1,1,.05],glow:.7}),[[-.55,.7],[-.33,.95],[-.1,.65]].forEach(([t,n])=>{P(e,.15,n,.02,t,.14,-.16,`#5b6c92`,{r:.005}),F(e,0,.11,.22,t,.14+n,-.16,`#40507a`,{seg:8,s:[1,1,.1]})});for(let t=0;t<5;t++)F(e,0,.2,.65,-.7+t*.35,.14,-.145,`#1f3d38`,{seg:8,s:[1,1,.06]});t.n=z(e,.35,-.4,-.11),t.n.scale.set(.72,.72,.1),Sv(t.n,0,0,0,{...Tv.draco,style:`fringe`}),[-1,1].forEach(t=>P(e,.17,1.9,.2,t*.91,.08,-.07,d4,{r:.05})),P(e,2,.18,.22,0,1.82,-.07,d4,{r:.05}),P(e,2,.14,.4,0,0,0,d4,{r:.04}),P(e,.08,1.75,.06,0,.14,-.05,d4,{r:.02}),P(e,1.75,.08,.06,0,1,-.05,d4,{r:.02})},tick(e,t,n){e.n.visible=n>.03,e.n.position.y=.34+n*.18,e.n.position.x=.4+c4(t*.8)*.05}},{id:`d_hams`,name:`Hams & pheasants`,cat:`walls`,kind:`wall`,size:[2.25,1.6,.6],build(e,t){R(e,.045,2.05,0,1.5,0,p4,{rot:[0,0,s4/2]}),[-1,1].forEach(t=>P(e,.08,.08,.35,t*.95,1.46,-.13,p4,{r:.02})),t.n=[-.75,-.25,.3,.78].map((t,n)=>{let r=z(e,t,1.48,0);return F(r,.012,.012,.28,0,-.28,0,`#d9b98a`),n%2==0?(I(r,.23,0,-.72,0,`#b5604f`,{s:[.95,1.35,.9],rough:.6}),I(r,.1,0,-.37,0,B.cream),I(r,.15,0,-.93,.06,`#d98f7d`,{s:[1,.5,1]})):(I(r,.16,0,-.6,0,`#8a5a34`,{s:[.9,1.6,.85],rough:1}),I(r,.085,0,-.95,.03,`#2f6b52`),F(r,.025,0,.09,0,-1.09,.04,B.honey,{seg:6}),[-1,1].forEach(e=>R(r,.05,.38,e*.13,-.62,0,`#a5733f`,{rot:[0,0,e*.18],rough:1}))),r})},tick(e,t){e.n.forEach((e,n)=>{e.rotation.z=c4(t*.8+n*1.4)*.035})}},{id:`d_herbs`,name:`Herbs & unicorn hair`,cat:`walls`,kind:`wall`,size:[2,1.25,.35],build(e){R(e,.035,1.85,0,1.17,0,p4,{rot:[0,0,s4/2]}),[[`#7d9a5a`,-.72],[`#eef4fa`,-.25],[`#a98ad0`,.22],[`#c99a4a`,.7]].forEach(([t,n],r)=>{if(r===1){for(let r=0;r<9;r++)R(e,.022,.8-r%3*.08,n-.12+r*.03,.68,r%3*.03,t,{rough:.25});L(e,.13,.03,n,1.02,.02,x4,{rot:[s4/2,0,0]})}else{F(e,.02,.02,.2,n,.97,0,`#d9b98a`);for(let r=0;r<9;r++)I(e,.08,n+l4(r*2.4)*.09,.92-r*.075,c4(r*2.4)*.07,t,{rough:1})}})}},{id:`d_picture`,name:`Portrait of a dragon`,cat:`walls`,kind:`wall`,size:[1.75,1.4,.25],build(e,t){P(e,1.75,1.4,.1,0,0,-.07,d4,{r:.05}),P(e,1.5,1.15,.03,0,.125,-.02,`#d6c08c`,{r:.01});let n=z(e,-.05,.28,.01);n.scale.set(1.75,1.75,.12),E4(n,t),t.f=[0,1,2].map(t=>I(e,.09-t*.02,.3+t*.13,.98,.03,[`#ff8a2e`,`#ffb03a`,`#ffd45e`][t],{s:[1.2,.8,.2],unlit:!0,glow:1,shadow:!1})),U(e,`NORBERT`,.6,.13,0,.21,.02)},tick(e,t){e.dh.rotation.y=.5+c4(t*.8)*.2,e.dw.forEach((e,n)=>{e.rotation.z=(n?1:-1)*c4(t*2.4)*.3});let n=c4(t*1.1)>.2;e.f.forEach(e=>{e.visible=n})}},{id:`d_lamp`,name:`Iron lantern`,cat:`walls`,kind:`wall`,size:[.7,1.4,.8],count:2,on:!0,act:[`Light`,`Put out`],light:{y:.5,z:.4,color:`#ffbe62`,power:7},build(e,t){P(e,.14,.42,.06,0,.95,-.36,h4,{r:.02}),P(e,.06,.06,.5,0,1.26,-.13,h4,{r:.02}),L(e,.07,.016,0,1.18,.07,h4,V),F(e,.05,.27,.2,0,.9,.07,h4,{seg:6}),F(e,.24,.22,.07,0,.32,.07,h4,{seg:6}),cv(6,t=>F(e,.018,.018,.55,l4(t)*.2,.37,.07+c4(t)*.2,h4)),F(e,.08,.08,.2,0,.38,.07,B.cream),t.f=dv(e,0,.68,.07,.055)},tick(e,t,n){e.f.visible=n>.1,fv(e.f,.055*n,t,e.seed)}},{id:`d_keys`,name:`Keeper of the Keys`,cat:`walls`,kind:`wall`,size:[.9,1.4,.25],build(e){P(e,.45,.18,.08,0,1.2,-.08,d4,{r:.03}),L(e,.27,.03,0,.93,.01,h4,V),[-.5,-.15,.2,.55].forEach((t,n)=>{let r=z(e,c4(t)*.26,.93-l4(t)*.26,.03+n%2*.03);r.rotation.z=t*.45;let i=n%2?B.brass:h4;L(r,.065,.02,0,-.06,0,i,V),F(r,.018,.018,.36,0,-.48,0,i,V),[0,.08].forEach(e=>P(r,.09,.04,.025,.05,-.47+e,0,i,{...V,r:.008}))})}}],example:[[`d_rug`,.4,.7,0],[`d_chest`,-4.1,-4.45,0],[[`d_small`,-.45,0,0],[`d_niffler`,.4,0,0]],[`d_fire`,-1.68,-4.25,0],[[`d_kettle`,-.75,.1,0],[`d_flute`,.7,.1,0]],[`d_logs`,.9,-4.45,0],[`d_bed`,3.6,-2.95,0],[`d_boots`,-4.25,-2.9,1],[`d_umbrella`,-4.45,-1.45,0],[`d_chair`,-3.95,.1,1],[`d_fang`,-1.9,-2.2,0],[`d_buckbeak`,-3.85,3.4,0],[`d_table`,.4,.7,0],[[`d_book`,-.98,.6,0],[`d_rock`,0,.6,0],[`d_cake`,.97,.5,0],[`d_dragonbook`,-.98,-.5,0],[`d_egg`,-.05,-.5,0],[`d_mug`,.75,-.6,0]],[`d_stump`,-1.65,.7,0],[`d_stump`,-.3,-1.1,0],[`d_stump`,1.2,-1.1,0],[[`d_small`,0,0,0]],[`d_hagrid`,3.4,.3,0],[`d_harry`,-1.5,2.5,0],[`d_ron`,-.1,2.9,0],[`d_hermione`,1.3,2.9,0],[`d_giant`,3.8,3.8,0],[`d_pumpkin`,2,4.3,0],[`d_pumpkin`,.5,4.3,0],[`d_pumpkin`,4.35,2.05,0],[`d_jack`,-.8,4.3,0],[`d_cabbage`,-1.95,4.4,0],[`d_skrewt`,2.95,1.95,0],[`d_window`,.6,3.2,1,`wall`],[`d_tie`,-1.2,2.75,1,`wall`],[`d_coat`,-3.1,1.8,1,`wall`],[`d_shelf`,3.6,3.1,1,`wall`],[[`d_egg`,-.85,0,0],[`d_jack`,0,0,0],[`d_small`,.85,0,0]],[`d_lamp`,1.96,3,1,`wall`],[`d_hams`,-3.85,3.6,0,`wall`],[`d_crossbow`,-1.6,4.1,0,`wall`],[`d_shelf`,.95,1.75,0,`wall`],[[`d_egg`,-.75,0,0],[`d_fudge`,.05,0,0],[`d_mug`,.8,0,0]],[`d_herbs`,.8,3.7,0,`wall`],[`d_lamp`,2.2,3.2,0,`wall`],[`d_picture`,3.6,3,0,`wall`],[`d_keys`,4.45,4.5,0,`wall`]]},{PI:n3,sin:r3,cos:i3,abs:a3}=Math,o3=`#f3f1e8`,s3=`#b9beb4`,c3=`#98a199`,l3=`#55786f`,u3=`#466760`,d3=`#46424c`,f3=`#7d5433`,p3=`#2b2430`,m3=`#9fd8df`,h3=`#4f7a58`,g3=`#88a878`,_3=`#cf9c3c`,v3={rough:.2};function y3(e){let t=iv(`#d3e8f4`).color,n=new Map;e.traverse(e=>{if(e.isMesh){if(!n.has(e.material)){let r=iv(`#ffffff`,{own:!0,opacity:.84,rough:.5});r.color.copy(e.material.color).lerp(t,.48),r.emissive.copy(r.color),r.emissiveIntensity=.1,r.depthWrite=!0,n.set(e.material,r)}e.material=n.get(e.material),e.castShadow=!1}})}function b3(e,t=0){ov(e,[[.2,0],[.16,.2],[.29,.5],[.33,.56],[.24,.55],[.12,.4],[0,.38]],0,0,t+.12,o3,v3),L(e,.28,.045,0,.58,t+.12,f3,{rot:[n3/2,0,0]}),P(e,.62,.42,.26,0,1.55,t-.34,o3,{r:.05,...v3}),F(e,.035,.035,1.1,0,.48,t-.34,B.brass,H),F(e,.01,.01,.5,.25,1.15,t-.2,B.brass,H),I(e,.045,.25,1.13,t-.2,o3)}function x3(e,t){[-1,1].forEach(t=>P(e,.09,2.75,1.65,t*.7,.25,-.04,l3,{r:.02})),[-1,1].forEach(t=>{P(e,.14,3.05,.14,t*.68,0,.78,u3,{r:.03}),I(e,.09,t*.68,3.1,.78,B.brass,H)}),P(e,1.4,.16,.12,0,2.88,.78,u3,{r:.03}),b3(e,-.25);let n=t.door=z(e,-.6,0,.78);P(n,1.18,2.4,.08,.6,.35,0,l3,{r:.02}),[.5,1.6].forEach(e=>P(n,.85,.9,.03,.6,e,.04,u3,{r:.012})),I(n,.05,1.05,1.5,.08,B.brass,H)}var S3=(e,t,n,r,i,a=f3)=>{F(e,.1,.1,r*.7,t,.02,n,i,{rough:.6}),F(e,.115,.115,r,t,0,n,`#dff1f4`,{opacity:.32,rough:.05}),F(e,.09,.12,.06,t,r,n,a)},C3={id:`myrtle`,name:`Myrtle's bathroom`,height:6.5,day:`#aeccc8`,night:`#152a30`,done:`All in place. Myrtle is almost pleased. Almost.`,cats:[[`chamber`,`The Chamber`],[`bath`,`Bathroom`],[`potion`,`Polyjuice`],[`people`,`People`],[`walls`,`On the wall`]],catalog:[{id:`m_sinks`,name:`Entrance to the Chamber`,cat:`chamber`,kind:`floor`,size:[3.5,3.75,3.5],act:[`Speak Parseltongue`,`Seal the Chamber`],light:{y:1,z:.5,color:`#5fe08f`,power:9},build(e,t){F(e,1.05,1.1,.14,0,0,0,c3,{seg:12,rough:.9});let n=t.t=z(e);F(n,.52,.6,2.7,0,.12,0,s3,{seg:12,flat:!0,rough:.85}),F(n,.75,.55,.3,0,2.75,0,c3,{seg:12}),ov(n,[[.72,0],[.62,.22],[.3,.42],[.08,.5],[0,.6]],0,3.05,0,`#7d9a92`,{rough:.5}),t.hole=z(e);let r=n3/4;F(t.hole,.56,.56,.03,i3(r)*1.12,.005,r3(r)*1.12,`#0c1613`,{rough:1}),L(t.hole,.56,.07,i3(r)*1.12,.05,r3(r)*1.12,c3,{rot:[n3/2,0,0]}),t.gl=F(t.hole,.36,.36,.02,i3(r)*1.12,.03,r3(r)*1.12,`#3fd07c`,{own:!0,unlit:!0,glow:.4}),t.s=[],cv(6,n=>{let r=z(e);r.rotation.y=-n+n3/2;let i=z(r,0,0,1.05);F(i,.1,.17,.95,0,0,0,o3,v3),ov(i,[[0,0],[.2,.03],[.42,.28],[.45,.36],[.38,.35],[.22,.16],[0,.13]],0,.88,0,o3,v3),R(i,.035,.2,0,1.4,-.34,B.brass,{...H,rot:[n3/2,0,0]}),[-1,1].forEach(e=>I(i,.05,e*.13,1.4,-.36,B.brass,H)),F(i,.03,.035,.12,0,1.28,-.22,B.brass,H),F(r,.27,.27,.05,0,2.05,.545,_3,{...H,rot:[n3/2,0,0]}).position.y=2.08,F(r,.23,.23,.06,0,2.05,.55,`#cfe3e8`,{metal:.5,rough:.12,rot:[n3/2,0,0]}).position.y=2.08,t.s.push(i)},r);let i=z(t.s[0],0,1.5,-.24);for(let e=0;e<9;e++)I(i,.022,r3(e*1.1)*.05,e*.024,0,`#5fae76`,V);I(i,.032,.03,.23,.02,`#5fae76`,V)},tick(e,t,n){e.s.forEach((e,t)=>{e.position.z=1.05+(t?uv(n*2)*.12:0)});let r=uv(n*1.7-.7);e.s[0].scale.y=Math.max(.001,1-r),e.s[0].visible=r<.98,e.t.position.y=uv(n*2)*.12,e.hole.visible=n>.02,e.gl.material.emissiveIntensity=r*(.75+r3(t*2.3)*.2)}},{id:`m_basilisk`,name:`Basilisk in the pipe`,cat:`chamber`,kind:`floor`,size:[2.25,3,2.25],act:[`Don't look!`,`Back down the pipe`],build(e,t){F(e,.95,1.05,.5,0,0,0,c3,{rough:.95}),L(e,.88,.14,0,.55,0,s3,{rot:[n3/2,0,0],rough:.95}),F(e,.78,.78,.02,0,.5,0,`#10201b`,{rough:1}),cv(8,t=>I(e,.07,i3(t)*.99,.28,r3(t)*.99,d3,V)),[[.7,.6],[-.4,.85],[.95,-.1]].forEach(([t,n],r)=>I(e,.16,t,.62-r*.1,n,`#6f9a5c`,{s:[1.2,.6,1],rough:1})),t.b=Array.from({length:11},(t,n)=>{let r=.34-n*.012,i=z(e);return I(i,r,0,0,0,n%2?h3:`#456d4e`,{rough:.45}),I(i,r*.82,0,-.02,r*.35,g3,{rough:.6}),i});let n=t.h=z(e);I(n,.38,0,.05,.08,h3,{s:[1.05,.72,1.3],rough:.4}),[-1,1].forEach(e=>{I(n,.075,e*.27,.17,.28,`#ffd43a`,{glow:.8}),P(n,.02,.1,.03,e*.315,.12,.33,p3,{r:.008}),F(n,0,.05,.26,e*.2,.2,-.22,`#5d8a63`,{rot:[-1,0,e*-.3]}),I(n,.025,e*.08,.14,.56,p3)}),t.j=z(n,0,-.08,-.1),I(t.j,.33,0,-.06,.2,g3,{s:[.95,.35,1.25]}),[-1,1].forEach(e=>F(n,.045,.004,.26,e*.17,-.28,.4,B.white,{seg:8})),t.tn=P(t.j,.05,.02,.42,0,.03,.62,B.red,{r:.008})},tick(e,t,n){let r=.12+n*.88,i=e=>[r3(e*4+t*1.1)*.2*e*n,.45+e*1.85*r,i3(e*3.2+t*.8)*.16*e*n+e*e*.25];e.b.forEach((e,t)=>{e.position.set(...i(t/10)),e.visible=e.position.y>.42});let[a,o,s]=i(1);e.h.position.set(a,o+.12,s+.14),e.h.rotation.y=.5+r3(t*.7)*.3,e.j.rotation.x=n*(.4+r3(t*1.6)*.14),e.tn.position.z=.42+(r3(t*5)>.4?.2:0)}},{id:`m_diary`,name:`T. M. Riddle's diary`,cat:`chamber`,kind:`small`,size:[1,.8,.75],act:[`Write in it`,`Shut it`],build(e,t){P(e,.84,.05,.56,0,0,0,p3,{r:.02}),[-1,1].forEach(t=>P(e,.38,.06,.5,t*.2,.03,0,`#efe3c4`,{r:.02,rot:[0,0,t*.05]})),t.l=[0,1,2,3].map(t=>P(e,.28,.008,.02,.2,.1,-.16+t*.1,p3,{r:.002})),t.q=z(e,.2,.1,0),F(t.q,.012,.004,.5,.08,0,0,B.cream,{rot:[0,0,-.35]}),I(t.q,.075,.13,.37,0,`#f6f0df`,{s:[.5,2.3,.3],rot:[0,0,-.35]}),F(e,.055,.07,.1,-.42,0,.26,`#33475a`,v3)},tick(e,t,n){let r=t*.28%1;e.l.forEach((e,t)=>{let i=Math.min(1,Math.max(.001,r*5-t))*n;e.scale.x=Math.max(.001,r>.85?i*(1-r)/.15:i)});let i=Math.min(3,r*5|0);e.q.position.set(.2+n*(r*5%1-.5)*.24,.1+n*a3(r3(t*13))*.02,n*(-.16+i*.1))}},{id:`m_fang`,name:`Basilisk fang`,cat:`chamber`,kind:`small`,size:[.8,.35,.55],build(e){P(e,.75,.08,.5,0,0,0,`#7a2f45`,{r:.035,rough:1});for(let t=0;t<9;t++)I(e,.085-t*.0085,-.24+t*.058,.17+r3(t*.35)*.05,0,`#f1ead4`,{rough:.3});I(e,.04,.24,.1,.06,p3,{s:[1.6,.4,1.2],rough:.1})}},{id:`m_writing`,name:`Writing on the wall`,cat:`chamber`,kind:`wall`,size:[3.75,1.75,.2],build(e){U(e,`THE CHAMBER OF SECRETS
HAS BEEN OPENED
ENEMIES OF THE HEIR
BEWARE`,3.6,1.6,0,.9,-.05,{ink:`#a3201f`,font:`Papyrus, Luminari, fantasy`}),[[-1.3,.25,.22],[-.4,0,.14],[.7,.1,.24],[1.35,.4,.3]].forEach(([t,n,r])=>R(e,.014,r,t,n+.12,-.075,`#a3201f`,v3))}},{id:`m_spiders`,name:`Fleeing spiders`,cat:`chamber`,kind:`wall`,size:[1.25,1.5,.25],build(e,t){F(e,.006,.006,1.4,0,.05,-.09,`#e6eceb`),t.s=Array.from({length:7},(t,n)=>{let r=z(e);return I(r,.055,0,0,0,p3,{s:[1,1.2,.8]}),I(r,.036,0,.07,0,p3),[-1,1].forEach(e=>[0,1,2,3].forEach(t=>R(r,.008,.09,e*.075,.05-t*.03,0,p3,{rot:[0,0,e*(-1+t*.45)]}))),r})},tick(e,t){e.s.forEach((e,n)=>{let r=(t*.07+n/7)%1;e.position.set(r3(r*9+n)*.34,.14+r*1.2,-.07),e.rotation.z=i3(r*9+n)*-.5+r3(t*16+n)*.08,e.scale.setScalar(Math.min(1,r*8,(1-r)*8)+.001)})}},{id:`m_stall`,name:`Cubicle`,cat:`bath`,kind:`floor`,hugsWall:!0,size:[1.5,3.25,1.75],count:3,act:[`Open door`,`Close door`],build:x3,tick(e,t,n){e.door.rotation.y=-n*1.35}},{id:`m_mystall`,name:`Myrtle's cubicle`,cat:`bath`,kind:`floor`,hugsWall:!0,size:[1.5,3.25,1.75],act:[`Flush!`,`Stop the flood`],build(e,t){x3(e,t);let n=z(t.door,.6,1.95,.09);n.rotation.z=-.08,U(n,`OUT OF
ORDER`,.7,.42,0,0,0,{paper:`#efe3c4`,ink:`#8c2f24`}),t.w=Array.from({length:22},(t,n)=>I(e,.09,0,.6,-.1,n%3?m3:`#e9fafc`,{rough:.05}))},tick(e,t,n){e.door.rotation.y=-n*1.35,e.w.forEach((e,r)=>{let i=(t*.75+r/22)%1,a=r*2.4;e.visible=n>.1,e.position.set(i3(a)*i*.42,.55+n*2.1*4*i*(1-i)*(.7+r%4*.1),-.13+r3(a)*i*.42),e.scale.setScalar(.05+r%3*.025)})}},{id:`m_tub`,name:`Clawfoot bath`,cat:`bath`,kind:`floor`,hugsWall:!0,size:[3,1.75,1.5],act:[`Run a bath`,`Pull the plug`],build(e,t){let n=z(e,0,.25,0);n.scale.set(2,1,1),ov(n,[[0,0],[.42,.02],[.6,.3],[.66,.85],[.72,.9],[.62,.88],[.55,.35],[.35,.1],[0,.09]],0,0,0,o3,v3),[[-.9,-.35],[.9,-.35],[-.9,.35],[.9,.35]].forEach(([t,n])=>{I(e,.11,t,.1,n,B.brass,H),R(e,.05,.2,t*.95,.26,n*.9,B.brass,H)}),F(e,.035,.035,1.55,1.36,0,0,B.brass,H),L(e,.13,.032,1.24,1.55,0,B.brass,{...H,arc:n3}),t.w=F(n,.6,.6,.02,0,.62,0,m3,{rough:.05}),t.b=Array.from({length:16},(t,n)=>I(e,.1,i3(n*2.4)*(.25+n%5*.17),1,r3(n*2.4)*.33,[`#ffffff`,`#f3d3e4`,`#d3e8f4`][n%3],{rough:.15})),t.j=F(e,.025,.03,.7,1.11,.85,0,m3,{rough:.05})},tick(e,t,n){e.w.position.y=.2+n*.52,e.w.visible=n>.05,e.j.visible=n>.1,e.b.forEach((e,r)=>{e.visible=n>.3,e.position.y=.46+n*.55+r3(t*1.4+r)*.03,e.scale.setScalar((.09+r%3*.045)*n+.001)})}},{id:`m_radiator`,name:`Cast-iron radiator`,cat:`bath`,kind:`floor`,hugsWall:!0,size:[1.5,1.4,.6],build(e){for(let t=0;t<7;t++)P(e,.15,1.15,.38,-.57+t*.19,.14,0,`#a7b3ad`,{r:.07,rough:.45});[.3,1.05].forEach(t=>R(e,.05,1.25,0,t,0,`#8f9c96`,{rot:[0,0,n3/2]})),[-.5,.5].forEach(t=>P(e,.12,.16,.42,t,0,0,`#8f9c96`,{r:.03}))}},{id:`m_puddle`,name:`Puddle`,cat:`bath`,kind:`rug`,size:[2.5,.04,1.75],count:2,build(e,t){let n={rough:.03,metal:.1,shadow:!1};[[0,0,.75,1.35],[-.65,.25,.42,1.2],[.72,-.22,.42,1.15],[.3,.45,.32,1.3]].forEach(([t,r,i,a],o)=>F(e,i,i,.012+o*.001,t,0,r,`#8fc3c8`,{...n,s:[a,1,1]})),t.r=[0,1,2].map(()=>L(e,.3,.007,0,.02,0,`#e6f8fa`,{rot:[n3/2,0,0],shadow:!1}))},tick(e,t){e.r.forEach((n,r)=>{let i=(t*.35+r/3+e.seed)%1;n.position.set([-.35,.3,.05][r],.02,[.1,-.1,.2][r]),n.scale.setScalar(.1+i*1.1),n.visible=i<.9})}},{id:`m_mop`,name:`Filch's mop & bucket`,cat:`bath`,kind:`floor`,size:[1,2.25,1],build(e){F(e,.34,.27,.55,0,0,0,`#8f9ba0`,{...V,rough:.5}),F(e,.31,.31,.02,0,.44,0,`#8aa79c`,{rough:.1}),L(e,.35,.02,0,.5,0,d3,{arc:n3,rot:[.35,0,0],...V});let t=z(e,-.05,.3,0);t.rotation.z=-.13,F(t,.03,.03,1.8,0,0,0,f3),cv(9,e=>R(t,.045,.3,i3(e)*.1,.1,r3(e)*.1,`#d9d3c0`,{rough:1}))}},{id:`m_sign`,name:`Out-of-order sign`,cat:`bath`,kind:`floor`,size:[1,1.25,.8],build(e){[-1,1].forEach(t=>P(e,.85,1.2,.05,0,0,t*.17,`#e3b63f`,{r:.02,rot:[-t*.25,0,0]})),U(e,`OUT OF
ORDER`,.7,.5,0,.68,.202,{ink:p3,rot:[-.25,0,0],font:`Fredoka Variable, sans-serif`})}},{id:`m_stool`,name:`Bathroom stool`,cat:`bath`,kind:`floor`,size:[1,.9,1],count:3,surfaces:[[0,0,1,1,.9]],build(e){[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([t,n])=>F(e,.05,.04,.8,t*.35,0,n*.35,`#dfe3da`)),P(e,.98,.12,.98,0,.78,0,`#e9ece3`,{r:.05})}},{id:`m_rolls`,name:`Loo-roll tower`,cat:`bath`,kind:`small`,size:[.8,.75,.5],build(e){[[-.2,0],[.2,0],[0,.25],[0,.5]].forEach(([t,n])=>{F(e,.17,.17,.24,t,n,0,B.white,{rough:1}),F(e,.055,.055,.245,t,n,0,`#b99a72`)})}},{id:`m_towels`,name:`Towels & soap`,cat:`bath`,kind:`small`,size:[.95,.5,.6],build(e){[`#7fb0a6`,B.cream,`#d98b9a`].forEach((t,n)=>P(e,.55,.13,.48,-.16,n*.125,0,t,{r:.055,rough:1})),F(e,.13,.1,.04,.3,0,.08,o3,v3),P(e,.15,.08,.1,.3,.035,.08,`#b7dcc4`,{r:.035,...v3}),[[.27,.14],[.35,.16],[.31,.19]].forEach(([t,n])=>I(e,.03,t,n,.08,`#fff`,v3))}},{id:`m_cauldron`,name:`Polyjuice Potion`,cat:`potion`,kind:`small`,size:[.95,1.2,.95],on:!0,act:[`Brew`,`Let it stew`],light:{y:.3,z:.6,color:`#7fe08a`,power:4},build(e,t){cv(3,t=>R(e,.025,.36,i3(t)*.3,.2,r3(t)*.3,d3,{rot:[r3(t)*-.2,0,i3(t)*.2]})),t.f=[[-.1,0],[.1,.05],[0,-.08]].map(([t,n])=>dv(e,t,.14,n,.07,`#4f9ae8`)),ov(e,[[0,0],[.22,.03],[.39,.22],[.36,.44],[.31,.49],[.38,.54]],0,.32,0,d3,{...V,rough:.55}),t.l=F(e,.31,.31,.02,0,.78,0,`#7a8f3a`,{rough:.15}),t.b=Array.from({length:8},(t,n)=>I(e,.05,i3(n*2.4)*.18,.8,r3(n*2.4)*.18,`#a3b85a`,v3)),t.s=[0,1,2].map(()=>I(e,.08,0,1,0,`#c9dca0`,{opacity:.4}))},tick(e,t,n){e.f.forEach((e,r)=>{e.visible=n>.05,fv(e,.07*n,t,r)}),e.b.forEach((e,r)=>{let i=(t*.7+r*.29)%1;e.position.y=.78+i*.09*n,e.scale.setScalar(.001+.065*r3(i*n3)*(.3+.7*n))}),e.s.forEach((e,r)=>{let i=(t*.3+r/3)%1;e.visible=n>.2,e.position.set(r3(t+r*2)*.1,.85+i*.32*n,0),e.scale.setScalar(.001+.1*r3(i*n3))})}},{id:`m_jars`,name:`Stolen ingredients`,cat:`potion`,kind:`small`,size:[1.15,.6,.6],build(e){S3(e,-.4,-.05,.42,`#8fae5c`),S3(e,-.13,.08,.34,`#6b4a8c`),S3(e,.14,-.06,.46,`#8c3f3a`);let t=z(e,.4,0,.05);[0,1,2,3].forEach(e=>F(t,.055-e*.012,.065-e*.012,.11,e*.02,e*.1,0,`#e6dcc0`,{rot:[0,0,-.15*e]})),[[-.4,`FLIES`],[.14,`SNAKE`]].forEach(([t,n])=>U(e,n,.18,.09,t,.18,.072,{paper:`#efe3c4`}))}},{id:`m_potent`,name:`Moste Potente Potions`,cat:`potion`,kind:`small`,size:[.9,.3,.7],build(e){P(e,.82,.2,.62,0,0,0,`#3f3a5a`,{r:.04}),P(e,.78,.15,.59,.035,.025,.03,`#d9c79a`,{r:.015}),U(e,`MOSTE
POTENTE
POTIONS`,.55,.42,0,.206,0,{ink:`#e2c777`,rot:[-n3/2,0,0]}),[-1,1].forEach(t=>[-1,1].forEach(n=>I(e,.045,t*.36,.19,n*.26,_3,{...H,s:[1,.5,1]})))}},{id:`m_glasses`,name:`Three brave glasses`,cat:`potion`,kind:`small`,size:[.95,.4,.5],act:[`Cheers!`,`Put down`],build(e,t){t.n=[`#8a8f3a`,`#c9a23a`,`#6f5a2f`].map((t,n)=>{let r=z(e,-.3+n*.3,0,n%2*.1-.04);return F(r,.08,.065,.2,0,.02,0,t,{rough:.15}),F(r,.11,.08,.3,0,0,0,`#e6f4f6`,{opacity:.35,rough:.05}),r})},tick(e,t,n){e.n.forEach((e,r)=>{e.position.y=n*(.22+r3(t*2+r)*.03),e.position.x=(r-1)*(.3-n*.09),e.rotation.z=(r-1)*n*.3})}},{id:`m_cakes`,name:`Drowsy chocolate cakes`,cat:`potion`,kind:`small`,size:[.85,.75,.6],act:[`Levitate`,`Set down`],build(e,t){F(e,.34,.26,.04,0,0,0,o3,v3),t.n=[-.15,.15].map(t=>{let n=z(e,t,.04,0);return F(n,.12,.09,.13,0,0,0,`#5b3a26`),I(n,.13,0,.16,0,B.choc,{s:[1,.7,1]}),I(n,.035,0,.27,0,B.red),n})},tick(e,t,n){e.n.forEach((e,r)=>{e.position.y=.04+n*(.27+r3(t*2+r*2)*.06),e.rotation.y=t*n})}},{id:`m_myrtle`,name:`Moaning Myrtle`,cat:`people`,kind:`floor`,size:[1.5,3,1.5],alive:!0,shriek:!0,act:[`Tease her`,`Say sorry`],build(e,t){let n=t.n=z(e,0,.6,0);W(n,t,{hair:`#4c4a58`,style:`fringe`,glasses:`#3b3a48`,robe:`#4a5168`,front:`#7d879c`,tie:vv.ravenclaw,stern:!0}),[-1,1].forEach(e=>{[0,1,2].forEach(n=>I(t.head,.12-n*.018,e*(.46+n*.025),-.1-n*.14,-.02,`#4c4a58`)),L(t.head,.09,.02,e*.45,-.03,-.02,`#8fa8cc`,{rot:[n3/2,0,0]})}),n.children[0].children.slice(0,2).forEach(e=>{e.visible=!1}),y3(e),t.d=Array.from({length:6},()=>I(e,.03,0,1,0,`#bfe9f5`,{rough:.05,shadow:!1}))},tick(e,t,n){e.n.position.set(r3(t*3)*.12*n,.55+r3(t*1.3)*.1,0),e.n.rotation.y=r3(t*.5)*.3+n*r3(t*2.4)*.8,e.n.rotation.z=n*r3(t*3)*.13,e.head.rotation.x=.12-n*.45,e.head.rotation.z=r3(t*.8)*.1,[e.armL,e.armR].forEach((e,r)=>{e.rotation.z=(r?1:-1)*(.36+n*(1.7+r3(t*11)*.25))}),e.d.forEach((e,r)=>{let i=(t*(.5+n*.6)+r/6)%1;e.position.set((r%2?1:-1)*(.16+i*(.1+n*.4)),2-i*1.4,.42+i*.12),e.scale.setScalar(.03*(1-i*.4))})}},{...Ev,id:`m_harry`,name:`Harry`,build(e,t){W(e,t,{...Tv.harry})}},{...Ev,id:`m_ron`,name:`Ron`,build(e,t){W(e,t,{...Tv.ron})}},{...Ev,id:`m_hermione`,name:`Hermione`,build(e,t){W(e,t,{...Tv.hermione})}},{...Ev,id:`m_cat`,name:`Hermione, slightly cat`,build(e,t){let n=`#a9835c`;W(e,t,{...Tv.hermione,skin:`#c9a67c`,gloves:n}),[-1,1].forEach(e=>{F(t.head,0,.13,.26,e*.26,.4,0,n,{seg:10,rot:[0,0,-e*.3]}),F(t.head,0,.07,.16,e*.262,.42,.05,B.pink,{seg:8,rot:[0,0,-e*.3]}),[-.05,0,.05].forEach(n=>R(t.head,.006,.22,e*.27,-.1+n,.38,B.white,{rot:[0,0,n3/2+e*n*4]}))}),I(t.head,.045,0,-.06,.45,B.pink,{s:[1.2,.8,.7]});for(let e=0;e<9;e++)I(t.body,.07,.15+r3(e*.5)*.18,.18+e*.075,-.42-r3(e*.4)*.12,n,{rough:1})}},{...Ev,id:`m_ginny`,name:`Ginny`,build(e,t){W(e,t,{s:.92,hair:`#d8692d`,style:`long`,freckles:!0,front:`#8f8a88`,tie:vv.gryffindor}),P(t.armL,.26,.34,.07,.04,-.7,.12,p3,{r:.02})}},{...ey,id:`m_lockhart`,name:`Professor Lockhart`,size:[1.75,2.75,1.5],build(e,t){W(e,t,{s:1.22,robe:`#8f7fc0`,front:`#e6d9a8`,hair:`#e6bf5a`,style:`curls`,tie:[`#6a5aa0`,_3]}),P(t.head,.15,.04,.02,0,-.185,.395,`#ffffff`,{r:.01}),L(t.body,.26,.06,0,1.08,0,_3,{rot:[n3/2,0,0]})}},{id:`m_fawkes`,name:`Fawkes`,cat:`people`,kind:`small`,size:[.95,1.2,.95],alive:!0,act:[`Spread wings`,`Settle`],build(e,t){let n=`#d1402c`,r=`#f0a63a`;F(e,.2,.24,.06,0,0,0,_3,H),F(e,.03,.03,.3,0,.05,0,_3,H),R(e,.03,.4,0,.37,0,_3,{...H,rot:[0,0,n3/2]});let i=t.n=z(e,0,.4,0);I(i,.18,0,.18,0,n,{s:[.9,1.15,1],rough:.9}),I(i,.13,0,.17,.09,r,{rough:.9}),[-1,0,1].forEach(e=>R(i,.035,.42,e*.06,-.1,-.2,e?r:n,{rot:[.5,0,e*.15]})),t.h=z(i,0,.45,.05),I(t.h,.13,0,0,0,n,{rough:.9}),F(t.h,.04,.003,.13,0,-.08,.15,r,{rot:[-1,0,0],seg:8}),[-1,1].forEach(e=>I(t.h,.024,e*.075,.03,.095,p3,v3)),[0,1,2].forEach(e=>R(t.h,.018,.13,0,.13,-.03-e*.045,r,{rot:[-.4-e*.35,0,0]})),t.w=[-1,1].map(e=>{let t=z(i,e*.13,.3,-.02);return[0,1,2,3].forEach(i=>R(t,.045,.24-i*.02,e*.045,-.13,-.09+i*.05,i%2?r:n,{rough:.9})),t})},tick(e,t,n){e.w.forEach((e,r)=>{e.rotation.z=(r?1:-1)*n*(1.5+r3(t*6)*.45)}),e.h.rotation.y=r3(t*.7)*.6}},{id:`m_mirror`,name:`Haunted mirror`,cat:`walls`,kind:`wall`,size:[1.25,1.9,.25],count:2,act:[`Look closer`,`Look away`],build(e,t){P(e,1.2,1.85,.1,0,.02,-.07,_3,{...H,r:.05}),P(e,.98,1.6,.03,0,.14,-.025,`#a9c9cf`,{metal:.45,rough:.15,r:.01}),I(e,.1,0,1.82,0,_3,{...H,s:[2,.6,.8]}),[[.2,1.25,.5,.5],[.32,1.05,.35,-.7],[.12,1.42,.25,1.4]].forEach(([t,n,r,i])=>P(e,.01,r,.008,t,n-r/2,-.006,`#f4fbfc`,{r:.002,rot:[0,0,i]})),t.n=z(e,0,.85,-.01),t.n.scale.set(.8,.8,.08),Sv(t.n,0,0,0,{hair:`#4c4a58`,style:`fringe`,glasses:`#3b3a48`,stern:!0}),y3(t.n)},tick(e,t,n){e.n.visible=n>.03,e.n.scale.set(.8*n+.001,.8*n+.001,.08),e.n.position.x=r3(t*.9)*.06}},{id:`m_window`,name:`Tall leaded window`,cat:`walls`,kind:`wall`,size:[1.5,3,.35],count:2,on:!0,light:{y:1.4,z:.8,color:`#bfe0e6`,power:3},build(e){let t=`#a9cdd0`,n={glow:.3};P(e,1.2,2.15,.03,0,.14,-.15,t,{...n,r:.01}),F(e,.6,.6,.03,0,2.27,-.15,t,{...n,rot:[n3/2,0,0]}),[[`#7fb7b0`,-.3,.6],[`#c5dcae`,.3,1.1],[`#7fb7b0`,.3,1.9],[`#c5dcae`,-.3,1.5]].forEach(([t,r,i])=>P(e,.36,.36,.02,r,i,-.135,t,{...n,r:.005,rot:[0,0,n3/4]})),[-1,1].forEach(t=>P(e,.15,2.25,.28,t*.67,.1,-.03,s3,{r:.03})),L(e,.67,.08,0,2.27,-.03,s3,{arc:n3}),P(e,1.5,.14,.35,0,0,0,c3,{r:.03}),P(e,.05,2.7,.05,0,.14,-.1,d3,{r:.015}),[.8,1.55,2.27].forEach(t=>P(e,1.2,.05,.05,0,t,-.1,d3,{r:.015}))}},{id:`m_pipes`,name:`Leaky pipes`,cat:`walls`,kind:`wall`,size:[2,3,.5],build(e,t){let n=`#8a9c8f`,r={metal:.45,rough:.45};[[-.75,.13,2.95],[.15,.1,1.9]].forEach(([t,i,a])=>{F(e,i,i,a,t,.02,0,n,r),[.4,a-.35].forEach(n=>F(e,i+.05,i+.05,.12,t,n,0,`#728478`,r))}),R(e,.1,1.5,.1,1.92,0,n,{...r,rot:[0,0,n3/2]}),F(e,.1,.1,1.2,.85,.75,0,n,r),F(e,.15,.15,.1,.85,.72,0,`#728478`,r),t.v=z(e,-.3,1.92,.14),L(t.v,.17,.035,0,0,.06,B.red),[0,1].forEach(e=>P(t.v,.3,.035,.03,0,-.017,.06,B.red,{rot:[0,0,e*n3/2]})),t.d=[0,1,2].map(()=>I(e,.035,.85,.6,0,m3,{rough:.05,s:[1,1.4,1]}))},tick(e,t){e.d.forEach((e,n)=>{let r=(t*.6+n/3)%1;e.position.y=.68-r*r*.62}),e.v.rotation.z=Math.max(0,r3(t*.5))*.4}},{id:`m_sconce`,name:`Candle sconce`,cat:`walls`,kind:`wall`,size:[.75,1.1,.6],count:3,on:!0,act:[`Light`,`Snuff`],light:{y:.9,z:.4,color:`#ffc872`,power:6},build(e,t){F(e,.16,.16,.05,0,0,0,B.brass,{...H,rot:[n3/2,0,0]}).position.set(0,.35,-.26),t.f=[-.22,0,.22].map((t,n)=>{let r=n===1?.42:.3;return R(e,.022,.24,t/2,r-.03,-.08,B.brass,{...H,rot:[1.2,0,-t*2]}),F(e,.09,.05,.05,t,r,.05,B.brass,H),F(e,.045,.05,.3,t,r+.04,.05,B.cream),dv(e,t,r+.42,.05,.036)})},tick(e,t,n){e.f.forEach((r,i)=>{r.visible=n>.1,fv(r,.036*n,t,e.seed+i)})}},{id:`m_mermaid`,name:`Mermaid picture`,cat:`walls`,kind:`wall`,size:[1.75,1.5,.25],build(e,t){P(e,1.75,1.5,.1,0,0,-.07,_3,{...H,r:.05}),P(e,1.5,1.25,.03,0,.125,-.02,`#6fb0b8`,{r:.01});let n=z(e,0,0,0);n.scale.z=.12,I(n,.42,.05,.13,0,`#7d8a80`,{half:!0,s:[1.4,.8,1]});let r=z(n,0,.62,.5);r.scale.setScalar(.5),I(r,.24,0,-.02,0,`#f3c9a2`,{s:[.9,1.2,1]}),t.h=Sv(r,0,.62,.1,{hair:`#e8c25a`,style:`long`}),t.t=[];let i=z(r,0,-.22,0);for(let e=0;e<6;e++)I(i,.25-e*.03,.08,0,0,e%2?`#3f9a86`:`#56b39a`,v3),t.t.push(i),i=z(i,.2,-.04,0);[-1,1].forEach(e=>I(i,.16,.08,e*.1,0,`#86d0b8`,{s:[1.1,.6,1],rot:[0,0,e*.7]})),t.b=[0,1,2,3].map(()=>I(n,.03,0,0,1,`#eafafc`,v3))},tick(e,t){e.t.forEach((e,n)=>{e.rotation.z=(n?.12:-.35)+r3(t*1.6-n*.6)*.1}),e.h.rotation.z=r3(t*.8)*.12,e.b.forEach((e,n)=>{let r=(t*.2+n/4)%1;e.position.set(-.5+r3(t+n)*.04+n%2*.1,.2+r*1.05,1)})}},{id:`m_shelf`,name:`Tiled shelf`,cat:`walls`,kind:`wall`,size:[2.5,.4,.75],count:2,surfaces:[[0,0,2.5,.75,.4]],build(e){P(e,2.5,.11,.75,0,.29,0,o3,{r:.03,...v3}),[-.9,.9].forEach(t=>{P(e,.08,.3,.06,t,0,-.34,B.brass,{...H,r:.02}),P(e,.06,.05,.5,t,.18,-.12,B.brass,{...H,r:.02,rot:[-.35,0,0]})})}},{id:`m_rail`,name:`House towels`,cat:`walls`,kind:`wall`,size:[1.5,1.1,.3],build(e){R(e,.03,1.4,0,1,.02,B.brass,{...H,rot:[0,0,n3/2]}),[-.66,.66].forEach(t=>P(e,.06,.06,.2,t,.97,-.06,B.brass,{...H,r:.02})),[[`gryffindor`,-.32],[`ravenclaw`,.32]].forEach(([t,n])=>{P(e,.5,.9,.09,n,.13,.02,vv[t][0],{r:.035,rough:1}),[.24,.36].forEach(r=>P(e,.505,.05,.1,n,r,.02,vv[t][1],{r:.015,rough:1}))})}}],example:[[`m_puddle`,3.5,.2,0],[`m_puddle`,-1.9,3.7,0],[`m_mystall`,-4.2,-4.125,0],[`m_stall`,-2.7,-4.125,0],[`m_stall`,-1.2,-4.125,0],[`m_stall`,.3,-4.125,0],[`m_radiator`,1.8,-4.7,0],[`m_basilisk`,3.75,-3.75,0],[`m_tub`,-4.25,-.6,1],[`m_mop`,-4.45,-2.65,0],[`m_stool`,-4.45,1.45,0],[[`m_rolls`,0,0,1]],[`m_stool`,-4.45,2.8,0],[[`m_fawkes`,0,0,1]],[`m_sinks`,.7,0,0],[`m_myrtle`,-2.2,-1.9,0],[`m_cauldron`,-3,4.3,0],[`m_sign`,4.3,-1.6,0],[`m_stool`,4.3,.6,0],[[`m_cakes`,0,0,0]],[`m_harry`,-2.4,1,0],[`m_ron`,-2.3,2.5,0],[`m_hermione`,-.8,2.7,0],[`m_cat`,.7,2.9,0],[`m_ginny`,2.1,3.3,0],[`m_lockhart`,4.1,1.95,0],[`m_writing`,-2.05,4.3,0,`wall`],[`m_window`,.6,3.3,0,`wall`],[`m_window`,3.75,3.2,0,`wall`],[`m_mirror`,2,2,0,`wall`],[`m_sconce`,2.2,4.5,0,`wall`],[`m_sconce`,1.45,3.9,1,`wall`],[`m_pipes`,-3.9,3.35,1,`wall`],[`m_mermaid`,-1.6,3,1,`wall`],[`m_mirror`,.2,2.2,1,`wall`],[`m_spiders`,.2,4.6,1,`wall`],[`m_shelf`,2.4,2.3,1,`wall`],[[`m_jars`,.6,0,0],[`m_potent`,-.5,0,0]],[`m_shelf`,3.6,3.9,1,`wall`],[[`m_diary`,.7,0,0],[`m_glasses`,-.7,0,0]],[`m_rail`,4.2,1.1,1,`wall`]]},{PI:w3,sin:T3,cos:E3,abs:e6}=Math,t6=`#f1ece1`,n6=`#d9d1c1`,G=`#e0a93a`,r6=`#6b4429`,i6=`#55351f`,a6=`#46424c`,o6=`#2b2430`,s6=`#c3c4c0`,c6=`#9ea19f`,l6=`#e2dccd`,u6=`#b9a7a2`,d6=`#cbb083`,K={metal:.6,rough:.28},f6={metal:.6,rough:.45};function p6(e,t,n={}){W(e,t,{s:.82,skin:d6,hair:`none`,brow:`#6b5a48`,stern:!0,robe:`#2f2d38`,front:`#efe9dc`,tie:[`#8c2f33`,G],...n});let r=t.head,i=n.skin||d6;[-1,1].forEach(e=>{F(r,.004,.13,.42,e*.56,-.15,-.02,i,{seg:10,s:[1,1,.45],rot:[0,0,-e*1.15]}),I(r,.12,e*.36,.12,-.18,`#d8d2c4`,{s:[.6,.9,1],rough:1})}),F(r,.075,.018,.27,0,-.2,.47,i,{seg:10,rot:[-1.2,0,0]}),I(r,.06,0,-.09,.42,i),F(r,.02,.1,.14,0,-.5,.2,i,{seg:10,rot:[w3-.4,0,0]}),n.specs&&[-1,1].forEach(e=>L(r,.095,.014,e*.15,.01,.415,G,K))}function m6(e,t,n,r,i=G){I(e,1,0,0,0,`#c98f2a`,{half:!0,s:[t*.93,n*.93,t*.93],...K});for(let a=0;a<r;a++){let o=(a+.5)/r,s=Math.sqrt(o)*.97,c=a*2.4;F(e,.085,.085,.022,E3(c)*t*s,n*Math.sqrt(1-s*s)*.97,T3(c)*t*s,a%7?i:`#dfe3e6`,{seg:12,...K,rot:[T3(c)*s*1.1,0,-E3(c)*s*1.1]})}}var h6=(e,t,n,r,i=G,a=.09)=>{for(let o=0;o<r;o++)F(e,a,a,.034,t+T3(o*2.1)*.008,o*.037,n+E3(o*1.7)*.008,i,{seg:16,...K})};function g6(e,t,n,r,i){P(e,n,r-.2,.75,0,0,.35,r6,{r:.05}),P(e,n+.1,.16,.95,0,r-.2,.35,i6,{r:.05}),P(e,n+.08,.18,.85,0,0,.35,i6,{r:.04});let a=Math.round(n/.7),o=(n-.2)/a;for(let t=0;t<a;t++)P(e,o-.1,r-.75,.04,-n/2+.1+o*(t+.5),.3,.73,`#7d5232`,{r:.02}),I(e,.07,-n/2+.1+o*(t+.5),r*.5,.75,G,{...K,s:[1,1,.5]});F(e,.3,.36,r-.85,0,0,-.55,i6),t.s=z(e,0,r-.88,-.52),p6(t.s,t,{s:.88,...i});let s=z(e,n/2-.2,r-.04,.5);F(s,.09,.11,.03,0,0,0,G,K),F(s,.018,.018,.34,0,0,0,G,K),R(s,.08,.2,0,.38,0,`#3f8a5c`,{rot:[0,0,w3/2],glow:.25})}var _6=[{id:`v_dragon`,name:`Ironbelly dragon`,cat:`dragon`,kind:`floor`,size:[4.5,4.5,4.5],alive:!0,act:[`Wake it up`,`Shake the Clankers`],light:{y:1.6,z:2.4,color:`#ff8a35`,power:14},build(e,t){let n={rough:.7},r=t.b=z(e,0,0,-.55);I(r,.95,0,1.25,-.25,s6,{...n,s:[.98,.9,1.35]}),I(r,.82,0,1.12,0,l6,{...n,s:[.95,.88,1.3]}),I(r,.72,0,1.45,.75,s6,{...n,s:[.95,1,.9]}),I(r,.55,0,1.3,.98,l6,{...n,s:[.9,1,.8]});for(let e=0;e<9;e++)F(r,0,.12-e6(e-4)*.01,.3,0,2.02-(e-5)**2*.022,.75-e*.24,c6,{seg:5,rot:[-.35,0,0]});[-1,1].forEach(e=>{I(r,.5,e*.72,.85,-.75,s6,{...n,s:[.7,1.1,1]}),R(r,.17,.4,e*.9,.38,-.5,s6,{...n,rot:[-.4,0,0]}),R(r,.17,.75,e*.62,.65,.98,s6,{...n,rot:[-.12,0,e*.12]}),[[.92,-.25],[.68,1.15]].forEach(([t,i])=>{I(r,.21,e*t,.12,i,c6,{...n,s:[1,.55,1.3]}),[-1,0,1].forEach(n=>F(r,.05,.002,.2,e*t+n*.12,0,i+.3,o6,{seg:7,rot:[-1.35,0,0]})),L(r,.2,.05,e*(t+(i>0?-.04:0)),.32,i-.13,a6,{...f6,rot:[w3/2,0,0]})})}),t.tl=[];for(let e=0;e<15;e++){let i=e/14,a=-w3/2-i*2.1;t.tl.push(I(r,.4-i*.33,E3(a)*(.6+i*.95),.62-i*.5,-.45+T3(a)*(.95+i*.02)+i*.5,e%2?s6:c6,n))}let i=z(r,0,1.75,1);i.rotation.x=.35,t.nk=[];for(let e=0;e<8;e++)I(i,.38-e*.021,0,0,0,e%2?s6:`#b7b9b5`,n),I(i,.29-e*.015,0,-.02,.14,l6,n),e%2&&F(i,0,.07,.24,0,0,-.36,c6,{seg:5,rot:[-1.3,0,0]}),e===3&&L(i,.36,.08,0,.04,0,a6,{...f6,rot:[w3/2,0,0]}),t.nk.push(i),i=z(i,0,.235,.02);let a=t.h=i;I(a,.32,0,.05,.05,s6,{...n,s:[1,.82,1.15]}),P(a,.4,.23,.62,0,-.06,.48,s6,{r:.1,...n}),[-1,1].forEach(e=>{I(a,.075,e*.2,.14,.28,`#f3e9e4`,{glow:.25,rough:.15}),I(a,.03,e*.235,.145,.335,`#d98a8a`),P(a,.13,.05,.24,e*.19,.2,.27,c6,{r:.02,rot:[.15,0,-e*.3]}),I(a,.035,e*.11,.15,.77,o6),F(a,.005,.085,.55,e*.22,.14,-.28,`#6f6a66`,{seg:9,rot:[-1,0,-e*.25]}),F(a,.004,.05,.25,e*.31,-.02,-.1,`#6f6a66`,{seg:8,rot:[-.9,0,-e*.9]}),[0,1,2,3].forEach(t=>F(a,.028,.002,.11,e*(.17-t*.012),-.14,.35+t*.13,B.white,{seg:6}))}),t.j=z(a,0,-.1,.12),P(t.j,.34,.12,.58,0,-.12,.3,l6,{r:.055,...n}),P(t.j,.13,.04,.45,0,-.01,.3,`#b84a4a`,{r:.018}),t.f=Array.from({length:16},(e,t)=>I(a,.1,0,0,1,t%3?`#ff8a2e`:`#ffd45e`,{unlit:!0,glow:1,shadow:!1})),t.w=[-1,1].map(e=>{let t=z(r,e*.62,1.85,.15);sv(t,[[0,0],[.72,1.35],[1.42,1.72],[1.5,.95],[1.28,.6],[1.3,.1],[.95,-.05],[.85,-.55],[.45,-.35]].map(([t,n])=>[t*e,n]),0,0,0,u6,{rough:.85});let n=(n,r,i,a,o)=>{let s=Math.hypot(i-n,a-r);R(t,o,s,e*(n+i)/2,(r+a)/2,0,c6,{rot:[0,0,-e*Math.atan2(i-n,a-r)]})};return n(0,0,.72,1.35,.075),n(.72,1.35,1.42,1.72,.045),n(.72,1.35,1.48,.95,.035),n(.72,1.35,1.28,.12,.035),n(.72,1.35,.85,-.5,.035),F(t,0,.05,.22,e*.7,1.38,0,o6,{seg:7}),t.rotation.x=-.35,t}),[-1,1].forEach(t=>{F(e,.2,.24,.12,t*1.7,0,1.45,a6,f6);for(let n=0;n<7;n++)L(e,.09,.028,t*(1.62-n*.14),.13+T3(n*.52)*.04+n*.018,1.35-n*.1,a6,{...f6,rot:[n%2?0:w3/2,.6,0]})})},tick(e,t,n){let r=T3(t*1.1);e.b.scale.set(.94,.94+r*.012,.94),e.nk.forEach((e,i)=>{i&&(e.rotation.x=(i<4?-.03:.2)-n*.1+r*.008),e.rotation.z=(i?-.05:0)+T3(t*.5-i*.25)*.035,e.rotation.y=.06+T3(t*.37)*.04}),e.h.rotation.x=-.86+n*.72,e.j.rotation.x=n*.5,e.w.forEach((e,r)=>{e.rotation.y=(r?-1:1)*(.45-n*.3+T3(t*(1+n*2.5))*(.04+n*.12))}),e.f.forEach((e,r)=>{let i=(t*1.5+r/16)%1;e.visible=n>.5,e.position.set(T3(r*2.4+t*3)*i*.22,-.12-i*.12+E3(r*1.9)*i*.18,.55+i*1.8*n),e.scale.setScalar(.05+T3(Math.min(1,i*1.15)*w3)*.2)}),e.tl.forEach((e,n)=>{e.position.y=.62-n/14*.5+Math.max(0,T3(t*.9-n*.35))*.08*(n/14)})}},{id:`v_clankers`,name:`Clankers`,cat:`dragon`,kind:`small`,size:[.95,.75,.6],act:[`Clank!`,`Quiet`],build(e,t){P(e,.9,.05,.5,0,0,0,r6),t.n=[-.24,.24].map(t=>{let n=z(e,t,.3,0);return ov(n,[[.17,-.24],[.14,-.12],[.1,.02],[0,.06]],0,0,0,`#a9773a`,K),F(n,.03,.03,.26,0,.04,0,i6),I(n,.045,0,-.2,0,a6),n})},tick(e,t,n){e.n.forEach((e,r)=>{e.rotation.z=n*T3(t*18+r*w3)*.45,e.position.y=.3+n*.08})}},{id:`v_rubble`,name:`Broken marble`,cat:`dragon`,kind:`floor`,size:[1.75,1.1,1.5],build(e){F(e,.36,.36,.85,0,0,0,t6,{rot:[0,.4,w3/2],flat:!0,seg:14}).position.set(-.2,.36,-.15),L(e,.36,.05,.2,.36,.02,G,{...K,rot:[0,.4+w3/2,0]}),[[.45,0,.3,.4],[-.45,0,.42,.3],[.1,0,.5,.25],[.6,0,-.35,.32],[0,.68,-.15,.26],[-.62,0,-.5,.2]].forEach(([t,n,r,i],a)=>P(e,i,i*.8,i*.9,t,n+.08,r,a%2?n6:t6,{r:.03,rot:[a*.35,a,a*.2]}))}},{id:`v_vault`,name:`High-security vault`,cat:`vaults`,kind:`wall`,door:!0,size:[2.75,3.75,.75],act:[`Goblin, touch the door`,`Lock the vault`],light:{y:1.4,z:1,color:`#ffc850`,power:9},build(e,t){P(e,2.75,3.7,.3,0,0,-.22,`#8c8a86`,{r:.05,rough:.9}),cv(16,t=>{T3(t)>-.92&&P(e,.36,.34,.2,E3(t)*1.18,1.75+T3(t)*1.18-.17,-.02,`#a5a39e`,{r:.04,rot:[0,0,t-w3/2]})}),t.gl=F(e,1.02,1.02,.04,0,0,0,`#d99a2b`,{own:!0,unlit:!0,glow:.3,rot:[w3/2,0,0]}),t.gl.position.set(0,1.75,-.05);let n=z(e,0,.98,.02);n.scale.z=.24,m6(n,.62,.5,40),[[-.3,.52,B.red],[.25,.5,`#4f9ad0`]].forEach(([e,t,r])=>I(n,.075,e,t,.3,r,{rough:.1})),ov(n,[[0,0],[.12,.02],[.03,.08],[.03,.2],[.13,.3],[.14,.45]],0,.48,0,G,K);let r=z(t.d=z(e,-1.04,1.75,.12),1.04,0,0);F(r,1.02,1.02,.2,0,-.1,0,a6,{...f6,rot:[w3/2,0,0]}).position.y=0,L(r,.96,.06,0,0,.1,G,K),cv(12,e=>I(r,.05,E3(e)*.82,T3(e)*.82,.11,G,K)),L(r,.55,.035,0,0,.12,`#8c8a93`,f6),[.35,.8].forEach(e=>L(r,e,.04,0,0,-.1,G,K)),t.wh=z(r,0,0,.17),L(t.wh,.3,.035,0,0,0,G,K),cv(6,e=>R(t.wh,.022,.6,0,0,0,G,{...K,rot:[0,0,e]})),I(t.wh,.08,0,0,.02,G,K),t.bt=[],cv(8,e=>t.bt.push([R(r,.04,.24,0,0,.12,`#b9bcc4`,{...f6,rot:[0,0,e-w3/2]}),e]))},tick(e,t,n){let r=uv(n*2),i=uv(n*2-1);e.wh.rotation.z=-r*w3*1.5,e.bt.forEach(([e,t])=>{let n=.72-r*.12;e.position.x=E3(t)*n,e.position.y=T3(t)*n}),e.d.rotation.y=-i*1.75,e.gl.material.emissiveIntensity=.2+i*.7}},{id:`v_713`,name:`Vault 713`,cat:`vaults`,kind:`wall`,door:!0,size:[1.75,2.75,.6],act:[`Unlock`,`Lock`],build(e,t){P(e,1.75,2.7,.25,0,0,-.17,`#8c8a86`,{r:.05,rough:.9}),P(e,1.25,2.05,.03,0,.1,-.045,`#241f1e`,{r:.01}),P(e,.5,.35,.05,0,.1,-.01,`#6e6a63`,{r:.02});let n=z(e,0,.45,.01);n.scale.z=.3,I(n,.15,0,.13,0,`#b08a5e`,{s:[1.1,.85,1],rough:1}),P(n,.34,.025,.32,0,.12,0,`#d9c9a8`,{r:.01}),P(n,.025,.27,.32,0,0,0,`#d9c9a8`,{r:.01}),U(e,`713`,.62,.3,0,2.42,-.035,{ink:`#f0d58c`});let r=t.d=z(e,-.64,0,.05);P(r,1.28,2.08,.12,.64,.08,0,`#55606b`,{r:.03,...f6}),[.35,1,1.65].forEach(e=>P(r,1.28,.1,.15,.64,e,0,a6,{...f6,r:.02})),cv(8,(e,t)=>I(r,.035,.64+(t%4-1.5)*.34,t<4?.4:1.7,.085,G,K)),F(r,.12,.12,.05,0,0,0,G,{...K,rot:[w3/2,0,0]}).position.set(1,1.22,.08),P(r,.03,.09,.02,1,1.16,.11,o6,{r:.006})},tick(e,t,n){e.d.rotation.y=-n*1.8}},{id:`v_downfall`,name:`Thief's Downfall`,cat:`vaults`,kind:`wall`,door:!0,size:[1.25,5,.75],on:!0,act:[`Let it pour`,`Stop the water`],build(e,t){[[0,.9],[.9,.75],[1.9,.85],[2.9,.7],[3.8,.9]].forEach(([t,n],r)=>[-1,1].forEach(i=>I(e,.35,i*.4,t+.42,-.15,[`#7d7a75`,`#8c8983`,`#716e6a`][(r+ +(i>0))%3],{s:[.62,n*1.35,.6],rough:1}))),P(e,1.2,.35,.65,0,4.6,-.03,`#7d7a75`,{r:.12,rough:1}),P(e,1.2,.22,.72,0,0,0,`#7d7a75`,{r:.08,rough:1}),t.p=P(e,1,.05,.55,0,.2,.02,`#8fd0dc`,{rough:.05,r:.02}),t.w=[-.27,-.09,.09,.27].map((t,n)=>P(e,.2,4.4,.05,t,.22,.1+n%2*.05,n%2?`#a9dfe8`:`#8fd0dc`,{opacity:.72,rough:.05,r:.02})),t.d=Array.from({length:16},(t,n)=>I(e,.055,0,1,.2,`#e6f8fb`,{rough:.1,shadow:!1}))},tick(e,t,n){e.w.forEach((e,r)=>{e.visible=n>.03,e.scale.y=n,e.position.y=4.62-2.2*n,e.scale.x=1+T3(t*9+r*2)*.09}),e.d.forEach((e,r)=>{let i=(t*.9+r/16)%1;e.visible=n>.7,r%2?e.position.set((r*.618%1-.5)*.7,4.5-i*i*4.2,.2):e.position.set((r*.618%1-.5)*.9,.24+T3(i*w3)*.35,.2+i*.1)})}},{id:`v_rails`,name:`Mine-cart rails`,cat:`vaults`,kind:`rug`,size:[1.75,.1,4],build(e){for(let t=0;t<8;t++)P(e,1.7,.035,.24,0,0,-1.75+t*.5,`#5a4130`,{r:.012,rough:1});[-.55,.55].forEach(t=>P(e,.08,.075,4,t,.02,0,`#8c8f96`,{...f6,r:.015}))}},{id:`v_cart`,name:`Runaway vault cart`,cat:`vaults`,kind:`floor`,size:[1.75,1.75,2.5],act:[`One speed only!`,`Brake`],light:{y:1.3,z:1.2,color:`#ffbe62`,power:4},build(e,t){t.wh=[],[-1,1].forEach(n=>[-.7,.7].forEach(r=>{let i=z(e,n*.55,.3,r);F(i,.23,.23,.09,0,-.045,0,a6,{...f6,rot:[0,0,w3/2]}).position.y=0,cv(3,e=>P(i,.1,.36,.045,0,-.18,0,G,{...K,r:.012,rot:[0,0,0]}).rotation.set(e/2,0,0)),t.wh.push(i)}));let n=t.n=z(e,0,.42,0);P(n,1.3,.12,2.2,0,0,0,i6,{r:.04}),[-1,1].forEach(e=>{P(n,.1,.6,2.25,e*.65,.08,0,r6,{r:.04,rot:[0,0,-e*.1]}),P(n,.12,.08,2.3,e*.68,.66,0,G,{...K,r:.03})}),[-1.08,1.08].forEach(e=>P(n,1.3,.6,.1,0,.08,e,r6,{r:.04})),[-.55,.3].forEach(e=>{P(n,1.15,.1,.45,0,.32,e,`#8c2f33`,{r:.04,rough:1}),P(n,1.15,.45,.09,0,.4,e-.25,`#8c2f33`,{r:.04,rough:1})}),F(n,.03,.03,.55,.5,.66,1,a6),F(n,.12,.12,.22,.5,1.02,1,`#ffe2a0`,{opacity:.45,rough:.05}),F(n,.03,.15,.1,.5,1.23,1,a6),t.f=dv(n,.5,1.13,1,.05)},tick(e,t,n){let r=lv(e,t,n);e.wh.forEach(e=>{e.rotation.x=r*14}),e.n.position.y=.42+n*e6(T3(t*17))*.05,e.n.rotation.z=n*T3(t*6)*.05,e.n.rotation.x=n*T3(t*4.3)*.04,fv(e.f,.05,t,e.seed)}},{id:`v_gold`,name:`Mountain of Galleons`,cat:`vaults`,kind:`floor`,size:[2.2,1.5,2.2],act:[`Touch the treasure`,`Finite!`],build(e,t){m6(e,1.02,.85,130),I(e,.09,.4,.75,.4,B.red,{rough:.1}),I(e,.09,-.35,.72,.5,`#4f9ad0`,{rough:.1}),I(e,.08,.05,.6,.78,`#4fae74`,{rough:.1}),ov(e,[[0,0],[.13,.02],[.03,.09],[.03,.2],[.14,.32],[.15,.48]],-.1,.8,.1,G,K),t.c=Array.from({length:18},(t,n)=>{let r=z(e);return ov(r,[[0,0],[.09,.01],[.025,.06],[.025,.14],[.1,.22],[.11,.33]],0,0,0,G,K),r})},tick(e,t,n){e.c.forEach((e,r)=>{let i=(t*.45+r/18)%1,a=r*2.4;e.visible=n>.1,e.position.set(E3(a)*(.15+i*.85),.75+T3(i*w3)*.85*n-i*.72,T3(a)*(.15+i*.85)),e.rotation.set(i*5,0,i*4+r),e.scale.setScalar(Math.min(1,i*5)*n+.001)})}},{id:`v_chest`,name:`Treasure chest`,cat:`vaults`,kind:`floor`,size:[1.5,1.4,1],act:[`Open`,`Close`],build(e,t){P(e,1.45,.65,.92,0,0,0,r6,{r:.05}),[-.5,.5].forEach(t=>P(e,.12,.66,.95,t,0,0,G,{...K,r:.03}));let n=z(e,0,.55,0);n.scale.set(.66,1,.42),m6(n,.95,.24,46);let r=t.l=z(e,0,.66,-.44);P(r,1.47,.32,.94,0,0,.45,i6,{r:.12}),[-.5,.5].forEach(e=>P(r,.12,.34,.96,e,0,.45,G,{...K,r:.05})),P(r,.2,.22,.05,0,-.08,.93,G,{...K,r:.02})},tick(e,t,n){e.l.rotation.x=-n*1.25}},{id:`v_sacks`,name:`Money sacks`,cat:`vaults`,kind:`floor`,size:[1.5,1.1,1.1],build(e){[[-.32,0,1],[.36,.1,.8]].forEach(([t,n,r])=>{let i=z(e,t,0,n);i.scale.setScalar(r),ov(i,[[0,0],[.34,.02],[.41,.3],[.3,.6],[.12,.74],[.21,.92]],0,0,0,`#c9ab7e`,{rough:1}),L(i,.135,.035,0,.74,0,`#8c2f33`,{rot:[w3/2,0,0]}),U(i,`G`,.36,.38,0,.34,.412,{ink:`#6b4429`})}),[[.05,.42],[-.1,.47],[.62,.42]].forEach(([t,n],r)=>F(e,.08,.08,.022,t,r*.004,n,G,K))}},{id:`v_cup`,name:`Hufflepuff's cup`,cat:`vaults`,kind:`small`,size:[.65,.7,.5],build(e){ov(e,[[0,0],[.17,.01],[.15,.06],[.04,.12],[.04,.22],[.17,.32],[.2,.52],[.21,.6],[.18,.58],[.14,.34]],0,0,0,G,K),[-1,1].forEach(t=>L(e,.09,.02,t*.21,.45,0,G,K)),I(e,.055,0,.44,.185,o6,{s:[1.2,.8,.5]}),P(e,.022,.07,.02,0,.41,.205,B.white,{r:.006})}},{id:`v_sword`,name:`Sword of Gryffindor`,cat:`vaults`,kind:`small`,size:[.65,1.5,.5],build(e){I(e,.24,0,0,0,`#8c8a86`,{half:!0,s:[1.2,.9,1],flat:!0,rough:1}),P(e,.1,.95,.03,0,.12,0,`#dfe6ea`,{metal:.7,rough:.2,r:.012}),R(e,.032,.38,0,1.08,0,`#c9ced2`,{...V,rot:[0,0,w3/2]}),[-1,1].forEach(t=>I(e,.05,t*.22,1.08,0,B.red,{rough:.1})),F(e,.03,.035,.26,0,1.1,0,`#8c2f33`),I(e,.07,0,1.41,0,B.red,{rough:.1})}},{id:`v_stone`,name:`Grubby little package`,cat:`vaults`,kind:`small`,size:[.65,.8,.65],act:[`Peek inside`,`Wrap it up`],light:{y:.6,z:.2,color:`#ff5a4a`,power:3},build(e,t){F(e,.28,.3,.02,0,0,0,`#a07d54`,{seg:9,rough:1}),t.w=I(e,.2,0,.18,0,`#b08a5e`,{s:[1.15,.85,1.05],rough:1,flat:!0}),t.t=z(e,0,.18,0),[0,w3/2].forEach(e=>L(t.t,.215,.012,0,0,0,`#e0cfa8`,{rot:[0,e,0],s:[1,.85,1]})),t.s=F(e,.12,.17,.24,0,.1,0,`#e2393f`,{seg:6,flat:!0,own:!0,glow:.5,rough:.1})},tick(e,t,n){let r=Math.max(.001,1-n*1.3);e.w.scale.set(.23*r,.17*r,.21*r),e.t.visible=n<.3,e.s.visible=n>.1,e.s.position.y=.2+n*(.25+T3(t*1.8)*.04),e.s.rotation.y=t*.8,e.s.material.emissiveIntensity=.4+T3(t*3)*.2}},{id:`v_teller`,name:`Goblin teller`,cat:`hall`,kind:`floor`,hugsWall:!0,size:[1.75,3.6,2],count:3,alive:!0,act:[`Next, please`,`Position closed`],build(e,t){g6(e,t,1.6,2.1,{specs:!0}),h6(e,-.55,0,1);let n=z(e,-.52,2.06,.4);h6(n,0,0,5),h6(n,.2,.06,3,`#cfd5d9`,.075);let r=z(e,.05,2.06,.3);P(r,.5,.045,.36,0,0,0,`#8c2f33`,{r:.015}),P(r,.46,.04,.32,0,.025,0,B.cream,{r:.012})},tick(e,t,n){let r=t+e.seed;e.head.rotation.x=.22-n*.12,e.head.rotation.y=T3(r*.6)*(.12+n*.4),e.armR.rotation.x=-1-n*e6(T3(r*5))*.45,e.armR.rotation.z=.15,e.armL.rotation.x=-.9}},{id:`v_head`,name:`Head goblin's desk`,cat:`hall`,kind:`floor`,hugsWall:!0,size:[2.75,4.25,2],alive:!0,act:[`Present your key`,`Thank you`],build(e,t){g6(e,t,2.55,2.6,{specs:!0,robe:`#5a1f2a`,s:.98}),P(e,.9,.36,.05,0,1.6,.76,G,{...K,r:.02}),U(e,`GRINGOTTS`,.8,.22,0,1.78,.79,{ink:`#4a2f18`}),t.k=z(e,-.75,2.95,.5),L(t.k,.09,.022,0,0,0,G,K),F(t.k,.018,.018,.27,0,-.35,0,G,K),[0,.07].forEach(e=>P(t.k,.08,.035,.02,.045,-.35+e,0,G,{...K,r:.006}))},tick(e,t,n){e.head.rotation.y=T3(t*.5)*.25,e.head.rotation.x=.25,e.armR.rotation.x=e.armL.rotation.x=-.95,e.k.position.y=2.95+n*(.18+T3(t*2)*.04),e.k.rotation.y=t*2*n}},{id:`v_table`,name:`Marble table`,cat:`hall`,kind:`floor`,size:[2.25,1.5,1.25],surfaces:[[0,0,2.25,1.25,1.5]],build(e){P(e,2.25,.16,1.25,0,1.34,0,t6,{r:.05,rough:.2}),P(e,2.1,.08,1.1,0,1.27,0,G,{...K,r:.02}),[-.75,.75].forEach(t=>{F(e,.17,.2,1.2,t,.08,0,n6,{rough:.3}),P(e,.5,.12,.8,t,0,0,n6,{r:.04})})}},{id:`v_plinth`,name:`Gold-trimmed plinth`,cat:`hall`,kind:`floor`,size:[1,1.5,1],count:3,surfaces:[[0,0,1,1,1.5]],build(e){P(e,.95,.18,.95,0,0,0,n6,{r:.04}),P(e,.66,1.15,.66,0,.17,0,t6,{r:.03,rough:.25}),P(e,.72,.06,.72,0,1.24,0,G,{...K,r:.02}),P(e,1,.2,1,0,1.3,0,n6,{r:.05,rough:.25})}},{id:`v_rope`,name:`Velvet rope`,cat:`hall`,kind:`floor`,size:[1.75,1.15,.5],count:2,build(e){[-.68,.68].forEach(t=>{F(e,.17,.2,.06,t,0,0,G,K),F(e,.035,.035,.95,t,.05,0,G,K),I(e,.08,t,1.05,0,G,K)});for(let t=0;t<=16;t++){let n=t/8-1;I(e,.055,n*.65,.62+n*n*.3,0,`#8c2f33`,{rough:1})}}},{id:`v_statue`,name:`Goblin founder statue`,cat:`hall`,kind:`floor`,size:[1.5,3,1.25],build(e){P(e,1.15,.65,1.15,0,0,0,n6,{r:.05}),U(e,`GRINGOTT`,.8,.2,0,.34,.58,{ink:`#6b5a48`});let t=z(e,0,.65,0),n={};p6(t,n,{s:.98});let r={};t.traverse(t=>{t.isMesh&&(t.material=r.m||=F(e,.1,.1,.05,0,.3,0,`#d8b25a`,{metal:.5,rough:.35}).material)}),n.armR.rotation.z=2.8,F(n.armR,.17,.17,.05,0,-.68,0,G,K)}},{id:`v_carpet`,name:`Banking-hall carpet`,cat:`hall`,kind:`rug`,size:[5,.04,1.75],build(e){P(e,5,.026,1.75,0,0,0,G,{r:.012,rough:.9}),P(e,4.85,.032,1.6,0,0,0,`#6d1f2b`,{r:.012,rough:1}),P(e,4.5,.035,1.25,0,0,0,`#8c2f33`,{r:.012,rough:1});for(let t=0;t<7;t++)F(e,.15,.15,.039,-1.95+t*.65,0,0,G,{rough:.9})}},{id:`v_scales`,name:`Brass scales`,cat:`hall`,kind:`small`,size:[1.15,1.1,.5],act:[`Weigh the rubies`,`Balance`],build(e,t){F(e,.18,.22,.08,0,0,0,G,K),F(e,.03,.04,.88,0,.06,0,G,K),I(e,.055,0,.99,0,G,K),t.b=z(e,0,.88,0),R(t.b,.022,.78,0,0,0,G,{...K,rot:[0,0,w3/2]}),t.p=[-1,1].map(t=>{let n=z(e,t*.38,.88,0);return[-.1,.1].forEach(e=>F(n,.006,.006,.5,e*.55,-.5,0,G,{...K,rot:[0,0,e*2.1]})),ov(n,[[0,-.56],[.12,-.54],[.17,-.48]],0,0,0,G,K),t>0?[0,1,2].forEach(e=>I(n,.06,E3(e*2.1)*.055,-.47,T3(e*2.1)*.055,`#d1303a`,{rough:.1})):[0,1,2].forEach(e=>F(n,.075,.075,.025,0,-.53+e*.027,0,`#cfd5d9`,K)),n})},tick(e,t,n){let r=-.24*n+T3(t*1.6)*.03;e.b.rotation.z=r,e.p.forEach((e,t)=>{let n=t?1:-1;e.position.set(E3(r)*.38*n,.88+T3(r)*.38*n,0)})}},{id:`v_coins`,name:`Galleons, Sickles, Knuts`,cat:`hall`,kind:`small`,size:[.85,.45,.5],count:2,build(e){h6(e,-.27,0,10,G,.11),h6(e,0,.06,7,`#cfd5d9`,.095),h6(e,.25,-.02,5,`#b5703f`,.08),F(e,.11,.11,.03,-.1,0,.18,G,K)}},{id:`v_ledger`,name:`Enormous ledger`,cat:`hall`,kind:`small`,size:[1.1,.65,.75],act:[`Write`,`Rest the quill`],build(e,t){P(e,1,.08,.68,0,0,0,`#5a1f2a`,{r:.03}),[-1,1].forEach(t=>{P(e,.46,.09,.61,t*.24,.05,0,`#efe3c4`,{r:.03,rot:[0,0,t*.05]});for(let n=0;n<6;n++)P(e,.34,.006,.014,t*.24,.152,-.2+n*.08,`#8a7a66`,{r:.002})}),t.q=z(e,.2,.15,0),F(t.q,.012,.004,.3,.05,0,0,B.cream,{rot:[0,0,-.35]}),I(t.q,.07,.1,.3,0,`#4f6f9a`,{s:[.5,2.1,.3],rot:[0,0,-.35]})},tick(e,t,n){e.q.position.x=.2+n*T3(t*2.2)*.13,e.q.position.y=.15+n*e6(T3(t*15))*.02,e.q.position.z=n*T3(t*.4)*.16}},{...Ev,id:`v_griphook`,name:`Griphook`,size:[1.25,1.8,1.1],build(e,t){p6(e,t,{robe:`#3f3a46`,front:`#6d5a45`,tie:null,letter:e=>P(e,.44,.07,.6,0,.42,0,i6,{r:.02})})}},{...Ev,id:`v_bogrod`,name:`Bogrod`,size:[1.25,1.8,1.1],wave:!1,act:[`Imperio`,`Snap out of it`],build(e,t){p6(e,t,{robe:`#5a1f2a`}),t.st=[0,1,2,3].map(t=>I(e,.035,0,1.75,0,t%2?`#ffe58a`:`#bff0c4`,{unlit:!0,glow:1,shadow:!1}))},tick(e,t,n){e.body.rotation.z=n*T3(t*1.6)*.14,e.head.rotation.z=n*T3(t*1.6+1)*.3,e.head.rotation.y=T3(t*.6+e.seed)*.25*(1-n),e.st.forEach((e,r)=>{e.visible=n>.2;let i=t*3+r*w3/2;e.position.set(E3(i)*.36,1.68,T3(i)*.36)})}},{...Ev,id:`v_guard`,name:`Goblin guard`,size:[1.25,2.4,1.1],count:2,build(e,t){p6(e,t,{robe:`#8c2f33`,front:`#d9a441`,tie:null}),ov(t.head,[[.46,0],[.42,.2],[.25,.36],[0,.42]],0,.14,-.04,G,K),F(t.head,0,.05,.2,0,.53,-.04,G,K),F(e,.024,.024,2,-.48,0,.28,r6),F(e,0,.075,.3,-.48,2,.28,`#dfe6ea`,{...V,seg:4})}},{...Ev,id:`v_harry`,name:`Harry`,build(e,t){W(e,t,{...Tv.harry,robe:`#3f5570`,front:`#8f8a88`,tie:null}),Cv(t.armL)}},{...Ev,id:`v_ron`,name:`Ron, in a false beard`,build(e,t){W(e,t,{hair:`#6b4a2c`,style:`fringe`,beard:.16,robe:`#4a3b30`,front:`#7a5a42`,scarf:[`#5a4a3a`,`#8a6a4c`]})}},{...Ev,id:`v_bella`,name:`"Bellatrix" (Hermione)`,size:[1.5,2.3,1.25],act:[`Polyjuice wears off`,`Another sip`],wave:!1,build(e,t){W(e,t,{hair:`#2a2327`,style:`bushy`,robe:`#26222c`,front:`#3b2f45`,stern:!0}),Cv(t.armL,`#3a2a22`),t.hm=[];let n=t.head.children.filter(e=>e.isMesh&&e.material.color.getHexString()===`2a2327`),r=F(e,.01,.01,.01,0,.3,0,`#2a2327`,{own:!0,rough:1});n.forEach(e=>{e.material=r.material}),t.m=r.material,t.c=[r.material.color.clone(),r.material.color.clone().set(`#8a5a35`)]},tick(e,t,n){e.m.color.copy(e.c[0]).lerp(e.c[1],n),e.body.scale.y=1+T3(t*1.8)*.012+n*T3(t*12)*.012,e.head.rotation.y=T3(t*.5)*.25,e.head.rotation.z=n*T3(t*6)*.05}},{...ey,id:`v_bill`,name:`Bill Weasley, curse-breaker`,size:[1.75,2.6,1.5],build(e,t){W(e,t,{s:1.2,hair:`#d8692d`,style:`long`,freckles:!0,robe:`#5a4638`,front:`#c9b48a`}),F(t.head,.03,.002,.14,.46,-.28,.02,B.white,{seg:8})}},{id:`v_window`,name:`Bank window`,cat:`walls`,kind:`wall`,size:[1.75,3,.35],count:2,on:!0,light:{y:1.4,z:.8,color:`#fff0cc`,power:3},build(e){let t=`#cfe3ea`,n={glow:.25};P(e,1.4,2.05,.03,0,.14,-.15,t,{...n,r:.01}),F(e,.7,.7,.03,0,2.17,-.15,t,{...n,rot:[w3/2,0,0]}),[-1,1].forEach(t=>{F(e,.09,.1,2.1,t*.77,.12,-.04,t6,{rough:.25}),P(e,.24,.12,.26,t*.76,2.1,-.04,G,{...K,r:.03})}),L(e,.76,.09,0,2.17,-.04,t6,{arc:w3}),P(e,1.75,.14,.35,0,0,0,n6,{r:.03}),[-.35,0,.35].forEach(t=>P(e,.04,t?2.6:2.7,.04,t,.14,-.11,G,{...K,r:.012})),[.85,1.5,2.17].forEach(t=>P(e,1.4,.04,.04,0,t,-.11,G,{...K,r:.012}))}},{id:`v_warning`,name:`Warning to thieves`,cat:`walls`,kind:`wall`,size:[2.25,1.6,.2],build(e){P(e,2.25,1.55,.12,0,0,-.04,`#c9ced2`,{metal:.5,rough:.35,r:.04}),U(e,`TO ALL THIEVES
you were warned
there is more than
treasure down there`,1.95,1.2,0,.79,.026,{ink:`#3a3840`}),[[-1,.12],[1,.12],[-1,1.42],[1,1.42]].forEach(([t,n])=>I(e,.05,+t,n,.03,G,K))}},{id:`v_shield`,name:`Bank crest`,cat:`walls`,kind:`wall`,size:[1.75,1.9,.3],build(e){let t=(t,n,r)=>{P(e,t*2,t*1.15,.08,0,1.75-t*1.15-(.85-t),r,n,{...K,r:.03}),P(e,t*1.414,t*1.414,.08,0,1.75-t*1.15-(.85-t)-t*.707,r,n,{...K,r:.03,rot:[0,0,w3/4]})};t(.82,G,-.1),t(.7,`#6d1f2b`,-.05),[-1,1].forEach(t=>{let n=z(e,0,1,.03);n.rotation.z=t*.75,L(n,.12,.03,0,.42,0,G,K),F(n,.03,.03,.72,0,-.42,0,G,K),[0,.12].forEach(e=>P(n,.15,.06,.04,t*.07,-.42+e,0,G,{...K,r:.012}))}),F(e,.16,.16,.05,0,0,0,G,{...K,rot:[w3/2,0,0]}).position.set(0,1,.09)}},{id:`v_rates`,name:`Exchange rates`,cat:`walls`,kind:`wall`,size:[1.75,1.6,.2],build(e){P(e,1.75,1.6,.1,0,0,-.05,G,{...K,r:.04}),P(e,1.55,1.4,.03,0,.1,0,`#2f4a40`,{r:.01,rough:1}),U(e,`TODAY
1 Galleon = 17 Sickles
1 Sickle = 29 Knuts
no Muggle cheques`,1.4,1.1,0,.8,.02,{ink:`#f0e8cf`})}},{id:`v_lamp`,name:`Crystal wall light`,cat:`walls`,kind:`wall`,size:[.8,1.4,.7],count:4,on:!0,act:[`Light`,`Dim`],light:{y:.8,z:.4,color:`#ffe0a0`,power:6},build(e,t){F(e,.18,.18,.05,0,0,0,G,{...K,rot:[w3/2,0,0]}).position.set(0,.75,-.31),R(e,.03,.25,0,.75,-.14,G,{...K,rot:[w3/2,0,0]}),L(e,.26,.025,0,.78,.04,G,{...K,rot:[w3/2,0,0]}),t.f=[],cv(4,n=>{let r=E3(n)*.26,i=.04+T3(n)*.26;F(e,.035,.035,.22,r,.8,i,B.cream),t.f.push(dv(e,r,1.1,i,.033))},w3/4),cv(8,(t,n)=>{for(let n=0;n<4;n++)I(e,.04-n*.004,E3(t)*(.23-n*.055),.68-n*.13,.04+T3(t)*(.23-n*.055),`#eef8fb`,{rough:.02,metal:.2})}),I(e,.065,0,.14,.04,`#eef8fb`,{rough:.02,metal:.2})},tick(e,t,n){e.f.forEach((r,i)=>{r.visible=n>.1,fv(r,.033*n,t,e.seed+i)})}},{id:`v_portrait`,name:`Unimpressed bank manager`,cat:`walls`,kind:`wall`,size:[1.5,1.75,.25],build(e,t){P(e,1.5,1.75,.1,0,0,-.07,G,{...K,r:.05}),P(e,1.25,1.5,.03,0,.125,-.02,`#4a3f35`,{r:.01});let n=z(e,0,-.32,.01);n.scale.z=.14,p6(n,t,{s:.88,specs:!0});let r=new Set;t.head.traverse(e=>r.add(e));let i=[];n.traverse(e=>{e.isMesh&&!r.has(e)&&i.push(e)}),i.forEach(e=>e.removeFromParent()),I(t.body,.42,0,.9,0,`#2f2d38`,{half:!0,s:[1.2,.6,1]}),P(t.body,.17,.2,.06,0,.91,.36,B.white,{r:.02})},tick(e,t){e.head.rotation.y=T3(t*.4)*.35,e.head.rotation.z=T3(t*.7)*.05}},{id:`v_clock`,name:`Time-is-money clock`,cat:`walls`,kind:`wall`,size:[1.5,1.5,.25],build(e,t){let n=(t,n,r,i,a)=>F(e,t,t,n,0,0,0,i,{...a,rot:[w3/2,0,0]}).position.set(0,.75,r);n(.74,.12,-.05,G,K),n(.63,.03,.02,t6,{rough:.3}),cv(12,(t,n)=>F(e,n%3?.045:.075,n%3?.045:.075,.03,0,0,0,n%3?`#b5703f`:G,{...K,rot:[w3/2,0,0]}).position.set(E3(t)*.51,.75+T3(t)*.51,.045)),t.h=z(e,0,.75,.07),P(t.h,.05,.28,.015,0,0,0,o6,{r:.006}),t.mi=z(e,0,.75,.085),P(t.mi,.035,.42,.015,0,0,0,o6,{r:.006}),I(e,.045,0,.75,.09,G,{...K,s:[1,1,.5]})},tick(e){let t=new Date,n=t.getMinutes()/60;e.mi.rotation.z=-n*w3*2,e.h.rotation.z=-(t.getHours()%12+n)/12*w3*2}}],v6=[[`v_carpet`,.5,2.4,0],[`v_rails`,2.6,-2.3,0],[`v_dragon`,-2.75,-2.7,0],[`v_vault`,.95,0,0,`wall`],[`v_713`,3.2,0,0,`wall`],[`v_teller`,-3.95,.45,1],[`v_teller`,-3.95,2.25,1],[`v_teller`,-3.95,4.05,1],[`v_gold`,.6,-3.1,0],[`v_cart`,2.6,-2.3,0],[`v_rubble`,.6,-1.15,0],[`v_chest`,4.25,-3.2,0],[`v_sacks`,4.25,-1.9,0],[`v_statue`,4.25,-.4,0],[`v_plinth`,4.4,1,0],[[`v_cup`,0,0,0]],[`v_plinth`,4.4,2.4,0],[[`v_sword`,0,0,0]],[`v_plinth`,4.4,3.8,0],[[`v_stone`,0,0,0]],[`v_table`,-1.3,3,0],[[`v_scales`,-.55,-.32,0],[`v_ledger`,.575,0,0],[`v_clankers`,-.6,.3,0]],[`v_griphook`,-1.9,.5,0],[`v_bogrod`,-.5,.8,0],[`v_harry`,.8,.7,0],[`v_bella`,2.3,.95,0],[`v_ron`,.9,2.5,0],[`v_bill`,2.7,2.6,0],[`v_guard`,2.7,-.35,0],[`v_guard`,3.2,4.3,0],[`v_rope`,-1.2,4.5,0],[`v_rope`,.8,4.5,0],[`v_warning`,-2.5,5.2,0,`wall`],[`v_clock`,.85,4.3,0,`wall`],[`v_portrait`,3.2,3.2,0,`wall`],[`v_lamp`,-.4,4.7,0,`wall`],[`v_lamp`,2.02,4.3,0,`wall`],[`v_shield`,-2.6,5.2,1,`wall`],[`v_window`,.45,4,1,`wall`],[`v_window`,3,4,1,`wall`],[`v_lamp`,1.73,4.6,1,`wall`],[`v_lamp`,-1.1,5,1,`wall`]],y6={id:`gringotts`,name:`Gringotts bank`,height:8,day:`#d8cdb8`,night:`#231d2b`,done:`Every vault accounted for. The goblins nod, very slightly.`,cats:[[`dragon`,`The dragon`],[`vaults`,`Vaults & gold`],[`hall`,`Banking hall`],[`people`,`Goblins & visitors`],[`walls`,`On the wall`]],catalog:[..._6.filter(e=>e.door),..._6.filter(e=>!e.door)],example:v6},{PI:b6,sin:x6,cos:S6,abs:C6}=Math,q=`#dba53a`,w6=`#24524c`,T6=`#1b3f3b`,E6=`#8d8f94`,eb=`#74767c`,tb=`#5d3b26`,nb=`#472c1c`,rb=`#2b2430`,ib=`#efe3c4`,ab=`#9fd8df`,ob=`#e58fb0`,sb=`#f4c3d3`,cb=`#4fe07f`,lb={metal:.6,rough:.28},ub={rough:.2},db=e=>{let t=iv(q,lb);e.traverse(e=>{e.isMesh&&(e.material=t)})},fb=(e,t,n,r,i,a,o,s)=>{let c=F(e,t,t,n,0,0,0,o,{...s,rot:[b6/2,0,0]});return c.position.set(r,i,a),c};function pb(e,t,n,r){e.dir=t,e.arm=t>0?e.armR:e.armL,F(e.arm,.024,.011,.44,0,-1,0,`#5b4230`),e.z=Array.from({length:18},(t,i)=>I(e.arm,.06,0,-.98,0,i%3?n:r,{unlit:!0,glow:1,shadow:!1}))}function mb(e,t,n){e.arm.rotation.set(-.45*(1-n),0,e.dir*(.36+n*1.2)),e.head.rotation.y=e.dir*n*.5+x6(t*.6+e.seed)*.15*(1-n),e.body.rotation.z=-e.dir*n*.05,e.z.forEach((e,r)=>{let i=r/17,a=x6(i*b6)*.09*n;e.visible=n>.4,e.position.set(x6(t*23+r*2.1)*a,-1-i*.8*n,S6(t*19+r*1.7)*a);let o=i>.9?.12+x6(t*17+r)*.035:.045;e.scale.set(o,i>.9?o:o*1.7,o)})}var hb=(e,t)=>{let n=z(e);return[-1,1].forEach(e=>{let r=sv(n,[[0,-.16],[.13,-.16],[0,.18]],0,0,0,t,{rough:1});r.rotation.set(-b6/2,0,0),r.scale.x*=e}),P(n,.015,.06,.3,0,-.06,0,t,{r:.004}),n},gb=(e,t,n,r,i,a)=>I(e,t,n,r,i,[`#cfe6f2`,`#e6e0f5`,`#d6f0e6`][a%3],{rough:.08,glow:.25}),_b=[{id:`n_floo`,name:`Floo fireplace`,cat:`atrium`,kind:`wall`,door:!0,size:[2,3,.8],count:4,act:[`Throw Floo powder`,`Close the grate`],light:{y:.9,z:.9,color:`#55f08a`,power:5},build(e,t){[-1,1].forEach(t=>{P(e,.42,2.5,.7,t*.77,0,-.03,T6,{r:.03,...ub}),P(e,.08,2.3,.04,t*.77,.1,.33,q,{...lb,r:.015})}),P(e,1.96,.5,.72,0,2.3,-.02,T6,{r:.04,...ub}),P(e,2,.12,.8,0,2.8,0,q,{...lb,r:.03}),L(e,.56,.05,0,1.75,.32,q,{...lb,arc:b6}),[-1,1].forEach(t=>P(e,.07,1.7,.05,t*.56,.05,.32,q,{...lb,r:.015})),P(e,1.2,2.35,.05,0,0,-.34,`#171b1c`,{r:.01,rough:1}),P(e,1.96,.08,.78,0,0,0,w6,{r:.02,...ub}),fb(e,.17,.04,0,2.55,.35,q,lb),U(e,`M`,.2,.22,0,2.55,.375,{ink:`#4a2f18`}),t.f=Array.from({length:9},(t,n)=>dv(e,-.4+n%5*.2,.3,-.18+(n>4?.2:0),.12,n%3?cb:`#b6ffc8`)),t.f2=[-.2,0,.2].map(t=>dv(e,t,.16,0,.06))},tick(e,t,n){e.f.forEach((e,r)=>{let i=.13+r%3*.03,a=.9+(2-C6(r%5-2))*.6+x6(t*9+r*2.1)*.3;e.visible=n>.05,e.scale.set(i*n+.001,i*2.6*a*n*.75+.001,i*n*.8+.001),e.position.y=.1+i*1.9*a*n}),e.f2.forEach((e,r)=>{e.visible=n<.5,fv(e,.07,t,r)})}},{id:`n_fountain`,name:`Fountain of Magical Brethren`,cat:`atrium`,kind:`floor`,size:[3.5,3.75,3.5],on:!0,act:[`Turn on the water`,`Turn off the water`],build(e,t){F(e,1.68,1.72,.42,0,0,0,T6,{...ub,seg:40}),L(e,1.62,.1,0,.44,0,q,{...lb,rot:[b6/2,0,0]}),F(e,1.55,1.55,.03,0,.41,0,ab,{rough:.05}),F(e,.8,.95,.75,0,.1,0,w6,ub),F(e,.88,.88,.08,0,.82,0,q,lb);let n=z(e),r={},i={};W(z(n,-.28,.88,-.1),r,{s:.95,style:`long`,beard:.25,hat:q}),r.armR.rotation.set(0,0,2.7),F(r.armR,.024,.012,.4,0,-.98,0,q),W(z(n,.42,.88,.12),i,{s:.8,style:`long`}),i.armR.rotation.set(0,0,2.3);let a=z(n,.95,.42,.72),o={};W(a,o,{s:.55,hair:`none`,brow:q}),a.rotation.y=-2.2;let s=z(n,-.35,.42,1.12),c={};W(s,c,{s:.48,hair:`none`,brow:q}),s.rotation.y=2.9,[o,c].forEach(e=>[-1,1].forEach(t=>F(e.head,.004,.15,.5,t*.6,0,0,q,{s:[1,1,.4],rot:[0,0,-t*1.3]})));let l=z(n,-1.08,.42,.3);l.rotation.y=.9,I(l,.24,0,.55,-.12,q,{s:[.85,.9,1.6]}),[[-.12,.12],[.12,.12],[-.12,-.38],[.12,-.38]].forEach(([e,t])=>R(l,.05,.36,e,.24,t,q)),R(l,.06,.35,0,.45,-.52,q,{rot:[.4,0,0]}),R(l,.15,.3,0,.88,.14,q);let u=z(l,0,1.28,.14);u.scale.setScalar(.45),Sv(u,0,0,0,{style:`long`}),L(l,.26,.018,.2,.92,.24,q,{arc:b6,rot:[0,0,-b6/2]}),db(n),t.w=Array.from({length:40},(t,n)=>I(e,.045,0,.5,0,n%4?ab:`#eefafc`,{rough:.05,shadow:!1})),t.r=[0,1,2].map(()=>L(e,1,.012,0,.445,0,`#e6f8fa`,{rot:[b6/2,0,0],shadow:!1}))},tick(e,t,n){e.w.forEach((e,r)=>{let i=r%5*1.257+.4,a=(t*.6+(r/5|0)/8)%1,o=.15+a*1.15;e.visible=n>.1,e.position.set(S6(i)*o,.45+(2.3*(1-a)+2.4*a*(1-a))*n,x6(i)*o),e.scale.set(.045,.07,.045)}),e.r.forEach((e,r)=>{let i=.95+(t*.4+r/3)%1*.55;e.visible=n>.2,e.scale.set(i,i,1)})}},{id:`n_lift`,name:`Golden lift`,cat:`atrium`,kind:`wall`,door:!0,size:[2,3.75,.75],act:[`Mind the doors`,`Going down`],light:{y:2,z:.6,color:`#ffd78a`,power:6},build(e,t){P(e,1.96,3.1,.06,0,0,-.33,nb,{r:.01}),P(e,1.5,2.6,.04,0,.1,-.28,`#8c4a34`,{r:.01}),[-1,1].forEach(t=>{P(e,.24,3.1,.66,t*.86,0,0,T6,{r:.03,...ub}),P(e,.05,3,.04,t*.86,.05,.33,q,{...lb,r:.012})}),P(e,1.96,.4,.68,0,2.75,0,T6,{r:.03,...ub}),fb(e,.42,.1,0,3.22,.22,q,lb),fb(e,.35,.03,0,3.22,.28,`#f5efdc`),t.n=z(e,0,3.12,.3),P(t.n,.03,.32,.015,0,0,.01,B.red,{r:.005}),t.d=[-1,1].map(t=>{let n=z(e,t*.37,.05,.16);for(let e=0;e<5;e++)P(n,.03,2.65,.03,-.3+e*.15,0,0,q,{...lb,r:.01});for(let e=0;e<7;e++)P(n,.7,.025,.035,0,.12+e*.4,0,q,{...lb,r:.01});return n}),t.m=[`#e8d9f0`,ib,`#d8ecd8`].map(t=>hb(e,t))},tick(e,t,n){e.d.forEach((e,t)=>{let r=t?1:-1;e.scale.x=1-n*.75,e.position.x=r*(.37+n*.27)}),e.n.rotation.z=-1.1+n*2.2+x6(t*2)*.04,e.m.forEach((e,n)=>{let r=t*1.1+n*2.1;e.position.set(S6(r)*.38,2.15+n*.12+x6(r*2)*.05,-.08),e.rotation.y=r})}},{id:`n_phone`,name:`Visitors' telephone box`,cat:`atrium`,kind:`floor`,size:[1.5,3.25,1.5],act:[`Dial 62442`,`Hang up`],light:{y:2.4,z:.2,color:`#ffe6b0`,power:5},build(e,t){let n=`#b52a2a`;P(e,1.3,.2,1.3,0,0,0,`#8f2020`,{r:.03}),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([t,r])=>P(e,.14,2.6,.14,t*.56,.18,r*.56,n,{r:.03})),P(e,1.3,.34,1.3,0,2.65,0,n,{r:.04}),P(e,1.12,.14,1.12,0,2.98,0,n,{r:.06}),[0,b6/2].forEach(t=>{let n=z(e);n.rotation.y=t,P(n,.95,.18,.03,0,2.73,.65,`#fbf4e2`,{r:.01,glow:.2}),U(n,`TELEPHONE`,.85,.15,0,2.82,.668,{ink:rb})});let r=(e,t)=>{[-.44,0,.44].forEach(r=>P(e,.04,2.4,.04,t+r,.2,0,n,{r:.012})),[.2,.68,1.16,1.64,2.12,2.56].forEach(r=>P(e,.94,.05,.04,t,r,0,n,{r:.012})),P(e,.94,2.35,.012,t,.22,0,`#d6eef2`,{opacity:.2,rough:.05})};[[-.58,b6/2],[.58,b6/2]].forEach(([t,n])=>{let i=z(e,t,0,0);i.rotation.y=n,r(i,0)}),P(e,1,2.45,.05,0,.2,-.58,n,{r:.02}),P(e,.45,.6,.2,0,1.2,-.45,rb,{r:.04}),fb(e,.14,.03,0,1.45,-.34,`#e9e2d0`),t.h=z(e,0,1.86,-.4),R(t.h,.04,.3,0,0,0,rb,{rot:[0,0,b6/2]}),[-1,1].forEach(e=>I(t.h,.075,e*.19,-.04,0,rb)),t.d=z(e,-.48,0,.58),r(t.d,.48)},tick(e,t,n){e.d.rotation.y=-n*1.2,e.h.position.y=1.86+n*(.1+C6(x6(t*14))*.03),e.h.rotation.z=n*x6(t*26)*.1}},{id:`n_security`,name:`Security desk`,cat:`atrium`,kind:`floor`,size:[2.25,1.5,1],surfaces:[[0,0,2.25,1,1.5]],build(e){P(e,2.15,1.36,.9,0,0,0,tb,{r:.04}),P(e,2.25,.14,1,0,1.36,0,nb,{r:.04}),P(e,2.2,.14,.95,0,0,0,nb,{r:.03}),P(e,1.5,.45,.04,0,.55,.45,q,{...lb,r:.02}),U(e,`SECURITY
wands weighed here`,1.35,.4,0,.775,.475,{ink:`#4a2f18`})}},{id:`n_carpet`,name:`Ministry seal carpet`,cat:`atrium`,kind:`rug`,size:[5,.04,1.75],build(e){P(e,5,.026,1.75,0,0,0,q,{r:.012,rough:.9}),P(e,4.85,.032,1.6,0,0,0,`#1f4f58`,{r:.012,rough:1}),P(e,4.5,.035,1.25,0,0,0,`#2b6670`,{r:.012,rough:1}),F(e,.55,.55,.037,0,0,0,q,{rough:.9}),F(e,.48,.48,.039,0,0,0,`#1f4f58`,{rough:1}),U(e,`M`,.6,.6,0,.043,0,{ink:`#e8bd5a`,rot:[-b6/2,0,0]})}},{id:`n_scales`,name:`Wand-weighing scales`,cat:`atrium`,kind:`small`,size:[.8,.75,.5],act:[`Weigh a wand`,`Return it`],build(e,t){P(e,.6,.1,.4,0,0,0,nb,{r:.03}),F(e,.035,.05,.36,0,.1,0,q,lb),t.p=z(e,0,.46,0),ov(t.p,[[0,0],[.2,.02],[.27,.09]],0,0,0,q,lb),F(t.p,.01,.022,.5,-.22,.12,0,`#6b4327`,{rot:[0,0,-b6/2]}).position.set(0,.12,0),fb(e,.1,.03,0,.24,.13,`#f5efdc`),t.n=z(e,0,.24,.155),P(t.n,.014,.08,.01,0,0,0,B.red,{r:.003})},tick(e,t,n){e.p.position.y=.46-n*.08+n*x6(t*5)*.012,e.n.rotation.z=1-n*2+x6(t*5)*.12*n}},{id:`n_shelf`,name:`Hall of Prophecy shelves`,cat:`mystery`,kind:`floor`,hugsWall:!0,size:[2.25,3.5,.9],count:2,act:[`Now, Potter!`,`Steady them`],light:{y:1.8,z:.8,color:`#a8d8ff`,power:5},build(e,t){[-1,1].forEach(t=>P(e,.1,3.45,.82,t*1.05,0,0,rb,{r:.02})),P(e,2.1,3.4,.04,0,0,-.38,`#33303f`,{r:.01}),t.o=[];for(let n=0;n<5;n++){P(e,2.1,.07,.78,0,.1+n*.68,0,`#3a3546`,{r:.015});for(let r=0;r<6;r++){let i=-.85+r*.34,a=r%2*.1+.1,o=.17+n*.68;n===4&&r%2||(F(e,.05,.08,.07,i,o,a,q,{...lb,seg:12}),t.o.push([gb(e,.12,i,o+.17,a,r+n),i,o+.17,r*1.7+n]))}}P(e,.44,.2,.03,0,2.72,.4,q,{...lb,r:.01}),U(e,`ROW 97`,.38,.14,0,2.82,.42,{ink:`#4a2f18`})},tick(e,t,n){e.o.forEach(([e,r,i,a])=>{e.position.x=r+n*x6(t*21+a)*.025,e.position.y=i+n*C6(x6(t*13+a))*.06})}},{id:`n_veil`,name:`The Veil`,cat:`mystery`,kind:`floor`,size:[2.5,3.5,1.25],act:[`Hear the whispers`,`Step back`],light:{y:1.5,z:.8,color:`#b9c8ff`,power:5},build(e,t){P(e,2.45,.18,1.2,0,0,0,eb,{r:.04,rough:1}),P(e,2.1,.16,.9,0,.17,0,E6,{r:.04,rough:1}),[-1,1].forEach(t=>{for(let n=0;n<4;n++)P(e,.36-n%2*.03,.5,.42,t*.82,.32+n*.49,0,n%2?E6:eb,{r:.04,rough:1});[[.76,2.24,.3],[.55,2.58,.75],[.24,2.83,1.1]].forEach(([n,r,i],a)=>P(e,.33,.5,.42,t*n,r,0,a%2?eb:E6,{r:.04,rough:1,rot:[0,0,t*i]}))}),t.v=Array.from({length:11},(t,n)=>{let r=-.6+n*.12,i=2.55-C6(n-5)*.11,a=z(e,r,.42+i,0);return P(a,.135,i-n%3*.09,.03,0,-i+n%3*.09,0,n%2?`#4a4a5c`:`#3d3d4e`,{r:.012,rough:1}),a}),t.w=Array.from({length:7},(t,n)=>I(e,.05,0,1.4,0,`#dfe8ff`,{unlit:!0,glow:.9,shadow:!1}))},tick(e,t,n){e.v.forEach((e,r)=>{e.rotation.x=x6(t*1.3+r*.55)*(.035+n*.09)}),e.w.forEach((e,r)=>{let i=(t*.22+r/7)%1;e.visible=n>.1,e.position.set(x6(r*2.3+t*.6)*.45,.7+r*.37%1*1.4+i*.3,.1+i*.55*n),e.scale.setScalar(.05*x6(i*b6)*n+.001)})}},{id:`n_brains`,name:`Tank of brains`,cat:`mystery`,kind:`floor`,size:[1.75,1.75,1.25],act:[`Accio brain!`,`Put the lid on`],light:{y:1,z:.8,color:`#7ff0b4`,power:5},build(e,t){P(e,1.7,.25,1.2,0,0,0,rb,{r:.03}),P(e,1.6,1,1.1,0,.25,0,`#7fd8ab`,{opacity:.4,rough:.05,r:.02}),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([t,n])=>P(e,.07,1.2,.07,t*.81,.2,n*.56,q,{...lb,r:.015})),[-1,1].forEach(t=>{P(e,1.68,.06,.07,0,1.36,t*.56,q,{...lb,r:.015}),P(e,.07,.06,1.15,t*.81,1.36,0,q,{...lb,r:.015})}),t.b=[[-.45,.6,.1],[.1,.8,-.15],[.48,.55,.15]].map(([t,n,r],i)=>{let a=z(e,t,n,r);[-1,1].forEach(e=>{I(a,.15,e*.07,0,0,`#e8b5b0`,{s:[.7,.8,1.15]});for(let t=0;t<4;t++)L(a,.055,.022,e*.09,.05+t%2*.03,-.11+t*.075,`#d99a98`,{rot:[b6/2,0,t]})}),a.userData.o=[t,n,r,i];let o=[-1,0,1].map(e=>R(a,.012,.22,e*.07,-.2,0,`#d99a98`));return a.userData.t=o,a})},tick(e,t,n){e.b.forEach(e=>{let[r,i,a,o]=e.userData.o;e.position.set(r+x6(t*.5+o*2)*.05,i+x6(t*.9+o)*.05+(o===1?n*.95:0),a),e.rotation.y=t*.25+o,e.userData.t.forEach((e,n)=>{e.rotation.z=x6(t*2.4+n+o)*.3})})}},{id:`n_prophecy`,name:`The Prophecy`,cat:`mystery`,kind:`small`,size:[.65,.9,.65],act:[`Listen`,`Hush`],light:{y:.6,z:.3,color:`#bfe2ff`,power:3},build(e,t){ov(e,[[0,0],[.22,.01],[.17,.07],[.06,.13],[.07,.2],[.15,.25]],0,0,0,q,lb),I(e,.24,0,.45,0,`#d8ecf8`,{opacity:.4,rough:.03}),t.s=Array.from({length:9},(t,n)=>I(e,.04,0,.45,0,n%2?`#ffffff`:`#a9cdf0`,{glow:.6,shadow:!1}))},tick(e,t,n){e.s.forEach((e,r)=>{let i=t*(.9+n*1.6)+r*.7,a=.05+r%4*.035;e.position.set(S6(i)*a,.45+x6(i*.7+r)*.11+r%3*n*.12,x6(i)*a)})}},{id:`n_turners`,name:`Time-Turner cabinet`,cat:`mystery`,kind:`wall`,size:[1.5,1.75,.4],act:[`Three turns`,`Stop time`],build(e,t){P(e,1.5,1.75,.08,0,0,-.16,nb,{r:.02}),[-1,1].forEach(t=>P(e,.09,1.75,.36,t*.7,0,0,tb,{r:.02})),[0,.55,1.1,1.66].forEach(t=>P(e,1.5,.08,.38,0,t,0,tb,{r:.02})),t.t=[];for(let n=0;n<3;n++)for(let r=0;r<3;r++){let i=z(e,-.42+r*.42,.34+n*.55,.02);L(i,.15,.014,0,0,0,q,lb);let a=z(i);L(a,.115,.012,0,0,0,q,lb),[-1,1].forEach(e=>F(a,e>0?.05:.008,e>0?.008:.05,.075,0,e>0?0:-.075,0,`#e8f4f6`,ub)),I(a,.026,0,-.05,0,`#e8c25a`),t.t.push([i,a])}},tick(e,t,n){e.t.forEach(([e,r],i)=>{e.rotation.y=x6(t*.7+i)*.35,r.rotation.x=n*t*(2+i%3)})}},{id:`n_pinkdesk`,name:`Umbridge's desk`,cat:`office`,kind:`floor`,size:[2,1.3,1.25],surfaces:[[0,0,2,1.25,1.3]],build(e){[-.68,.68].forEach(t=>{P(e,.55,1.15,1.05,t,0,0,ob,{r:.05}),[.12,.47,.82].forEach(n=>{P(e,.45,.28,.03,t,n,.53,sb,{r:.012}),I(e,.035,t,n+.14,.56,q,lb)})}),P(e,1.9,.6,.06,0,.5,-.4,ob,{r:.02}),P(e,2,.14,1.25,0,1.16,0,`#d97a9f`,{r:.05});for(let t=0;t<9;t++)I(e,.1,-.88+t*.22,1.17,.59,`#fff4f7`,{s:[1.1,.9,.3],rough:1})}},{id:`n_quill`,name:`Blood quill & lines`,cat:`office`,kind:`small`,size:[.8,.65,.6],act:[`Write lines`,`Stop!`],build(e,t){P(e,.6,.02,.48,-.06,0,0,ib,{r:.006}),t.l=[0,1,2,3].map(t=>U(e,`I must not tell lies`,.5,.09,-.06,.024,-.16+t*.105,{ink:`#a3201f`,rot:[-b6/2,0,0]})),t.q=z(e,0,.02,0),F(t.q,.012,.004,.35,.05,0,0,rb,{rot:[0,0,-.3]}),I(t.q,.07,.11,.36,0,`#3a3540`,{s:[.5,2.3,.3],rot:[0,0,-.3]})},tick(e,t,n){let r=t*.35%1,i=Math.min(3,r*4|0);e.l.forEach((e,t)=>{e.visible=n<.5||t<=i}),e.q.position.set(n*(r*4%1-.6)*.42,.02+n*C6(x6(t*14))*.02,n*(-.16+i*.105))}},{id:`n_prophet`,name:`The Daily Prophet`,cat:`office`,kind:`small`,size:[.95,.35,.75],count:2,build(e){for(let t=0;t<5;t++)P(e,.84,.05,.62,x6(t*2)*.02,t*.052,0,t%2?`#d9ceb0`:`#e8ddc0`,{r:.012,rot:[0,x6(t*3)*.05,0]});U(e,`THE DAILY PROPHET
HE-WHO-MUST-NOT-
BE-NAMED RETURNS`,.76,.4,0,.266,0,{ink:rb,rot:[-b6/2,0,0]})}},{id:`n_muggle`,name:`Arthur's Muggle artefacts`,cat:`office`,kind:`small`,size:[.95,.5,.6],act:[`What is it for?`,`Fascinating!`],build(e,t){t.d=z(e,-.24,0,.05);let n=`#f4c93a`;I(t.d,.16,0,.12,0,n,{s:[1,.75,1.2]}),I(t.d,.11,0,.29,.08,n),F(t.d,.045,.02,.08,0,.27,.17,`#ee8a35`,{seg:8,rot:[b6/2,0,0]}),[-1,1].forEach(e=>I(t.d,.018,e*.05,.32,.165,rb)),P(e,.2,.13,.17,.14,0,.1,`#f2efe6`,{r:.03}),[-.05,.05].forEach(t=>P(e,.025,.1,.02,.14+t,.12,.1,q,{...lb,r:.005})),F(e,.055,.055,.24,.35,0,-.08,`#3a3540`),F(e,.055,.055,.08,.35,.24,-.08,`#c07a3a`,V),F(e,.02,.02,.03,.35,.32,-.08,`#c9ced2`,V)},tick(e,t,n){e.d.rotation.z=n*x6(t*8)*.2,e.d.position.y=n*C6(x6(t*4))*.12}},{id:`n_cabinet`,name:`Filing cabinet`,cat:`office`,kind:`floor`,size:[1,2.25,1.25],act:[`Search the files`,`Shut the drawers`],build(e,t){P(e,.95,2.2,.85,0,0,-.15,`#4b635c`,{r:.03}),t.d=[.1,.62,1.14,1.66].map((t,n)=>{let r=z(e,0,t,.28);return P(r,.85,.46,.05,0,0,0,`#5c7a70`,{r:.015}),P(r,.75,.3,.5,0,.03,-.27,nb,{r:.01}),[0,1,2,3].forEach(e=>P(r,.65,.3,.03,0,.08,-.12-e*.1,e%2?ib:`#d8c79a`,{r:.006})),P(r,.26,.12,.02,0,.26,.03,ib,{r:.005}),U(r,[`MUGGLES`,`BEASTS`,`BROOMS`,`SECRETS`][n],.23,.08,0,.32,.045),R(r,.02,.16,0,.14,.05,q,{...lb,rot:[0,0,b6/2]}),r})},tick(e,t,n){e.d.forEach((e,r)=>{e.position.z=.28+n*(.17+x6(t*2.5+r*1.6)*.14)})}},{id:`n_memos`,name:`Flying memos`,cat:`office`,kind:`wall`,size:[1.5,1.5,.75],count:2,build(e,t){t.m=[ib,`#e8d9f0`,`#d8ecd8`,ib,`#f4d9c8`,`#e8d9f0`].map(t=>hb(e,t))},tick(e,t){e.m.forEach((n,r)=>{let i=t*(.8+r%3*.12)+r*1.05+e.seed;n.position.set(S6(i)*.52,.3+r%4*.26+x6(i*2)*.08,x6(i)*.17),n.rotation.y=-i,n.rotation.z=.25})}},{...ey,id:`n_dumbledore`,name:`Dumbledore`,size:[2,3,1.5],act:[`Duel!`,`Lower wand`],light:{y:1.6,z:.9,color:`#ffb35c`,power:7},build(e,t){W(e,t,{s:1.28,robe:`#8a86a8`,front:`#b9b4cf`,hair:`#eceae4`,style:`long`,beard:.55,glasses:q,halfMoon:!0,sleeve:`#7a769a`}),pb(t,1,`#ff8a3a`,`#ffe08a`),F(t.head,.34,.4,.17,0,.3,-.06,`#6a6690`,{rough:1}),I(t.head,.34,0,.47,-.06,`#6a6690`,{half:!0,s:[1,.35,1],rough:1}),L(t.head,.39,.02,0,.32,-.06,q,{...lb,rot:[b6/2,0,0]})},tick:mb},{...ey,id:`n_voldemort`,name:`Lord Voldemort`,size:[2,3,1.5],act:[`Avada…`,`Disapparate`],light:{y:1.6,z:.9,color:`#4dff86`,power:7},build(e,t){let n=`#25262d`;W(e,t,{s:1.28,robe:n,front:`#32343d`,skin:`#dfe2da`,hair:`none`,brow:`#c3c8bf`,stern:!0,nose:.006}),pb(t,-1,`#3dff7a`,`#d4ffe0`);let r=iv(B.pink).color.getHex();t.head.traverse(e=>{e.isMesh&&e.material.color.getHex()===r&&(e.visible=!1)}),[-1,1].forEach(e=>{I(t.head,.05,e*.15,.01,.388,`#c9262b`,{s:[1.15,.8,.6],glow:.4}),P(t.head,.012,.055,.02,e*.15,-.017,.413,rb,{r:.004}),P(t.head,.013,.055,.02,e*.032,-.11,.4,`#6f756c`,{r:.005,rot:[0,0,e*.25]}),F(t[e>0?`armR`:`armL`],.13,.21,.25,0,-.5,0,n,{rough:1})}),t.c=[-.24,-.08,.08,.24].map(e=>{let r=z(t.body,e,1,-.2);return P(r,.19,.95,.04,0,-.95,0,n,{r:.015,rough:1}),r})},tick(e,t,n){mb(e,t,n),e.c.forEach((e,r)=>{e.rotation.x=.28+(.04+n*.1)*x6(t*(1.6+n*3)+r*.8)+n*.12})}},{id:`n_nagini`,name:`Nagini`,cat:`people`,kind:`floor`,size:[1.5,1.75,1.5],alive:!0,act:[`Hiss`,`Coil up`],build(e,t){let n=`#5f6f4a`;t.s=Array.from({length:40},(t,r)=>I(e,.13,0,0,0,r%3?n:`#8f9463`,{rough:.45}));let r=t.h=z(e);I(r,.17,0,0,.05,n,{s:[1,.65,1.35],rough:.4}),[-1,1].forEach(e=>{I(r,.032,e*.11,.07,.14,`#ffd43a`,{glow:.7}),F(r,.018,.002,.09,e*.06,-.13,.22,B.white,{seg:6})}),t.t=P(r,.02,.01,.2,0,-.03,.3,B.red,{r:.003})},tick(e,t,n){let r=e=>{if(e<.7){let t=e/.7*b6*4.6,n=.57-e*.33;return[S6(t)*n,.12+e*.38,x6(t)*n]}let r=(e-.7)/.3,i=b6*4.6,a=.339*(1-r);return[S6(i)*a+x6(t*1.2+r*3)*.1*r,.386+r*(.4+n*.45),x6(i)*a+r*r*.2]};e.s.forEach((e,t)=>{let n=t/39;e.position.set(...r(n)),e.scale.setScalar(.045+Math.min(1,n*5)*.085-Math.max(0,n-.8)*.12)}),e.h.position.set(...r(1)),e.h.position.z+=.06,e.h.rotation.y=x6(t*.8)*.35,e.t.position.z=.24+(x6(t*6)>.2?.1:0)*(.6+n*.4)}},{...Ev,id:`n_harry`,name:`Harry`,build(e,t){W(e,t,{...Tv.harry,robe:`#3f5570`,front:`#8f8a88`,tie:null}),Cv(t.armL)}},{...ey,id:`n_sirius`,name:`Sirius Black`,size:[1.5,2.6,1.5],build(e,t){W(e,t,{s:1.18,hair:`#2f2830`,style:`long`,beard:.05,robe:`#4a2c3a`,front:`#8a8494`}),Cv(t.armL,`#2f2420`)}},{...Ev,id:`n_bellatrix`,name:`Bellatrix Lestrange`,size:[1.25,2.5,1.25],act:[`Cackle`,`Sulk`],build(e,t){W(e,t,{s:1.08,hair:`#231d22`,style:`bushy`,robe:`#26222c`,front:`#4a3b50`}),Cv(t.armL,`#2f2420`),[-1,1].forEach(e=>I(t.head,.07,e*.15,.06,.36,`#8f7f96`,{s:[1.1,.5,.5]}))},tick(e,t,n){e.head.rotation.x=-n*(.35+x6(t*14)*.08),e.head.rotation.y=x6(t*.7+e.seed)*.3*(1-n),e.body.scale.y=1+n*x6(t*14)*.02,e.armR.rotation.z=.36+n*1.6}},{...ey,id:`n_lucius`,name:`Lucius Malfoy`,size:[1.5,2.6,1.5],build(e,t){W(e,t,{s:1.18,hair:`#efe6c8`,style:`long`,brow:`#c9b482`,stern:!0,robe:`#23242b`,front:`#3b3f4a`}),F(e,.025,.025,1,-.56,0,.36,rb),I(e,.055,-.56,1.03,.37,`#c9ced2`,{...V,s:[1,1,1.4]})}},{...Ev,id:`n_eater`,name:`Death Eater`,size:[1.25,2.6,1.25],count:2,act:[`Unmask`,`Mask on`],wave:!1,build(e,t){W(e,t,{s:1.1,robe:`#1f1f25`,hair:`#1f1f25`,brow:`#5a4a3a`}),I(t.head,.48,0,.07,-.1,`#1f1f25`,{s:[1.08,1.05,1],rough:1}),F(t.head,.01,.3,.4,0,.36,-.16,`#1f1f25`,{rough:1,rot:[-.35,0,0]});let n=t.m=z(t.head,0,.2,.05);I(n,.41,0,-.22,.04,`#c9c6bd`,{s:[.92,.98,1],metal:.4,rough:.4}),[-1,1].forEach(e=>{I(n,.07,e*.15,-.18,.41,rb,{s:[1.2,.6,.4],rot:[0,0,e*.25]}),R(n,.01,.14,e*.2,-.36,.38,`#8a877e`,{rot:[0,0,e*.4]})});for(let e=0;e<5;e++)P(n,.012,.09,.02,-.08+e*.04,-.46,.39,rb,{r:.004});Cv(t.armL,`#2f2420`)},tick(e,t,n){e.m.position.y=.2+n*.3,e.m.rotation.x=-n*1.25,e.head.rotation.y=x6(t*.6+e.seed)*.3}},{...ey,id:`n_fudge`,name:`Cornelius Fudge`,size:[1.5,2.75,1.5],act:[`He's back!`,`Deny everything`],build(e,t){W(e,t,{s:1.12,wide:1.12,hair:`#b9b5ac`,robe:`#3f4450`,front:`#d9d4c8`,tie:[`#7a2f3a`,`#a85560`]});for(let e=-2;e<=2;e++)e&&P(t.body,.012,.75,.012,e*.17,.17,.36-C6(e)*.04,`#8a909c`,{r:.003,rot:[-.24,0,0]});let n=t.hat=z(t.head,0,.3,-.04);F(n,.55,.55,.04,0,0,0,`#7fae3f`,{rough:.9}),I(n,.39,0,.02,0,`#7fae3f`,{half:!0,s:[1,.85,1],rough:.9}),L(n,.385,.028,0,.06,0,`#4f7a2a`,{rot:[b6/2,0,0]})},tick(e,t,n){e.hat.position.y=.3+n*(.16+C6(x6(t*6))*.09),e.body.position.x=n*x6(t*24)*.012,e.head.rotation.y=x6(t*(.6+n*3)+e.seed)*.3,[e.armL,e.armR].forEach((e,t)=>{e.rotation.z=(t?1:-1)*(.36+n*1.1)})}},{...Ev,id:`n_umbridge`,name:`Dolores Umbridge`,act:[`Hem hem`,`Ignore her`],build(e,t){W(e,t,{s:.94,wide:1.2,hair:`#8f6b4a`,style:`curls`,robe:ob,front:sb}),[-1,1].forEach(e=>I(t.head,.09,e*.09,.42,.15,`#d1487c`,{s:[1.3,.8,.6],rot:[0,0,e*.4]})),I(t.head,.045,0,.42,.18,`#a8325c`),P(t.body,.14,.12,.03,0,.85,.32,q,{...lb,r:.03})},tick(e,t,n){e.armR.rotation.x=-.45-n*1.75,e.armR.rotation.z=.36-n*.75,e.head.rotation.x=n*C6(x6(t*5))*.18,e.head.rotation.z=x6(t*.8)*.08}},{...ey,id:`n_kingsley`,name:`Kingsley Shacklebolt`,size:[1.5,2.6,1.5],build(e,t){W(e,t,{s:1.22,skin:`#7a4d33`,hair:`none`,brow:rb,robe:`#5b3f8c`,front:`#3f7fa0`}),F(t.head,.37,.41,.16,0,.23,-.04,`#4f8fb5`,{rough:1}),I(t.head,.37,0,.38,-.04,`#4f8fb5`,{half:!0,s:[1,.3,1],rough:1}),L(t.head,.4,.02,0,.26,-.04,q,{...lb,rot:[b6/2,0,0]}),L(t.head,.05,.013,-.44,-.13,.02,q,lb),Cv(t.armL)}},{...ey,id:`n_arthur`,name:`Arthur Weasley`,size:[1.5,2.6,1.5],build(e,t){W(e,t,{s:1.16,hair:`#d8692d`,freckles:!0,glasses:`#6b5a48`,robe:`#6b6a45`,front:`#c9a878`,tie:[`#8c4a34`,`#c9803a`]}),P(t.armL,.13,.3,.42,0,-.9,.05,`#7a4d2e`,{r:.03}),L(t.armL,.08,.018,0,-.6,.05,rb,{arc:b6,rot:[0,b6/2,0]})}},{id:`n_banner`,name:`Minister's banner`,cat:`walls`,kind:`wall`,size:[2,4,.25],build(e,t){R(e,.045,1.85,0,3.92,0,q,{...lb,rot:[0,0,b6/2]}),P(e,1.75,3.55,.03,0,.36,-.06,`#4a2f5c`,{r:.01,rough:1}),[-1,1].forEach(t=>P(e,.07,3.55,.035,t*.8,.36,-.058,q,{r:.01,rough:.8}));for(let t=0;t<9;t++)R(e,.03,.14,-.8+t*.2,.24,-.06,q,{rough:.8});U(e,`YOUR MINISTER
ALL IS WELL`,1.45,.6,0,.85,-.035,{ink:`#f0d58c`});let n=z(e,0,2.55,-.02);n.scale.set(1.35,1.35,.13),I(n,.42,0,-.82,0,`#3f4450`,{half:!0,s:[1.25,1,.8]}),t.h=Sv(n,0,0,.1,{hair:`#b9b5ac`}),F(t.h,.55,.55,.05,0,.27,0,`#7fae3f`),I(t.h,.4,0,.3,0,`#7fae3f`,{half:!0})},tick(e,t){e.h.rotation.z=x6(t*.9)*.07}},{id:`n_seal`,name:`Ministry seal`,cat:`walls`,kind:`wall`,size:[1.75,1.75,.25],build(e){fb(e,.86,.12,0,.875,-.05,q,lb),fb(e,.74,.04,0,.875,.02,`#4a2f5c`,{rough:.8}),L(e,.64,.02,0,.875,.045,q,lb),U(e,`M`,.95,.95,0,.9,.05,{ink:`#f0c860`}),R(e,.028,.95,0,.88,.07,`#f0d58c`,lb),I(e,.05,0,1.4,.07,`#fff3c4`,{glow:.5})}},{id:`n_window`,name:`Enchanted window`,cat:`walls`,kind:`wall`,size:[1.75,2,.35],count:2,act:[`Hurricane, please`,`Sunshine again`],build(e,t){P(e,1.75,2,.12,0,0,-.11,q,{...lb,r:.03}),t.k=P(e,1.5,1.75,.03,0,.125,-.04,`#8fcbe8`,{own:!0,r:.005,glow:.15}),t.kc=[`#8fcbe8`,`#46506a`].map(e=>iv(e).color),t.s=fb(e,.2,.02,.38,1.45,-.015,`#ffd75e`,{glow:.6}),t.c=[[-.35,1.3],[.3,1.05]].map(([t,n])=>{let r=z(e,t,n,-.01);return r.scale.z=.15,[[-.14,0,.11],[.02,.05,.15],[.17,0,.1]].forEach(([e,t,n])=>I(r,n,e,t,0,`#ffffff`,{rough:1})),r}),t.r=Array.from({length:14},(t,n)=>R(e,.008,.12,0,.5,0,`#c9dcf0`,{rot:[0,0,.35]})),P(e,.06,1.8,.06,0,.1,.02,q,{...lb,r:.015}),P(e,1.6,.06,.06,0,.97,.02,q,{...lb,r:.015})},tick(e,t,n){let r=e.k.material;r.color.copy(e.kc[0]).lerp(e.kc[1],n),r.emissive.copy(r.color),e.s.visible=n<.5,e.c.forEach((e,r)=>{e.position.x=(r?.3:-.35)+x6(t*(.3+n*2)+r*2)*.12}),e.r.forEach((e,r)=>{let i=(t*1.4+r*.137)%1;e.visible=n>.4,e.position.set(-.55+r*.37%1*1.2+(i-.5)*.2,1.7-i*1.4,0)})}},{id:`n_lamp`,name:`Atrium lamp`,cat:`walls`,kind:`wall`,size:[.75,1.25,.6],count:4,on:!0,act:[`Light`,`Dim`],light:{y:.8,z:.45,color:`#ffd99a`,power:7},build(e,t){P(e,.24,1.1,.06,0,.05,-.26,q,{...lb,r:.03}),[-1,1].forEach(t=>R(e,.02,.55,t*.2,.55,-.2,q,{...lb,rot:[0,0,t*.35]})),R(e,.03,.25,0,.42,-.12,q,{...lb,rot:[b6/2,0,0]}),ov(e,[[.05,0],[.17,.08],[.2,.18]],0,.4,.04,q,lb),t.b=I(e,.21,0,.73,.04,`#fff0cf`,{own:!0,unlit:!0,glow:.9})},tick(e,t,n){e.b.material.emissiveIntensity=.35+n*.6}},{id:`n_kittens`,name:`Kitten plates`,cat:`walls`,kind:`wall`,size:[1.5,1.5,.25],act:[`Meow`,`Shh, kitties`],build(e,t){t.c=[[-.38,1.1],[.38,1.1],[-.38,.38],[.38,.38]].map(([t,n],r)=>{fb(e,.35,.05,t,n,-.09,ob,ub),fb(e,.29,.03,t,n,-.055,`#fff6f8`,ub);let i=[`#d99a5a`,`#8f8a94`,`#f5f0e6`,`#4a4048`][r],a=z(e,t,n-.03,-.01);return a.scale.z=.3,I(a,.16,0,0,0,i,{s:[1.1,.95,1],rough:1}),[-1,1].forEach(e=>{F(a,0,.06,.13,e*.1,.1,0,i,{seg:4,rot:[0,0,-e*.25]}),I(a,.026,e*.06,.02,.15,r===3?`#f4d34a`:rb),[0,1].forEach(t=>R(a,.004,.09,e*.13,-.05+t*.025,.17,r===2?`#a89c8a`:`#ffffff`,{rot:[0,0,b6/2+e*t*.3]}))}),I(a,.018,0,-.03,.17,B.pink),P(a,.16,.035,.05,0,-.17,.1,[`#d1487c`,`#5a9ad0`,`#8a5ab0`,`#d1487c`][r],{r:.012}),a})},tick(e,t,n){e.c.forEach((e,r)=>{e.rotation.z=x6(t*(1+n*7)+r*1.5)*(.08+n*.14)})}},{id:`n_decree`,name:`Ministry decree`,cat:`walls`,kind:`wall`,size:[1.5,1.75,.2],build(e){P(e,1.5,1.75,.1,0,0,-.05,tb,{r:.03}),P(e,1.28,1.53,.02,0,.11,.005,ib,{r:.006}),U(e,`BY ORDER OF
THE MINISTRY
no fun
without a permit
in triplicate`,1.12,1.1,0,.98,.022,{ink:rb}),fb(e,.11,.03,.4,.28,.03,`#a3201f`)}},{id:`n_wanted`,name:`Wanted poster`,cat:`walls`,kind:`wall`,size:[1.25,1.75,.25],build(e,t){P(e,1.2,1.7,.03,0,.02,-.1,`#d9c79a`,{r:.008,rough:1}),U(e,`WANTED`,.95,.26,0,1.52,-.08,{ink:rb}),P(e,.95,.95,.015,0,.42,-.08,`#8a8578`,{r:.005}),U(e,`have you seen
this wizard?`,.9,.28,0,.21,-.08,{ink:rb});let n=z(e,0,.98,-.06);n.scale.set(.72,.72,.1),t.h=Sv(n,0,0,0,{hair:`#3a3838`,style:`long`,skin:`#cfc9ba`,beard:.05,stern:!0})},tick(e,t){e.h.rotation.z=x6(t*3)*.13,e.h.scale.y=1+x6(t*6)*.02}}],vb=[[`n_carpet`,.03,2.1,0],[`n_floo`,-3.9,0,1,`wall`],[`n_floo`,-1.7,0,1,`wall`],[`n_floo`,-3.1,0,0,`wall`],[`n_floo`,-1,0,0,`wall`],[`n_lift`,1.3,0,0,`wall`],[`n_fountain`,-.9,-2.35,0],[`n_phone`,4.2,-4.2,0],[`n_veil`,2.9,-2.6,0],[`n_brains`,4.05,-1.1,0],[`n_shelf`,-4.55,1.4,1],[`n_shelf`,-4.55,3.7,1],[`n_dumbledore`,-2.42,2.1,0],[`n_voldemort`,2.48,2.1,0],[`n_eater`,4.3,.4,0],[`n_nagini`,4.25,2.3,0],[`n_harry`,-2.92,.45,0],[`n_sirius`,-1.53,.45,0],[`n_kingsley`,-.02,.45,0],[`n_lucius`,1.49,.45,0],[`n_bellatrix`,2.87,.45,0],[`n_pinkdesk`,-2.9,4.2,0],[[`n_quill`,-.5,0,0],[`n_prophet`,.45,0,0]],[`n_umbridge`,-1.2,4.2,0],[`n_fudge`,.2,4.2,0],[`n_arthur`,1.7,4.2,0],[`n_security`,3.6,4.3,0],[[`n_scales`,-.72,0,0],[`n_prophecy`,.02,0,0],[`n_muggle`,.75,0,1]],[`n_banner`,-2.8,3.4,1,`wall`],[`n_window`,.3,4.2,1,`wall`],[`n_decree`,2.1,4.3,1,`wall`],[`n_window`,3.9,4.2,1,`wall`],[`n_lamp`,-4.4,3.5,1,`wall`],[`n_lamp`,-1.3,3.5,1,`wall`],[`n_seal`,-3.6,5,0,`wall`],[`n_memos`,-1.6,4.6,0,`wall`],[`n_turners`,.3,4.3,0,`wall`],[`n_kittens`,2.1,4.3,0,`wall`],[`n_wanted`,3.8,4.1,0,`wall`],[`n_lamp`,3,2.6,0,`wall`],[`n_lamp`,-4,3.4,0,`wall`]],yb={id:`ministry`,name:`Ministry of Magic`,height:8,day:`#a9c4c2`,night:`#131f26`,done:`All filed, stamped and approved. The Ministry denies everything.`,cats:[[`atrium`,`The Atrium`],[`mystery`,`Dept. of Mysteries`],[`office`,`Offices`],[`people`,`People`],[`walls`,`On the wall`]],catalog:[..._b.filter(e=>e.door),..._b.filter(e=>!e.door)],example:vb},{PI:bb,sin:J,cos:xb,abs:Sb}=Math,Cb=`#3b2b2c`,wb=`#523c3a`,Tb=`#b9c0c2`,Eb=`#c59a48`,e8=`#3f6b52`,t8=`#2f5240`,n8=`#4a7a5e`,r8=`#46424c`,i8=`#2b2430`,a8=`#e6d8b4`,o8=`#d8692d`,s8={metal:.6,rough:.3},c8={metal:.55,rough:.35},l8=e=>t3.catalog.find(t=>t.id===e),u8=(e,t,n,r,i,a,o,s)=>{let c=F(e,t,t,n,0,0,0,o,{...s,rot:[bb/2,0,0]});return c.position.set(r,i,a),c};function d8(e,t,n,r,i,a=.09,o=Tb){for(let s=0;s<16;s++){let c=s/15,l=c*bb*4;I(e,.035+.012*J(c*bb),t+xb(l)*a,n+c*i,r+J(l)*a,o,s8)}I(e,.055,t+a,n+i+.03,r+.03,o,{...s8,s:[1,.7,1.5]}),[-1,1].forEach(o=>I(e,.012,t+a+o*.035,n+i+.055,r+.075,`#58c98a`,{glow:.6}))}function f8(e,t){[-1,1].forEach(n=>{F(e,.004,.17,.5,n*.6,0,-.02,t,{seg:10,s:[1,1,.4],rot:[0,0,-n*1.35]}),I(e,.1,n*.16,.02,.35,`#e9e4c8`,{s:[1,1,.6],rough:.15}),I(e,.045,n*.16,.01,.41,i8,{s:[1,1,.5],rough:.1})}),R(e,.06,.14,0,-.12,.46,t,{rot:[1.1,0,0]})}var p8=(e,t,n,r={})=>({...Ev,id:e,name:t,...r,build(e,t){W(e,t,n),r.more&&r.more(e,t)}}),m8=[{id:`s_door`,name:`Front door, number 12`,cat:`house`,kind:`wall`,door:!0,size:[2,3.5,.5],act:[`Undo the locks`,`Bolt it`],light:{y:1.6,z:.8,color:`#a9c4e8`,power:5},build(e,t){[-1,1].forEach(t=>P(e,.24,3.2,.36,t*.86,0,-.05,Cb,{r:.03})),P(e,2,.32,.44,0,3.15,0,Cb,{r:.04}),P(e,1.5,3.15,.04,0,0,-.22,`#5f7fa8`,{r:.005,glow:.2}),[[-.4,1.3],[0,1.7],[.42,1.2]].forEach(([t,n])=>{P(e,.4,n,.02,t,0,-.19,`#34445f`,{r:.005}),[.5,.95].forEach(n=>P(e,.1,.16,.015,t,n,-.175,`#ffd98a`,{r:.004,glow:.5}))});let n=t.d=z(e,-.74,0,0);P(n,1.48,3.13,.1,.74,.02,0,`#28282e`,{r:.02,rough:.45}),[[.4,.25],[1.08,.25],[.4,1.75],[1.08,1.75]].forEach(([e,t])=>P(n,.5,1.15,.03,e,t,.05,`#35353d`,{r:.015,rough:.45})),U(n,`12`,.34,.3,.74,2.98,.062,{ink:`#d9dfe0`}),L(n,.1,.025,.74,1.62,.1,Tb,{...s8,s:[1,1.2,1]}),I(n,.05,.74,1.75,.1,Tb,s8),t.l=[.7,1.15,2.25,2.6].map(e=>(P(n,.3,.12,.05,1.28,e-.06,.07,r8,{...V,r:.015}),R(n,.025,.3,1.32,e,.11,Tb,{...s8,rot:[0,0,bb/2]})))},tick(e,t,n){e.l.forEach((e,t)=>{e.position.x=1.3-uv(n*4-t*.6)*.18}),e.d.rotation.y=-uv(n*2.2-1.2)*1.3}},{id:`s_fire`,name:`Serpent fireplace`,cat:`house`,kind:`floor`,hugsWall:!0,size:[2.75,3.25,1.1],on:!0,act:[`Light the fire`,`Put it out`],light:{y:.9,z:1,color:`#ff9b45`,power:9},surfaces:[[0,.05,2.6,.85,3.05,1.2]],build(e,t){P(e,2.75,.14,1.1,0,0,0,`#3f3f46`,{r:.03}),[-1,1].forEach(t=>{P(e,.62,2.75,.75,t*1.02,.12,-.12,`#55565e`,{r:.04,rough:.35}),F(e,.07,.07,2.3,+t,.2,.32,`#3f3f46`),d8(e,+t,.35,.32,1.95,.1)}),P(e,1.5,2.6,.08,0,.12,-.45,`#211d1f`,{r:.01,rough:1}),P(e,2.66,.65,.78,0,2.2,-.11,`#55565e`,{r:.04,rough:.35}),P(e,2.75,.2,1.05,0,2.85,0,`#3f3f46`,{r:.04,rough:.3}),U(e,`TOUJOURS PUR`,1.2,.2,0,2.52,.29,{ink:`#d9dfe0`}),[-.18,.1].forEach((t,n)=>R(e,.09,.8,0,.26,t,`#4a3325`,{rot:[0,.3-n*.6,bb/2]})),t.f=[[-.32,.15],[0,.22],[.32,.16],[-.14,.12],[.16,.12]].map(([t,n],r)=>[dv(e,t,.32+n*1.3,r>2?.16:-.05,n,r>2?`#ffd45e`:`#ff8a2e`),n])},tick(e,t,n){e.f.forEach(([e,r],i)=>{e.visible=n>.05,fv(e,r*n,t,i)})}},{id:`s_table`,name:`Order meeting table`,cat:`house`,kind:`floor`,size:[3.75,1.5,1.5],surfaces:[[0,0,3.75,1.5,1.5]],build(e){P(e,3.75,.16,1.5,0,1.34,0,wb,{r:.05,rough:.4}),P(e,3.4,.16,1.2,0,1.2,0,Cb,{r:.03}),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([t,n])=>{ov(e,[[.12,0],[.09,.15],[.15,.4],[.08,.6],[.14,1],[.12,1.22]],t*1.6,0,n*.52,Cb),I(e,.12,t*1.6,.08,n*.52,Tb,{...s8,s:[1,.7,1.1]})})}},{id:`s_chair`,name:`High-backed chair`,cat:`house`,kind:`floor`,size:[1,2.25,1],count:3,surfaces:[[0,.05,.9,.85,.98,9]],build(e){[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([t,n])=>F(e,.055,.04,.85,t*.38,0,n*.36,Cb)),P(e,.92,.1,.86,0,.82,0,Cb,{r:.03}),P(e,.8,.08,.74,0,.9,.02,n8,{r:.035,rough:1}),P(e,.88,1.2,.1,0,.9,-.39,Cb,{r:.04}),P(e,.64,.88,.04,0,1.08,-.33,n8,{r:.018,rough:1}),[-1,1].forEach(t=>F(e,0,.06,.2,t*.38,2.02,-.39,Tb,s8))}},{id:`s_sofa`,name:`Moth-eaten velvet sofa`,cat:`house`,kind:`floor`,hugsWall:!0,size:[2.75,1.75,1.25],surfaces:[[0,.12,2.1,.85,.86,9]],build(e){[-1.2,1.2].forEach(t=>[-.4,.45].forEach(n=>I(e,.09,t,.09,n,Tb,s8))),P(e,2.7,.45,1.15,0,.14,0,t8,{r:.08,rough:1}),[-.55,.55].forEach(t=>P(e,1.08,.3,.9,t,.55,.12,n8,{r:.1,rough:1})),P(e,2.5,1.1,.3,0,.55,-.44,e8,{r:.13,rough:1}),[-1,1].forEach(t=>R(e,.17,.8,t*1.18,.98,.03,e8,{rough:1,rot:[bb/2,0,0]})),[-.9,-.45,0,.45,.9].forEach(t=>I(e,.035,t,1.2,-.28,Tb,s8)),P(e,.24,.2,.02,.75,1.1,-.28,`#8a7a5c`,{r:.008,rot:[0,0,.2]}),R(e,.07,2.2,0,1.63,-.44,Cb,{rot:[0,0,bb/2]})}},{id:`s_piano`,name:`Out-of-tune piano`,cat:`house`,kind:`floor`,hugsWall:!0,size:[2.25,1.9,1.1],act:[`Play by itself`,`Hush`],surfaces:[[0,-.27,2.2,.5,1.9]],build(e,t){P(e,2.2,1.78,.5,0,0,-.27,Cb,{r:.03,rough:.35}),P(e,2.25,.12,.55,0,1.78,-.27,wb,{r:.03,rough:.35}),P(e,2.2,.2,.6,0,.72,.2,Cb,{r:.03,rough:.35}),[-1,1].forEach(n=>{P(e,.12,.72,.12,+n,0,.42,wb,{r:.03}),P(e,.1,.18,.5,n*1.04,.9,.22,Cb,{r:.03}),F(e,.05,.05,.22,n*.8,1.35,.06,B.cream),t[n>0?`fa`:`fb`]=dv(e,n*.8,1.66,.06,.035)}),t.k=Array.from({length:20},(t,n)=>P(e,.09,.05,.36,-.92+n*.097,.92,.28,B.cream,{r:.01,rough:.3}));for(let t=0;t<19;t++)[2,6].includes(t%7)||P(e,.05,.05,.2,-.872+t*.097,.955,.2,i8,{r:.01});P(e,.7,.45,.03,0,1.12,.02,a8,{r:.006,rot:[-.15,0,0]}),[0,1,2].forEach(t=>P(e,.58,.012,.01,0,1.22+t*.11,.035-t*.017,i8,{r:.003}))},tick(e,t,n){e.k.forEach((e,r)=>{e.position.y=.945-n*Math.max(0,J(t*(4+r*7%5)+r*1.9)-.6)*.09}),fv(e.fa,.035,t),fv(e.fb,.035,t,2)}},{id:`s_clock`,name:`Bad-tempered clock`,cat:`house`,kind:`floor`,hugsWall:!0,size:[1.25,4,.9],act:[`Walk past it`,`Duck!`],build(e,t){P(e,1.2,.7,.8,0,0,0,Cb,{r:.04}),P(e,.9,2,.62,0,.65,-.03,wb,{r:.03}),P(e,.6,1.6,.04,0,.85,.28,`#1f191b`,{r:.01}),P(e,1.15,1.05,.78,0,2.6,0,Cb,{r:.05}),[-1,1].forEach(t=>F(e,0,.07,.32,t*.46,3.63,.2,Tb,s8)),I(e,.4,0,3.6,0,Cb,{s:[1,.55,.8]}),u8(e,.42,.04,0,3.12,.4,Tb,s8),u8(e,.36,.03,0,3.12,.425,a8),cv(12,t=>P(e,.02,.05,.01,xb(t)*.3,3.095+J(t)*.3,.445,i8,{r:.003})),t.h=z(e,0,3.12,.45),P(t.h,.035,.17,.01,0,0,0,i8,{r:.003}),t.m=z(e,0,3.12,.46),P(t.m,.025,.27,.01,0,0,0,i8,{r:.003}),t.w=z(e,0,2.3,.32),F(t.w,.012,.012,1,0,-1,0,Tb,s8),u8(t.w,.16,.03,0,-1.05,0,Tb,s8),t.b=[0,1,2].map(()=>R(e,.03,.2,0,2,0,Tb,{...s8,rot:[bb/2,0,0]}))},tick(e,t,n){let r=new Date,i=r.getMinutes()/60;e.m.rotation.z=-i*bb*2-n*t*5,e.h.rotation.z=-(r.getHours()%12+i)/12*bb*2-n*t,e.w.rotation.z=J(t*2.4)*.16,e.b.forEach((e,r)=>{let i=(t*.7+r/3)%1;e.visible=n>.4,e.position.set((r-1)*.18,1.9+J(i*bb)*.15,i*1.8*n)})}},{id:`s_rug`,name:`Serpent carpet`,cat:`house`,kind:`rug`,size:[4.5,.04,2.75],build(e){P(e,4.5,.026,2.75,0,0,0,`#a5aca6`,{r:.012,rough:1}),P(e,4.3,.032,2.55,0,0,0,t8,{r:.012,rough:1}),P(e,3.9,.035,2.15,0,0,0,e8,{r:.012,rough:1});for(let t=0;t<34;t++){let n=t/33;F(e,.09,.09,.039,-1.6+n*3.2,0,J(n*bb*4)*.6,`#a5aca6`,{rough:1,seg:14})}}},{id:`s_umbrella`,name:`Troll-leg umbrella stand`,cat:`house`,kind:`floor`,size:[1,2,1],act:[`Tonks was here`,`Stand it up`],build(e,t){let n=`#8d9a80`,r=t.n=z(e);F(r,.3,.27,.95,0,.1,-.05,n,{rough:1}),I(r,.32,0,.16,.08,n,{s:[1.05,.55,1.15],rough:1}),[-.2,0,.2].forEach(e=>{I(r,.1,e,.09,.36,n,{rough:1}),I(r,.05,e,.12,.44,`#d9cfae`,{s:[1,.8,.5]})}),L(r,.3,.05,0,1.03,-.05,`#7a4f35`,{rot:[bb/2,0,0]}),[[-.1,`#7a3f6a`,-.12],[.1,`#2f3f5a`,.12]].forEach(([e,t,n])=>{let i=z(r,e,.6,-.05);i.rotation.z=-n,F(i,.11,.05,.75,0,0,0,t,{rough:1,seg:8,flat:!0}),F(i,.02,.02,.35,0,.72,0,Cb),L(i,.06,.02,.06,1.07,0,Cb,{arc:bb})})},tick(e,t,n){e.n.rotation.z=n*J(t*7)*.13,e.n.position.y=n*Sb(J(t*7))*.03}},{id:`s_wardrobe`,name:`Boggart wardrobe`,cat:`curious`,kind:`floor`,hugsWall:!0,size:[1.75,3.5,1.1],act:[`Riddikulus!`,`Shut it in`],build(e,t){P(e,1.7,.25,1,0,0,0,Cb,{r:.04}),P(e,1.6,2.85,.06,0,.2,-.45,Cb,{r:.01}),[-1,1].forEach(t=>P(e,.08,2.85,.92,t*.77,.2,-.02,wb,{r:.02})),P(e,1.75,.25,1.05,0,3,0,Cb,{r:.05}),I(e,.35,0,3.24,0,Cb,{s:[1.7,.6,.9]}),t.c=z(e),t.d=[-1,1].map(t=>{let n=z(e,t*.73,.27,.44);return P(n,.71,2.7,.07,-t*.365,0,0,wb,{r:.02}),[.15,1.45].forEach(e=>P(n,.5,1.1,.03,-t*.365,e,.035,`#614843`,{r:.012})),I(n,.05,-t*.63,1.35,.07,Tb,s8),n});let n=t.s=z(e,0,.9,0);I(n,.27,0,0,-.12,`#3a3036`,{s:[1,.9,1.15],rough:1}),I(n,.2,0,.02,.18,`#4a3d44`,{rough:1}),[-1,1].forEach(e=>{I(n,.055,e*.08,.08,.34,`#ffffff`),I(n,.028,e*.08,.08,.385,i8)}),t.lg=[],[-1,1].forEach(e=>[0,1,2,3].forEach(r=>{let i=-.24+r*.16,a=z(n,e*.2,0,i);R(a,.025,.24,e*.11,.07,0,`#3a3036`,{rot:[0,0,+-e]}),R(a,.022,.36,e*.24,-.09,0,`#3a3036`,{rot:[0,0,e*.15]}),P(a,.09,.05,.14,e*.27,-.32,.02,[`#e2574a`,`#f0c040`,`#5aa0d8`,`#8fce6a`][r],{r:.02}),[-.04,.06].forEach(t=>I(a,.025,e*.27,-.34,t,B.cream)),t.lg.push(a)}))},tick(e,t,n){e.d.forEach((e,r)=>{e.rotation.y=(r?1:-1)*(n*1.7+(1-n)*Math.max(0,J(t*1.1))*Sb(J(t*24))*.03)}),e.s.position.set(J(t*3)*.12*n,.72+Sb(J(t*6))*.06*n,n*.15),e.s.rotation.z=n*J(t*6)*.2,e.s.rotation.y=n*J(t*2.2)*.4,e.lg.forEach((e,r)=>{e.rotation.x=n*J(t*13+r*2)*.45})}},{id:`s_cabinet`,name:`Cabinet of dark objects`,cat:`curious`,kind:`floor`,hugsWall:!0,size:[1.75,3.25,.9],act:[`Wake the curses`,`Lock it`],light:{y:1.7,z:.7,color:`#8ae0a4`,power:4},build(e,t){P(e,1.7,.85,.85,0,0,0,Cb,{r:.03}),[-.4,.4].forEach(t=>{P(e,.7,.6,.03,t,.12,.425,wb,{r:.012}),I(e,.04,t*.3,.42,.45,Tb,s8)}),P(e,1.6,2.2,.05,0,.8,-.37,`#2b3f36`,{r:.01}),[-1,1].forEach(t=>P(e,.08,2.2,.75,t*.78,.8,-.02,Cb,{r:.02})),[.84,1.55,2.25].forEach(t=>P(e,1.55,.05,.7,0,t,-.02,wb,{r:.012})),P(e,1.75,.22,.88,0,2.97,0,Cb,{r:.05}),t.o=[];let n=(n,r)=>{let i=z(e,n,r,0);return t.o.push([i,n,r]),i},r=n(-.42,.9);I(r,.16,0,.25,0,`#e6dfc8`,{rough:.7}),P(r,.17,.1,.16,0,.05,.05,`#e6dfc8`,{r:.035}),[-1,1].forEach(e=>I(r,.042,e*.06,.24,.135,i8)),r=n(.05,.9),P(r,.3,.18,.24,0,0,0,Tb,{...s8,r:.03}),d8(r,0,.18,0,.12,.05,`#6fa884`),r=n(.48,.9),ov(r,[[0,0],[.1,.02],[.13,.18],[.05,.3],[.06,.4]],0,0,0,`#7a4a9a`,{rough:.1}),r=n(-.42,1.61),[0,1,2,3].forEach(e=>R(r,.026,.13+e%2*.03,-.06+e*.045,.31,0,`#c9bfa2`)),I(r,.095,0,.18,0,`#c9bfa2`,{s:[1,1.1,.5]}),R(r,.028,.08,.12,.2,0,`#c9bfa2`,{rot:[0,0,-.8]}),F(r,.075,.1,.1,0,0,0,Tb,s8),r=n(.05,1.61),I(r,.15,0,.21,0,`#bfe0d0`,{rough:.05,glow:.3}),F(r,.08,.12,.08,0,0,0,Eb,c8),r=n(.48,1.61),P(r,.26,.34,.08,0,0,0,`#5a2f35`,{r:.02}),U(r,`DO NOT
READ`,.2,.16,0,.2,.045,{ink:`#e0c98a`}),r=n(-.35,2.31),cv(5,e=>F(r,0,.03,.12,xb(e)*.12,.13,J(e)*.12,Eb,c8)),F(r,.14,.14,.09,0,.05,0,Eb,c8),r=n(.3,2.31),[0,1,2].forEach(e=>P(r,.34,.09,.24,0,e*.09,0,[`#35523f`,`#5a2f35`,`#3a3f5a`][e],{r:.02,rot:[0,e*.2,0]}))},tick(e,t,n){e.o.forEach(([e,r,i],a)=>{e.position.set(r+n*J(t*17+a*2)*.012,i+n*(.05+J(t*2+a)*.045),0),e.rotation.y=n*J(t*1.5+a)*.5})}},{id:`s_locket`,name:`Slytherin's locket`,cat:`curious`,kind:`small`,size:[.65,.75,.5],act:[`Open it…`,`Snap it shut`],light:{y:.4,z:.3,color:`#5fe08f`,power:3},build(e,t){P(e,.6,.1,.42,0,0,0,i8,{r:.04}),P(e,.05,.45,.05,0,.08,-.14,i8,{r:.02});let n=z(e,0,.32,0);n.rotation.x=-.15;for(let e=0;e<16;e++){let t=e/15*bb;I(n,.016,xb(t)*.16,.13+J(t)*.22,-.03-J(t)*.05,Eb,c8)}u8(n,.17,.05,0,0,-.03,Eb,c8),t.e=I(n,.075,0,0,.01,`#d23a3a`,{glow:.6,s:[1.3,.8,.4]}),I(n,.03,0,0,.04,i8,{s:[.6,1.3,.4]});let r=t.d=z(n,-.17,0,.02);u8(r,.17,.035,.17,0,.02,Eb,c8),u8(r,.12,.02,.17,0,.045,`#3fae72`,{rough:.1}),U(r,`S`,.16,.18,.17,0,.058,{ink:`#f0dc9a`})},tick(e,t,n){e.d.rotation.y=-n*2.1,e.e.scale.y=.06*(.6+.4*Sb(J(t*1.6)))}},{id:`s_ears`,name:`Extendable Ears`,cat:`curious`,kind:`small`,size:[.9,.65,.5],act:[`Listen in`,`Reel in`],build(e,t){P(e,.32,.2,.3,-.25,0,0,`#a04a7a`,{r:.03}),U(e,`WWW`,.26,.12,-.25,.1,.156,{ink:`#ffe08a`}),t.s=Array.from({length:14},()=>I(e,.02,0,.1,0,`#d9a07a`));let n=t.e=z(e);L(n,.075,.032,0,.03,0,`#f0bf98`),I(n,.06,0,-.08,0,`#f0bf98`,{s:[.9,1,.6]}),I(n,.05,0,.02,0,`#e09a80`,{s:[1,1,.5]})},tick(e,t,n){let r=.05+n*.23,i=.16+n*(.27+J(t*2)*.05);e.e.position.set(r,i,0),e.e.rotation.y=n*J(t*3)*.6,e.s.forEach((e,n)=>{let a=n/13;e.position.set(-.25+(r+.25)*a,.2+(i-.28)*a+J(a*bb*3+t*2)*.035,J(a*bb*2)*.05)})}},{id:`s_mirror`,name:`Two-way mirror`,cat:`curious`,kind:`small`,size:[.65,.95,.4],act:[`Say "Harry"`,`Put it away`],build(e,t){[-1,1].forEach(t=>R(e,.02,.3,t*.16,.14,-.08,Cb,{rot:[-.5,0,0]}));let n=z(e,0,.08,.02);n.rotation.x=-.14,P(n,.56,.78,.06,0,0,0,Tb,{...s8,r:.025}),P(n,.44,.65,.02,0,.065,.03,`#bcd4dc`,{metal:.4,rough:.1,r:.005}),t.f=z(n,0,.38,.045),t.f.scale.set(.4,.4,.05),Sv(t.f,0,0,0,Tv.harry)},tick(e,t,n){e.f.visible=n>.03,e.f.scale.set(.42*n+.001,.42*n+.001,.05),e.f.rotation.z=J(t*1.4)*.1}},{id:`s_goblet`,name:`Lupin's smoking potion`,cat:`curious`,kind:`small`,size:[.5,.95,.5],on:!0,act:[`Brew`,`Let it cool`],build(e,t){ov(e,[[0,0],[.16,.01],[.04,.06],[.04,.2],[.16,.3],[.18,.46]],0,0,0,Tb,s8),F(e,.155,.155,.015,0,.43,0,`#6a7fc0`,{rough:.1}),t.s=[0,1,2,3].map(()=>I(e,.07,0,.5,0,`#c9d4f0`,{opacity:.4,shadow:!1}))},tick(e,t,n){e.s.forEach((e,r)=>{let i=(t*.35+r/4)%1;e.visible=n>.1,e.position.set(J(t+r*2)*.06,.48+i*.36,0),e.scale.setScalar(.001+.08*J(i*bb)*n)})}},{id:`s_silver`,name:`Black family silver`,cat:`curious`,kind:`small`,size:[.95,.6,.6],build(e){[[-.3,0],[.02,.12],[.32,-.03]].forEach(([t,n])=>ov(e,[[0,0],[.11,.01],[.03,.06],[.03,.2],[.11,.3],[.12,.48],[.1,.48],[.08,.32]],t,0,n,Tb,s8)),F(e,.17,.1,.03,.02,0,-.16,Tb,s8)}},{id:`s_plans`,name:`Secret Order plans`,cat:`curious`,kind:`small`,size:[1.1,.35,.75],act:[`Reveal`,`Mischief managed`],build(e,t){P(e,.95,.025,.66,0,0,0,a8,{r:.008,rough:1}),[-1,1].forEach(t=>R(e,.045,.6,t*.48,.05,0,`#d6c595`,{rot:[bb/2,0,0]})),t.n=z(e,0,.03,0),[[-.25,-.1,.25,.22],[.12,-.16,.3,.15],[.08,.12,.4,.18],[-.28,.16,.18,.14]].forEach(([e,n,r,i])=>{P(t.n,r,.006,.014,e,0,n-i/2,`#7a2f35`,{r:.002}),P(t.n,r,.006,.014,e,0,n+i/2,`#7a2f35`,{r:.002}),[-1,1].forEach(a=>P(t.n,.014,.006,i,e+a*r/2,0,n,`#7a2f35`,{r:.002}))}),t.d=[0,1,2].map(t=>F(e,.03,.03,.012,0,.032,0,[`#c23a3a`,`#3a6ac2`,`#3a9a5a`][t]))},tick(e,t,n){e.n.scale.set(n+.001,1,n+.001),e.d.forEach((e,r)=>{e.visible=n>.4,e.position.x=J(t*.6+r*2.2)*.33,e.position.z=xb(t*.45+r*1.7)*.2})}},{id:`s_butterbeer`,name:`Butterbeer`,cat:`curious`,kind:`small`,size:[.8,.6,.45],count:2,build(e){pv(e,`#a9773a`,-.22,0,.02,`#e8b04a`),I(e,.1,-.22,.23,.02,`#fff6e0`,{s:[1,.45,1],rough:1}),[.12,.3].forEach((t,n)=>{F(e,.075,.075,.28,t,0,-.05+n*.1,`#8a5528`,{rough:.15}),F(e,.03,.07,.12,t,.28,-.05+n*.1,`#8a5528`,{rough:.15}),F(e,.035,.035,.1,t,.39,-.05+n*.1,`#c9a878`)})}},{...ey,id:`s_sirius`,name:`Sirius / Padfoot`,size:[1.5,2.6,2.25],act:[`Turn into Padfoot`,`Turn back`],wave:!1,build(e,t){W(t.hu=z(e),t,{s:1.2,hair:`#2f2830`,style:`long`,beard:.05,robe:`#5a3048`,front:`#c9bfae`}),[-1,1].forEach(e=>P(t.body,.05,.7,.03,e*.17,.32,.31,`#7a4560`,{r:.01,rot:[-.18,0,0]})),t.dg=z(e),t.q={seed:t.seed},l8(`d_fang`).build(t.dg,t.q);let n={"7b7d86":`#2f2b33`,"9c9da5":`#45404a`};t.dg.traverse(e=>{if(!e.isMesh)return;let t=n[e.material.color.getHexString()];t&&(e.material=iv(t,{rough:1}))});for(let e=0;e<10;e++)R(t.q.b,.07,.12,xb(e*2.4)*.2,1.24+e%3*.04,.35-e*.1,`#2f2b33`,{rough:1,rot:[-.8,0,xb(e*2.4)*.5]});t.pf=Array.from({length:10},()=>I(e,.1,0,.8,0,`#8a7f96`,{opacity:.5,shadow:!1})),t.dg.scale.setScalar(.001)},tick(e,t,n){let r=uv(1-n*2),i=uv(n*2-1);e.hu.visible=r>.01,e.dg.visible=i>.01,e.hu.scale.setScalar(r+.001),e.dg.scale.setScalar(i*.88+.001),l8(`d_fang`).tick(e.q,t,i),e.head.rotation.y=J(t*.6+e.seed)*.2,e.head.rotation.z=J(t*.9)*.05;let a=J(n*bb);e.pf.forEach((e,t)=>{let n=t*2.4;e.visible=a>.05,e.position.set(xb(n)*.5*(.4+a),.5+t%5*.3,J(n)*.5*(.4+a)),e.scale.setScalar(.32*a+.001)})}},{...l8(`d_buckbeak`),id:`s_buckbeak`,name:`Buckbeak, in hiding`,cat:`people`},{id:`s_kreacher`,name:`Kreacher`,cat:`people`,kind:`floor`,size:[1.25,1.6,1.1],alive:!0,act:[`Mutter insults`,`"Yes, Master"`],build(e,t){let n=`#b9a88f`;W(e,t,{s:.68,skin:n,hair:`none`,brow:`#8a7a66`,stern:!0,robe:`#bdb092`,sleeve:n}),f8(t.head,n),[-1,1].forEach(e=>I(t.head,.08,e*.44,.13,.05,`#efece2`,{rough:1})),u8(t.body,.07,.03,0,.72,.33,Eb,c8)},tick(e,t,n){e.body.rotation.x=.13+n*.12,e.head.rotation.x=.1+n*Sb(J(t*7))*.12,e.head.rotation.y=J(t*(.5+n*1.5)+e.seed)*.35,[e.armL,e.armR].forEach((e,r)=>{e.rotation.x=-.45-n*(.9+J(t*9+r*bb)*.3)})}},p8(`s_harry`,`Harry`,{...Tv.harry,robe:`#6d2f38`,front:`#8f8a88`,tie:null}),p8(`s_ron`,`Ron`,{...Tv.ron,robe:`#7a5230`,front:`#c98a4a`,tie:null}),p8(`s_hermione`,`Hermione`,{...Tv.hermione,robe:`#5a6f9a`,front:`#d9a4b4`,tie:null}),p8(`s_fred`,`Fred`,{hair:o8,style:`fringe`,freckles:!0,robe:`#5a3f7a`,front:`#d9a441`},{more:(e,t)=>Cv(t.armL)}),p8(`s_george`,`George`,{hair:o8,style:`fringe`,freckles:!0,robe:`#3f6b6a`,front:`#d9a441`},{more:(e,t)=>Cv(t.armL)}),p8(`s_molly`,`Molly Weasley`,{s:1.08,wide:1.2,hair:o8,style:`curls`,robe:`#8a5a6a`,front:`#c9a0a0`,apron:`#efe3c4`},{size:[1.5,2.5,1.5]}),p8(`s_lupin`,`Remus Lupin`,{s:1.18,hair:`#a08a6c`,style:`fringe`,robe:`#7a6a52`,front:`#b5a888`,tie:[`#5a4a3a`,`#8a7458`]},{size:[1.5,2.6,1.5],more:(e,t)=>{[[.1,.4],[.02,.36]].forEach(([e,n])=>R(t.head,.008,.22,.2,e-.1,.375,`#c98a78`,{rot:[0,0,n+.4]})),P(t.body,.14,.13,.02,-.2,.35,.34,`#a08a5c`,{r:.006,rot:[-.24,0,.1]})}}),{...Ev,id:`s_tonks`,name:`Tonks`,size:[1.25,2.5,1.25],act:[`Change hair`,`Back to pink`],wave:!1,build(e,t){W(e,t,{s:1.06,hair:`#ec5fa5`,style:`messy`,robe:`#4a3f5c`,front:`#8a6ab0`}),Cv(t.armL);let n=F(e,.01,.01,.01,0,.3,0,`#ec5fa5`,{own:!0,rough:1}).material,r=n.color.getHexString();t.head.children.forEach(e=>{e.isMesh&&e.material.color.getHexString()===r&&(e.material=n)}),t.m=n,t.c=[`#ec5fa5`,`#8f5fd0`,`#4aa0e0`,`#5fc070`,`#f0c040`,`#e8703a`].map(e=>iv(e).color)},tick(e,t,n){let r=t*.7%6,i=r|0;e.m.color.copy(e.c[i]).lerp(e.c[(i+1)%6],uv((r-i)*2-.5)).lerp(e.c[0],1-n),e.head.rotation.y=J(t*.7+e.seed)*.25,e.head.rotation.z=n*J(t*4)*.12,e.armR.rotation.z=.36+n*1.2}},{...ey,id:`s_moody`,name:`Mad-Eye Moody`,size:[1.5,2.7,1.5],act:[`Constant vigilance!`,`At ease`],build(e,t){W(e,t,{s:1.22,hair:`#a5988a`,style:`curls`,stern:!0,robe:`#5f4a38`,front:`#8a7458`,wide:1.1}),t.e=z(t.head,.15,.02,.4),u8(t.e,.13,.05,0,0,0,Eb,c8),I(t.e,.1,0,0,.02,`#ffffff`,{rough:.1}),t.i=z(t.e,0,0,.02),I(t.i,.05,0,0,.075,`#3a8ae0`,{rough:.1}),I(t.i,.024,0,0,.115,i8),P(t.head,.9,.03,.02,0,.1,.4,i8,{r:.008,s:void 0}).scale.x*=.75,R(t.head,.009,.25,-.2,-.1,.38,`#b5705f`,{rot:[0,0,.7]}),R(e,.035,1.35,-.6,.72,.34,`#6b4a30`),I(e,.075,-.6,1.45,.34,`#6b4a30`)},tick(e,t,n){e.i.rotation.y=J(t*(1.7+n*7))*.9,e.i.rotation.x=xb(t*(1.3+n*9))*.7,e.head.rotation.y=J(t*.5+e.seed)*.2+n*J(t*5)*.25,e.body.scale.y=1+n*Sb(J(t*5))*.03,e.armR.rotation.z=.36+n*1.5}},{id:`s_bike`,name:`Sirius's flying motorbike`,cat:`people`,kind:`floor`,size:[2.5,1.75,1.25],act:[`Kick-start`,`Switch off`],light:{y:1.2,z:.6,color:`#ffe6a8`,power:5},build(e,t){let n=t.n=z(e),r=`#2f2f38`;t.w=[-.82,.82].map(e=>{let t=z(n,e,.42,0);return L(t,.33,.085,0,0,0,r,{rough:.9}),L(t,.24,.02,0,0,0,Tb,s8),cv(4,e=>R(t,.012,.46,0,0,0,Tb,{...s8,rot:[0,0,e/2]})),I(t,.07,0,0,0,Tb,{...s8,s:[1,1,1.6]}),t}),R(n,.05,1.1,0,.5,0,r,{rot:[0,0,bb/2]}),P(n,.5,.36,.34,.02,.36,0,`#8a9096`,{...s8,r:.07}),[0,1,2].forEach(e=>P(n,.52,.025,.38,.02,.44+e*.09,0,r8,{r:.01})),I(n,.25,.2,.95,0,`#8c2430`,{s:[1.4,.75,.8],rough:.2}),P(n,.72,.13,.36,-.42,.86,0,`#4a3028`,{r:.06,rough:.7}),R(n,.045,.75,.68,.8,.12,Tb,{...s8,rot:[0,0,.35]}),R(n,.045,.75,.68,.8,-.12,Tb,{...s8,rot:[0,0,.35]}),R(n,.035,.9,.5,1.25,0,Tb,{...s8,rot:[bb/2,0,0]}),[-1,1].forEach(e=>{R(n,.05,.14,.44,1.25,e*.47,r,{rot:[bb/2,0,0]}),R(n,.055,.8,-.55,.32,e*.22,Tb,{...s8,rot:[0,0,bb/2]})}),t.l=I(n,.15,.72,1.08,0,`#fff0c0`,{own:!0,glow:.3,s:[.8,1,1]}),L(n,.15,.025,.7,1.08,0,Tb,{...s8,rot:[0,bb/2,0]}),t.s=[0,1,2,3].map(()=>I(e,.1,-1,.4,0,`#cfcad4`,{opacity:.45,shadow:!1}))},tick(e,t,n){e.n.position.y=n*(.22+J(t*2)*.05)+n*J(t*40)*.006,e.n.rotation.z=n*.07,e.w.forEach(e=>{e.rotation.z=-t*9*n}),e.l.material.emissiveIntensity=.15+n*.85,e.s.forEach((e,r)=>{let i=(t*.9+r/4)%1;e.visible=n>.2,e.position.set(-.95-i*.4*n,.42+i*.25,.2),e.scale.setScalar(.001+.13*J(i*bb)*n)})}},{id:`s_tapestry`,name:`Black family tapestry`,cat:`walls`,kind:`wall`,size:[4,2.75,.25],act:[`Blast Sirius off`,`Mend it`],build(e,t){R(e,.045,3.8,0,2.66,0,Tb,{...s8,rot:[0,0,bb/2]}),P(e,3.8,2.5,.03,0,.12,-.08,`#7f8a5c`,{r:.01,rough:1}),P(e,3.6,2.3,.032,0,.22,-.078,`#98a06c`,{r:.01,rough:1});for(let t=0;t<19;t++)R(e,.022,.1,-1.8+t*.2,.08,-.08,Eb,{rough:.9});U(e,`THE NOBLE AND MOST ANCIENT HOUSE OF BLACK`,3.3,.2,0,2.36,-.055,{ink:`#f0dc9a`});let n=(t,n,r,i,a)=>R(e,a,Math.hypot(r-t,i-n),(t+r)/2,(n+i)/2,-.055,`#5a5236`,{rough:1,s:[1,1,.3],rot:[0,0,-Math.atan2(r-t,i-n)]});n(0,.25,0,1.85,.06);let r=[[0,2],[-.65,1.7],[.65,1.7],[-1.35,1.45],[1.35,1.45],[-.5,1.05],[.5,1.05],[-1.2,.72],[1.2,.72],[-1.6,.98],[1.6,.98]];r.slice(1).forEach(([e,t])=>n(0,t-.32,e,t,.028)),r.forEach(([n,r],i)=>{if(u8(e,.19,.02,n,r,-.045,i%2?`#c9b880`:`#d6c690`),i===4||i===7){u8(e,.16,.02,n,r,-.035,`#2f2620`,{rough:1}),L(e,.165,.02,n,r,-.03,`#6b4a2a`,{rough:1});return}let a=z(e,n,r-.01,-.03);a.scale.set(.3,.3,.04),Sv(a,0,0,0,{hair:[`#2f2830`,`#d9cba0`,`#4a3a38`][i%3],style:i%2?`long`:`slick`,stern:!0}),i===6&&(t.n=a)});let[i,a]=r[6];t.b=z(e,i,a,-.015),u8(t.b,.19,.02,0,0,0,`#241c18`,{rough:1}),t.e=L(t.b,.19,.022,0,0,.005,`#ff8a2e`,{own:!0,unlit:!0,glow:1}),t.sm=[0,1,2,3].map(()=>I(e,.06,i,a,0,`#8f8a88`,{opacity:.45,shadow:!1})),U(e,`SIRIUS`,.4,.09,i,a-.26,-.05,{ink:i8})},tick(e,t,n){e.b.scale.setScalar(n+.001),e.n.visible=n<.8,e.e.material.emissiveIntensity=.55+J(t*7)*.3,e.sm.forEach((e,r)=>{let i=(t*.4+r/4)%1;e.visible=n>.2,e.position.set(.5+J(t+r*2)*.05,1.1+i*.6,.02),e.scale.setScalar(.001+.09*J(i*bb)*n)})}},{id:`s_walburga`,name:`Mrs Black's portrait`,cat:`walls`,kind:`wall`,size:[1.75,2.5,.4],shriek:!0,act:[`Wake her up`,`Pull the curtains`],build(e,t){P(e,1.5,2.2,.1,0,.05,-.14,Eb,{...c8,r:.05}),P(e,1.24,1.92,.03,0,.19,-.09,`#3f4a42`,{r:.01});let n=t.n=z(e,0,.2,-.07);n.scale.z=.16,I(n,.55,0,0,0,`#26262e`,{half:!0,s:[1,1.05,1]}),L(n,.2,.05,0,.55,.2,Tb,{...s8,rot:[bb/2,0,0]});let r=t.h=Sv(n,0,.98,.2,{skin:`#d9c9a8`,hair:`#6a6468`,style:`bun`,stern:!0});F(r,.42,.45,.16,0,.22,-.04,`#26262e`),t.m=I(r,.1,0,-.2,.36,`#5a1f24`,{s:[1,1.2,.5]}),[-1,1].forEach(e=>I(r,.08,e*.15,.02,.36,`#ffffff`,{s:[1,1.1,.4]})),t.py=[-1,1].map(e=>I(r,.032,e*.15,.02,.4,i8)),R(e,.035,1.6,0,2.38,.05,Tb,{...s8,rot:[0,0,bb/2]}),t.c=[-1,1].map(t=>{let n=z(e,t*.82,0,.06);for(let e=0;e<6;e++)R(n,.08,2.1,-t*(.07+e*.136),1.2,0,e%2?`#4a3a5c`:`#5a4870`,{rough:1,s:[1,1,.8]});return n})},tick(e,t,n){e.c.forEach((e,r)=>{e.scale.x=1-n*.76,e.rotation.z=n*J(t*9+r)*.012}),e.m.scale.y=.03+n*(.09+Sb(J(t*11))*.07),e.h.rotation.z=n*J(t*13)*.12,e.h.position.y=.98+n*Sb(J(t*8))*.05,e.py.forEach((e,n)=>{e.position.x=(n?.15:-.15)+J(t*3)*.025})}},{id:`s_curtains`,name:`Doxy-infested curtains`,cat:`walls`,kind:`wall`,size:[2,3.25,.5],act:[`Spray the Doxycide`,`Leave them be`],build(e,t){P(e,1.3,2.5,.06,0,.35,-.2,Cb,{r:.02}),P(e,1.1,2.3,.03,0,.45,-.165,`#7f9ab5`,{r:.01,glow:.2}),P(e,.05,2.3,.04,0,.45,-.14,Cb,{r:.01}),[1.2,1.95].forEach(t=>P(e,1.1,.05,.04,0,t,-.14,Cb,{r:.01})),R(e,.045,1.8,0,3.1,0,Tb,{...s8,rot:[0,0,bb/2]}),t.c=[-1,1].map(t=>{let n=z(e,t*.94,3.05,0);for(let e=0;e<5;e++)R(n,.085,2.75,-t*(.08+e*.125),-1.5,0,e%2?`#5f6f45`:`#6f8050`,{rough:1});return L(n,.3,.035,-t*.33,-1.85,0,Eb,{rot:[bb/2,0,0],s:[1,.35,1]}),n}),t.d=Array.from({length:7},(t,n)=>{let r=z(e);return I(r,.065,0,0,0,i8,{s:[.8,1.2,.8],rough:1}),I(r,.045,0,.1,.01,`#3a3048`),[-1,1].forEach(e=>{I(r,.012,e*.018,.11,.045,`#ff6a5a`,{glow:.6}),I(r,.075,e*.08,.05,-.03,`#9fd8c8`,{s:[1,.45,.2],rot:[0,0,e*.5],opacity:.8})}),r})},tick(e,t,n){e.c.forEach((e,r)=>{e.rotation.z=(r?1:-1)*n*Sb(J(t*9))*.03}),e.d.forEach((e,r)=>{let i=t*(1.6+r*.13)+r*.9,a=(r%2?1:-1)*.6,o=.6+r*.33;e.position.set(a*(1-n)+n*xb(i)*.75,o+n*J(i*1.7)*.25,.08+n*(.15+Sb(J(i))*.35)),e.rotation.z=J(t*20+r)*.25*n})}},{id:`s_elves`,name:`House-elf plaques`,cat:`walls`,kind:`wall`,size:[1.85,1.1,.6],act:[`Christmas hats!`,`Hats off`],build(e,t){t.h=[],[-.58,0,.58].forEach((n,r)=>{P(e,.52,.72,.08,n,.06,-.25,wb,{r:.04}),P(e,.3,.09,.03,n,.1,-.2,Tb,{...s8,r:.01});let i=z(e,n,.52,-.06);i.scale.setScalar(.42);let a=[`#a8987f`,`#9c9a86`,`#b3a08c`][r];I(i,.4,0,0,0,a,{rough:1}),f8(i,a);let o=z(i,0,.27,0);F(o,.06,.36,.55,0,0,0,B.red,{rough:1,rot:[0,0,-.15]}),L(o,.35,.075,0,.02,0,B.white,{rough:1,rot:[bb/2,0,0]}),I(o,.1,.08,.58,0,B.white,{rough:1}),t.h.push(o)})},tick(e,t,n){e.h.forEach((e,r)=>{e.visible=n>.03,e.scale.setScalar(n+.001),e.rotation.z=n*J(t*2+r)*.08})}},{id:`s_photo`,name:`The original Order`,cat:`walls`,kind:`wall`,size:[2,1.4,.2],build(e,t){P(e,2,1.4,.1,0,0,-.05,Cb,{r:.03}),P(e,1.75,1.15,.02,0,.125,.005,`#b5a688`,{r:.005}),U(e,`ORDER OF THE PHOENIX`,1.4,.13,0,.21,.02,{ink:`#4a3a2c`}),t.h=[[`#2a2327`,`messy`,1],[`#8c3f2a`,`long`],[`#2f2830`,`long`],[`#a08a6c`,`fringe`],[`#c9b080`,`slick`]].map(([t,n,r],i)=>{let a=z(e,-.66+i*.33,.68+i%2*.2,.02+(i%2?0:.015));return a.scale.set(.42,.42,.05),I(a,.4,0,-.85,0,[`#5a4a42`,`#6a5a4a`,`#4a3f3a`,`#7a6a52`,`#5f5648`][i],{half:!0,s:[1,1.2,1]}),Sv(a,0,0,.1,{hair:t,style:n,skin:`#e0c29a`,...r&&{glasses:i8}})})},tick(e,t){e.h.forEach((e,n)=>{e.rotation.z=J(t*1.3+n*1.7)*.12,e.position.y=Sb(J(t*.9+n))*.06})}},{id:`s_banner`,name:`Sirius's Gryffindor banner`,cat:`walls`,kind:`wall`,size:[1.5,2,.2],build(e,t){R(e,.035,1.35,0,1.93,0,Eb,{...c8,rot:[0,0,bb/2]});let n=t.n=z(e,0,1.9,0);P(n,1.25,1.65,.03,0,-1.65,-.04,vv.gryffindor[0],{r:.01,rough:1}),[-1,1].forEach(e=>P(n,.1,1.65,.034,e*.5,-1.65,-.04,vv.gryffindor[1],{r:.01,rough:1})),cv(10,e=>I(n,.13,xb(e)*.25,-.75+J(e)*.25,-.02,`#e8b84a`,{s:[1,1,.3],rough:1})),I(n,.23,0,-.75,0,`#f3cf7a`,{s:[1,1,.3]}),[-1,1].forEach(e=>I(n,.03,e*.08,-.7,.07,i8,{s:[1,1,.5]})),I(n,.05,0,-.8,.07,`#7a3b1c`,{s:[1.2,.8,.5]}),U(n,`PERMANENT
STICKING CHARM`,.85,.24,0,-1.4,-.02,{ink:`#f0d58c`})},tick(e,t){e.n.rotation.x=-.01+J(t*1.2)*.008}},{id:`s_crest`,name:`Black family crest`,cat:`walls`,kind:`wall`,size:[1.5,1.75,.25],build(e){[[.72,Tb,-.08],[.63,`#26262e`,-.04]].forEach(([t,n,r])=>{P(e,t*2,+t,.07,0,1.62-t-(.72-t),r,n,{...n===Tb?s8:{rough:.5},r:.03}),P(e,t*1.414,t*1.414,.07,0,1.62-t-(.72-t)-t*.707,r,n,{...n===Tb?s8:{rough:.5},r:.03,rot:[0,0,bb/4]})}),[-1,1].forEach(t=>[0,1].forEach(n=>I(e,.075,t*.3,1.38-n*.05,.01,Tb,{...s8,s:[1,1,.3]}))),[-1,1].forEach(t=>P(e,.62,.11,.03,t*.22,.93,0,Tb,{...s8,r:.01,rot:[0,0,-t*.7]})),R(e,.022,.4,0,.52,.01,Tb,s8),R(e,.022,.13,0,.62,.015,Tb,{...s8,rot:[0,0,bb/2]})}},{id:`s_lamp`,name:`Serpent gas lamp`,cat:`walls`,kind:`wall`,size:[.6,1.1,.6],count:4,on:!0,act:[`Light`,`Turn down`],light:{y:.8,z:.4,color:`#ffd08a`,power:7},build(e,t){P(e,.2,.75,.05,0,.05,-.26,Tb,{...s8,r:.02});for(let t=0;t<12;t++){let n=t/11;I(e,.035,J(n*bb*2)*.06,.15+J(n*bb*.5)*.26,-.24+n*.27,Tb,s8)}F(e,.13,.08,.07,0,.42,.04,Tb,s8),F(e,.17,.12,.42,0,.5,.04,`#e6f2e6`,{opacity:.35,rough:.05}),t.f=dv(e,0,.68,.04,.06),L(e,.17,.018,0,.92,.04,Tb,{...s8,rot:[bb/2,0,0]})},tick(e,t,n){e.f.visible=n>.1,fv(e.f,.06*n,t,e.seed)}}],h8=[[`s_rug`,.5,-.6,0],[`s_door`,-3.58,0,0,`wall`],[`s_fire`,-1.2,-4.45,0],[[`s_silver`,-.6,0,0],[`s_mirror`,.6,0,0]],[`s_wardrobe`,1.35,-4.45,0],[`s_clock`,2.95,-4.55,0],[`s_buckbeak`,3.8,-2.4,0],[`s_umbrella`,-4.4,-3.5,1],[`s_table`,.5,-.6,0],[[`s_plans`,0,.2,0],[`s_butterbeer`,-1.2,.3,0],[`s_goblet`,1,.35,0],[`s_ears`,1.2,-.4,0],[`s_butterbeer`,-.5,-.45,0]],[`s_chair`,-.4,-1.95,0],[`s_chair`,1.3,-1.95,0],[`s_chair`,-1.95,-.6,1],[`s_sofa`,-4.35,-1.3,1],[`s_piano`,-4.43,1.35,1],[[`s_locket`,.6,-.27,0]],[`s_cabinet`,-4.53,3.6,1],[`s_sirius`,-2.8,3.3,0],[`s_lupin`,-1.3,1.35,0],[`s_molly`,.25,1.35,0],[`s_tonks`,1.7,1.35,0],[`s_moody`,3.15,1.35,0],[`s_harry`,-2.9,1.35,0],[`s_ron`,-1.4,3.5,0],[`s_hermione`,-.1,3.5,0],[`s_fred`,1.2,3.5,0],[`s_kreacher`,4.3,0,0],[`s_bike`,3.3,4.2,0],[`s_george`,2.55,2.85,0],[`s_elves`,-3.6,3.8,0,`wall`],[`s_crest`,-1.2,4.6,0,`wall`],[`s_tapestry`,2.7,4.2,0,`wall`],[`s_lamp`,-2.35,3.75,0,`wall`],[`s_lamp`,.2,3.7,0,`wall`],[`s_walburga`,-3.9,2.3,1,`wall`],[`s_curtains`,-1.4,2,1,`wall`],[`s_photo`,1.4,3.5,1,`wall`],[`s_banner`,3.6,4,1,`wall`],[`s_lamp`,-2.7,3.2,1,`wall`],[`s_lamp`,0,3.4,1,`wall`]],g8={id:`grimmauld`,name:`12 Grimmauld Place`,height:7.25,day:`#b3b8ac`,night:`#1a1d22`,done:`The house of Black is full again. Kreacher is appalled.`,cats:[[`house`,`The house`],[`curious`,`Dark & curious`],[`people`,`Residents & guests`],[`walls`,`On the wall`]],catalog:[...m8.filter(e=>e.door),...m8.filter(e=>!e.door)],example:h8},{PI:_8,sin:Y,cos:v8,abs:y8}=Math,b8=`#8a5f3a`,x8=`#6b4729`,S8=`#c09462`,C8=`#e0a93a`,w8=`#2b2430`,T8=`#46424c`,E8=`#f4ead2`,ex=`#b5382f`,tx={metal:.6,rough:.28},nx={rough:1},rx=[`#4a3225`,`#d8692d`,`#2a2327`,`#e3c477`,`#8a5a35`,`#6b4a2c`,`#b98d5a`],ix=[`#f3c9a2`,`#e0aa7c`,`#8a5a3c`,`#f3c9a2`,`#c48a60`],ax=(e,t=.19)=>{let n=z(e);return I(n,t,0,0,0,ex,{rough:.7}),[0,_8/2].forEach(e=>L(n,t*.98,t*.07,0,0,0,`#7d231d`,{rot:[0,e,0]})),n};function ox(e,t=1){let n=z(e);return n.scale.setScalar(t),I(n,.1,0,0,0,`#f0bf45`,{...tx,glow:.25}),L(n,.1,.008,0,0,0,`#b07a20`,{rot:[_8/2,0,0]}),n.userData.w=[-1,1].map(e=>{let t=z(n,e*.08,.03,0);return[0,1,2].forEach(n=>R(t,.022,.26-n*.06,e*(.15-n*.02),.05-n*.035,0,`#fdf3cf`,{rot:[0,0,-e*(1.15+n*.2)],s:[1,1,.3]})),t}),n}var sx=(e,t)=>e.userData.w.forEach((e,n)=>{e.rotation.z=(n?1:-1)*Y(t*34)*.6});function cx(e,t=1.9,n=x8){R(e,.032,t,0,0,.05,n,{rot:[_8/2,0,0],rough:.4}),F(e,.045,.15,.34,0,0,0,S8,{rough:1,rot:[_8/2,0,0]}).position.set(0,0,-t/2+.05),L(e,.055,.02,0,0,-t/2+.24,C8,tx)}function lx(e,t,n,r,i=1,a=0){let[o,s]=vv[n],c=t.m=z(t.n=z(e,0,a,0),0,.5,0);c.rotation.y=i*_8/2,t.dir=i,t.y0=a,cx(c);let l=z(c,0,-.28,-.3);l.rotation.x=.5,W(l,t,{s:.82,robe:o,front:s,gloves:`#8a5f3a`,...r}),t.arms=[t.armL,t.armR],t.arms.forEach((e,t)=>e.rotation.set(-1.2,0,(t?-1:1)*.18)),[-1,1].forEach(e=>P(t.body,.03,.62,.03,e*.2,.32,.27,s,{r:.01,rot:[-.22,0,0]})),t.cape=[-.13,.13].map(e=>{let n=z(t.body,e,1.02,-.17);return P(n,.25,.72,.03,0,-.72,0,o,{r:.012,...nx}),n})}function ux(e,t,n){let r=t+e.seed*1.7;e.n.position.y=e.y0+.08+Y(r*1.6)*.06,e.m.rotation.x=0,e.n.rotation.x=Y(r*1.1)*.05,e.n.rotation.z=e.dir*(Y(r*.9)*.05),e.head.rotation.x=-.42,e.head.rotation.y=-e.dir*(.55+Y(r*.7)*.25),e.cape.forEach((r,i)=>{r.rotation.x=.55+Y(t*8+i*1.3+e.seed)*.13+n*.25})}var dx=(e,t,n,r,i,a,o,s)=>({id:e,name:t,cat:`players`,kind:`wall`,size:[2.25,2.1,1.25],alive:!0,act:i,build(e,t){lx(e,t,n,r,a),s?.(t,e)},tick(e,t,n){ux(e,t,n),o(e,t,n)}}),fx=e=>{let t=z(e.armR,0,-.6,.04);F(t,.075,.03,.55,0,0,0,S8),t.rotation.x=1.9},px=(e,t,n)=>{e.armR.rotation.x=-1.2-n*(.7+Y(t*6)*.9),e.armR.rotation.z=-.18+n*.7,e.n.rotation.x+=n*Y(t*6)*.18};function mx(e,t,n,r,i,a,o){let s=z(e,t,n,r);return F(s,.08,.15,.3,0,0,0,i%3?`#35323c`:a,nx),L(s,.09,.04,0,.3,0,i%2?a:o,{rot:[_8/2,0,0],...nx}),I(s,.14,0,.46,.01,ix[i%5]),I(s,.15,0,.49,-.03,rx[i*3%7],nx),[-1,1].forEach(e=>I(s,.017,e*.05,.46,.145,w8)),s}function hx(e,t,n,r){[-1,1].forEach(n=>[-.78,.78].forEach(r=>P(e,.12,3.3,.12,n*(t/2-.1),0,r,b8,{r:.02}))),P(e,t-.18,2.35,1.5,0,.1,0,n,{r:.03,...nx});let i=Math.round((t-.2)/.34),a=(t-.2)/i;for(let n=0;n<i;n++)n%2&&P(e,a,2.35,.03,-t/2+.1+a*(n+.5),.1,.76,r,{r:.01,...nx});for(let n=0;n<4;n++)n%2&&[-1,1].forEach(i=>P(e,.03,2.35,.36,i*(t/2-.085),.1,-.56+n*.37,r,{r:.01,...nx}));[.08,1.25].forEach(n=>P(e,t-.02,.09,1.7,0,n,0,b8,{r:.02})),P(e,t,.14,1.72,0,2.42,0,x8,{r:.03}),[[2.56,.3,.5],[2.56,.62,0],[2.56,.94,-.52]].forEach(([n,r,i])=>P(e,t-.12,r-.2,.5,0,n,i,b8,{r:.015})),P(e,t,.42,.08,0,2.5,.8,n,{r:.02,...nx}),P(e,t+0,.07,.12,0,2.9,.8,r,{r:.02}),[-1,1].forEach(n=>P(e,.08,.75,1.6,n*(t/2-.05),2.5,-.02,x8,{r:.02})),P(e,t,1.35,.08,0,2.5,-.8,n,{r:.02,...nx})}var gx=(e,t,n,r,i,a,o=1)=>{F(e,.022,.022,o,t,n,r,C8,tx);let s=z(e,t,n+o-.02,r);return sv(s,[[0,0],[.42,-.13],[0,-.28]],0,0,0,i,nx),sv(s,[[0,-.09],[.28,-.135],[0,-.19]],0,0,.006,a,nx),s},_x={gryffindor:`G`,slytherin:`S`,ravenclaw:`R`,hufflepuff:`H`},vx=(e,t,n)=>({id:`q_${e}`,name:t,cat:`stands`,kind:`floor`,hugsWall:!0,size:[2.25,4.75,1.75],act:[n,`Sit down`],build(t,n){let[r,i]=vv[e];hx(t,2.25,r,i),P(t,.74,.8,.04,0,1.38,.79,i,{r:.05,...nx}),P(t,.64,.7,.045,0,1.43,.79,r,{r:.04,...nx}),U(t,_x[e],.5,.55,0,1.79,.82,{ink:i}),n.f=[],[[.5,2.66],[0,2.98],[-.52,3.3]].forEach(([a,o],s)=>{for(let c=0;c<5;c++){let l=-.8+c*.4+s%2*.06-.03;n.f.push([mx(t,l,o,a,c*2+s*5+e.length,r,i),o])}}),n.p=[-1,1].map(e=>gx(t,e*.98,3.8,-.78,e>0?r:i,e>0?i:r,.9)),n.p[1].scale.x=-1,n.s=[-.4,.45].map((e,n)=>{let a=z(t,e,3.2+n*.32,.3-n*.5);return P(a,.62,.11,.025,0,.36,0,n?i:r,{r:.01,...nx}),a})},tick(e,t,n){e.f.forEach(([e,r],i)=>{let a=t*(5+i%4*.7)+i*1.9;e.position.y=r+y8(Y(a*.5))*.015+n*y8(Y(a))*.17,e.rotation.z=Y(t*.8+i)*.05+n*Y(a)*.12}),e.p.forEach((e,n)=>{e.rotation.y=Y(t*3+n*2)*.25}),e.s.forEach((e,r)=>{e.visible=n>.1,e.scale.x=n+.001,e.position.y=3.2+r*.32+n*y8(Y(t*4+r))*.15,e.rotation.z=n*Y(t*4+r*2)*.12})}}),yx={id:`quidditch`,name:`Quidditch pitch`,height:9,day:`#cfe6ea`,night:`#141d33`,done:`Everyone is in position. Mount your brooms!`,cats:[[`stands`,`Tribunes`],[`pitch`,`Pitch & kit`],[`players`,`Players`],[`crowd`,`Everyone else`]],catalog:[vx(`gryffindor`,`Gryffindor tribune`,`Go, Gryffindor!`),vx(`slytherin`,`Slytherin tribune`,`Go, Slytherin!`),vx(`ravenclaw`,`Ravenclaw tribune`,`Go, Ravenclaw!`),vx(`hufflepuff`,`Hufflepuff tribune`,`Go, Hufflepuff!`),{id:`q_teachers`,name:`Teachers' tribune`,cat:`stands`,kind:`floor`,hugsWall:!0,size:[2.25,4.75,1.75],act:[`Set fire to Snape`,`Put him out`],build(e,t){hx(e,2.25,`#5b4a86`,C8),t.q=[],[[-.62,{robe:`#2f6446`,front:`#3f7a58`,hair:`#5a5456`,style:`bun`,glasses:w8,stern:!0}],[0,{robe:`#8a86b8`,front:`#b9b4cf`,hair:`#eceae4`,style:`long`,beard:.45,glasses:C8,halfMoon:!0,hat:`#8a86b8`}],[.64,{robe:`#26242c`,front:`#33303a`,hair:`#1f1c22`,style:`long`,stern:!0,skin:`#ecd5b4`}]].forEach(([n,r],i)=>{let a={seed:i};W(z(e,n,2.72+(i===1?.12:0),i===1?-.3:.12),a,{s:.56,...r}),t.q.push(a)}),t.f=[-.1,.03,.14].map((t,n)=>dv(e,.66+t,2.95,.42+n%2*.05,.08,n%2?`#8ac4ff`:`#4f8fe8`))},tick(e,t,n){e.q.forEach((e,r)=>{e.head.rotation.y=Y(t*.6+r*2)*.3,e.armR.rotation.z=.36+(r<2?n*(1.8+Y(t*7+r)*.3):n*(1.2+Y(t*16)*.5))}),e.q[2].b.rotation.z=n*Y(t*15)*.09,e.f.forEach((e,r)=>{e.visible=n>.05,e.scale.x=e.scale.z=.08*n+.001,fv(e,.1*n+.001,t,r)})}},{id:`q_commentary`,name:`Commentary box`,cat:`stands`,kind:`floor`,hugsWall:!0,size:[2.25,4.75,1.75],act:[`It's a goal!`,`Jordan!`],build(e,t){hx(e,2.25,`#a02c2c`,E8),U(e,`COMMENTARY`,1.7,.26,0,2.71,.85,{ink:`#ffe7a0`});let n=t.q={};W(z(e,-.25,2.72,.05),n,{s:.66,skin:`#8a5a3c`,hair:`#1f1a1c`,style:`messy`,front:`#8f8a88`,tie:vv.gryffindor}),n.armL.rotation.set(-1.9,0,.5);let r=z(e,-.25,3.58,.45);r.rotation.x=1.35,F(r,.17,.05,.36,0,0,0,C8,tx);let i=t.c={};W(z(e,.62,2.72,-.1),i,{s:.58,robe:`#2f6446`,front:`#3f7a58`,hair:`#5a5456`,style:`bun`,glasses:w8,stern:!0,hat:`#2f6446`}),t.w=[0,1,2].map(()=>L(e,.16,.015,-.25,3.6,.8,`#fff3c4`,{shadow:!1}))},tick(e,t,n){e.q.body.position.y=n*y8(Y(t*8))*.1,e.q.armR.rotation.z=.36+n*(2+Y(t*9)*.3),e.q.head.rotation.y=Y(t*1.3)*.35,e.c.head.rotation.y=-.3-n*.5+Y(t*.7)*.15,e.w.forEach((e,r)=>{let i=(t*1.1+r/3)%1;e.visible=n>.2&&i<.92,e.position.set(-.25,3.68+i*.12,.8+i*.45*n),e.scale.setScalar((.4+i*1.2)*n+.001)})}},{id:`q_score`,name:`Scoreboard`,cat:`stands`,kind:`floor`,hugsWall:!0,size:[2.25,4,.9],act:[`150 points!`,`Reset the score`],light:{y:2.6,z:.8,color:`#ffdf9a`,power:5},build(e,t){[-.85,.85].forEach(t=>{P(e,.14,3.7,.14,t,0,-.1,x8,{r:.02}),P(e,.1,1.5,.1,t,0,.12,x8,{r:.02,rot:[-.28,0,0]})}),P(e,2.25,1.9,.16,0,1.75,0,b8,{r:.04}),P(e,2.05,1.7,.04,0,1.85,.08,`#24352f`,{r:.01,rough:1}),U(e,`GRYFFINDOR`,.92,.17,-.51,3.32,.11,{ink:`#ffcf6a`}),U(e,`SLYTHERIN`,.92,.17,.51,3.32,.11,{ink:`#9fe0b4`}),P(e,.03,1.5,.02,0,1.95,.11,b8,{r:.005});let n={ink:`#fff6dc`};t.a=U(e,`20`,.85,.8,-.51,2.65,.11,n),t.b=U(e,`170`,.85,.8,-.51,2.65,.112,n),U(e,`60`,.85,.8,.51,2.65,.11,n),P(e,2.25,.14,.5,0,3.65,0,vv.gryffindor[0],{r:.05}),t.p=[-1,1].map(t=>I(e,.09,+t,3.86,0,C8,tx))},tick(e,t,n){e.a.visible=n<.5,e.b.visible=n>=.5,e.b.position.y=2.65+(n>.5?y8(Y(t*5))*.05:0)}},{id:`q_banner`,name:`Potter for President`,cat:`stands`,kind:`floor`,size:[2.75,2,.5],act:[`Make it flash`,`Enough`],build(e,t){[-1.15,1.15].forEach(t=>{F(e,.04,.04,1.9,t,0,0,x8),F(e,.2,.22,.07,t,0,0,x8),I(e,.065,t,1.92,0,C8,tx)}),t.b=P(e,2.24,.85,.04,0,.9,0,`#f3ead6`,{own:!0,r:.015,...nx}),t.c=[`#f3ead6`,`#ffd45e`,`#ff9a7a`,`#a8dcff`].map(e=>iv(e).color),U(e,`POTTER FOR PRESIDENT`,2.05,.3,0,1.5,.025,{ink:`#a02c2c`}),cv(8,t=>I(e,.055,v8(t)*.1,1.17+Y(t)*.1,.02,C8,{s:[1,1,.3]})),I(e,.095,0,1.17,.025,`#f3cf7a`,{s:[1,1,.3]}),[-.55,.55].forEach(t=>sv(e,[[-.05,.14],[.06,.03],[0,.03],[.05,-.13],[-.07,0],[0,0]],t,1.17,.026,C8))},tick(e,t,n){let r=t*2%3,i=r|0;e.b.material.color.copy(e.c[0]).lerp(e.c[1+i],n*Y((r-i)*_8))}},{id:`q_hoops`,name:`Goal hoops`,cat:`pitch`,kind:`floor`,size:[3.5,4.75,.6],count:2,act:[`Score!`,`Play on`],build(e,t){t.r=[[-1.3,2.9],[0,3.75],[1.3,2.9]].map(([t,n])=>(F(e,.24,.28,.14,t,0,0,C8,tx),F(e,.045,.06,n-.38,t,.1,0,C8,tx),I(e,.08,t,n-.32,0,C8,tx),L(e,.4,.055,t,n+.12,0,C8,{...tx,own:!0,glow:.05}))),t.q=ax(e,.17)},tick(e,t,n){let r=t*.7%1;e.q.visible=n>.1,e.q.scale.setScalar(n*Y(r*_8)+.001),e.q.position.set(0,3.55+Y(r*_8)*.35,(.5-r)*2.4*n),e.r.forEach((e,t)=>{e.material.emissiveIntensity=.05+(t===1?n*Math.max(0,Y(r*_8)-.6)*1.6:0)})}},{id:`q_circle`,name:`Centre circle`,cat:`pitch`,kind:`rug`,size:[3.5,.04,3.5],build(e){let t=`#f2f5e6`,n={...nx,shadow:!1};L(e,1.65,.045,0,.008,0,t,{...n,rot:[_8/2,0,0],s:[1,1,.4]}),F(e,.22,.22,.02,0,0,0,t,n),P(e,3.3,.018,.08,0,0,0,t,{...n,r:.004})}},{id:`q_trunk`,name:`Trunk of balls`,cat:`pitch`,kind:`floor`,size:[1.75,1.25,1.1],act:[`Release the Bludgers`,`Strap them down`],build(e,t){P(e,1.65,.55,.95,0,0,.05,x8,{r:.04}),P(e,1.5,.04,.8,0,.53,.05,`#8c2f33`,{r:.01,...nx}),[-.7,.7].forEach(t=>P(e,.1,.57,.98,t,0,.05,C8,{...tx,r:.02})),P(e,1.65,.62,.12,0,.55,-.45,b8,{r:.03,rot:[-.08,0,0]}),P(e,.5,.36,.03,0,.68,-.38,`#8c2f33`,{r:.02}),U(e,`H`,.3,.3,0,.86,-.355,{ink:`#f0c860`}),ax(e,.2).position.set(0,.68,.05),t.b=[-.48,.48].map(t=>{let n=z(e,t,.65,.05);return I(n,.16,0,0,0,`#3a3640`,{metal:.4,rough:.45}),n}),t.s=[-.48,.48].map(t=>P(e,.08,.03,.7,t,.8,.05,`#c9a56a`,{r:.01}))},tick(e,t,n){e.b.forEach((e,r)=>{let i=r?.48:-.48,a=t*5+r*2;e.position.set(i+n*Y(a*.8)*.3+(1-n)*Y(t*30+r)*.006,.65+n*(.55+Y(a)*.3),.05+n*v8(a*1.1)*.35)}),e.s.forEach((e,t)=>{e.rotation.z=(t?-1:1)*n*1.1,e.position.y=.815-n*.12})}},{id:`q_quaffle`,name:`Quaffle`,cat:`pitch`,kind:`small`,size:[.6,.6,.6],act:[`Bounce`,`Catch`],build(e,t){t.q=ax(e,.27)},tick(e,t,n){e.q.position.y=.28+n*y8(Y(t*4))*.8,e.q.rotation.z=t*n*2,e.q.rotation.y=.5}},{id:`q_bludger`,name:`Bludger`,cat:`pitch`,kind:`small`,size:[.65,.7,.65],count:2,act:[`Let it loose`,`Hold it down`],build(e,t){t.b=z(e),I(t.b,.23,0,0,0,`#3a3640`,{metal:.45,rough:.4}),[[.1,.1,.17],[-.12,-.02,.18],[.02,.19,.08]].forEach(([e,n,r])=>I(t.b,.045,e,n,r,`#55505c`,{metal:.4,s:[1,1,.6]}))},tick(e,t,n){let r=t+e.seed;e.b.position.set(Y(r*23)*.012+n*Y(r*5)*.4,.28+y8(Y(r*17))*.015+n*(.7+Y(r*7)*.5),n*v8(r*4)*.4),e.b.rotation.x=n*r*5}},{id:`q_snitch`,name:`Golden Snitch`,cat:`pitch`,kind:`small`,size:[.9,1.25,.9],alive:!0,act:[`Chase it`,`Let it rest`],light:{y:.9,z:.2,color:`#ffd76a`,power:2},build(e,t){t.s=ox(e,1.15),F(e,.12,.12,.008,0,.004,0,`#33502c`,{opacity:.35,shadow:!1})},tick(e,t,n){sx(e.s,t);let r=t*(1+n*3.2);e.s.position.set(Y(r*1.3)*(.05+n*.7),.8+Y(r*1.9)*(.06+n*.5),v8(r*1.1)*(.05+n*.7))}},{id:`q_rack`,name:`Broom rack`,cat:`pitch`,kind:`floor`,size:[2.25,2.2,.9],act:[`Up!`,`Down`],build(e,t){[-1.03,1.03].forEach(t=>{P(e,.12,1.25,.12,t,0,-.1,b8,{r:.02}),P(e,.16,.1,.85,t,0,0,b8,{r:.03})}),[.5,1.12].forEach(t=>P(e,2.2,.12,.12,0,t,-.12,b8,{r:.02})),t.b=[`#5b3a26`,`#8a5a30`,`#3a2c2c`,`#a0703c`,`#6b2f2a`].map((t,n)=>{let r=z(e,-.8+n*.4,0,.05);return r.rotation.x=-.09,F(r,.03,.03,1.55,0,.5,0,t,{rough:.35}),F(r,.045,.15,.5,0,.06,0,S8,nx),L(r,.055,.02,0,.55,0,C8,{...tx,rot:[_8/2,0,0]}),r}),U(e,`NIMBUS`,.7,.13,0,1.18,-.055,{ink:`#f0d58c`})},tick(e,t,n){e.b.forEach((e,r)=>{e.position.y=n*(.45+Y(t*3+r*1.1)*.12),e.position.z=.05+n*.25,e.rotation.z=n*Y(t*2+r)*.08})}},{id:`q_cup`,name:`Quidditch Cup`,cat:`pitch`,kind:`floor`,size:[1,2.5,1],act:[`We won!`,`Polish it`],light:{y:2.2,z:.4,color:`#ffdf8a`,power:4},build(e,t){P(e,.95,.16,.95,0,0,0,`#d9d1c1`,{r:.03}),F(e,.34,.38,.95,0,.15,0,`#f1ece1`,{rough:.3}),P(e,.85,.14,.85,0,1.08,0,`#d9d1c1`,{r:.03}),ov(e,[[0,0],[.24,.02],[.2,.1],[.06,.2],[.07,.34],[.24,.5],[.3,.85],[.33,1],[.28,.99],[.2,.55]],0,1.22,0,C8,tx),[-1,1].forEach(t=>L(e,.14,.028,t*.33,1.93,0,C8,tx)),I(e,.07,0,1.9,.29,`#fff3c4`,{...tx,s:[1,1,.5]}),t.c=Array.from({length:20},(t,n)=>P(e,.06,.09,.01,0,1.6,0,[`#c0392b`,`#f0c040`,`#4a90d0`,`#58b070`,`#ffffff`][n%5],{r:.003,shadow:!1}))},tick(e,t,n){e.c.forEach((e,r)=>{let i=(t*.45+r/20)%1,a=r*2.4;e.visible=n>.1&&i<.96,e.position.set(v8(a)*i*.8,2.1+Y(i*_8*.8)*1*n-i*i*1.3,Y(a)*i*.8),e.rotation.set(t*5+r,t*3,r),e.scale.y=.09}),n<.1&&e.c.forEach(e=>e.position.set(0,1.6,0))}},{id:`q_stall`,name:`Match-day stall`,cat:`pitch`,kind:`floor`,size:[2,2.75,1.25],act:[`Hot pumpkin pasties!`,`Sold out`],light:{y:1.8,z:.6,color:`#ffce80`,power:4},build(e,t){P(e,1.85,.95,.85,0,0,.05,b8,{r:.03});for(let t=0;t<6;t++)P(e,.28,.8,.03,-.77+t*.308,.07,.48,t%2?`#c0392b`:E8,{r:.01});P(e,2,.1,1,0,.95,.05,x8,{r:.03}),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([t,n])=>F(e,.035,.035,1.45,t*.9,.95,n*.42+.02,x8));for(let t=0;t<8;t++)P(e,.25,.05,1.2,-.875+t*.25,2.42,0,t%2?`#c0392b`:E8,{r:.02,rot:[.16,0,0],...nx}),I(e,.125,-.875+t*.25,2.32,.57,t%2?`#c0392b`:E8,{s:[1,.8,.2],...nx});F(e,.3,.26,.05,-.55,1.05,.1,`#c9ced2`,V),[[-.65,.05],[-.45,.05],[-.55,.22]].forEach(([t,n])=>I(e,.12,t,1.1,n,`#d99a4a`,{half:!0,s:[1.2,.8,.9]})),[0,.2].forEach(t=>{F(e,.075,.06,.2,t,1.05,.2,`#e08a2c`),I(e,.075,t,1.25,.2,`#fff3dc`,{s:[1,.5,1]})}),[[`gryffindor`,.48],[`slytherin`,.72]].forEach(([t,n])=>{P(e,.2,.1,.42,n,1.05,.12,vv[t][0],{r:.03,...nx}),P(e,.21,.105,.09,n,1.05,.2,vv[t][1],{r:.02,...nx})}),t.s=[0,1,2].map(()=>I(e,.07,-.55,1.3,.1,`#ffffff`,{opacity:.45,shadow:!1}))},tick(e,t,n){e.s.forEach((e,r)=>{let i=(t*.45+r/3)%1;e.visible=n>.1,e.position.set(-.55+Y(t*2+r*2)*.07,1.25+i*.8,.12),e.scale.setScalar(.001+.11*Y(i*_8)*n)})}},{id:`q_bench`,name:`Players' bench`,cat:`pitch`,kind:`floor`,size:[2.25,.8,.8],surfaces:[[0,0,2.25,.75,.8]],build(e){[0,.26,-.26].forEach(t=>P(e,2.25,.1,.23,0,.7,t,b8,{r:.025})),[-.85,.85].forEach(t=>{P(e,.12,.7,.62,t,0,0,x8,{r:.03})}),P(e,1.7,.1,.08,0,.3,0,x8,{r:.02})}},{id:`q_omni`,name:`Omnioculars`,cat:`pitch`,kind:`small`,size:[.65,.4,.55],act:[`Slow replay`,`Normal speed`],build(e,t){[-1,1].forEach(t=>{F(e,.12,.085,.36,0,0,0,`#8a5a30`,{rot:[_8/2,0,0]}).position.set(t*.15,.15,0),L(e,.12,.022,t*.15,.15,.18,C8,tx),F(e,.1,.1,.02,0,0,0,`#9fd0e6`,{rough:.05,rot:[_8/2,0,0]}).position.set(t*.15,.15,.18)}),P(e,.16,.1,.18,0,.1,0,C8,{...tx,r:.02}),t.d=F(e,.05,.05,.05,0,.2,0,`#b04a4a`,{seg:8}),t.e=P(e,.1,.02,.015,0,.25,0,E8,{r:.003})},tick(e,t,n){e.e.rotation.y=t*n*2}},{id:`q_kit`,name:`Muddy kit bag`,cat:`pitch`,kind:`small`,size:[.95,.6,.6],build(e){R(e,.2,.5,0,.2,0,vv.gryffindor[0],{...nx,rot:[0,0,_8/2]}),[-.18,.18].forEach(t=>L(e,.205,.022,t,.2,0,C8,{rot:[0,_8/2,0]})),L(e,.14,.022,0,.38,0,x8,{arc:_8}),[[-.2,.17],[.05,.19],[.25,.16]].forEach(([t,n])=>I(e,.05,t,.1,n,`#6b5138`,{s:[1.2,.8,.4],...nx}))}},{id:`q_torch`,name:`Pennant torch`,cat:`pitch`,kind:`floor`,size:[.95,2.9,.75],count:4,on:!0,act:[`Light`,`Snuff`],light:{y:2.4,z:.2,color:`#ffbf6a`,power:7},build(e,t){F(e,.25,.3,.12,0,0,0,`#8d8f94`),F(e,.05,.06,2.1,0,.1,0,x8),ov(e,[[.06,0],[.17,.12],[.2,.26]],0,2.15,0,T8,V),t.f=[[0,.13],[-.07,.085],[.07,.085]].map(([t,n],r)=>dv(e,t,2.42+n,r?.05:0,n,r?`#ffd45e`:`#ff8a2e`));let n=Object.values(vv)[Math.floor(y8(t.seed||0)*7.3)%4];t.p=z(e,.05,1.98,0),sv(t.p,[[0,0],[.4,-.16],[0,-.36]],0,0,0,n[0],nx),sv(t.p,[[0,-.11],[.26,-.165],[0,-.24]],0,0,.008,n[1],nx)},tick(e,t,n){e.f.forEach((e,r)=>{let i=r?.085:.13;e.visible=n>.05,fv(e,i*n+.001,t,r)}),e.p.rotation.y=Y(t*3+e.seed)*.25}},{id:`q_harry`,name:`Harry, after the Snitch`,cat:`players`,kind:`floor`,size:[2.7,4.75,1.5],alive:!0,act:[`Catch the Snitch!`,`Let it go`],light:{y:3.4,z:.7,color:`#ffd76a`,power:5},build(e,t){lx(e,t,`gryffindor`,{...Tv.harry,front:vv.gryffindor[1],tie:null},1,2.35),t.sn=ox(e,1),F(e,.7,.7,.008,0,.004,0,`#33502c`,{opacity:.3,shadow:!1,s:[1,1,.55]}),t.sp=Array.from({length:8},()=>I(e,.03,.7,3.3,0,`#fff0a8`,{unlit:!0,glow:1,shadow:!1}))},tick(e,t,n){ux(e,t,n),sx(e.sn,t*(1-n*.5)),e.armR.rotation.x=-1.35-n*.55;let r=e.n.position.y;e.sn.position.set(.88+(1-n)*Y(t*1.7)*.12,r+1.15+n*.12+(1-n)*Y(t*2.3)*.22,(1-n)*v8(t*1.4)*.35+n*.12),e.sp.forEach((r,i)=>{let a=(t*.9+i/8)%1,o=i*2.4;r.visible=n>.3,r.position.set(e.sn.position.x+v8(o)*a*.45,e.sn.position.y+Y(o)*a*.45,.15),r.scale.setScalar(.035*(1-a))})}},dx(`q_draco`,`Draco Malfoy`,`slytherin`,{...Tv.draco,front:vv.slytherin[1],tie:null},[`Scared, Potter?`,`Back in line`],1,(e,t,n)=>{e.n.rotation.z-=n*(.35+Y(t*3)*.2),e.head.rotation.z=n*Y(t*5)*.12}),dx(`q_cho`,`Cho Chang`,`ravenclaw`,{hair:`#1f1c22`,style:`long`},[`Loop`,`Level out`],-1,(e,t,n)=>{e.n.position.y+=n*Y(t*3)*.25,e.n.rotation.x+=n*Y(t*3)*.6}),dx(`q_cedric`,`Cedric Diggory`,`hufflepuff`,{hair:`#8a5a35`,style:`fringe`},[`Wave to the crowd`,`Hands on the broom`],-1,(e,t,n)=>{e.armR.rotation.x=-1.2+n*.7,e.armR.rotation.z=-.18+n*(2.4+Y(t*8)*.3)}),dx(`q_wood`,`Oliver Wood, Keeper`,`gryffindor`,{hair:`#5b3c26`,style:`fringe`,stern:!0},[`Save!`,`Steady`],-1,(e,t,n)=>{e.arms.forEach((e,t)=>{e.rotation.z=(t?1:-1)*(-.18+n*1.7),e.rotation.x=-1.2+n*.6}),e.n.position.y+=n*Y(t*5)*.12}),dx(`q_angelina`,`Angelina Johnson, Chaser`,`gryffindor`,{hair:`#1f1a1c`,style:`long`,skin:`#8a5a3c`},[`Throw the Quaffle`,`Hold on to it`],-1,(e,t,n)=>{let r=t*.7%1;e.q.position.set(e.dir*(.72+n*Y(r*_8)*.35),.92+n*Y(r*_8)*.95,.3),e.armR.rotation.x=-1.2-n*y8(Y(r*_8))*.8},(e,t)=>{e.q=ax(t,.17)}),dx(`q_fred`,`Fred, Beater`,`gryffindor`,{hair:`#d8692d`,style:`fringe`,freckles:!0},[`Swing!`,`Rest the bat`],1,px,fx),dx(`q_george`,`George, Beater`,`gryffindor`,{hair:`#d8692d`,style:`fringe`,freckles:!0},[`Swing!`,`Rest the bat`],1,px,fx),{...ey,id:`q_hooch`,name:`Madam Hooch`,cat:`crowd`,size:[1.25,2.5,1.25],act:[`Blow the whistle`,`Play on`],build(e,t){W(e,t,{s:1.12,hair:`#c9cdd0`,style:`messy`,robe:`#35323c`,front:`#e9e6dc`,tie:[`#2b2430`,`#8d8f94`]}),[-1,1].forEach(e=>I(t.head,.05,e*.15,.01,.386,`#f0c040`,{s:[1.1,1.1,.5]})),[-1,1].forEach(e=>I(t.head,.026,e*.15,.01,.412,w8)),R(t.armR,.035,.08,0,-.62,.05,`#c9ced2`,V),t.w=[0,1,2].map(()=>L(e,.1,.012,0,1.7,.6,`#ffffff`,{shadow:!1}))},tick(e,t,n){e.armR.rotation.x=-.45-n*2,e.armR.rotation.z=.36-n*.95,e.armL.rotation.z=-.36-n*1.7,e.head.rotation.y=Y(t*.6+e.seed)*.25*(1-n),e.w.forEach((e,r)=>{let i=(t*1.6+r/3)%1;e.visible=n>.4,e.position.set(0,1.55,.5+i*.5*n),e.scale.setScalar((.3+i)*n+.001)})}},{...Ev,id:`q_ron`,name:`Ron`,cat:`crowd`,build(e,t){W(e,t,{...Tv.ron,scarf:vv.gryffindor})}},{...Ev,id:`q_hermione`,name:`Hermione`,cat:`crowd`,build(e,t){W(e,t,{...Tv.hermione,scarf:vv.gryffindor}),Cv(t.armL)}},{...Ev,id:`q_luna`,name:`Luna in her lion hat`,cat:`crowd`,size:[1.5,2.9,1.35],act:[`ROAR!`,`Good lion`],wave:!1,build(e,t){W(e,t,{hair:`#ecd9a0`,style:`long`,front:`#8f8a88`,tie:vv.ravenclaw});let n=t.h=z(t.head,0,.55,0),r=`#e8b050`;cv(13,(e,t)=>I(n,.17,v8(e)*.38,.05+Y(e)*.38,-.05+t%2*.05,t%2?`#c0702c`:`#a85c22`,nx)),I(n,.37,0,.05,.02,r,{s:[1,.95,.9],...nx}),[-1,1].forEach(e=>{I(n,.05,e*.14,.14,.32,w8),I(n,.1,e*.26,.38,.05,r,nx),I(n,.11,e*.08,-.03,.33,`#f3d9a0`,{s:[1,.8,.8]})}),I(n,.055,0,.05,.41,`#5a3020`,{s:[1.3,.8,.8]}),t.j=I(n,.13,0,-.14,.27,`#8c2430`,{s:[1,.5,.8]})},tick(e,t,n){e.j.scale.y=.025+n*(.13+y8(Y(t*9))*.05),e.h.rotation.x=-n*(.2+Y(t*9)*.05),e.h.scale.setScalar(1+n*.1+n*Y(t*18)*.02),e.head.rotation.y=Y(t*.5+e.seed)*.3,e.armR.rotation.z=.36+n*1.9}},{...ey,id:`q_hagrid`,name:`Hagrid`,cat:`crowd`,size:[2,3,1.75],build(e,t){W(e,t,{s:1.38,wide:1.3,robe:`#5f4532`,front:`#7a5a42`,hair:`#33261f`,style:`bushy`,beard:.3,scarf:vv.gryffindor})}},{id:`q_dementor`,name:`Stray Dementor`,cat:`crowd`,kind:`wall`,size:[1.25,2.2,.9],alive:!0,act:[`Drift closer`,`Expecto Patronum!`],build(e,t){let n=t.n=z(e),r=`#2c2b35`,i=`#3a3946`;I(n,.27,0,1.75,0,r,{s:[1,1.15,1],...nx}),I(n,.18,0,1.7,.14,`#121218`,nx),F(n,.2,.42,.95,0,.7,0,r,nx),t.r=Array.from({length:9},(e,t)=>{let a=t/9*_8*2,o=z(n,v8(a)*.32,.85,Y(a)*.26);return R(o,.075,.45+t%3*.1,0,-.33,0,t%2?r:i,nx),o}),t.a=[-1,1].map(e=>{let t=z(n,e*.22,1.4,.05);return R(t,.075,.36,e*.08,-.2,.08,i,{...nx,rot:[-.4,0,e*.35]}),[-1,0,1].forEach(n=>R(t,.014,.14,e*.16+n*.03,-.47,.2,`#8f968c`,{rot:[-.4,0,n*.15]})),t})},tick(e,t,n){e.n.position.set(0,.03+Y(t*1.1)*.03,n*(.35+Y(t*.9)*.1)),e.r.forEach((e,n)=>{e.rotation.x=Y(t*2+n)*.13,e.rotation.z=v8(t*1.7+n)*.1}),e.a.forEach(e=>{e.rotation.x=-n*.9})}},{id:`q_storm`,name:`Thundercloud`,cat:`crowd`,kind:`wall`,size:[2.25,1.6,.8],act:[`Rumble`,`Clear up`],light:{y:.6,z:.8,color:`#cfe0ff`,power:8},build(e,t){let n=t.c=z(e,0,1,0);[[-.7,-.05,.3],[-.3,.13,.4],[.2,.15,.42],[.68,-.02,.32],[0,-.12,.36]].forEach(([e,t,r],i)=>I(n,r,e,t,0,i%2?`#8d95a6`:`#9da5b4`,{...nx,s:[1.05,.85,.8],shadow:!1})),t.b=[-.35,.4].map(t=>sv(e,[[.05,.62],[.16,.62],[.08,.38],[.17,.38],[-.06,.02],[.02,.29],[-.07,.29]],t,0,.1,`#ffe45e`)),t.r=Array.from({length:12},(t,n)=>R(e,.01,.12,-.8+n*.145,.5,.05,`#bcd8f0`,{shadow:!1}))},tick(e,t,n){e.c.position.x=Y(t*.5)*.05+n*Y(t*26)*.012,e.b.forEach((e,r)=>{e.visible=n>.3&&Y(t*5+r*2.6)>.2}),e.r.forEach((e,r)=>{let i=(t*1.3+r*.37)%1;e.visible=n>.2,e.position.y=.72-i*.62})}}],example:[[`q_circle`,.5,.6,0],[`q_gryffindor`,-1.7,-4.125,0],[`q_slytherin`,.6,-4.125,0],[`q_commentary`,2.9,-4.125,0],[`q_ravenclaw`,-4.125,-3.3,1],[`q_hufflepuff`,-4.125,-1,1],[`q_teachers`,-4.125,1.3,1],[`q_score`,-4.55,3.65,1],[`q_hoops`,.2,-2.7,0],[`q_hoops`,.2,3.7,0],[`q_harry`,.5,.5,0],[`q_trunk`,2.8,.6,0],[`q_hooch`,2.6,-.8,0],[`q_rack`,3.1,-2.55,0],[`q_cup`,4.4,-1.2,0],[`q_stall`,3.9,3.6,0],[`q_bench`,-2.75,3.7,0],[[`q_kit`,-.6,0,0],[`q_omni`,.4,0,0]],[`q_banner`,.15,4.6,0],[`q_hagrid`,-2.2,-.95,0],[`q_ron`,-2.55,.95,0],[`q_hermione`,-.9,1.9,0],[`q_luna`,-2.5,2.5,0],[`q_quaffle`,-.9,2.95,0],[`q_bludger`,.6,2.7,0],[`q_bludger`,1.8,2.3,0],[`q_snitch`,2.9,1.9,0],[`q_torch`,4.52,-3.5,0],[`q_torch`,4.5,.6,0],[`q_torch`,2.45,4.6,0],[`q_torch`,-2.1,4.6,0],[`q_draco`,-2.4,5.2,0,`wall`],[`q_fred`,0,5.9,0,`wall`],[`q_george`,2.35,5,0,`wall`],[`q_dementor`,4.25,4.9,0,`wall`],[`q_wood`,-3.55,5.9,1,`wall`],[`q_cho`,-1.2,5.1,1,`wall`],[`q_cedric`,1.2,5.9,1,`wall`],[`q_angelina`,3.65,4.8,1,`wall`],[`q_storm`,3.6,7.3,0,`wall`]]},{PI:bx,sin:X,cos:xx,abs:Sx}=Math,Cx=`#7a4d2e`,wx=`#5c3822`,Tx=`#a39a8c`,Ex=`#877f73`,Z=`#d2a044`,e5=`#c3cad0`,t5=`#2b2430`,n5=`#efe3c4`,r5=`#46424c`,i5=`#5b4a86`,a5=`#d1402c`,o5=`#f0a63a`,s5=`#cfe4ff`,c5={metal:.6,rough:.3},l5={metal:.65,rough:.25},Q={rough:1},u5=[`#8c3b3f`,`#3f6b52`,`#3d557f`,`#b98a3e`,`#6a4a7a`,`#7a5a3c`,`#a85f3c`,`#4a6a70`],d5=(e,t,n,r,i,a,o,s)=>{let c=F(e,t,t,n,0,0,0,o,{...s,rot:[bx/2,0,0]});return c.position.set(r,i,a),c};function f5(e,t=s5,n=.55){let r=iv(t,{own:!0,opacity:.7,glow:n,rough:.6});return e.traverse(e=>{e.isMesh&&(e.material=r,e.castShadow=!1)}),r}var p5=(e,t,n,r,i,a=0,o=.44)=>{let s=t,c=a;for(;s<n-.07;){let t=.075+c*7%5*.014,l=o-c*5%4*.045;if(s+t>n)break;P(e,t-.008,l,.3,s+t/2,r,i,u5[(c*3+a)%8],{r:.012}),c%3==0&&P(e,t-.004,.022,.305,s+t/2,r+l*.72,i,Z,{r:.004}),s+=t,c++}},m5=(e,t,n,r,i,a,o=`#3f4a5c`)=>({id:e,name:t,cat:`walls`,kind:`wall`,size:[1.25,1.6,.25],act:i,build(e,t){P(e,1.25,1.6,.1,0,0,-.07,Z,{...c5,r:.05}),P(e,1,1.35,.03,0,.125,-.025,n,{r:.01});let i=t.n=z(e,0,.13,-.01);i.scale.set(.82,.82,.13),I(i,.52,0,0,0,o,{half:!0,s:[1,1,1]}),L(i,.17,.05,0,.5,.2,`#e6dcc4`,{rot:[bx/2,0,0]}),t.a=Sv(i,0,.86,.15,{...r,asleep:!0}),t.w=Sv(i,0,.86,.15,r),t.z=[0,1].map(t=>U(e,`z`,.16,.18,.3+t*.1,1.05+t*.16,.05,{ink:`#fff6dc`}))},tick(e,t,n){let r=t+e.seed;e.a.visible=n<.5,e.w.visible=n>=.5,e.a.rotation.z=.24+X(r*.9)*.04,e.a.position.y=.84+X(r*.9)*.018,e.w.rotation.z=X(r*1.3)*.08,e.z.forEach((e,t)=>{e.visible=n<.5,e.position.y=1.05+t*.16+X(r*.9+t)*.03}),a?.(e,t,n)}}),h5=[{id:`o_fawkes`,name:`Fawkes the phoenix`,cat:`marvels`,kind:`floor`,size:[1.75,3.25,1.5],alive:!0,act:[`Burning Day`,`Rise from the ashes`],light:{y:2,z:.7,color:`#ff9b45`,power:10},build(e,t){ov(e,[[.42,0],[.36,.08],[.1,.16],[.06,.3]],0,0,0,Z,c5),F(e,.045,.055,1.75,0,.1,0,Z,c5),ov(e,[[.06,0],[.45,.06],[.55,.16],[.5,.15],[.05,.1]],0,.82,0,Z,c5),F(e,.44,.44,.03,0,.9,0,`#8d8780`,Q),R(e,.045,1.15,0,1.86,0,Z,{...c5,rot:[0,0,bx/2]}),[-1,1].forEach(t=>I(e,.08,t*.62,1.86,0,Z,c5));let n=t.n=z(e,0,1.92,0),r={rough:.85};I(n,.3,0,.32,0,a5,{...r,s:[.88,1.2,1]}),I(n,.23,0,.29,.13,o5,{...r,s:[.85,1.15,.85]});for(let e=0;e<9;e++)I(n,.07,(e%3-1)*.1,.2+(e/3|0)*.12,.3-(e/3|0)*.02,e%2?`#f6c45a`:`#ee8d34`,{...r,s:[1,1.2,.5]});[-1,1].forEach(e=>[-1,0,1].forEach(t=>R(n,.018,.08,e*.1+t*.03,-.02,.05,`#c98a2e`,{rot:[.5,0,0]}))),t.t=z(n,0,.12,-.2),[-2,-1,0,1,2].forEach(e=>{R(t.t,.045,1.05-Sx(e)*.15,e*.08,-.5+Sx(e)*.07,-.12,e%2?o5:a5,{...r,rot:[.14,0,e*.09]}),I(t.t,.07,e*.135,-1.03+Sx(e)*.14,-.2,e%2?a5:`#f6c45a`,{...r,s:[.9,1.5,.5]})});let i=t.h=z(n,0,.76,.06);I(i,.19,0,0,0,a5,r),R(n,.13,.15,0,.6,.03,a5,r),F(i,.06,.004,.2,0,-.1,.23,`#e2a23a`,{rot:[-1,0,0],seg:10}),[-1,1].forEach(e=>{I(i,.035,e*.105,.04,.145,t5,{rough:.1}),I(i,.012,e*.1,.055,.175,`#ffffff`,{glow:.5})}),[0,1,2,3].forEach(e=>R(i,.024,.2,0,.17-e*.03,-.05-e*.06,e%2?a5:`#f6c45a`,{...r,rot:[-.5-e*.35,0,0]})),t.w=[-1,1].map(e=>{let t=z(n,e*.22,.5,-.02);for(let n=0;n<6;n++)R(t,.06-n*.003,.42-n*.04,e*(.05+n*.004),-.22+n*.015,-.12+n*.055,n%3==1?o5:n%3?`#b8301f`:a5,{...r,rot:[.15,0,e*.05]});return t}),t.f=Array.from({length:12},(t,n)=>dv(e,0,2.3,0,.1,[`#ff8a2e`,`#ffd45e`,`#ff5f2e`][n%3]));let a=t.c=z(e,0,.93,.04);I(a,.13,0,.09,0,`#d9a08c`,Q),I(a,.105,0,.24,.05,`#e0a894`,Q),F(a,.03,.002,.08,0,.19,.16,`#c98a2e`,{rot:[-1.1,0,0],seg:8}),[-1,1].forEach(e=>I(a,.021,e*.055,.26,.135,t5)),[0,1,2].forEach(e=>R(a,.01,.07,(e-1)*.03,.36,0,a5)),t.as=[0,1,2,3,4].map(t=>I(e,.1,xx(t*1.257)*.22,.92,X(t*1.257)*.22,`#a59f98`,{...Q,s:[1.3,.55,1.1]}))},tick(e,t,n){let r=uv((n-.35)*3),i=X(Math.min(1,n*1.02)*bx),a=Math.max(i,n*.12);e.n.visible=r<.98,e.n.scale.setScalar(1-r*.97),e.w.forEach((e,n)=>{e.rotation.z=(n?1:-1)*(.08+X(t*1.4)*.03+i*1.5*(.8+X(t*12)*.2))}),e.h.rotation.y=X(t*.7)*.55,e.h.rotation.x=X(t*.5)*.08-i*.4,e.t.rotation.z=X(t*1.1)*.05,e.f.forEach((e,r)=>{let i=r*2.4,o=.05+r%4*.09,s=a*(.12+r%3*.05),c=n>.75;e.visible=a>.05,e.position.set(xx(i)*o*(.5+a),(c?1.05:2.2)+r%5*.11*a,X(i)*o*a),e.scale.set(s+.001,s*(1.9+X(t*13+r*2)*.4)+.001,s+.001)}),e.c.visible=r>.5,e.c.scale.setScalar(r+.001),e.c.position.y=.95+Sx(X(t*3))*.025,e.c.rotation.y=X(t*1.3)*.5,e.as.forEach(e=>{e.visible=r>.3})}},{id:`o_pensieve`,name:`Pensieve`,cat:`marvels`,kind:`floor`,size:[1.75,2.75,1.75],act:[`Dive into a memory`,`Come back up`],light:{y:1.7,z:.6,color:`#b9dcff`,power:9},build(e,t){F(e,.6,.7,.16,0,0,0,Ex,{...Q,seg:8}),F(e,.26,.42,.8,0,.14,0,Tx,{...Q,seg:8}),ov(e,[[.2,0],[.55,.12],[.8,.38],[.84,.5],[.72,.5],[.5,.3],[0,.24]],0,.85,0,Tx,{rough:.9}),cv(14,(t,n)=>P(e,.09,.05+n%3*.02,.03,xx(t)*.79,1.17,X(t)*.79,`#6b7a94`,{r:.008,rot:[0,-t+bx/2,n%2*.6]})),t.l=F(e,.7,.7,.02,0,1.27,0,s5,{own:!0,glow:.35,rough:.1}),t.s=Array.from({length:22},(t,n)=>I(e,.05,0,1.3,0,n%3?`#ffffff`:`#a9cdf5`,{glow:.6,shadow:!1})),t.m=z(e,0,1.3,0);let n=t.q={};W(t.m,n,{s:.55,hair:`#2a2327`,style:`fringe`,front:`#8f8a88`}),f5(t.m)},tick(e,t,n){e.l.material.emissiveIntensity=.3+X(t*1.7)*.08+n*.35,e.s.forEach((e,r)=>{let i=r/22,a=t*(.7+n)+r*.75,o=r%2?n*((i+t*.25)%1):0,s=(.12+i*.5)*(1-o*.35);e.position.set(xx(a)*s,1.3+o*1.15,X(a)*s),e.scale.set(.055,.025+o*.03,.055)}),e.m.visible=n>.03,e.m.scale.setScalar(n+.001),e.m.rotation.y=.75+X(t*.6)*.5,e.m.position.y=1.3+n*.05+X(t*1.4)*.03,e.q.armR.rotation.z=.4+n*Sx(X(t*1.5))*1.2}},{id:`o_hat`,name:`Sorting Hat`,cat:`marvels`,kind:`floor`,size:[1.25,2.75,1.1],alive:!0,act:[`Try it on`,`Hush, hat`],build(e,t){[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([t,n])=>F(e,.045,.055,.85,t*.28,0,n*.28,wx)),F(e,.42,.42,.1,0,.83,0,Cx);let n=`#6b5038`,r=`#59412d`,i=t.n=z(e,0,.93,0);F(i,.52,.55,.05,0,0,0,n,Q),F(i,.23,.36,.36,0,.03,0,n,Q),t.tp=z(i,0,.38,0),F(t.tp,.13,.23,.28,.02,0,0,n,{...Q,rot:[0,0,-.1]}),F(t.tp,.02,.13,.36,.09,.25,0,n,{...Q,rot:[0,0,-.55]}),L(i,.35,.03,0,.09,0,r,{rot:[bx/2,0,0],...Q}),[-1,1].forEach(e=>{I(i,.055,e*.11,.33,.23,t5,{s:[1.3,.6,.6]}),R(i,.028,.13,e*.11,.4,.23,r,{...Q,rot:[0,0,bx/2-e*.35]})}),t.m=I(i,.15,0,.17,.29,t5,{s:[1,.3,.4]}),t.l=Object.entries({gryffindor:`GRYFFINDOR!`,slytherin:`SLYTHERIN!`,ravenclaw:`RAVENCLAW!`,hufflepuff:`HUFFLEPUFF!`}).map(([t,n])=>U(e,n,1.15,.26,0,2.3,.1,{ink:`#fff3d0`,paper:vv[t][0]}))},tick(e,t,n){e.tp.rotation.z=X(t*1.1)*.08+n*X(t*7)*.12,e.m.scale.y=.03+n*(.05+Sx(X(t*8))*.06),e.n.rotation.y=X(t*.6)*.15;let r=(t/2|0)%4;e.l.forEach((e,i)=>{e.visible=n>.4&&r===i,e.position.y=2.3+X(t*4)*.04})}},{id:`o_erised`,name:`Mirror of Erised`,cat:`marvels`,kind:`floor`,hugsWall:!0,size:[2,4,1],act:[`Show the heart's desire`,`Walk away`],light:{y:2,z:.8,color:`#ffe2a8`,power:4},build(e,t){[-1,1].forEach(t=>{P(e,.26,.2,.95,t*.78,0,0,Z,{...c5,r:.05}),F(e,.09,.11,2.95,t*.82,.15,0,Z,c5),[.9,1.7,2.5].forEach(n=>L(e,.1,.03,t*.82,n,0,Z,{...c5,rot:[bx/2,0,0]})),F(e,0,.12,.42,t*.82,3.1,0,Z,c5)}),P(e,1.55,2.65,.1,0,.3,-.05,wx,{r:.02}),P(e,1.4,2.5,.03,0,.38,.015,`#a9c0c9`,{metal:.45,rough:.12,r:.01}),L(e,.74,.08,0,2.95,0,Z,{...c5,arc:bx}),d5(e,.7,.05,0,2.95,-.04,`#8c6a34`,c5),P(e,1.62,.12,.14,0,2.88,0,Z,{...c5,r:.03}),U(e,`ERISED STRA EHRU`,1.15,.17,0,3.12,0,{ink:`#ffe9b0`}),F(e,0,.09,.26,0,3.7,0,Z,c5),t.v=z(e,0,.42,.035),t.v.scale.z=.06,t.q=[[-.36,.1,{hair:`#2a2327`,style:`messy`,glasses:t5,robe:`#4a5a7a`,s:.92}],[.36,.1,{hair:`#a8482a`,style:`long`,robe:`#4f7a5c`,s:.86}],[0,0,{...Tv.harry,s:.66}]].map(([e,n,r],i)=>{let a={seed:i};return W(z(t.v,e,n,i===2?.8:0),a,r),a})},tick(e,t,n){e.v.visible=n>.03,e.v.scale.set(n+.001,n+.001,.06),e.q.forEach((e,n)=>{if(e.head.rotation.z=X(t*.9+n*2)*.1,n<2){let r=n?e.armL:e.armR;r.rotation.z=(n?-1:1)*(.5+Sx(X(t*1.2+n))*.3)}})}},{id:`o_orrery`,name:`Silver orrery`,cat:`marvels`,kind:`floor`,size:[1.5,2.5,1.5],on:!0,act:[`Set it spinning`,`Stop it`],build(e,t){F(e,.4,.5,.12,0,0,0,wx),ov(e,[[.12,0],[.06,.3],[.1,.7],[.05,1.05]],0,.1,0,e5,l5),I(e,.17,0,1.6,0,`#ffcf5e`,{glow:.5}),F(e,.02,.02,.4,0,1.12,0,e5,l5),t.r=[[.32,`#c98a6a`,.05],[.45,`#7fb5d8`,.075],[.58,`#c0503a`,.06],[.68,`#d9b888`,.05]].map(([t,n,r],i)=>{let a=z(e,0,1.6,0);a.rotation.set(.25*(i%2?1:-1),0,.18*(i-1.5));let o=z(a);return L(a,t,.012,0,0,0,e5,{...l5,rot:[bx/2,0,0]}),I(o,r,t,0,0,n,{rough:.5}),i===3&&L(o,.075,.01,t,0,0,Z,{rot:[1.2,0,0]}),o}),t.o=L(e,.69,.02,0,1.6,0,Z,c5)},tick(e,t,n){e.r.forEach((r,i)=>{e.a||=[0,2,4,1],e.a[i]+=Math.min(.1,Math.max(0,t-(e.lt??t)))*n*(1.6-i*.3),r.rotation.y=e.a[i]}),e.lt=t,e.o.rotation.y=e.a[3]*.7}},{id:`o_telescope`,name:`Brass telescope`,cat:`marvels`,kind:`floor`,size:[1.25,2.6,2],act:[`Stargaze`,`Lower it`],build(e,t){cv(3,t=>R(e,.035,1.25,xx(t)*.24,.66,X(t)*.24,wx,{rot:[-X(t)*.35,0,xx(t)*.35]}),bx/6),I(e,.11,0,1.32,0,Z,c5);let n=t.n=z(e,0,1.45,0),r=(e,t,r,i,a)=>{F(n,e,t,r,0,0,0,a,{...c5,rot:[bx/2,0,0]}).position.set(0,0,i)};r(.15,.13,.75,.42,Z),r(.1,.1,.6,-.2,`#8a5a30`),r(.07,.07,.35,-.6,Z),L(n,.15,.03,0,0,.8,Z,c5),d5(n,.13,.02,0,0,.79,`#a9d4e6`,{rough:.05}),t.s=[0,1,2,3].map(()=>I(e,.03,0,2.2,.6,`#fff3b0`,{unlit:!0,glow:1,shadow:!1}))},tick(e,t,n){e.n.rotation.x=-.25-n*.45,e.n.rotation.y=n*X(t*.6)*.35,e.s.forEach((e,r)=>{e.visible=n>.3,e.position.set(X(r*2.4+t*.4)*.35,2.15+r%2*.25,.75+xx(r*2.4)*.12),e.scale.setScalar(.03*(.6+.4*X(t*4+r*2))*n+.001)})}},{id:`o_vials`,name:`Cabinet of memories`,cat:`marvels`,kind:`floor`,hugsWall:!0,size:[1.75,3.5,.8],act:[`Unlock the memories`,`Close it`],light:{y:1.8,z:.6,color:`#b9dcff`,power:5},build(e,t){P(e,1.7,3.3,.08,0,.08,-.34,t5,{r:.01}),[-1,1].forEach(t=>P(e,.1,3.3,.7,t*.8,.05,-.02,wx,{r:.02})),P(e,1.75,.2,.78,0,0,0,wx,{r:.03}),P(e,1.75,.2,.78,0,3.22,0,wx,{r:.04}),[-.6,0,.6].forEach(t=>F(e,0,.06,.12,t,3.4,0,Z,c5)),t.v=[];for(let n=0;n<5;n++){P(e,1.55,.05,.6,0,.2+n*.6,-.04,Cx,{r:.01});for(let r=0;r<7;r++){let i=z(e,-.6+r*.2,.25+n*.6,r%2*.14);F(i,.05,.05,.22,0,0,0,`#dceaf5`,{opacity:.4,rough:.05,seg:12});let a=F(i,.036,.036,.16,0,.01,0,(r+n)%4?s5:`#b9f0d8`,{glow:.5,seg:10});F(i,.03,.03,.06,0,.22,0,Z,{...c5,seg:10}),t.v.push([i,i.position.y,a])}}},tick(e,t,n){e.v.forEach(([e,r],i)=>{e.position.y=r+n*(.05+X(t*2.2+i*1.3)*.045),e.rotation.y=n*t})}},{id:`o_whirr`,name:`Whirring silver thing`,cat:`marvels`,kind:`small`,size:[.65,1,.65],count:2,on:!0,act:[`Whirr`,`Rest`],build(e,t){[0,1,2].forEach(t=>R(e,.02,.3,xx(t*2.1)*.14,.16,X(t*2.1)*.14,e5,{...l5,rot:[X(t*2.1)*-.4,0,xx(t*2.1)*.4]})),I(e,.12,0,.42,0,e5,l5),t.a=L(e,.2,.016,0,.42,0,e5,l5),t.b=L(e,.25,.012,0,.42,0,Z,c5),F(e,.02,.05,.16,0,.52,0,e5,l5),t.s=[0,1,2].map(()=>I(e,.05,0,.7,0,`#e6eef5`,{opacity:.5,shadow:!1}))},tick(e,t,n){e.a.rotation.y=t*2.5*n,e.b.rotation.set(1.2,t*1.8*n,0),e.s.forEach((e,r)=>{let i=(t*.6+r/3)%1;e.visible=n>.1,e.position.y=.68+i*.24,e.scale.setScalar(.06*X(i*bx)*n+.001)})}},{id:`o_deluminator`,name:`Deluminator`,cat:`marvels`,kind:`small`,size:[.6,.9,.5],act:[`Click!`,`Click again`],light:{y:.7,z:.2,color:`#fff0c0`,power:5},build(e,t){P(e,.5,.05,.34,0,0,0,`#5a2f45`,{r:.02,...Q}),F(e,.07,.07,.26,0,.05,0,e5,l5),t.c=z(e,.07,.31,0),F(t.c,.072,.072,.09,-.07,0,0,e5,l5),t.o=I(e,.08,0,.35,0,`#fff3c8`,{unlit:!0,glow:1,shadow:!1})},tick(e,t,n){e.c.rotation.z=-n*1.9,e.o.visible=n>.05,e.o.position.set(X(t*1.6)*.09*n,.35+n*(.35+X(t*2.2)*.04),0),e.o.scale.setScalar(n*(.09+X(t*5)*.008)+.001)}},{id:`o_ring`,name:`Gaunt's cursed ring`,cat:`marvels`,kind:`small`,size:[.55,.5,.5],act:[`Turn it three times`,`Don't touch it`],light:{y:.4,z:.2,color:`#a08cff`,power:2},build(e,t){P(e,.46,.14,.4,0,0,0,`#3f2f55`,{r:.04,...Q});let n=t.n=z(e,0,.27,0);L(n,.11,.024,0,0,0,Z,c5);let r=z(n,0,.13,0);F(r,.05,.075,.06,0,-.02,0,`#1f1c28`,{seg:4,flat:!0,rough:.15}),P(r,.008,.02,.1,.005,.03,0,o5,{r:.002,rot:[0,.6,0],glow:.3})},tick(e,t,n){e.n.rotation.y=n*t*3,e.n.position.y=.27+n*(.06+X(t*2)*.02)}},{id:`o_stair`,name:`Gargoyle staircase`,cat:`study`,kind:`wall`,door:!0,size:[2.25,3.75,.9],act:[`"Sherbet lemon"`,`Guard the stairs`],light:{y:1.8,z:.7,color:`#ffc983`,power:6},build(e,t){P(e,1.7,3.2,.05,0,0,-.42,`#3a332f`,{r:.01,...Q}),[-1,1].forEach(t=>{for(let n=0;n<5;n++)P(e,.34+n%2*.05,.56,.7,t*.92,n*.57,-.08,n%2?Tx:Ex,{r:.04,...Q})}),cv(18,t=>{X(t)>-.05&&P(e,.32,.36,.7,xx(t)*.9,2.72+X(t)*.8-.18,-.08,Tx,{r:.04,...Q,rot:[0,0,t-bx/2]})}),t.s=z(e,0,0,.05);for(let e=0;e<9;e++){let n=-.9+e*.42;P(t.s,.75,.15,.24,X(n)*.32,.05+e*.29,-.08+xx(n)*.05,e%2?`#c2ab86`:`#b39a74`,{r:.02,rot:[0,n*.35,0]})}F(t.s,.06,.06,2.9,0,0,-.18,Z,c5);let n=t.n=z(e,0,0,.22),r=`#8f8b86`,i=`#77736f`,a={rough:1};P(n,.95,.35,.42,0,0,0,Ex,{r:.04,...a}),I(n,.36,0,.75,-.02,r,{...a,s:[.9,1.2,.55]}),[-1,1].forEach(e=>{I(n,.2,e*.27,.5,.05,r,{...a,s:[.9,1.1,.8]}),R(n,.075,.35,e*.2,.6,.15,r,a);let t=sv(n,[[0,0],[.12,.62],[.42,.5],[.36,.2],[.24,.12],[.16,-.12]].map(([t,n])=>[t*e,n]),e*.22,.85,-.1,i,a);t.rotation.y=e*.2});let o=t.h=z(n,0,1.36,.04);I(o,.27,0,0,0,r,{...a,s:[1,.9,.8]}),I(o,.15,0,-.08,.15,r,{...a,s:[1.2,.8,.8]}),[-1,1].forEach(e=>{F(o,0,.06,.28,e*.16,.18,-.02,i,{...a,rot:[0,0,-e*.4],seg:8}),I(o,.04,e*.1,.05,.2,o5,{glow:.4}),F(o,.02,.003,.08,e*.07,-.2,.24,B.white,{seg:6})})},tick(e,t,n){e.n.position.x=-n*.62,e.n.position.y=X(Math.min(1,n)*bx)*.2,e.n.scale.x=1-n*.1,e.h.rotation.y=X(t*.6)*.3+n*.4,e.s.position.y=n*(t*.12%.29)*.6}},{id:`o_desk`,name:`Headmaster's desk`,cat:`study`,kind:`floor`,size:[3.25,1.5,1.5],surfaces:[[0,0,3.25,1.5,1.5]],build(e){P(e,3.25,.16,1.5,0,1.34,0,Cx,{r:.05,rough:.4}),P(e,2.8,.03,1.1,0,1.475,0,`#7a2f3a`,{r:.008}),[-1,1].forEach(t=>{P(e,.8,1.05,1.25,t*1.1,.3,0,wx,{r:.04}),[.4,.72,1.02].forEach(n=>{P(e,.64,.26,.03,t*1.1,n,.63,Cx,{r:.012}),I(e,.035,t*1.1,n+.13,.66,Z,c5)}),[-.5,.5].forEach(n=>{R(e,.07,.15,t*1.35,.22,n,Z,c5),I(e,.11,t*1.35,.08,n,Z,{...c5,s:[1,.7,1.2]})})}),P(e,1.5,.65,.06,0,.7,-.5,wx,{r:.02})}},{id:`o_throne`,name:`Headmaster's chair`,cat:`study`,kind:`floor`,size:[1.5,3.25,1.25],surfaces:[[0,.1,1.05,.9,1,9]],build(e){[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([t,n])=>I(e,.1,t*.55,.09,n*.45,Z,c5)),P(e,1.3,.65,1.1,0,.14,0,wx,{r:.05}),P(e,1.1,.24,.95,0,.76,.04,i5,{r:.09,...Q}),P(e,1.25,2,.16,0,.78,-.48,wx,{r:.05}),d5(e,.62,.16,0,2.6,-.48,wx),P(e,.95,1.65,.06,0,.98,-.39,i5,{r:.025,...Q}),d5(e,.26,.05,0,2.72,-.38,Z,c5),d5(e,.2,.05,.08,2.76,-.365,wx),[[-.25,1.4],[.22,1.7],[-.1,2.1],[.27,2.25],[-.3,1.85]].forEach(([t,n])=>I(e,.035,t,n,-.355,`#f3cf7a`,{...c5,s:[1,1,.4]})),[-1,1].forEach(t=>{P(e,.16,.12,.95,t*.62,1.32,.02,Cx,{r:.05}),F(e,.05,.05,.6,t*.62,.74,.4,Cx),I(e,.1,t*.62,1.4,.47,Z,c5),F(e,0,.07,.25,t*.55,2.76,-.48,Z,c5)})}},{id:`o_chintz`,name:`Conjured chintz armchair`,cat:`study`,kind:`floor`,size:[1.5,1.8,1.25],count:2,surfaces:[[0,.12,.9,.8,.8,9]],build(e){let t=`#e3cdb8`,n=[`#c0566a`,`#6f9a6a`,`#d99a4a`];[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([t,n])=>F(e,.06,.04,.16,t*.55,0,n*.42,wx)),P(e,1.35,.45,1.1,0,.14,0,t,{r:.1,...Q}),P(e,.95,.24,.9,0,.56,.1,t,{r:.1,...Q}),P(e,1.25,1.2,.32,0,.55,-.42,t,{r:.15,...Q}),[-1,1].forEach(n=>P(e,.3,.6,1.05,n*.58,.5,.04,t,{r:.13,...Q}));for(let t=0;t<12;t++){let r=-.45+t%4*.3,i=.95+(t/4|0)*.27;I(e,.055,r,i,-.255,n[t%3],{s:[1,1,.3],...Q}),I(e,.055,r,i,-.585,n[(t+1)%3],{s:[1,1,.25],...Q})}}},{id:`o_books`,name:`Towering bookcase`,cat:`study`,kind:`floor`,hugsWall:!0,size:[2.25,4.25,.9],count:2,act:[`Fetch a book`,`Put it back`],build(e,t){P(e,2.2,4,.08,0,.1,-.38,wx,{r:.01}),[-1,1].forEach(t=>P(e,.12,4,.7,t*1.05,.05,-.08,Cx,{r:.03})),P(e,2.25,.2,.8,0,0,-.03,wx,{r:.03}),P(e,2.25,.2,.8,0,3.98,-.03,wx,{r:.05});for(let t=0;t<6;t++){let n=.2+t*.63;P(e,2,.06,.62,0,n,-.08,Cx,{r:.012}),p5(e,-.97,t%2?.4:.97,n+.06,-.08,t*5+1),t%2&&(t===3?(I(e,.17,.7,n+.3,0,`#6f9fb5`,{rough:.4}),L(e,.2,.014,.7,n+.3,0,Z,c5),F(e,.08,.12,.08,.7,n+.05,0,Z,c5)):[0,1,2].forEach(r=>P(e,.42,.09,.3,.7,n+.06+r*.09,0,u5[r+t],{r:.015,rot:[0,r*.15,0]})))}t.b=[0,1,2].map(t=>{let n=z(e);return P(n,.32,.05,.24,0,0,0,u5[t*2],{r:.012}),[-1,1].forEach(e=>{let t=z(n,0,.05,0);P(t,.2,.015,.23,e*.1,0,0,n5,{r:.004}),n.userData[e>0?`r`:`l`]=t}),n})},tick(e,t,n){e.b.forEach((e,r)=>{let i=t*(.9+r*.15)+r*2.1;e.visible=n>.05,e.position.set(xx(i)*.7*n,1.4+r*.85+X(i*1.6)*.18*n,.05+n*(.55+X(i)*.25)),e.scale.setScalar(.4+n*.7);let a=.25+Sx(X(t*7+r))*.6;e.userData.r.rotation.z=a,e.userData.l.rotation.z=-a})}},{id:`o_fire`,name:`Study fireplace`,cat:`study`,kind:`floor`,hugsWall:!0,size:[2.5,3.1,1.1],on:!0,act:[`Light the fire`,`Put it out`],light:{y:.9,z:1,color:`#ff9b45`,power:9},surfaces:[[0,.05,2.4,.85,3.1,1.1]],build(e,t){P(e,2.5,.12,1.1,0,0,0,Ex,{r:.03,...Q}),[-1,1].forEach(t=>{P(e,.55,2.45,.75,t*.93,.1,-.12,Tx,{r:.04,...Q}),F(e,.11,.13,2.2,t*.9,.15,.28,`#b8ae9e`,{rough:.8})}),P(e,1.4,2.3,.08,0,.1,-.45,`#2b2523`,{r:.01,...Q}),P(e,2.4,.6,.78,0,2.25,-.11,Tx,{r:.04,...Q}),L(e,.62,.09,0,1.72,.22,`#b8ae9e`,{arc:bx,...Q}),P(e,2.5,.22,1.05,0,2.88,0,wx,{r:.05}),d5(e,.24,.05,0,2.6,.29,Z,c5),U(e,`H`,.26,.3,0,2.6,.322,{ink:`#5a3a1c`}),[-.18,.1].forEach((t,n)=>R(e,.09,.75,0,.24,t,`#4a3325`,{rot:[0,.3-n*.6,bx/2]})),t.f=[[-.3,.15],[0,.21],[.3,.15],[-.13,.11],[.15,.12]].map(([t,n],r)=>[dv(e,t,.3+n*1.3,r>2?.16:-.05,n,r>2?`#ffd45e`:`#ff8a2e`),n])},tick(e,t,n){e.f.forEach(([e,r],i)=>{e.visible=n>.05,fv(e,r*n+.001,t,i)})}},{id:`o_rug`,name:`Carpet of stars`,cat:`study`,kind:`rug`,size:[5,.04,5],build(e){F(e,2.5,2.5,.024,0,0,0,Z,{...Q,seg:64}),F(e,2.4,2.4,.03,0,0,0,`#3d3a72`,{...Q,seg:64}),F(e,1.7,1.7,.033,0,0,0,Z,{...Q,seg:64}),F(e,1.64,1.64,.036,0,0,0,`#4b4788`,{...Q,seg:64});for(let t=0;t<26;t++){let n=t*2.4,r=.35+t/26*1.95;[0,1].forEach(i=>P(e,.13-t%3*.02,.04,.035,xx(n)*r,0,X(n)*r,`#f3d58a`,{r:.004,...Q,rot:[0,t+i*bx/2,0]}))}}},{id:`o_candles`,name:`Tall candelabrum`,cat:`study`,kind:`floor`,size:[.9,2.75,.9],count:2,on:!0,act:[`Light`,`Snuff`],light:{y:2.3,z:.2,color:`#ffc872`,power:8},build(e,t){ov(e,[[.3,0],[.25,.07],[.07,.16],[.045,.3]],0,0,0,Z,c5),F(e,.035,.045,1.95,0,.15,0,Z,c5),t.f=[];let n=(n,r,i)=>{F(e,.085,.04,.06,n,r,i,Z,c5),F(e,.04,.045,.28,n,r+.05,i,B.cream),t.f.push(dv(e,n,r+.42,i,.04))};n(0,2.08,0),cv(4,t=>{let r=xx(t)*.32,i=X(t)*.32;R(e,.02,.32,r/2,1.72,i/2,Z,{...c5,rot:[X(t)*1.1,0,-xx(t)*1.1]}),n(r,1.8,i)},bx/4)},tick(e,t,n){e.f.forEach((r,i)=>{r.visible=n>.1,fv(r,.04*n+.001,t,e.seed+i)})}},{id:`o_drops`,name:`Sherbet lemons`,cat:`study`,kind:`small`,size:[.65,.75,.65],act:[`Help yourself`,`Lid on`],build(e,t){ov(e,[[0,0],[.15,.01],[.05,.06],[.24,.16],[.28,.3]],0,0,0,`#cfe3ea`,{opacity:.55,rough:.05}),t.d=Array.from({length:13},(t,n)=>{let r=z(e,xx(n*2.4)*.14*Math.sqrt(n/9),.2+n%4*.045,X(n*2.4)*.14*Math.sqrt(n/9));return I(r,.055,0,0,0,n%3?`#f6d743`:`#fbe98a`,{rough:.15,s:[1.3,.9,.9],rot:[0,n,0]}),r})},tick(e,t,n){e.d.forEach((e,r)=>{r>8&&(e.position.y=.2+r%4*.045+n*Sx(X(t*3+r*1.6))*.35)})}},{id:`o_letter`,name:`Hogwarts letters`,cat:`study`,kind:`small`,size:[.95,.7,.65],act:[`Send them all`,`No post today`],build(e,t){t.l=Array.from({length:6},(t,n)=>{let r=z(e,0,.03+n*.035,0);return P(r,.5,.025,.34,0,0,0,n%2?n5:`#e6d6ae`,{r:.006}),F(r,.05,.05,.012,0,.022,.02,`#a3201f`,{seg:12}),r.rotation.y=X(n*3)*.2,r}),F(e,.07,.08,.13,.36,0,.12,`#33475a`,{rough:.2}),F(e,.012,.004,.35,.38,.1,.12,B.cream,{rot:[0,0,-.25]}),I(e,.06,.45,.42,.12,a5,{s:[.5,2.1,.3],rot:[0,0,-.25],...Q})},tick(e,t,n){e.l.forEach((e,r)=>{let i=t*1.8+r*1.05;e.position.set(xx(i)*.38*n,.03+r*.035+n*(.45+X(i*1.3)*.25),X(i)*.3*n),e.rotation.z=n*X(t*6+r)*.5})}},{id:`o_socks`,name:`Thick woollen socks`,cat:`study`,kind:`small`,size:[.8,.45,.65],build(e){P(e,.75,.05,.58,0,0,0,`#b04a5a`,{r:.015}),[[-.17,`#c23b3b`,`#f3e6c8`],[.17,`#3f7a5c`,`#e8b84a`]].forEach(([t,n,r])=>{R(e,.085,.24,t,.13,-.06,n,{...Q,rot:[bx/2,0,0]}),R(e,.08,.1,t+.05,.14,.15,n,{...Q,rot:[0,0,bx/2]}),[-.16,-.06,.04].forEach(n=>L(e,.084,.018,t,.13,n,r,Q))}),U(e,`one can never have enough`,.6,.09,0,.055,.25,{ink:`#fff0d8`,rot:[-bx/2,0,0]})}},{id:`o_frog`,name:`Chocolate Frog`,cat:`study`,kind:`small`,size:[.8,.85,.6],alive:!0,act:[`Catch it!`,`Sit still`],build(e,t){F(e,.24,.27,.13,-.16,0,-.03,`#3d4f9a`,{seg:5}),F(e,.2,.24,.02,-.16,.13,-.03,Z,{...c5,seg:5});let n=t.n=z(e,.2,0,.08);I(n,.12,0,.1,0,B.choc,{s:[1,.75,1.15],rough:.4}),[-1,1].forEach(e=>{I(n,.04,e*.06,.19,.06,B.choc,{rough:.4}),I(n,.014,e*.065,.2,.095,`#ffffff`),I(n,.06,e*.11,.05,-.05,`#5b3a26`,{s:[.7,.8,1.4]})})},tick(e,t,n){let r=t*1.6%1;e.n.position.y=n*X(r*bx)*.45,e.n.rotation.x=n*-xx(r*bx)*.4,e.n.scale.y=1+X(t*3)*.03}},{...ey,id:`o_dumbledore`,name:`Albus Dumbledore`,size:[1.75,3.5,1.7],act:[`A little magic`,`Nitwit! Blubber!`],light:{y:2.4,z:.6,color:`#ffe2a0`,power:5},build(e,t){W(e,t,{s:1.32,robe:`#6c5aa0`,front:`#8d7cc0`,hair:`#e8e6e0`,style:`long`,beard:.55,glasses:Z,halfMoon:!0,hat:`#6c5aa0`}),[[-.25,.4],[.27,.55],[-.18,.75],[.2,.28],[-.32,.22]].forEach(([e,n])=>I(t.body,.03,e,n,.42-n*.2,`#f3cf7a`,{...c5,s:[1,1,.4]})),F(t.armR,.024,.011,.44,0,-.98,0,`#5b4230`),t.s=Array.from({length:10},(t,n)=>I(e,.04,.5,2.4,0,n%2?`#fff0a8`:`#bfe0ff`,{unlit:!0,glow:1,shadow:!1}))},tick(e,t,n){e.body.scale.y=1+X(t*1.6)*.01,e.armR.rotation.set(-.45*(1-n),0,.36+n*2.1),e.head.rotation.y=X(t*.5)*.2,e.head.rotation.x=n*-.12,e.s.forEach((e,r)=>{let i=t*1.8+r*.63;e.visible=n>.3,e.position.set(xx(i)*.62,2.5+X(t*1.3+r)*.45,X(i)*.5),e.scale.setScalar(n*(.03+.02*X(t*6+r*2))+.001)})}},{...ey,id:`o_snape`,name:`Severus Snape`,size:[2.5,2.6,1.75],act:[`Expecto Patronum`,`"Always."`],wave:!1,light:{y:1.2,z:.6,color:`#b9dcff`,power:8},build(e,t){W(z(e,-.55,0,-.1),t,{s:1.2,robe:`#26242c`,front:`#33303a`,hair:`#1f1c22`,style:`long`,stern:!0,skin:`#ecd5b4`}),F(t.armR,.022,.01,.4,0,-.95,0,t5),[0,1,2,3,4].forEach(e=>I(t.body,.018,0,.35+e*.13,.4-e*.035,`#6a6670`));let n=t.d=z(e,.62,.25,.3);I(n,.2,0,.62,0,s5,{s:[1.55,.95,.8]}),t.lg=[[-.2,.06],[-.2,-.06],[.2,.06],[.2,-.06]].map(([e,t])=>{let r=z(n,e,.56,t);return R(r,.032,.42,0,-.27,0,s5),r}),R(n,.075,.28,.32,.86,0,s5,{rot:[0,0,-.5]}),t.dh=z(n,.43,1.08,0),I(t.dh,.1,0,0,0,s5),I(t.dh,.06,.1,-.03,0,s5,{s:[1.5,.8,.8]}),[-1,1].forEach(e=>I(t.dh,.05,-.04,.12,e*.07,s5,{s:[.5,1.6,.4]})),R(n,.03,.08,-.32,.72,0,s5,{rot:[0,0,.7]}),t.dm=f5(n,`#d8ecff`,.8),t.tr=Array.from({length:9},()=>I(e,.03,.4,.6,.3,`#e3f1ff`,{unlit:!0,glow:1,shadow:!1}))},tick(e,t,n){e.armR.rotation.set(-.45-n*.5,0,.36+n*.7),e.head.rotation.y=.1+n*.4+X(t*.5)*.1;let r=n*1.25;e.d.visible=n>.03,e.d.scale.setScalar(r+.001),e.d.position.set(.72,.22+Sx(X(t*3))*.12*n,.32),e.d.rotation.z=X(t*3+1)*.07,e.d.rotation.y=-.35,e.lg.forEach((e,r)=>{e.rotation.z=X(t*6+(r<2?0:1.8))*.5*n}),e.dh.rotation.z=X(t*1.5)*.12,e.dm.emissiveIntensity=.6+X(t*2.4)*.12,e.tr.forEach((e,r)=>{let i=(t*.6+r/9)%1;e.visible=n>.3,e.position.set(.35-i*.75,.75+X(r*2.4)*.35,.35+xx(r*2.4)*.15),e.scale.setScalar(.035*(1-i)*n+.001)})}},{...ey,id:`o_mcgonagall`,name:`Professor McGonagall`,size:[1.5,3.1,1.5],act:[`Turn into a cat`,`Turn back`],wave:!1,build(e,t){W(t.hu=z(e),t,{s:1.2,robe:`#2f6446`,front:`#3f7a58`,hair:`#5a5456`,style:`bun`,glasses:t5,stern:!0,hat:`#2f6446`});let n=t.c=z(e),r=`#9a9590`,i=`#5f5b5c`;I(n,.3,0,.32,-.08,r,{...Q,s:[.85,1.05,1.15]}),[-.25,-.08,.08].forEach(e=>L(n,.25,.028,0,.36,e-.05,i,{...Q,s:[1,1.08,1]})),[-1,1].forEach(e=>R(n,.055,.3,e*.11,.2,.2,r,Q)),t.t=z(n,0,.15,-.38);for(let e=0;e<6;e++)I(t.t,.06,X(e*.5)*.1,e*.1,-e*.02,e%2?i:r,Q);let a=t.q=z(n,0,.76,.14);I(a,.22,0,0,0,r,{...Q,s:[1.08,.95,.95]}),[-1,1].forEach(e=>{F(a,0,.08,.17,e*.13,.14,0,r,{...Q,seg:4}),I(a,.035,e*.085,.02,.19,`#7fae4a`,{rough:.1}),I(a,.016,e*.085,.02,.218,t5,{s:[.6,1.4,.6]}),P(a,.13,.095,.012,e*.09,-.025,.212,i,{r:.02,opacity:.35}),[0,1].forEach(t=>R(a,.005,.15,e*.17,-.06-t*.03,.17,`#f2efe8`,{rot:[0,0,bx/2+e*t*.25]}))}),I(a,.024,0,-.045,.215,B.pink),t.pf=Array.from({length:8},()=>I(e,.1,0,.8,0,`#a8c4b2`,{opacity:.5,shadow:!1})),n.scale.setScalar(.001)},tick(e,t,n){let r=uv(1-n*2),i=uv(n*2-1),a=X(n*bx);e.hu.visible=r>.01,e.c.visible=i>.01,e.hu.scale.setScalar(r+.001),e.c.scale.setScalar(i*1.15+.001),e.head.rotation.y=X(t*.6)*.2,e.q.rotation.y=X(t*.8)*.45,e.t.rotation.z=X(t*2.2)*.35,e.pf.forEach((e,t)=>{let n=t*2.4;e.visible=a>.05,e.position.set(xx(n)*.45,.5+t%4*.35,X(n)*.45),e.scale.setScalar(.3*a+.001)})}},{...Ev,id:`o_harry`,name:`Harry`,build(e,t){W(e,t,{...Tv.harry}),Cv(t.armL)}},{...Ev,id:`o_ron`,name:`Ron`,build(e,t){W(e,t,{...Tv.ron})}},{...Ev,id:`o_hermione`,name:`Hermione`,build(e,t){W(e,t,{...Tv.hermione}),P(t.armL,.09,.4,.3,.06,-.72,.1,`#8c3b3f`,{r:.02})}},{id:`o_dobby`,name:`Dobby`,cat:`people`,kind:`floor`,size:[1.25,2.1,1.1],alive:!0,act:[`Give Dobby a sock`,`Dobby is free!`],build(e,t){let n=`#c9ae92`;W(e,t,{s:.7,skin:n,hair:`none`,brow:`#9a8068`,robe:`#ded4bd`,sleeve:n}),[-1,1].forEach(e=>{F(t.head,.004,.18,.52,e*.58,0,-.02,n,{seg:10,s:[1,1,.4],rot:[0,0,-e*1.25]}),I(t.head,.12,e*.16,.02,.34,`#f1f4e4`,{s:[1,1.1,.6],rough:.1}),I(t.head,.065,e*.155,.01,.4,`#6f9a4a`,{s:[1,1,.4],rough:.1}),I(t.head,.034,e*.155,.01,.425,t5,{s:[1,1,.4]})}),R(t.head,.045,.16,0,-.1,.48,n,{rot:[1.3,0,0]}),t.k=z(t.armR,0,-.62,.05),R(t.k,.07,.2,0,-.08,0,`#c23b3b`,Q),R(t.k,.065,.09,0,-.2,.07,`#c23b3b`,{...Q,rot:[bx/2,0,0]}),[0,-.09].forEach(e=>L(t.k,.068,.018,0,e,0,`#f3e6c8`,{...Q,rot:[bx/2,0,0]}))},tick(e,t,n){e.k.visible=n>.05,e.k.scale.setScalar(n+.001),e.k.rotation.x=bx*n,e.b.position.y=n*Sx(X(t*6))*.22,e.armR.rotation.x=-.45*(1-n),e.armR.rotation.z=.36+n*(2.3+X(t*7)*.2),e.armL.rotation.z=-.36-n*(1.6+X(t*7)*.3),e.head.rotation.y=X(t*.8)*.3,e.head.rotation.x=-n*.2}},m5(`o_p_phineas`,`Phineas Nigellus Black`,`#2f4a3c`,{hair:`#2a272c`,style:`slick`,beard:.12,stern:!0},[`Fetch news`,`Come back`],(e,t,n)=>{e.n.position.x=0;let r=uv((X(t*.8)+.2)*1.5)*n;e.n.scale.x=.82*(1-r)+.001,e.n.visible=r<.97,e.n.position.x=r*.42},`#26442f`),m5(`o_p_dilys`,`Dilys Derwent`,`#5a4a62`,{hair:`#d9d5cc`,style:`curls`},[`Good evening!`,`Doze off`],(e,t,n)=>{e.w.position.y=.86+n*Sx(X(t*3))*.03},`#7a9a8c`),m5(`o_p_dippet`,`Armando Dippet`,`#5c4a34`,{hair:`#efece4`,beard:.35,glasses:Z},[`Speak up!`,`Nap time`],null,`#7a3f34`),m5(`o_p_everard`,`Everard`,`#34465c`,{hair:`#2a2327`,style:`fringe`,skin:`#e6c09a`},[`Raise the alarm`,`All is well`],(e,t,n)=>{e.w.rotation.y=n*X(t*6)*.5},`#8a6a3c`),m5(`o_p_fortescue`,`Dexter Fortescue`,`#6a3f3a`,{hair:`#b9b5ac`,nose:.09,skin:`#efb896`},[`Outrageous!`,`Zzz`],(e,t,n)=>{e.w.rotation.x=-n*Sx(X(t*5))*.2},`#3f5a7a`),m5(`o_p_witch`,`Witch with a thick wand`,`#4a5c3c`,{hair:`#8a5a35`,style:`bun`,hat:`#3a3550`,stern:!0},[`Wake her`,`Tiptoe past`],e=>{e.a.scale.setScalar(.8),e.w.scale.setScalar(.8)},`#3a3550`),{id:`o_sword`,name:`Sword in its glass case`,cat:`walls`,kind:`wall`,size:[2.25,.9,.4],act:[`A worthy Gryffindor`,`Return the sword`],light:{y:.5,z:.5,color:`#ffd0c0`,power:4},build(e,t){P(e,2.25,.88,.08,0,0,-.16,wx,{r:.03}),P(e,2.05,.7,.03,0,.09,-.11,`#7a2533`,{r:.01,...Q}),[0,.8].forEach(t=>P(e,2.25,.08,.34,0,t,0,Z,{...c5,r:.02})),[-1,1].forEach(t=>P(e,.07,.88,.34,t*1.09,0,0,Z,{...c5,r:.02}));let n=t.n=z(e,0,.44,-.02);P(n,1.25,.1,.025,.28,-.05,0,`#e3eaee`,{...l5,r:.01}),P(n,.9,.02,.03,.2,-.01,0,`#aeb8bf`,{r:.004}),R(n,.03,.34,-.36,0,0,e5,l5),[-1,1].forEach(e=>I(n,.05,-.36,e*.2,0,`#d1303a`,{rough:.1,glow:.15})),R(n,.035,.28,-.56,0,0,`#8c2f33`,{rot:[0,0,bx/2]}),I(n,.075,-.78,0,0,`#d1303a`,{rough:.1,glow:.2}),P(e,2.1,.74,.015,0,.07,.15,`#e6f4f8`,{opacity:.15,rough:.03,r:.003,shadow:!1}),t.s=[0,1,2,3,4].map(()=>I(e,.03,0,.44,.1,`#fff3d0`,{unlit:!0,glow:1,shadow:!1}))},tick(e,t,n){e.n.position.z=-.02+n*.45,e.n.position.y=.44+n*X(t*1.8)*.06,e.n.rotation.x=n*X(t*1.1)*.5,e.s.forEach((e,r)=>{e.visible=n>.3,e.position.set(-.75+(t*.5+r/5)%1*1.6,.5+X(r*3)*.05,.1+n*.4),e.scale.setScalar(n*.035*Sx(X(t*4+r*2))+.001)})}},{id:`o_window`,name:`Tower window`,cat:`walls`,kind:`wall`,size:[1.75,3.1,.35],count:2,on:!0,act:[`Moonrise`,`Cloud over`],light:{y:1.6,z:.8,color:`#c4d4ff`,power:3},build(e,t){let n=`#4a5f95`,r={glow:.2,shadow:!1};P(e,1.4,2.1,.03,0,.14,-.15,n,{...r,r:.005}),d5(e,.7,.03,0,2.24,-.15,n,r),t.m=d5(e,.2,.02,.28,2.2,-.13,`#fff3cf`,{glow:.9,shadow:!1}),[[-.35,2.4],[-.1,2.65],[-.5,1.9],[.1,1.75],[.5,1.7]].forEach(([t,n])=>I(e,.02,t,n,-.13,`#fff8dc`,{glow:1,shadow:!1})),[[-.45,.85,.15],[-.12,1.15,.12],[.22,.75,.2],[.55,1,.11]].forEach(([t,n,r])=>{P(e,r*2,n,.02,t,.14,-.125,`#2c365c`,{r:.004}),F(e,0,r*1.3,.38,t,.14+n,-.125,`#232b4c`,{s:[1,1,.08],seg:10}),P(e,.05,.1,.01,t,n*.75,-.11,`#ffd98a`,{r:.003,glow:.7})}),[-1,1].forEach(t=>P(e,.16,2.2,.3,t*.78,.1,-.02,Tx,{r:.03,...Q})),L(e,.78,.09,0,2.24,-.02,Tx,{arc:bx,...Q}),P(e,1.75,.14,.35,0,0,0,Ex,{r:.03,...Q}),P(e,.05,2.75,.05,0,.14,-.08,r5,{r:.015}),[.85,1.55,2.24].forEach(t=>P(e,1.4,.05,.05,0,t,-.08,r5,{r:.015}))},tick(e,t,n){e.m.position.y=1.65+n*.58}},{id:`o_clock`,name:`Clock of twelve planets`,cat:`walls`,kind:`wall`,size:[1.75,1.75,.3],act:[`Skip an age`,`Now is fine`],build(e,t){d5(e,.87,.1,0,.875,-.09,Z,c5),d5(e,.77,.04,0,.875,-.03,`#2f3568`),L(e,.55,.012,0,.875,0,Z,c5),L(e,.32,.012,0,.875,0,Z,c5),I(e,.11,0,.875,0,`#ffcf5e`,{glow:.5,s:[1,1,.5]}),t.p=Array.from({length:12},(t,n)=>I(e,.04+n%3*.014,0,.875,.01,[`#c98a6a`,`#7fb5d8`,`#c0503a`,`#d9b888`,`#9fd0b0`,`#b79ad0`][n%6],{rough:.4})),t.h=[.68,.5,.36].map((t,n)=>{let r=z(e,0,.875,.05+n*.012);return P(r,.03,t,.01,0,0,0,Z,{...c5,r:.004}),I(r,.035,0,t,0,Z,{...c5,s:[1,1,.3]}),r})},tick(e,t,n){e.lt2??=t,e.u=(e.u||0)+Math.min(.1,Math.max(0,t-e.lt2))*(.12+n*1.6),e.lt2=t,e.p.forEach((t,n)=>{let r=[.22,.43,.66][n%3],i=e.u*(1.6-n%3*.45)+n*.52;t.position.set(xx(i)*r,.875+X(i)*r,.01)}),e.h.forEach((t,n)=>{t.rotation.z=-e.u*(1+n*.7)-n*2})}},{id:`o_sconce`,name:`Phoenix sconce`,cat:`walls`,kind:`wall`,size:[.6,1.1,.6],count:4,on:!0,act:[`Light`,`Snuff`],light:{y:.9,z:.4,color:`#ffc872`,power:6},build(e,t){d5(e,.16,.05,0,.4,-.27,Z,c5),[-1,0,1].forEach(t=>R(e,.028,.26,t*.09,.22,-.24,Z,{...c5,rot:[0,0,t*.35]})),R(e,.03,.22,0,.38,-.12,Z,{...c5,rot:[bx/2,0,0]}),ov(e,[[.03,0],[.13,.05],[.15,.12]],0,.38,.05,Z,c5),F(e,.06,.065,.32,0,.44,.05,B.cream),t.f=dv(e,0,.87,.05,.05)},tick(e,t,n){e.f.visible=n>.1,fv(e.f,.05*n+.001,t,e.seed)}}],g5=[[`o_rug`,.4,-.9,0],[`o_stair`,-3.7,0,0,`wall`],[`o_books`,-1.3,-4.55,0],[`o_fire`,1.2,-4.45,0],[[`o_whirr`,-.8,0,0],[`o_whirr`,.8,0,0]],[`o_books`,3.7,-4.55,0],[`o_vials`,-4.6,-2.9,1],[`o_erised`,-4.5,-.9,1],[`o_telescope`,-3.95,1.55,1],[`o_desk`,.4,-1.2,0],[[`o_letter`,-1.1,.1,0],[`o_drops`,.35,.3,0],[`o_deluminator`,-.3,.35,0],[`o_ring`,1.25,.4,0],[`o_frog`,1.1,-.2,0],[`o_socks`,-.1,-.35,0]],[`o_throne`,.4,-2.7,0],[`o_dumbledore`,2.05,-2.85,0],[`o_fawkes`,4,-.55,0],[`o_hat`,4.35,-3.45,0],[`o_orrery`,-2.2,-2.2,0],[`o_chintz`,-.4,.55,2],[`o_chintz`,1.2,.55,2],[`o_pensieve`,2.95,1.3,0],[`o_harry`,-2.2,.5,0],[`o_dobby`,-1.9,2,0],[`o_ron`,-3.5,3.35,0],[`o_hermione`,-2.1,3.5,0],[`o_snape`,.6,3.2,0],[`o_mcgonagall`,3.1,3.3,0],[`o_candles`,4.5,1.2,0],[`o_candles`,-4.5,4.5,0],[`o_p_phineas`,-4.2,4.2,0,`wall`],[`o_p_dilys`,-2.8,4.5,0,`wall`],[`o_p_dippet`,-1.4,4.6,0,`wall`],[`o_p_everard`,2.9,4.4,0,`wall`],[`o_p_fortescue`,4.3,4.4,0,`wall`],[`o_clock`,1.2,4.1,0,`wall`],[`o_sword`,1.2,6.1,0,`wall`],[`o_sconce`,-.2,4.3,0,`wall`],[`o_p_witch`,-.9,4.5,1,`wall`],[`o_window`,1.6,2.8,1,`wall`],[`o_window`,4,2.8,1,`wall`],[`o_sconce`,-2.9,4.1,1,`wall`],[`o_sconce`,.35,4.2,1,`wall`],[`o_sconce`,2.8,3.2,1,`wall`]],_5={id:`office`,name:`Dumbledore's office`,height:8,day:`#c9bfd4`,night:`#1d1a30`,done:`Everything whirrs in its proper place. Do have a sherbet lemon.`,cats:[[`marvels`,`Marvels`],[`study`,`The study`],[`people`,`People`],[`walls`,`On the wall`]],catalog:[...h5.filter(e=>e.door),...h5.filter(e=>!e.door)],example:g5},v5=`"Fredoka Variable", ui-rounded, system-ui, sans-serif`,y5=[0,2,-3,1,-2,2,-1],b5=[-5,4,-4,5,-3,4,-5],x5=(e,t,n,r)=>{let i=r*.18;e.beginPath(),e.moveTo(t,n-r),e.quadraticCurveTo(t+i,n-i,t+r,n),e.quadraticCurveTo(t+i,n+i,t,n+r),e.quadraticCurveTo(t-i,n+i,t-r,n),e.quadraticCurveTo(t-i,n-i,t,n-r),e.closePath()};function S5(e,t,[n,r]=[5.3,2.2]){let i;return{id:`sign_${e}`,name:`Room sign`,cat:`sign`,kind:`sign`,size:[n,r,.2],optional:!0,act:[`Sparkle`,`Stop sparkling`],build(e,a){i||=new rc(new rd(n,r),function(e,t,n){let r=new fs({transparent:!0,depthWrite:!1,toneMapped:!1});if(typeof document>`u`)return r;let i=document.createElement(`canvas`);i.width=Math.ceil(t*200),i.height=Math.ceil(n*200);let a=()=>function(e,t,n,r){let i=e.getContext(`2d`);i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,e.width,e.height);let{letters:a,stars:o,s,ox:c,oy:l}=function(e,t,n,r){let i=[],a=[],o=0,s=0,c=t.split(`
`).map((t,n)=>{let r=0,i=[];return[...t].forEach((a,s)=>{if(a===` `){r+=17;return}let c=s===0||t[s-1]===` `?70:60;e.font=`700 ${c}px ${v5}`;let l=e.measureText(a).width;i.push({ch:a,size:c,x:r+l/2,y:74+n*62+y5[o%7],tilt:b5[o%7]*Math.PI/180,line:n}),r+=l+5,o++}),s=Math.max(s,r-5),[i,r-5]});c.forEach(([e,t])=>e.forEach(e=>i.push({...e,x:e.x+(s-t)/2})));let l=i.filter(e=>e.line===0).filter((e,t)=>t&&/[aceimnorsuvwxz]/.test(e.ch));[l[Math.floor(l.length*.3)],l.at(-1)].forEach((e,t)=>e&&a.push([e.x,17,t?8:10]));let u=s+30,d=74+(c.length-1)*62+24,f=Math.min(n*200/u,r*200/d);return{letters:i,stars:a,s:f,ox:(n*200-u*f)/2+15*f,oy:(r*200-d*f)/2}}(i,t,n,r);i.textAlign=`center`,i.lineJoin=`round`;for(let[e,t,n]of[[`#fff8ea`,21,3],[`#142a27`,12,5],[`#23413d`,12,0],[`gold`,2.5,0]]){i.lineWidth=t;for(let t of a){i.setTransform(s,0,0,s,c+t.x*s,l+(t.y+n)*s);let r=i.createLinearGradient(0,-48,0,4);r.addColorStop(0,`#fff0a6`),r.addColorStop(.45,`#ffcf47`),r.addColorStop(1,`#f59a23`),i.rotate(t.tilt),i.font=`700 ${t.size}px ${v5}`,i.fillStyle=i.strokeStyle=e===`gold`?r:e,i.strokeText(t.ch,0,0),i.fillText(t.ch,0,0)}i.setTransform(s,0,0,s,c,l+n*s),i.fillStyle=i.strokeStyle=e===`gold`?`#fff0a6`:e;for(let[e,t,n]of o)x5(i,e,t,n),i.stroke(),i.fill()}}(i,e,t,n);return a(),r.map=new Sc(i),r.map.colorSpace=yt,r.map.anisotropy=8,document.fonts.check(`700 60px ${v5}`,e)||document.fonts.load(`700 60px ${v5}`,e).then(()=>{a(),r.map.needsUpdate=!0},()=>{}),r}(t,n,r));let o=i.clone();o.position.y=r/2,e.add(o),a.s=Array.from({length:9},(t,n)=>I(e,.04,0,r/2,.05,n%2?`#fff6c4`:`#ffffff`,{unlit:!0,glow:1,shadow:!1}))},tick(e,t,i){e.s.forEach((e,a)=>{let o=(t*.45+a*.37)%1,s=Math.floor(t*.45+a*.37)+a*5;e.visible=i>.05,e.position.set(Math.sin(s*12.9)*(n/2-.15),r/2+Math.sin(s*7.3)*(r/2-.15),.05),e.scale.setScalar(.07*Math.sin(o*Math.PI)*i+.001)})}}}var C5=[yy,g2,o4,t3,C3,y6,yb,g8,yx,_5],w5={greenhouse:`Mandrake
lesson`,hogwarts:`Hogwarts
staircase`,burrow:`The
Burrow`,hagrid:`Hagrid's
hut`,myrtle:`Myrtle's
bathroom`,gringotts:`Gringotts
bank`,ministry:`Ministry
of Magic`,grimmauld:`12 Grimmauld
Place`,quidditch:`Quidditch
pitch`,office:`Dumbledore's
office`};for(let e of C5)e.cats=[...e.cats,[`sign`,`Room sign`]],e.catalog=[...e.catalog,S5(e.id,w5[e.id])].map(e=>({count:1,...e})),e.total=e.catalog.reduce((e,t)=>e+(t.optional?0:t.count),0);var T5=Object.fromEntries(C5.flatMap(e=>e.catalog).map(e=>[e.id,e])),E5=e=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,e7=`fill="currentColor" stroke="none"`,t7={greenhouse:E5(`<path d="M5 14h14l-2 8H7z" fill="currentColor"/><path d="M12 14V8"/><path d="M12 8c0-3.5-2.5-5.5-7-5.5C5 6 7.5 8 12 8zM12 9.5c0-2.5 2-4.5 6.5-4.5 0 3-2.5 4.5-6.5 4.5z" fill="currentColor" stroke-width="1"/>`),hogwarts:E5(`<path d="M2.5 21.5V17H8v-4.5h5.5V8H19V3.5h2.5v18z" fill="currentColor"/>`),burrow:E5(`<path d="M5 11.5V21h14V11.5"/><path d="M2.5 12 11 3.5l10.5 8.5" /><path d="M17 8V3.5"/><path d="M10 21v-5.5h4V21z" fill="currentColor"/>`),hagrid:E5(`<ellipse cx="12" cy="14" rx="9.5" ry="7.3"/><ellipse cx="12" cy="14" rx="4" ry="7.3"/><path d="M12 6.5c0-2 .8-3.5 3-4"/>`),myrtle:E5(`<path d="M4.5 21V10.5a7.5 7.5 0 0 1 15 0V21L17 18.8 14.5 21 12 18.8 9.5 21 7 18.8z"/><circle cx="9.3" cy="10.8" r="1.5" `+e7+`/><circle cx="14.7" cy="10.8" r="1.5" `+e7+`/>`),gringotts:E5(`<ellipse cx="9" cy="6" rx="6.5" ry="3"/><path d="M2.5 6v5c0 1.7 2.9 3 6.5 3M2.5 11v5c0 1.7 2.9 3 6.5 3M15.5 6v2.5"/><circle cx="16.5" cy="15.5" r="5.5" fill="currentColor"/>`),ministry:E5(`<path d="M6 21.5V5c0-1.7 2.7-2.5 6-2.5s6 .8 6 2.5v16.5zM4 21.5h16M6 7h12M12 7v10M6 12h12M6 17h12"/>`),grimmauld:E5(`<g `+e7+`><path d="M12 11.5c-3 0-6 3.3-6 6.3 0 2 1.3 3.2 3 3.2 1.2 0 2-.5 3-.5s1.8.5 3 .5c1.7 0 3-1.2 3-3.2 0-3-3-6.3-6-6.3z"/><ellipse cx="4.3" cy="11.5" rx="2" ry="2.7"/><ellipse cx="9" cy="6" rx="2.2" ry="3"/><ellipse cx="15" cy="6" rx="2.2" ry="3"/><ellipse cx="19.7" cy="11.5" rx="2" ry="2.7"/></g>`),quidditch:E5(`<circle cx="4.7" cy="10.5" r="3"/><circle cx="12" cy="5.5" r="3.5"/><circle cx="19.3" cy="10.5" r="3"/><path d="M4.7 13.5v8M12 9v12.5M19.3 13.5v8"/>`),office:E5(`<path d="M5.5 18 10 6.5C10.8 4.5 13 2.8 16.5 3l-1.8 3.5L18.5 18z" fill="currentColor"/><path d="M2 20.5c6 1.5 14 1.5 20 0"/>`)},n7={half:5,h:5.5},r7=.02,i7=(e,t)=>t%2?[e.size[2],e.size[1],e.size[0]]:e.size,a7=(e,t,n)=>[[e,t],[t,-e],[-e,-t],[-t,e]][(n%4+4)%4];function o7(e,t){let[n,r,i]=i7(e,t.r);return[t.x-n/2,t.y,t.z-i/2,t.x+n/2,t.y+r,t.z+i/2]}var s7=(e,t)=>e[0]<t[3]-r7&&t[0]<e[3]-r7&&e[1]<t[4]-r7&&t[1]<e[4]-r7&&e[2]<t[5]-r7&&t[2]<e[5]-r7,c7=([e,t,n,r,i,a])=>{let o=n7.half+r7;return e>=-o&&n>=-o&&r<=o&&a<=o&&t>=-.02&&i<=n7.h+r7};function l7(e,t){return(e.surfaces||[]).map(([e,n,r,i,a,o=9])=>{let[s,c]=a7(e,n,t.r),[l,u]=t.r%2?[i,r]:[r,i];return{parent:t.uid,y:t.y+a,clear:o,x0:t.x+s-l/2,x1:t.x+s+l/2,z0:t.z+c-u/2,z1:t.z+c+u/2}})}var u7={parent:null,y:0,clear:9,x0:-n7.half,x1:n7.half,z0:-n7.half,z1:n7.half};function d7(e,t){let n=[],r=t=>e.forEach(e=>{e.parent===t&&(n.push(e),r(e.uid))});return r(t),n}var f7=(e,t)=>t.map(t=>{let[n,r]=a7(t.x-e.x,t.z-e.z,-e.r);return{uid:t.uid,id:t.id,x:n,z:r,y:t.y-e.y,r:t.r-e.r}}),p7=(e,t)=>t.map(t=>{let[n,r]=a7(t.x,t.z,e.r);return{uid:t.uid,id:t.id,x:e.x+n,z:e.z+r,y:e.y+t.y,r:((e.r+t.r)%4+4)%4}});function m7(e,t,n){let r=e[t.id];if(r.kind===`sign`)return!0;let i=o7(r,t);return c7(i)?n.every(n=>{if(n.uid===t.parent||n.parent!==null&&n.parent===t.uid)return!0;let a=e[n.id];return a.kind===`sign`||r.kind===`rug`!=(a.kind===`rug`)||!s7(i,o7(a,n))}):!1}var h7=[];for(let e=-10;e<=10;e++)for(let t=-10;t<=10;t++)h7.push([e,t,Math.hypot(e,t)]);h7.sort((e,t)=>e[2]-t[2]);var g7=(e,t,n,r)=>((e,t,n)=>Math.min(n,Math.max(t,e)))(t+Math.round((e-t)/r)*r,t,n);function _7(e,t,n,r,i,a,o,s,c){let[l,u,d]=n,[f,p,m]=r,h=t=>m7(e,t,a)&&p7(t,o).every(t=>m7(e,t,a)),g=i(g7(l,u,d,s),g7(f,p,m,s));for(let[e,n,r]of h7){if(r*s>c)break;let a={...t,...i(g7(l+e*s,u,d,s),g7(f+n*s,p,m,s))};if(h(a))return{...a,ok:!0}}return{...t,...g,ok:!1}}function v7(e,t,n,r,i,a,o,s,c){let[l,,u]=i7(t,n.r),d=t.kind===`small`?.125:.25;return _7(e,{...n,parent:r.parent,y:r.y},[i,r.x0+l/2,r.x1-l/2],[a,r.z0+u/2,r.z1-u/2],(e,t)=>({x:e,z:t}),o,s,d,c)}function y7(e,t,n,r,i,a,o,s,c){let[l,u,d]=t.size,f=n7.half;return _7(e,{...n,parent:null,r},[i,-f+l/2,f-l/2],[a,0,t.door?0:n7.h-u],(e,t)=>r?{x:-f+d/2,z:e,y:t}:{x:e,z:-f+d/2,y:t},o,s,.125,c)}var b7=(e,t,n)=>{let[r,i,a]=i7(e,t);return r<=n.x1-n.x0+r7&&a<=n.z1-n.z0+r7&&i<=n.clear};function x7(e,t,n,r,i=[],{auto:a=!1}={}){let o=e[t.id],{o:s,d:c}=n,l=n7.half;if(o.kind===`wall`){let n=(-l-s[0])/c[0],a=(-l-s[2])/c[2],u=n<a,d=Math.min(n,a);return y7(e,o,t,+!!u,u?s[2]+c[2]*d:s[0]+c[0]*d,s[1]+c[1]*d,r,i,.75)}let u=u7,d=1/0,f,p,m=e=>{let t=(e-s[1])/c[1];return[t,s[0]+c[0]*t,s[2]+c[2]*t]};if([,f,p]=m(0),o.kind===`small`)for(let n of r)for(let r of l7(e[n.id],n)){let[e,n,i]=m(r.y);e<d&&n>=r.x0&&n<=r.x1&&i>=r.z0&&i<=r.z1&&b7(o,t.r,r)&&(d=e,u=r,f=n,p=i)}let h=t.r;return a&&o.kind===`floor`&&(h=+(f<p)),v7(e,o,{...t,r:h},u,f,p,r,i,o.kind===`small`?.6:1.25)}var $=n7.half,S7=.25,C7=new _r,w7=new ea;function T7(e,t,[n,r,i],a,o=.85){let s=new mc(new Ec(n,r,i),new gd({roughness:o}),t);for(let e=0;e<t;e++){let[t,n,r,i]=a(e);s.setMatrixAt(e,C7.makeTranslation(t,n,r)),s.setColorAt(e,w7.set(i))}s.receiveShadow=!0,e.add(s)}var E7=(e,t)=>e[(Math.imul(t+7,0x9e3779b1)>>>9)%e.length];function e9(e,t,n,r,i,a){let o=2*$/n;P(e,2*$+S7,.4,2*$+S7,-.125,-.46,-.125,t,{r:.04}),T7(e,n*n,[o-r,.08,o-r],e=>{let t=e%n,r=e/n|0;return[-$+o*(t+.5),-.04,-$+o*(r+.5),i(t,r,e)]},a)}function t9(e,t){for(let n of[0,1]){let r=new bi;r.rotation.y=n*Math.PI/2,t(r,n?S7/2:-.125,n),e.add(r)}}var n9=(e,t,n,r,i,a={})=>P(e,2*$+S7,n,S7,t,r,-$-S7/2,i,{r:.02,rough:.95,...a}),r9=(e,t,n,r)=>P(e,2*$+S7+.02,.1,.29,t,n,-$-S7/2,r,{r:.03}),i9={greenhouse(e){e9(e,`#5d5140`,8,.05,(e,t,n)=>E7([`#b9b39c`,`#aaa68f`,`#c4bda6`,`#9fa588`,`#b3ac96`],n),.95);let t=`#f1f4ea`;t9(e,(e,n,r)=>{n9(e,n,1.26,-.06,`#8d4f39`),T7(e,80,[.59,.21,.03],e=>{let t=e/16|0;return[-$+.625*(e%16+.5),.12+t*.24,-$,E7([`#b5674a`,`#a85c42`,`#c07554`,`#9d5a44`],e+r*99)]},.95),P(e,2*$+S7,.12,.37,n,1.2,-$-S7/2,`#d9d3bf`,{r:.03});for(let t=0;t<15;t++)I(e,.75,-$+.35+t*.67,1.35+t*7%5*.24,-$-.62,[`#6f9d62`,`#5c8a57`,`#83ad6c`][t%3],{s:[1,1.15,.35],rough:1,shadow:!1});P(e,2*$,n7.h-1.3,.04,0,1.3,-$-S7/2,`#d8f0e6`,{opacity:.42,rough:.08,r:.01});for(let n=0;n<=8;n++)P(e,.09,n7.h-1.3,.12,-$+n*1.25,1.3,-$-S7/2,t,{r:.02});[2.7,4.1].forEach(n=>P(e,2*$,.07,.1,0,n,-$-S7/2,t,{r:.02})),r9(e,n,n7.h-.02,t);for(let n=0;n<9;n++)F(e,0,.08,.28,-$+n*1.25,n7.h+.07,-$-S7/2,t,{seg:10})})},hogwarts(e){e9(e,`#4d463f`,8,.04,(e,t,n)=>(e+t)%2?E7([`#8c8375`,`#948a7a`],n):E7([`#b9ac93`,`#c2b59c`,`#b1a48c`],n),.7);let t=Math.round(n7.h/.5);t9(e,(e,n,r)=>{n9(e,n,n7.h+.06,-.06,`#8a7e6b`),T7(e,10*t,[.96,.46,.05],e=>{let t=e/10|0;return[-$+e%10+.5,t*.5+.25,-$-.005,E7([`#b3a68d`,`#a99c84`,`#bcaf96`,`#a3977f`,`#b0a28a`],e+r*53)]},.95),P(e,2*$,.35,.09,0,0,-$,`#94886f`,{r:.03}),r9(e,n,n7.h,`#cbbd9f`);for(let t=0;t<6;t++)P(e,.9,.42,S7,-$+.55+t*1.78,n7.h+.08,-$-S7/2,`#b3a68d`,{r:.03})})},burrow(e){P(e,2*$+S7,.4,2*$+S7,-.125,-.46,-.125,`#5f4027`,{r:.04}),T7(e,60,[1.97,.08,.8],e=>{let t=e/5|0;return[-$+e%5*2+1,-.04,-$+.833*(t+.5),E7([`#b98552`,`#ad7a49`,`#c4915d`,`#a57141`,`#b47f4d`],e)]},.75),t9(e,(e,t,n)=>{n9(e,t,n7.h+.02,-.06,`#eec98d`),T7(e,25,[.385,1.7,.04],e=>[-$+.4*(e+.5),.85,-$,E7([`#8fae7e`,`#86a676`,`#98b688`,`#a3b27a`],e+n*31)],.95),P(e,2*$,.1,.09,0,1.7,-$,`#7a5230`,{r:.02}),P(e,2*$,.18,.08,0,0,-$,`#7a5230`,{r:.02}),[-3.4,.1,3.3].forEach((t,n)=>P(e,.24,n7.h-1.75,.05,t,1.78,-$,`#7a5230`,{r:.02,rot:[0,0,[.03,-.035,.025][n]]}));for(let n=0;n<10;n++)P(e,1.06,.2,.37,-$+n+.5+t*.5,n7.h-.04+n*5%4*.03,-$-S7/2,E7([`#7a5230`,`#86592f`,`#6d4a2c`],n),{r:.03,rot:[0,0,n%2?.035:-.03]})})},hagrid(e){P(e,2*$+S7,.4,2*$+S7,-.125,-.46,-.125,`#4a3524`,{r:.04}),T7(e,40,[2.46,.08,.96],e=>{let t=e/4|0;return[-$+e%4*2.5+1.25,-.04,-$+t+.5,E7([`#8d6a48`,`#81603f`,`#967250`,`#7a5a3b`],e)]},.95),t9(e,(e,t,n)=>{n9(e,t,n7.h+.06,-.06,`#6f6a60`);let r=new mc(new ad(1,12,8),new gd({roughness:.95}),117);for(let e=0;e<117;e++){let t=e/13|0,i=-$+.385+e%13*.769,a=.34+t*.66;C7.makeScale(.36+e*7%5*.012,.3,.05),C7.setPosition(i,a+e*5%3*.03,-$-.01),r.setMatrixAt(e,C7),r.setColorAt(e,w7.set(E7([`#a39c8c`,`#948d7e`,`#b0a897`,`#8b8578`,`#9d9482`],e+n*41)))}r.receiveShadow=!0,e.add(r),P(e,2*$,.22,.1,0,0,-$,`#5f442d`,{r:.03}),[-4.85,4.85].forEach(t=>P(e,.26,n7.h,.1,t,0,-$,`#5f442d`,{r:.03}));for(let n=0;n<8;n++)P(e,1.32,.3,.45,-$+.625+n*1.25+t*.5,n7.h-.04,-$-S7/2,E7([`#6b4d33`,`#5f442d`,`#775739`],n),{r:.06,rot:[0,0,n%2?.03:-.03]})})},myrtle(e){e9(e,`#4f5a56`,10,.03,(e,t,n)=>(e+t)%2?E7([`#5f7f7a`,`#587670`,`#668781`],n):E7([`#d5dcd2`,`#c9d2c8`,`#dde3d9`],n),.22),t9(e,(e,t,n)=>{n9(e,t,n7.h+.06,-.06,`#b7c4b8`),T7(e,112,[.6,.36,.03],e=>{let t=e/16|0;return[-$+.625*(e%16+.5),.39+t*.385,-$,E7([`#7fa9a0`,`#88b1a8`,`#76a097`,`#8fb8ae`,`#6c948b`],e+n*67)]},.2),P(e,2*$,.2,.08,0,0,-$,`#55706a`,{r:.03}),P(e,2*$,.12,.1,0,2.9,-$,`#e6ebe0`,{r:.03}),P(e,2*$,.05,.07,0,3.05,-$,`#55706a`,{r:.02}),P(e,2*$,.16,.1,0,n7.h-.2,-$,`#d9e0d4`,{r:.04}),r9(e,t,n7.h,`#e6ebe0`)})},gringotts(e){e9(e,`#5a4a3a`,8,.025,(e,t,n)=>(e+t)%2?E7([`#8f8478`,`#968b7f`,`#887d71`],n):E7([`#f1ece1`,`#e9e3d6`,`#f5f1e8`],n),.14),t9(e,(e,t)=>{n9(e,t,n7.h+.06,-.06,`#e6dfd0`),r9(e,t,n7.h,`#e0a93a`),P(e,2*$,.35,.09,0,0,-$,`#a89c8a`,{r:.03}),T7(e,12,[1.46,3.2,.03],e=>[-$+.833+e%6*1.667,e<6?2.05:5.75,-$,E7([`#f3eee3`,`#ece5d7`,`#efe9dc`],e)],.2);for(let t=0;t<=6;t++){let n=Math.max(-$+.08,Math.min($-.08,-$+t*1.667));P(e,.13,n7.h-.3,.06,n,.3,-$,`#cbbfa9`,{r:.02})}[3.8,n7.h-.45].forEach(t=>{P(e,2*$,.14,.09,0,t,-$,`#cbbfa9`,{r:.03}),P(e,2*$,.04,.11,0,t+.05,-$,`#e0a93a`,{r:.015})})})},ministry(e){e9(e,`#2c211b`,10,.02,(e,t,n)=>(e+t)%2?E7([`#7d6350`,`#846a56`,`#775d4b`],n):E7([`#947863`,`#9b7f69`,`#8d725d`],n),.16),t9(e,(e,t,n)=>{n9(e,t,n7.h+.06,-.06,`#1b3f3b`),r9(e,t,n7.h,`#dba53a`),T7(e,120,[.8,.62,.03],e=>[-$+.8333*(e%12+.5),.35+(e/12|0)*.65,-$,E7([`#2c625a`,`#316b62`,`#285a53`,`#35736a`,`#2a5e58`],e+n*131)],.14),P(e,2*$,.3,.09,0,0,-$,`#1b3f3b`,{r:.03}),P(e,2*$,1,.05,0,6.8,-$,`#1f5a78`,{r:.02}),[6.75,7.75].forEach(t=>P(e,2*$,.09,.1,0,t,-$,`#dba53a`,{r:.02}));for(let t=0;t<12;t++)P(e,.26,.26,.03,-$+.8333*(t+.5),7.17,-$+.04,`#dba53a`,{r:.02,rot:[0,0,t%2?Math.PI/4:0]})})},grimmauld(e){e9(e,`#1f1815`,10,.02,(e,t,n)=>E7([`#6a5145`,`#604a3f`,`#73594b`,`#665043`,`#5a463c`],n),.6),t9(e,(e,t,n)=>{n9(e,t,n7.h+.06,-.06,`#4d6158`),r9(e,t,n7.h,`#3a2c29`);for(let t=0;t<10;t++)P(e,.5,n7.h-2,.012,-$+.5+t,1.95,-$,`#566c61`,{r:.004,rough:1});T7(e,90,[.12,.12,.012],e=>[-$+.5+e%10,2.4+(e/10|0)*.55,-$+.012,`#8a9a8c`],.8),P(e,2*$,1.9,.05,0,0,-$,`#4a352f`,{r:.01,rough:.6}),T7(e,10,[.78,1.25,.03],e=>[-$+.5+e,1.03,-$+.05,E7([`#5a4138`,`#543c34`,`#614740`],e+n*13)],.5),P(e,2*$,.3,.1,0,0,-$,`#3a2c29`,{r:.03}),P(e,2*$,.12,.13,0,1.86,-$,`#3a2c29`,{r:.03}),P(e,2*$,.25,.1,0,n7.h-.25,-$,`#3a2c29`,{r:.03})})},quidditch(e){e9(e,`#6b4f36`,20,0,(e,t,n)=>(e/2|0)%2?E7([`#7fb35c`,`#7bae58`,`#83b760`],n):E7([`#6fa34f`,`#6b9e4b`,`#73a753`],n),1),t9(e,(e,t,n)=>{let r=-$,i={rough:1,shadow:!1},a=(t,n,a,o,s,c,l)=>I(e,t,n,a,r,o,{...i,half:!0,s:[s,c,l]});if(n9(e,t,n7.h+.06,-.06,`#a5d3ea`),P(e,2*$,2.6,.012,0,0,r,`#c6e4ee`,{...i,r:.004}),r9(e,t,n7.h,`#f4f8f4`),[[-3.2,1.7,3.6],[.4,2.1,3.3],[3.3,1.65,3.9]].forEach(([e,t,n],r)=>a(t,e,0,[`#8fb5a8`,`#9bbfb0`,`#86ad9f`][r],1,n/t,.03)),[[-3.6,1.35,2.2],[-1.2,1.7,1.9],[1.6,1.8,2.3],[3.7,1.25,1.8]].forEach(([e,t,n],r)=>a(t,e,0,[`#6f9d68`,`#7ba872`,`#699662`,`#78a46e`][r],1,n/t,.045)),(n?[[-3.4,8.2,.9],[.6,8.4,.7],[3.6,7.6,1]]:[[-3.6,8.1,1],[-.6,8.4,.7]]).forEach(t=>((t,n,a)=>[[-.55,0,.36],[0,.12,.5],[.55,0,.38]].forEach(([o,s,c])=>I(e,c*a,t+o*a,n+s*a,r,`#f7fbfa`,{...i,s:[1.2,.7,.06]})))(...t)),!n){a(1.9,2.9,0,`#7f9a8c`,1,2.5,.035);let t=`#8d8f9c`,n=(n,a,o,s)=>{P(e,o*2,s,.05,n,a,r+.05,t,{...i,r:.01}),F(e,0,o*1.35,o*3.2,n,a+s,r+.05,`#5a6076`,{...i,seg:12,s:[1,1,.12]}),[.45,.7].forEach(t=>P(e,.05,.1,.06,n,a+s*t,r+.055,`#ffe9a8`,{...i,r:.01,glow:.5}))};P(e,1.9,.75,.05,2.95,4.35,r+.04,t,{...i,r:.01}),n(2.05,4.3,.16,1.3),n(2.5,4.4,.2,1.7),n(3,4.5,.28,2.15),n(3.5,4.4,.17,1.55),n(3.9,4.2,.2,1.15)}P(e,2*$,.75,.05,0,0,r,`#8a5f3a`,{r:.02});for(let t=0;t<20;t++)P(e,.42,.68,.03,-$+.25+t*.5,.02,r+.04,t%2?`#a87a4c`:`#b58756`,{r:.02})})},office(e){e9(e,`#3a2a20`,10,.02,(e,t,n)=>E7([`#9a7350`,`#8f6a49`,`#a57d59`,`#946e4d`,`#87633f`],n),.45),t9(e,(e,t,n)=>{n9(e,t,n7.h+.06,-.06,`#a8957c`),r9(e,t,n7.h,`#d2a044`),T7(e,120,[.97,.53,.03],e=>{let t=e/10|0,r=t%2?.25:-.25;return[Math.max(-$+.49,Math.min($-.49,-$+.5+e%10+r)),.45+t*.55,-$+(t%2?0:.002),E7([`#c9b697`,`#c2ae8e`,`#d0bea1`,`#bba686`,`#cbb899`],e+n*131)]},.95),P(e,2*$,.32,.1,0,0,-$,`#5c3822`,{r:.03}),P(e,2*$,.95,.06,0,6.95,-$,`#3d3a72`,{r:.02}),[6.9,7.85].forEach(t=>P(e,2*$,.09,.11,0,t,-$,`#d2a044`,{r:.02}));for(let t=0;t<12;t++){let n=-$+.42+t*.833,r=7.4+(t%2?.1:-.1);[0,1].forEach(i=>P(e,.2-t%3*.03,.2-t%3*.03,.02,n,r-.1+t%3*.015,-$+.04,`#f0cd7a`,{r:.01,rot:[0,0,i*Math.PI/4]}))}})}},a9=location.hostname===`maryna-ux.github.io`,o9=[];function s9(e,t){a9&&(o9?o9.push([e,t]):window.goatcounter.count({path:e,title:t,event:!0}))}if(a9){let e=document.createElement(`script`);e.dataset.goatcounter=`https://potterbox.goatcounter.com/count`,e.dataset.goatcounterSettings=JSON.stringify({title:`Potterbox`}),e.src=`https://gc.zgo.at/count.v5.js`,e.crossOrigin=`anonymous`,e.integrity=`sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ`,e.async=!0,e.onload=()=>{let e=o9;o9=null,e.forEach(e=>s9(...e))},e.onerror=()=>{o9={push(){}}},document.head.append(e)}var c9=Math.PI*2,l9=(e,t)=>{let n=document.createElement(`canvas`);n.width=n.height=e;let r=n.getContext(`2d`);return r.translate(e/2,e/2),t(r,e/2),n},u9=(e,t)=>l9(96,(n,r)=>{let i=n.createRadialGradient(0,0,0,0,0,r);i.addColorStop(0,t),i.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=i,n.fillRect(-r,-r,r*2,r*2);let a=r*.86,o=a*.13;n.fillStyle=e,n.beginPath(),n.moveTo(0,-a),n.quadraticCurveTo(o,-o,a,0),n.quadraticCurveTo(o,o,0,a),n.quadraticCurveTo(-o,o,-a,0),n.quadraticCurveTo(-o,-o,0,-a),n.fill()}),d9=.44,f9=d9*3,p9=.5,m9=[[`Dm`,`A5:1 F5:.5 D5:.5 E5:1`],[`Dm`,`F5:2 D5:1`],[`Bb`,`D6:1 Bb5:.5 F5:.5 G5:1`],[`Bb`,`F5:3`],[`Gm`,`G5:1 Bb5:.5 D6:.5 C#6:1`],[`Gm`,`D6:2 Bb5:1`],[`A`,`A5:1 G5:.5 E5:.5 C#5:1`],[`A`,`E5:3`],[`Dm`,`A5:1 F5:.5 D5:.5 E5:1`],[`F`,`F5:1 A5:1 C6:1`],[`Bb`,`D6:1.5 C6:.5 Bb5:1`],[`Eb`,`G5:2 Bb5:1`],[`Gm`,`A5:.5 Bb5:.5 A5:.5 G5:.5 D5:1`],[`A`,`E5:1 G5:1 C#5:1`],[`Dm`,`D5:3`],[`Dm`,`-:3`],[`F`,`C6:1.5 A5:.5 F5:1`],[`C`,`G5:1 E5:1 G5:1`],[`Gm`,`Bb5:1.5 G5:.5 D5:1`],[`Dm`,`F5:3`],[`Bb`,`D5:.5 F5:.5 Bb5:1 D6:1`],[`F`,`C6:2 A5:1`],[`Eb`,`Bb5:1 G5:1 Eb5:1`],[`A`,`E5:3`],[`Dm`,`D6:1 A5:.5 F5:.5 A5:1`],[`Bb`,`Bb5:2 F5:1`],[`Gm`,`G5:.5 A5:.5 Bb5:1 D6:1`],[`Eb`,`Eb6:2 D6:1`],[`A`,`C#6:1 A5:1 G5:1`],[`A`,`E5:1 F5:.5 E5:.5 C#5:1`],[`Dm`,`D5:3`],[`Dm`,`-:3`]],h9={Dm:[`D3`,`F4`,`A4`],Bb:[`Bb2`,`D4`,`F4`],Gm:[`G2`,`D4`,`Bb4`],A:[`A2`,`E4`,`C#4`],F:[`F2`,`C4`,`A4`],C:[`C3`,`E4`,`G4`],Eb:[`Eb3`,`G4`,`Bb4`]};function g9(e){let[,t,n,r]=/^([A-G])([#b]?)(\d)$/.exec(e);return 440*2**(({C:0,D:2,E:4,F:5,G:7,A:9,B:11}[t]+(n===`#`?1:n===`b`?-1:0)+(r-4)*12-9)/12)}var _9=e=>e.split(` `).map(e=>{let[t,n]=e.split(`:`);return[t,+n]});function v9(e,t,n,r,i,a,o,s=`sine`){let c=e.createOscillator(),l=e.createGain();c.type=s,c.frequency.value=n,l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(i,r+a),l.gain.exponentialRampToValueAtTime(1e-4,r+o),c.connect(l).connect(t),c.start(r),c.stop(r+o+.02)}function y9(e,t,n,r,i,a=1.9){v9(e,t,n,r,i,.006,a),v9(e,t,n*2,r,i*.22,.004,a*.5),v9(e,t,n*4,r,i*.16,.003,.22)}function b9(e,t,n,r){let[i,a]=m9[n%m9.length],[o,...s]=h9[i].map(g9),c=Math.floor(n/m9.length)%2;v9(e,t,o,r,.09,.03,f9*1.1,`triangle`),s.forEach(n=>{v9(e,t,n,r,.014,f9*.5,f9*1.35,`triangle`),[1,2].forEach(i=>y9(e,t,n,r+i*d9,.022,.9))});let l=r;for(let[n,r]of _9(a))n!==`-`&&(y9(e,t,g9(n),l,.15),c&&y9(e,t,g9(n)*2,l+.012,.035,1.1)),l+=r*d9}var x9,S9,C9=!1,w9=0,T9=0,E9=0,eS=0,tS=()=>document.visibilityState===`visible`;function nS(){for(;T9<x9.currentTime+1.5;)b9(x9,S9,w9++,T9),T9+=f9}function rS(){x9||(x9=new AudioContext,S9=function(e){let t=e.createGain(),n=e.createGain(),r=e.createConvolver(),i=Math.floor(e.sampleRate*2.4),a=e.createBuffer(2,i,e.sampleRate);for(let e=0;e<2;e++){let t=a.getChannelData(e);for(let e=0;e<i;e++)t[e]=(Math.random()*2-1)*(1-e/i)**3}return r.buffer=a,n.gain.value=.35,t.connect(e.destination),t.connect(r).connect(n).connect(e.destination),t}(x9),S9.gain.value=1e-4,document.addEventListener(`visibilitychange`,()=>{C9&&(tS()?rS():iS())})),clearTimeout(eS),clearInterval(E9),x9.resume(),T9=Math.max(T9,x9.currentTime+.08),nS(),E9=setInterval(nS,400),S9.gain.cancelScheduledValues(x9.currentTime),S9.gain.setTargetAtTime(p9,x9.currentTime,.25)}function iS(){clearInterval(E9),S9.gain.cancelScheduledValues(x9.currentTime),S9.gain.setTargetAtTime(1e-4,x9.currentTime,.12),eS=setTimeout(()=>x9.suspend(),700)}var aS=e=>document.getElementById(e),oS=`roombox.prefs`,sS=e=>`roombox.${e}.v1`,cS=matchMedia(`(prefers-reduced-motion: reduce)`).matches,lS=aS(`stage`),uS=new x0({canvas:lS,antialias:!0,alpha:!0});uS.setPixelRatio(Math.min(devicePixelRatio,2)),uS.shadowMap.enabled=!0,uS.shadowMap.type=1,uS.shadowMap.autoUpdate=!1,uS.toneMapping=7;var dS=new na;dS.environment=new th(uS).fromScene(new S0,.04).texture;var fS=new hf(`#fff6e6`,`#c89f7a`,1),pS=new ap(`#fff`,1);pS.position.set(7,13,9),pS.castShadow=!0,pS.shadow.mapSize.set(2048,2048),Object.assign(pS.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:34}),pS.shadow.normalBias=.03,pS.shadow.radius=4,dS.add(fS,pS);var mS=Array.from({length:7},()=>{let e=new np(`#fff`,0,9,1.6);return dS.add(e),e}),hS=new rp(-1,1,1,-1,.1,90),gS={az:Math.PI/4,el:.56,zoom:1,px:0,py:0,scale:50};function _S(){let e=innerWidth,t=innerHeight,n=e<=1e3,r=aS(`box`).offsetHeight,i=n?195:64;gS.scale=Math.min((e-20)/14.9,(t-r-i)/(7.9+n7.h*.85))*gS.zoom,gS.zoom===1&&(gS.px=gS.py=0);let a=gS.scale,o=(t-r+i)/2-t/2;hS.left=-e/2/a+gS.px,hS.right=e/2/a+gS.px,hS.top=(t/2+o)/a+gS.py,hS.bottom=-(t/2-o)/a+gS.py;let s=Math.cos(gS.el);hS.position.set(Math.sin(gS.az)*s,Math.sin(gS.el),Math.cos(gS.az)*s).multiplyScalar(40),hS.position.y+=n7.h/2-.4,hS.lookAt(0,n7.h/2-.4,0),hS.updateProjectionMatrix(),hS.updateMatrixWorld()}function vS(){uS.setSize(innerWidth,innerHeight,!1),_S()}function yS(e,t,n){let r=bn.clamp(gS.zoom*e,1,3.5),i=r/gS.zoom,a=gS.scale,o=(t-innerWidth/2)/a,s=(innerHeight/2-n)/a;gS.px=bn.clamp(gS.px+o*(1-1/i),-7,7),gS.py=bn.clamp(gS.py+s*(1-1/i),-6,6),gS.zoom=r,_S()}var bS=[],xS=1,SS=[],CS=null,wS=null,TS=0,ES=!1,eC=``,tC=!0,nC=!1,rC=C5[0],iC=null,aC={},oC=new Map,sC=e=>e.filter(e=>!T5[e.id].optional).length,cC=e=>T5[e].count-bS.filter(t=>t.id===e).length,lC=e=>bS.find(t=>t.uid===e),uC=()=>JSON.stringify(bS);function dC(e){let t=oC.get(e.uid);if(!t){let n=new bi,r=new bi,i={seed:e.uid*1.7};n.add(r),T5[e.id].build(r,i),n.userData.uid=e.uid,n.position.set(e.x,e.y,e.z),n.rotation.y=e.r*Math.PI/2,dS.add(n),t={root:n,body:r,p:i,k:+!!e.on,pop:1,red:!1},oC.set(e.uid,t)}return t}function fC(){for(let[e,t]of oC)lC(e)||(dS.remove(t.root),oC.delete(e),t.root.traverse(e=>{e.isInstancedMesh&&e.dispose()}));bS.forEach(dC),CS&&!lC(CS)&&(CS=null)}function pC(e){bS=JSON.parse(e),fC(),xC()}function mC(e){SS.push(e),SS.length>60&&SS.shift(),sC(bS)===rC.total&&sC(JSON.parse(e))<rC.total&&(TS=eT+5,CC(rC.done),vC([523,659,784,1047])),xC()}var hC=e=>{try{return JSON.parse(localStorage.getItem(e))}catch{return null}};function gC(e){rC=C5.find(t=>t.id===e)||C5[0],oC.forEach(e=>dS.remove(e.root)),oC.clear(),iC&&(dS.remove(iC),iC.traverse(e=>{e.isInstancedMesh&&(e.geometry.dispose(),e.material.dispose(),e.dispose())})),n7.h=rC.height,iC=function(e){let t=new bi;return i9[e](t),t}(rC.id),dS.add(iC),document.body.style.setProperty(`--day`,rC.day),document.body.style.setProperty(`--dark`,rC.night),document.title=`Potterbox: ${rC.name}`,SS=aC[rC.id]||=[],eC=rC.cats[0][0],CS=null,TS=0,gS.zoom=1,gS.az=Math.PI/4,gS.el=.56,function(){if(bC[rC.catalog[0].id])return;let e=new x0({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setSize(176,176),e.toneMapping=7;let t=new na,n=new th(e);t.environment=n.fromScene(new S0,.04).texture,t.environmentIntensity=.45;let r=new ap(`#fff`,1.8);r.position.set(3,6,5),t.add(r,new hf(`#fff`,`#d8b792`,.6));let i=new rp(-1,1,1,-1,.1,60);for(let n of rC.catalog){let r=new bi,a={seed:1};n.build(r,a),n.tick?.(a,1,+!!n.on),t.add(r);let[o,s,c]=n.size,l=Math.hypot(o,s,c)/2*(n.kind===`rug`?.8:.97);i.left=i.bottom=-l,i.right=i.top=l,i.updateProjectionMatrix(),n.kind===`sign`?i.position.set(0,s/2,20):i.position.set(n.kind===`wall`?8:12,11+s/2,17),i.lookAt(0,s/2,0),e.render(t,i),bC[n.id]=e.domElement.toDataURL(),t.remove(r)}n.dispose(),e.dispose(),e.forceContextLoss()}(),(bS=function(e){let t=new Set(rC.catalog.map(e=>e.id)),n=(hC(sS(e))?.items||[]).filter(e=>t.has(e.id)&&[e.x,e.y,e.z].every(Number.isFinite)),r=n.filter(e=>e.parent===null||n.some(t=>t.uid===e.parent));return xS=Math.max(xS,...r.map(e=>e.uid+1)),r}(rC.id)).forEach(dC),aS(`scenes`).replaceChildren(...C5.map(e=>{let t=document.createElement(`button`);return t.innerHTML=t7[e.id],t.append(e.name),t.dataset.scene=e.id,t.setAttribute(`aria-pressed`,e===rC),t.onclick=()=>{e!==rC&&!wS&&(gC(e.id),s9(`scene-${e.id}`,`Scene: ${e.name}`))},t})),aS(`cards`).scrollLeft=0,xC(),_S(),bS.length||CC(`Drag things out of the box and into the room. Press R to rotate`)}var _C;function vC(e,t=.12){if(tC)try{(_C||=new AudioContext).resume(),e.forEach((e,n)=>{let r=_C.createOscillator(),i=_C.createGain(),a=_C.currentTime+n*.09;r.type=`triangle`,r.frequency.setValueAtTime(e,a),i.gain.setValueAtTime(1e-4,a),i.gain.exponentialRampToValueAtTime(.13,a+.01),i.gain.exponentialRampToValueAtTime(1e-4,a+t+.08),r.connect(i).connect(_C.destination),r.start(a),r.stop(a+t+.1)})}catch{}}var yC={pick:()=>vC([420]),drop:()=>vC([240,330]),nope:()=>vC([180,140]),turn:()=>vC([520],.05),stow:()=>vC([330,220])},bC={};function xC(){aS(`progress`).textContent=`${sC(bS)} of ${rC.total} unpacked`,aS(`undo`).disabled=!SS.length,aS(`clear`).disabled=!bS.length,aS(`night`).setAttribute(`aria-pressed`,ES),aS(`sound`).setAttribute(`aria-pressed`,tC),aS(`music`).setAttribute(`aria-pressed`,nC),aS(`music`).title=nC?`Music is on. Click to stop`:`Music is off. Click to play`,document.body.classList.toggle(`night`,ES),aS(`tabs`).replaceChildren(...rC.cats.map(([e,t])=>{let n=document.createElement(`button`),r=rC.catalog.filter(t=>t.cat===e).reduce((e,t)=>e+cC(t.id),0);n.role=`tab`,n.setAttribute(`aria-selected`,e===eC),n.append(t);let i=document.createElement(`span`);return i.textContent=r||`✓`,n.append(i),n.onclick=()=>{eC=e,xC(),aS(`cards`).scrollLeft=0},n}));let e=rC.catalog.filter(e=>e.cat===eC&&cC(e.id)>0).map(e=>{let t=document.createElement(`button`),n=new Image,r=cC(e.id);if(t.className=`card`,t.dataset.id=e.id,n.src=bC[e.id],n.alt=``,t.append(n,e.name),r>1){let e=document.createElement(`b`);e.textContent=`×${r}`,t.append(e)}return t});if(!e.length){let t=document.createElement(`p`);t.className=`empty`,t.textContent=`All unpacked here. Drag something back to the box to store it.`,e.push(t)}aS(`cards`).replaceChildren(...e);let t=lC(CS),n=t&&T5[t.id].act;aS(`menu`).hidden=!t||!!wS,t&&(aS(`menuName`).textContent=T5[t.id].name,aS(`mAct`).hidden=!n,n&&(aS(`mAct`).textContent=n[+t.on]),aS(`mTurn`).hidden=tw(T5[t.id])),function(){try{localStorage.setItem(sS(rC.id),JSON.stringify({items:bS})),localStorage.setItem(oS,JSON.stringify({night:ES,soundOn:tC,scene:rC.id}))}catch{}}()}var SC;function CC(e){aS(`toast`).textContent=e,aS(`toast`).classList.add(`show`),clearTimeout(SC),SC=setTimeout(()=>aS(`toast`).classList.remove(`show`),3200)}var wC=e=>{CS=e,xC()};function TC(e){let t=lC(e);if(!t||!T5[t.id].act)return;let n=uC();t.on=!t.on,yC.turn(),t.on&&T5[t.id].shriek&&function(){if(tC)try{(_C||=new AudioContext).resume();let e=_C.currentTime,t=_C.createOscillator(),n=_C.createOscillator(),r=_C.createGain(),i=_C.createGain();t.type=`sawtooth`,t.frequency.setValueAtTime(700,e),t.frequency.linearRampToValueAtTime(1150,e+.15),t.frequency.linearRampToValueAtTime(800,e+.9),n.frequency.value=17,r.gain.value=90,n.connect(r).connect(t.frequency),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(.035,e+.05),i.gain.exponentialRampToValueAtTime(1e-4,e+.95),t.connect(i).connect(_C.destination),t.start(e),n.start(e),t.stop(e+1),n.stop(e+1)}catch{}}(),mC(n)}function EC(e){let t=uC(),n=new Set([e,...d7(bS,e).map(e=>e.uid)]);bS=bS.filter(e=>!n.has(e.uid)),CS=null,fC(),yC.stow(),mC(t)}function ew(e,t){for(let n of[e,...p7(e,t)]){let t=lC(n.uid);t.x=n.x,t.y=n.y,t.z=n.z,t.r=n.r,n===e&&(t.parent=n.parent)}}var tw=e=>e.kind===`wall`||e.kind===`sign`;function nw(e){let t=lC(e);if(!t||tw(T5[t.id]))return;let n=f7(t,d7(bS,e)),r=new Set([e,...n.map(e=>e.uid)]),i=bS.filter(e=>!r.has(e.uid));for(let e of[1,2,3]){let r=x7(T5,{...t,r:(t.r+e)%4},lw(t.x,t.y,t.z),i,n);if(r.ok&&r.parent===t.parent){let e=uC();ew(r,n),yC.turn(),mC(e);return}}yC.nope(),CC(`Not enough space to turn here`)}var rw=e=>{let t=oC.get(e);t&&(t.pop=0),yC.drop()},iw=new xp,aw=new j,ow=new M,sw=(e,t)=>(aw.set(e/innerWidth*2-1,1-t/innerHeight*2),iw.setFromCamera(aw,hS),iw.ray),cw=e=>({o:e.origin.toArray(),d:e.direction.toArray()}),lw=(e,t,n)=>{let r=hS.getWorldDirection(new M);return{o:[e-r.x*40,t-r.y*40,n-r.z*40],d:r.toArray()}},uw=(e,t,n)=>(ow.set(e,t,n).project(hS),[(ow.x+1)/2*innerWidth,(1-ow.y)/2*innerHeight]),dw=new rc(new rd(1,1),new fs({transparent:!0,opacity:.45,depthWrite:!1}));dw.renderOrder=2,dw.visible=!1,dS.add(dw);var fw=new gd({color:`#e5544d`,transparent:!0,opacity:.6,roughness:.8});function pw(e,t){e.red!==t&&(e.red=t,e.root.traverse(e=>{e.isMesh&&(t?(e.userData.mat=e.material,e.material=fw):e.material=e.userData.mat)}))}var mw=new M;function hw(e,t){let n=innerWidth/2/gS.scale*gS.zoom-T5[e.id].size[0]/2,r=bn.clamp(e.x,-n,n);t.quaternion.copy(hS.quaternion),t.position.set(0,n7.h/2-.4,0).addScaledVector(mw.setFromMatrixColumn(hS.matrixWorld,0),r).addScaledVector(mw.setFromMatrixColumn(hS.matrixWorld,1),e.y).addScaledVector(mw.setFromMatrixColumn(hS.matrixWorld,2),22)}function gw(e,t,n,r,i){let a=lC(e),o=T5[a.id];if(CS=null,wS={uid:e,isNew:r,before:i,x:t,y:n,auto:r,rels:f7(a,d7(bS,e)),place:null},r)wS.off=[0,tw(o)?o.size[1]/2*gS.scale*Math.cos(gS.el):o.size[1]*.4*gS.scale];else{let r=o.kind===`sign`?uw(...oC.get(e).root.position):uw(a.x,a.y,a.z);wS.off=[r[0]-t,r[1]-n]}document.body.classList.add(`dragging`),aS(`menu`).hidden=!0,yC.pick()}var _w=e=>e>aS(`box`).getBoundingClientRect().top;function vw(e,t){wS.x=e,wS.y=t;let n=lC(wS.uid),r=new Set([wS.uid,...wS.rels.map(e=>e.uid)]),i=T5[n.id].kind===`sign`?function(e,t,n){let[r,i]=T5[e.id].size,a=hS,o=bn.clamp,s=a.left+t/innerWidth*(a.right-a.left),c=a.top-n/innerHeight*(a.top-a.bottom);return{...e,x:o(s,a.left+r/2,a.right-r/2),y:o(c,a.bottom,a.top-i),z:0,r:0,parent:null,ok:!0}}(n,e+wS.off[0],t+wS.off[1]):x7(T5,{...n},cw(sw(e+wS.off[0],t+wS.off[1])),bS.filter(e=>!r.has(e.uid)),wS.rels,{auto:wS.auto});wS.place=i,ew(i,wS.rels);let a=_w(t);r.forEach(e=>{let t=oC.get(e);pw(t,!i.ok&&!a),t.root.visible=!a})}function yw(e,t,n){let r=wS;if(wS=null,document.body.classList.remove(`dragging`),[r.uid,...r.rels.map(e=>e.uid)].forEach(e=>{let t=oC.get(e);pw(t,!1),t.root.visible=!0}),!n&&_w(t)){if(r.isNew)return pC(r.before);let e=new Set([r.uid,...r.rels.map(e=>e.uid)]);return bS=bS.filter(t=>!e.has(t.uid)),fC(),yC.stow(),mC(r.before)}if(n||!r.place?.ok)return!n&&r.place&&(yC.nope(),CC(`It does not fit there`)),pC(r.before);CS=r.uid,rw(r.uid),mC(r.before)}var bw=new Map,xw=null,Sw=0,Cw={t:0,uid:null};function ww(e,t){if(bw.delete(e.pointerId),bw.size<2&&(Sw=0),wS)yw(e.clientX,e.clientY,t);else if(xw&&!xw.moved&&!xw.card&&!t){let e=performance.now();xw.uid&&Cw.uid===xw.uid&&e-Cw.t<350&&TC(xw.uid),Cw={t:e,uid:xw.uid},wC(xw.uid)}xw?.card||(xw=null)}function Tw(){let e=lC(wS.uid);tw(T5[e.id])||(wS.auto=!1,e.r=(e.r+1)%4,yC.turn(),vw(wS.x,wS.y))}function Ew(){!wS&&SS.length&&(pC(SS.pop()),yC.turn())}lS.addEventListener(`pointerdown`,e=>{if(!(e.button===2||wS)){if(lS.setPointerCapture(e.pointerId),bw.set(e.pointerId,[e.clientX,e.clientY]),bw.size===2){xw=null;let[e,t]=[...bw.values()];Sw=Math.hypot(e[0]-t[0],e[1]-t[1])}else xw={x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY,uid:e.button===1?null:function(e,t){sw(e,t);let n=iw.intersectObjects([...oC.values()].map(e=>e.root),!0).find(e=>e.object.visible)?.object;for(;n&&n.userData.uid===void 0;)n=n.parent;return n?n.userData.uid:null}(e.clientX,e.clientY),pan:e.button===1||e.shiftKey,moved:!1}}}),aS(`cards`).addEventListener(`pointerdown`,e=>{let t=e.target.closest(`.card`);t&&e.button===0&&!wS&&(xw={card:t.dataset.id,x:e.clientX,y:e.clientY,touch:e.pointerType!==`mouse`,moved:!1})}),addEventListener(`pointermove`,e=>{if(bw.has(e.pointerId)&&bw.set(e.pointerId,[e.clientX,e.clientY]),bw.size===2){let[e,t]=[...bw.values()],n=Math.hypot(e[0]-t[0],e[1]-t[1]);Sw&&yS(n/Sw,(e[0]+t[0])/2,(e[1]+t[1])/2),Sw=n;return}if(wS)return vw(e.clientX,e.clientY);if(!xw)return;let t=e.clientX-xw.x,n=e.clientY-xw.y;if(!(!xw.moved&&Math.hypot(t,n)<6)){if(xw.moved=!0,xw.card){if(xw.touch&&-n<Math.abs(t))return;let r=uC(),i=xS++,a=xw.card;bS.push({uid:i,id:a,x:0,y:0,z:0,r:0,parent:null,on:!!T5[a].on}),fC(),xw=null,gw(i,e.clientX,e.clientY,!0,r),vw(e.clientX,e.clientY);let o=lC(i);oC.get(i).root.position.set(o.x,o.y,o.z)}else if(xw.uid&&!xw.pan)gw(xw.uid,xw.x,xw.y,!1,uC()),xw=null,vw(e.clientX,e.clientY);else{let t=e.clientX-xw.px,n=e.clientY-xw.py;xw.px=e.clientX,xw.py=e.clientY,xw.pan?(gS.px-=t/gS.scale,gS.py+=n/gS.scale):(gS.az=bn.clamp(gS.az-t*.005,.2,1.37),gS.el=bn.clamp(gS.el+n*.004,.3,1)),_S()}}}),addEventListener(`pointerup`,e=>ww(e,!1)),addEventListener(`pointercancel`,e=>ww(e,!0)),aS(`cards`).addEventListener(`click`,e=>{let t=e.target.closest(`.card`),n=xw?.moved;xw=null,t&&!n&&!wS&&function(e){let t=function(e,t,n){let r=e[t.id];if(r.kind===`sign`)return{...t,...(e=>({x:-7.35+e.size[0]/2,y:-4.35-(n7.h/2-.4)*.85,z:0,r:0,parent:null,ok:!0}))(r)};let i=n7.half,a=[];if(r.kind===`wall`){let o=[];for(let e=2.75;e<=n7.h;e+=.25)o.push(e);for(let e=2.5;e>=.5;e-=.25)o.push(e);for(let s of o)for(let o=-i+r.size[0]/2;o<=i;o+=.25)for(let i of[0,1])a.push(()=>y7(e,r,t,i,o,s,n,[],0))}else if(r.kind===`small`){for(let i of n)for(let o of l7(e[i.id],i))if(b7(r,t.r,o))for(let i=o.x0;i<=o.x1;i+=.25)for(let s=o.z1;s>=o.z0;s-=.25)a.push(()=>v7(e,r,t,o,i,s,n,[],0))}else if(r.hugsWall){for(let o=-i;o<=i;o+=.25)a.push(()=>v7(e,r,{...t,r:0},u7,o,-i,n,[],0));for(let o=-i;o<=i;o+=.25)a.push(()=>v7(e,r,{...t,r:1},u7,-i,o,n,[],0))}if(r.kind!==`wall`)for(let[i,o]of h7)a.push(()=>v7(e,r,t,u7,i/2,1+o/2,n,[],0));for(let e of a){let t=e();if(t.ok)return t}return null}(T5,{uid:xS,id:e,x:0,y:0,z:0,r:0,parent:null,on:!!T5[e].on},bS);if(!t)return yC.nope(),CC(`No free spot for that. Make some room first`);let n=uC();xS++,delete t.ok,bS.push(t),fC(),rw(t.uid),wC(t.uid),mC(n)}(t.dataset.id)}),aS(`cards`).addEventListener(`wheel`,e=>{Math.abs(e.deltaY)>Math.abs(e.deltaX)&&(aS(`cards`).scrollLeft+=e.deltaY,e.preventDefault())},{passive:!1}),lS.addEventListener(`wheel`,e=>{e.preventDefault(),yS(Math.exp(-e.deltaY*.0016),e.clientX,e.clientY)},{passive:!1}),addEventListener(`contextmenu`,e=>{(e.target===lS||wS)&&(e.preventDefault(),wS&&Tw())}),addEventListener(`keydown`,e=>{let t=e.key.toLowerCase();if((e.metaKey||e.ctrlKey)&&t===`z`)return e.preventDefault(),Ew();e.metaKey||e.ctrlKey||e.altKey||(t===`escape`&&(wS?yw(0,0,!0):wC(null)),t===`r`&&(wS?Tw():CS&&nw(CS)),t===`e`&&CS&&!wS&&TC(CS),(t===`delete`||t===`backspace`)&&CS&&!wS&&EC(CS))}),aS(`undo`).onclick=Ew,aS(`night`).onclick=()=>{ES=!ES,xC()},aS(`sound`).onclick=()=>{tC=!tC,xC(),yC.turn()},aS(`music`).onclick=()=>{nC=!nC,function(e){if(e!==C9){C9=e;try{C9?rS():iS()}catch{}}}(nC),xC(),nC&&s9(`music`,`Music on`)},aS(`clear`).onclick=()=>{let e=uC();bS=[],fC(),yC.stow(),mC(e),CC(`Back in the box. Undo brings it all back`)},aS(`decorate`).onclick=()=>{let e=uC();bS=function(e,t){let n=[],r=1,i=(t,i,a,o,s,c)=>{let l={uid:r++,id:t,x:i,y:a,z:o,r:s,parent:c,on:!!e[t].on};return n.push(l),l},a;for(let n of t)if(Array.isArray(n[0]))for(let[t,r,o,s,c=0]of n){let[n,l]=a7(r,o,a.r);i(t,a.x+n,l7(e[a.id],a)[c].y,a.z+l,(a.r+s)%4,a.uid)}else if(n[4]===`wall`){let[t,r,o,s]=n,c=-n7.half+e[t].size[2]/2;a=s?i(t,c,o,r,1,null):i(t,r,o,c,0,null)}else a=i(n[0],n[1],0,n[2],n[3],null);return n}(T5,rC.example).map(e=>({...e,uid:e.uid+xS,parent:e.parent===null?null:e.parent+xS})),xS+=bS.length+1,CS=null,bS.push(...JSON.parse(e).filter(e=>T5[e.id].optional)),fC(),bS.forEach((e,t)=>{oC.get(e.uid).pop=-t*.05}),mC(e),s9(`decorate`,`Decorate for me`)},aS(`github`).onclick=()=>s9(`github`,`GitHub button`),aS(`photo`).onclick=()=>{s9(`save-photo`,`Save photo`);let e=CS;CS=null,aT(0),CS=e,lS.toBlob(e=>{let t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`potterbox-${rC.id}.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),2e3)})},aS(`mAct`).onclick=()=>TC(CS),aS(`mTurn`).onclick=()=>nw(CS),aS(`mStow`).onclick=()=>EC(CS);var eT=0,tT=0,nT=0,rT=bn.lerp,iT=function(e,t){let n=e.getContext(`2d`),r=function(){let e=e=>{e.shadowColor=`rgba(58, 84, 110, .45)`,e.shadowBlur=7};return[l9(48,(t,n)=>{e(t),t.fillStyle=`#fff`,t.beginPath(),t.arc(0,0,n*.62,0,c9),t.fill()}),l9(96,(t,n)=>{e(t),t.strokeStyle=`#fff`,t.lineWidth=6.5,t.lineCap=`round`,t.beginPath();for(let e=0;e<6;e++){let r=e*c9/6,i=(e,t=0)=>[Math.cos(r+t)*n*e,Math.sin(r+t)*n*e];t.moveTo(0,0),t.lineTo(...i(.8));for(let e of[-1,1])t.moveTo(...i(.46)),t.lineTo(...i(.7,e*.36))}t.stroke()})]}(),i=[u9(`#fffbe6`,`rgba(255,244,200,.35)`),u9(`#ffd970`,`rgba(255,205,90,.35)`),u9(`#dbe8ff`,`rgba(170,200,255,.35)`)],a=Math.random,o=[],s=[];for(let e=0;e<150;e++){let t=a();o.push({x:a(),y:a(),near:t,sort:+(e%4==0),size:e%4==0?13+t*11:5+t*8,fall:16+t*34,sway:8+a()*18,beat:.3+a()*.6,phase:a()*c9,spin:(a()-.5)*.9})}for(let e=0;e<150;e++){let t=e%5==0;s.push({x:a(),y:a(),size:t?15+a()*15:4+a()*6,look:e%3,beat:.6+a()*1.7,phase:a()*c9,low:t?.12:.35})}let c=0,l=0,u=0,d=-1;return function(a,f){if(c!==innerWidth||l!==innerHeight){c=innerWidth,l=innerHeight;let t=Math.min(devicePixelRatio,2);e.width=c*t,e.height=l*t,n.setTransform(t,0,0,t,0,0),d=-1}if(t&&Math.abs(d-f)<.002)return;d=f,t||(u+=a);let p=Math.round(Math.min(1,c*l/11e5)*150);if(n.clearRect(0,0,c,l),f<.98)for(let e of o.slice(0,p)){let t=(e.y*(l+40)+u*e.fall)%(l+40)-20,i=e.x*c+Math.sin(u*e.beat+e.phase)*e.sway,a=e.spin*u+e.phase;n.globalAlpha=(1-f)*(.6+e.near*.4),e.sort?(n.save(),n.translate(i,t),n.rotate(a),n.drawImage(r[1],-e.size/2,-e.size/2,e.size,e.size),n.restore()):n.drawImage(r[0],i-e.size/2,t-e.size/2,e.size,e.size)}if(f>.02)for(let e of s.slice(0,p)){let t=.5+.5*Math.sin(u*e.beat+e.phase),r=e.low+(1-e.low)*t*t,a=e.size*(.7+.3*r);n.globalAlpha=f*r,n.drawImage(i[e.look],e.x*c-a/2,e.y*l-a/2,a,a)}n.globalAlpha=1}}(aS(`sky`),cS);function aT(e){eT+=e,nT++;let t=1-Math.exp(-e*18),n=cS?0:eT;tT=rT(tT,+ES,1-Math.exp(-e*4)),pS.intensity=rT(1.9,.4,tT),pS.color.set(`#fff1d6`).lerp(new ea(`#8fb0ff`),tT),fS.intensity=rT(.6,.25,tT),dS.environmentIntensity=rT(.36,.12,tT);let r=[];for(let i of bS){let a=oC.get(i.uid),o=T5[i.id],s=o.alive&&eT<TS;if(o.kind===`sign`)hw(i,a.root);else{a.root.position.lerp(ow.set(i.x,i.y,i.z),e?t:1);let n=i.r*Math.PI/2,r=Math.atan2(Math.sin(n-a.root.rotation.y),Math.cos(n-a.root.rotation.y));a.root.rotation.y+=r*(e?t:1)}a.k+=((i.on||s&&o.wave?1:0)-a.k)*Math.min(1,e*6),a.pop=Math.min(1,a.pop+e*2.6);let c=Math.max(0,a.pop),l=c<1?Math.sin(c*Math.PI*2.5)*(1-c)*.16:0,u=a.pop<0?.001:1;a.body.scale.set((1+l)*u,(1-l)*u,(1+l)*u),a.body.position.y=s&&!cS?Math.abs(Math.sin(eT*6+a.p.seed))*.25:0,o.tick?.(a.p,n,a.k),o.light&&a.k>.02&&a.root.visible&&r.push([o.light,a])}r.sort((e,t)=>t[0].power-e[0].power),mS.forEach((e,t)=>{let n=r[t];if(!n){e.intensity=0;return}let[i,a]=n;e.color.set(i.color),e.intensity=i.power*a.k*rT(.25,1.5,tT),e.position.set(0,i.y,i.z).applyAxisAngle(yi.DEFAULT_UP,a.root.rotation.y).add(a.root.position)});let i=lC(wS?wS.uid:CS);if(dw.visible=!!i&&T5[i.id].kind!==`sign`&&!(wS&&_w(wS.y)),i){let e=T5[i.id],[t,n,r]=i7(e,i.r);if(dw.material.color.set(wS&&!wS.place?.ok?`#d4453f`:`#fff3b0`),e.kind===`wall`?(dw.scale.set(e.size[0]+.12,n+.12,1),dw.rotation.set(0,i.r*Math.PI/2,0),dw.position.set(i.r?-n7.half+.05:i.x,i.y+n/2,i.r?i.z:-n7.half+.05)):(dw.scale.set(t+.12,r+.12,1),dw.rotation.set(-Math.PI/2,0,0),dw.position.set(i.x,i.y+.045,i.z)),!wS){let[t,r]=e.kind===`sign`?uw(...ow.copy(oC.get(i.uid).root.position).addScaledVector(mw.setFromMatrixColumn(hS.matrixWorld,1),n)):uw(i.x,i.y+n,i.z),a=aS(`menu`),o=a.offsetWidth,s=innerWidth<=1e3?197:66;a.style.transform=`translate(${Math.round(bn.clamp(t-o/2,8,innerWidth-o-8))}px, ${Math.round(Math.max(s,r-62))}px)`}}nT%2!=0&&e||(uS.shadowMap.needsUpdate=!0),uS.render(dS,hS),iT(e,tT)}var oT=hC(oS)||{};ES=!!oT.night,tC=oT.soundOn!==!1,await Promise.race([document.fonts.load(`700 60px "Fredoka Variable"`,`Potterbox`),new Promise(e=>setTimeout(e,1500))]).catch(()=>{}),gC(oT.scene),new ResizeObserver(vS).observe(document.body),addEventListener(`resize`,vS),vS();var sT=performance.now();uS.setAnimationLoop(e=>{let t=Math.min(.05,Math.max(.001,(e-sT)/1e3));sT=e,aT(t)});