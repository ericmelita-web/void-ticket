var j0=Object.defineProperty;var tm=(i,t,e)=>t in i?j0(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var $=(i,t,e)=>tm(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const kd="188",em=0,cu=1,nm=2,im=0,Eo=1,sm=2,tr=3,Us=0,qn=1,Dn=2,ga=0,sr=1,du=2,hu=3,uu=4,am=5,fa=100,rm=101,om=102,lm=103,cm=104,dm=200,hm=201,um=202,fm=203,Pf=204,Lf=205,pm=206,mm=207,gm=208,vm=209,xm=210,_m=211,Sm=212,Mm=213,ym=214,Cc=0,Pc=1,Lc=2,hr=3,kc=4,Ic=5,Dc=6,Nc=7,kf=0,bm=1,Tm=2,Xi=0,If=1,Df=2,Nf=3,Uf=4,Of=5,Ff=6,Bf=7,Gf=300,Ss=301,Os=302,Ao=303,Ro=304,Fs=1e3,_i=1001,Uc=1002,se=1003,Wl=1004,fu=1005,Tn=1006,wm=1007,ya=1008,Qn=1009,zf=1010,Hf=1011,ur=1012,Id=1013,Ci=1014,vi=1015,Pi=1016,Dd=1017,Nd=1018,ba=1020,Vf=35902,Wf=35899,qf=1021,Xf=1022,Ai=1023,$i=1026,Vi=1027,Yf=1028,Ud=1029,Bs=1030,Od=1031,Fd=1033,Co=33776,Po=33777,Lo=33778,ko=33779,Oc=35840,Fc=35841,Bc=35842,Gc=35843,zc=36196,Hc=37492,Vc=37496,Wc=37488,qc=37489,Go=37490,Xc=37491,Yc=37808,Kc=37809,$c=37810,Zc=37811,Jc=37812,Qc=37813,jc=37814,td=37815,ed=37816,nd=37817,id=37818,sd=37819,ad=37820,rd=37821,od=36492,ld=36494,cd=36495,dd=36283,hd=36284,zo=36285,ud=36286,Em=3200,fd=0,Am=1,ms="",Jt="srgb",Ho="srgb-linear",Vo="linear",Oe="srgb",ql=7680,Rm=519,Cm=512,Pm=513,Lm=514,Kf=515,km=516,Im=517,$f=518,Zf=519,Dm=35044,pu="300 es",Si=2e3,fr=2001;function Nm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Um(){const i=pr("canvas");return i.style.display="block",i}const mu={};function gu(...i){const t="THREE."+i.shift();console.log(t,...i)}function Jf(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=Jf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ce(...i){i=Jf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wi(...i){const t=i.join(" ");t in mu||(mu[t]=!0,jt(...i))}function Om(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const Fm={[Cc]:Cc,[Lc]:Dc,[kc]:kc,[hr]:Ic,[Pc]:Pc,[Dc]:Lc,[Nc]:Nc,[Ic]:hr};class Hs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xl=Math.PI/180,Wo=180/Math.PI;function _r(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function Bm(i,t){return(i%t+t)%t}function Yl(i,t,e){return(1-e)*i+e*t}function pd(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Bd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function zm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Bd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Mh=class Mh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mh.prototype.isVector2=!0;let Ft=Mh;class Ca{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3],u=a[r+0],f=a[r+1],v=a[r+2],_=a[r+3];if(h!==_||l!==u||c!==f||d!==v){let p=l*u+c*f+d*v+h*_;p<0&&(u=-u,f=-f,v=-v,_=-_,p=-p);let m=1-o;if(p<.9995){const x=Math.acos(p),T=Math.sin(x);m=Math.sin(m*x)/T,o=Math.sin(o*x)/T,l=l*m+u*o,c=c*m+f*o,d=d*m+v*o,h=h*m+_*o}else{l=l*m+u*o,c=c*m+f*o,d=d*m+v*o,h=h*m+_*o;const x=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=x,c*=x,d*=x,h*=x}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=a[r],u=a[r+1],f=a[r+2],v=a[r+3];return t[e]=o*v+d*h+l*f-c*u,t[e+1]=l*v+d*u+c*h-o*f,t[e+2]=c*v+d*f+o*u-l*h,t[e+3]=d*v-o*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),h=o(a/2),u=l(n/2),f=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=u*d*h+c*f*v,this._y=c*f*h-u*d*v,this._z=c*d*v+u*f*h,this._w=c*d*h-u*f*v;break;case"YXZ":this._x=u*d*h+c*f*v,this._y=c*f*h-u*d*v,this._z=c*d*v-u*f*h,this._w=c*d*h+u*f*v;break;case"ZXY":this._x=u*d*h-c*f*v,this._y=c*f*h+u*d*v,this._z=c*d*v+u*f*h,this._w=c*d*h-u*f*v;break;case"ZYX":this._x=u*d*h-c*f*v,this._y=c*f*h+u*d*v,this._z=c*d*v-u*f*h,this._w=c*d*h+u*f*v;break;case"YZX":this._x=u*d*h+c*f*v,this._y=c*f*h+u*d*v,this._z=c*d*v-u*f*h,this._w=c*d*h-u*f*v;break;case"XZY":this._x=u*d*h-c*f*v,this._y=c*f*h-u*d*v,this._z=c*d*v+u*f*h,this._w=c*d*h+u*f*v;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=n+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(d-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+r*o+s*c-a*l,this._y=s*d+r*l+a*o-n*c,this._z=a*d+r*c+n*l-s*o,this._w=r*d-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const yh=class yh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),d=2*(o*e-a*s),h=2*(a*n-r*e);return this.x=e+l*c+r*h-o*d,this.y=n+l*d+o*c-a*h,this.z=s+l*h+a*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kl.copy(this).projectOnVector(t),this.sub(Kl)}reflect(t){return this.sub(Kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yh.prototype.isVector3=!0;let A=yh;const Kl=new A,vu=new Ca,bh=class bh{constructor(t,e,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=a,d[5]=l,d[6]=n,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],f=n[5],v=n[8],_=s[0],p=s[3],m=s[6],x=s[1],T=s[4],y=s[7],E=s[2],M=s[5],g=s[8];return a[0]=r*_+o*x+l*E,a[3]=r*p+o*T+l*M,a[6]=r*m+o*y+l*g,a[1]=c*_+d*x+h*E,a[4]=c*p+d*T+h*M,a[7]=c*m+d*y+h*g,a[2]=u*_+f*x+v*E,a[5]=u*p+f*T+v*M,a[8]=u*m+f*y+v*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*o*c-n*a*d+n*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=d*r-o*c,u=o*l-d*a,f=c*a-r*l,v=e*h+n*u+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return t[0]=h*_,t[1]=(s*c-d*n)*_,t[2]=(o*n-s*r)*_,t[3]=u*_,t[4]=(d*e-s*l)*_,t[5]=(s*a-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*a)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(t,e)),this}rotate(t){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-t)),this}translate(t,e){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};bh.prototype.isMatrix3=!0;let ae=bh;const $l=new ae,xu=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hm(){const i={enabled:!0,workingColorSpace:Ho,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Oe&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Oe&&(s.r=va(s.r),s.g=va(s.g),s.b=va(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ho]:{primaries:t,whitePoint:n,transfer:Vo,toXYZ:xu,fromXYZ:_u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:xu,fromXYZ:_u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),i}const we=Hm();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function va(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Qs;class Vm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qs===void 0&&(Qs=pr("canvas")),Qs.width=t.width,Qs.height=t.height;const s=Qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=pr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Yi(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yi(e[n]/255)*255):e[n]=Yi(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wm=0;class Gd{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=_r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Zl(s[r].image)):a.push(Zl(s[r]))}else a=Zl(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function Zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}let qm=0;const Jl=new A;class Cn extends Hs{constructor(t=Cn.DEFAULT_IMAGE,e=Cn.DEFAULT_MAPPING,n=_i,s=_i,a=Tn,r=ya,o=Ai,l=Qn,c=Cn.DEFAULT_ANISOTROPY,d=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=_r(),this.name="",this.source=new Gd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fs:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fs:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Gf;Cn.DEFAULT_ANISOTROPY=1;const Th=class Th{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=ge(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],v=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(v-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(v+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,y=(f+1)/2,E=(m+1)/2,M=(d+u)/4,g=(h+_)/4,w=(v+p)/4;return T>y&&T>E?T<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(T),s=M/n,a=g/n):y>E?y<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),n=M/s,a=w/s):E<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),n=g/a,s=w/a),this.set(n,s,a,e),this}let x=Math.sqrt((p-v)*(p-v)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(x)<.001&&(x=1),this.x=(p-v)/x,this.y=(h-_)/x,this.z=(u-d)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Th.prototype.isVector4=!0;let Ke=Th;class Xm extends Hs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new Cn({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gd(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mi extends Xm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Qf extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=se,this.minFilter=se,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ym extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=se,this.minFilter=se,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const tl=class tl{constructor(t,e,n,s,a,r,o,l,c,d,h,u,f,v,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,d,h,u,f,v,_,p)}set(t,e,n,s,a,r,o,l,c,d,h,u,f,v,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=v,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tl().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/js.setFromMatrixColumn(t,0).length(),a=1/js.setFromMatrixColumn(t,1).length(),r=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){const u=r*d,f=r*h,v=o*d,_=o*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+v*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=v+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*d,f=l*h,v=c*d,_=c*h;e[0]=u+_*o,e[4]=v*o-f,e[8]=r*c,e[1]=r*h,e[5]=r*d,e[9]=-o,e[2]=f*o-v,e[6]=_+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*d,f=l*h,v=c*d,_=c*h;e[0]=u-_*o,e[4]=-r*h,e[8]=v+f*o,e[1]=f+v*o,e[5]=r*d,e[9]=_-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*d,f=r*h,v=o*d,_=o*h;e[0]=l*d,e[4]=v*c-f,e[8]=u*c+_,e[1]=l*h,e[5]=_*c+u,e[9]=f*c-v,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,v=o*l,_=o*c;e[0]=l*d,e[4]=_-u*h,e[8]=v*h+f,e[1]=h,e[5]=r*d,e[9]=-o*d,e[2]=-c*d,e[6]=f*h+v,e[10]=u-_*h}else if(t.order==="XZY"){const u=r*l,f=r*c,v=o*l,_=o*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+_,e[5]=r*d,e[9]=f*h-v,e[2]=v*h-f,e[6]=o*d,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Km,t,$m)}lookAt(t,e,n){const s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),ss.crossVectors(n,$n),ss.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),ss.crossVectors(n,$n)),ss.normalize(),$r.crossVectors($n,ss),s[0]=ss.x,s[4]=$r.x,s[8]=$n.x,s[1]=ss.y,s[5]=$r.y,s[9]=$n.y,s[2]=ss.z,s[6]=$r.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],f=n[13],v=n[2],_=n[6],p=n[10],m=n[14],x=n[3],T=n[7],y=n[11],E=n[15],M=s[0],g=s[4],w=s[8],k=s[12],C=s[1],U=s[5],F=s[9],I=s[13],W=s[2],X=s[6],et=s[10],H=s[14],st=s[3],B=s[7],nt=s[11],it=s[15];return a[0]=r*M+o*C+l*W+c*st,a[4]=r*g+o*U+l*X+c*B,a[8]=r*w+o*F+l*et+c*nt,a[12]=r*k+o*I+l*H+c*it,a[1]=d*M+h*C+u*W+f*st,a[5]=d*g+h*U+u*X+f*B,a[9]=d*w+h*F+u*et+f*nt,a[13]=d*k+h*I+u*H+f*it,a[2]=v*M+_*C+p*W+m*st,a[6]=v*g+_*U+p*X+m*B,a[10]=v*w+_*F+p*et+m*nt,a[14]=v*k+_*I+p*H+m*it,a[3]=x*M+T*C+y*W+E*st,a[7]=x*g+T*U+y*X+E*B,a[11]=x*w+T*F+y*et+E*nt,a[15]=x*k+T*I+y*H+E*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],v=t[3],_=t[7],p=t[11],m=t[15],x=l*f-c*u,T=o*f-c*h,y=o*u-l*h,E=r*f-c*d,M=r*u-l*d,g=r*h-o*d;return e*(_*x-p*T+m*y)-n*(v*x-p*E+m*M)+s*(v*T-_*E+m*g)-a*(v*y-_*M+p*g)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(r*d-o*c)-n*(a*d-o*l)+s*(a*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],v=t[12],_=t[13],p=t[14],m=t[15],x=e*o-n*r,T=e*l-s*r,y=e*c-a*r,E=n*l-s*o,M=n*c-a*o,g=s*c-a*l,w=d*_-h*v,k=d*p-u*v,C=d*m-f*v,U=h*p-u*_,F=h*m-f*_,I=u*m-f*p,W=x*I-T*F+y*U+E*C-M*k+g*w;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/W;return t[0]=(o*I-l*F+c*U)*X,t[1]=(s*F-n*I-a*U)*X,t[2]=(_*g-p*M+m*E)*X,t[3]=(u*M-h*g-f*E)*X,t[4]=(l*C-r*I-c*k)*X,t[5]=(e*I-s*C+a*k)*X,t[6]=(p*y-v*g-m*T)*X,t[7]=(d*g-u*y+f*T)*X,t[8]=(r*F-o*C+c*w)*X,t[9]=(n*C-e*F-a*w)*X,t[10]=(v*M-_*y+m*x)*X,t[11]=(h*y-d*M-f*x)*X,t[12]=(o*k-r*U-l*w)*X,t[13]=(e*U-n*k+s*w)*X,t[14]=(_*T-v*E-p*x)*X,t[15]=(d*E-h*T+u*x)*X,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,d=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*r,0,c*l-s*o,d*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,d=r+r,h=o+o,u=a*c,f=a*d,v=a*h,_=r*d,p=r*h,m=o*h,x=l*c,T=l*d,y=l*h,E=n.x,M=n.y,g=n.z;return s[0]=(1-(_+m))*E,s[1]=(f+y)*E,s[2]=(v-T)*E,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(u+m))*M,s[6]=(p+x)*M,s[7]=0,s[8]=(v+T)*g,s[9]=(p-x)*g,s[10]=(1-(u+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=js.set(s[0],s[1],s[2]).length();const o=js.set(s[4],s[5],s[6]).length(),l=js.set(s[8],s[9],s[10]).length();a<0&&(r=-r),hi.copy(this);const c=1/r,d=1/o,h=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=d,hi.elements[5]*=d,hi.elements[6]*=d,hi.elements[8]*=h,hi.elements[9]*=h,hi.elements[10]*=h,e.setFromRotationMatrix(hi),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,a,r,o=Si,l=!1){const c=this.elements,d=2*a/(e-t),h=2*a/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let v,_;if(l)v=a/(r-a),_=r*a/(r-a);else if(o===Si)v=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===fr)v=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Si,l=!1){const c=this.elements,d=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s);let v,_;if(l)v=1/(r-a),_=r/(r-a);else if(o===Si)v=-2/(r-a),_=-(r+a)/(r-a);else if(o===fr)v=-1/(r-a),_=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};tl.prototype.isMatrix4=!0;let qe=tl;const js=new A,hi=new qe,Km=new A(0,0,0),$m=new A(1,1,1),ss=new A,$r=new A,$n=new A,Su=new qe,Mu=new Ca;class Ms{constructor(t=0,e=0,n=0,s=Ms.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ge(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Su,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ms.DEFAULT_ORDER="XYZ";class zd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zm=0;const yu=new A,ta=new Ca,Fi=new qe,Zr=new A,qa=new A,Jm=new A,Qm=new Ca,bu=new A(1,0,0),Tu=new A(0,1,0),wu=new A(0,0,1),Eu={type:"added"},jm={type:"removed"},ea={type:"childadded",child:null},Ql={type:"childremoved",child:null};let jl=!0,tc=!0;class Xn extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xn.DEFAULT_UP.clone();const t=new A,e=new Ms,n=new Ca,s=new A(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new ae}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=jl,this.matrixWorldAutoUpdate=tc,this.matrixWorldNeedsUpdate=!1,this.layers=new zd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ta.setFromAxisAngle(t,e),this.quaternion.multiply(ta),this}rotateOnWorldAxis(t,e){return ta.setFromAxisAngle(t,e),this.quaternion.premultiply(ta),this}rotateX(t){return this.rotateOnAxis(bu,t)}rotateY(t){return this.rotateOnAxis(Tu,t)}rotateZ(t){return this.rotateOnAxis(wu,t)}translateOnAxis(t,e){return yu.copy(t).applyQuaternion(this.quaternion),this.position.add(yu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bu,t)}translateY(t){return this.translateOnAxis(Tu,t)}translateZ(t){return this.translateOnAxis(wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zr.copy(t):Zr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(qa,Zr,this.up):Fi.lookAt(Zr,qa,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),ta.setFromRotationMatrix(Fi),this.quaternion.premultiply(ta.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eu),ea.child=t,this.dispatchEvent(ea),ea.child=null):Ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jm),Ql.child=t,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eu),ea.child=t,this.dispatchEvent(ea),ea.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,t,Jm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,Qm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),v=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=s,n;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tc=t}}Xn.DEFAULT_UP=new A(0,1,0);class fe extends Xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tg={type:"move"};class ec{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,v=.005;c.inputState.pinching&&u>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Es={h:0,s:0,l:0};function nc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ve{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Jt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=Bm(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=nc(r,a,t+1/3),this.g=nc(r,a,t),this.b=nc(r,a,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=Jt){function n(a){a!==void 0&&parseFloat(a)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Jt){const n=jf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=va(t.r),this.g=va(t.g),this.b=va(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Jt){return we.workingToColorSpace(kn.copy(this),t),Math.round(ge(kn.r*255,0,255))*65536+Math.round(ge(kn.g*255,0,255))*256+Math.round(ge(kn.b*255,0,255))}getHexString(t=Jt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(kn.copy(this),e);const n=kn.r,s=kn.g,a=kn.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=d<=.5?h/(r+o):h/(2-r-o),r){case n:l=(s-a)/h+(s<a?6:0);break;case s:l=(a-n)/h+2;break;case a:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(kn.copy(this),e),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=Jt){we.workingToColorSpace(kn.copy(this),t);const e=kn.r,n=kn.g,s=kn.b;return t!==Jt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(Es),ui.s===0&&(ui.h=Es.h),Es.s===0&&(Es.h=ui.h);const n=Yl(ui.h,Es.h,e),s=Yl(ui.s,Es.s,e),a=Yl(ui.l,Es.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new ve;ve.NAMES=jf;class Hd{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ve(t),this.near=e,this.far=n}clone(){return new Hd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Au extends Xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ms,this.environmentIntensity=1,this.environmentRotation=new Ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const fi=new A,Bi=new A,ic=new A,Gi=new A,na=new A,ia=new A,Ru=new A,sc=new A,ac=new A,rc=new A,oc=new Ke,lc=new Ke,cc=new Ke;class gs{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fi.subVectors(t,e),s.cross(fi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){fi.subVectors(s,e),Bi.subVectors(n,e),ic.subVectors(t,e);const r=fi.dot(fi),o=fi.dot(Bi),l=fi.dot(ic),c=Bi.dot(Bi),d=Bi.dot(ic),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;const u=1/h,f=(c*l-o*d)*u,v=(r*d-o*l)*u;return a.set(1-f-v,v,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Gi.x),l.addScaledVector(r,Gi.y),l.addScaledVector(o,Gi.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return oc.setScalar(0),lc.setScalar(0),cc.setScalar(0),oc.fromBufferAttribute(t,e),lc.fromBufferAttribute(t,n),cc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(oc,a.x),r.addScaledVector(lc,a.y),r.addScaledVector(cc,a.z),r}static isFrontFacing(t,e,n,s){return fi.subVectors(n,e),Bi.subVectors(t,e),fi.cross(Bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),fi.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gs.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gs.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return gs.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return gs.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gs.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;na.subVectors(s,n),ia.subVectors(a,n),sc.subVectors(t,n);const l=na.dot(sc),c=ia.dot(sc);if(l<=0&&c<=0)return e.copy(n);ac.subVectors(t,s);const d=na.dot(ac),h=ia.dot(ac);if(d>=0&&h<=d)return e.copy(s);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return r=l/(l-d),e.copy(n).addScaledVector(na,r);rc.subVectors(t,a);const f=na.dot(rc),v=ia.dot(rc);if(v>=0&&f<=v)return e.copy(a);const _=f*c-l*v;if(_<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(ia,o);const p=d*v-f*h;if(p<=0&&h-d>=0&&f-v>=0)return Ru.subVectors(a,s),o=(h-d)/(h-d+(f-v)),e.copy(s).addScaledVector(Ru,o);const m=1/(p+_+u);return r=_*m,o=u*m,e.copy(n).addScaledVector(na,r).addScaledVector(ia,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Sr{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,pi):pi.fromBufferAttribute(a,r),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(t.matrixWorld),this.union(Jr)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Xa),Qr.subVectors(this.max,Xa),sa.subVectors(t.a,Xa),aa.subVectors(t.b,Xa),ra.subVectors(t.c,Xa),!dc(eg,sa,aa,ra,Qr)))return!1;as.subVectors(aa,sa),rs.subVectors(ra,aa),As.subVectors(sa,ra);let e=[0,-as.z,as.y,0,-rs.z,rs.y,0,-As.z,As.y,as.z,0,-as.x,rs.z,0,-rs.x,As.z,0,-As.x,-as.y,as.x,0,-rs.y,rs.x,0,-As.y,As.x,0];return dc(e,sa,aa,ra,Qr)?(jr.crossVectors(as,rs),e=[jr.x,jr.y,jr.z],dc(e,sa,aa,ra,Qr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const zi=[new A,new A,new A,new A,new A,new A,new A,new A],pi=new A,Jr=new Sr,sa=new A,aa=new A,ra=new A,as=new A,rs=new A,As=new A,Xa=new A,Qr=new A,jr=new A,Rs=new A,eg=[1,0,0,0,1,0,0,0,1];function dc(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Rs.fromArray(i,a);const o=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=t.dot(Rs),c=e.dot(Rs),d=n.dot(Rs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const on=new A,to=new Ft;let ng=0;class Ki extends Hs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ng++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dm,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=t!==void 0?Bd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)to.fromBufferAttribute(this,e),to.applyMatrix3(t),this.setXY(e,to.x,to.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gm(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):zm(t,this.array)}}class tp extends Ki{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ep extends Ki{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class xe extends Ki{constructor(t,e,n){super(new Float32Array(t),e,n)}}const ig=new Sr,Ya=new A,hc=new A;class el{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ig.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ya.subVectors(t,this.center);const e=Ya.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ya,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ya.copy(t.center).add(hc)),this.expandByPoint(Ya.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let sg=0;const ni=new qe,uc=new Xn,oa=new A,Zn=new Sr,Ka=new Sr,bi=new A,eo=new A,no=new A;class ln extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nm(t)?ep:tp)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new ae().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,n){return ni.makeTranslation(t,e,n),this.applyMatrix4(ni),this}scale(t,e,n){return ni.makeScale(t,e,n),this.applyMatrix4(ni),this}lookAt(t){return uc.lookAt(t),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new xe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];Zn.setFromBufferAttribute(a),this.morphTargetsRelative?(eo.addVectors(this.boundingBox.min,Zn.min),no.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(eo),this.boundingBox.expandByPoint(no)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new el);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Ka.setFromBufferAttribute(o),this.morphTargetsRelative?(eo.addVectors(Zn.min,Ka.min),no.addVectors(Zn.max,Ka.max),Zn.expandByPoint(eo),Zn.expandByPoint(no)):(Zn.expandByPoint(Ka.min),Zn.expandByPoint(Ka.max))}Zn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)bi.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(bi));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)bi.fromBufferAttribute(o,c),l&&(oa.fromBufferAttribute(t,c),bi.add(oa)),s=Math.max(s,n.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Ki(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new A,l[k]=new A;const d=new A,h=new A,u=new A,f=new Ft,v=new Ft,_=new Ft,p=new A,m=new A;function x(k,C,U){c[k]=c[C]=c[U]=1,d.fromBufferAttribute(n,k),h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,U),f.fromBufferAttribute(a,k),v.fromBufferAttribute(a,C),_.fromBufferAttribute(a,U),h.sub(d),u.sub(d),v.sub(f),_.sub(f);const F=1/(v.x*_.y-_.x*v.y);isFinite(F)&&(p.copy(h).multiplyScalar(_.y).addScaledVector(u,-v.y).multiplyScalar(F),m.copy(u).multiplyScalar(v.x).addScaledVector(h,-_.x).multiplyScalar(F),o[k].add(p),o[C].add(p),o[U].add(p),l[k].add(m),l[C].add(m),l[U].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let k=0,C=T.length;k<C;++k){const U=T[k],F=U.start,I=U.count;for(let W=F,X=Math.min(t.count,F+I);W<X;W+=3)x(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const y=new A,E=new A,M=new A,g=new A;function w(k){M.fromBufferAttribute(s,k),g.copy(M);const C=o[k];y.copy(C),y.sub(M.multiplyScalar(M.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),E.crossVectors(g,C);const F=E.dot(l[k])<0?-1:1;r.setXYZW(k,y.x,y.y,y.z,F)}for(let k=0,C=n.count;k<C;++k)c[k]&&w(k);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ki(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new A,a=new A,r=new A,o=new A,l=new A,c=new A,d=new A,h=new A;if(t)for(let u=0,f=t.count;u<f;u+=3){const v=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(d),l.add(d),c.add(d),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bi.fromBufferAttribute(t,e),bi.normalize(),t.setXYZ(e,bi.x,bi.y,bi.z)}toNonIndexed(){function t(o,l){const c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d);let f=0,v=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*d;for(let m=0;m<d;m++)u[v++]=c[f++]}return new Ki(u,d,h)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ln,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const a=t.morphAttributes;for(const c in a){const d=[],h=a[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fc=new A,ag=new A,rg=new ae;class hs{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=fc.subVectors(n,e).cross(ag.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(fc),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||rg.getNormalMatrix(t),s=this.coplanarPoint(fc).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let og=0;class Pa extends Hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=sr,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pf,this.blendDst=Lf,this.blendEquation=fa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ql,this.stencilZFail=ql,this.stencilZPass=ql,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Hi=new A,pc=new A,io=new A,so=new A;class Vd{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pc.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),so.copy(this.origin).sub(pc);const a=t.distanceTo(e)*.5,r=-this.direction.dot(io),o=so.dot(this.direction),l=-so.dot(io),c=so.lengthSq(),d=Math.abs(1-r*r);let h,u,f,v;if(d>0)if(h=r*l-o,u=r*o-l,v=a*d,h>=0)if(u>=-v)if(u<=v){const _=1/d;h*=_,u*=_,f=h*(h+r*u+2*o)+u*(r*h+u+2*l)+c}else u=a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+c;else u=-a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+c;else u<=-v?(h=Math.max(0,-(-r*a+o)),u=h>0?-a:Math.min(Math.max(-a,-l),a),f=-h*h+u*(u+2*l)+c):u<=v?(h=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(h=Math.max(0,-(r*a+o)),u=h>0?a:Math.min(Math.max(-a,-l),a),f=-h*h+u*(u+2*l)+c);else u=r>0?-a:a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(pc).addScaledVector(io,u),f}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);const n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(a=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(a=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,h=t.x-r.x,u=t.y-r.y,f=t.z-r.z,v=e.x-r.x,_=e.y-r.y,p=e.z-r.z,m=n.x-r.x,x=n.y-r.y,T=n.z-r.z,y=Math.abs(l),E=Math.abs(c),M=Math.abs(d);let g,w,k,C,U,F,I,W,X,et,H,st;if(y>=E&&y>=M?(k=l,F=h,X=v,st=m,l>=0?(g=c,w=d,C=u,U=f,I=_,W=p,et=x,H=T):(g=d,w=c,C=f,U=u,I=p,W=_,et=T,H=x)):E>=M?(k=c,F=u,X=_,st=x,c>=0?(g=d,w=l,C=f,U=h,I=p,W=v,et=T,H=m):(g=l,w=d,C=h,U=f,I=v,W=p,et=m,H=T)):(k=d,F=f,X=p,st=T,d>=0?(g=l,w=c,C=h,U=u,I=v,W=_,et=m,H=x):(g=c,w=l,C=u,U=h,I=_,W=v,et=x,H=m)),k===0)return null;const B=g/k,nt=w/k,it=1/k,Tt=C-B*F,Pt=U-nt*F,Z=I-B*X,xt=W-nt*X,Mt=et-B*st,Gt=H-nt*st,bt=Mt*xt-Gt*Z,$t=Tt*Gt-Pt*Mt,He=Z*Pt-xt*Tt;if(s){if(bt<0||$t<0||He<0)return null}else if((bt<0||$t<0||He<0)&&(bt>0||$t>0||He>0))return null;const Ot=bt+$t+He;if(Ot===0)return null;const pe=it*(bt*F+$t*X+He*st);return(Ot>0?pe<0:pe>0)?null:this.at(pe/Ot,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mn extends Pa{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.combine=kf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Cu=new qe,Cs=new Vd,ao=new el,Pu=new A,ro=new A,oo=new A,lo=new A,Lu=new A,ku=new A,Iu=new A,co=new Ft,ho=new Ft,uo=new Ft,mc=new Ke,fo=new Ke,Du=new A,po=new A;class N extends Xn{constructor(t=new ln,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,a=s.attributes[t],r=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(a,e);const l=this.morphTargetInfluences;if(r&&l){fo.setScalar(0);for(let c=0,d=r.length;c<d;c++){const h=l[c];h!==0&&(mc.fromBufferAttribute(r[c],e),o?fo.addScaledVector(mc,h):fo.addScaledVector(mc.sub(n),h))}n.add(fo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(a),Cs.copy(t.ray).recast(t.near),!(ao.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(ao,Pu)===null||Cs.origin.distanceToSquared(Pu)>(t.far-t.near)**2))&&(Cu.copy(a).invert(),Cs.copy(t.ray).applyMatrix4(Cu),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,_=u.length;v<_;v++){const p=u[v],m=r[p.materialIndex],x=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=x,E=T;y<E;y+=3){const M=o.getX(y),g=o.getX(y+1),w=o.getX(y+2);s=mo(this,m,t,n,c,d,h,M,g,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=v,m=_;p<m;p+=3){const x=o.getX(p),T=o.getX(p+1),y=o.getX(p+2);s=mo(this,r,t,n,c,d,h,x,T,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,_=u.length;v<_;v++){const p=u[v],m=r[p.materialIndex],x=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=x,E=T;y<E;y+=3){const M=y,g=y+1,w=y+2;s=mo(this,m,t,n,c,d,h,M,g,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=v,m=_;p<m;p+=3){const x=p,T=p+1,y=p+2;s=mo(this,r,t,n,c,d,h,x,T,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function lg(i,t,e,n,s,a,r,o){let l;if(t.side===qn?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===Us,o),l===null)return null;po.copy(o),po.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(po);return c<e.near||c>e.far?null:{distance:c,point:po.clone(),object:i}}function mo(i,t,e,n,s,a,r,o,l,c){i.getVertexAttribute("position",o,ro),i.getVertexAttribute("position",l,oo),i.getVertexAttribute("position",c,lo);const d=lg(i,t,e,n,ro,oo,lo,Du);if(d){const h=new A;gs.getBarycoord(Du,ro,oo,lo,h),s&&(i.getVertexAttribute("uv",o,co),i.getVertexAttribute("uv",l,ho),i.getVertexAttribute("uv",c,uo),d.uv=new Ft().addScaledVector(co,h.x).addScaledVector(ho,h.y).addScaledVector(uo,h.z)),a&&(i.getVertexAttribute("uv1",o,co),i.getVertexAttribute("uv1",l,ho),i.getVertexAttribute("uv1",c,uo),d.uv1=new Ft().addScaledVector(co,h.x).addScaledVector(ho,h.y).addScaledVector(uo,h.z)),r&&(i.getVertexAttribute("normal",o,Lu),i.getVertexAttribute("normal",l,ku),i.getVertexAttribute("normal",c,Iu),d.normal=new A().addScaledVector(Lu,h.x).addScaledVector(ku,h.y).addScaledVector(Iu,h.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new A,materialIndex:0};gs.getNormal(ro,oo,lo,u.normal),d.face=u,d.barycoord=h}return d}class cg extends Cn{constructor(t=null,e=1,n=1,s,a,r,o,l,c=se,d=se,h,u){super(null,r,o,l,c,d,s,a,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ps=new el,dg=new Ft(.5,.5),go=new A;class mr{constructor(t=new hs,e=new hs,n=new hs,s=new hs,a=new hs,r=new hs){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Si,n=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],d=a[4],h=a[5],u=a[6],f=a[7],v=a[8],_=a[9],p=a[10],m=a[11],x=a[12],T=a[13],y=a[14],E=a[15];if(s[0].setComponents(c-r,f-d,m-v,E-x).normalize(),s[1].setComponents(c+r,f+d,m+v,E+x).normalize(),s[2].setComponents(c+o,f+h,m+_,E+T).normalize(),s[3].setComponents(c-o,f-h,m-_,E-T).normalize(),n)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,f-u,m-p,E-y).normalize();else if(s[4].setComponents(c-l,f-u,m-p,E-y).normalize(),e===Si)s[5].setComponents(c+l,f+u,m+p,E+y).normalize();else if(e===fr)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);const e=dg.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Nu=new qe;class Wd{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const a=e[s];Nu.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new mr),n[s].setFromProjectionMatrix(Nu,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new mr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Wd().copy(this)}}class np extends Pa{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const qo=new A,Xo=new A,Uu=new qe,$a=new Vd,vo=new el,gc=new A,Ou=new A;class hg extends Xn{constructor(t=new ln,e=new np){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,a=e.count;s<a;s++)qo.fromBufferAttribute(e,s-1),Xo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=qo.distanceTo(Xo);t.setAttribute("lineDistance",new xe(n,1))}else jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=a,t.ray.intersectsSphere(vo)===!1)return;Uu.copy(s).invert(),$a.copy(t.ray).applyMatrix4(Uu);const o=a/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const f=Math.max(0,r.start),v=Math.min(d.count,r.start+r.count);for(let _=f,p=v-1;_<p;_+=c){const m=d.getX(_),x=d.getX(_+1),T=xo(this,t,$a,l,m,x,_);T&&e.push(T)}if(this.isLineLoop){const _=d.getX(v-1),p=d.getX(f),m=xo(this,t,$a,l,_,p,v-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),v=Math.min(u.count,r.start+r.count);for(let _=f,p=v-1;_<p;_+=c){const m=xo(this,t,$a,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=xo(this,t,$a,l,v-1,f,v-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function xo(i,t,e,n,s,a,r){const o=i.geometry.attributes.position;if(qo.fromBufferAttribute(o,s),Xo.fromBufferAttribute(o,a),e.distanceSqToSegment(qo,Xo,gc,Ou)>n)return;gc.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(gc);if(!(c<t.near||c>t.far))return{distance:c,point:Ou.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const Fu=new A,Bu=new A;class ug extends hg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,a=e.count;s<a;s+=2)Fu.fromBufferAttribute(e,s),Bu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fu.distanceTo(Bu);t.setAttribute("lineDistance",new xe(n,1))}else jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ip extends Cn{constructor(t=[],e=Ss,n,s,a,r,o,l,c,d){super(t,e,n,s,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Te extends Cn{constructor(t,e,n,s,a,r,o,l,c){super(t,e,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ta extends Cn{constructor(t,e,n=Ci,s,a,r,o=se,l=se,c,d=$i,h=1){if(d!==$i&&d!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,s,a,r,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gd(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class sp extends Ta{constructor(t,e=Ci,n=Ss,s,a,r=se,o=se,l,c=$i){const d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,n,s,a,r,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class ap extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ee extends ln{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],h=[];let u=0,f=0;v("z","y","x",-1,-1,n,e,t,r,a,0),v("z","y","x",1,-1,n,e,-t,r,a,1),v("x","z","y",1,1,t,n,e,s,r,2),v("x","z","y",1,-1,t,n,-e,s,r,3),v("x","y","z",1,-1,t,e,n,s,a,4),v("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(h,2));function v(_,p,m,x,T,y,E,M,g,w,k){const C=y/g,U=E/w,F=y/2,I=E/2,W=M/2,X=g+1,et=w+1;let H=0,st=0;const B=new A;for(let nt=0;nt<et;nt++){const it=nt*U-I;for(let Tt=0;Tt<X;Tt++){const Pt=Tt*C-F;B[_]=Pt*x,B[p]=it*T,B[m]=W,c.push(B.x,B.y,B.z),B[_]=0,B[p]=0,B[m]=M>0?1:-1,d.push(B.x,B.y,B.z),h.push(Tt/g),h.push(1-nt/w),H+=1}}for(let nt=0;nt<w;nt++)for(let it=0;it<g;it++){const Tt=u+it+X*nt,Pt=u+it+X*(nt+1),Z=u+(it+1)+X*(nt+1),xt=u+(it+1)+X*nt;l.push(Tt,Pt,xt),l.push(Pt,Z,xt),st+=6}o.addGroup(f,st,k),f+=st,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class us extends ln{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new A,d=new Ft;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new us(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Dt extends ln{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const d=[],h=[],u=[],f=[];let v=0;const _=[],p=n/2;let m=0;x(),r===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(f,2));function x(){const y=new A,E=new A;let M=0;const g=(e-t)/n;for(let w=0;w<=a;w++){const k=[],C=w/a,U=C*(e-t)+t;for(let F=0;F<=s;F++){const I=F/s,W=I*l+o,X=Math.sin(W),et=Math.cos(W);E.x=U*X,E.y=-C*n+p,E.z=U*et,h.push(E.x,E.y,E.z),y.set(X,g,et).normalize(),u.push(y.x,y.y,y.z),f.push(I,1-C),k.push(v++)}_.push(k)}for(let w=0;w<s;w++)for(let k=0;k<a;k++){const C=_[k][w],U=_[k+1][w],F=_[k+1][w+1],I=_[k][w+1];(t>0||k!==0)&&(d.push(C,U,I),M+=3),(e>0||k!==a-1)&&(d.push(U,F,I),M+=3)}c.addGroup(m,M,0),m+=M}function T(y){const E=v,M=new Ft,g=new A;let w=0;const k=y===!0?t:e,C=y===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),v++;const U=v;for(let F=0;F<=s;F++){const W=F/s*l+o,X=Math.cos(W),et=Math.sin(W);g.x=k*et,g.y=p*C,g.z=k*X,h.push(g.x,g.y,g.z),u.push(0,C,0),M.x=X*.5+.5,M.y=et*.5*C+.5,f.push(M.x,M.y),v++}for(let F=0;F<s;F++){const I=E+F,W=U+F;y===!0?d.push(W,W+1,I):d.push(W+1,W,I),w+=3}c.addGroup(m,w,y===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Is extends Dt{constructor(t=1,e=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Is(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qd extends ln{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const a=[],r=[];o(s),c(n),d(),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(a.slice(),3)),this.setAttribute("uv",new xe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const T=new A,y=new A,E=new A;for(let M=0;M<e.length;M+=3)f(e[M+0],T),f(e[M+1],y),f(e[M+2],E),l(T,y,E,x)}function l(x,T,y,E){const M=E+1,g=[];for(let w=0;w<=M;w++){g[w]=[];const k=x.clone().lerp(y,w/M),C=T.clone().lerp(y,w/M),U=M-w;for(let F=0;F<=U;F++)F===0&&w===M?g[w][F]=k:g[w][F]=k.clone().lerp(C,F/U)}for(let w=0;w<M;w++)for(let k=0;k<2*(M-w)-1;k++){const C=Math.floor(k/2);k%2===0?(u(g[w][C+1]),u(g[w+1][C]),u(g[w][C])):(u(g[w][C+1]),u(g[w+1][C+1]),u(g[w+1][C]))}}function c(x){const T=new A;for(let y=0;y<a.length;y+=3)T.x=a[y+0],T.y=a[y+1],T.z=a[y+2],T.normalize().multiplyScalar(x),a[y+0]=T.x,a[y+1]=T.y,a[y+2]=T.z}function d(){const x=new A;for(let T=0;T<a.length;T+=3){x.x=a[T+0],x.y=a[T+1],x.z=a[T+2];const y=p(x)/2/Math.PI+.5,E=m(x)/Math.PI+.5;r.push(y,1-E)}v(),h()}function h(){for(let x=0;x<r.length;x+=6){const T=r[x+0],y=r[x+2],E=r[x+4],M=Math.max(T,y,E),g=Math.min(T,y,E);M>.9&&g<.1&&(T<.2&&(r[x+0]+=1),y<.2&&(r[x+2]+=1),E<.2&&(r[x+4]+=1))}}function u(x){a.push(x.x,x.y,x.z)}function f(x,T){const y=x*3;T.x=t[y+0],T.y=t[y+1],T.z=t[y+2]}function v(){const x=new A,T=new A,y=new A,E=new A,M=new Ft,g=new Ft,w=new Ft;for(let k=0,C=0;k<a.length;k+=9,C+=6){x.set(a[k+0],a[k+1],a[k+2]),T.set(a[k+3],a[k+4],a[k+5]),y.set(a[k+6],a[k+7],a[k+8]),M.set(r[C+0],r[C+1]),g.set(r[C+2],r[C+3]),w.set(r[C+4],r[C+5]),E.copy(x).add(T).add(y).divideScalar(3);const U=p(E);_(M,C+0,x,U),_(g,C+2,T,U),_(w,C+4,y,U)}}function _(x,T,y,E){E<0&&x.x===1&&(r[T]=x.x-1),y.x===0&&y.z===0&&(r[T]=E/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qd(t.vertices,t.indices,t.radius,t.detail)}}class Qi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(s),e.push(a),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(a-1);const d=n[s],u=n[s+1]-d,f=(r-d)/u;return(s+f)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=e||(r.isVector2?new Ft:new A);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new A,s=[],a=[],r=[],o=new A,l=new qe;for(let f=0;f<=t;f++){const v=f/t;s[f]=this.getTangentAt(v,new A)}a[0]=new A,r[0]=new A;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(ge(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,v))}r[f].crossVectors(s[f],a[f])}if(e===!0){let f=Math.acos(ge(a[0].dot(a[t]),-1,1));f/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let v=1;v<=t;v++)a[v].applyMatrix4(l.makeRotationAxis(s[v],f*v)),r[v].crossVectors(s[v],a[v])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class rp extends Qi{constructor(t=0,e=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ft){const n=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*h+this.aX,c=u*h+f*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class fg extends rp{constructor(t,e,n,s,a,r){super(t,e,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Xd(){let i=0,t=0,e=0,n=0;function s(a,r,o,l){i=a,t=o,e=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,d,h){let u=(r-a)/c-(o-a)/(c+d)+(o-r)/d,f=(o-r)/d-(l-r)/(d+h)+(l-o)/h;u*=d,f*=d,s(r,o,u,f)},calc:function(a){const r=a*a,o=r*a;return i+t*a+e*r+n*o}}}const Gu=new A,zu=new A,vc=new Xd,xc=new Xd,_c=new Xd;class ls extends Qi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){const n=e,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%a]:(zu.subVectors(s[0],s[1]).add(s[0]),c=zu);const h=s[o%a],u=s[(o+1)%a];if(this.closed||o+2<a?d=s[(o+2)%a]:(Gu.subVectors(s[a-1],s[a-2]).add(s[a-1]),d=Gu),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f);_<1e-4&&(_=1),v<1e-4&&(v=_),p<1e-4&&(p=_),vc.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,v,_,p),xc.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,v,_,p),_c.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,v,_,p)}else this.curveType==="catmullrom"&&(vc.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),xc.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),_c.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(vc.calc(l),xc.calc(l),_c.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Hu(i,t,e,n,s){const a=(n-t)*.5,r=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+a+r)*l+(-3*e+3*n-2*a-r)*o+a*i+e}function pg(i,t){const e=1-i;return e*e*t}function mg(i,t){return 2*(1-i)*i*t}function gg(i,t){return i*i*t}function ar(i,t,e,n){return pg(i,t)+mg(i,e)+gg(i,n)}function vg(i,t){const e=1-i;return e*e*e*t}function xg(i,t){const e=1-i;return 3*e*e*i*t}function _g(i,t){return 3*(1-i)*i*i*t}function Sg(i,t){return i*i*i*t}function rr(i,t,e,n,s){return vg(i,t)+xg(i,e)+_g(i,n)+Sg(i,s)}class Mg extends Qi{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(rr(t,s.x,a.x,r.x,o.x),rr(t,s.y,a.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yg extends Qi{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(rr(t,s.x,a.x,r.x,o.x),rr(t,s.y,a.y,r.y,o.y),rr(t,s.z,a.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bg extends Qi{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tg extends Qi{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wg extends Qi{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(ar(t,s.x,a.x,r.x),ar(t,s.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class op extends Qi{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(ar(t,s.x,a.x,r.x),ar(t,s.y,a.y,r.y),ar(t,s.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eg extends Qi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){const n=e,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(Hu(o,l.x,c.x,d.x,h.x),Hu(o,l.y,c.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}}var Ag=Object.freeze({__proto__:null,ArcCurve:fg,CatmullRomCurve3:ls,CubicBezierCurve:Mg,CubicBezierCurve3:yg,EllipseCurve:rp,LineCurve:bg,LineCurve3:Tg,QuadraticBezierCurve:wg,QuadraticBezierCurve3:op,SplineCurve:Eg});class Yo extends qd{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yo(t.radius,t.detail)}}class Ae extends ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,h=t/o,u=e/l,f=[],v=[],_=[],p=[];for(let m=0;m<d;m++){const x=m*u-r;for(let T=0;T<c;T++){const y=T*h-a;v.push(y,-x,0),_.push(0,0,1),p.push(T/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){const T=x+c*m,y=x+c*(m+1),E=x+1+c*(m+1),M=x+1+c*m;f.push(T,y,M),f.push(y,E,M)}this.setIndex(f),this.setAttribute("position",new xe(v,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.width,t.height,t.widthSegments,t.heightSegments)}}class Yd extends ln{constructor(t=.5,e=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let h=t;const u=(e-t)/s,f=new A,v=new Ft;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){const m=a+p/n*r;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),v.x=(f.x/e+1)/2,v.y=(f.y/e+1)/2,d.push(v.x,v.y)}h+=u}for(let _=0;_<s;_++){const p=_*(n+1);for(let m=0;m<n;m++){const x=m+p,T=x,y=x+n+1,E=x+n+2,M=x+1;o.push(T,y,M),o.push(y,E,M)}}this.setIndex(o),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yd(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Je extends ln{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const d=[],h=new A,u=new A,f=[],v=[],_=[],p=[];for(let m=0;m<=n;m++){const x=[],T=m/n,y=r+T*o,E=t*Math.cos(y),M=Math.sqrt(t*t-E*E);let g=0;m===0&&r===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let w=0;w<=e;w++){const k=w/e,C=s+k*a;h.x=-M*Math.cos(C),h.y=E,h.z=M*Math.sin(C),v.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),p.push(k+g,1-T),x.push(c++)}d.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const T=d[m][x+1],y=d[m][x],E=d[m+1][x],M=d[m+1][x+1];(m!==0||r>0)&&f.push(T,y,M),(m!==n-1||l<Math.PI)&&f.push(y,E,M)}this.setIndex(f),this.setAttribute("position",new xe(v,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class In extends ln{constructor(t=1,e=.4,n=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],d=[],h=[],u=new A,f=new A,v=new A;for(let _=0;_<=n;_++){const p=r+_/n*o;for(let m=0;m<=s;m++){const x=m/s*a;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),v.subVectors(f,u).normalize(),d.push(v.x,v.y,v.z),h.push(m/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){const m=(s+1)*_+p-1,x=(s+1)*(_-1)+p-1,T=(s+1)*(_-1)+p,y=(s+1)*_+p;l.push(m,x,y),l.push(x,T,y)}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class fs extends ln{constructor(t=new op(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:a};const r=t.computeFrenetFrames(e,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new A,l=new A,c=new Ft;let d=new A;const h=[],u=[],f=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(f,2));function _(){for(let T=0;T<e;T++)p(T);p(a===!1?e:0),x(),m()}function p(T){d=t.getPointAt(T/e,d);const y=r.normals[T],E=r.binormals[T];for(let M=0;M<=s;M++){const g=M/s*Math.PI*2,w=Math.sin(g),k=-Math.cos(g);l.x=k*y.x+w*E.x,l.y=k*y.y+w*E.y,l.z=k*y.z+w*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let T=1;T<=e;T++)for(let y=1;y<=s;y++){const E=(s+1)*(T-1)+(y-1),M=(s+1)*T+(y-1),g=(s+1)*T+y,w=(s+1)*(T-1)+y;v.push(E,M,w),v.push(M,g,w)}}function x(){for(let T=0;T<=e;T++)for(let y=0;y<=s;y++)c.x=T/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new fs(new Ag[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function wa(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Vu(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Vu(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Bn(i){const t={};for(let e=0;e<i.length;e++){const n=wa(i[e]);for(const s in n)t[s]=n[s]}return t}function Vu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rg(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function lp(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}const Cg={clone:wa,merge:Bn};var Pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ys extends Pa{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pg,this.fragmentShader=Lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wa(t.uniforms),this.uniformsGroups=Rg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new A().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class kg extends ys{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ue extends Pa{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fd,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ig extends Pa{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Dg extends Pa{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Sc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Wu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Wu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Wu(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Ng{constructor(t,e,n){const s=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,a===!1&&s.onStart!==void 0&&s.onStart(d,r,o),a=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const f=c[h],v=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Ug=new Ng;class Kd{constructor(t){this.manager=t!==void 0?t:Ug,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,a){n.load(t,s,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Kd.DEFAULT_MATERIAL_NAME="__DEFAULT";const la=new WeakMap;class Og extends Kd{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=Sc.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(t),setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0);else{let h=la.get(r);h===void 0&&(h=[],la.set(r,h)),h.push({onLoad:e,onError:s})}return r}const o=pr("img");function l(){d(),e&&e(this);const h=la.get(this)||[];for(let u=0;u<h.length;u++){const f=h[u];f.onLoad&&f.onLoad(this)}la.delete(this),a.manager.itemEnd(t)}function c(h){d(),s&&s(h),Sc.remove(`image:${t}`);const u=la.get(this)||[];for(let f=0;f<u.length;f++){const v=u[f];v.onError&&v.onError(h)}la.delete(this),a.manager.itemError(t),a.manager.itemEnd(t)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sc.add(`image:${t}`,o),a.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class Fg extends Kd{constructor(t){super(t)}load(t,e,n,s){const a=new Cn,r=new Og(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},n,s),a}}class $d extends Xn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Bg extends $d{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Mc=new qe,qu=new A,Xu=new A;class cp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(qu),Xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Mc,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===fr||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const _o=new A,So=new Ca,Ti=new A;class dp extends Xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_o,So,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,So,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(_o,So,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,So,Ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const os=new A,Yu=new Ft,Ku=new Ft;class Jn extends dp{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(Xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,Yu,Ku),e.subVectors(Ku,Yu)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Xl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Gg extends cp{constructor(){super(new Jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Wo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||e.far;(n!==e.fov||s!==e.aspect||a!==e.far)&&(e.fov=n,e.aspect=s,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class $u extends $d{constructor(t,e,n=0,s=Math.PI/3,a=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.target=new Xn,this.distance=n,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new Gg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class zg extends cp{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ne extends $d{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class hp extends dp{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ca=-90,da=1;class Zd extends Xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jn(ca,da,t,e);s.layers=this.layers,this.add(s);const a=new Jn(ca,da,t,e);a.layers=this.layers,this.add(a);const r=new Jn(ca,da,t,e);r.layers=this.layers,this.add(r);const o=new Jn(ca,da,t,e);o.layers=this.layers,this.add(o);const l=new Jn(ca,da,t,e);l.layers=this.layers,this.add(l);const c=new Jn(ca,da,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Hg extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Zu=new qe;class Vg{constructor(t,e,n=0,s=1/0){this.ray=new Vd(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new zd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ce("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zu),this}intersectObject(t,e=!0,n=[]){return md(t,this,n,e),n.sort(Ju),n}intersectObjects(t,e=!0,n=[]){for(let s=0,a=t.length;s<a;s++)md(t[s],this,n,e);return n.sort(Ju),n}}function Ju(i,t){return i.distance-t.distance}function md(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)md(a[r],t,e,!0)}}class Wg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,jt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Qu(i,t,e,n){const s=qg(n);switch(e){case qf:return i*t;case Yf:return i*t/s.components*s.byteLength;case Ud:return i*t/s.components*s.byteLength;case Bs:return i*t*2/s.components*s.byteLength;case Od:return i*t*2/s.components*s.byteLength;case Xf:return i*t*3/s.components*s.byteLength;case Ai:return i*t*4/s.components*s.byteLength;case Fd:return i*t*4/s.components*s.byteLength;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lo:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:case Gc:return Math.max(i,16)*Math.max(t,8)/4;case Oc:case Bc:return Math.max(i,8)*Math.max(t,8)/2;case zc:case Hc:case Wc:case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vc:case Go:case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case td:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ed:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nd:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case id:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sd:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ad:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rd:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case od:case ld:case cd:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dd:case hd:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zo:case ud:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qg(i){switch(i){case Qn:case zf:return{byteLength:1,components:1};case ur:case Hf:case Pi:return{byteLength:2,components:1};case Dd:case Nd:return{byteLength:2,components:4};case Ci:case Id:case vi:return{byteLength:4,components:1};case Vf:case Wf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kd}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kd);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function up(){let i=null,t=!1,e=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Xg(i){const t=new WeakMap;function e(l,c){const d=l.array,h=l.usage,u=d.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,d,h),l.onUploadCallback();let v;if(d instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)v=i.HALF_FLOAT;else if(d instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=i.SHORT;else if(d instanceof Uint32Array)v=i.UNSIGNED_INT;else if(d instanceof Int32Array)v=i.INT;else if(d instanceof Int8Array)v=i.BYTE;else if(d instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,d){const h=c.array,u=c.updateRanges;if(i.bindBuffer(d,l),u.length===0)i.bufferSubData(d,0,h);else{u.sort(s);let f=0;for(let v=1;v<u.length;v++){const _=u[f],p=u[v];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,u[f]=p)}u.length=f+1;for(let v=0,_=u.length;v<_;v++){const p=u[v];i.bufferSubData(d,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=t.get(l);if(d===void 0)t.set(l,e(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:a,remove:r,update:o}}var Yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kg=`#ifdef USE_ALPHAHASH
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
#endif`,$g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jg=`#ifdef USE_AOMAP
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
#endif`,tv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ev=`#ifdef USE_BATCHING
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
#endif`,nv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,av=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rv=`#ifdef USE_IRIDESCENCE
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
#endif`,ov=`#ifdef USE_BUMPMAP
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
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gv=`#define PI 3.141592653589793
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
} // validated`,vv=`vec3 transformedNormal = objectNormal;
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
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_v=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yv="gl_FragColor = linearToOutputTexel( gl_FragColor );",bv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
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
#endif`,Av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Iv=`#ifdef USE_GRADIENTMAP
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
}`,Dv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ov=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fv=`#ifdef USE_ANISOTROPY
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
#endif`,Bv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vv=`PhysicalMaterial material;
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
#endif`,Wv=`uniform sampler2D dfgLUT;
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
}`,qv=`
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
#endif`,Xv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n1=`#if defined( USE_POINTS_UV )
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
#endif`,i1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r1=`#if defined( USE_MORPHCOLORS )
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
#endif`,o1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`#ifdef USE_MORPHTARGETS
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
#endif`,c1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,m1=`#ifdef USE_NORMALMAP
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
#endif`,g1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L1=`float getShadowMask() {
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
}`,k1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I1=`#ifdef USE_SKINNING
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
#endif`,D1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,U1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G1=`#ifdef USE_TRANSMISSION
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
#endif`,z1=`#ifdef USE_TRANSMISSION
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const X1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y1=`uniform sampler2D t2D;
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform float backgroundBlurriness;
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`#include <common>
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
}`,j1=`#if DEPTH_PACKING == 3200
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
}`,tx=`#define DISTANCE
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
}`,ex=`#define DISTANCE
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`uniform float scale;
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
}`,ax=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ox=`uniform vec3 diffuse;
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define LAMBERT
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
}`,dx=`#define MATCAP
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
}`,hx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,fx=`#define NORMAL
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
}`,px=`#define PHONG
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
}`,mx=`#define PHONG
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
}`,gx=`#define STANDARD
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
}`,vx=`#define STANDARD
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
}`,xx=`#define TOON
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
}`,_x=`#define TOON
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
}`,Sx=`uniform float size;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,bx=`uniform vec3 color;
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
}`,Tx=`uniform float rotation;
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
}`,wx=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Yg,alphahash_pars_fragment:Kg,alphamap_fragment:$g,alphamap_pars_fragment:Zg,alphatest_fragment:Jg,alphatest_pars_fragment:Qg,aomap_fragment:jg,aomap_pars_fragment:tv,batching_pars_vertex:ev,batching_vertex:nv,begin_vertex:iv,beginnormal_vertex:sv,bsdfs:av,iridescence_fragment:rv,bumpmap_pars_fragment:ov,clipping_planes_fragment:lv,clipping_planes_pars_fragment:cv,clipping_planes_pars_vertex:dv,clipping_planes_vertex:hv,color_fragment:uv,color_pars_fragment:fv,color_pars_vertex:pv,color_vertex:mv,common:gv,defaultnormal_vertex:vv,displacementmap_pars_vertex:xv,displacementmap_vertex:_v,emissivemap_fragment:Sv,emissivemap_pars_fragment:Mv,colorspace_fragment:yv,colorspace_pars_fragment:bv,envmap_fragment:Tv,envmap_common_pars_fragment:wv,envmap_pars_fragment:Ev,envmap_pars_vertex:Av,envmap_physical_pars_fragment:Fv,envmap_vertex:Rv,fog_vertex:Cv,fog_pars_vertex:Pv,fog_fragment:Lv,fog_pars_fragment:kv,gradientmap_pars_fragment:Iv,lightmap_pars_fragment:Dv,lights_lambert_fragment:Nv,lights_lambert_pars_fragment:Uv,lights_pars_begin:Ov,lights_toon_fragment:Bv,lights_toon_pars_fragment:Gv,lights_phong_fragment:zv,lights_phong_pars_fragment:Hv,lights_physical_fragment:Vv,lights_physical_pars_fragment:Wv,lights_fragment_begin:qv,lights_fragment_maps:Xv,lights_fragment_end:Yv,lightprobes_pars_fragment:Kv,logdepthbuf_fragment:$v,logdepthbuf_pars_fragment:Zv,logdepthbuf_pars_vertex:Jv,logdepthbuf_vertex:Qv,map_fragment:jv,map_pars_fragment:t1,map_particle_fragment:e1,map_particle_pars_fragment:n1,metalnessmap_fragment:i1,metalnessmap_pars_fragment:s1,morphinstance_vertex:a1,morphcolor_vertex:r1,morphnormal_vertex:o1,morphtarget_pars_vertex:l1,morphtarget_vertex:c1,normal_fragment_begin:d1,normal_fragment_maps:h1,normal_pars_fragment:u1,normal_pars_vertex:f1,normal_vertex:p1,normalmap_pars_fragment:m1,clearcoat_normal_fragment_begin:g1,clearcoat_normal_fragment_maps:v1,clearcoat_pars_fragment:x1,iridescence_pars_fragment:_1,opaque_fragment:S1,packing:M1,premultiplied_alpha_fragment:y1,project_vertex:b1,dithering_fragment:T1,dithering_pars_fragment:w1,roughnessmap_fragment:E1,roughnessmap_pars_fragment:A1,shadowmap_pars_fragment:R1,shadowmap_pars_vertex:C1,shadowmap_vertex:P1,shadowmask_pars_fragment:L1,skinbase_vertex:k1,skinning_pars_vertex:I1,skinning_vertex:D1,skinnormal_vertex:N1,specularmap_fragment:U1,specularmap_pars_fragment:O1,tonemapping_fragment:F1,tonemapping_pars_fragment:B1,transmission_fragment:G1,transmission_pars_fragment:z1,uv_pars_fragment:H1,uv_pars_vertex:V1,uv_vertex:W1,worldpos_vertex:q1,background_vert:X1,background_frag:Y1,backgroundCube_vert:K1,backgroundCube_frag:$1,cube_vert:Z1,cube_frag:J1,depth_vert:Q1,depth_frag:j1,distance_vert:tx,distance_frag:ex,equirect_vert:nx,equirect_frag:ix,linedashed_vert:sx,linedashed_frag:ax,meshbasic_vert:rx,meshbasic_frag:ox,meshlambert_vert:lx,meshlambert_frag:cx,meshmatcap_vert:dx,meshmatcap_frag:hx,meshnormal_vert:ux,meshnormal_frag:fx,meshphong_vert:px,meshphong_frag:mx,meshphysical_vert:gx,meshphysical_frag:vx,meshtoon_vert:xx,meshtoon_frag:_x,points_vert:Sx,points_frag:Mx,shadow_vert:yx,shadow_frag:bx,sprite_vert:Tx,sprite_frag:wx};class Jd extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ip(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ee(5,5,5),a=new ys({name:"CubemapFromEquirect",uniforms:wa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:ga});a.uniforms.tEquirect.value=e;const r=new N(s,a),o=e.minFilter;return e.minFilter===ya&&(e.minFilter=Tn),new Zd(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}class fp{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Zd(1,10,null),this._boxMesh=new N(new ee(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ss||t.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=tf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ju(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ju(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ko(i,t,e){return new Jd(i,{minFilter:ya,generateMipmaps:t,type:Pi,colorSpace:Ho,depthBuffer:e})}function La(i,t,e){return new ys({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:qn,blending:ga,depthTest:!1,depthWrite:!1})}function ju(i){return La(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tf(i){return La(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Ex=256,ef=256,Ax=512;class Rx{constructor(t){this._cubeMapGenerator=new fp(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(pd(6/a),16),Ex),o=Math.min(2*r,ef),l=2/o,c=2/r,d=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=Ko(r,!1,!1),n.texture.minFilter=Tn);const h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Cx());const u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===Ss||t.mapping===Os?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(pd(s),ef),Ax);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ko(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Cx(){return La("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const At={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Ei={basic:{uniforms:Bn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Bn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Bn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Bn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Bn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new ve(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Bn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Bn([At.points,At.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Bn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Bn([At.common,At.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Bn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Bn([At.sprite,At.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:Bn([At.common,At.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:Bn([At.lights,At.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Ei.physical={uniforms:Bn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const Mo={r:0,b:0,g:0},Px=new qe,pp=new ae;pp.set(-1,0,0,0,1,0,0,0,1);function Lx(i,t,e,n,s,a){const r=new ve(0);let o=s===!0?0:1,l,c,d=null,h=0,u=null,f=new WeakMap,v=null;function _(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){const g=M.mapping;(g===Ss||g===Os||g===Ao||g===Ro)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(E):M=t.get(M)}return M}function p(E){const M=E.background;let g=f.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(E,g));const w=E.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==w){const k=M.image;if(!(k&&(M.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;v===null&&(v=new Rx(i)),g.renderTarget=v.fromTexture(M,w,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function m(E){let M=!1;const g=_(E);g===null?T(r,o):g&&g.isColor&&(T(g,1),M=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,M){const g=_(M);g&&g.isCubeTexture?(c===void 0&&(c=new N(new ee(1,1,1),new ys({name:"BackgroundCubeMaterial",uniforms:wa(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,k,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Px.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pp),c.material.toneMapped=we.getTransfer(g.colorSpace)!==Oe,(d!==g||h!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=g,h=g.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new N(new Ae(2,2),new ys({name:"BackgroundMaterial",uniforms:wa(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=we.getTransfer(g.colorSpace)!==Oe,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||h!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=g,h=g.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,M){E.getRGB(Mo,lp(i)),e.buffers.color.setClear(Mo.r,Mo.g,Mo.b,M,a)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return r},setClearColor:function(E,M=1){r.set(E),o=M,T(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(r,o)},render:m,addToRenderList:x,dispose:y}}function kx(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,r=!1;function o(U,F,I,W,X){let et=!1;const H=h(U,W,I,F);a!==H&&(a=H,c(a.object)),et=f(U,W,I,X),et&&v(U,W,I,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(et||r)&&(r=!1,y(U,F,I,W),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function d(U){return i.deleteVertexArray(U)}function h(U,F,I,W){const X=W.wireframe===!0;let et=n[F.id];et===void 0&&(et={},n[F.id]=et);const H=U.isInstancedMesh===!0?U.id:0;let st=et[H];st===void 0&&(st={},et[H]=st);let B=st[I.id];B===void 0&&(B={},st[I.id]=B);let nt=B[X];return nt===void 0&&(nt=u(l()),B[X]=nt),nt}function u(U){const F=[],I=[],W=[];for(let X=0;X<e;X++)F[X]=0,I[X]=0,W[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:I,attributeDivisors:W,object:U,attributes:{},index:null}}function f(U,F,I,W){const X=a.attributes,et=F.attributes;let H=0;const st=I.getAttributes();for(const B in st)if(st[B].location>=0){const it=X[B];let Tt=et[B];if(Tt===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(Tt=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(Tt=U.instanceColor)),it===void 0||it.attribute!==Tt||Tt&&it.data!==Tt.data)return!0;H++}return a.attributesNum!==H||a.index!==W}function v(U,F,I,W){const X={},et=F.attributes;let H=0;const st=I.getAttributes();for(const B in st)if(st[B].location>=0){let it=et[B];it===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(it=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(it=U.instanceColor));const Tt={};Tt.attribute=it,it&&it.data&&(Tt.data=it.data),X[B]=Tt,H++}a.attributes=X,a.attributesNum=H,a.index=W}function _(){const U=a.newAttributes;for(let F=0,I=U.length;F<I;F++)U[F]=0}function p(U){m(U,0)}function m(U,F){const I=a.newAttributes,W=a.enabledAttributes,X=a.attributeDivisors;I[U]=1,W[U]===0&&(i.enableVertexAttribArray(U),W[U]=1),X[U]!==F&&(i.vertexAttribDivisor(U,F),X[U]=F)}function x(){const U=a.newAttributes,F=a.enabledAttributes;for(let I=0,W=F.length;I<W;I++)F[I]!==U[I]&&(i.disableVertexAttribArray(I),F[I]=0)}function T(U,F,I,W,X,et,H){H===!0?i.vertexAttribIPointer(U,F,I,X,et):i.vertexAttribPointer(U,F,I,W,X,et)}function y(U,F,I,W){_();const X=W.attributes,et=I.getAttributes(),H=F.defaultAttributeValues;for(const st in et){const B=et[st];if(B.location>=0){let nt=X[st];if(nt===void 0&&(st==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),st==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor)),nt!==void 0){const it=nt.normalized,Tt=nt.itemSize,Pt=t.get(nt);if(Pt===void 0)continue;const Z=Pt.buffer,xt=Pt.type,Mt=Pt.bytesPerElement,Gt=xt===i.INT||xt===i.UNSIGNED_INT||nt.gpuType===Id;if(nt.isInterleavedBufferAttribute){const bt=nt.data,$t=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,He=nt.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Ot=0;Ot<B.locationSize;Ot++)m(B.location+Ot,bt.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Ot=0;Ot<B.locationSize;Ot++)p(B.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ot=0;Ot<B.locationSize;Ot++)T(B.location+Ot,Tt/B.locationSize,xt,it,$t*Mt,(He+Tt/B.locationSize*Ot)*Mt,Gt)}else{if(nt.isInstancedBufferAttribute){for(let bt=0;bt<B.locationSize;bt++)m(B.location+bt,nt.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let bt=0;bt<B.locationSize;bt++)p(B.location+bt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let bt=0;bt<B.locationSize;bt++)T(B.location+bt,Tt/B.locationSize,xt,it,Tt*Mt,Tt/B.locationSize*bt*Mt,Gt)}}else if(H!==void 0){const it=H[st];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(B.location,it);break;case 3:i.vertexAttrib3fv(B.location,it);break;case 4:i.vertexAttrib4fv(B.location,it);break;default:i.vertexAttrib1fv(B.location,it)}}}}x()}function E(){k();for(const U in n){const F=n[U];for(const I in F){const W=F[I];for(const X in W){const et=W[X];for(const H in et)d(et[H].object),delete et[H];delete W[X]}}delete n[U]}}function M(U){if(n[U.id]===void 0)return;const F=n[U.id];for(const I in F){const W=F[I];for(const X in W){const et=W[X];for(const H in et)d(et[H].object),delete et[H];delete W[X]}}delete n[U.id]}function g(U){for(const F in n){const I=n[F];for(const W in I){const X=I[W];if(X[U.id]===void 0)continue;const et=X[U.id];for(const H in et)d(et[H].object),delete et[H];delete X[U.id]}}}function w(U){for(const F in n){const I=n[F],W=U.isInstancedMesh===!0?U.id:0,X=I[W];if(X!==void 0){for(const et in X){const H=X[et];for(const st in H)d(H[st].object),delete H[st];delete X[et]}delete I[W],Object.keys(I).length===0&&delete n[F]}}}function k(){C(),r=!0,a!==s&&(a=s,c(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function Ix(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Dx(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(g){return!(g!==Ai&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const w=g===Pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Qn&&g!==vi&&!w&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(jt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:y,maxSamples:E,samples:M}}function Nx(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new hs,o=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const v=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||v===null||v.length===0||a&&!p)a?d(null):c();else{const x=a?0:n,T=x*4;let y=m.clippingState||null;l.value=y,y=d(v,u,T,f);for(let E=0;E!==T;++E)y[E]=e[E];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,v){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,v!==!0||p===null){const m=f+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,y=f;T!==_;++T,y+=4)r.copy(h[T]).applyMatrix4(x,o),r.normal.toArray(p,y),p[y+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}const nf=256,Ux=3,Ox=20,mp=256,gp=16,Fx=3,Bx=new A,Gx=new ve;class $o{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fp(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=Bx}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,v=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Gx));const p=new Zd(n,s,d);return p.position.copy(o),p.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=v,t.background=_,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nf,pd(t))}_fromTexture(t,e){t.mapping===Ss||t.mapping===Os?this._setSize(t.image.length===0?nf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Ko(t,!1,!1),n=Math.log2(t)-Ux;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ko(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zx(),this._integrationMaterial=Hx());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/gp);for(let r=0;r<=n;r++){const o=$o.lodToRoughness(r,n);if(r>n-Fx)a.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(mp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vx());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,n)}}function zx(){return La("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mp}u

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
	`)}function Hx(){return La("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gp}},`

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
	`)}function Vx(){return La("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ox}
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
	`)}function Wx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?r(u):a(u)}function a(u){if(u&&u.isTexture){const f=u.mapping;if(f===Ao||f===Ro)if(t.has(u)){const v=t.get(u).texture;return o(v,u.mapping)}else{const v=u.image;if(v&&v.height>0){const _=new Jd(v.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,v=f===Ao||f===Ro,_=f===Ss||f===Os;if(v||_){let p=e.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new $o(i)),p=v?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const x=u.image;return v&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new $o(i)),p=v?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",d),p.texture):null}}}return u}function o(u,f){return f===Ao?u.mapping=Ss:f===Ro&&(u.mapping=Os),u}function l(u){let f=0;const v=6;for(let _=0;_<v;_++)u[_]!==void 0&&f++;return f===v}function c(u){const f=u.target;f.removeEventListener("dispose",c);const v=t.get(f);v!==void 0&&(t.delete(f),v.dispose())}function d(u){const f=u.target;f.removeEventListener("dispose",d);const v=e.get(f);v!==void 0&&(e.delete(f),v.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function qx(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Wi("WebGLRenderer: "+n+" extension not supported."),s}}}function Xx(i,t,e,n){const s={},a=new WeakMap,r=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(const p in v.attributes)t.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete s[v.id],r.unregister(v);const _=a.get(v);_&&(t.remove(_),a.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),r.register(_,_.id,_),e.memory.geometries++),_}function d(v){const _=v.attributes;for(const p in _)t.update(_[p],i.ARRAY_BUFFER)}function h(v){const _=v.index,p=v.attributes.position;let m=0;if(p===void 0)return;const x=_!==null?_.count:p.count-1,T=p.count>=65535?ep:tp,y=new T(Math.ceil(x/3)*6,1),E=y.array;if(_!==null){const g=_.array;m=_.version;for(let w=0,k=0;w<x;w+=3){const C=g[w+0],U=g[w+1],F=g[w+2];E[k++]=C,E[k++]=U,E[k++]=U,E[k++]=F,E[k++]=F,E[k++]=C}}else{m=p.version;for(let g=0,w=0;g<x;g+=3){const k=g+0,C=g+1,U=g+2;E[w++]=k,E[w++]=C,E[w++]=C,E[w++]=U,E[w++]=U,E[w++]=k}}y.version=m;const M=a.get(v);M&&t.remove(M),a.set(v,y)}function u(v){const _=a.get(v);if(_){const p=v.index;p!==null&&_.version<p.version&&h(v)}else h(v);return a.get(v)}function f(){for(const v in s){const _=s[v].deref();_!==void 0&&l(_)}}return{get:c,update:d,getWireframeAttribute:u,dispose:f}}function Yx(i,t,e){let n;function s(h){n=h}let a,r;function o(h){a=h.type,r=h.bytesPerElement}function l(h,u){i.drawElements(n,u,a,h*r),e.update(u,n,1)}function c(h,u,f){f!==0&&(i.drawElementsInstanced(n,u,a,h*r,f),e.update(u,n,f))}function d(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,h,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Kx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:Ce("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $x(i,t,e){const n=new WeakMap,s=new Ke;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let C=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",C)};var f=C;u!==void 0&&u.texture.dispose();const v=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let y=0;v===!0&&(y=1),_===!0&&(y=2),p===!0&&(y=3);let E=o.attributes.position.count*y,M=1;E>t.maxTextureSize&&(M=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const g=new Float32Array(E*M*4*h),w=new Qf(g,E,M,h);w.type=vi,w.needsUpdate=!0;const k=y*4;for(let U=0;U<h;U++){const F=m[U],I=x[U],W=T[U],X=E*M*4*U;for(let et=0;et<F.count;et++){const H=et*k;v===!0&&(s.fromBufferAttribute(F,et),g[X+H+0]=s.x,g[X+H+1]=s.y,g[X+H+2]=s.z,g[X+H+3]=0),_===!0&&(s.fromBufferAttribute(I,et),g[X+H+4]=s.x,g[X+H+5]=s.y,g[X+H+6]=s.z,g[X+H+7]=0),p===!0&&(s.fromBufferAttribute(W,et),g[X+H+8]=s.x,g[X+H+9]=s.y,g[X+H+10]=s.z,g[X+H+11]=W.itemSize===4?s.w:1)}}u={count:h,texture:w,size:new Ft(E,M)},n.set(o,u),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let v=0;for(let p=0;p<c.length;p++)v+=c[p];const _=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Zx(i,t,e,n,s){let a=new WeakMap;function r(c){const d=s.render.frame,h=c.geometry,u=t.get(c,h);if(a.get(u)!==d&&(t.update(u),a.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==d&&(f.update(),a.set(f,d))}return u}function o(){a=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:o}}const Jx={[If]:"LINEAR_TONE_MAPPING",[Df]:"REINHARD_TONE_MAPPING",[Nf]:"CINEON_TONE_MAPPING",[Uf]:"ACES_FILMIC_TONE_MAPPING",[Ff]:"AGX_TONE_MAPPING",[Bf]:"NEUTRAL_TONE_MAPPING",[Of]:"CUSTOM_TONE_MAPPING"};function Qx(i,t,e,n,s,a){const r=new Mi(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new ln;d.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new xe([0,2,0,0,2,0],2));const h=new kg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new N(d,h),f=new hp(-1,1,1,-1,0,1);let v=null,_=null,p=!1,m,x=null,T=[],y=!1,E=performance.now();this.setSize=function(M,g){r.setSize(M,g),o!==null&&o.setSize(M,g),l!==null&&l.setSize(M,g);for(let w=0;w<T.length;w++){const k=T[w];k.setSize&&k.setSize(M,g)}},this.setEffects=function(M){T=M,y=T.length>0&&T[0].isRenderPass===!0;const g=r.width,w=r.height;T.length>0&&o===null&&(o=new Mi(g,w,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),l=new Mi(g,w,{type:Pi,depthBuffer:!1,stencilBuffer:!1}));const k=s===!0&&T.some(C=>C.needsDepthTexture===!0);k!==(r.depthTexture!==null)&&(k===!0&&c===null&&(c=new Ta(g,w),a===!0&&(c.format=Vi,c.type=ba)),r.dispose(),r.depthTexture=k?c:null,r.resolveDepthBuffer=k,r.storeMultisampledDepthBuffer=k);for(let C=0;C<T.length;C++){const U=T[C];U.setSize&&U.setSize(g,w),k&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(M,g){if(p||M.toneMapping===Xi&&T.length===0)return!1;if(x=g,g!==null){const w=g.width,k=g.height;(r.width!==w||r.height!==k)&&this.setSize(w,k)}return y===!1&&M.setRenderTarget(r),m=M.toneMapping,M.toneMapping=Xi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,p=!0;const g=performance.now(),w=(g-E)/1e3;E=g;let k=r,C=o;for(let U=0;U<T.length;U++){const F=T[U];F.enabled!==!1&&(F.render(M,C,k,w),F.needsSwap!==!1&&(k=C,C=C===o?l:o))}if(v!==M.outputColorSpace||_!==M.toneMapping){v=M.outputColorSpace,_=M.toneMapping,h.defines={},we.getTransfer(v)===Oe&&(h.defines.SRGB_TRANSFER="");const U=Jx[_];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=k.texture,M.setRenderTarget(x),M.render(u,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}const vp=new Cn,xp=new Ta(1,1),_p=new sp(1),Sp=new Qf,Mp=new Ym,yp=new ip,sf=[],af=[],rf=new Float32Array(16),of=new Float32Array(9),lf=new Float32Array(4);function ka(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=sf[s];if(a===void 0&&(a=new Float32Array(s),sf[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nl(i,t){let e=af[t];e===void 0&&(e=new Int32Array(t),af[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function t_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function e_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function n_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function i_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;lf.set(n),i.uniformMatrix2fv(this.addr,!1,lf),_n(e,n)}}function s_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;of.set(n),i.uniformMatrix3fv(this.addr,!1,of),_n(e,n)}}function a_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;rf.set(n),i.uniformMatrix4fv(this.addr,!1,rf),_n(e,n)}}function r_(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function o_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function l_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function c_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function d_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function u_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function f_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function il(i){return i.version===0&&(i.compareFunction=Zf,i.needsUpdate=!0),i}function p_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=il(xp):a=vp,e.setTexture2D(t||a,s)}function m_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mp,s)}function g_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=il(_p):a=yp,e.setTextureCube(t||a,s)}function v_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sp,s)}function x_(i){switch(i){case 5126:return jx;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return a_;case 5124:case 35670:return r_;case 35667:case 35671:return o_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return d_;case 36294:return h_;case 36295:return u_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return v_}}function __(i,t){i.uniform1fv(this.addr,t)}function S_(i,t){const e=ka(t,this.size,2);i.uniform2fv(this.addr,e)}function M_(i,t){const e=ka(t,this.size,3);i.uniform3fv(this.addr,e)}function y_(i,t){const e=ka(t,this.size,4);i.uniform4fv(this.addr,e)}function b_(i,t){const e=ka(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function T_(i,t){const e=ka(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function w_(i,t){const e=ka(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E_(i,t){i.uniform1iv(this.addr,t)}function A_(i,t){i.uniform2iv(this.addr,t)}function R_(i,t){i.uniform3iv(this.addr,t)}function C_(i,t){i.uniform4iv(this.addr,t)}function P_(i,t){i.uniform1uiv(this.addr,t)}function L_(i,t){i.uniform2uiv(this.addr,t)}function k_(i,t){i.uniform3uiv(this.addr,t)}function I_(i,t){i.uniform4uiv(this.addr,t)}function D_(i,t,e){const n=this.cache,s=t.length,a=nl(e,s);xn(n,a)||(i.uniform1iv(this.addr,a),_n(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=il(xp):r=vp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function N_(i,t,e){const n=this.cache,s=t.length,a=nl(e,s);xn(n,a)||(i.uniform1iv(this.addr,a),_n(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Mp,a[r])}function U_(i,t,e){const n=this.cache,s=t.length,a=nl(e,s);xn(n,a)||(i.uniform1iv(this.addr,a),_n(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=il(_p):r=yp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||r,a[o])}function O_(i,t,e){const n=this.cache,s=t.length,a=nl(e,s);xn(n,a)||(i.uniform1iv(this.addr,a),_n(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Sp,a[r])}function F_(i){switch(i){case 5126:return __;case 35664:return S_;case 35665:return M_;case 35666:return y_;case 35674:return b_;case 35675:return T_;case 35676:return w_;case 5124:case 35670:return E_;case 35667:case 35671:return A_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return P_;case 36294:return L_;case 36295:return k_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return O_}}class B_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=x_(e.type)}}class G_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F_(e.type)}}class z_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const yc=/(\w+)(\])?(\[|\.)?/g;function cf(i,t){i.seq.push(t),i.map[t.id]=t}function H_(i,t,e){const n=i.name,s=n.length;for(yc.lastIndex=0;;){const a=yc.exec(n),r=yc.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){cf(e,c===void 0?new B_(o,i,t):new G_(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new z_(o),cf(e,h)),e=h}}}class Io{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);H_(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function df(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const V_=37297;let W_=0;function q_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const hf=new ae;function X_(i){we._getMatrix(hf,we.workingColorSpace,i);const t=`mat3( ${hf.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case Vo:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function uf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+q_(i.getShaderSource(t),o)}else return a}function Y_(i,t){const e=X_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const K_={[If]:"Linear",[Df]:"Reinhard",[Nf]:"Cineon",[Uf]:"ACESFilmic",[Ff]:"AgX",[Bf]:"Neutral",[Of]:"Custom"};function $_(i,t){const e=K_[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const yo=new A;function Z_(){we.getLuminanceCoefficients(yo);const i=yo.x.toFixed(4),t=yo.y.toFixed(4),e=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function Q_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function j_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function er(i){return i!==""}function ff(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const tS=/^[ \t]*#include +<([\w\d./]+)>/gm;function gd(i){return i.replace(tS,eS)}function eS(i,t){const e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gd(e)}const nS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mf(i){return i.replace(nS,iS)}function iS(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function gf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const sS={[Eo]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function aS(i){return sS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const rS={[Os]:"ENVMAP_MODE_REFRACTION"};function oS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const lS={[kf]:"ENVMAP_BLENDING_MULTIPLY",[bm]:"ENVMAP_BLENDING_MIX",[Tm]:"ENVMAP_BLENDING_ADD"};function cS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":lS[i.combine]||"ENVMAP_BLENDING_NONE"}function dS(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=aS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=oS(e),h=cS(e),u=J_(e),f=Q_(a),v=s.createProgram();let _,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(er).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(er).join(`
`),p.length>0&&(p+=`
`)):(_=[gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),p=[gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?ue.tonemapping_pars_fragment:"",e.toneMapping!==Xi?$_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Y_("linearToOutputTexel",e.outputColorSpace),Z_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),r=gd(r),r=ff(r,e),r=pf(r,e),o=gd(o),o=ff(o,e),o=pf(o,e),r=mf(r),o=mf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=m+_+r,T=m+p+o,y=df(s,s.VERTEX_SHADER,x),E=df(s,s.FRAGMENT_SHADER,T);s.attachShader(v,y),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function M(C){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(E)||"",W=U.trim(),X=F.trim(),et=I.trim();let H=!0,st=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,y,E);else{const B=uf(s,y,"vertex"),nt=uf(s,E,"fragment");Ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+B+`
`+nt)}else W!==""?jt("WebGLProgram: Program Info Log:",W):(X===""||et==="")&&(st=!1);st&&(C.diagnostics={runnable:H,programLog:W,vertexShader:{log:X,prefix:_},fragmentShader:{log:et,prefix:p}})}s.deleteShader(y),s.deleteShader(E),g=new Io(s,v),w=j_(s,v)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(v,V_)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=E,this}let hS=0;class uS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new fS(t),e.set(t,n)),n}}class fS{constructor(t){this.id=hS++,this.code=t,this.usedTimes=0}}function pS(i){return i===Bs||i===Go||i===zo}function mS(i,t,e,n,s,a){const r=new zd,o=new uS,l=new Set,c=[],d=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,w,k,C,U,F){const I=C.fog,W=U.geometry,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,et=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=t.get(g.envMap||X,et),st=u[g.type];let B=n.precision;g.precision!==null&&(B=n.getMaxPrecision(g.precision),B!==g.precision&&jt("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));const nt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,it=nt!==void 0?nt.length:0;let Tt=0;W.morphAttributes.position!==void 0&&(Tt=1),W.morphAttributes.normal!==void 0&&(Tt=2),W.morphAttributes.color!==void 0&&(Tt=3);let Pt,Z,xt,Mt;if(st){const mt=Ei[st];Pt=mt.vertexShader,Z=mt.fragmentShader}else{Pt=g.vertexShader,Z=g.fragmentShader;const mt=o.getVertexShaderStage(g),ne=o.getFragmentShaderStage(g);o.update(g,mt,ne),xt=mt.id,Mt=ne.id}const Gt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),$t=U.isInstancedMesh===!0,He=U.isBatchedMesh===!0,Ot=!!g.map,pe=!!g.matcap,_e=!!H,Yt=_e&&H.isPMREMTexture===!0,Ge=!!g.aoMap,Ht=!!g.lightMap,Ze=!!g.bumpMap&&g.wireframe===!1,Pe=!!g.normalMap,en=!!g.displacementMap,$e=!!g.emissiveMap,rn=!!g.metalnessMap,Sn=!!g.roughnessMap,wn=g.anisotropy>0,O=g.clearcoat>0,Mn=g.diffuseRoughness>0,Le=g.dispersion>0,Ee=g.retroreflectivity>0,ut=g.iridescence>0,Ye=g.sheen>0,qt=g.transmission>0,Kt=wn&&!!g.anisotropyMap,R=O&&!!g.clearcoatMap,S=O&&!!g.clearcoatNormalMap,z=O&&!!g.clearcoatRoughnessMap,ot=Mn&&!!g.diffuseRoughnessMap,tt=ut&&!!g.iridescenceMap,pt=ut&&!!g.iridescenceThicknessMap,gt=Ye&&!!g.sheenColorMap,Q=Ye&&!!g.sheenRoughnessMap,j=!!g.specularMap,vt=!!g.specularColorMap,Ct=!!g.specularIntensityMap,P=qt&&!!g.transmissionMap,J=qt&&!!g.thicknessMap,ct=!!g.gradientMap,ht=!!g.alphaMap,_t=g.alphaTest>0,yt=!!g.alphaHash,Vt=!!g.extensions;let lt=Xi;g.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(lt=i.toneMapping);const te=Yt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Nt={shaderID:st,shaderType:g.type,shaderName:g.name,vertexShader:Pt,fragmentShader:Z,defines:g.defines,customVertexShaderID:xt,customFragmentShaderID:Mt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:He,batchingColor:He&&U._colorsTexture!==null,instancing:$t,instancingColor:$t&&U.instanceColor!==null,instancingMorph:$t&&U.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ot,matcap:pe,envMap:_e,envMapMode:_e&&H.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?te.length-1:null,envMapSize:Yt?te[0].width:null,aoMap:Ge,lightMap:Ht,bumpMap:Ze,normalMap:Pe,displacementMap:en,emissiveMap:$e,normalMapObjectSpace:Pe&&g.normalMapType===Am,normalMapTangentSpace:Pe&&g.normalMapType===fd,packedNormalMap:Pe&&g.normalMapType===fd&&pS(g.normalMap.format),metalnessMap:rn,roughnessMap:Sn,anisotropy:wn,anisotropyMap:Kt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:Mn,diffuseRoughnessMap:ot,dispersion:Le,retroreflection:Ee,iridescence:ut,iridescenceMap:tt,iridescenceThicknessMap:pt,sheen:Ye,sheenColorMap:gt,sheenRoughnessMap:Q,specularMap:j,specularColorMap:vt,specularIntensityMap:Ct,transmission:qt,transmissionMap:P,thicknessMap:J,gradientMap:ct,opaque:g.transparent===!1&&g.blending===sr&&g.alphaToCoverage===!1,alphaMap:ht,alphaTest:_t,alphaHash:yt,combine:g.combine,mapUv:Ot&&f(g.map.channel),aoMapUv:Ge&&f(g.aoMap.channel),lightMapUv:Ht&&f(g.lightMap.channel),bumpMapUv:Ze&&f(g.bumpMap.channel),normalMapUv:Pe&&f(g.normalMap.channel),displacementMapUv:en&&f(g.displacementMap.channel),emissiveMapUv:$e&&f(g.emissiveMap.channel),metalnessMapUv:rn&&f(g.metalnessMap.channel),roughnessMapUv:Sn&&f(g.roughnessMap.channel),anisotropyMapUv:Kt&&f(g.anisotropyMap.channel),clearcoatMapUv:R&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(g.sheenRoughnessMap.channel),specularMapUv:j&&f(g.specularMap.channel),specularColorMapUv:vt&&f(g.specularColorMap.channel),specularIntensityMapUv:Ct&&f(g.specularIntensityMap.channel),transmissionMapUv:P&&f(g.transmissionMap.channel),thicknessMapUv:J&&f(g.thicknessMap.channel),alphaMapUv:ht&&f(g.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Pe||wn),vertexNormals:!!W.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(Ot||ht),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||W.attributes.normal===void 0&&Pe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:bt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Tt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(mt=>mt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Ot&&g.map.isVideoTexture===!0&&we.getTransfer(g.map.colorSpace)===Oe,decodeVideoTextureEmissive:$e&&g.emissiveMap.isVideoTexture===!0&&we.getTransfer(g.emissiveMap.colorSpace)===Oe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Dn,flipSided:g.side===qn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Vt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&g.extensions.multiDraw===!0||He)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function _(g){const w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(const k in g.defines)w.push(k),w.push(g.defines[k]);return g.isRawShaderMaterial===!1&&(p(w,g),m(w,g)),w.push(g.customProgramCacheKey),w.join()}function p(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function m(g,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function x(g){const w=u[g.type];let k;if(w){const C=Ei[w];k=Cg.clone(C.uniforms)}else k=g.uniforms;return k}function T(g,w){let k=d.get(w);return k!==void 0?++k.usedTimes:(k=new dS(i,w,g,s),c.push(k),d.set(w,k)),k}function y(g){if(--g.usedTimes===0){const w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),d.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function M(){o.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:x,acquireProgram:T,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:M}}function gS(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function vS(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xf(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,v,_,p,m){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:v,materialVariant:r(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},i[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=v,x.materialVariant=r(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=p,x.group=m),t++,x}function l(u,f,v,_,p,m,x){x.reversedDepth===!0&&(p=-p);const T=o(u,f,v,_,p,m);v.transmission>0?n.push(T):v.transparent===!0?s.push(T):e.push(T)}function c(u,f,v,_,p,m){const x=o(u,f,v,_,p,m);v.transmission>0?n.unshift(x):v.transparent===!0?s.unshift(x):e.unshift(x)}function d(u,f){e.length>1&&e.sort(u||vS),n.length>1&&n.sort(f||vf),s.length>1&&s.sort(f||vf)}function h(){for(let u=t,f=i.length;u<f;u++){const v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:h,sort:d}}function xS(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new xf,i.set(n,[r])):s>=a.length?(r=new xf,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function _S(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new ve};break;case"SpotLight":e={position:new A,direction:new A,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new ve,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":e={color:new ve,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function SS(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let MS=0;function yS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bS(i){const t=new _S,e=SS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new A,a=new qe,r=new qe;function o(c){let d=0,h=0,u=0,f=0,v=0,_=0,p=0,m=0,x=0,T=0,y=0,E=0,M=0,g=0,w=0,k=0;c.sort(yS);for(let U=0,F=c.length;U<F;U++){const I=c[U],W=I.color,X=I.intensity,et=I.distance;let H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Bs?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=W.r*X,h+=W.g*X,u+=W.b*X;else if(I.isSunLight){const st=t.get(I);if(st.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const B=I.shadow,nt=e.get(I);nt.shadowIntensity=B.intensity,nt.shadowBias=B.bias,nt.shadowNormalBias=B.normalBias,nt.shadowRadius=B.radius,nt.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[v]=nt,n.sunShadowMap[v]=H;const it=B.getViewportCount();for(let Tt=0;Tt<it;Tt++)n.sunShadowMatrix[_+Tt]=B.getMatrix(Tt),n.sunShadowCascade[_+Tt]=B._cascadeData[Tt];_+=it,v++}n.sun[f]=st,f++}else if(I.isDirectionalLight){const st=t.get(I);if(st.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const B=I.shadow,nt=e.get(I);nt.shadowIntensity=B.intensity,nt.shadowBias=B.bias,nt.shadowNormalBias=B.normalBias,nt.shadowRadius=B.radius,nt.shadowMapSize=B.mapSize,n.directionalShadow[p]=nt,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=I.shadow.matrix,E++}n.directional[p]=st,p++}else if(I.isSpotLight){const st=t.get(I);st.position.setFromMatrixPosition(I.matrixWorld),st.color.copy(W).multiplyScalar(X),st.distance=et,st.coneCos=Math.cos(I.angle),st.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),st.decay=I.decay,n.spot[x]=st;const B=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,B.updateMatrices(I),I.castShadow&&k++),n.spotLightMatrix[x]=B.matrix,I.castShadow){const nt=e.get(I);nt.shadowIntensity=B.intensity,nt.shadowBias=B.bias,nt.shadowNormalBias=B.normalBias,nt.shadowRadius=B.radius,nt.shadowMapSize=B.mapSize,n.spotShadow[x]=nt,n.spotShadowMap[x]=H,g++}x++}else if(I.isRectAreaLight){const st=t.get(I);st.color.copy(W).multiplyScalar(X),st.halfWidth.set(I.width*.5,0,0),st.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=st,T++}else if(I.isPointLight){const st=t.get(I);if(st.color.copy(I.color).multiplyScalar(I.intensity),st.distance=I.distance,st.decay=I.decay,I.castShadow){const B=I.shadow,nt=e.get(I);nt.shadowIntensity=B.intensity,nt.shadowBias=B.bias,nt.shadowNormalBias=B.normalBias,nt.shadowRadius=B.radius,nt.shadowMapSize=B.mapSize,nt.shadowCameraNear=B.camera.near,nt.shadowCameraFar=B.camera.far,n.pointShadow[m]=nt,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=I.shadow.matrix,M++}n.point[m]=st,m++}else if(I.isHemisphereLight){const st=t.get(I);st.skyColor.copy(I.color).multiplyScalar(X),st.groundColor.copy(I.groundColor).multiplyScalar(X),n.hemi[y]=st,y++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const C=n.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==T||C.hemiLength!==y||C.numSunShadows!==v||C.numDirectionalShadows!==E||C.numPointShadows!==M||C.numSpotShadows!==g||C.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=T,n.point.length=m,n.hemi.length=y,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+w-k,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=k,C.sunLength=f,C.directionalLength=p,C.pointLength=m,C.spotLength=x,C.rectAreaLength=T,C.hemiLength=y,C.numSunShadows=v,C.numDirectionalShadows=E,C.numPointShadows=M,C.numSpotShadows=g,C.numSpotMaps=w,n.version=MS++)}function l(c,d){let h=0,u=0,f=0,v=0,_=0,p=0;const m=d.matrixWorldInverse;for(let x=0,T=c.length;x<T;x++){const y=c[x];if(y.isSunLight){const E=n.sun[h];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),h++}else if(y.isDirectionalLight){const E=n.directional[u];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(y.isSpotLight){const E=n.spot[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),v++}else if(y.isRectAreaLight){const E=n.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),r.identity(),a.copy(y.matrixWorld),a.premultiply(m),r.extractRotation(a),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),_++}else if(y.isPointLight){const E=n.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const E=n.hemi[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function _f(i){const t=new bS(i),e=[],n=[],s=[];function a(h){d.camera=h,e.length=0,n.length=0,s.length=0}function r(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}const d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function TS(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new _f(i),t.set(s,[o])):a>=r.length?(o=new _f(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const wS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ES=`uniform sampler2D shadow_pass;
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
}`,AS=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],RS=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Sf=new qe,Za=new A,bc=new A;function CS(i,t,e){let n=new mr;const s=new Ft,a=new Ft,r=new Ke,o=new Ig,l=new Dg,c={},d=e.maxTextureSize,h={[Us]:qn,[qn]:Us,[Dn]:Dn},u=new ys({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:wS,fragmentShader:ES}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const v=new ln;v.setAttribute("position",new Ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new N(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eo;let m=this.type;this.render=function(M,g,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===sm&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Eo);const k=i.getRenderTarget(),C=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ga),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const I=m!==this.type;I&&g.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(X=>X.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,X=M.length;W<X;W++){const et=M[W],H=et.shadow;if(H===void 0){jt("WebGLShadowMap:",et,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const st=H.getFrameExtents();s.multiply(st),a.copy(H.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/st.x),s.x=a.x*st.x,H.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/st.y),s.y=a.y*st.y,H.mapSize.y=a.y));const B=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=B,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===tr){if(et.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Mi(s.x,s.y,{format:Bs,type:Pi,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),H.map.texture.name=et.name+".shadowMap",H.map.depthTexture=new Ta(s.x,s.y,vi),H.map.depthTexture.name=et.name+".shadowMapDepth",H.map.depthTexture.format=$i,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=se,H.map.depthTexture.magFilter=se}else et.isPointLight?(H.map=new Jd(s.x),H.map.depthTexture=new sp(s.x,Ci)):(H.map=new Mi(s.x,s.y),H.map.depthTexture=new Ta(s.x,s.y,Ci)),H.map.depthTexture.name=et.name+".shadowMap",H.map.depthTexture.format=$i,this.type===Eo?(H.map.depthTexture.compareFunction=B?$f:Kf,H.map.depthTexture.minFilter=Tn,H.map.depthTexture.magFilter=Tn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=se,H.map.depthTexture.magFilter=se);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const nt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();et.isPointLight!==!0&&H.updateMatrices(et,w);const it=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let Tt=0;Tt<nt;Tt++){const Pt=H.getCamera(Tt);if(et.isPointLight){const Z=H.camera,xt=H.matrix,Mt=et.distance||Z.far;Mt!==Z.far&&(Z.far=Mt,Z.updateProjectionMatrix()),Za.setFromMatrixPosition(et.matrixWorld),Z.position.copy(Za),bc.copy(Z.position),bc.add(AS[Tt]),Z.up.copy(RS[Tt]),Z.lookAt(bc),Z.updateMatrixWorld(),xt.makeTranslation(-Za.x,-Za.y,-Za.z),Sf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Sf,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Tt),i.clear();else{Tt===0&&(i.setRenderTarget(H.map),i.clear());const Z=H.getViewport(Tt);r.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),F.viewport(r)}n=H.getFrustum(Tt),y(g,w,Pt,et,it,this.type)}H.isPointLightShadow!==!0&&this.type===tr&&x(H,w),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(k,C,U)};function x(M,g){const w=t.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Mi(s.x,s.y,{format:Bs,type:Pi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,w,u,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,w,f,_,null)}function T(M,g,w,k){let C=null;const U=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)C=U;else if(C=w.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const F=C.uuid,I=g.uuid;let W=c[F];W===void 0&&(W={},c[F]=W);let X=W[I];X===void 0&&(X=C.clone(),W[I]=X,g.addEventListener("dispose",E)),C=X}if(C.visible=g.visible,C.wireframe=g.wireframe,k===tr?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:h[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const F=i.properties.get(C);F.light=w}return C}function y(M,g,w,k,C,U){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===tr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);const W=t.update(M),X=M.material;if(Array.isArray(X)){const et=W.groups;for(let H=0,st=et.length;H<st;H++){const B=et[H],nt=X[B.materialIndex];if(nt&&nt.visible){const it=T(M,nt,k,U);M.onBeforeShadow(i,M,g,w,W,it,B),i.renderBufferDirect(w,null,W,it,M,B),M.onAfterShadow(i,M,g,w,W,it,B)}}}else if(X.visible){const et=T(M,X,k,U);M.onBeforeShadow(i,M,g,w,W,et,null),i.renderBufferDirect(w,null,W,et,M,null),M.onAfterShadow(i,M,g,w,W,et,null)}}const I=M.children;for(let W=0,X=I.length;W<X;W++)y(I[W],g,w,k,C,U)}function E(M){M.target.removeEventListener("dispose",E);for(const w in c){const k=c[w],C=M.target.uuid;C in k&&(k[C].dispose(),delete k[C])}}}function PS(i,t){function e(){let P=!1;const J=new Ke;let ct=null;const ht=new Ke(0,0,0,0);return{setMask:function(_t){ct!==_t&&!P&&(i.colorMask(_t,_t,_t,_t),ct=_t)},setLocked:function(_t){P=_t},setClear:function(_t,yt,Vt,lt,te){te===!0&&(_t*=lt,yt*=lt,Vt*=lt),J.set(_t,yt,Vt,lt),ht.equals(J)===!1&&(i.clearColor(_t,yt,Vt,lt),ht.copy(J))},reset:function(){P=!1,ct=null,ht.set(-1,0,0,0)}}}function n(){let P=!1,J=!1,ct=null,ht=null,_t=null;return{setReversed:function(yt){if(J!==yt){const Vt=t.get("EXT_clip_control");yt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),J=yt;const lt=_t;_t=null,this.setClear(lt)}},getReversed:function(){return J},setTest:function(yt){yt?bt(i.DEPTH_TEST):$t(i.DEPTH_TEST)},setMask:function(yt){ct!==yt&&!P&&(i.depthMask(yt),ct=yt)},setFunc:function(yt){if(J&&(yt=Fm[yt]),ht!==yt){switch(yt){case Cc:i.depthFunc(i.NEVER);break;case Pc:i.depthFunc(i.ALWAYS);break;case Lc:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case kc:i.depthFunc(i.EQUAL);break;case Ic:i.depthFunc(i.GEQUAL);break;case Dc:i.depthFunc(i.GREATER);break;case Nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=yt}},setLocked:function(yt){P=yt},setClear:function(yt){_t!==yt&&(_t=yt,J&&(yt=1-yt),i.clearDepth(yt))},reset:function(){P=!1,ct=null,ht=null,_t=null,J=!1}}}function s(){let P=!1,J=null,ct=null,ht=null,_t=null,yt=null,Vt=null,lt=null,te=null;return{setTest:function(Nt){P||(Nt?bt(i.STENCIL_TEST):$t(i.STENCIL_TEST))},setMask:function(Nt){J!==Nt&&!P&&(i.stencilMask(Nt),J=Nt)},setFunc:function(Nt,mt,ne){(ct!==Nt||ht!==mt||_t!==ne)&&(i.stencilFunc(Nt,mt,ne),ct=Nt,ht=mt,_t=ne)},setOp:function(Nt,mt,ne){(yt!==Nt||Vt!==mt||lt!==ne)&&(i.stencilOp(Nt,mt,ne),yt=Nt,Vt=mt,lt=ne)},setLocked:function(Nt){P=Nt},setClear:function(Nt){te!==Nt&&(i.clearStencil(Nt),te=Nt)},reset:function(){P=!1,J=null,ct=null,ht=null,_t=null,yt=null,Vt=null,lt=null,te=null}}}const a=new e,r=new n,o=new s;let l={};const c=new WeakMap;let d={},h={},u={},f=new WeakMap,v=[],_=null,p=!1,m=null,x=null,T=null,y=null,E=null,M=null,g=null,w=new ve(0,0,0),k=0,C=!1,U=null,F=null,I=null,W=null,X=null;const et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,st=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=st>=1):B.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=st>=2);let nt=null,it={};const Tt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),Z=new Ke().fromArray(Tt),xt=new Ke().fromArray(Pt);function Mt(P,J,ct,ht){const _t=new Uint8Array(4),yt=i.createTexture();i.bindTexture(P,yt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<ct;Vt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(J+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return yt}const Gt={};Gt[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),r.setFunc(hr),Pe(!1),en(cu),bt(i.CULL_FACE),Ht(ga);function bt(P){d[P]!==!0&&(i.enable(P),d[P]=!0)}function $t(P){d[P]!==!1&&(i.disable(P),d[P]=!1)}function He(P,J){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===J&&u[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),u[i.DRAW_FRAMEBUFFER]=J,u[i.READ_FRAMEBUFFER]=J,!0):u[P]===J?!1:(i.bindFramebuffer(P,J),u[P]=J,!0)}function Ot(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function pe(P,J){let ct=v,ht=!1;if(P){ct=f.get(J),ct===void 0&&(ct=[],f.set(J,ct));const _t=P.textures;if(ct.length!==_t.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Vt=_t.length;yt<Vt;yt++)ct[yt]=i.COLOR_ATTACHMENT0+yt;ct.length=_t.length,ht=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,ht=!0);ht&&i.drawBuffers(ct)}function _e(P){return _!==P?(i.useProgram(P),_=P,!0):!1}const Yt={[fa]:i.FUNC_ADD,[rm]:i.FUNC_SUBTRACT,[om]:i.FUNC_REVERSE_SUBTRACT};Yt[lm]=i.MIN,Yt[cm]=i.MAX;const Ge={[dm]:i.ZERO,[hm]:i.ONE,[um]:i.SRC_COLOR,[Pf]:i.SRC_ALPHA,[xm]:i.SRC_ALPHA_SATURATE,[gm]:i.DST_COLOR,[pm]:i.DST_ALPHA,[fm]:i.ONE_MINUS_SRC_COLOR,[Lf]:i.ONE_MINUS_SRC_ALPHA,[vm]:i.ONE_MINUS_DST_COLOR,[mm]:i.ONE_MINUS_DST_ALPHA,[_m]:i.CONSTANT_COLOR,[Sm]:i.ONE_MINUS_CONSTANT_COLOR,[Mm]:i.CONSTANT_ALPHA,[ym]:i.ONE_MINUS_CONSTANT_ALPHA};function Ht(P,J,ct,ht,_t,yt,Vt,lt,te,Nt){if(P===ga){p===!0&&($t(i.BLEND),p=!1);return}if(p===!1&&(bt(i.BLEND),p=!0),P!==am){if(P!==m||Nt!==C){if((x!==fa||E!==fa)&&(i.blendEquation(i.FUNC_ADD),x=fa,E=fa),Nt)switch(P){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case du:i.blendFunc(i.ONE,i.ONE);break;case hu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ce("WebGLState: Invalid blending: ",P);break}else switch(P){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case du:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hu:Ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uu:Ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ce("WebGLState: Invalid blending: ",P);break}T=null,y=null,M=null,g=null,w.set(0,0,0),k=0,m=P,C=Nt}return}_t=_t||J,yt=yt||ct,Vt=Vt||ht,(J!==x||_t!==E)&&(i.blendEquationSeparate(Yt[J],Yt[_t]),x=J,E=_t),(ct!==T||ht!==y||yt!==M||Vt!==g)&&(i.blendFuncSeparate(Ge[ct],Ge[ht],Ge[yt],Ge[Vt]),T=ct,y=ht,M=yt,g=Vt),(lt.equals(w)===!1||te!==k)&&(i.blendColor(lt.r,lt.g,lt.b,te),w.copy(lt),k=te),m=P,C=!1}function Ze(P,J){P.side===Dn?$t(i.CULL_FACE):bt(i.CULL_FACE);let ct=P.side===qn;J&&(ct=!ct),Pe(ct),P.blending===sr&&P.transparent===!1?Ht(ga):Ht(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),a.setMask(P.colorWrite);const ht=P.stencilWrite;o.setTest(ht),ht&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),rn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):$t(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(P){U!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),U=P)}function en(P){P!==em?(bt(i.CULL_FACE),P!==F&&(P===cu?i.cullFace(i.BACK):P===nm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$t(i.CULL_FACE),F=P}function $e(P){P!==I&&(H&&i.lineWidth(P),I=P)}function rn(P,J,ct){P?(bt(i.POLYGON_OFFSET_FILL),(W!==J||X!==ct)&&(W=J,X=ct,r.getReversed()&&(J=-J,ct=-ct),i.polygonOffset(J,ct))):$t(i.POLYGON_OFFSET_FILL)}function Sn(P){P?bt(i.SCISSOR_TEST):$t(i.SCISSOR_TEST)}function wn(P){P===void 0&&(P=i.TEXTURE0+et-1),nt!==P&&(i.activeTexture(P),nt=P)}function O(P,J,ct){ct===void 0&&(nt===null?ct=i.TEXTURE0+et-1:ct=nt);let ht=it[ct];ht===void 0&&(ht={type:void 0,texture:void 0},it[ct]=ht),(ht.type!==P||ht.texture!==J)&&(nt!==ct&&(i.activeTexture(ct),nt=ct),i.bindTexture(P,J||Gt[P]),ht.type=P,ht.texture=J)}function Mn(){const P=it[nt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Le(){try{i.compressedTexImage2D(...arguments)}catch(P){Ce("WebGLState:",P)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(P){Ce("WebGLState:",P)}}function ut(){try{i.texSubImage2D(...arguments)}catch(P){Ce("WebGLState:",P)}}function Ye(){try{i.texSubImage3D(...arguments)}catch(P){Ce("WebGLState:",P)}}function qt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ce("WebGLState:",P)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ce("WebGLState:",P)}}function R(){try{i.texStorage2D(...arguments)}catch(P){Ce("WebGLState:",P)}}function S(){try{i.texStorage3D(...arguments)}catch(P){Ce("WebGLState:",P)}}function z(){try{i.texImage2D(...arguments)}catch(P){Ce("WebGLState:",P)}}function ot(){try{i.texImage3D(...arguments)}catch(P){Ce("WebGLState:",P)}}function tt(P){return h[P]!==void 0?h[P]:i.getParameter(P)}function pt(P,J){h[P]!==J&&(i.pixelStorei(P,J),h[P]=J)}function gt(P){Z.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function Q(P){xt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),xt.copy(P))}function j(P,J){let ct=c.get(J);ct===void 0&&(ct=new WeakMap,c.set(J,ct));let ht=ct.get(P);ht===void 0&&(ht=i.getUniformBlockIndex(J,P.name),i.uniformBlockBinding(J,ht,ht),ct.set(P,ht))}function vt(P,J,ct){const _t=c.get(J).get(P);l[_t]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,ct),l[_t]=ct)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},nt=null,it={},u={},l={},f=new WeakMap,v=[],_=null,p=!1,m=null,x=null,T=null,y=null,E=null,M=null,g=null,w=new ve(0,0,0),k=0,C=!1,U=null,F=null,I=null,W=null,X=null,Z.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:bt,disable:$t,bindFramebuffer:He,getBoundFramebuffer:Ot,drawBuffers:pe,useProgram:_e,setBlending:Ht,setMaterial:Ze,setFlipSided:Pe,setCullFace:en,setLineWidth:$e,setPolygonOffset:rn,setScissorTest:Sn,activeTexture:wn,bindTexture:O,unbindTexture:Mn,compressedTexImage2D:Le,compressedTexImage3D:Ee,texImage2D:z,texImage3D:ot,pixelStorei:pt,getParameter:tt,updateUBOMapping:j,uniformBlockBinding:vt,texStorage2D:R,texStorage3D:S,texSubImage2D:ut,texSubImage3D:Ye,compressedTexSubImage2D:qt,compressedTexSubImage3D:Kt,scissor:gt,viewport:Q,reset:Ct}}function LS(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,d=new WeakMap,h=new Set;let u;const f=new WeakMap,v=new Set,_=new FinalizationRegistry(R=>v.delete(R));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return p?new OffscreenCanvas(R,S):pr("canvas")}function x(R,S,z){let ot=1;const tt=Kt(R);if((tt.width>z||tt.height>z)&&(ot=z/Math.max(tt.width,tt.height)),ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const pt=Math.floor(ot*tt.width),gt=Math.floor(ot*tt.height);u===void 0&&(u=m(pt,gt));const Q=S?m(pt,gt):u;return Q.width=pt,Q.height=gt,Q.getContext("2d").drawImage(R,0,0,pt,gt),jt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+pt+"x"+gt+")."),Q}else return"data"in R&&jt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function T(R){return R.type===vi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,S,z,ot,tt,pt=!1){if(R!==null){if(i[R]!==void 0)return i[R];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;ot&&(gt=t.get("EXT_texture_norm16"),gt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===i.RED&&(z===i.FLOAT&&(Q=i.R32F),z===i.HALF_FLOAT&&(Q=i.R16F),z===i.UNSIGNED_BYTE&&(Q=i.R8),z===i.UNSIGNED_SHORT&&gt&&(Q=gt.R16_EXT),z===i.SHORT&&gt&&(Q=gt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.R8UI),z===i.UNSIGNED_SHORT&&(Q=i.R16UI),z===i.UNSIGNED_INT&&(Q=i.R32UI),z===i.BYTE&&(Q=i.R8I),z===i.SHORT&&(Q=i.R16I),z===i.INT&&(Q=i.R32I)),S===i.RG&&(z===i.FLOAT&&(Q=i.RG32F),z===i.HALF_FLOAT&&(Q=i.RG16F),z===i.UNSIGNED_BYTE&&(Q=i.RG8),z===i.UNSIGNED_SHORT&&gt&&(Q=gt.RG16_EXT),z===i.SHORT&&gt&&(Q=gt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.RG8UI),z===i.UNSIGNED_SHORT&&(Q=i.RG16UI),z===i.UNSIGNED_INT&&(Q=i.RG32UI),z===i.BYTE&&(Q=i.RG8I),z===i.SHORT&&(Q=i.RG16I),z===i.INT&&(Q=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),z===i.UNSIGNED_INT&&(Q=i.RGB32UI),z===i.BYTE&&(Q=i.RGB8I),z===i.SHORT&&(Q=i.RGB16I),z===i.INT&&(Q=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),z===i.UNSIGNED_INT&&(Q=i.RGBA32UI),z===i.BYTE&&(Q=i.RGBA8I),z===i.SHORT&&(Q=i.RGBA16I),z===i.INT&&(Q=i.RGBA32I)),S===i.RGB&&(z===i.UNSIGNED_SHORT&&gt&&(Q=gt.RGB16_EXT),z===i.SHORT&&gt&&(Q=gt.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),S===i.RGBA){const j=pt?Vo:we.getTransfer(tt);z===i.FLOAT&&(Q=i.RGBA32F),z===i.HALF_FLOAT&&(Q=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Q=j===Oe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&gt&&(Q=gt.RGBA16_EXT),z===i.SHORT&&gt&&(Q=gt.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function g(R,S){let z;return R?S===null||S===Ci||S===ba?z=i.DEPTH24_STENCIL8:S===vi?z=i.DEPTH32F_STENCIL8:S===ur&&(z=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ci||S===ba?z=i.DEPTH_COMPONENT24:S===vi?z=i.DEPTH_COMPONENT32F:S===ur&&(z=i.DEPTH_COMPONENT16),z}function w(R,S){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==se&&R.minFilter!==Tn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function k(R){const S=new WeakRef(R);n.get(R).__ref=S,v.add(S),_.register(R,S,S)}function C(R){const S=n.get(R).__ref;S!==void 0&&(v.delete(S),_.unregister(S))}function U(R){I(R.target)}function F(R){W(R.target)}function I(R){R.removeEventListener("dispose",U),C(R),et(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&h.delete(R)}function W(R){R.removeEventListener("dispose",F),C(R),st(R)}function X(){for(const R of v){const S=R.deref();S!==void 0&&(S.isRenderTarget===!0?W(S):I(S))}v.clear(),h.clear()}function et(R){const S=n.get(R);if(S.__webglInit===void 0)return;const z=R.source,ot=f.get(z);if(ot){const tt=ot[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&H(R),Object.keys(ot).length===0&&f.delete(z)}n.remove(R)}function H(R){const S=n.get(R);i.deleteTexture(S.__webglTexture);const z=R.source,ot=f.get(z);delete ot[S.__cacheKey],r.memory.textures--}function st(R){const S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();const z=R.depthTexture;if(z&&z.renderTarget===R&&I(z),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let pt=0;pt<S.__webglFramebuffer[tt].length;pt++)i.deleteFramebuffer(S.__webglFramebuffer[tt][pt]);else i.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[tt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const ot=R.textures;for(let tt=0,pt=ot.length;tt<pt;tt++){const gt=n.get(ot[tt]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),r.memory.textures--),n.remove(ot[tt])}n.remove(R)}let B=0;function nt(){B=0}function it(){return B}function Tt(R){B=R}function Pt(){const R=B;return R>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,R}function Z(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function xt(R,S){const z=n.get(R);if(R.isVideoTexture&&Ye(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const ot=R.image;if(ot===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(z,R,S);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function Mt(R,S){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ht(z,R,S);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function Gt(R,S){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ht(z,R,S);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function bt(R,S){const z=n.get(R);if(R.version>0&&z.__version!==R.version){Ze(z,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}const $t={[Fs]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[Uc]:i.MIRRORED_REPEAT},He={[se]:i.NEAREST,[Wl]:i.NEAREST_MIPMAP_NEAREST,[fu]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[wm]:i.LINEAR_MIPMAP_NEAREST,[ya]:i.LINEAR_MIPMAP_LINEAR},Ot={[Cm]:i.NEVER,[Zf]:i.ALWAYS,[Pm]:i.LESS,[Kf]:i.LEQUAL,[Lm]:i.EQUAL,[$f]:i.GEQUAL,[km]:i.GREATER,[Im]:i.NOTEQUAL};function pe(R,S){let z=S.magFilter,ot=S.minFilter;if(S.type===vi&&S.format!==$i&&S.format!==Vi&&t.has("OES_texture_float_linear")===!1&&((z!==se||ot!==se&&ot!==Wl)&&Wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=se,ot=ot!==se&&ot!==Tn&&S.mipmaps.length>0?Wl:se),i.texParameteri(R,i.TEXTURE_WRAP_S,$t[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,$t[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,$t[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,He[z]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,He[ot]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===se||S.minFilter!==fu&&S.minFilter!==ya||S.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function _e(R,S){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",U),k(S));const ot=S.source;let tt=f.get(ot);tt===void 0&&(tt={},f.set(ot,tt));const pt=Z(S);if(pt!==R.__cacheKey){tt[pt]===void 0&&(tt[pt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,z=!0),tt[pt].usedTimes++;const gt=tt[R.__cacheKey];gt!==void 0&&(tt[R.__cacheKey].usedTimes--,gt.usedTimes===0&&H(S)),R.__cacheKey=pt,R.__webglTexture=tt[pt].texture}return z}function Yt(R,S,z){return Math.floor(Math.floor(R/z)/S)}function Ge(R,S,z,ot){const pt=R.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,z,ot,S.data);else{pt.sort((Ct,P)=>Ct.start-P.start);let gt=0;for(let Ct=1;Ct<pt.length;Ct++){const P=pt[gt],J=pt[Ct],ct=P.start+P.count,ht=Yt(J.start,S.width,4),_t=Yt(P.start,S.width,4);J.start<=ct+1&&ht===_t&&Yt(J.start+J.count-1,S.width,4)===ht?P.count=Math.max(P.count,J.start+J.count-P.start):(++gt,pt[gt]=J)}pt.length=gt+1;const Q=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Ct=0,P=pt.length;Ct<P;Ct++){const J=pt[Ct],ct=Math.floor(J.start/4),ht=Math.ceil(J.count/4),_t=ct%S.width,yt=Math.floor(ct/S.width),Vt=ht,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,_t,yt,Vt,lt,z,ot,S.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function Ht(R,S,z){let ot=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ot=i.TEXTURE_3D);const tt=_e(R,S),pt=S.source;e.bindTexture(ot,R.__webglTexture,i.TEXTURE0+z);const gt=n.get(pt);if(pt.version!==gt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const lt=we.getPrimaries(we.workingColorSpace),te=S.colorSpace===ms?null:we.getPrimaries(S.colorSpace),Nt=S.colorSpace===ms||lt===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let j=x(S.image,!1,s.maxTextureSize);j=qt(S,j);const vt=a.convert(S.format,S.colorSpace),Ct=a.convert(S.type);let P=M(S.internalFormat,vt,Ct,S.normalized,S.colorSpace,S.isVideoTexture);pe(ot,S);let J;const ct=S.mipmaps,ht=S.isVideoTexture!==!0,_t=gt.__version===void 0||tt===!0,yt=pt.dataReady,Vt=w(S,j);if(S.isDepthTexture)P=g(S.format===Vi,S.type),_t&&(ht?e.texStorage2D(i.TEXTURE_2D,1,P,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,P,j.width,j.height,0,vt,Ct,null));else if(S.isDataTexture)if(ct.length>0){ht&&_t&&e.texStorage2D(i.TEXTURE_2D,Vt,P,ct[0].width,ct[0].height);for(let lt=0,te=ct.length;lt<te;lt++)J=ct[lt],ht?yt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,vt,Ct,J.data):e.texImage2D(i.TEXTURE_2D,lt,P,J.width,J.height,0,vt,Ct,J.data);S.generateMipmaps=!1}else ht?(_t&&e.texStorage2D(i.TEXTURE_2D,Vt,P,j.width,j.height),yt&&Ge(S,j,vt,Ct)):e.texImage2D(i.TEXTURE_2D,0,P,j.width,j.height,0,vt,Ct,j.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ht&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,P,ct[0].width,ct[0].height,j.depth);for(let lt=0,te=ct.length;lt<te;lt++)if(J=ct[lt],S.format!==Ai)if(vt!==null)if(ht){if(yt)if(S.layerUpdates.size>0){const Nt=Qu(J.width,J.height,S.format,S.type);for(const mt of S.layerUpdates){const ne=J.data.subarray(mt*Nt/J.data.BYTES_PER_ELEMENT,(mt+1)*Nt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,mt,J.width,J.height,1,vt,ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,j.depth,vt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,P,J.width,J.height,j.depth,0,J.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,j.depth,vt,Ct,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,P,J.width,J.height,j.depth,0,vt,Ct,J.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ht&&_t&&e.texStorage2D(i.TEXTURE_2D,Vt,P,ct[0].width,ct[0].height);for(let lt=0,te=ct.length;lt<te;lt++)J=ct[lt],S.format!==Ai?vt!==null?ht?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,vt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,P,J.width,J.height,0,J.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?yt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,vt,Ct,J.data):e.texImage2D(i.TEXTURE_2D,lt,P,J.width,J.height,0,vt,Ct,J.data)}else if(S.isDataArrayTexture)if(ht){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,P,j.width,j.height,j.depth),yt)if(S.layerUpdates.size>0){const lt=Qu(j.width,j.height,S.format,S.type);for(const te of S.layerUpdates){const Nt=j.data.subarray(te*lt/j.data.BYTES_PER_ELEMENT,(te+1)*lt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,j.width,j.height,1,vt,Ct,Nt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,vt,Ct,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,j.width,j.height,j.depth,0,vt,Ct,j.data);else if(S.isData3DTexture)ht?(_t&&e.texStorage3D(i.TEXTURE_3D,Vt,P,j.width,j.height,j.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,vt,Ct,j.data)):e.texImage3D(i.TEXTURE_3D,0,P,j.width,j.height,j.depth,0,vt,Ct,j.data);else if(S.isFramebufferTexture){if(_t)if(ht)e.texStorage2D(i.TEXTURE_2D,Vt,P,j.width,j.height);else{let lt=j.width,te=j.height;for(let Nt=0;Nt<Vt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,P,lt,te,0,vt,Ct,null),lt>>=1,te>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==lt){lt.appendChild(j),h.add(S),lt.onpaint=ne=>{const Ve=ne.changedElements;for(const En of h)Ve.includes(En.image)&&(En.needsUpdate=!0)},lt.requestPaint();return}let te;try{te=lt.getElementImageDefaultSize(j)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;lt.requestPaint();return}const Nt=Math.ceil(te.width),mt=Math.ceil(te.height);if(Nt===0||mt===0)return;(_t||R.__width!==Nt||R.__height!==mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,mt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Nt,R.__height=mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Nt,height:mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ht&&_t){const lt=Kt(ct[0]);e.texStorage2D(i.TEXTURE_2D,Vt,P,lt.width,lt.height)}for(let lt=0,te=ct.length;lt<te;lt++)J=ct[lt],ht?yt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,vt,Ct,J):e.texImage2D(i.TEXTURE_2D,lt,P,vt,Ct,J);S.generateMipmaps=!1}else if(ht){if(_t){const lt=Kt(j);e.texStorage2D(i.TEXTURE_2D,Vt,P,lt.width,lt.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Ct,j)}else e.texImage2D(i.TEXTURE_2D,0,P,vt,Ct,j);T(S)&&S.mipmapsAutoUpdate===!0&&y(ot),gt.__version=pt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ze(R,S,z){if(S.image.length!==6)return;const ot=_e(R,S),tt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);const pt=n.get(tt);if(tt.version!==pt.__version||ot===!0){e.activeTexture(i.TEXTURE0+z);const gt=we.getPrimaries(we.workingColorSpace),Q=S.colorSpace===ms?null:we.getPrimaries(S.colorSpace),j=S.colorSpace===ms||gt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const vt=S.isCompressedTexture||S.image[0].isCompressedTexture,Ct=S.image[0]&&S.image[0].isDataTexture,P=[];for(let mt=0;mt<6;mt++)!vt&&!Ct?P[mt]=x(S.image[mt],!0,s.maxCubemapSize):P[mt]=Ct?S.image[mt].image:S.image[mt],P[mt]=qt(S,P[mt]);const J=P[0],ct=a.convert(S.format,S.colorSpace),ht=a.convert(S.type);let _t=M(S.internalFormat,ct,ht,S.normalized,S.colorSpace);const yt=S.isVideoTexture!==!0,Vt=pt.__version===void 0||ot===!0,lt=tt.dataReady;let te=w(S,J);pe(i.TEXTURE_CUBE_MAP,S);let Nt;if(S.isDepthTexture){if(_t=g(S.format===Vi,S.type),Vt)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,J.width,J.height);else for(let mt=0;mt<6;mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,_t,J.width,J.height,0,ct,ht,null)}else if(vt){yt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,_t,J.width,J.height);for(let mt=0;mt<6;mt++){Nt=P[mt].mipmaps;for(let ne=0;ne<Nt.length;ne++){const Ve=Nt[ne];S.format!==Ai?ct!==null?yt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ne,0,0,Ve.width,Ve.height,ct,Ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ne,_t,Ve.width,Ve.height,0,Ve.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ne,0,0,Ve.width,Ve.height,ct,ht,Ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ne,_t,Ve.width,Ve.height,0,ct,ht,Ve.data)}}}else{if(Nt=S.mipmaps,yt&&Vt){Nt.length>0&&te++;const mt=Kt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,_t,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(Ct){yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,P[mt].width,P[mt].height,ct,ht,P[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,_t,P[mt].width,P[mt].height,0,ct,ht,P[mt].data);for(let ne=0;ne<Nt.length;ne++){const En=Nt[ne].image[mt].image;yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ne+1,0,0,En.width,En.height,ct,ht,En.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ne+1,_t,En.width,En.height,0,ct,ht,En.data)}}else{yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,ct,ht,P[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,_t,ct,ht,P[mt]);for(let ne=0;ne<Nt.length;ne++){const Ve=Nt[ne];yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ne+1,0,0,ct,ht,Ve.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ne+1,_t,ct,ht,Ve.image[mt])}}}T(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),pt.__version=tt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Pe(R,S,z,ot,tt,pt){const gt=a.convert(z.format,z.colorSpace),Q=a.convert(z.type),j=M(z.internalFormat,gt,Q,z.normalized,z.colorSpace),vt=n.get(S),Ct=n.get(z);if(Ct.__renderTarget=S,!vt.__hasExternalTextures){const P=Math.max(1,S.width>>pt),J=Math.max(1,S.height>>pt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,pt,j,P,J,S.depth,0,gt,Q,null):e.texImage2D(tt,pt,j,P,J,0,gt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ut(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,tt,Ct.__webglTexture,0,Ee(S)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,tt,Ct.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function en(R,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){const ot=S.depthTexture,tt=ot&&ot.isDepthTexture?ot.type:null,pt=g(S.stencilBuffer,tt),gt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(S),pt,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(S),pt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,pt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,R)}else{const ot=S.textures;for(let tt=0;tt<ot.length;tt++){const pt=ot[tt],gt=a.convert(pt.format,pt.colorSpace),Q=a.convert(pt.type),j=M(pt.internalFormat,gt,Q,pt.normalized,pt.colorSpace);ut(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(S),j,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(S),j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(R,S,z){const ot=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const tt=n.get(S.depthTexture);tt.__renderTarget=S;const pt=ot?S.depthTexture.image[0]:S.depthTexture.image;(!tt.__webglTexture||pt.width!==S.width||pt.height!==S.height)&&(pt.width=S.width,pt.height=S.height,S.depthTexture.needsUpdate=!0),ot?bt(S.depthTexture,0):xt(S.depthTexture,0);const gt=tt.__webglTexture,Q=Ee(S),j=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,vt=S.depthTexture.format===Vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===$i)ut(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,j,gt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,vt,j,gt,0);else if(S.depthTexture.format===Vi)ut(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,j,gt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,vt,j,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rn(R){const S=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const ot=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ot){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ot.removeEventListener("dispose",tt)};ot.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=ot}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let ot=0;ot<6;ot++)$e(S.__webglFramebuffer[ot],R,ot);else R.texture.mipmaps.length>0?$e(S.__webglFramebuffer[0],R,0):$e(S.__webglFramebuffer,R,0);else if(z){S.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ot]),S.__webglDepthbuffer[ot]===void 0)S.__webglDepthbuffer[ot]=i.createRenderbuffer(),en(S.__webglDepthbuffer[ot],R,!1);else{const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,pt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),en(S.__webglDepthbuffer,R,!1);else{const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Sn(R,S,z){const ot=n.get(R);S!==void 0&&Pe(ot.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&rn(R)}function wn(R){const S=R.texture,z=n.get(R),ot=n.get(S);R.addEventListener("dispose",F),k(R);const tt=R.textures,pt=R.isWebGLCubeRenderTarget===!0,gt=tt.length>1;if(gt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=S.version,r.memory.textures++),pt){z.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){z.__webglFramebuffer[Q]=[];for(let j=0;j<S.mipmaps.length;j++)z.__webglFramebuffer[Q][j]=i.createFramebuffer()}else z.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)z.__webglFramebuffer[Q]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(gt)for(let Q=0,j=tt.length;Q<j;Q++){const vt=n.get(tt[Q]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),r.memory.textures++)}if(R.samples>0&&ut(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Q=0;Q<tt.length;Q++){const j=tt[Q];z.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Q]);const vt=a.convert(j.format,j.colorSpace),Ct=a.convert(j.type),P=M(j.internalFormat,vt,Ct,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),J=Ee(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,P,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,z.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),en(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),pe(i.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)Pe(z.__webglFramebuffer[Q][j],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else Pe(z.__webglFramebuffer[Q],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);T(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let Q=0,j=tt.length;Q<j;Q++){const vt=tt[Q],Ct=n.get(vt);let P=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Ct.__webglTexture),pe(P,vt),Pe(z.__webglFramebuffer,R,vt,i.COLOR_ATTACHMENT0+Q,P,0),T(vt)&&y(P)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ot.__webglTexture),pe(Q,S),S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)Pe(z.__webglFramebuffer[j],R,S,i.COLOR_ATTACHMENT0,Q,j);else Pe(z.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,Q,0);T(S)?y(Q):S.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&rn(R)}function O(R){const S=R.textures;for(let z=0,ot=S.length;z<ot;z++){const tt=S[z];if(T(tt)&&tt.mipmapsAutoUpdate===!0){const pt=E(R),gt=n.get(tt).__webglTexture;e.bindTexture(pt,gt),y(pt),e.unbindTexture()}}}const Mn=[];function Le(R){if(R.samples>0){if(ut(R)===!1){const S=R.textures,z=R.width,ot=R.height;let tt=i.COLOR_BUFFER_BIT;const pt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(R),Q=S.length>1;if(Q)for(let vt=0;vt<S.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let vt=0;vt<S.length;vt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[vt]);const Ct=n.get(S[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,z,ot,0,0,z,ot,tt,i.NEAREST),l===!0&&(Mn.length=0,Mn.push(i.COLOR_ATTACHMENT0+vt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Mn.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let vt=0;vt<S.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[vt]);const Ct=n.get(S[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ee(R){return Math.min(s.maxSamples,R.samples)}function ut(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ye(R){const S=r.render.frame;d.get(R)!==S&&(d.set(R,S),R.update())}function qt(R,S){const z=R.colorSpace,ot=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Ho&&z!==ms&&(we.getTransfer(z)===Oe?(ot!==Ai||tt!==Qn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ce("WebGLTextures: Unsupported texture color space:",z)),S}function Kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=nt,this.getTextureUnits=it,this.setTextureUnits=Tt,this.setTexture2D=xt,this.setTexture2DArray=Mt,this.setTexture3D=Gt,this.setTextureCube=bt,this.rebindTextures=Sn,this.setupRenderTarget=wn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=rn,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=ut,this.dispose=X}function kS(i,t){function e(n,s=ms){let a;const r=we.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===Dd)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nd)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zf)return i.BYTE;if(n===Hf)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===Id)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===Pi)return i.HALF_FLOAT;if(n===qf)return i.ALPHA;if(n===Xf)return i.RGB;if(n===Ai)return i.RGBA;if(n===$i)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===Yf)return i.RED;if(n===Ud)return i.RED_INTEGER;if(n===Bs)return i.RG;if(n===Od)return i.RG_INTEGER;if(n===Fd)return i.RGBA_INTEGER;if(n===Co||n===Po||n===Lo||n===ko)if(r===Oe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Co)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Co)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oc||n===Fc||n===Bc||n===Gc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Oc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===Hc||n===Vc||n===Wc||n===qc||n===Go||n===Xc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===zc||n===Hc)return r===Oe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Vc)return r===Oe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wc)return a.COMPRESSED_R11_EAC;if(n===qc)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Go)return a.COMPRESSED_RG11_EAC;if(n===Xc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yc||n===Kc||n===$c||n===Zc||n===Jc||n===Qc||n===jc||n===td||n===ed||n===nd||n===id||n===sd||n===ad||n===rd)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Yc)return r===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return r===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return r===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zc)return r===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jc)return r===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return r===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return r===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===td)return r===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ed)return r===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nd)return r===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===id)return r===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sd)return r===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ad)return r===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rd)return r===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===od||n===ld||n===cd)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===od)return r===Oe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ld)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dd||n===hd||n===zo||n===ud)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===dd)return a.COMPRESSED_RED_RGTC1_EXT;if(n===hd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ud)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ba?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const IS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DS=`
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

}`;class NS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new ap(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ys({vertexShader:IS,fragmentShader:DS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new N(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class US extends Hs{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,v=null;const _=typeof XRWebGLBinding<"u",p=new NS,m={},x=e.getContextAttributes();let T=null,y=null;const E=[],M=[],g=new Ft;let w=null,k=null;const C=new Jn;C.viewport=new Ke;const U=new Jn;U.viewport=new Ke;const F=[C,U],I=new Hg;let W=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let xt=E[Z];return xt===void 0&&(xt=new ec,E[Z]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(Z){let xt=E[Z];return xt===void 0&&(xt=new ec,E[Z]=xt),xt.getGripSpace()},this.getHand=function(Z){let xt=E[Z];return xt===void 0&&(xt=new ec,E[Z]=xt),xt.getHandSpace()};function et(Z){const xt=M.indexOf(Z.inputSource);if(xt===-1)return;const Mt=E[xt];Mt!==void 0&&(Mt.update(Z.inputSource,Z.frame,c||r),Mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",st);for(let Z=0;Z<E.length;Z++){const xt=M[Z];xt!==null&&(M[Z]=null,E[Z].disconnect(xt))}W=null,X=null,p.reset();for(const Z in m)delete m[Z];if(t.setRenderTarget(T),f=null,u=null,h=null,s=null,y=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(g.width,g.height,!1),k!==null){const Z=k.camera;Z.fov=k.fov,Z.zoom=k.zoom,Z.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",H),s.addEventListener("inputsourceschange",st),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Gt=null,bt=null;x.depth&&(bt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=x.stencil?Vi:$i,Gt=x.stencil?ba:Ci);const $t={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:a};h=this.getBinding(),u=h.createProjectionLayer($t),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Mi(u.textureWidth,u.textureHeight,{format:Ai,type:Qn,depthTexture:new Ta(u.textureWidth,u.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Mt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Mi(f.framebufferWidth,f.framebufferHeight,{format:Ai,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function st(Z){for(let xt=0;xt<Z.removed.length;xt++){const Mt=Z.removed[xt],Gt=M.indexOf(Mt);Gt>=0&&(M[Gt]=null,E[Gt].disconnect(Mt))}for(let xt=0;xt<Z.added.length;xt++){const Mt=Z.added[xt];let Gt=M.indexOf(Mt);if(Gt===-1){for(let $t=0;$t<E.length;$t++)if($t>=M.length){M.push(Mt),Gt=$t;break}else if(M[$t]===null){M[$t]=Mt,Gt=$t;break}if(Gt===-1)break}const bt=E[Gt];bt&&bt.connect(Mt)}}function B(Z,xt){xt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(xt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let xt=Z.near,Mt=Z.far;p.texture!==null&&(p.depthNear>0&&(xt=p.depthNear),p.depthFar>0&&(Mt=p.depthFar)),I.near=U.near=C.near=xt,I.far=U.far=C.far=Mt,(W!==I.near||X!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),W=I.near,X=I.far),I.layers.mask=Z.layers.mask|6,C.layers.mask=I.layers.mask&-5,U.layers.mask=I.layers.mask&-3;const Gt=Z.parent,bt=I.cameras;B(I,Gt);for(let $t=0;$t<bt.length;$t++)B(bt[$t],Gt);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),k===null&&Z.isPerspectiveCamera&&(k={camera:Z,fov:Z.fov,zoom:Z.zoom}),nt(Z,I,Gt)};function nt(Z,xt,Mt){Mt===null?Z.matrix.copy(xt.matrixWorld):(Z.matrix.copy(Mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(xt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(xt.projectionMatrix),Z.projectionMatrixInverse.copy(xt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Wo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(Z){return m[Z]};let it=null;function Tt(Z,xt){if(d=xt.getViewerPose(c||r),v=xt,d!==null){const Mt=d.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Gt=!1;Mt.length!==I.cameras.length&&(I.cameras.length=0,Gt=!0);for(let Ot=0;Ot<Mt.length;Ot++){const pe=Mt[Ot];let _e=null;if(f!==null)_e=f.getViewport(pe);else{const Ge=h.getViewSubImage(u,pe);_e=Ge.viewport,Ot===0&&(t.setRenderTargetTextures(y,Ge.colorTexture,Ge.depthStencilTexture),t.setRenderTarget(y))}let Yt=F[Ot];Yt===void 0&&(Yt=new Jn,Yt.layers.enable(Ot),Yt.viewport=new Ke,F[Ot]=Yt),Yt.matrix.fromArray(pe.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(pe.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(_e.x,_e.y,_e.width,_e.height),Ot===0&&(I.matrix.copy(Yt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Gt===!0&&I.cameras.push(Yt)}const bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const Ot=h.getDepthInformation(Mt[0]);Ot&&Ot.isValid&&Ot.texture&&p.init(Ot,s.renderState)}if(bt&&bt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let Ot=0;Ot<Mt.length;Ot++){const pe=Mt[Ot].camera;if(pe){let _e=m[pe];_e||(_e=new ap,m[pe]=_e);const Yt=h.getCameraImage(pe);_e.sourceTexture=Yt}}}}for(let Mt=0;Mt<E.length;Mt++){const Gt=M[Mt],bt=E[Mt];Gt!==null&&bt!==void 0&&bt.update(Gt,xt,c||r)}it&&it(Z,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),v=null}const Pt=new up;Pt.setAnimationLoop(Tt),this.setAnimationLoop=function(Z){it=Z},this.dispose=function(){}}}const OS=new qe,bp=new ae;bp.set(-1,0,0,0,1,0,0,0,1);function FS(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,lp(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,T,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(p,m):m.isMeshLambertMaterial?(a(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(p,m),h(p,m)):m.isMeshPhongMaterial?(a(p,m),d(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(a(p,m),v(p,m)):m.isMeshDepthMaterial?a(p,m):m.isMeshDistanceMaterial?(a(p,m),_(p,m)):m.isMeshNormalMaterial?a(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,x,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===qn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===qn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=t.get(m),T=x.envMap,y=x.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(OS.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=T*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function BS(i,t,e,n){let s={},a={};function r(x,T){const y=T.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,T){let y=s[x.id];y===void 0&&(v(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",p));const E=T.program;n.updateUBOMapping(x,E);const M=t.render.frame;a[x.id]!==M&&(c(x),a[x.id]=M)}function l(x){const T=i.createBuffer(),y=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(x){const T=s[x.id],y=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let M=0,g=y.length;M<g;M++){const w=y[M];if(Array.isArray(w))for(let k=0,C=w.length;k<C;k++)d(w[k],M,k,E);else d(w,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,T,y,E){if(u(x,T,y,E)===!0){const M=x.__offset,g=x.value;if(Array.isArray(g)){let w=0;for(let k=0;k<g.length;k++){const C=g[k],U=_(C,!0);h(C,x.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function h(x,T,y){typeof x=="number"||typeof x=="boolean"?T[y]=x:x.isMatrix3?(T[y]=x.elements[0],T[y+1]=x.elements[1],T[y+2]=x.elements[2],T[y+3]=0,T[y+4]=x.elements[3],T[y+5]=x.elements[4],T[y+6]=x.elements[5],T[y+7]=0,T[y+8]=x.elements[6],T[y+9]=x.elements[7],T[y+10]=x.elements[8],T[y+11]=0):ArrayBuffer.isView(x)?T.set(x.subarray(0,T.length-y),y):x.toArray(T,y)}function u(x,T,y,E){const M=x.value,g=T+"_"+y;if(Array.isArray(M)){E[g]===void 0&&(E[g]=[]);const w=E[g];let k=!1;for(let C=0;C<M.length;C++)f(M[C],w,C)===!0&&(k=!0);return k}return f(M,E,g)}function f(x,T,y){if(T[y]===void 0)return typeof x=="number"||typeof x=="boolean"?T[y]=x:ArrayBuffer.isView(x)?T[y]=x.slice():T[y]=x.clone(),!0;{const E=T[y];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return T[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function v(x){const T=x.uniforms;let y=0;const E=16;for(let g=0,w=T.length;g<w;g++){const k=Array.isArray(T[g])?T[g]:[T[g]];for(let C=0,U=k.length;C<U;C++){const F=k[C],I=Array.isArray(F.value)?F.value:[F.value],W=Array.isArray(T[g])||Array.isArray(F.value);let X=y;for(let H=0,st=I.length;H<st;H++){const B=I[H],nt=_(B,W),it=y%E,Tt=it%nt.boundary,Pt=it+Tt;y+=Tt,Pt!==0&&E-Pt<nt.storage&&(y+=E-Pt),H===0&&(X=y),y+=nt.storage}const et=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new et((y-X)/Float32Array.BYTES_PER_ELEMENT),F.__offset=X}}const M=y%E;return M>0&&(y+=E-M),x.__size=y,x.__cache={},this}function _(x,T){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",x),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(x){const T=x.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete a[T.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);s={},a={}}return{bind:r,update:o,dispose:m}}const GS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wi=null;function zS(){return wi===null&&(wi=new cg(GS,16,16,Bs,Pi),wi.name="DFG_LUT",wi.minFilter=Tn,wi.magFilter=Tn,wi.wrapS=_i,wi.wrapT=_i,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}class HS{constructor(t={}){const{canvas:e=Um(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Qn}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=r;const _=f,p=new Set([Fd,Od,Ud]),m=new Set([Qn,Ci,ur,ba,Dd,Nd]),x=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]};let E=null,M=null;const g=[],w=[];let k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let U=!1,F=null,I=null,W=null,X=null;this._outputColorSpace=Jt;let et=0,H=0,st=null,B=-1,nt=null;const it=new Ke,Tt=new Ke;let Pt=null;const Z=new ve(0);let xt=0,Mt=e.width,Gt=e.height,bt=1,$t=null,He=null;const Ot=new Ke(0,0,Mt,Gt),pe=new Ke(0,0,Mt,Gt);let _e=!1;const Yt=new mr,Ge=new Wd;let Ht=!1,Ze=!1;const Pe=new qe,en=new A,$e=new Ke,rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Sn=!1;function wn(){return st===null?bt:1}let O=n;function Mn(b,D){return e.getContext(b,D)}let Le,Ee,ut,Ye,qt,Kt,R,S,z,ot,tt,pt,gt,Q,j,vt,Ct,P,J,ct,ht,_t,yt;try{const b={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${kd}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),O===null){const D="webgl2";if(O=Mn(D,b),O===null)throw Mn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(b){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Ce("WebGLRenderer: "+b.message),b}function Vt(){Le=new qx(O),Le.init(),ht=new kS(O,Le),Ee=new Dx(O,Le,t,ht),ut=new PS(O,Le),Ee.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),I=O.createFramebuffer(),W=O.createFramebuffer(),X=O.createFramebuffer(),Ye=new Kx(O),qt=new gS,Kt=new LS(O,Le,ut,qt,Ee,ht,Ye),R=new Wx(C),S=new Xg(O),_t=new kx(O,S),z=new Xx(O,S,Ye,_t),ot=new Zx(O,z,S,_t,Ye),P=new $x(O,Ee,Kt),j=new Nx(qt),tt=new mS(C,R,Le,Ee,_t,j),pt=new FS(C,qt),gt=new xS,Q=new TS(Le),Ct=new Lx(C,R,ut,ot,v,l),vt=new CS(C,ot,Ee),yt=new BS(O,Ye,Ee,ut),J=new Ix(O,Le,Ye),ct=new Yx(O,Le,Ye),Ye.programs=tt.programs,C.capabilities=Ee,C.extensions=Le,C.properties=qt,C.renderLists=gt,C.shadowMap=vt,C.state=ut,C.info=Ye}_!==Qn&&(k=new Qx(_,e.width,e.height,o,s,a));const lt=new US(C,O);this.xr=lt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=Le.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Le.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(b){b===void 0||b===bt||(bt=b,this.setSize(Mt,Gt,!1))},this.getSize=function(b){return b.set(Mt,Gt)},this.setSize=function(b,D,K=!0){if(lt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=b,Gt=D,e.width=Math.floor(b*bt),e.height=Math.floor(D*bt),K===!0&&(e.style.width=b+"px",e.style.height=D+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(Mt*bt,Gt*bt).floor()},this.setDrawingBufferSize=function(b,D,K){Mt=b,Gt=D,bt=K,e.width=Math.floor(b*K),e.height=Math.floor(D*K),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,b,D)},this.setEffects=function(b){if(_===Qn){Ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let D=0;D<b.length;D++)if(b[D].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(it)},this.getViewport=function(b){return b.copy(Ot)},this.setViewport=function(b,D,K,G){b.isVector4?Ot.set(b.x,b.y,b.z,b.w):Ot.set(b,D,K,G),ut.viewport(it.copy(Ot).multiplyScalar(wn()).round())},this.getScissor=function(b){return b.copy(pe)},this.setScissor=function(b,D,K,G){b.isVector4?pe.set(b.x,b.y,b.z,b.w):pe.set(b,D,K,G),ut.scissor(Tt.copy(pe).multiplyScalar(wn()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(b){ut.setScissorTest(_e=b)},this.setOpaqueSort=function(b){$t=b},this.setTransparentSort=function(b){He=b},this.getClearColor=function(b){return b.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,K=!0){let G=0;if(b){let q=!1;if(st!==null){const ft=st.texture.format;q=p.has(ft)}if(q){const ft=st.texture.type,Lt=m.has(ft),St=Ct.getClearColor(),Et=Ct.getClearAlpha(),zt=St.r,Bt=St.g,de=St.b;Lt?(x[0]=zt,x[1]=Bt,x[2]=de,x[3]=Et,O.clearBufferuiv(O.COLOR,0,x)):(T[0]=zt,T[1]=Bt,T[2]=de,T[3]=Et,O.clearBufferiv(O.COLOR,0,T))}else G|=O.COLOR_BUFFER_BIT}D&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),k!==null&&k.dispose(),Ct.dispose(),gt.dispose(),Q.dispose(),Kt.dispose(),qt.dispose(),R.dispose(),ot.dispose(),z.dispose(),_t.dispose(),yt.dispose(),tt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Ii),lt.removeEventListener("sessionend",ts),ce.stop()};function te(b){b.preventDefault(),gu("WebGLRenderer: Context Lost."),U=!0}function Nt(){gu("WebGLRenderer: Context Restored."),U=!1;const b=Ye.autoReset,D=vt.enabled,K=vt.autoUpdate,G=vt.needsUpdate,q=vt.type;Vt(),Ye.autoReset=b,vt.enabled=D,vt.autoUpdate=K,vt.needsUpdate=G,vt.type=q}function mt(b){Ce("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ne(b){const D=b.target;D.removeEventListener("dispose",ne),Ve(D)}function Ve(b){En(b),qt.remove(b)}function En(b){const D=qt.get(b).programs;D!==void 0&&(D.forEach(function(K){tt.releaseProgram(K)}),(b.isShaderMaterial||b.isNodeMaterial)&&tt.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,K,G,q,ft){D===null&&(D=rn);const Lt=q.isMesh&&q.matrixWorld.determinantAffine()<0,St=bs(b,D,K,G,q);ut.setMaterial(G,Lt);let Et=K.index,zt=1;if(G.wireframe===!0){if(Et=z.getWireframeAttribute(K),Et===void 0)return;zt=2}const Bt=K.drawRange,de=K.attributes.position;let Ut=Bt.start*zt,re=(Bt.start+Bt.count)*zt;ft!==null&&(Ut=Math.max(Ut,ft.start*zt),re=Math.min(re,(ft.start+ft.count)*zt)),Et!==null?(Ut=Math.max(Ut,0),re=Math.min(re,Et.count)):de!=null&&(Ut=Math.max(Ut,0),re=Math.min(re,de.count));const Ie=re-Ut;if(Ie<0||Ie===1/0)return;_t.setup(q,G,St,K,Et);let Fe,Re=J;if(Et!==null&&(Fe=S.get(Et),Re=ct,Re.setIndex(Fe)),q.isMesh)G.wireframe===!0?(ut.setLineWidth(G.wireframeLinewidth*wn()),Re.setMode(O.LINES)):Re.setMode(O.TRIANGLES);else if(q.isLine){let he=G.linewidth;he===void 0&&(he=1),ut.setLineWidth(he*wn()),q.isLineSegments?Re.setMode(O.LINES):q.isLineLoop?Re.setMode(O.LINE_LOOP):Re.setMode(O.LINE_STRIP)}else q.isPoints?Re.setMode(O.POINTS):q.isSprite&&Re.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))Re.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const he=q._multiDrawStarts,kt=q._multiDrawCounts,hn=q._multiDrawCount,le=Et?S.get(Et).bytesPerElement:1,Ni=qt.get(G).currentProgram.getUniforms();for(let un=0;un<hn;un++)Ni.setValue(O,"_gl_DrawID",un),Re.render(he[un]/le,kt[un])}else if(q.isInstancedMesh)Re.renderInstances(Ut,Ie,q.count);else if(K.isInstancedBufferGeometry){const he=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,kt=Math.min(K.instanceCount,he);Re.renderInstances(Ut,Ie,kt)}else Re.render(Ut,Ie)};function ji(b,D,K,G){F!==null&&b.isNodeMaterial&&F.setObject(G,b),Ht===!0&&j.setState(b,K,!1),b.transparent===!0&&b.side===Dn&&b.forceSinglePass===!1?(b.side=qn,b.needsUpdate=!0,Se(b,D,G),b.side=Us,b.needsUpdate=!0,Se(b,D,G),b.side=Dn):Se(b,D,G)}this.compile=function(b,D,K=null){K===null&&(K=b),F!==null&&F.renderStart(b,D,K),M=Q.get(K),M.init(D),w.push(M),K.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),b!==K&&b.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),Ze=this.localClippingEnabled,Ht=j.init(this.clippingPlanes,Ze),Ht===!0&&j.setGlobalState(this.clippingPlanes,D),F!==null&&vt.render(M.state.shadowsArray,K,D);const G=new Set;return b.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const ft=q.material;if(ft)if(Array.isArray(ft))for(let Lt=0;Lt<ft.length;Lt++){const St=ft[Lt];ji(St,K,D,q),G.add(St)}else ji(ft,K,D,q),G.add(ft)}),M=w.pop(),F!==null&&F.renderEnd(),G},this.compileAsync=function(b,D,K=null){const G=this.compile(b,D,K);return new Promise(q=>{function ft(){if(G.forEach(function(Lt){const Et=qt.get(Lt).currentProgram;(Et===void 0||Et.isReady())&&G.delete(Lt)}),G.size===0){q(b);return}setTimeout(ft,10)}Le.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ai=null;function ki(b){ai&&ai(b)}function Ii(){ce.stop()}function ts(){ce.start()}const ce=new up;ce.setAnimationLoop(ki),typeof self<"u"&&ce.setContext(self),this.setAnimationLoop=function(b){ai=b,lt.setAnimationLoop(b),b===null?ce.stop():ce.start()},lt.addEventListener("sessionstart",Ii),lt.addEventListener("sessionend",ts),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){Ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(b,D);const K=lt.enabled===!0&&lt.isPresenting===!0,G=k!==null&&(st===null||K)&&k.begin(C,st);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(D),D=lt.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,D,st),M=Q.get(b,w.length),M.init(D),M.state.textureUnits=Kt.getTextureUnits(),w.push(M),Pe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ge.setFromArrayCamera(D):Yt.setFromProjectionMatrix(Pe,Si,D.reversedDepth),Ze=this.localClippingEnabled,Ht=j.init(this.clippingPlanes,Ze),E=gt.get(b,g.length),E.init(),g.push(E),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){const Lt=C.xr.getDepthSensingMesh();Lt!==null&&ie(Lt,D,-1/0,C.sortObjects)}ie(b,D,0,C.sortObjects),E.finish(),F!==null&&F.updateLights(M.state.lightsArray),C.sortObjects===!0&&E.sort($t,He),Sn=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Sn&&Ct.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&j.beginShadows();const q=M.state.shadowsArray;if(vt.render(q,b,D),Ht===!0&&j.endShadows(),(G&&k.hasRenderPass())===!1){const Lt=E.opaque,St=E.transmissive;if(M.setupLights(),D.isArrayCamera){const Et=D.cameras;if(St.length>0)for(let zt=0,Bt=Et.length;zt<Bt;zt++){const de=Et[zt];es(Lt,St,b,de)}Sn&&Ct.render(b);for(let zt=0,Bt=Et.length;zt<Bt;zt++){const de=Et[zt];yn(E,b,de,de.viewport)}}else St.length>0&&es(Lt,St,b,D),Sn&&Ct.render(b),yn(E,b,D)}st!==null&&H===0&&(Kt.updateMultisampleRenderTarget(st),Kt.updateRenderTargetMipmap(st)),G&&k.end(C),b.isScene===!0&&b.onAfterRender(C,b,D),_t.resetDefaultState(),B=-1,nt=null,w.pop(),w.length>0?(M=w[w.length-1],Kt.setTextureUnits(M.state.textureUnits),Ht===!0&&j.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,F!==null&&F.renderEnd()};function ie(b,D,K,G){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)K=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){const Lt=D.isArrayCamera?Ge:Yt;if(!b.frustumCulled||b.intersectsFrustum(Lt)){G&&$e.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Pe);const St=ot.update(b),Et=b.material;Et.visible&&E.push(b,St,Et,K,$e.z,null,D)}}else if(b.isMesh||b.isLine||b.isPoints){const Lt=D.isArrayCamera?Ge:Yt;if(!b.frustumCulled||b.intersectsFrustum(Lt)){const St=ot.update(b),Et=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),$e.copy(b.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),$e.copy(St.boundingSphere.center)),$e.applyMatrix4(b.matrixWorld).applyMatrix4(Pe)),Array.isArray(Et)){const zt=St.groups;for(let Bt=0,de=zt.length;Bt<de;Bt++){const Ut=zt[Bt],re=Et[Ut.materialIndex];re&&re.visible&&E.push(b,St,re,K,$e.z,Ut,D)}}else Et.visible&&E.push(b,St,Et,K,$e.z,null,D)}}}const ft=b.children;for(let Lt=0,St=ft.length;Lt<St;Lt++)ie(ft[Lt],D,K,G)}function yn(b,D,K,G){const{opaque:q,transmissive:ft,transparent:Lt}=b;M.setupLightsView(K),Ht===!0&&j.setGlobalState(C.clippingPlanes,K),G&&ut.viewport(it.copy(G)),q.length>0&&wt(q,D,K),ft.length>0&&wt(ft,D,K),Lt.length>0&&wt(Lt,D,K),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function es(b,D,K,G){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[G.id]===void 0){const Ut=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[G.id]=new Mi(1,1,{generateMipmaps:!0,type:Ut?Pi:Qn,minFilter:ya,samples:Math.max(4,Ee.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}const ft=M.state.transmissionRenderTarget[G.id],Lt=G.viewport||it;ft.setSize(Lt.z*C.transmissionResolutionScale,Lt.w*C.transmissionResolutionScale);const St=C.getRenderTarget(),Et=C.getActiveCubeFace(),zt=C.getActiveMipmapLevel();C.setRenderTarget(ft),C.getClearColor(Z),xt=C.getClearAlpha(),xt<1&&C.setClearColor(16777215,.5),C.clear(),Sn&&Ct.render(K);const Bt=C.toneMapping;C.toneMapping=Xi;const de=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),M.setupLightsView(G),Ht===!0&&j.setGlobalState(C.clippingPlanes,G),wt(b,K,G),Kt.updateMultisampleRenderTarget(ft),Kt.updateRenderTargetMipmap(ft),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let re=0,Ie=D.length;re<Ie;re++){const Fe=D[re],{object:Re,geometry:he,material:kt,group:hn}=Fe;if(kt.side===Dn&&Re.layers.test(G.layers)){const le=kt.side;kt.side=qn,kt.needsUpdate=!0,Zt(Re,K,G,he,kt,hn),kt.side=le,kt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Kt.updateMultisampleRenderTarget(ft),Kt.updateRenderTargetMipmap(ft))}C.setRenderTarget(St,Et,zt),C.setClearColor(Z,xt),de!==void 0&&(G.viewport=de),C.toneMapping=Bt}function wt(b,D,K){const G=D.isScene===!0?D.overrideMaterial:null;for(let q=0,ft=b.length;q<ft;q++){const Lt=b[q],{object:St,geometry:Et,group:zt}=Lt;let Bt=Lt.material;Bt.allowOverride===!0&&G!==null&&(Bt=G),St.layers.test(K.layers)&&Zt(St,D,K,Et,Bt,zt)}}function Zt(b,D,K,G,q,ft){F!==null&&q.isNodeMaterial&&F.setObject(b,q),b.onBeforeRender(C,D,K,G,q,ft),b.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(C,D,K,G,b,ft),q.transparent===!0&&q.side===Dn&&q.forceSinglePass===!1?(q.side=qn,q.needsUpdate=!0,C.renderBufferDirect(K,D,G,q,b,ft),q.side=Us,q.needsUpdate=!0,C.renderBufferDirect(K,D,G,q,b,ft),q.side=Dn):C.renderBufferDirect(K,D,G,q,b,ft),b.onAfterRender(C,D,K,G,q,ft)}function Xt(b){let D=0;for(const K of b)K.texture!==null&&D++;return D}function Se(b,D,K){D.isScene!==!0&&(D=rn);const G=qt.get(b),q=M.state.lights,ft=M.state.shadowsArray,Lt=q.state.version,St=tt.getParameters(b,q.state,ft,D,K,M.state.lightProbeGridArray),Et=tt.getProgramCacheKey(St);let zt=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;const Bt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;G.envMap=R.get(b.envMap||G.environment,Bt),G.envMapRotation=G.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,zt===void 0&&(b.addEventListener("dispose",ne),zt=new Map,G.programs=zt,G.programVariants=new Map);let de=zt.get(Et);if(de!==void 0){if(G.currentProgram===de&&G.lightsStateVersion===Lt)return Di(b,St),de}else St.uniforms=tt.getUniforms(b),F!==null&&b.isNodeMaterial&&F.build(b,K,St),b.onBeforeCompile(St,C),de=tt.acquireProgram(St,Et),zt.set(Et,de),G.uniforms=St.uniforms;const Ut=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ut.clippingPlanes=j.uniform),Di(b,St),G.needsLights=Ts(b),G.lightsStateVersion=Lt,G.needsLights&&(Ut.ambientLightColor.value=q.state.ambient,Ut.sunLights.value=q.state.sun,Ut.sunLightShadows.value=q.state.sunShadow,Ut.directionalLights.value=q.state.directional,Ut.directionalLightShadows.value=q.state.directionalShadow,Ut.spotLights.value=q.state.spot,Ut.spotLightShadows.value=q.state.spotShadow,Ut.rectAreaLights.value=q.state.rectArea,Ut.ltc_1.value=q.state.rectAreaLTC1,Ut.ltc_2.value=q.state.rectAreaLTC2,Ut.pointLights.value=q.state.point,Ut.pointLightShadows.value=q.state.pointShadow,Ut.hemisphereLights.value=q.state.hemi,Ut.sunShadowMatrix.value=q.state.sunShadowMatrix,Ut.sunShadowCascade.value=q.state.sunShadowCascade,Ut.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ut.spotLightMatrix.value=q.state.spotLightMatrix,Ut.spotLightMap.value=q.state.spotLightMap,Ut.pointShadowMatrix.value=q.state.pointShadowMatrix),G.numLightProbeGrids=Xt(M.state.lightProbeGridArray),G.currentProgram=de,G.uniformsList=null,de}function dn(b,D,K,G,q){const ft=qt.get(b),Lt=ft.currentProgram.id+","+G+","+q;let St=ft.programVariants.get(Lt);return St===void 0?(St=Se(b,D,K),ft.programVariants.set(Lt,St)):(ft.currentProgram=St,ft.uniformsList=null,ft.outputColorSpace=G,ft.toneMapping=q),St}function ns(b){if(b.uniformsList===null){const D=b.currentProgram.getUniforms();b.uniformsList=Io.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function Di(b,D){const K=qt.get(b);K.outputColorSpace=D.outputColorSpace,K.batching=D.batching,K.batchingColor=D.batchingColor,K.instancing=D.instancing,K.instancingColor=D.instancingColor,K.instancingMorph=D.instancingMorph,K.skinning=D.skinning,K.morphTargets=D.morphTargets,K.morphNormals=D.morphNormals,K.morphColors=D.morphColors,K.morphTargetsCount=D.morphTargetsCount,K.numClippingPlanes=D.numClippingPlanes,K.numIntersection=D.numClipIntersection,K.vertexAlphas=D.vertexAlphas,K.vertexTangents=D.vertexTangents,K.toneMapping=D.toneMapping}function bs(b,D,K,G,q){D.isScene!==!0&&(D=rn),Kt.resetTextureUnits();const ft=D.fog,Lt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,St=st===null?C.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:we.workingColorSpace,Et=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,zt=R.get(G.envMap||Lt,Et),Bt=G.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,de=!!K.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ut=!!K.morphAttributes.position,re=!!K.morphAttributes.normal,Ie=!!K.morphAttributes.color;let Fe=Xi;G.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Fe=C.toneMapping);const Re=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,he=Re!==void 0?Re.length:0,kt=qt.get(G),hn=M.state.lights;if(Ht===!0&&(Ze===!0||b!==nt)){const De=b===nt&&G.id===B;j.setState(G,b,De)}let le=!1,Ni=!1;G.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==hn.state.version||q.isBatchedMesh&&kt.batching===!1||!q.isBatchedMesh&&kt.batching===!0||q.isBatchedMesh&&kt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&kt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&kt.instancing===!1||!q.isInstancedMesh&&kt.instancing===!0||q.isSkinnedMesh&&kt.skinning===!1||!q.isSkinnedMesh&&kt.skinning===!0||q.isInstancedMesh&&kt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&kt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&kt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&kt.instancingMorph===!1&&q.morphTexture!==null||kt.envMap!==zt||G.fog===!0&&kt.fog!==ft||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==j.numPlanes||kt.numIntersection!==j.numIntersection)||kt.vertexAlphas!==Bt||kt.vertexTangents!==de||kt.morphTargets!==Ut||kt.morphNormals!==re||kt.morphColors!==Ie||kt.morphTargetsCount!==he||kt.numLightProbeGrids!==Xt(M.state.lightProbeGridArray)?le=!0:(kt.outputColorSpace!==St||kt.toneMapping!==Fe)&&(Ni=!0):(le=!0,kt.__version=G.version);let un=kt.currentProgram;(le===!0||Ni===!0)&&(un=Ni===!0?dn(G,D,q,St,Fe):Se(G,D,q),F&&G.isNodeMaterial&&F.onUpdateProgram(G,un,kt));let Hn=!1,oi=!1,li=!1;const me=un.getUniforms(),rt=kt.uniforms;if(ut.useProgram(un.program)&&(Hn=!0,oi=!0,li=!0),G.id!==B&&(B=G.id,oi=!0),Hn||nt!==b){ut.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),me.setValue(O,"projectionMatrix",b.projectionMatrix),me.setValue(O,"viewMatrix",b.matrixWorldInverse);const Qe=me.map.cameraPosition;Qe!==void 0&&Qe.setValue(O,en.setFromMatrixPosition(b.matrixWorld)),Ee.logarithmicDepthBuffer&&me.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&me.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),nt!==b&&(nt=b,oi=!0,li=!0)}if(kt.needsLights&&(hn.state.sunShadowMap.length>0&&me.setValue(O,"sunShadowMap",hn.state.sunShadowMap,Kt),hn.state.directionalShadowMap.length>0&&me.setValue(O,"directionalShadowMap",hn.state.directionalShadowMap,Kt),hn.state.spotShadowMap.length>0&&me.setValue(O,"spotShadowMap",hn.state.spotShadowMap,Kt),hn.state.pointShadowMap.length>0&&me.setValue(O,"pointShadowMap",hn.state.pointShadowMap,Kt)),q.isSkinnedMesh){me.setOptional(O,q,"bindMatrix"),me.setOptional(O,q,"bindMatrixInverse");const De=q.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),me.setValue(O,"boneTexture",De.boneTexture,Kt))}q.isBatchedMesh&&(me.setOptional(O,q,"batchingTexture"),me.setValue(O,"batchingTexture",q._matricesTexture,Kt),me.setOptional(O,q,"batchingIdTexture"),me.setValue(O,"batchingIdTexture",q._indirectTexture,Kt),me.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&me.setValue(O,"batchingColorTexture",q._colorsTexture,Kt));const Pn=K.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&P.update(q,K,un),(oi||kt.receiveShadow!==q.receiveShadow)&&(kt.receiveShadow=q.receiveShadow,me.setValue(O,"receiveShadow",q.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null&&(rt.envMapIntensity.value=D.environmentIntensity),rt.dfgLUT!==void 0&&(rt.dfgLUT.value=zS()),oi){if(me.setValue(O,"toneMappingExposure",C.toneMappingExposure),kt.needsLights&&ri(rt,li),ft&&G.fog===!0&&pt.refreshFogUniforms(rt,ft),pt.refreshMaterialUniforms(rt,G,bt,Gt,M.state.transmissionRenderTarget[b.id]),kt.needsLights&&kt.numLightProbeGrids>0){const De=y;let Qe=0;for(const fn of M.state.lightProbeGridArray)fn.texture!==null&&(De.textures[Qe]=fn.texture,De.min[Qe]=fn.boundingBox.min,De.max[Qe]=fn.boundingBox.max,De.resolution[Qe]=fn.resolution,De.intensity[Qe]=fn.intensity,Qe++);for(const fn in De)De[fn].length=Qe;rt.probesSH.value=De.textures,rt.probesMin.value=De.min,rt.probesMax.value=De.max,rt.probesResolution.value=De.resolution,rt.probesIntensity.value=De.intensity}Io.upload(O,ns(kt),rt,Kt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Io.upload(O,ns(kt),rt,Kt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&me.setValue(O,"center",q.center),me.setValue(O,"modelViewMatrix",q.modelViewMatrix),me.setValue(O,"normalMatrix",q.normalMatrix),me.setValue(O,"modelMatrix",q.matrixWorld),G.uniformsGroups!==void 0){const De=G.uniformsGroups;for(let Qe=0,fn=De.length;Qe<fn;Qe++){const qs=De[Qe];yt.update(qs,un),yt.bind(qs,un)}}return un}function ri(b,D){b.ambientLightColor.needsUpdate=D,b.sunLights.needsUpdate=D,b.sunLightShadows.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function Ts(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(b,D,K){const G=qt.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),qt.get(b.texture).__webglTexture=D,qt.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:K,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){const K=qt.get(b);K.__webglFramebuffer=D,K.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,K=0){st=b,et=D,H=K;let G=null,q=!1,ft=!1;if(b){const St=qt.get(b);if(St.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(O.FRAMEBUFFER,St.__webglFramebuffer),it.copy(b.viewport),Tt.copy(b.scissor),Pt=b.scissorTest,ut.viewport(it),ut.scissor(Tt),ut.setScissorTest(Pt),B=-1;return}else if(St.__webglFramebuffer===void 0)Kt.setupRenderTarget(b);else if(St.__hasExternalTextures)Kt.rebindTextures(b,qt.get(b.texture).__webglTexture,qt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Bt=b.depthTexture;if(St.__boundDepthTexture!==Bt){if(Bt!==null&&qt.has(Bt)&&(b.width!==Bt.image.width||b.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(b)}}const Et=b.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(ft=!0);const zt=qt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(zt[D])?G=zt[D][K]:G=zt[D],q=!0):b.samples>0&&Kt.useMultisampledRTT(b)===!1?G=qt.get(b).__webglMultisampledFramebuffer:Array.isArray(zt)?G=zt[K]:G=zt,it.copy(b.viewport),Tt.copy(b.scissor),Pt=b.scissorTest}else it.copy(Ot).multiplyScalar(bt).round(),Tt.copy(pe).multiplyScalar(bt).round(),Pt=_e;if(K!==0&&(G=I),ut.bindFramebuffer(O.FRAMEBUFFER,G)&&ut.drawBuffers(b,G),ut.viewport(it),ut.scissor(Tt),ut.setScissorTest(Pt),q){const St=qt.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+D,St.__webglTexture,K)}else if(ft){const St=D;for(let Et=0;Et<b.textures.length;Et++){const zt=qt.get(b.textures[Et]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Et,zt.__webglTexture,K,St)}}else if(b!==null&&K!==0){const St=qt.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,St.__webglTexture,K)}B=-1};function Un(b){const D=qt.get(b);return(D.__readFormat!==b.format||D.__readType!==b.type)&&(D.__readFormat=b.format,D.__readType=b.type,D.__formatReadable=Ee.textureFormatReadable(b.format),D.__typeReadable=Ee.textureTypeReadable(b.type)),D}this.readRenderTargetPixels=function(b,D,K,G,q,ft,Lt,St=0){if(!(b&&b.isWebGLRenderTarget)){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=qt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Lt!==void 0&&(Et=Et[Lt]),Array.isArray(Et)&&(Et=Et[0]),Et){const zt=ut.getBoundFramebuffer(O.READ_FRAMEBUFFER);ut.bindFramebuffer(O.READ_FRAMEBUFFER,Et);try{const Bt=b.textures[St],de=Bt.format,Ut=Bt.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+St);const re=Un(Bt);if(re.__formatReadable===!1){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-G&&K>=0&&K<=b.height-q&&O.readPixels(D,K,G,q,ht.convert(de),ht.convert(Ut),ft)}finally{ut.bindFramebuffer(O.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(b,D,K,G,q,ft,Lt,St=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=qt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Lt!==void 0&&(Et=Et[Lt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(D>=0&&D<=b.width-G&&K>=0&&K<=b.height-q){const zt=ut.getBoundFramebuffer(O.READ_FRAMEBUFFER);ut.bindFramebuffer(O.READ_FRAMEBUFFER,Et);const Bt=b.textures[St],de=Bt.format,Ut=Bt.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+St);const re=Un(Bt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ie=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ie),O.bufferData(O.PIXEL_PACK_BUFFER,ft.byteLength,O.STREAM_READ),O.readPixels(D,K,G,q,ht.convert(de),ht.convert(Ut),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(O.READ_FRAMEBUFFER,zt);const Fe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Om(O,Fe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ie),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ft),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ie),O.deleteSync(Fe),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,K=0){const G=Math.pow(2,-K),q=Math.floor(b.image.width*G),ft=Math.floor(b.image.height*G),Lt=D!==null?D.x:0,St=D!==null?D.y:0;Kt.setTexture2D(b,0),ut.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,Lt,St,q,ft),ut.unbindTexture()},this.copyTextureToTexture=function(b,D,K=null,G=null,q=0,ft=0){let Lt,St,Et,zt,Bt,de,Ut,re,Ie;const Fe=b.isCompressedTexture?b.mipmaps[ft]:b.image;if(K!==null)Lt=K.max.x-K.min.x,St=K.max.y-K.min.y,Et=K.isBox3?K.max.z-K.min.z:1,zt=K.min.x,Bt=K.min.y,de=K.isBox3?K.min.z:0;else{const me=Math.pow(2,-q);Lt=Math.floor(b.width*me),St=Math.floor(b.height*me),b.isDataArrayTexture?Et=Fe.depth:b.isData3DTexture?Et=Math.floor(Fe.depth*me):Et=1,zt=0,Bt=0,de=0}G!==null?(Ut=G.x,re=G.y,Ie=G.z):(Ut=0,re=0,Ie=0);const Re=ht.convert(D.format),he=ht.convert(D.type);let kt;D.isData3DTexture?(Kt.setTexture3D(D,0),kt=O.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Kt.setTexture2DArray(D,0),kt=O.TEXTURE_2D_ARRAY):(Kt.setTexture2D(D,0),kt=O.TEXTURE_2D),ut.activeTexture(O.TEXTURE0),ut.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,D.flipY),ut.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ut.pixelStorei(O.UNPACK_ALIGNMENT,D.unpackAlignment);const hn=ut.getParameter(O.UNPACK_ROW_LENGTH),le=ut.getParameter(O.UNPACK_IMAGE_HEIGHT),Ni=ut.getParameter(O.UNPACK_SKIP_PIXELS),un=ut.getParameter(O.UNPACK_SKIP_ROWS),Hn=ut.getParameter(O.UNPACK_SKIP_IMAGES);ut.pixelStorei(O.UNPACK_ROW_LENGTH,Fe.width),ut.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Fe.height),ut.pixelStorei(O.UNPACK_SKIP_PIXELS,zt),ut.pixelStorei(O.UNPACK_SKIP_ROWS,Bt),ut.pixelStorei(O.UNPACK_SKIP_IMAGES,de);const oi=b.isDataArrayTexture||b.isData3DTexture,li=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){const me=qt.get(b),rt=qt.get(D),Pn=qt.get(me.__renderTarget),De=qt.get(rt.__renderTarget);ut.bindFramebuffer(O.READ_FRAMEBUFFER,Pn.__webglFramebuffer),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Qe=0;Qe<Et;Qe++)oi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qt.get(b).__webglTexture,q,de+Qe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qt.get(D).__webglTexture,ft,Ie+Qe)),O.blitFramebuffer(zt,Bt,zt+Lt,Bt+St,Ut,re,Ut+Lt,re+St,O.DEPTH_BUFFER_BIT,O.NEAREST);ut.bindFramebuffer(O.READ_FRAMEBUFFER,null),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||b.isRenderTargetTexture||qt.has(b)){const me=qt.get(b),rt=qt.get(D);ut.bindFramebuffer(O.READ_FRAMEBUFFER,W),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,X);for(let Pn=0;Pn<Et;Pn++)oi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,me.__webglTexture,q,de+Pn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,me.__webglTexture,q),li?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,rt.__webglTexture,ft,Ie+Pn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,rt.__webglTexture,ft),q!==0?O.blitFramebuffer(zt,Bt,zt+Lt,Bt+St,Ut,re,Ut+Lt,re+St,O.COLOR_BUFFER_BIT,O.NEAREST):li?O.copyTexSubImage3D(kt,ft,Ut,re,Ie+Pn,zt,Bt,Lt,St):O.copyTexSubImage2D(kt,ft,Ut,re,zt,Bt,Lt,St);ut.bindFramebuffer(O.READ_FRAMEBUFFER,null),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else li?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(kt,ft,Ut,re,Ie,Lt,St,Et,Re,he,Fe.data):D.isCompressedArrayTexture?O.compressedTexSubImage3D(kt,ft,Ut,re,Ie,Fe.width,Fe.height,Et,Re,Fe.data):O.texSubImage3D(kt,ft,Ut,re,Ie,Lt,St,Et,Re,he,Fe):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ft,Ut,re,Lt,St,Re,he,Fe.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ft,Ut,re,Fe.width,Fe.height,Re,Fe.data):O.texSubImage2D(O.TEXTURE_2D,ft,Ut,re,Lt,St,Re,he,Fe);ut.pixelStorei(O.UNPACK_ROW_LENGTH,hn),ut.pixelStorei(O.UNPACK_IMAGE_HEIGHT,le),ut.pixelStorei(O.UNPACK_SKIP_PIXELS,Ni),ut.pixelStorei(O.UNPACK_SKIP_ROWS,un),ut.pixelStorei(O.UNPACK_SKIP_IMAGES,Hn),ft===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&O.generateMipmap(kt),ut.unbindTexture()},this.initRenderTarget=function(b){qt.get(b).__webglFramebuffer===void 0&&Kt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Kt.setTextureCube(b,0):b.isData3DTexture?Kt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Kt.setTexture2DArray(b,0):Kt.setTexture2D(b,0),ut.unbindTexture()},this.resetState=function(){et=0,H=0,st=null,ut.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}const ha=["window","right","back","left"],ua={ticket_window:"window",drawer:"window",receipt_board:"right",ticket_shelf:"right",terminal:"right",door:"back",ticket_door:"back",shift_log:"back",jacket:"back",breaker:"left",safe:"left"},Ja={ticket:{pos:new A(.18,2.28,1.18),look:new A(0,.98,.18)},booth:{pos:new A(-.15,1.78,3.55),look:new A(-.18,1.18,-1.15)},safe:{pos:new A(-1.15,1.62,1.85),look:new A(-1.55,1.36,.15)},shelf:{pos:new A(1.72,1.58,2.15),look:new A(1.72,1.78,-.32)}};function VS(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");let n=17;const s=()=>(n=(n*16807+i.length*13)%2147483647,n%1e3/1e3),a={laminate:"#8a6840",metal:"#6d7578",rust:"#5c6568",wood:"#4a301e",glass:"#9bb8b0",asphalt:"#1a1e22",wall:"#3a3a32",ceiling:"#6a6758",pump:"#8a342c",tray:"#9aa3a8"};if(e.fillStyle=a[i],e.fillRect(0,0,128,128),i==="wood"){for(let o=0;o<128;o+=3)e.fillStyle=o%6===0?"rgba(20,10,6,0.35)":"rgba(90,55,28,0.28)",e.fillRect(0,o,128,1+o%2);e.strokeStyle="rgba(18,8,4,0.55)";for(let o=0;o<8;o++)e.beginPath(),e.moveTo(s()*128,s()*128),e.lineTo(s()*128,s()*128),e.stroke();e.fillStyle="rgba(210,190,140,0.28)",e.fillRect(18,40,22,8),e.fillRect(78,86,16,6)}if(i==="ceiling"){e.strokeStyle="rgba(30,28,22,0.7)",e.lineWidth=2;for(let o=0;o<=128;o+=32)e.beginPath(),e.moveTo(o,0),e.lineTo(o,128),e.stroke(),e.beginPath(),e.moveTo(0,o),e.lineTo(128,o),e.stroke();for(let o=0;o<7;o++)e.fillStyle="rgba(90, 70, 28, 0.35)",e.beginPath(),e.ellipse(s()*128,s()*128,10+s()*16,6+s()*10,s(),0,Math.PI*2),e.fill()}if(i==="laminate"){e.fillStyle="rgba(40, 24, 10, 0.28)",e.fillRect(0,0,128,8),e.fillRect(0,120,128,8),e.fillRect(0,0,8,128),e.fillRect(120,0,8,128);for(let o=0;o<7;o++){const l=14+s()*100,c=14+s()*100;e.strokeStyle="rgba(32, 16, 6, 0.9)",e.lineWidth=3,e.beginPath(),e.arc(l,c,8+s()*10,0,Math.PI*2),e.stroke(),e.strokeStyle="rgba(70, 38, 12, 0.55)",e.beginPath(),e.arc(l,c,5+s()*6,0,Math.PI*2),e.stroke()}for(let o=0;o<6;o++)e.fillStyle="rgba(18, 10, 6, 0.75)",e.beginPath(),e.arc(s()*128,s()*128,1.5+s()*2,0,Math.PI*2),e.fill()}if(i==="tray"){const o=e.createLinearGradient(0,0,0,128);o.addColorStop(0,"#5e6366"),o.addColorStop(.28,"#72787b"),o.addColorStop(.72,"#686e71"),o.addColorStop(1,"#52575a"),e.fillStyle=o,e.fillRect(0,0,128,128);for(let c=0;c<128;c+=2)e.fillStyle=c%4===0?"rgba(255, 250, 240, 0.045)":"rgba(18, 16, 14, 0.06)",e.fillRect(0,c,128,1);for(let c=0;c<42;c++){e.strokeStyle=c%3===0?"rgba(210, 206, 196, 0.11)":"rgba(20, 18, 16, 0.14)",e.lineWidth=.8;const d=s()*128,h=s()*128;e.beginPath(),e.moveTo(d,h),e.lineTo(d+(s()-.5)*28,h+(s()-.5)*9),e.stroke()}const l=e.createRadialGradient(64,64,24,64,64,86);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(12,10,8,0.28)"),e.fillStyle=l,e.fillRect(0,0,128,128)}else if(i==="rust"||i==="metal"||i==="pump"){for(let o=0;o<10;o++)e.fillStyle="rgba(56, 50, 44, 0.34)",e.fillRect(s()*114,s()*114,10+s()*18,6+s()*14),e.fillStyle="rgba(32, 30, 28, 0.26)",e.fillRect(s()*116,s()*116,8+s()*12,5+s()*10);e.fillStyle="rgba(20, 16, 12, 0.35)",e.fillRect(0,0,128,6),e.fillRect(0,122,128,6)}if(i==="glass"){e.clearRect(0,0,128,128);const o=e.createRadialGradient(64,64,20,64,64,90);o.addColorStop(0,"rgba(180, 200, 190, 0.02)"),o.addColorStop(.7,"rgba(40, 36, 24, 0.18)"),o.addColorStop(1,"rgba(22, 24, 12, 0.85)"),e.fillStyle=o,e.fillRect(0,0,128,128),e.fillStyle="rgba(50, 58, 30, 0.35)",e.fillRect(0,0,18,128),e.fillRect(110,0,18,128),e.fillRect(0,0,128,14),e.fillRect(0,114,128,14)}if(i==="asphalt")for(let o=0;o<12;o++)e.fillStyle="rgba(8, 6, 4, 0.55)",e.beginPath(),e.ellipse(s()*128,s()*128,6+s()*14,3+s()*8,s()*2,0,Math.PI*2),e.fill();if(i==="wall"){for(let o=0;o<18;o++)e.fillStyle=s()>.5?"rgba(20,16,12,0.28)":"rgba(80,70,50,0.18)",e.fillRect(s()*128,s()*128,4+s()*16,2+s()*8);e.fillStyle="rgba(70, 58, 30, 0.3)",e.fillRect(10,0,16,50)}for(let o=0;o<40;o++)e.fillStyle="rgba(0,0,0,0.12)",e.fillRect(Math.floor(s()*128),Math.floor(s()*128),1,1);if(i!=="glass"){e.strokeStyle="rgba(230,220,190,0.18)";for(let o=0;o<14;o++){e.beginPath();const l=s()*128,c=s()*128;e.moveTo(l,c),e.lineTo(l+8+s()*18,c+(s()-.5)*6),e.stroke()}}const r=new Te(t);return r.colorSpace=Jt,r.magFilter=se,r.minFilter=se,r.generateMipmaps=!1,r.wrapS=Fs,r.wrapT=Fs,r.needsUpdate=!0,r}function Tc(i){const t=new Te(i);return t.colorSpace=Jt,t.minFilter=Tn,t.magFilter=Tn,t.generateMipmaps=!1,t}function WS(){const i=document.createElement("canvas");return i.width=256,i.height=96,i}function qS(){const i=new ln,t=new Float32Array([-.05,0,-.02,.05,0,-.02,.04,.018,.02,-.05,0,-.02,.04,.018,.02,-.045,.022,.025,-.045,.022,.025,.04,.018,.02,0,.04,.045]);return i.setAttribute("position",new Ki(t,3)),i.computeVertexNormals(),i}class XS{constructor(t,e){$(this,"renderer");$(this,"canvas");$(this,"scene",new Au);$(this,"camera");$(this,"hooks");$(this,"station","ticket");$(this,"cinematic",!1);$(this,"counterCam",!1);$(this,"introBeat",null);$(this,"introTicketGroup",null);$(this,"introTicketTex",null);$(this,"introTicketCanvas",null);$(this,"introTicketSlide",0);$(this,"standing",!1);$(this,"standPos",new A(0,1.54,.72));$(this,"standingWall","window");$(this,"focusedId",null);$(this,"interactables",[]);$(this,"backWallGroup",null);$(this,"sideWallsGroup",null);$(this,"menuLegacyGroup",null);$(this,"drawerReceiptMesh",null);$(this,"breakerLever",null);$(this,"breakerLedMat",null);$(this,"breakerSignCanvas",null);$(this,"breakerSignTex",null);$(this,"rightWallBulbMat",null);$(this,"rightWallSpot",null);$(this,"pinnedReceiptMesh",null);$(this,"safeKeypadLedMat",null);$(this,"termSwitchMeshes",[]);$(this,"termScreenMat",null);$(this,"doorChainMesh",null);$(this,"oldTicketMeshes",{});$(this,"activeMarker",null);$(this,"counterTopMesh",null);$(this,"counterTrayMeshes",[]);$(this,"seatedCounterMeshes",[]);$(this,"seatedLedgeGroup",null);$(this,"collectorGloveMat",null);$(this,"collectorGloveSeatedHex",8027778);$(this,"collectorCuffMat",null);$(this,"collectorCuffSeatedHex",6975090);$(this,"collectorCoatCuffs",[]);$(this,"collectorHands",[]);$(this,"doorLeafPivot",null);$(this,"stoolGroup",null);$(this,"dawnPortalMesh",null);$(this,"dawnLight",null);$(this,"endingMode","none");$(this,"collectorLean",!1);$(this,"collectorLeanAmt",0);$(this,"cheatTellOn",!1);$(this,"flinchAmt",0);$(this,"mockAmt",0);$(this,"collectorBaseZ",-2.02);$(this,"seatedTopMat",null);$(this,"seatedTrayMat",null);$(this,"standCounterMat",null);$(this,"standTrayMat",null);$(this,"windowPanelsGroup",null);$(this,"pendantForced",!1);$(this,"inputLocked",!1);$(this,"punch",0);$(this,"camPos",Ja.ticket.pos.clone());$(this,"camLook",Ja.ticket.look.clone());$(this,"targetPos",Ja.ticket.pos.clone());$(this,"targetLook",Ja.ticket.look.clone());$(this,"ticketMesh");$(this,"ticketTex");$(this,"coin");$(this,"coinVisible",!1);$(this,"coinHold",0);$(this,"fluoro");$(this,"fluoroTube");$(this,"uvLight");$(this,"uvBulbMesh");$(this,"neonSign");$(this,"neonLight");$(this,"laser");$(this,"laserT",-1);$(this,"rain");$(this,"rainPos");$(this,"headL");$(this,"headR");$(this,"headMesh");$(this,"intercomLamp");$(this,"intercomGroup");$(this,"speakPulse",0);$(this,"intercomSpeaking",!1);$(this,"safeLedCanvas",WS());$(this,"safeLedTex");$(this,"priceStickers",[]);$(this,"shavings",[]);$(this,"shavingGeo",qS());$(this,"raycaster",new Vg);$(this,"pointer",new Ft);$(this,"draggingTicket",!1);$(this,"activePointer",null);$(this,"downX",0);$(this,"downY",0);$(this,"moved",!1);$(this,"clock",new Wg);$(this,"rt");$(this,"postScene",new Au);$(this,"postCam",new hp(-1,1,1,-1,0,1));$(this,"postMat");$(this,"lowScale",.82);$(this,"grime",{});$(this,"routeMan",null);$(this,"routeManBaseY",.3);$(this,"rimUniform",{value:.44});$(this,"lightningKey",null);$(this,"lightningBack",null);$(this,"lightningSkyMat",null);$(this,"lightningCooldown",7.5);$(this,"lightningAge",-1);$(this,"thunderDelay",-1);$(this,"lightningOverride",null);this.hooks=e,this.renderer=new HS({antialias:!1,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=im,this.renderer.outputColorSpace=Jt,this.canvas=this.renderer.domElement,this.canvas.id="booth-gl",this.canvas.style.touchAction="none",this.canvas.style.display="block",this.canvas.style.width="100%",this.canvas.style.height="100%",t.appendChild(this.canvas),this.camera=new Jn(48,1,.05,40),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook),this.ticketTex=Tc(e.ticketCanvas),this.safeLedTex=Tc(this.safeLedCanvas),this.rt=new Mi(320,480,{minFilter:se,magFilter:se,depthBuffer:!0}),this.postMat=new ys({uniforms:{tDiffuse:{value:this.rt.texture},uRes:{value:new Ft(320,480)},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D tDiffuse;
        uniform vec2 uRes;
        uniform float uTime;
        float bayer(vec2 p){
          int x = int(mod(p.x, 4.0));
          int y = int(mod(p.y, 4.0));
          int i = x + y * 4;
          float m[16];
          m[0]=0.0; m[1]=8.0; m[2]=2.0; m[3]=10.0;
          m[4]=12.0; m[5]=4.0; m[6]=14.0; m[7]=6.0;
          m[8]=3.0; m[9]=11.0; m[10]=1.0; m[11]=9.0;
          m[12]=15.0; m[13]=7.0; m[14]=13.0; m[15]=5.0;
          float v = 0.0;
          for (int k = 0; k < 16; k++) { if (k == i) v = m[k]; }
          return v / 16.0;
        }
        void main(){
          vec3 col = texture2D(tDiffuse, vUv).rgb;
          float d = bayer(vUv * uRes) - 0.5;
          col += d * 0.055;
          float scan = sin(vUv.y * uRes.y * 3.14159) * 0.045;
          col -= scan;
          vec2 vc = vUv * 2.0 - 1.0;
          float vig = smoothstep(1.35, 0.35, dot(vc, vc));
          col *= mix(0.48, 1.0, vig);
          float grain = fract(sin(dot(vUv * uRes + vec2(uTime * 37.0, uTime * 19.0), vec2(12.9898, 78.233))) * 43758.5453);
          col += (grain - 0.5) * 0.07;
          gl_FragColor = vec4(col, 1.0);
        }
      `,depthTest:!1,depthWrite:!1});const n=new N(new Ae(2,2),this.postMat);this.postScene.add(n),this.buildWorld(),this.bindPointer(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.renderer.setAnimationLoop(()=>this.frame())}punchCamera(){this.punch=1}setCollectorLean(t){this.collectorLean=t}setCheatTell(t){this.cheatTellOn=t}triggerCounterSlam(){this.flinchAmt=1,this.punch=1.45}triggerCollectorMock(){this.mockAmt=1}setTicketMeshVisible(t){this.ticketMesh&&(this.ticketMesh.visible=t),this.scene.traverse(e=>{e.name==="ticket"&&(e.visible=t)})}getStation(){return this.station}setInputLocked(t){this.inputLocked=t}setCounterCamera(t){if(t&&(this.standing=!1,this.focusedId=null),this.counterCam===t)return;this.counterCam=t,this.seatedLedgeGroup&&(this.seatedLedgeGroup.visible=t&&!this.standing);for(const o of this.seatedCounterMeshes)o.visible=!t&&!this.standing;this.routeMan&&(this.routeMan.visible=t);const e=this.scene.getObjectByName("teller-window");e&&(e.visible=t);const n=this.scene.getObjectByName("glass");n&&(n.visible=!t);const s=this.scene.getObjectByName("glass-dirt");s&&(s.visible=!t),this.rain&&(this.rain.visible=!t);const a=this.scene.getObjectByName("route-man-lamp");a&&(a.visible=t);const r=this.scene.getObjectByName("route-man-rim");r&&(r.visible=t),t?this.applyCounterCamera():this.cinematic?this.applyTitleCamera():this.setStation(this.station)}applyIntroCamera(t,e=!1){const n=this.canvas.clientHeight>this.canvas.clientWidth*1.15;t===0?(this.targetPos.set(0,n?1.94:1.98,n?.56:.95),this.targetLook.set(0,n?1.44:1.5,-1.55)):t===1?(this.targetPos.set(0,n?1.88:1.94,n?.34:.72),this.targetLook.set(0,n?1.56:1.6,-1.55)):(this.targetPos.set(0,n?1.96:2,n?.52:.92),this.targetLook.set(0,n?1.34:1.44,-1.45)),e&&(this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook))}paintIntroTicket(t,e){const n=this.introTicketCanvas;if(!n)return;const s=n.getContext("2d"),a=n.width,r=n.height,o=s.createLinearGradient(0,0,a,r);o.addColorStop(0,"#d7c59d"),o.addColorStop(.55,"#bfa77b"),o.addColorStop(1,"#a48a5e"),s.fillStyle=o,s.fillRect(0,0,a,r);for(let c=0;c<900;c++){const d=c*97%a,h=(c*53+c%7*19)%r;s.fillStyle=c%2===0?"rgba(42,26,10,0.08)":"rgba(255,248,228,0.07)",s.fillRect(d,h,3,2)}s.strokeStyle="#5c1a16",s.lineWidth=8,s.strokeRect(8,8,a-16,r-16),s.fillStyle="#5a1614",s.font="900 28px 'Courier New', monospace",s.textAlign="left",s.fillText("THE COLLECTOR'S TICKET",26,52),s.textAlign="right",s.font="800 20px 'Courier New', monospace",s.fillStyle="#4a321a",s.fillText("EXIT 44",a-26,50),s.strokeStyle="rgba(74, 46, 20, 0.55)",s.lineWidth=3,s.setLineDash([8,6]),s.beginPath(),s.moveTo(24,70),s.lineTo(a-24,70),s.stroke(),s.setLineDash([]);const l=(c,d,h,u)=>{const p=s.createLinearGradient(c,92,c,268);p.addColorStop(0,"#b2b8bc"),p.addColorStop(.5,"#949ca0"),p.addColorStop(1,"#7b8388"),s.fillStyle=p,s.fillRect(c,92,216,176),s.strokeStyle="#36332c",s.lineWidth=5,s.strokeRect(c,92,216,176),s.fillStyle="#261d12",s.font="900 22px 'Courier New', monospace",s.textAlign="center",s.fillText(d,c+216/2,128),s.fillStyle=u,s.font="900 76px Impact, 'Arial Black', sans-serif",s.fillText("$"+h,c+216/2,224)};l(26,"BEAT THIS",String(t),"#6e1214"),l(270,"YOU WIN",String(e),"#124c26"),this.introTicketTex&&(this.introTicketTex.needsUpdate=!0)}setIntroTicketValues(t,e){this.paintIntroTicket(t,e)}setIntroBeat(t){const e=this.introBeat;this.introBeat=t,t===2&&e!==2&&(this.introTicketSlide=0),this.introTicketGroup&&(this.introTicketGroup.visible=t===2,t===2&&e!==2&&(this.introTicketGroup.position.set(0,1.43,-1.44),this.introTicketGroup.rotation.set(.05,-.02,0))),t!==null?(this.setCounterCamera(!0),this.applyIntroCamera(t,e===null)):this.counterCam&&(this.canvas.clientHeight>this.canvas.clientWidth*1.15?(this.targetPos.set(0,1.96,.52),this.targetLook.set(0,1.38,-1.52)):(this.targetPos.set(0,2.02,.98),this.targetLook.set(0,1.44,-1.45)))}applyCounterCamera(){this.canvas.clientHeight>this.canvas.clientWidth*1.15?(this.targetPos.set(0,1.96,.52),this.targetLook.set(0,1.38,-1.52)):(this.targetPos.set(0,2.02,.98),this.targetLook.set(0,1.44,-1.45)),this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook)}setTitleCamera(t){this.cinematic=t,this.backWallGroup&&(this.backWallGroup.visible=!t),this.sideWallsGroup&&(this.sideWallsGroup.visible=!t),this.windowPanelsGroup&&(this.windowPanelsGroup.visible=!t),t?(this.standing=!1,this.focusedId=null,this.applyTitleCamera()):this.standing||this.setStation(this.station)}getWallView(t){const e=this.canvas.clientHeight>this.canvas.clientWidth*1.1;return t==="window"?e?{pos:new A(0,1.68,.86),look:new A(0,1.2,-1.25),fov:70}:{pos:new A(0,1.52,.72),look:new A(0,1.24,-1.35),fov:54}:t==="right"?e?{pos:new A(-.04,1.48,1.28),look:new A(3.02,1.46,1.28),fov:68}:{pos:new A(.24,1.48,1.3),look:new A(3.02,1.46,1.3),fov:54}:t==="back"?e?{pos:new A(.12,1.44,.72),look:new A(.12,1.3,3.92),fov:70}:{pos:new A(-.02,1.48,1.28),look:new A(-.02,1.3,3.92),fov:56}:e?{pos:new A(-.46,1.52,1.4),look:new A(-3.02,1.5,1.4),fov:68}:{pos:new A(-.22,1.5,1.4),look:new A(-3.02,1.5,1.4),fov:54}}setStandingMode(t){if(this.standing!==t){this.standing=t,this.focusedId=null;for(const e of this.seatedCounterMeshes)e.visible=!t&&!this.counterCam;this.seatedLedgeGroup&&(this.seatedLedgeGroup.visible=!t&&this.counterCam),this.collectorGloveMat&&(this.collectorGloveMat.color.setHex(t?6449262:this.collectorGloveSeatedHex),this.collectorGloveMat.emissiveIntensity=t?.14:.15),this.collectorCuffMat&&(this.collectorCuffMat.color.setHex(t?2369322:this.collectorCuffSeatedHex),this.collectorCuffMat.emissiveIntensity=t?0:.12);for(const e of this.collectorCoatCuffs)e.visible=!t;for(const e of this.collectorHands)t?(e.obj.position.y=e.seatedY+.042,e.obj.position.z=e.seatedZ-.088,e.obj.rotation.set(.24,-e.side*.22,e.side*.04)):(e.obj.position.y=e.seatedY,e.obj.position.z=e.seatedZ,e.obj.rotation.set(.18,-e.side*.26,e.side*.04));if(this.menuLegacyGroup&&(this.menuLegacyGroup.visible=!t),!t){this.backWallGroup&&(this.backWallGroup.visible=!1),this.sideWallsGroup&&(this.sideWallsGroup.visible=!1),this.windowPanelsGroup&&(this.windowPanelsGroup.visible=!1);const e=this.canvas.clientHeight>this.canvas.clientWidth*1.15;this.camera.fov=e?72:46,this.camera.updateProjectionMatrix()}if(t){this.counterCam=!1,this.cinematic=!1,this.backWallGroup&&(this.backWallGroup.visible=!0),this.sideWallsGroup&&(this.sideWallsGroup.visible=!0),this.windowPanelsGroup&&(this.windowPanelsGroup.visible=!0),this.routeMan&&(this.routeMan.visible=!0);const e=this.scene.getObjectByName("teller-window");e&&(e.visible=!0);const n=this.scene.getObjectByName("glass");n&&(n.visible=!1);const s=this.scene.getObjectByName("glass-dirt");s&&(s.visible=!1),this.rain&&(this.rain.visible=!1);const a=this.scene.getObjectByName("route-man-lamp");a&&(a.visible=!0);const r=this.scene.getObjectByName("route-man-rim");r&&(r.visible=!0),this.standingWall="window",this.updateStandingTarget(!0)}}}setEndingMode(t){if(this.endingMode=t,t==="none"){this.doorLeafPivot&&(this.doorLeafPivot.rotation.y=0,this.doorLeafPivot.visible=!0),this.doorChainMesh&&(this.doorChainMesh.visible=!0),this.stoolGroup&&(this.stoolGroup.visible=!0),this.dawnPortalMesh&&(this.dawnPortalMesh.visible=!1),this.dawnLight&&(this.dawnLight.intensity=0),this.routeMan&&(this.routeMan.visible=!0),this.collectorGloveMat&&(this.collectorGloveMat.color.setHex(this.standing?6449262:this.collectorGloveSeatedHex),this.collectorGloveMat.emissiveIntensity=this.standing?.14:.15),this.collectorCuffMat&&(this.collectorCuffMat.color.setHex(this.standing?2369322:this.collectorCuffSeatedHex),this.collectorCuffMat.emissiveIntensity=this.standing?0:.12),this.standing?this.updateStandingTarget(!0):this.introBeat!==null?this.applyIntroCamera(this.introBeat,!0):this.counterCam&&this.applyCounterCamera();return}this.counterCam=!1,this.cinematic=!1;for(const e of this.seatedCounterMeshes)e.visible=!1;if(this.seatedLedgeGroup&&(this.seatedLedgeGroup.visible=!1),this.menuLegacyGroup&&(this.menuLegacyGroup.visible=!1),this.backWallGroup&&(this.backWallGroup.visible=!0),this.sideWallsGroup&&(this.sideWallsGroup.visible=!0),this.windowPanelsGroup&&(this.windowPanelsGroup.visible=!0),t==="void")this.routeMan&&(this.routeMan.visible=!1),this.doorChainMesh&&(this.doorChainMesh.visible=!1),this.doorLeafPivot&&(this.doorLeafPivot.rotation.y=-1.48,this.doorLeafPivot.visible=!1),this.stoolGroup&&(this.stoolGroup.visible=!1),this.dawnPortalMesh&&(this.dawnPortalMesh.visible=!0),this.dawnLight&&(this.dawnLight.intensity=3.6),this.targetPos.set(-.28,1.52,1.78),this.targetLook.set(-.28,1.5,3.92),this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook),this.camera.position.copy(this.camPos),this.camera.fov=62,this.camera.updateProjectionMatrix(),this.camera.lookAt(this.camLook);else if(t==="dawn"){this.stoolGroup&&(this.stoolGroup.visible=!0),this.doorLeafPivot&&(this.doorLeafPivot.rotation.y=0,this.doorLeafPivot.visible=!0),this.dawnPortalMesh&&(this.dawnPortalMesh.visible=!1),this.dawnLight&&(this.dawnLight.intensity=0),this.routeMan&&(this.routeMan.visible=!0),this.collectorGloveMat&&(this.collectorGloveMat.color.setHex(2764080),this.collectorGloveMat.emissiveIntensity=.015),this.collectorCuffMat&&(this.collectorCuffMat.color.setHex(1579548),this.collectorCuffMat.emissiveIntensity=0);const e=this.scene.getObjectByName("teller-window");e&&(e.visible=!0),this.rain&&(this.rain.visible=!0),this.targetPos.set(0,1.62,.72),this.targetLook.set(0,1.58,-1.55),this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook),this.camera.position.copy(this.camPos),this.camera.fov=64,this.camera.updateProjectionMatrix(),this.camera.lookAt(this.camLook)}}isStanding(){return this.standing}getFocusedId(){return this.focusedId}getStandingWall(){return this.standingWall}setStandingWall(t,e=!1){this.standing&&(this.focusedId=null,this.standingWall=t,this.updateStandingTarget(e))}stepStandingWall(t){const e=ha.indexOf(this.standingWall),n=ha[(e+t+ha.length)%ha.length];return this.setStandingWall(n,!1),n}setStandingLook(t){if(!this.standing)return;const e=Math.atan2(Math.sin(t),Math.cos(t));let n="window";e>Math.PI*.25&&e<=Math.PI*.75?n="left":e<-Math.PI*.25&&e>=-Math.PI*.75?n="right":Math.abs(e)>Math.PI*.75&&(n="back"),this.setStandingWall(n,!0)}getArrowDotDirection(){if(!this.standing||this.focusedId||!this.activeMarker)return null;const t=ua[this.activeMarker];if(!t||t===this.standingWall)return null;const e=ha.indexOf(this.standingWall);return(ha.indexOf(t)-e+4)%4===3?"left":"right"}updateStandingTarget(t){if(this.focusedId){const e=this.interactables.find(n=>n.id===this.focusedId);e&&(this.targetPos.copy(e.focusPos),this.targetLook.copy(e.focusLook))}else{const e=this.getWallView(this.standingWall);this.standPos.copy(e.pos),this.targetPos.copy(e.pos),this.targetLook.copy(e.look),Math.abs(this.camera.fov-e.fov)>.05&&(this.camera.fov=e.fov,this.camera.updateProjectionMatrix())}t&&(this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook))}focusStandingObject(t){if(!this.standing)return null;if(!t)return this.focusedId=null,this.updateStandingTarget(!1),null;const e=this.interactables.find(s=>s.id===t);if(!e)return null;const n=ua[e.id];return n&&(this.standingWall=n),this.focusedId=e.id,this.updateStandingTarget(!1),{id:e.id,label:e.label,note:e.note}}pickStandingObject(t,e){if(!this.standing)return null;const n=this.canvas.getBoundingClientRect();this.pointer.x=(t-n.left)/n.width*2-1,this.pointer.y=-((e-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const s=[],a=new Map;for(const o of this.interactables)if(!(ua[o.id]&&ua[o.id]!==this.standingWall))for(const l of o.meshes)s.push(l),l.traverse(c=>a.set(c,o));const r=this.raycaster.intersectObjects(s,!0);for(const o of r){const l=a.get(o.object);if(l)return this.focusStandingObject(l.id)}return null}getStandingHotspots(){if(!this.standing||this.focusedId)return[];const t=this.canvas.getBoundingClientRect(),e=new A;this.camera.getWorldDirection(e);const n=[];for(const s of this.interactables){if(ua[s.id]&&ua[s.id]!==this.standingWall)continue;const a=s.anchor.clone().sub(this.camera.position),r=a.length(),o=a.normalize().dot(e),l=s.anchor.clone().project(this.camera),c=(l.x*.5+.5)*t.width,d=(-l.y*.5+.5)*t.height,h=o>.35&&r<5.2&&l.z<1&&c>18&&c<t.width-18&&d>54&&d<t.height-90,u=this.activeMarker!==null&&this.activeMarker===s.id;n.push({id:s.id,label:s.label,x:c,y:d,visible:h&&u})}return n}setRoomState(t){var e;if(t.breakerOn!==void 0&&(this.breakerLever&&(this.breakerLever.rotation.x=t.breakerOn?-.58:.58),this.breakerLedMat&&(this.breakerLedMat.color.setHex(t.breakerOn?5826680:14694444),this.breakerLedMat.emissive.setHex(t.breakerOn?3725408:13116440)),this.redrawBreakerSign(t.breakerOn)),t.rightLampOn!==void 0&&(this.rightWallSpot&&(this.rightWallSpot.intensity=t.rightLampOn?16:0),this.rightWallBulbMat&&(this.rightWallBulbMat.emissiveIntensity=t.rightLampOn?2.2:0,this.rightWallBulbMat.color.setHex(t.rightLampOn?16773312:460550))),t.receiptInDrawer!==void 0&&this.drawerReceiptMesh&&(this.drawerReceiptMesh.visible=t.receiptInDrawer),t.receiptPinned!==void 0&&this.pinnedReceiptMesh&&(this.pinnedReceiptMesh.visible=t.receiptPinned),t.safeUnlocked!==void 0&&(this.safeKeypadLedMat&&(this.safeKeypadLedMat.color.setHex(t.safeUnlocked?5826680:16726831),this.safeKeypadLedMat.emissive.setHex(t.safeUnlocked?3725408:14690332)),this.redrawSafeLed(t.safeUnlocked)),t.terminalSwitches)for(let n=0;n<Math.min(3,this.termSwitchMeshes.length);n++)this.termSwitchMeshes[n].rotation.x=t.terminalSwitches[n]?-.42:.42;if(t.terminalDark!==void 0&&this.termScreenMat&&(this.termScreenMat.emissiveIntensity=t.terminalDark?0:.9,this.termScreenMat.color.setHex(t.terminalDark?1448472:16777215)),t.doorUnlocked!==void 0&&this.doorChainMesh&&(this.doorChainMesh.visible=!t.doorUnlocked),t.scratchedTickets!==void 0||t.receiptPinned!==void 0){const n=!!t.receiptPinned;for(const s of["window","shelf","door"]){const a=(e=t.scratchedTickets)==null?void 0:e[s],r=this.oldTicketMeshes[s];if(r){const o=a!==void 0&&n?a:n?"scratchable":"stuck",l=this.createOldTicketCanvas(s,o),c=new Te(l);c.magFilter=se,c.minFilter=se,c.colorSpace=Jt,r.material.map=c,r.material.needsUpdate=!0}}}t.activeMarker!==void 0&&(this.activeMarker=t.activeMarker)}setPendantForced(t){if(this.pendantForced=t,t){this.uvBulbMesh.visible=!0;const e=this.scene.getObjectByName("uvcord");e&&(e.visible=!0);const n=this.scene.getObjectByName("uvpendant");n&&(n.visible=!0)}}applyTitleCamera(){this.canvas.clientHeight>this.canvas.clientWidth*1.15?(this.targetPos.set(.05,2.12,4.45),this.targetLook.set(-.05,1.22,-1.05)):(this.targetPos.set(-.42,1.82,3.85),this.targetLook.set(-.02,1.16,-1.25))}setStation(t){this.cinematic=!1,this.station=t;const e=this.canvas.clientHeight>this.canvas.clientWidth*1.15,n=Ja[t];this.targetPos.copy(n.pos),this.targetLook.copy(n.look),e&&t==="ticket"&&(this.targetPos.set(0,2.92,1.28),this.targetLook.set(0,.98,.24)),e&&t==="booth"&&(this.targetPos.set(0,2.05,4.2),this.targetLook.set(0,1.25,-1)),e&&t==="safe"&&(this.targetPos.set(-1.2,1.85,2.45),this.targetLook.set(-1.55,1.38,.1)),e&&t==="shelf"&&(this.targetPos.set(1.72,1.62,2.35),this.targetLook.set(1.72,1.42,-.32))}pulseIntercom(){this.speakPulse=1}setIntercomSpeaking(t){this.intercomSpeaking=t,t&&(this.speakPulse=1)}sweepLaser(){this.laserT=0}burstShavings(t){const e=this.coin.position;for(let n=0;n<t;n++)this.spawnShaving(e.x,e.y+.02,e.z)}grimeMap(t){return this.grime[t]||(this.grime[t]=VS(t)),this.grime[t]}mat(t,e){return new Ue({color:t,map:e==null?void 0:e.map,roughness:(e==null?void 0:e.rough)??.82,metalness:(e==null?void 0:e.metal)??.08,emissive:(e==null?void 0:e.emissive)??0,emissiveIntensity:(e==null?void 0:e.emissiveIntensity)??1})}box(t,e,n,s,a,r,o,l=!0){const c=new N(new ee(t,e,n),s);return c.position.set(a,r,o),c.castShadow=l,c.receiveShadow=l,c}buildWorld(){this.scene.background=new ve(461068),this.scene.fog=new Hd(461068,6,16);const t=new Bg(9347224,2759702,.72);this.scene.add(t),this.fluoro=new Ne(13172696,26,11,1.35),this.fluoro.position.set(0,2.55,.2),this.fluoro.castShadow=!0,this.fluoro.shadow.mapSize.set(512,512),this.scene.add(this.fluoro);const e=new Ne(16731558,6,7,1.8);e.position.set(-1.4,2.4,-.4),this.scene.add(e),this.uvLight=new Ne(10771711,0,3.2,1.4),this.uvLight.position.set(.15,1.7,.35),this.scene.add(this.uvLight),this.uvBulbMesh=new N(new Je(.07,8,6),new Ue({color:14203135,emissive:10114559,emissiveIntensity:2.2})),this.uvBulbMesh.position.set(.42,1.55,-.15),this.uvBulbMesh.visible=!1,this.scene.add(this.uvBulbMesh);const n=new fe;n.name="uvpendant";const s=new N(new Is(.13,.09,8,1,!0),this.mat(1711134,{metal:.75,rough:.35}));s.position.set(.42,1.64,-.15),n.add(s);const a=new N(new Dt(.028,.034,.045,8),this.mat(2764338,{metal:.8,rough:.3}));a.position.set(.42,1.69,-.15),n.add(a),n.visible=!1,this.scene.add(n);const r=this.box(.012,.62,.012,this.mat(2236962),.42,2.08,-.15,!1);r.name="uvcord",this.uvCordMesh=r,r.visible=!1,this.scene.add(r),this.neonLight=new Ne(16727434,0,4,1.6),this.neonLight.position.set(1.15,2.2,-1.1),this.scene.add(this.neonLight);const o=new Ne(16761994,7,2.6,1.3);o.position.set(2.15,1.9,.15),this.scene.add(o);const l=new Ne(10117887,3.2,2.2,1.4);l.position.set(1.25,1.7,.05),this.scene.add(l);const c=new Ne(16765600,8,3.2,1.5);c.position.set(1.7,2.15,.35),this.scene.add(c);const d=new Ne(16746598,5,2.8,1.5);d.position.set(-1.55,2.05,.7),this.scene.add(d);const h=this.mat(6971988,{rough:.95,map:this.grimeMap("wall")}),u=this.box(8,.08,9.2,this.mat(1841686,{rough:.92,map:this.grimeMap("asphalt")}),0,-.04,.6);this.scene.add(u),this.scene.add(this.box(.12,3.2,7.6,h,-3.1,1.6,.4,!1)),this.scene.add(this.box(.12,3.2,7.6,h,3.1,1.6,.4,!1)),this.scene.add(this.box(8,.1,7.6,this.mat(9077868,{rough:.9,map:this.grimeMap("ceiling")}),0,3.05,.4,!1));const f=this.mat(2763822,{metal:.7,rough:.45});this.scene.add(this.box(.05,.05,4.6,f,-1.8,2.92,.1,!1)),this.scene.add(this.box(.05,.05,4.6,f,1.9,2.92,-.2,!1)),this.scene.add(this.box(3.8,.035,.035,f,.1,2.9,1.3,!1));const v=this.box(.018,.55,.018,this.mat(1709072),-1.8,2.62,.8,!1);v.rotation.z=.18,this.scene.add(v);const _=this.box(7.2,.02,2.4,this.mat(790034),0,.02,-3.3,!1);this.scene.add(_);const p=this.box(.06,2.2,.06,this.mat(2764852,{metal:.6}),-2.2,1.1,-3.4,!1);this.scene.add(p);const m=new N(new Je(.12,8,6),new Ue({color:16767392,emissive:16763e3,emissiveIntensity:2.2}));m.position.set(-2.2,2.25,-3.4),this.scene.add(m);const x=new Ne(16763e3,4,6,2);x.position.copy(m.position),this.scene.add(x);const T=this.box(6.4,.015,.06,this.mat(13153386,{emissive:6969890,emissiveIntensity:.6}),0,.04,-3.5,!1);this.scene.add(T);const y=new N(new Je(.08,6,5),new mn({color:16769192}));y.position.set(1.8,1.35,-3.6),this.scene.add(y);const E=new N(new Ae(16,6),new mn({color:461586}));E.position.set(0,2.2,-6.4),this.scene.add(E);const M=new N(new Ae(14,8),new Ue({color:2763816,roughness:.55,metalness:.35,map:this.grimeMap("asphalt")}));M.rotation.x=-Math.PI/2,M.position.set(0,.01,-4.4),M.receiveShadow=!0,this.scene.add(M);for(const[wt,Zt,Xt,Se]of[[-1.6,-3.2,.08,16757082],[-.9,-3.6,.05,16765066],[.6,-3.4,.07,10147839],[1.5,-3.8,.06,16747082],[-2.3,-4.1,.05,16763e3]]){const dn=new N(new Ae(Xt,1.8),new mn({color:Se,transparent:!0,opacity:.38}));dn.rotation.x=-Math.PI/2,dn.position.set(wt,.03,Zt),this.scene.add(dn)}const g=this.box(3.6,.1,1.1,this.mat(2761760,{rough:.6}),.2,2.35,-3.6,!1);this.scene.add(g);const w=new N(new ee(3.4,.05,.9),new Ue({color:16773572,emissive:16765562,emissiveIntensity:2.6}));w.position.set(.2,2.26,-3.6),this.scene.add(w);const k=new Ne(16767392,10,7,1.4);k.position.set(.2,2.05,-3.3),this.scene.add(k),this.scene.add(this.box(.08,2.1,.08,this.mat(3815992,{metal:.4}),-1.3,1.05,-4.3,!1)),this.scene.add(this.box(.08,2.1,.08,this.mat(3815992,{metal:.4}),1.6,1.05,-4.3,!1));const C=-3.48,U=this.mat(4603444,{rough:.82,emissive:1446155,emissiveIntensity:.22});this.scene.add(this.box(2.86,1.38,.7,U,.02,.69,C,!1));for(const wt of[-1.36,1.38])this.scene.add(this.box(.068,.34,.068,this.mat(10389556,{rough:.72,emissive:2366726,emissiveIntensity:.28}),wt,1.54,C+.16,!1)),this.scene.add(this.box(.072,.045,.072,this.mat(1447446),wt,1.64,C+.16,!1));const F=(wt,Zt)=>{const Xt=document.createElement("canvas");Xt.width=128,Xt.height=64;const Se=Xt.getContext("2d");Se.fillStyle="#06120c",Se.fillRect(0,0,128,64),Se.fillStyle=Zt,Se.font="900 36px Courier New, monospace",Se.textAlign="center",Se.textBaseline="middle",Se.fillText(wt,64,34);const dn=new Te(Xt);return dn.magFilter=se,dn.colorSpace=Jt,dn};for(const[wt,Zt,Xt,Se]of[[-.96,"3.49","#6cd484",-1],[.98,"3.89","#dca84e",1]]){const dn=this.box(.38,.42,.28,this.mat(7222059,{rough:.82,emissive:2362377,emissiveIntensity:.24,map:this.grimeMap("pump")}),wt,1.59,C,!1);this.scene.add(dn),this.scene.add(this.box(.4,.12,.3,this.mat(11708562,{rough:.72,emissive:2235926,emissiveIntensity:.22,map:this.grimeMap("wall")}),wt,1.84,C,!1)),this.scene.add(this.box(.41,.032,.31,this.mat(8949908,{metal:.55,rough:.52}),wt,1.915,C,!1));const ns=this.box(.43,.075,.31,this.mat(13150822,{rough:.55,emissive:11961916,emissiveIntensity:.78}),wt,1.965,C,!1);this.scene.add(ns),this.scene.add(this.box(.44,.025,.32,this.mat(3025444,{rough:.85}),wt,2.012,C,!1));const Di=F(Zt,Xt),bs=new N(new Ae(.24,.115),new Ue({map:Di,emissive:16777215,emissiveIntensity:.68,emissiveMap:Di}));bs.position.set(wt,1.72,C+.155),this.scene.add(bs);const ri=wt+Se*.2;this.scene.add(this.box(.05,.11,.07,this.mat(2237478,{metal:.45,rough:.65}),ri,1.7,C+.07,!1));const Ts=this.box(.034,.1,.034,this.mat(9081494,{metal:.65,rough:.48}),ri+Se*.035,1.7,C+.1,!1);Ts.rotation.z=Se*.28,this.scene.add(Ts);const Un=new ls([new A(ri+Se*.015,1.78,C+.06),new A(ri+Se*.14,1.63,C+.12),new A(ri+Se*.12,1.46,C+.12),new A(ri+Se*.03,1.41,C+.08)]);this.scene.add(new N(new fs(Un,12,.017,6,!1),this.mat(1447962,{rough:.78})));const b=new Ne(15248988,2.7,2.8,1.5);b.position.set(wt,1.98,C+.55),this.scene.add(b)}const I=new N(new Ae(5.4,2.35),new Ue({color:9418928,transparent:!0,opacity:.16,roughness:.15,metalness:.05,side:Dn}));I.position.set(0,1.55,-1.55),I.name="glass",this.scene.add(I);const W=new N(new Ae(5.4,2.35),new mn({map:this.grimeMap("glass"),transparent:!0,depthWrite:!1,opacity:1}));W.position.set(0,1.55,-1.53),W.name="glass-dirt",this.scene.add(W);const X=this.mat(2896696,{metal:.55,rough:.45});this.scene.add(this.box(5.6,.08,.08,X,0,2.72,-1.55,!1)),this.scene.add(this.box(5.6,.08,.08,X,0,.4,-1.55,!1)),this.scene.add(this.box(.08,2.4,.08,X,-2.75,1.55,-1.55,!1)),this.scene.add(this.box(.08,2.4,.08,X,2.75,1.55,-1.55,!1));const et=90;this.rainPos=new Float32Array(et*6);for(let wt=0;wt<et;wt++){const Zt=(Math.random()-.5)*5.1,Xt=Math.random()*2.2+.45,Se=-1.52;this.rainPos[wt*6]=Zt,this.rainPos[wt*6+1]=Xt,this.rainPos[wt*6+2]=Se,this.rainPos[wt*6+3]=Zt+.015,this.rainPos[wt*6+4]=Xt-.16-Math.random()*.12,this.rainPos[wt*6+5]=Se}const H=new ln;H.setAttribute("position",new Ki(this.rainPos,3)),this.rain=new ug(H,new np({color:9077872,transparent:!0,opacity:.55})),this.scene.add(this.rain),this.headL=new $u(16773576,0,12,.38,.45,1.2),this.headR=new $u(16773576,0,12,.38,.45,1.2),this.headL.position.set(-4,.7,-3.2),this.headR.position.set(-4,.7,-2.9),this.headL.target.position.set(0,1.1,-1.4),this.headR.target.position.set(.2,1,-1.4),this.scene.add(this.headL,this.headR,this.headL.target,this.headR.target),this.headMesh=new N(new ee(.7,.28,1.3),new Ue({color:1711136,emissive:3352600,emissiveIntensity:.2})),this.headMesh.position.set(-5,.45,-3.1),this.scene.add(this.headMesh);const st=this.mat(6968376,{rough:.78,metal:.04,map:this.grimeMap("laminate")}),B=this.box(4.6,.9,2.15,st,0,.45,.15);B.name="counter",this.scene.add(B),this.seatedTopMat=this.mat(8020544,{rough:.62,map:this.grimeMap("laminate")});const nt=this.box(4.7,.05,2.25,this.seatedTopMat,0,.92,.15);this.counterTopMesh=nt,this.scene.add(nt),this.seatedCounterMeshes.push(B,nt);for(let wt=0;wt<14;wt++){const Zt=this.box(.35+wt%4*.12,.004,.012,this.mat(2761756),-1.6+wt*.27%3.2,.948,-.5+wt%5*.28,!1);Zt.rotation.y=0,this.seatedCounterMeshes.push(Zt),this.scene.add(Zt)}const it=this.mat(9080980,{metal:.42,rough:.64,map:this.grimeMap("tray")});this.seatedTrayMat=it;const Tt=document.createElement("canvas");Tt.width=512,Tt.height=512;const Pt=Tt.getContext("2d"),Z=Pt.createLinearGradient(0,0,0,512);Z.addColorStop(0,"#241e18"),Z.addColorStop(.25,"#3a3127"),Z.addColorStop(.75,"#332a21"),Z.addColorStop(1,"#1e1914"),Pt.fillStyle=Z,Pt.fillRect(0,0,512,512);let xt=419;const Mt=()=>(xt=xt*1664525+1013904223>>>0,xt/4294967296);for(let wt=0;wt<4200;wt++){const Zt=Math.floor(24+Mt()*52);Pt.fillStyle="rgba("+Zt+","+Math.floor(Zt*.86)+","+Math.floor(Zt*.68)+","+(.08+Mt()*.18).toFixed(2)+")",Pt.fillRect(Mt()*512,Mt()*512,2+Mt()*12,1+Mt()*5)}for(let wt=0;wt<18;wt++){const Zt=Mt()*512,Xt=Mt()*512,Se=28+Mt()*64,dn=Pt.createRadialGradient(Zt,Xt,2,Zt,Xt,Se);dn.addColorStop(0,"rgba(12,9,6,0.36)"),dn.addColorStop(1,"rgba(12,9,6,0)"),Pt.fillStyle=dn,Pt.fillRect(Zt-Se,Xt-Se,Se*2,Se*2)}for(let wt=0;wt<140;wt++){Pt.strokeStyle=Mt()>.35?"rgba(16,12,8,0.42)":"rgba(116,102,82,0.22)",Pt.lineWidth=.8+Mt()*1.2;const Zt=Mt()*512,Xt=Mt()*512;Pt.beginPath(),Pt.moveTo(Zt,Xt),Pt.lineTo(Zt+(Mt()-.5)*68,Xt+(Mt()-.5)*18),Pt.stroke()}for(const[wt,Zt,Xt]of[[126,178,26],[362,194,22],[218,310,30]])Pt.strokeStyle="rgba(42,24,10,0.42)",Pt.lineWidth=3.5,Pt.beginPath(),Pt.arc(wt,Zt,Xt,0,Math.PI*2),Pt.stroke();Pt.fillStyle="rgba(108,94,64,0.20)",Pt.fillRect(156,98,46,14),Pt.fillRect(320,266,38,12);const Gt=Pt.createLinearGradient(0,0,0,95);Gt.addColorStop(0,"rgba(4,3,2,0.78)"),Gt.addColorStop(1,"rgba(4,3,2,0)"),Pt.fillStyle=Gt,Pt.fillRect(0,0,512,95);const bt=new Te(Tt);bt.colorSpace=Jt,this.standCounterMat=this.mat(7234132,{rough:.86,metal:.08,map:bt}),this.standTrayMat=this.mat(4606022,{rough:.82,metal:.24,map:bt});const $t=this.box(1.55,.04,1.72,it,0,.965,.22);$t.name="tray";const He=this.box(1.62,.06,.05,it,0,.99,-.64),Ot=this.box(1.62,.06,.05,it,0,.99,1.08),pe=this.box(.05,.06,1.72,it,-.8,.99,.22),_e=this.box(.05,.06,1.72,it,.8,.99,.22);this.counterTrayMeshes=[$t,He,Ot,pe,_e],this.seatedCounterMeshes.push($t,He,Ot,pe,_e),this.scene.add($t,He,Ot,pe,_e);const Yt=new fe;Yt.name="seated-counter-ledge";const Ge=document.createElement("canvas");Ge.width=512,Ge.height=512;const Ht=Ge.getContext("2d"),Ze=Ht.createLinearGradient(0,0,0,512);Ze.addColorStop(0,"#4a3520"),Ze.addColorStop(.18,"#6a4d30"),Ze.addColorStop(.65,"#5c4228"),Ze.addColorStop(1,"#3b2918"),Ht.fillStyle=Ze,Ht.fillRect(0,0,512,512);let Pe=811;const en=()=>(Pe=Pe*1664525+1013904223>>>0,Pe/4294967296);for(let wt=0;wt<512;wt+=2){const Zt=.04+en()*.08;Ht.fillStyle=en()>.5?"rgba(210,175,125,"+Zt.toFixed(2)+")":"rgba(24,14,6,"+(Zt*1.35).toFixed(2)+")",Ht.fillRect(0,wt,512,1+wt%2)}for(let wt=0;wt<65;wt++){Ht.strokeStyle=wt%3===0?"rgba(218,194,154,0.14)":"rgba(22,13,6,0.22)",Ht.lineWidth=.9;const Zt=en()*512,Xt=en()*512;Ht.beginPath(),Ht.moveTo(Zt,Xt),Ht.lineTo(Zt+(en()-.5)*46,Xt+(en()-.5)*14),Ht.stroke()}Ht.strokeStyle="rgba(38,20,8,0.30)",Ht.lineWidth=3,Ht.beginPath(),Ht.arc(108,250,22,0,Math.PI*2),Ht.stroke();const $e=Ht.createLinearGradient(0,0,0,48);$e.addColorStop(0,"rgba(8,5,3,0.62)"),$e.addColorStop(1,"rgba(8,5,3,0)"),Ht.fillStyle=$e,Ht.fillRect(0,0,512,48);const rn=new Te(Ge);rn.colorSpace=Jt;const Sn=this.mat(9334604,{rough:.62,metal:.04,map:rn,emissive:1708554,emissiveIntensity:.24}),wn=this.mat(2499102,{rough:.55,metal:.35}),O=this.mat(9344666,{rough:.38,metal:.72});Yt.add(this.box(3.4,.056,1.24,Sn,0,1.357,-.94,!1)),Yt.add(this.box(3.44,.072,.048,wn,0,1.352,-.31,!1)),Yt.add(this.box(3.44,.018,.052,O,0,1.368,-.306,!1)),Yt.add(this.box(3.38,.48,.12,this.mat(591879,{rough:.95}),0,1.09,-.39,!1));const Mn=new Ne(16770232,2.2,3.6,1.5);Mn.position.set(0,2.28,-.68),Yt.add(Mn);const Le=new fe,Ee=new N(new us(.072,16),new mn({color:394243,transparent:!0,opacity:.52,depthWrite:!1}));Ee.rotation.x=-Math.PI/2,Ee.position.y=.002;const ut=new N(new Dt(.052,.039,.132,14),this.mat(14208176,{rough:.82,emissive:2103824,emissiveIntensity:.2}));ut.position.y=.066;const Ye=new N(new Dt(.051,.045,.056,14),this.mat(8147758,{rough:.9}));Ye.position.y=.068;const qt=new N(new Dt(.056,.055,.018,14),this.mat(1973532,{rough:.55}));qt.position.y=.138,Le.add(Ee,ut,Ye,qt),Le.position.set(-.34,1.385,-.56),Yt.add(Le);const Kt=this.mat(14081248,{metal:.82,rough:.28,emissive:2501166,emissiveIntensity:.25});for(const[wt,Zt]of[[-.24,-.51],[-.2,-.56]]){const Xt=new N(new Dt(.02,.02,.004,12),Kt);Xt.position.set(wt,1.387,Zt),Yt.add(Xt)}const R=new fe,S=new N(new Ae(.15,.19),new mn({color:394243,transparent:!0,opacity:.48,depthWrite:!1}));S.rotation.x=-Math.PI/2,S.position.set(.005,.002,.005);const z=this.box(.13,.016,.17,this.mat(14667946,{rough:.86,emissive:2234894,emissiveIntensity:.22}),0,.008,0,!1),ot=this.box(.062,.02,.02,O,0,.012,-.075,!1);R.add(S,z,ot),R.position.set(.35,1.385,-.56),R.rotation.y=-.24,Yt.add(R);const tt=new N(new Dt(.0065,.0065,.16,8),this.mat(13935656,{rough:.38,metal:.15,emissive:2628614,emissiveIntensity:.24}));tt.rotation.z=Math.PI/2,tt.rotation.y=.62,tt.position.set(.24,1.391,-.52),Yt.add(tt),Yt.visible=!1,this.seatedLedgeGroup=Yt,this.scene.add(Yt);const pt=document.createElement("canvas");pt.width=512,pt.height=300,this.introTicketCanvas=pt,this.introTicketTex=new Te(pt),this.introTicketTex.colorSpace=Jt,this.introTicketTex.anisotropy=4,this.paintIntroTicket(11,22);const gt=new fe,Q=new Ue({map:this.introTicketTex,roughness:.78,metalness:.04,emissive:new ve(3023896),emissiveIntensity:.34}),j=new Ue({color:9337172,roughness:.9}),vt=new N(new ee(.56,.01,.34),[j,j,Q,j,j,j]),Ct=new N(new Ae(.62,.4),new mn({color:328707,transparent:!0,opacity:.52,depthWrite:!1}));Ct.rotation.x=-Math.PI/2,Ct.position.set(.015,-.008,.02),gt.add(Ct,vt),gt.visible=!1,gt.name="intro-drawer-ticket",this.introTicketGroup=gt,this.scene.add(gt);const P=new Ae(1.28,1.48),J=new Ue({map:this.ticketTex,roughness:.55,metalness:.18});this.ticketMesh=new N(P,J),this.ticketMesh.rotation.x=-Math.PI/2,this.ticketMesh.position.set(0,.995,.22),this.ticketMesh.name="ticket",this.scene.add(this.ticketMesh),this.coin=new fe;const ct=new N(new Dt(.115,.115,.028,18),new Ue({color:14135642,metalness:.85,roughness:.28,emissive:3811848,emissiveIntensity:.25})),ht=new N(new In(.108,.012,6,18),new Ue({color:15783050,metalness:.9,roughness:.22}));ht.rotation.x=Math.PI/2,this.coin.add(ct,ht),this.coin.visible=!1,this.coin.position.set(.2,1.03,.3),this.scene.add(this.coin),this.fluoroTube=new N(new Dt(.035,.035,1.8,8),new Ue({color:15131296,emissive:13030506,emissiveIntensity:2.2})),this.fluoroTube.rotation.z=Math.PI/2,this.fluoroTube.position.set(0,2.78,.15),this.scene.add(this.fluoroTube),this.scene.add(this.box(1.95,.04,.12,this.mat(2764850,{metal:.4}),0,2.86,.15,!1)),this.intercomGroup=new fe;const _t=this.mat(11569736,{metal:.7,rough:.5,emissive:3811856,emissiveIntensity:.3,map:this.grimeMap("rust")}),yt=this.box(.34,.26,.16,_t,0,.02,0,!1);this.intercomGroup.add(yt);for(let wt=0;wt<5;wt++)this.intercomGroup.add(this.box(.22,.014,.02,this.mat(2760980,{metal:.45}),-.02,-.06+wt*.032,.085,!1));this.intercomLamp=new N(new Je(.012,8,6),new Ue({color:2498584,emissive:1708554,emissiveIntensity:0,roughness:.85})),this.intercomLamp.position.set(.1,.08,.084),this.intercomLamp.visible=!1,this.intercomGroup.add(this.intercomLamp);const Vt=new N(new Dt(.012,.012,.16,6),this.mat(2764338,{metal:.7,rough:.35}));Vt.position.set(-.12,.16,.02),Vt.rotation.z=.45,this.intercomGroup.add(Vt);const lt=new N(new Je(.028,7,5),this.mat(1842720,{metal:.4,rough:.5}));lt.position.set(-.18,.24,.02),this.intercomGroup.add(lt);const te=[];for(let wt=0;wt<=28;wt++){const Zt=wt/28*Math.PI*6;te.push(new A(.16+Math.cos(Zt)*.035,-.12-wt*.006,.04+Math.sin(Zt)*.035))}const Nt=new N(new fs(new ls(te),40,.008,5,!1),this.mat(1316376,{rough:.6}));this.intercomGroup.add(Nt),this.intercomGroup.position.set(-1.22,1.07,-.82),this.intercomGroup.rotation.y=.25,this.intercomGroup.scale.setScalar(.9),this.intercomGroup.name="intercom",this.intercomGroup.traverse(wt=>{wt.name="intercom"}),this.scene.add(this.intercomGroup);const mt=new fe;mt.name="menu-legacy-props",this.menuLegacyGroup=mt;const ne=this.mat(6976118,{metal:.62,rough:.55,map:this.grimeMap("rust")}),Ve=this.box(.85,.78,.7,ne,-1.55,1.37,.05);Ve.name="safe",mt.add(Ve);const En=this.box(.72,.64,.04,this.mat(7634048,{metal:.6,rough:.52,map:this.grimeMap("rust")}),-1.55,1.37,.41);En.name="safe",mt.add(En);const ji=this.box(.34,.035,.05,this.mat(658446),-1.55,1.57,.44,!1);ji.name="safe",mt.add(ji);const ai=new N(new Ae(.7,.27),new mn({map:this.safeLedTex}));ai.position.set(-1.55,1.3,.438),ai.name="safe",mt.add(ai);for(const[wt,Zt]of[[-1.86,1.63],[-1.24,1.63],[-1.86,1.11],[-1.24,1.11]]){const Xt=new N(new Dt(.025,.025,.03,6),this.mat(9080982,{metal:.8}));Xt.rotation.x=Math.PI/2,Xt.position.set(wt,Zt,.44),Xt.name="safe",mt.add(Xt)}const ki=this.mat(6964784,{rough:.88,map:this.grimeMap("wood")}),Ii=this.box(1.15,1.15,.08,ki,1.72,1.55,-.55);Ii.name="shelf",mt.add(Ii);const ts=this.box(.05,1.2,.46,ki,1.14,1.55,-.32);ts.name="shelf",mt.add(ts);const ce=this.box(.05,1.2,.46,ki,2.3,1.55,-.32);ce.name="shelf",mt.add(ce);for(let wt=0;wt<3;wt++){const Zt=this.box(1.15,.04,.42,ki,1.72,1.05+wt*.38,-.32);Zt.name="shelf",mt.add(Zt)}this.scene.add(mt),this.priceStickers=[];const ie=document.createElement("canvas");ie.width=256,ie.height=128;const yn=ie.getContext("2d");yn.fillStyle="#12080e",yn.fillRect(0,0,256,128),yn.font="900 78px Impact, sans-serif",yn.textAlign="center",yn.textBaseline="middle",yn.fillStyle="#ff4f9a",yn.shadowColor="#ff4f9a",yn.shadowBlur=18,yn.fillText("7s",128,68);const es=Tc(ie);this.neonSign=new N(new Ae(.62,.31),new Ue({map:es,emissive:16723834,emissiveIntensity:.15,emissiveMap:es,roughness:.4})),this.neonSign.position.set(1.72,2.02,-.48),this.neonSign.visible=!1,this.scene.add(this.neonSign),this.laser=new N(new ee(1.35,.012,.02),new mn({color:16720452,transparent:!0,opacity:.9})),this.laser.visible=!1,this.laser.position.set(0,1.02,.22),this.scene.add(this.laser),this.buildRouteMan(),this.buildExplorationRoom(),this.paintSafeLed()}makeRelicProp(t){const e=new fe,n=(a,r)=>new Ue({color:a,metalness:(r==null?void 0:r.metal)??.15,roughness:(r==null?void 0:r.rough)??.6,emissive:(r==null?void 0:r.emissive)??0,emissiveIntensity:(r==null?void 0:r.ei)??1,transparent:(r==null?void 0:r.opacity)!==void 0,opacity:(r==null?void 0:r.opacity)??1}),s=(a,r=0,o=0,l=0)=>(a.position.set(r,o+.03,l),e.add(a),a);if(t==="rigged_scanner"){e.scale.setScalar(1.18);const a=s(new N(new ee(.045,.11,.04),n(1711134,{rough:.7})),-.01,.05,.01);a.rotation.x=.35,s(new N(new ee(.018,.03,.02),n(12859954)),.012,.07,.03),s(new N(new ee(.07,.045,.11),n(1316376,{metal:.35,rough:.45})),0,.115,-.01);const r=s(new N(new ee(.078,.05,.04),n(789775,{metal:.3})),0,.12,-.07);r.rotation.x=-.2,s(new N(new ee(.07,.016,.018),n(16720452,{emissive:16715816,ei:4.2})),0,.118,.062)}else if(t==="blacklight_bulb")s(new N(new Dt(.008,.008,.08,5),n(1710618)),0,.16,0),s(new N(new Dt(.028,.032,.045,8),n(12103840,{metal:.85,rough:.28})),0,.105,0),s(new N(new Dt(.03,.03,.012,8),n(9077880,{metal:.8,rough:.3})),0,.078,0),s(new N(new Je(.048,8,6),n(4857984,{emissive:8011263,ei:1.6,rough:.35})),0,.03,0).scale.set(1,1.25,1),s(new N(new Je(.012,6,4),n(14731519,{emissive:13213951,ei:3})),0,.03,0);else if(t==="magnetic_quarter"){const a=s(new N(new In(.045,.014,6,10,Math.PI),n(9313832,{metal:.35,rough:.45})),0,.03,0);a.rotation.z=Math.PI,s(new N(new ee(.022,.03,.022),n(13686492,{metal:.8,rough:.25})),-.045,.02,0),s(new N(new ee(.022,.03,.022),n(13686492,{metal:.8,rough:.25})),.045,.02,0);const r=s(new N(new Dt(.042,.042,.01,14),n(14015972,{metal:.9,rough:.22})),0,.07,.01);r.rotation.x=Math.PI/2-.45;const o=s(new N(new In(.04,.005,5,14),n(15922936,{metal:.95,rough:.18})),0,.07,.012);o.rotation.x=-.45}else if(t==="neon_7s"){s(new N(new ee(.15,.1,.025),n(1709080,{metal:.45,rough:.4})),0,.07,0),s(new N(new ee(.13,.08,.01),n(2756632,{emissive:3803156,ei:.4})),0,.07,.016);const a=n(16732042,{emissive:16723834,ei:2.6,rough:.3});s(new N(new ee(.055,.01,.012),a),-.012,.1,.026);const r=s(new N(new ee(.01,.055,.012),a),.012,.072,.026);r.rotation.z=-.35,s(new N(new ee(.028,.008,.01),a),.038,.055,.026),s(new N(new ee(.04,.03,.03),n(2763310,{metal:.5})),0,.012,.01)}else if(t==="copper_penny")for(let a=0;a<4;a++){const r=s(new N(new Dt(.04,.042,.012,12),n(a%2?11889210:9260584,{metal:.75,rough:.38})),0,.012+a*.014,0);r.rotation.y=a*.3;const o=s(new N(new In(.04,.004,4,12),n(13666898,{metal:.8,rough:.3})),0,.018+a*.014,0);o.rotation.x=Math.PI/2}else if(t==="razor_blade"){const a=s(new N(new ee(.16,.01,.07),n(16054524,{metal:1,rough:.06,emissive:12044500,ei:.85})),0,.028,0);a.rotation.y=.2,a.rotation.z=.44;const r=s(new N(new ee(.155,.004,.008),n(16777215,{metal:1,rough:.04,emissive:16777215,ei:1.4})),0,.034,.03);r.rotation.y=.2,r.rotation.z=.44,s(new N(new ee(.018,.008,.012),n(1711650)),0,.022,0),s(new N(new ee(.012,.008,.01),n(1711650)),-.032,.022,0),s(new N(new ee(.012,.008,.01),n(1711650)),.032,.022,0),s(new N(new ee(.13,.003,.006),n(16777215,{metal:.9,rough:.1})),0,.024,.026)}else if(t==="loaded_die"){s(new N(new ee(.075,.075,.075),n(16052194,{rough:.45})),0,.045,0);const a=n(1709072,{rough:.5}),r=(o,l,c)=>s(new N(new Je(.007,5,4),a),o,l,c);r(-.02,.062,.039),r(.02,.062,.039),r(0,.045,.039),r(-.02,.028,.039),r(.02,.028,.039),r(-.016,.084,-.014),r(.016,.084,.014),r(.039,.06,-.016),r(.039,.045,0),r(.039,.03,.016)}else if(t==="corner_hustler"){for(let a=0;a<3;a++){const r=s(new N(new ee(.12,.006,.055),n(a===1?4164178:3108416,{rough:.7})),0,.012+a*.008,a*.004);r.rotation.y=(a-1)*.08}s(new N(new ee(.028,.04,.07),n(13936714,{metal:.85,rough:.28})),0,.028,0),s(new N(new ee(.05,.012,.03),n(15786672,{rough:.6})),.02,.036,0)}else if(t==="row_sweeper"){const a=s(new N(new ee(.035,.03,.09),n(2761760,{rough:.75})),0,.03,.03);a.rotation.x=-.25,s(new N(new ee(.13,.012,.028),n(12964054,{metal:.85,rough:.22})),0,.02,-.03),s(new N(new ee(.13,.01,.012),n(1842206,{rough:.8})),0,.012,-.046)}else if(t==="counterfeit_stamp")s(new N(new Dt(.016,.022,.07,8),n(7029286,{rough:.55})),0,.09,0),s(new N(new Je(.024,7,5),n(8014378,{rough:.5})),0,.13,0),s(new N(new Dt(.03,.03,.016,8),n(13214282,{metal:.85,rough:.28})),0,.05,0),s(new N(new ee(.07,.022,.05),n(9052208,{rough:.7})),0,.028,0),s(new N(new ee(.062,.01,.042),n(12855352,{emissive:5902360,ei:.4})),0,.012,0);else if(t==="ice_veins"){const a=s(new N(new Dt(.042,.034,.07,8),n(15921386,{rough:.85})),0,.04,0);a.castShadow=!0,s(new N(new Dt(.044,.044,.01,8),n(14999766,{rough:.8})),0,.076,0);const r=n(12577023,{rough:.15,metal:.05,emissive:4890840,ei:.35,opacity:.82});s(new N(new ee(.028,.03,.028),r),-.012,.09,.004).rotation.set(.4,.5,.2),s(new N(new ee(.024,.034,.024),r),.014,.095,-.006).rotation.set(-.3,.2,.5);const c=s(new N(new Yo(.018,0),r),0,.108,.01);c.rotation.y=.6}else if(t==="pawned_ring"){const a=s(new N(new In(.038,.009,6,14),n(14727242,{metal:.9,rough:.22})),0,.05,0);a.rotation.x=Math.PI/2-.5,s(new N(new Yo(.022,0),n(6950944,{metal:.35,rough:.2,emissive:4851732,ei:.6})),0,.085,.012).scale.set(1,.8,1),s(new N(new Dt(.016,.02,.012,6),n(13938506,{metal:.85,rough:.25})),0,.07,.008)}else s(new N(new ee(.08,.06,.06),n(8947848)),0,.04,0);return e}paintSafeLed(){const t=this.safeLedCanvas.getContext("2d");t.fillStyle="#1a0508",t.fillRect(0,0,256,96),t.strokeStyle="#5a141c",t.lineWidth=4,t.strokeRect(4,4,248,88),t.fillStyle="#ff4438",t.font="900 44px Courier New, monospace",t.textAlign="center",t.fillText("LOCKED",128,64),this.safeLedTex.needsUpdate=!0}setLightningOverride(t){this.lightningOverride=t}addRimOutline(t,e=1){const n=this.rimUniform;return t.onBeforeCompile=s=>{s.uniforms.uRimBoost=n,s.fragmentShader=`uniform float uRimBoost;
`+s.fragmentShader.replace("#include <dithering_fragment>",`float _fres = pow(1.0 - clamp(dot(normal, geometryViewDir), 0.0, 1.0), 2.35);
          gl_FragColor.rgb += vec3(0.54, 0.62, 0.68) * _fres * (uRimBoost * ${e.toFixed(2)});
          #include <dithering_fragment>`)},t}makeRouteManTex(t){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d");let s=t==="coat"?41:t==="hood"?59:73;const a=()=>(s=s*16807%2147483647,s%1e3/1e3);if(t==="coat"||t==="hood"){n.fillStyle=t==="hood"?"#262829":"#2d3032",n.fillRect(0,0,128,128);for(let l=0;l<128;l+=2){const c=Math.floor(34+a()*24);n.fillStyle=`rgba(${c},${c},${c},0.42)`,n.fillRect(l,0,1,128)}for(let l=0;l<128;l+=2){const c=Math.floor(24+a()*20);n.fillStyle=`rgba(${c},${c},${c},0.34)`,n.fillRect(0,l,128,1)}for(let l=0;l<28;l++){const c=a()*128,d=a()*128,h=8+a()*24,u=5+a()*20;n.fillStyle=a()>.44?"rgba(84,86,88,0.28)":"rgba(12,13,14,0.48)",n.fillRect(c,d,h,u)}for(let l=0;l<12;l++){const c=a()*128,d=a()*128,h=(a()-.5)*46,u=16+a()*34;n.lineWidth=3,n.strokeStyle="rgba(10,11,12,0.72)",n.beginPath(),n.moveTo(c,d),n.lineTo(c+h,d+u),n.stroke(),n.lineWidth=1.5,n.strokeStyle="rgba(96,98,100,0.38)",n.beginPath(),n.moveTo(c+2,d),n.lineTo(c+h+2,d+u),n.stroke()}const o=(l,c,d,h)=>{n.strokeStyle="rgba(8,9,10,0.92)",n.lineWidth=3,n.beginPath(),n.moveTo(l,c),n.lineTo(d,h),n.stroke(),n.strokeStyle="rgba(162,165,166,0.80)",n.lineWidth=1.8,n.setLineDash([4,3]),n.beginPath(),n.moveTo(l+2.5,c),n.lineTo(d+2.5,h),n.stroke(),n.setLineDash([])};t==="coat"?(o(32,0,32,128),o(96,0,96,128),o(0,42,128,42),o(0,92,128,92)):(o(64,0,64,128),o(20,0,24,128),o(108,0,104,128));for(let l=0;l<280;l++){const c=Math.floor(18+a()*56);n.fillStyle=`rgba(${c},${c},${c},0.34)`,n.fillRect(a()*128,a()*128,2,2)}}else{n.fillStyle="#909392",n.fillRect(0,0,128,128);for(let o=0;o<420;o++){const l=Math.floor(114+a()*52);n.fillStyle=`rgba(${l},${l+2},${l+1},0.38)`,n.fillRect(a()*128,a()*128,2,2)}n.strokeStyle="rgba(34,35,34,0.68)",n.lineWidth=1.8;for(let o=0;o<12;o++){const l=10+o*10+a()*3;n.beginPath(),n.moveTo(0,l),n.quadraticCurveTo(64,l+(a()-.5)*6,128,l+(a()-.5)*4),n.stroke()}n.strokeStyle="rgba(42,43,42,0.72)",n.lineWidth=1.6;for(const o of[38,64,90])n.beginPath(),n.moveTo(o,12),n.lineTo(o,116),n.stroke();for(let o=0;o<10;o++)n.fillStyle="rgba(176,178,176,0.20)",n.fillRect(a()*96,a()*108,14+a()*18,5+a()*6)}const r=new Te(e);return r.magFilter=se,r.minFilter=se,r.wrapS=Fs,r.wrapT=Fs,r.colorSpace=Jt,r}makeLoftGeo(t,e=16,n=!1,s=!1){const a=[],r=[],o=[],l=e+1;for(let d=0;d<t.length;d++){const h=t[d],u=d/Math.max(1,t.length-1),f=h.cx??0,v=h.cz??0,_=h.shoulder??0,p=h.tiltZ??0,m=h.fold??0;for(let x=0;x<=e;x++){const T=x/e,y=T*Math.PI*2,E=Math.cos(y),M=Math.sin(y),g=m*(Math.sin(y*5+d*.85)*.55+Math.cos(y*3-d*.5)*.45),w=M>0?1+.05*M:1-.06*-M,k=f+E*(h.rx+g),C=v+M*(h.rz*w+g*.55),U=h.y-_*Math.pow(Math.abs(E),1.8)+p*E;a.push(k,U,C),r.push(T*2,u*2)}}for(let d=0;d<t.length-1;d++)for(let h=0;h<e;h++){const u=d*l+h,f=u+1,v=(d+1)*l+h,_=v+1;o.push(u,v,f,f,v,_)}if(n&&t.length>0){const d=t[t.length-1],h=a.length/3;a.push(d.cx??0,d.y,d.cz??0),r.push(.5,1);const u=(t.length-1)*l;for(let f=0;f<e;f++)o.push(u+f,h,u+f+1)}if(s&&t.length>0){const d=t[0],h=a.length/3;a.push(d.cx??0,d.y,d.cz??0),r.push(.5,0);for(let u=0;u<e;u++)o.push(u+1,h,u)}const c=new ln;return c.setAttribute("position",new xe(a,3)),c.setAttribute("uv",new xe(r,2)),c.setIndex(o),c.computeVertexNormals(),c}makeTaperedTubeGeo(t,e,n=12,s=10){const a=new ls(t),r=a.computeFrenetFrames(n,!1),o=[],l=[],c=[],d=s+1;for(let u=0;u<=n;u++){const f=u/n,v=a.getPointAt(f),_=r.normals[u],p=r.binormals[u];for(let m=0;m<=s;m++){const x=m/s,T=x*Math.PI*2,y=e(f,T),E=Math.sin(T),M=Math.cos(T),g=v.x+y*(M*_.x+E*p.x),w=v.y+y*(M*_.y+E*p.y),k=v.z+y*(M*_.z+E*p.z);o.push(g,w,k),l.push(x,f*2)}}for(let u=0;u<n;u++)for(let f=0;f<s;f++){const v=u*d+f,_=v+1,p=(u+1)*d+f,m=p+1;c.push(v,p,_,_,p,m)}const h=new ln;return h.setAttribute("position",new xe(o,3)),h.setAttribute("uv",new xe(l,2)),h.setIndex(c),h.computeVertexNormals(),h}buildGlovedHand(t,e,n,s){const a=new fe,r=new N(new Dt(.048,.062,.155,10),n);r.rotation.x=Math.PI/2,r.position.set(0,.008,-.072),a.add(r);const o=new N(new In(.053,.0085,6,12),s);o.position.set(0,.008,-.03),a.add(o);const l=new ee(.128,.044,.104,4,2,4),c=l.attributes.position;for(let _=0;_<c.count;_++){let p=c.getX(_),m=c.getY(_),x=c.getZ(_);const T=(x+.052)/.104;p*=.82+T*.22;const y=1-Math.pow(Math.abs(p)/.072,2)*.26;m*=y,m>0&&(m+=Math.sin(T*Math.PI)*.008),c.setXYZ(_,p,m,x)}l.computeVertexNormals();const d=new N(l,e);d.position.set(0,.008,.022),a.add(d);for(const _ of[-.028,0,.028]){const p=new N(new ee(.005,.006,.072),s);p.position.set(_,.031,.022),a.add(p)}const h=[{x:-.056*t,len:.082,r:.0112,splay:-.01*t,drop:.008},{x:-.019*t,len:.094,r:.0118,splay:-.003*t,drop:.01},{x:.019*t,len:.088,r:.0114,splay:.004*t,drop:.009},{x:.054*t,len:.072,r:.0102,splay:.012*t,drop:.007}];for(const _ of h){const p=new N(new Je(_.r*1.15,7,6),e);p.scale.set(1,.78,1),p.position.set(_.x,.018,.07),a.add(p);const m=[new A(_.x,.014,.07),new A(_.x+_.splay*.55,.006,.07+_.len*.55),new A(_.x+_.splay,-_.drop,.07+_.len)],x=this.makeTaperedTubeGeo(m,y=>_.r*(1-y*.18),6,8);a.add(new N(x,e));const T=new N(new Je(_.r*.85,7,6),e);T.position.set(_.x+_.splay,-_.drop,.07+_.len),a.add(T)}const u=[new A(-.062*t,.008,.006),new A(-.098*t,.002,.048),new A(-.106*t,-.012,.088)],f=this.makeTaperedTubeGeo(u,_=>.0135*(1-_*.18),6,8);a.add(new N(f,e));const v=new N(new Je(.0112,7,6),e);return v.position.set(-.106*t,-.012,.088),a.add(v),a}makeTellerGlassTex(){const t=document.createElement("canvas");t.width=512,t.height=384;const e=t.getContext("2d");let n=317;const s=()=>(n=n*16807%2147483647,n%1e3/1e3);e.fillStyle="rgba(18, 24, 22, 0.14)",e.fillRect(0,0,512,384);const a=e.createRadialGradient(256,184,116,256,192,312);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.78,"rgba(24, 30, 26, 0.16)"),a.addColorStop(1,"rgba(12, 16, 14, 0.48)"),e.fillStyle=a,e.fillRect(0,0,512,384),e.save(),e.fillStyle="rgba(218, 232, 222, 0.13)",e.beginPath(),e.moveTo(36,0),e.lineTo(108,0),e.lineTo(28,384),e.lineTo(-28,384),e.closePath(),e.fill(),e.fillStyle="rgba(226, 238, 228, 0.17)",e.beginPath(),e.moveTo(128,0),e.lineTo(156,0),e.lineTo(72,384),e.lineTo(48,384),e.closePath(),e.fill(),e.fillStyle="rgba(214, 228, 220, 0.11)",e.beginPath(),e.moveTo(328,0),e.lineTo(384,0),e.lineTo(284,384),e.lineTo(232,384),e.closePath(),e.fill(),e.fillStyle="rgba(232, 242, 236, 0.15)",e.beginPath(),e.moveTo(404,0),e.lineTo(424,0),e.lineTo(328,384),e.lineTo(310,384),e.closePath(),e.fill(),e.restore();const r=(l,c,d,h)=>{const u=e.createRadialGradient(l,c+d*.3,0,l,c+d*.25,d*1.45);u.addColorStop(0,`rgba(8, 12, 12, ${(h*.58).toFixed(2)})`),u.addColorStop(1,"rgba(8, 12, 12, 0)"),e.fillStyle=u,e.beginPath(),e.ellipse(l,c+d*.24,d*1.32,d*1.5,0,0,Math.PI*2),e.fill();const f=e.createRadialGradient(l-d*.16,c+d*.18,d*.08,l,c,d*1.15);f.addColorStop(0,`rgba(238, 248, 244, ${Math.min(.95,h*1.05).toFixed(2)})`),f.addColorStop(.52,`rgba(198, 214, 210, ${(h*.48).toFixed(2)})`),f.addColorStop(1,"rgba(186, 204, 200, 0)"),e.fillStyle=f,e.beginPath(),e.ellipse(l,c,d,d*1.24,0,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(248, 255, 252, ${Math.min(.92,h*.95).toFixed(2)})`,e.beginPath(),e.arc(l-d*.18,c+d*.26,Math.max(.8,d*.3),0,Math.PI*2),e.fill()};for(let l=0;l<36;l++){let c=16+s()*480;const d=s()*250,h=52+s()*112,u=8,f=[[c,d]];for(let m=1;m<=u;m++)c+=(s()-.46)*5.2,f.push([c,d+h*m/u]);const v=.3+s()*.22,_=1.7+s()*1.1;e.strokeStyle=`rgba(10, 14, 14, ${(v*.45).toFixed(2)})`,e.lineWidth=_+1.4,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(f[0][0]+1.2,f[0][1]);for(let m=1;m<f.length;m++)e.lineTo(f[m][0]+1.2,f[m][1]);e.stroke();const p=e.createLinearGradient(f[0][0],d,c,d+h);p.addColorStop(0,"rgba(208, 224, 220, 0)"),p.addColorStop(.28,`rgba(216, 232, 228, ${(v*.72).toFixed(2)})`),p.addColorStop(1,`rgba(238, 248, 244, ${Math.min(.85,v*1.32).toFixed(2)})`),e.strokeStyle=p,e.lineWidth=_,e.beginPath(),e.moveTo(f[0][0],f[0][1]);for(let m=1;m<f.length;m++)e.lineTo(f[m][0],f[m][1]);e.stroke(),r(c,d+h,3.4+s()*2.6,.62+s()*.28)}for(let l=0;l<120;l++){const c=12+s()*488,d=10+s()*364,h=2+s()*2.8;r(c,d,h,.42+s()*.34)}const o=new Te(t);return o.magFilter=Tn,o.minFilter=Tn,o.colorSpace=Jt,o}buildTellerWindow(){const t=new fe;t.name="teller-window";const e=this.mat(3554109,{metal:.25,rough:.78,map:this.grimeMap("rust"),emissive:526859,emissiveIntensity:.25}),n=this.mat(5396571,{metal:.3,rough:.7,emissive:790032,emissiveIntensity:.22}),s=this.mat(1316376,{rough:.95}),a=this.mat(5001814,{metal:.36,rough:.66,map:this.grimeMap("rust"),emissive:790032,emissiveIntensity:.24}),r=this.mat(6449776,{metal:.42,rough:.58,map:this.grimeMap("rust"),emissive:1053462,emissiveIntensity:.24}),o=new mn({color:395016}),l=this.mat(3813928,{rough:.9,metal:.04,map:this.grimeMap("wall"),emissive:526085,emissiveIntensity:.18});this.mat(4475212,{metal:.2,rough:.88,emissive:658445,emissiveIntensity:.22});const c=-1.55,d=-1.04,h=1.04,u=1.6,f=2.5,v=h-d,_=f-u,p=(f+u)*.5;for(const M of[d,h])t.add(this.box(.095,_+.55,.12,e,M,p-.12,c,!1)),t.add(this.box(.016,_,.08,n,M+(M<0?.052:-.052),p,c+.025,!1)),t.add(this.box(.014,_,.04,s,M+(M<0?.062:-.062),p,c+.01,!1));t.add(this.box(v+.24,.09,.13,e,0,f+.032,c,!1)),t.add(this.box(v,.016,.08,n,0,f-.012,c+.025,!1)),t.add(this.box(v+.22,.03,.09,e,0,u,c,!1)),t.add(this.box(v,.008,.06,n,0,u+.016,c+.022,!1));const m=.54,x=Math.max(.1,h-m);for(const M of[-1,1]){const g=M*(m+x*.5);t.add(this.box(x,.3,.14,l,g,u-.165,c+.02,!1)),t.add(this.box(x,.028,.18,e,g,u-.02,c+.03,!1))}const T=this.makeTellerGlassTex(),y=new N(new Ae(v-.06,_-.03),new mn({map:T,transparent:!0,depthWrite:!1,opacity:1}));y.position.set(0,p,c+.012),y.renderOrder=2,t.add(y),t.add(this.box(v+.26,.66,.26,l,0,u-.5,c+.06,!1));const E=m*2;t.add(this.box(E+.14,.036,.13,r,0,u-.03,c+.025,!1)),t.add(this.box(E-.02,.145,.06,o,0,u-.115,c-.01,!1));for(const M of[-1,1])t.add(this.box(.062,.195,.13,r,M*(m+.028),u-.115,c+.025,!1));t.add(this.box(E+.02,.038,.54,a,0,u-.195,c+.14,!1)),t.add(this.box(E+.1,.048,.056,r,0,u-.18,c+.4,!1));for(const M of[-1,1])t.add(this.box(.048,.088,.44,a,M*(m+.006),u-.152,c+.19,!1)),t.add(this.box(.018,.092,.44,r,M*(m+.024),u-.148,c+.19,!1));t.visible=!1,this.scene.add(t)}buildHeavyHood(t,e){const n=new fe,s=11,a=18,r=[],o=[],l=[],c=a+1;for(let f=0;f<s;f++){const v=f/(s-1),_=-.07+v*.44;let p,m;if(v<.25){const T=v/.25;p=.275-T*.085,m=.205-T*.045}else if(v<.72){const T=(v-.25)/.47;p=.19+Math.sin(T*Math.PI)*.025,m=.165+Math.sin(T*Math.PI)*.032}else{const T=(v-.72)/.28;p=.19*(1-T*.88),m=.165*(1-T*.75)}const x=.77*Math.PI+(v>.75?(v-.75)/.25*.23*Math.PI:0);for(let T=0;T<=a;T++){const y=T/a,E=-x+y*(x*2),M=Math.sin(E),g=Math.cos(E),w=Math.sin(E*5+v*2.2)*.013*(1-v*.5)+Math.cos(E*3-v*3)*.011;let k=M*(p+w),C=-g*(m+w*.7),U=_;const F=Math.pow(Math.abs(y-.5)*2,2.2);if(v>.18&&v<.92&&(C+=F*(.042+Math.sin(v*Math.PI)*.028)),k-=v*.014,v>.65){const I=(v-.65)/.35;U+=I*.024*(1-Math.abs(M)*.7),C-=I*.028*Math.max(0,g)}if(v<.28){const I=1-v/.28;U-=I*.045*Math.abs(M)}r.push(k,U,C),o.push(y*2,v*2)}}for(let f=0;f<s-1;f++)for(let v=0;v<a;v++){const _=f*c+v,p=_+1,m=(f+1)*c+v,x=m+1;l.push(_,p,m,p,x,m)}const d=new ln;d.setAttribute("position",new xe(r,3)),d.setAttribute("uv",new xe(o,2)),d.setIndex(l),d.computeVertexNormals(),n.add(new N(d,t));for(const f of[-1,1]){const v=[new A(f*.012-.01,.382,.142),new A(f*.115-.008,.305,.146),new A(f*.168-.005,.175,.128),new A(f*.175,.035,.118),new A(f*.215,-.055,.078)],_=this.makeTaperedTubeGeo(v,(p,m)=>(.03+p*.018)*(1+.26*Math.cos(m*2+p*4)),12,8);n.add(new N(_,t))}const h=new N(new Je(.118,12,10),e);h.scale.set(.86,1.24,.96),h.position.set(0,.175,.015),n.add(h);const u=new N(new Dt(.125,.155,.24,10),e);return u.position.set(0,.06,0),n.add(u),n}buildRouteMan(){const t=new fe,e=this.makeRouteManTex("coat"),n=this.makeRouteManTex("hood"),s=this.makeRouteManTex("glove"),a=this.addRimOutline(this.mat(12895940,{rough:.9,metal:.02,map:e,emissive:789773,emissiveIntensity:.26}),.95),r=this.addRimOutline(this.mat(10132634,{rough:.92,metal:.02,map:e,emissive:526601,emissiveIntensity:.22}),.85),o=this.addRimOutline(this.mat(11711666,{rough:.9,metal:.02,map:n,emissive:592394,emissiveIntensity:.24}),1.15);o.side=Dn;const l=new mn({color:263430}),c=this.mat(10791079,{rough:.88,metal:0,map:s,emissive:2763820,emissiveIntensity:.38}),d=this.mat(8290945,{rough:.9,metal:0,map:s,emissive:1974304,emissiveIntensity:.32}),h=this.mat(5001296,{rough:.92,metal:0,emissive:1053202,emissiveIntensity:.22}),u=this.makeLoftGeo([{y:.56,rx:.305,rz:.168,cz:-.05,fold:.014},{y:.8,rx:.3,rz:.168,cz:-.035,fold:.012},{y:1.04,rx:.312,rz:.176,cz:-.01,fold:.011},{y:1.24,rx:.34,rz:.188,cz:.022,tiltZ:.014,fold:.009},{y:1.37,rx:.362,rz:.186,cz:.042,shoulder:.02,tiltZ:.022,fold:.007},{y:1.44,rx:.328,rz:.162,cz:.048,shoulder:.034,tiltZ:.02,fold:.005},{y:1.5,rx:.225,rz:.135,cz:.054,shoulder:.022,tiltZ:.012},{y:1.55,rx:.145,rz:.12,cz:.058}],16,!0,!1);t.add(new N(u,a));const f=[new A(.018,1.49,.172),new A(.014,1.32,.205),new A(.01,1.12,.192),new A(.008,.94,.172)],v=this.makeTaperedTubeGeo(f,(F,I)=>.034*(1+.45*Math.cos(I*2)),10,6);t.add(new N(v,r));const _=[new A(-.31,1.34,.07),new A(-.16,1.37,.175),new A(0,1.38,.195),new A(.16,1.39,.175),new A(.31,1.37,.07)],p=this.makeTaperedTubeGeo(_,()=>.014,12,6);t.add(new N(p,r));for(const F of[-1,1]){const I=F===1?.022:-.016,W=F===1?.024:0,X=F===1?-.015:0,et=new Je(.114,10,8);et.scale(1.06,.94,1.08);const H=new N(et,a);H.position.set(F*.298,1.35+I,.032),t.add(H);const st=[new A(F*.284,1.36+I,.024),new A(F*.344,1.23+I*.5,.062),new A(F*.326,1.12,.145),new A(F*.264,1.115,.265+W*.4),new A(F*.222+X,1.12,.395+W*.5)],B=this.makeTaperedTubeGeo(st,(Tt,Pt)=>{const Z=.104*(1-Tt)+.066*Tt,xt=Math.exp(-Math.pow((Tt-.46)*5,2))*.012*Math.sin(Pt*3);return Z+xt},14,10);t.add(new N(B,a));const nt=new N(new Dt(.068,.074,.075,10),r);nt.position.set(F*.222+X,1.122,.405+W*.5),nt.rotation.set(Math.PI/2+.06,0,F*.22),this.collectorCoatCuffs.push(nt),t.add(nt),!this.collectorGloveMat&&c instanceof Ue&&(this.collectorGloveMat=c,this.collectorGloveSeatedHex=c.color.getHex()),!this.collectorCuffMat&&d instanceof Ue&&(this.collectorCuffMat=d,this.collectorCuffSeatedHex=d.color.getHex());const it=this.buildGlovedHand(F,c,d,h);it.position.set(F*.2+X,1.122,.562+W),it.rotation.set(.18,-F*.26,F*.04),it.scale.setScalar(1.18),this.collectorHands.push({obj:it,side:F,seatedX:F*.2+X,seatedY:1.122,seatedZ:.562+W}),t.add(it)}const m=this.buildHeavyHood(o,l);m.position.set(-.008,1.54,.068),m.rotation.set(.14,-.06,.055),t.add(m),t.rotation.y=.065,t.position.set(0,this.routeManBaseY,-2.02),t.scale.setScalar(1.04),t.visible=!1,t.name="route-man",this.routeMan=t,this.scene.add(t);const x=new Ne(14475486,1.35,2.2,1.65);x.position.set(0,1.52,-1.06),x.name="route-man-lamp",x.visible=!1,this.scene.add(x);const T=new Ne(15132902,6.2,4.6,1.25);T.position.set(.76,2.58,-2.38),T.name="route-man-rim",T.visible=!1,this.scene.add(T);const y=new Ne(15247464,1.8,2.8,1.5);y.position.set(-.95,2.02,-.45),t.add(y);const E=new Ne(15001316,2.45,3.6,1.35);E.position.set(-.52,1.72,.82),t.add(E),this.lightningKey=new Ne(14215418,0,1.45,2),this.lightningKey.position.set(-.38,1.98,.14),t.add(this.lightningKey),this.lightningBack=new Ne(13164799,0,2.6,1.6),this.lightningBack.position.set(.52,2.15,-.62),t.add(this.lightningBack);const M=document.createElement("canvas");M.width=128,M.height=128;const g=M.getContext("2d"),w=g.createLinearGradient(0,0,0,128);w.addColorStop(0,"rgba(196, 220, 246, 0.92)"),w.addColorStop(.45,"rgba(162, 192, 224, 0.78)"),w.addColorStop(.82,"rgba(110, 138, 168, 0.35)"),w.addColorStop(1,"rgba(60, 80, 102, 0.0)"),g.fillStyle=w,g.fillRect(0,0,128,128);const k=g.createRadialGradient(42,34,6,42,34,54);k.addColorStop(0,"rgba(235, 246, 255, 0.55)"),k.addColorStop(1,"rgba(235, 246, 255, 0)"),g.fillStyle=k,g.fillRect(0,0,128,128);const C=new Te(M);C.colorSpace=Jt,this.lightningSkyMat=new mn({map:C,transparent:!0,opacity:0,depthWrite:!1});const U=new N(new Ae(4.8,2),this.lightningSkyMat);U.position.set(0,1.85,-1.65),t.add(U),this.buildTellerWindow()}registerInteractable(t,e,n,s,a,r,o){o.userData.interactId=t,o.traverse(l=>{l.userData.interactId=t}),this.interactables.push({id:t,label:e,note:n,anchor:s,focusPos:a,focusLook:r,meshes:[o]})}drawMarkOnCanvas(t,e,n,s,a){t.save(),t.strokeStyle="#621812",t.lineWidth=Math.max(2,a*.22),t.lineCap="round",t.lineJoin="round",e==="window"?(t.beginPath(),t.arc(n,s,a*.85,0,Math.PI*2),t.stroke(),t.lineWidth=Math.max(1.2,a*.12),t.beginPath(),t.arc(n-a*.15,s-a*.1,a*.45,Math.PI*.9,Math.PI*1.55),t.stroke()):e==="shelf"?(t.beginPath(),t.moveTo(n,s-a*.88),t.lineTo(n+a*.88,s+a*.78),t.lineTo(n-a*.88,s+a*.78),t.closePath(),t.stroke(),t.lineWidth=Math.max(1.2,a*.12),t.beginPath(),t.moveTo(n,s-a*.22),t.lineTo(n,s+a*.42),t.stroke()):(t.beginPath(),t.moveTo(n-a*.76,s-a*.76),t.lineTo(n+a*.76,s+a*.76),t.moveTo(n+a*.76,s-a*.76),t.lineTo(n-a*.76,s+a*.76),t.stroke()),t.restore()}redrawBreakerSign(t){if(!this.breakerSignCanvas||!this.breakerSignTex)return;const e=this.breakerSignCanvas.getContext("2d");e.fillStyle=t?"#5f8c54":"#c89b2a",e.fillRect(0,0,128,48),e.fillStyle="#141414",e.fillRect(4,4,120,40),e.fillStyle=t?"#4e7c44":"#987c2c",e.fillRect(8,8,112,32),e.fillStyle="#141311",e.font="bold 12px monospace",e.fillText("MAIN BREAKER",18,22),e.font="bold 10px monospace",e.fillText(t?"240V - LIVE":"240V - POWER CUT",t?28:14,36),this.breakerSignTex.needsUpdate=!0}redrawSafeLed(t){const e=this.safeLedCanvas.getContext("2d");e.fillStyle="#0e0a0c",e.fillRect(0,0,256,96),e.strokeStyle=t?"#1d5a2e":"#5a141c",e.lineWidth=4,e.strokeRect(4,4,248,88),e.fillStyle=t?"#52e87a":"#ff4438",e.font="900 44px Courier New, monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(t?"OPEN":"LOCKED",128,50),this.safeLedTex.needsUpdate=!0}createOldTicketCanvas(t,e="stuck"){const n=document.createElement("canvas");n.width=192,n.height=108;const s=n.getContext("2d");if(s.fillStyle="#8a7e64",s.fillRect(0,0,192,108),s.fillStyle="rgba(38,28,16,0.24)",s.fillRect(0,0,192,14),s.fillRect(0,92,192,16),s.beginPath(),s.arc(36,86,28,0,Math.PI*2),s.fill(),s.beginPath(),s.arc(164,24,24,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(28,20,12,0.35)",s.lineWidth=2,s.beginPath(),s.moveTo(118,0),s.lineTo(148,108),s.stroke(),s.fillStyle="#481f18",s.fillRect(6,6,180,24),s.strokeStyle="rgba(28,20,12,0.82)",s.lineWidth=3,s.strokeRect(3,3,186,102),s.fillStyle="#b8ab8e",s.font="bold 13px monospace",s.fillText("CASH DROP · VOID",14,23),e!=="stuck"&&e!=="scratchable")s.fillStyle="#cfc3a4",s.fillRect(14,38,86,48),s.strokeStyle="#3a2d1c",s.lineWidth=2,s.strokeRect(14,38,86,48),s.fillStyle="#6e1c16",s.font="bold 36px monospace",s.textAlign="center",s.textBaseline="middle",s.fillText(e,57,63),s.textAlign="start",s.textBaseline="alphabetic";else if(e==="stuck"){s.fillStyle="#3a3833",s.fillRect(14,38,86,48),s.strokeStyle="#221e18",s.lineWidth=2,s.strokeRect(14,38,86,48),s.strokeStyle="rgba(110,104,92,0.28)",s.lineWidth=3;for(let a=18;a<98;a+=11)s.beginPath(),s.moveTo(a,40),s.lineTo(a-8,84),s.stroke();s.fillStyle="#9c937f",s.font="bold 11px monospace",s.textAlign="center",s.textBaseline="middle",s.fillText("STUCK",57,62),s.textAlign="start",s.textBaseline="alphabetic"}else{s.fillStyle="#565a5c",s.fillRect(14,38,86,48),s.strokeStyle="#282b2c",s.lineWidth=2,s.strokeRect(14,38,86,48),s.strokeStyle="rgba(165,172,174,0.30)",s.lineWidth=2;for(let a=20;a<92;a+=12)s.beginPath(),s.moveTo(a,44),s.lineTo(a-6,80),s.stroke();s.fillStyle="#1e1913",s.font="bold 11px monospace",s.fillText("SCRATCH",32,66)}s.strokeStyle="rgba(98,24,18,0.58)",s.lineWidth=1.5,s.strokeRect(112,36,36,34),this.drawMarkOnCanvas(s,t,130,53,12),s.fillStyle="#261d14",s.font="bold 8px monospace",s.fillText("NO.0419",152,49),s.fillText("$50 MAX",152,62);for(let a=108;a<180;a+=4)s.fillRect(a,74,a%8===0?2.5:1.2,16);return n}makeOldTicketMesh(t,e){const n=new fe,s=this.createOldTicketCanvas(t,"stuck"),a=new Te(s);a.magFilter=se,a.minFilter=se,a.colorSpace=Jt;const r=new N(new ee(.28,.005,.16),this.mat(9208426,{rough:.98,map:a}));n.add(r);const o=new N(new ee(.056,.005,.02),this.mat(4932404,{rough:.99,metal:0}));return o.position.set(0,.004,-.076),o.rotation.y=.1,n.add(o),n}buildExplorationRoom(){const t=this.mat(6182988,{rough:.94,map:this.grimeMap("wall"),emissive:723464,emissiveIntensity:.22}),e=this.mat(2631202,{rough:.88}),n=this.mat(3159610,{metal:.45,rough:.65,map:this.grimeMap("rust")}),s=this.mat(6049072,{metal:.42,rough:.68}),a=this.mat(2761758,{rough:.92,map:this.grimeMap("wood")}),r=(Y,Rt)=>{const be=new fe;be.add(this.box(Y,Rt,.025,n,0,0,0,!1)),be.add(this.box(Y-.04,Rt-.04,.015,this.mat(1316376,{rough:.95}),0,0,.008,!1));const je=Math.max(3,Math.floor(Rt/.045));for(let pn=0;pn<je;pn++){const Kr=Rt*.38-pn/Math.max(1,je-1)*(Rt*.76),lu=this.box(Y-.05,.014,.022,this.mat(4607056,{metal:.4,rough:.6}),0,Kr,.014,!1);lu.rotation.x=.45,be.add(lu)}return be},o=new fe;o.name="window-wall-panels",o.add(this.box(2.04,3.15,.14,t,-2.1,1.56,-1.56,!1)),o.add(this.box(2.04,3.15,.14,t,2.1,1.56,-1.56,!1)),o.add(this.box(2.26,.58,.14,t,0,2.83,-1.56,!1)),o.add(this.box(2.26,1.24,.14,t,0,.62,-1.56,!1)),o.add(this.box(2.04,.12,.16,e,-2.1,.06,-1.55,!1)),o.add(this.box(2.04,.12,.16,e,2.1,.06,-1.55,!1));const l=this.mat(4607314,{metal:.52,rough:.55});o.add(this.box(6.1,.045,.04,e,0,1.18,-1.48,!1)),o.add(this.box(6.2,.12,.18,a,0,2.98,-1.44,!1)),o.add(this.box(2.34,.065,.12,n,0,2.58,-1.48,!1)),o.add(this.box(2.6,.028,.028,l,0,2.84,-1.47,!1)),o.add(this.box(.028,.34,.028,l,-.58,2.74,-1.47,!1)),o.add(this.box(.028,.24,.028,l,0,2.92,-1.47,!1)),o.add(this.box(.11,.11,.05,n,0,2.84,-1.46,!1));const c=r(.42,.22);c.position.set(.56,2.74,-1.47),o.add(c);const d=new fe;d.add(this.box(.1,.08,.06,n,0,.04,0,!1));const h=this.box(.11,.09,.22,this.mat(5920848,{rough:.72,map:this.grimeMap("rust")}),0,-.02,.12,!1);h.rotation.x=.24,h.rotation.y=.16,d.add(h);const u=new N(new Dt(.026,.028,.04,8),this.mat(1447962,{metal:.5,rough:.3}));u.rotation.x=Math.PI/2+.24,u.position.set(.02,-.045,.23),d.add(u);const f=new N(new Je(.009,6,6),new Ue({color:16724008,emissive:14687252,emissiveIntensity:1.8}));f.position.set(-.02,-.01,.23),d.add(f),d.position.set(-.56,2.74,-1.46),o.add(d);const v=document.createElement("canvas");v.width=192,v.height=40;const _=v.getContext("2d");_.fillStyle="#262824",_.fillRect(0,0,192,40),_.strokeStyle="#8a7e5c",_.lineWidth=3,_.strokeRect(3,3,186,34),_.fillStyle="#c8b88a",_.font="bold 15px monospace",_.textAlign="center",_.fillText("EXIT 44 · BOOTH 02",96,26);const p=new Te(v);p.magFilter=se,p.colorSpace=Jt;const m=new N(new Ae(.56,.12),this.mat(12103836,{rough:.85,map:p}));m.position.set(0,2.52,-1.47),o.add(m);const x=document.createElement("canvas");x.width=512,x.height=160;const T=x.getContext("2d"),y=T.createLinearGradient(0,0,0,160);y.addColorStop(0,"#12100e"),y.addColorStop(.22,"#2a2621"),y.addColorStop(.85,"#23201c"),y.addColorStop(1,"#0d0b09"),T.fillStyle=y,T.fillRect(0,0,512,160);let E=773;const M=()=>(E=E*1664525+1013904223>>>0,E/4294967296);for(let Y=0;Y<1800;Y++){const Rt=Math.floor(18+M()*44);T.fillStyle="rgba("+Rt+","+Math.floor(Rt*.92)+","+Math.floor(Rt*.8)+",0.16)",T.fillRect(M()*512,M()*160,2+M()*10,1+M()*4)}for(let Y=0;Y<24;Y++){const Rt=100+M()*312,be=24+M()*88;T.fillStyle="rgba(48,22,12,0.28)",T.fillRect(Rt,0,2+M()*5,be)}T.fillStyle="rgba(8,7,6,0.72)";for(const Y of[138,374]){T.fillRect(Y,0,3,160);for(let Rt=18;Rt<150;Rt+=28)T.fillStyle="rgba(10,9,8,0.85)",T.beginPath(),T.arc(Y-9,Rt,2.5,0,Math.PI*2),T.fill(),T.beginPath(),T.arc(Y+11,Rt,2.5,0,Math.PI*2),T.fill()}const g=new Te(x);g.colorSpace=Jt;const w=new N(new Ae(2.3,.42),this.mat(8156264,{rough:.88,metal:.22,map:g}));w.position.set(0,1.15,-1.356),o.add(w),o.add(this.box(2.32,.035,.14,this.mat(3552304,{metal:.35,rough:.78,map:this.grimeMap("rust")}),0,1.355,-1.38,!1));const k=document.createElement("canvas");k.width=128,k.height=96;const C=k.getContext("2d");C.fillStyle="#7a7058",C.fillRect(0,0,128,96),C.fillStyle="rgba(28,20,12,0.28)",C.fillRect(0,0,128,12),C.fillRect(0,82,128,14),C.fillStyle="#461b16",C.fillRect(6,6,116,22),C.fillStyle="#b8ae94",C.font="bold 11px monospace",C.fillText("EXACT CHANGE",16,21),C.fillStyle="#241d15",C.font="bold 9px monospace",C.fillText("NO BILLS OVER $20",12,46),C.fillText("AFTER MIDNIGHT",18,62),C.fillText("GLASS STAYS SHUT",14,78);const U=new Te(k);U.magFilter=se,U.colorSpace=Jt;const F=new N(new Ae(.24,.18),this.mat(8156258,{rough:.96,map:U}));F.position.set(.38,1.18,-1.348),F.rotation.z=-.04,o.add(F);const I=this.makeOldTicketMesh("window","#8a7e64");I.position.set(-.38,1.18,-1.348),I.rotation.set(Math.PI/2,0,.05),o.add(I),this.oldTicketMeshes.window=I.children[0],this.registerInteractable("ticket_window","Old Ticket (Window)","A stained scratch-off ticket taped to the panel below the window.",new A(-.38,1.18,-1.33),new A(-.38,1.18,-.6),new A(-.38,1.07,-1.35),I);const W=new N(new ee(1.08,.24,.46),new mn({visible:!1}));W.position.set(0,1.46,-1.3),o.add(W);const X=document.createElement("canvas");X.width=96,X.height=128;const et=X.getContext("2d");et.fillStyle="#9a9078",et.fillRect(0,0,96,128),et.fillStyle="#3a2e20",et.font="bold 10px monospace",et.fillText("REG #2",26,22),this.drawMarkOnCanvas(et,"window",48,46,10),this.drawMarkOnCanvas(et,"shelf",48,76,10),this.drawMarkOnCanvas(et,"door",48,106,10);const H=new Te(X);H.magFilter=se,H.colorSpace=Jt;const st=new N(new ee(.18,.006,.24),this.mat(10129528,{rough:.94,map:H}));st.position.set(.08,1.425,-1.28),st.rotation.y=-.22,st.visible=!1,this.drawerReceiptMesh=st,o.add(st),this.registerInteractable("drawer","Pass-Through Drawer","The worn steel pass-through drawer under the glass.",new A(0,1.46,-1.2),new A(0,1.54,-.48),new A(0,1.32,-1.32),W);const B=.935;o.add(this.box(2.44,.058,.62,this.standCounterMat,0,.906,-1.07,!1)),o.add(this.box(2.45,.062,.028,this.mat(7238260,{metal:.45,rough:.56,map:this.grimeMap("rust")}),0,.906,-.752,!1));const nt=document.createElement("canvas");nt.width=512,nt.height=256;const it=nt.getContext("2d"),Tt=it.createLinearGradient(0,0,0,256);Tt.addColorStop(0,"#241e18"),Tt.addColorStop(.16,"#584a3b"),Tt.addColorStop(.84,"#463a2d"),Tt.addColorStop(1,"#221c16"),it.fillStyle=Tt,it.fillRect(0,0,512,256),it.strokeStyle="rgba(18,14,10,0.85)",it.lineWidth=4;for(const Y of[18,180,342])it.strokeRect(Y,22,148,206),it.fillStyle="rgba(255,235,205,0.06)",it.fillRect(Y+6,28,136,194);it.strokeStyle="rgba(14,11,8,0.88)",it.lineWidth=3;for(const Y of[24,186,348])it.fillStyle="rgba(32,26,20,0.34)",it.fillRect(Y,26,136,56),it.strokeRect(Y,26,136,56),it.fillStyle="#1d1b18",it.fillRect(Y+52,48,32,11),it.fillStyle="#7a7365",it.fillRect(Y+54,49,28,4),it.fillStyle="rgba(255,235,205,0.03)",it.fillRect(Y,92,136,132),it.strokeRect(Y,92,136,132),it.fillStyle="#221e1a",it.fillRect(Y+14,112,8,22),it.fillStyle="#6e6658",it.fillRect(Y+15,114,5,18);for(const Y of[24,186,348]){const Rt=it.createRadialGradient(Y+68,54,4,Y+68,54,34);Rt.addColorStop(0,"rgba(12,9,6,0.48)"),Rt.addColorStop(1,"rgba(12,9,6,0)"),it.fillStyle=Rt,it.fillRect(Y+28,22,80,62),it.fillStyle="rgba(168,144,108,0.34)",it.fillRect(Y+6,78,42,4),it.fillRect(Y+84,79,36,3),it.fillRect(Y+4,218,96,5)}for(const Y of[62,148,214,318,392,456])it.fillStyle="rgba(16,12,8,0.42)",it.fillRect(Y,14,3+Y%3,48+Y%75);for(let Y=0;Y<220;Y++)it.fillStyle=Y%3===0?"rgba(12,9,6,0.48)":Y%3===1?"rgba(156,136,106,0.28)":"rgba(28,22,16,0.36)",it.fillRect(10+Y*73%492,118+Y*29%130,8+Y%34,2+Y%4);const Pt=new Te(nt);Pt.colorSpace=Jt,o.add(this.box(2.4,.72,.52,this.mat(10128762,{rough:.88,map:Pt}),0,.52,-1.1,!1)),o.add(this.box(2.38,.16,.36,this.mat(1775636,{rough:.94}),0,.08,-1.18,!1));const Z=document.createElement("canvas");Z.width=512,Z.height=512;const xt=Z.getContext("2d");xt.fillStyle="#181614",xt.fillRect(0,0,512,512);for(let Y=0;Y<16;Y++)for(let Rt=0;Rt<16;Rt++)xt.fillStyle=(Rt+Y)%2===0?"#625c4d":"#26231e",xt.fillRect(Rt*32+1,Y*32+1,30,30);for(let Y=0;Y<1800;Y++)xt.fillStyle=Y%3===0?"rgba(12,10,8,0.34)":"rgba(78,72,60,0.14)",xt.fillRect(Y*197%512,Y*311%512,4+Y%12,2+Y%7);const Mt=new Te(Z);Mt.colorSpace=Jt;const Gt=new N(new Ae(3.8,2.8),this.mat(10130050,{rough:.9,map:Mt}));Gt.rotation.x=-Math.PI/2,Gt.position.set(0,.008,.42),o.add(Gt);const bt=new Ne(14991238,6.2,4.6,1.25);bt.position.set(-.12,1.34,-.68),o.add(bt);const $t=new Ne(13154972,5.4,4.4,1.18);$t.position.set(0,.62,.24),o.add($t);const He=new mn({color:328707,transparent:!0,opacity:.72}),Ot=(Y,Rt,be,je)=>{const pn=new N(new us(1,12),He);pn.rotation.x=-Math.PI/2,pn.scale.set(be,je,1),pn.position.set(Y,B+.002,Rt),o.add(pn)},pe=document.createElement("canvas");pe.width=192,pe.height=96;const _e=pe.getContext("2d");_e.fillStyle="#222526",_e.fillRect(0,0,192,96),_e.strokeStyle="#484d4d",_e.lineWidth=4,_e.strokeRect(4,4,184,88);for(let Y=14;Y<84;Y+=7)_e.fillStyle="rgba(74,80,78,0.45)",_e.fillRect(10,Y,172,2);const Yt=new Te(pe);Yt.colorSpace=Jt,o.add(this.box(.58,.014,.3,this.mat(8948358,{rough:.92,map:Yt}),0,B+.007,-1.04,!1));const Ge=document.createElement("canvas");Ge.width=128,Ge.height=96;const Ht=Ge.getContext("2d"),Ze=Ht.createLinearGradient(0,0,0,96);Ze.addColorStop(0,"#786d5a"),Ze.addColorStop(.45,"#92856e"),Ze.addColorStop(1,"#423a2e"),Ht.fillStyle=Ze,Ht.fillRect(0,0,128,96),Ht.fillStyle="#56241a",Ht.fillRect(0,26,128,22),Ht.fillStyle="#cfc2a2",Ht.font="bold 11px monospace",Ht.fillText("EXIT 44",36,41),Ht.fillStyle="#2e1808",Ht.fillRect(0,0,128,9),Ht.fillRect(22,9,7,38),Ht.fillRect(88,9,5,24),Ht.fillStyle="#241f18",Ht.fillRect(58,0,12,6);const Pe=new Te(Ge);Pe.colorSpace=Jt;const en=this.mat(11576462,{rough:.8,map:Pe});Ot(-.44,-.92,.088,.088);const $e=new N(new Dt(.058,.05,.132,14),en);$e.position.set(-.44,B+.066,-.92),o.add($e);const rn=new N(new us(.048,12),this.mat(1708040,{rough:.3}));rn.rotation.x=-Math.PI/2,rn.position.set(-.44,B+.133,-.92),o.add(rn);const Sn=new N(new In(.034,.009,6,10,Math.PI),en);Sn.rotation.z=-Math.PI/2,Sn.position.set(-.388,B+.066,-.92),o.add(Sn);const wn=new N(new Dt(.068,.068,.005,12),this.mat(7233350,{rough:.96,map:this.grimeMap("wall")}));wn.position.set(-.44,B+.003,-.92),o.add(wn),Ot(-.54,-1.08,.072,.072);const O=new N(new Dt(.052,.058,.016,12),this.mat(2631202,{metal:.45,rough:.65}));O.position.set(-.54,B+.008,-1.08),o.add(O);const Mn=new N(new Je(.044,12,8,0,Math.PI*2,0,Math.PI*.55),this.mat(10125896,{metal:.62,rough:.42}));Mn.position.set(-.54,B+.014,-1.08),o.add(Mn);const Le=new N(new Dt(.011,.009,.015,8),this.mat(7367262,{metal:.6,rough:.4}));Le.position.set(-.54,B+.06,-1.08),o.add(Le);const Ee=document.createElement("canvas");Ee.width=64,Ee.height=48;const ut=Ee.getContext("2d");ut.fillStyle="#9e9274",ut.fillRect(0,0,64,48),ut.fillStyle="#5c5f62",ut.fillRect(8,14,48,20),ut.strokeStyle="#7a1d17",ut.lineWidth=3,ut.beginPath(),ut.moveTo(10,10),ut.lineTo(54,38),ut.moveTo(54,10),ut.lineTo(10,38),ut.stroke();const Ye=new Te(Ee);Ye.colorSpace=Jt;const qt=this.box(.11,.006,.075,this.mat(11050632,{rough:.94,map:Ye}),-.34,B+.004,-1.16,!1);qt.rotation.y=.32,o.add(qt),Ot(.42,-1.18,.065,.065);const Kt=new N(new Dt(.036,.036,.062,12),this.mat(7893086,{rough:.95,map:this.grimeMap("wall")}));Kt.rotation.z=Math.PI/2,Kt.rotation.y=.42,Kt.position.set(.42,B+.036,-1.18),o.add(Kt);const R=new N(new Dt(.014,.014,.064,8),this.mat(2630686,{rough:.92}));R.rotation.z=Math.PI/2,R.rotation.y=.42,R.position.set(.42,B+.036,-1.18),o.add(R);const S=this.box(.09,.003,.056,this.mat(8287844,{rough:.96,map:this.grimeMap("wall")}),.35,B+.003,-1.16,!1);S.rotation.y=.35,o.add(S),Ot(.49,-.98,.06,.06);const z=new N(new Dt(.042,.036,.068,12),this.mat(5922656,{metal:.58,rough:.56,map:this.grimeMap("rust")}));z.position.set(.49,B+.034,-.98),o.add(z);for(const[Y,Rt]of[[.39,-.92],[.42,-.89],[-.14,-1.15]]){const be=new N(new Dt(.013,.013,.004,10),this.mat(10126408,{metal:.65,rough:.42}));be.position.set(Y,B+.003,Rt),o.add(be)}Ot(-.2,-.87,.095,.115);const ot=document.createElement("canvas");ot.width=64,ot.height=96;const tt=ot.getContext("2d");tt.fillStyle="#988e76",tt.fillRect(0,0,64,96),tt.fillStyle="rgba(40,30,18,0.32)",tt.fillRect(0,0,64,12),tt.fillStyle="#2b241c";for(let Y=18;Y<86;Y+=9)tt.fillRect(8,Y,36+Y%14,2.5);const pt=new Te(ot);pt.colorSpace=Jt;const gt=this.box(.15,.01,.2,this.mat(11050630,{rough:.94,map:pt}),-.2,B+.006,-.87,!1);gt.rotation.y=.22,o.add(gt);const Q=new N(new Dt(.0065,.0065,.18,6),this.mat(5394248,{rough:.65}));Q.rotation.z=Math.PI/2,Q.rotation.y=.38,Q.position.set(-.08,B+.008,-.83),o.add(Q),Ot(.38,-.92,.115,.115);const j=this.mat(7106674,{metal:.5,rough:.62,map:this.grimeMap("rust")}),vt=new N(new Dt(.105,.09,.028,14),j);vt.position.set(.38,B+.014,-.92),o.add(vt);const Ct=new N(new us(.086,12),this.mat(2500650,{rough:.8}));Ct.rotation.x=-Math.PI/2,Ct.position.set(.38,B+.029,-.92),o.add(Ct);for(const[Y,Rt]of[[.35,-.91],[.41,-.93],[.38,-.89]]){const be=new N(new Dt(.017,.017,.006,8),this.mat(10126420,{metal:.6,rough:.52}));be.position.set(Y,B+.032,Rt),o.add(be)}Ot(.22,-1.14,.055,.055);const P=new N(new In(.036,.014,6,14),this.mat(9338454,{rough:.9,map:this.grimeMap("wall")}));P.rotation.x=Math.PI/2,P.position.set(.22,B+.014,-1.14),o.add(P);for(const[Y,Rt,be]of[[-.48,-1.16,.35],[-.42,-1.19,-.25],[.48,-1.12,.18]]){const je=this.box(.11,.008,.075,this.mat(8155224,{rough:.95,map:this.grimeMap("wall")}),Y,B+.005,Rt,!1);je.rotation.y=be,o.add(je)}const J=new Ue({color:2956044,roughness:.92,transparent:!0,opacity:.42}),ct=new N(new Yd(.036,.044,16),J);ct.rotation.x=-Math.PI/2,ct.position.set(-.26,B+.002,-.94),o.add(ct);const ht=new fe,_t=new N(new Dt(.0055,.0055,.16,6),this.mat(12094254,{rough:.72}));_t.rotation.z=Math.PI/2,ht.add(_t);const yt=new N(new Is(.0055,.022,6),this.mat(12757118,{rough:.85}));yt.rotation.z=-Math.PI/2,yt.position.x=.091,ht.add(yt);const Vt=new N(new Is(.0022,.008,6),this.mat(1842206,{rough:.6}));Vt.rotation.z=-Math.PI/2,Vt.position.x=.101,ht.add(Vt);const lt=new N(new Dt(.0058,.0058,.014,6),this.mat(9080460,{metal:.5,rough:.5}));lt.rotation.z=Math.PI/2,lt.position.x=-.086,ht.add(lt);const te=new N(new Dt(.0054,.0054,.012,6),this.mat(10377300,{rough:.9}));te.rotation.z=Math.PI/2,te.position.x=-.098,ht.add(te),ht.position.set(-.04,B+.006,-.9),ht.rotation.y=.42,o.add(ht),Ot(.12,-.9,.06,.07);const Nt=this.box(.068,.016,.082,this.mat(10104866,{rough:.85,map:this.grimeMap("wall")}),.12,B+.008,-.9,!1);Nt.rotation.y=-.26,o.add(Nt);const mt=this.box(.048,.003,.036,this.mat(14207132,{rough:.9}),.12,B+.0165,-.905,!1);mt.rotation.y=-.26,o.add(mt);const ne=this.box(.115,.006,.074,this.mat(12101244,{rough:.92,map:this.grimeMap("wall")}),.21,B+.004,-.98,!1);ne.rotation.y=.48,o.add(ne);const Ve=this.box(.062,.003,.026,this.mat(7238774,{metal:.35,rough:.65}),.21,B+.0075,-.98,!1);Ve.rotation.y=.48,o.add(Ve);const En=this.box(.095,.006,.064,this.mat(10390632,{rough:.95,map:this.grimeMap("wall")}),-.18,B+.004,-.99,!1);En.rotation.y=-.35,o.add(En),Ot(.02,-1.06,.07,.07);const ji=new N(new Dt(.062,.054,.024,10),this.mat(6053982,{metal:.4,rough:.68}));ji.position.set(.02,B+.012,-1.06),o.add(ji);const ai=new N(new us(.048,10),this.mat(2631204,{rough:.95}));ai.rotation.x=-Math.PI/2,ai.position.set(.02,B+.025,-1.06),o.add(ai);const ki=new N(new Dt(.015,.015,.004,10),this.mat(11046740,{metal:.65,rough:.45}));ki.position.set(.09,B+.003,-.97),o.add(ki);const Ii=new N(new In(.018,.0035,6,12),this.mat(8944724,{metal:.6,rough:.5}));Ii.rotation.x=Math.PI/2,Ii.position.set(-.27,B+.004,-1.03),o.add(Ii);const ts=this.box(.044,.004,.012,this.mat(9602136,{metal:.6,rough:.5}),-.238,B+.004,-1.04,!1);ts.rotation.y=-.35,o.add(ts),o.visible=!1,this.windowPanelsGroup=o,this.scene.add(o);const ce=new fe;ce.name="back-wall-group";const ie=3.92;ce.add(this.box(6.3,3.15,.14,t,0,1.56,ie+.07,!1)),ce.add(this.box(6.3,.14,.16,e,0,.07,ie+.04,!1)),ce.add(this.box(6.3,.12,.18,a,0,2.98,ie-.02,!1));const yn=new fe,es=new N(new Dt(.14,.16,.06,12),n);es.rotation.x=Math.PI/2,yn.add(es);const wt=new N(new Je(.1,10,8),new Ue({color:15116364,emissive:13929006,emissiveIntensity:1.25,roughness:.42}));wt.scale.set(1,1.15,.65),wt.position.set(0,0,-.04),yn.add(wt);for(const Y of[0,Math.PI/3,-Math.PI/3]){const Rt=new N(new In(.112,.01,5,12,Math.PI),n);Rt.rotation.y=Math.PI/2,Rt.rotation.x=Y,Rt.position.set(0,0,-.03),yn.add(Rt)}yn.position.set(.24,2.66,ie-.02),ce.add(yn);const Zt=document.createElement("canvas");Zt.width=96,Zt.height=96;const Xt=Zt.getContext("2d");Xt.fillStyle="#7e7664",Xt.beginPath(),Xt.arc(48,48,44,0,Math.PI*2),Xt.fill(),Xt.strokeStyle="#22201c",Xt.lineWidth=4,Xt.stroke();for(let Y=0;Y<12;Y++){const Rt=Y/12*Math.PI*2;Xt.beginPath(),Xt.moveTo(48+Math.cos(Rt)*34,48+Math.sin(Rt)*34),Xt.lineTo(48+Math.cos(Rt)*40,48+Math.sin(Rt)*40),Xt.stroke()}Xt.lineWidth=4,Xt.beginPath(),Xt.moveTo(48,48),Xt.lineTo(48,18),Xt.stroke(),Xt.beginPath(),Xt.moveTo(48,48),Xt.lineTo(72,48),Xt.stroke();const Se=new Te(Zt);Se.magFilter=se,Se.colorSpace=Jt;const dn=new N(new Dt(.16,.16,.045,16),n);dn.rotation.x=Math.PI/2,dn.position.set(-.28,2.48,ie-.025),ce.add(dn);const ns=new N(new us(.145,16),this.mat(12761764,{rough:.85,map:Se}));ns.rotation.y=Math.PI,ns.position.set(-.28,2.48,ie-.05),ce.add(ns);const Di=r(.44,.22);Di.rotation.y=Math.PI,Di.position.set(.62,2.66,ie-.02),ce.add(Di);const bs=new Ne(16767132,15,9.5,1.05);bs.position.set(-.24,2.56,ie-.72),ce.add(bs);const ri=new Ne(15718834,26,13,.95);ri.position.set(0,2.68,2.05),ce.add(ri);const Ts=new Ne(12767176,16,11,.95);Ts.position.set(.28,1.25,2.2),ce.add(Ts);const Un=new fe,b=this.mat(7240834,{metal:.3,rough:.62,map:this.grimeMap("rust"),emissive:1316890,emissiveIntensity:.34}),D=this.mat(5266272,{metal:.28,rough:.68,map:this.grimeMap("rust")});Un.add(this.box(.07,2.18,.1,n,-.415,1.09,-.02,!1)),Un.add(this.box(.07,2.18,.1,n,.415,1.09,-.02,!1)),Un.add(this.box(.9,.08,.1,n,0,2.18,-.02,!1));const K=new Fg().load("./ending-void-sunrise.jpg");K.colorSpace=Jt,K.wrapS=_i,K.wrapT=_i,K.offset.y=-.26;const G=new N(new Ae(.76,2.12),new mn({map:K,side:Dn}));G.rotation.y=Math.PI,G.position.set(0,1.06,-.012),G.visible=!1,this.dawnPortalMesh=G,Un.add(G);const q=new Ne(16758886,0,5.5,1.6);q.position.set(0,1.32,-.35),this.dawnLight=q,Un.add(q);const ft=new fe;ft.position.set(-.38,0,-.01),ft.add(this.box(.76,2.12,.05,b,.38,1.06,0,!1)),ft.add(this.box(.56,.76,.02,D,.38,1.56,-.026,!1)),ft.add(this.box(.56,.66,.02,D,.38,.68,-.026,!1)),ft.add(this.box(.74,.22,.02,this.mat(5397086,{metal:.6,rough:.5,map:this.grimeMap("tray")}),.38,.13,-.028,!1)),ft.add(this.box(.06,.14,.03,s,.66,1.02,-.035,!1)),ft.add(this.box(.12,.026,.03,s,.61,1.02,-.065,!1));const Lt=new N(new Dt(.032,.032,.035,10),s);Lt.rotation.x=Math.PI/2,Lt.position.set(.66,1.18,-.04),ft.add(Lt),ft.add(this.box(.14,.03,.025,s,.68,1.32,-.038,!1));const St=[new A(.42,1.32,-.055),new A(.35,1.27,-.07),new A(.28,1.32,-.055)],Et=new N(new fs(new ls(St),10,.008,5,!1),s);this.doorChainMesh=Et,Un.add(Et);const zt=document.createElement("canvas");zt.width=128,zt.height=48;const Bt=zt.getContext("2d");Bt.fillStyle="#5e201a",Bt.fillRect(0,0,128,48),Bt.strokeStyle="#d8cdb4",Bt.lineWidth=3,Bt.strokeRect(4,4,120,40),Bt.fillStyle="#e6dcc2",Bt.font="bold 17px monospace",Bt.textAlign="center",Bt.fillText("LOCKED",64,22),Bt.font="bold 11px monospace",Bt.fillText("STAFF ONLY",64,38);const de=new Te(zt);de.magFilter=se,de.colorSpace=Jt;const Ut=new N(new Ae(.34,.13),this.mat(10130048,{rough:.92,map:de}));Ut.rotation.y=Math.PI,Ut.position.set(.38,1.66,-.04),ft.add(Ut),this.doorLeafPivot=ft,Un.add(ft),Un.position.set(-.28,0,ie),ce.add(Un),this.registerInteractable("door","Locked Back Door","Heavy steel door bolted from the inside.",new A(-.38,1.28,ie-.08),new A(-.32,1.34,ie-1.18),new A(-.38,1.12,ie),Un);const re=this.makeOldTicketMesh("door","#8a7e64");re.rotation.set(Math.PI/2,Math.PI,-.06),re.position.set(.38,1.24,ie-.02),ce.add(re),this.oldTicketMeshes.door=re.children[0],this.registerInteractable("ticket_door","Old Ticket (Door)","A faded scratch-off ticket taped to the cinderblock beside the back door.",new A(.38,1.24,ie-.04),new A(.38,1.24,ie-.58),new A(.38,1.13,ie),re);const Ie=new fe,Fe=this.mat(5387808,{rough:.88,map:this.grimeMap("wood")});Ie.add(this.box(.34,.44,.018,Fe,0,0,0,!1)),Ie.add(this.box(.12,.045,.028,n,0,.195,-.014,!1));const Re=document.createElement("canvas");Re.width=128,Re.height=160;const he=Re.getContext("2d");he.fillStyle="#988d72",he.fillRect(0,0,128,160),he.fillStyle="#2b241c",he.font="bold 12px monospace",he.fillText("SHIFT LOG",26,22),he.fillRect(10,27,108,2),he.strokeStyle="rgba(65,78,96,0.45)";for(let Y=40;Y<150;Y+=14)he.beginPath(),he.moveTo(10,Y),he.lineTo(118,Y),he.stroke();he.fillStyle="#362b22",he.font="9px monospace",he.fillText("11/02  SHELF - OK",12,38),he.fillText("11/03  DOOR  - LOCKED",12,52),he.fillText("11/04  CNTR  - CHECK",12,66),he.fillText("11/05  SAFE  - ???",12,80),he.fillText("NOTE: CHECK ORDER",12,108),he.strokeStyle="rgba(84,48,22,0.45)",he.lineWidth=3,he.beginPath(),he.arc(92,126,18,0,Math.PI*2),he.stroke();const kt=new Te(Re);kt.magFilter=se,kt.colorSpace=Jt;const hn=new N(new Ae(.28,.36),this.mat(8156256,{rough:.98,metal:0,map:kt}));hn.rotation.y=Math.PI,hn.position.set(0,-.015,-.012),Ie.add(hn),Ie.position.set(.38,1.66,ie-.02),Ie.rotation.z=-.03,ce.add(Ie),this.registerInteractable("shift_log","Shift Log","A stained clipboard listing the previous clerk's nightly checks.",new A(.38,1.66,ie-.05),new A(.38,1.66,ie-.72),new A(.38,1.56,ie),Ie);const le=new fe,Ni=this.mat(10121802,{rough:.78,map:this.grimeMap("wood")}),un=this.mat(7371392,{metal:.55,rough:.45}),Hn=.74,oi=new N(new Dt(.21,.2,.048,16),Ni);oi.position.set(0,Hn,0),le.add(oi);for(const[Y,Rt]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const be=[new A(Y*.12,Hn-.02,Rt*.12),new A(Y*.18,.02,Rt*.18)];le.add(new N(new fs(new ls(be),4,.015,6,!1),un));const je=new N(new Dt(.022,.024,.03,8),this.mat(1579548,{rough:.9}));je.position.set(Y*.18,.015,Rt*.18),le.add(je)}const li=new N(new In(.175,.012,6,16),un);li.rotation.x=Math.PI/2,li.position.set(0,.26,0),le.add(li);const me=document.createElement("canvas");me.width=384,me.height=384;const rt=me.getContext("2d");rt.clearRect(0,0,384,384);const Pn=rt.createLinearGradient(20,80,118,350);Pn.addColorStop(0,"#4c4a3a"),Pn.addColorStop(.6,"#3b3a2d"),Pn.addColorStop(1,"#29281f"),rt.fillStyle=Pn,rt.beginPath(),rt.moveTo(116,76),rt.quadraticCurveTo(58,102,40,194),rt.lineTo(28,336),rt.lineTo(86,332),rt.quadraticCurveTo(92,214,128,138),rt.closePath(),rt.fill(),rt.strokeStyle="rgba(18,16,12,0.45)",rt.lineWidth=7,rt.beginPath(),rt.moveTo(76,122),rt.quadraticCurveTo(56,212,58,318),rt.stroke(),rt.fillStyle="#2b2822",rt.fillRect(28,322,58,22),rt.strokeStyle="rgba(190,180,152,0.22)",rt.lineWidth=2,rt.strokeRect(28,322,58,22);const De=rt.createLinearGradient(110,48,330,290);De.addColorStop(0,"#555240"),De.addColorStop(.5,"#424032"),De.addColorStop(1,"#2d2b22"),rt.fillStyle=De,rt.beginPath(),rt.moveTo(112,74),rt.lineTo(156,48),rt.lineTo(278,50),rt.lineTo(324,82),rt.quadraticCurveTo(334,152,304,246),rt.lineTo(242,258),rt.lineTo(222,244),rt.lineTo(176,260),rt.lineTo(106,242),rt.quadraticCurveTo(102,148,112,74),rt.closePath(),rt.fill(),rt.strokeStyle="rgba(20,18,14,0.42)",rt.lineWidth=4,rt.beginPath(),rt.moveTo(216,112),rt.lineTo(218,246),rt.moveTo(132,92),rt.quadraticCurveTo(144,176,136,246),rt.moveTo(286,94),rt.quadraticCurveTo(282,174,272,246),rt.stroke(),rt.strokeStyle="rgba(218,210,184,0.22)",rt.lineWidth=6,rt.beginPath(),rt.moveTo(138,66),rt.quadraticCurveTo(216,54,294,70),rt.stroke(),rt.fillStyle="#4d473a",rt.beginPath(),rt.moveTo(176,54),rt.lineTo(256,54),rt.lineTo(216,118),rt.closePath(),rt.fill(),rt.fillStyle="#29251f",rt.beginPath(),rt.moveTo(154,44),rt.quadraticCurveTo(216,26,278,46),rt.lineTo(290,86),rt.lineTo(244,116),rt.lineTo(216,86),rt.lineTo(188,116),rt.lineTo(142,84),rt.closePath(),rt.fill(),rt.strokeStyle="rgba(180,170,145,0.24)",rt.lineWidth=2,rt.stroke(),rt.save(),rt.translate(262,146),rt.rotate(-.14),rt.fillStyle="#7d745e",rt.fillRect(-14,-16,26,22),rt.strokeStyle="rgba(38,30,20,0.55)",rt.lineWidth=1.5,rt.strokeRect(-14,-16,26,22),rt.beginPath(),rt.moveTo(-10,-9),rt.lineTo(8,-9),rt.moveTo(-10,-4),rt.lineTo(5,-4),rt.stroke(),rt.restore(),rt.fillStyle="#363429",rt.fillRect(240,150,44,48);for(let Y=0;Y<220;Y++)rt.fillStyle=Y%2===0?"rgba(18,16,12,0.28)":"rgba(110,104,84,0.14)",rt.fillRect(42+Y*67%270,58+Y*41%240,5,3);rt.strokeStyle="rgba(22,20,16,0.55)",rt.lineWidth=2,rt.strokeRect(240,150,44,48);const Qe=new Te(me);Qe.colorSpace=Jt;const fn=new fe,qs=new Ae(.72,.62,12,12),Rr=qs.attributes.position;for(let Y=0;Y<Rr.count;Y++){const Rt=Rr.getX(Y),be=Rr.getY(Y);let je=be,pn=0;if(be>.06){const Kr=(be-.06)/.25;je=.06+Math.sin(Kr*.92)*.14,pn=-Math.pow(Kr,1.25)*.22}else pn=Math.sin(Rt*9)*.016+(.06-be)*.04;Rr.setXYZ(Y,Rt,je,pn)}qs.computeVertexNormals();const bl=new N(qs,new Ue({color:11709850,map:Qe,transparent:!0,alphaTest:.35,roughness:.96,side:Dn}));bl.rotation.y=Math.PI,bl.position.set(.05,Hn-.06,-.215),fn.add(bl);const Cr=this.mat(2630685,{rough:.96,map:this.grimeMap("wall")}),wh=this.mat(4933688,{rough:.95,map:this.grimeMap("wall")}),Pr=new N(new In(.115,.026,7,14,Math.PI*1.15),Cr);Pr.rotation.x=Math.PI/2-.22,Pr.rotation.z=-.08,Pr.position.set(.02,Hn+.042,-.04),fn.add(Pr);const Lr=new N(new Dt(.048,.056,.34,8),wh);Lr.rotation.z=Math.PI/2,Lr.scale.set(1,1,.58),Lr.position.set(.03,Hn+.028,-.1),fn.add(Lr);const Eh=this.box(.065,.018,.095,Cr,-.055,Hn+.034,-.135,!1);Eh.rotation.set(.32,.28,.14),fn.add(Eh);const Ah=this.box(.065,.018,.095,Cr,.11,Hn+.034,-.135,!1);Ah.rotation.set(.32,-.28,-.14),fn.add(Ah);const kr=new N(new Dt(.042,.034,.34,8),wh);kr.scale.set(1,1,.52),kr.position.set(.245,Hn-.15,-.175),kr.rotation.z=.14,fn.add(kr);const Ir=new N(new Dt(.036,.036,.036,8),Cr);Ir.scale.set(1,1,.55),Ir.position.set(.268,Hn-.325,-.172),Ir.rotation.z=.14,fn.add(Ir);const Rh=new Ne(13812898,.95,2.6,1.38);Rh.position.set(.16,1.02,-.82),le.add(Rh),le.add(fn),le.position.set(.44,0,ie-.3),le.rotation.y=-.1,this.stoolGroup=le,ce.add(le),this.registerInteractable("jacket","Clerk's Jacket on Stool","A worn work jacket left draped over the shop stool. Something is tucked in the pocket.",new A(.44,.82,ie-.36),new A(.42,1.18,ie-1.16),new A(.44,.62,ie-.3),le);const Tl=this.mat(4607314,{metal:.55,rough:.52});ce.add(this.box(.028,.34,.028,Tl,.24,2.84,ie-.025,!1)),ce.add(this.box(.78,.026,.026,Tl,.62,2.66,ie-.025,!1)),ce.add(this.box(.026,1.34,.026,Tl,1,1.99,ie-.025,!1)),ce.add(this.box(.08,.12,.035,n,1,1.32,ie-.025,!1)),ce.add(this.box(.022,.038,.025,this.mat(13156264,{rough:.7}),1,1.32,ie-.048,!1));const Xs=2.12,Ys=.6;ce.add(this.box(.62,.03,.24,n,Ys,Xs,ie-.13,!1));for(const Y of[-.24,.24])ce.add(this.box(.03,.18,.2,n,Ys+Y,Xs-.09,ie-.11,!1));ce.add(this.box(.24,.13,.18,this.mat(8151620,{rough:.9,map:this.grimeMap("wood")}),Ys+.18,Xs+.08,ie-.13,!1)),ce.add(this.box(.18,.1,.16,this.mat(9335376,{rough:.9,map:this.grimeMap("wood")}),Ys+.16,Xs+.19,ie-.13,!1));const Ch=new N(new Dt(.042,.046,.14,10),this.mat(3818038,{metal:.35,rough:.78,map:this.grimeMap("rust")}));Ch.position.set(Ys-.12,Xs+.085,ie-.13),ce.add(Ch);const Ph=new N(new Dt(.032,.026,.08,8),this.mat(5130302,{rough:.9,map:this.grimeMap("wall")}));Ph.position.set(Ys-.26,Xs+.055,ie-.12),ce.add(Ph);const Dr=document.createElement("canvas");Dr.width=128,Dr.height=160;const On=Dr.getContext("2d");On.fillStyle="#9c9178",On.fillRect(0,0,128,160),On.fillStyle="#6e2620",On.fillRect(8,10,112,26),On.fillStyle="#e0d6be",On.font="bold 12px monospace",On.fillText("NIGHT SHIFT",22,27),On.fillStyle="#2b241c",On.font="bold 10px monospace",On.fillText("1. LOCK BACK DOOR",10,56),On.fillText("2. LOG EVERY ROLL",10,76),On.fillText("3. NO REFUNDS",10,96),On.fillText("4. DROP CASH",10,116),On.fillStyle="rgba(55,40,24,0.28)",On.fillRect(0,132,128,28);const wl=new Te(Dr);wl.magFilter=se,wl.colorSpace=Jt;const Nr=new N(new Ae(.32,.4),this.mat(10129528,{rough:.95,map:wl}));Nr.rotation.y=Math.PI,Nr.rotation.z=.035,Nr.position.set(.76,1.56,ie-.015),ce.add(Nr),ce.visible=!1,this.backWallGroup=ce,this.scene.add(ce);const Wt=new fe;Wt.name="side-walls-group";const Me=-3.02,Be=3.02,Ks=this.mat(4870742,{metal:.56,rough:.5}),Lh=this.mat(4864554,{rough:.9,map:this.grimeMap("wood")});Wt.add(this.box(.04,.05,5.6,e,Me+.01,1.18,1.1,!1)),Wt.add(this.box(.05,.14,5.6,e,Me+.01,.07,1.1,!1)),Wt.add(this.box(.16,.12,5.6,a,Me+.06,2.98,1.1,!1)),Wt.add(this.box(.03,.03,5.4,Ks,Me+.03,2.74,1.1,!1));const kh=new Ne(15652008,13,7.5,1.1);kh.position.set(-1.75,2.38,1.36),Wt.add(kh),Wt.add(this.box(.62,.05,2.04,Lh,Me+.32,.88,1.36,!1)),Wt.add(this.box(.58,.04,2,n,Me+.31,.84,1.36,!1));for(const Y of[.42,2.3])Wt.add(this.box(.05,.84,.05,n,Me+.08,.42,Y,!1)),Wt.add(this.box(.05,.84,.05,n,Me+.56,.42,Y,!1));Wt.add(this.box(.54,.035,1.92,this.mat(3813928,{rough:.92,map:this.grimeMap("wood")}),Me+.31,.24,1.36,!1));const Ih=new Ne(12363908,2.5,3.8,1.4);Ih.position.set(-1.58,.56,1.38),Wt.add(Ih);const Ur=document.createElement("canvas");Ur.width=128,Ur.height=96;const jn=Ur.getContext("2d");jn.fillStyle="#46392a",jn.fillRect(0,0,128,96),jn.fillStyle="#5c513e",jn.fillRect(0,10,128,10),jn.fillStyle="#8a8068",jn.fillRect(18,34,92,40),jn.fillStyle="#221b13",jn.font="bold 12px monospace",jn.fillText("TICKET",36,51),jn.fillText("ROLLS #4",28,66);for(let Y=0;Y<160;Y++)jn.fillStyle="rgba(18,14,10,0.28)",jn.fillRect(Y*29%124,Y*43%92,6,3);const Dh=new Te(Ur);Dh.colorSpace=Jt;const Nh=this.mat(7629144,{rough:.96,map:Dh});Wt.add(this.box(.32,.22,.38,Nh,Me+.32,.37,1.06,!1)),Wt.add(this.box(.28,.16,.32,Nh,Me+.3,.56,1.08,!1)),Wt.add(this.box(.28,.18,.3,this.mat(3554360,{metal:.35,rough:.8,map:this.grimeMap("rust")}),Me+.32,.35,1.46,!1));const Uh=new N(new ee(.13,.22,.13),this.mat(3686982,{rough:.82,map:this.grimeMap("wall")}));Uh.position.set(Me+.38,.37,1.72),Wt.add(Uh);const Oh=new N(new Dt(.023,.026,.036,8),this.mat(4859938,{rough:.78}));Oh.position.set(Me+.38,.5,1.72),Wt.add(Oh);const Fh=new N(new Dt(.145,.115,.24,12),this.mat(4735796,{rough:.88,map:this.grimeMap("wall")}));Fh.position.set(Me+.36,.38,1.94),Wt.add(Fh);const Bh=new N(new Dt(.055,.08,.12,8),this.mat(4867644,{rough:.96}));Bh.position.set(Me+.36,.48,1.94),Wt.add(Bh);const El=new N(new Dt(.012,.012,.36,8),this.mat(5390379,{rough:.92}));El.position.set(Me+.36,.62,1.96),El.rotation.set(-.24,0,.1),Wt.add(El);const Al=new N(new In(.085,.014,7,14),this.mat(2040099,{rough:.88}));Al.rotation.x=Math.PI/2,Al.position.set(Me+.38,.275,1.54),Wt.add(Al),Wt.add(this.box(.22,.16,.36,this.mat(7219748,{metal:.35,rough:.68,map:this.grimeMap("rust")}),Me+.3,.99,.96,!1)),Wt.add(this.box(.03,.04,.14,n,Me+.3,1.09,.96,!1)),Wt.add(this.box(.16,.022,.14,this.mat(3946032,{rough:.96,map:this.grimeMap("wall")}),Me+.4,.916,1.22,!1)),Wt.add(this.box(.22,.04,.28,this.mat(4866614,{rough:.92}),Me+.32,.925,1.98,!1)),Wt.add(this.box(.18,.025,.22,this.mat(8155742,{rough:.94}),Me+.34,.958,1.98,!1));const Gh=new N(new Dt(.15,.12,.34,10,1,!0),new Ue({color:3159352,roughness:.85,side:Dn}));Gh.position.set(Me+.34,.43,.92),Wt.add(Gh);const Yn=new fe,z0=this.mat(5397086,{metal:.55,rough:.6,map:this.grimeMap("rust")}),H0=this.mat(6186602,{metal:.55,rough:.56,map:this.grimeMap("rust")});Yn.add(this.box(.42,.44,.46,z0,0,0,0,!1)),Yn.add(this.box(.03,.38,.4,H0,.215,0,0,!1)),Yn.add(this.box(.03,.024,.2,this.mat(658446),.23,.13,0,!1));const Rl=new N(new Ae(.34,.095),new mn({map:this.safeLedTex}));Rl.rotation.y=Math.PI/2,Rl.position.set(.232,-.125,0),Yn.add(Rl);for(const[Y,Rt]of[[.16,-.17],[.16,.17],[-.16,-.17],[-.16,.17]]){const be=new N(new Dt(.016,.016,.022,6),this.mat(9080982,{metal:.8}));be.rotation.z=Math.PI/2,be.position.set(.232,Y,Rt),Yn.add(be)}const Or=document.createElement("canvas");Or.width=96,Or.height=128;const ti=Or.getContext("2d");ti.fillStyle="#1c2024",ti.fillRect(0,0,96,128),ti.fillStyle="#14261c",ti.fillRect(10,8,76,18),ti.fillStyle="#ff4433",ti.fillRect(76,13,6,6);const V0=["1","2","3","4","5","6","7","8","9","*","0","#"];ti.font="bold 14px monospace",ti.textAlign="center";for(let Y=0;Y<12;Y++){const Rt=Y%3,be=Math.floor(Y/3),je=12+Rt*26,pn=34+be*22;ti.fillStyle="#485056",ti.fillRect(je,pn,20,17),ti.fillStyle="#d8e0e4",ti.fillText(V0[Y],je+10,pn+13)}const Cl=new Te(Or);Cl.magFilter=se,Cl.colorSpace=Jt,Yn.add(this.box(.032,.19,.15,n,.235,.03,-.09,!1));const Pl=new N(new Ae(.13,.17),this.mat(16777215,{rough:.65,map:Cl,emissive:1448476,emissiveIntensity:.25}));Pl.rotation.y=Math.PI/2,Pl.position.set(.253,.03,-.09),Yn.add(Pl),this.safeKeypadLedMat=new Ue({color:16726831,emissive:14690332,emissiveIntensity:1.6});const zh=new N(new Je(.009,8,6),this.safeKeypadLedMat);zh.position.set(.256,.095,-.135),Yn.add(zh),Yn.add(this.box(.038,.12,.034,s,.24,.01,.12,!1)),Yn.add(this.box(.032,.028,.085,s,.255,.055,.095,!1)),Yn.position.set(Me+.3,1.125,1.54),Wt.add(Yn),this.registerInteractable("safe","Drop Safe & Keypad","A heavy steel drop safe bolted to the workbench. The 12-key pad blinks red.",new A(Me+.56,1.15,1.54),new A(Me+1.38,1.24,1.54),new A(Me+.32,1,1.54),Yn);const ei=new fe,W0=this.mat(5398106,{metal:.42,rough:.64,map:this.grimeMap("rust")}),q0=this.mat(2633006,{metal:.45,rough:.72});ei.add(this.box(.14,.6,.44,W0,0,0,0,!1)),ei.add(this.box(.04,.48,.32,q0,.06,0,0,!1));const Fr=document.createElement("canvas");Fr.width=96,Fr.height=160;const ci=Fr.getContext("2d");ci.fillStyle="#343a38",ci.fillRect(0,0,96,160),ci.strokeStyle="#1c201e",ci.lineWidth=6,ci.strokeRect(3,3,90,154),ci.fillStyle="#8a826c",ci.fillRect(14,24,68,104),ci.fillStyle="#221c16",ci.font="bold 9px monospace",ci.fillText("CIRCUITS",22,40);for(let Y=52;Y<120;Y+=11)ci.fillRect(20,Y,56,2);const Hh=new Te(Fr);Hh.colorSpace=Jt;const Vh=this.box(.022,.54,.28,this.mat(7370354,{metal:.35,rough:.72,map:Hh}),.12,0,.3,!1);Vh.rotation.y=.52,ei.add(Vh);const Ga=document.createElement("canvas");Ga.width=128,Ga.height=48;const di=Ga.getContext("2d");di.fillStyle="#c89b2a",di.fillRect(0,0,128,48),di.fillStyle="#141414",di.fillRect(4,4,120,40),di.fillStyle="#987c2c",di.fillRect(8,8,112,32),di.fillStyle="#161412",di.font="bold 12px monospace",di.fillText("MAIN BREAKER",18,22),di.font="bold 10px monospace",di.fillText("240V - POWER CUT",14,36);const Br=new Te(Ga);Br.magFilter=se,Br.colorSpace=Jt,this.breakerSignCanvas=Ga,this.breakerSignTex=Br;const Ll=new N(new Ae(.3,.115),this.mat(9866872,{rough:.92,map:Br}));Ll.rotation.y=Math.PI/2,Ll.position.set(.082,.17,0),ei.add(Ll);for(let Y=0;Y<6;Y++){const Rt=.04-Y*.044;ei.add(this.box(.03,.026,.072,this.mat(1579548,{rough:.8}),.085,Rt,-.052,!1)),ei.add(this.box(.03,.026,.072,this.mat(1579548,{rough:.8}),.085,Rt,.052,!1))}this.breakerLedMat=new Ue({color:14694444,emissive:13116440,emissiveIntensity:1.7});const Wh=new N(new Je(.017,8,6),this.breakerLedMat);Wh.position.set(.085,.23,-.12),ei.add(Wh);const za=new fe;za.position.set(.03,.04,-.22),za.rotation.x=.58;const X0=this.box(.05,.07,.04,n,.01,0,0,!1),Y0=this.box(.026,.18,.026,s,.02,-.09,-.01,!1),kl=new N(new Dt(.022,.022,.09,8),this.mat(9316898,{rough:.7}));kl.rotation.z=Math.PI/2,kl.position.set(.035,-.17,-.01),za.add(X0,Y0,kl),this.breakerLever=za,ei.add(za);for(const Y of[-.12,0,.12])ei.add(this.box(.03,.92,.03,Ks,-.01,.72,Y,!1));ei.position.set(Me+.07,1.96,1.44),Wt.add(ei),this.registerInteractable("breaker","Breaker Box","A heavy 240V breaker cabinet bolted to the left wall. The main throw handle is pulled down.",new A(Me+.18,1.96,1.44),new A(Me+1.12,1.92,1.44),new A(Me+.08,1.8,1.44),ei);const Il=r(.42,.22);Il.rotation.y=Math.PI/2,Il.position.set(Me+.03,2.38,.68),Wt.add(Il),Wt.add(this.box(.06,.14,.14,n,Me+.04,2.74,1.88,!1)),Wt.add(this.box(.026,.85,.026,Ks,Me+.03,2.3,1.88,!1));const Vn=new fe,qh=this.mat(9183771,{metal:.28,rough:.56,map:this.grimeMap("rust")}),Gr=this.mat(7896706,{metal:.65,rough:.44}),K0=this.mat(10126408,{metal:.62,rough:.42}),Xh=this.mat(3159096,{metal:.52,rough:.48}),$0=new N(new Dt(.07,.07,.44,16),qh);Vn.add($0);const Yh=new N(new Je(.07,12,8,0,Math.PI*2,0,Math.PI/2),qh);Yh.position.y=.22,Vn.add(Yh);const zr=document.createElement("canvas");zr.width=128,zr.height=160;const An=zr.getContext("2d");An.fillStyle="#9c937c",An.fillRect(0,0,128,160),An.strokeStyle="#1a1714",An.lineWidth=4,An.strokeRect(4,4,120,152),An.fillStyle="#1b1815",An.fillRect(8,10,112,34),An.fillStyle="#c8be9e",An.font="bold 20px monospace",An.fillText("FIRE",36,34),An.fillStyle="#6e221a",An.fillRect(14,52,100,22),An.fillStyle="#d0c6aa",An.font="bold 14px monospace",An.fillText("CLASS ABC",24,68),An.fillStyle="#241e18";for(let Y=88;Y<144;Y+=11)An.fillRect(16,Y,96,4);const Kh=new Te(zr);Kh.colorSpace=Jt;const $h=new N(new Dt(.0725,.0725,.22,12,1,!0,Math.PI*.2,Math.PI*.6),this.mat(9998462,{rough:.84,map:Kh}));$h.position.y=.01,Vn.add($h),Vn.add(this.box(.03,.42,.07,Gr,-.082,0,0,!1));for(const Y of[.12,-.12]){const Rt=new N(new Dt(.076,.076,.026,16,1,!0),Gr);Rt.position.y=Y,Vn.add(Rt),Vn.add(this.box(.04,.03,.155,Gr,-.055,Y,0,!1))}const Zh=new N(new Dt(.022,.028,.082,10),K0);Zh.position.y=.3,Vn.add(Zh);const Jh=this.box(.022,.018,.145,Xh,.012,.365,.062,!1);Jh.rotation.x=-.26;const Z0=this.box(.022,.016,.132,Xh,.012,.32,.058,!1);Vn.add(Jh,Z0);const Dl=new N(new In(.016,.004,6,12),Gr);Dl.rotation.y=Math.PI/2,Dl.position.set(.028,.342,.025),Vn.add(Dl);const Nl=new N(new Dt(.02,.02,.014,10),this.mat(14209208,{rough:.45}));Nl.rotation.z=Math.PI/2,Nl.position.set(.036,.305,0),Vn.add(Nl);const J0=[new A(.02,.31,-.022),new A(.05,.25,-.105),new A(.055,.04,-.125),new A(.05,-.14,-.102)],Qh=this.mat(2895925,{rough:.78});Vn.add(new N(new fs(new ls(J0),16,.015,8,!1),Qh));const jh=new N(new Is(.034,.092,10),Qh);jh.position.set(.05,-.185,-.102),Vn.add(jh),Vn.position.set(Me+.11,1.62,1.96),Wt.add(Vn),Wt.add(this.box(.04,.05,5.6,e,Be-.01,1.18,1.1,!1)),Wt.add(this.box(.05,.14,5.6,e,Be-.01,.07,1.1,!1)),Wt.add(this.box(.16,.12,5.6,a,Be-.06,2.98,1.1,!1)),Wt.add(this.box(.03,.03,5.4,Ks,Be-.03,2.74,1.1,!1));const tu=new Ne(12108476,8,7.2,1.15);tu.position.set(1.75,2.22,1.36),Wt.add(tu),Wt.add(this.box(.62,.05,2.04,Lh,Be-.32,.88,1.36,!1)),Wt.add(this.box(.58,.04,2,n,Be-.31,.84,1.36,!1));for(const Y of[.42,2.3])Wt.add(this.box(.05,.84,.05,n,Be-.08,.42,Y,!1)),Wt.add(this.box(.05,.84,.05,n,Be-.56,.42,Y,!1));const Hr=document.createElement("canvas");Hr.width=128,Hr.height=96;const Ui=Hr.getContext("2d");Ui.fillStyle="#544430",Ui.fillRect(0,0,128,96),Ui.fillStyle="#2e2418",Ui.fillRect(0,38,128,10),Ui.fillStyle="#8a806a",Ui.fillRect(14,14,62,18),Ui.fillStyle="#1c1610",Ui.font="bold 9px monospace",Ui.fillText("ROLLS 40MM",18,26);const $s=new Te(Hr);$s.colorSpace=Jt,Wt.add(this.box(.24,.11,.22,this.mat(8155744,{rough:.94,map:$s}),Be-.32,.96,.94,!1)),Wt.add(this.box(.22,.022,.28,this.mat(3812898,{rough:.94,map:this.grimeMap("wood")}),Be-.34,.916,1.92,!1)),Wt.add(this.box(.32,.24,.34,this.mat(6575166,{rough:.94,map:$s}),Be-.3,.12,1.06,!1));const bn=new fe,eu=this.mat(4604732,{rough:.9,metal:.05,map:this.grimeMap("wall")}),Ul=this.mat(2106146,{rough:.88,metal:.12}),Ol=this.mat(2961454,{rough:.82,metal:.1});bn.add(this.box(.46,.12,.42,eu,0,.064,0,!1)),bn.add(this.box(.44,.02,.4,Ul,0,.01,0,!1)),bn.add(this.box(.44,.26,.28,eu,0,.245,-.05,!1)),bn.add(this.box(.32,.2,.04,Ol,-.05,.245,.084,!1));const Vr=document.createElement("canvas");Vr.width=128,Vr.height=96;const Oi=Vr.getContext("2d");Oi.fillStyle="#06140c",Oi.fillRect(0,0,128,96),Oi.fillStyle="#46be68",Oi.font="bold 12px monospace",Oi.fillText("LOTTO TERM #04",10,22),Oi.fillText("ROLL: STANDBY",10,44),Oi.fillText("SW: [0] [0] [0]",10,66),Oi.fillStyle="#226236",Oi.fillText("READY_",10,84);const Wr=new Te(Vr);Wr.magFilter=se,Wr.colorSpace=Jt,this.termScreenMat=new Ue({map:Wr,emissive:3057748,emissiveMap:Wr,emissiveIntensity:.68,roughness:.4});const nu=new N(new Ae(.26,.16),this.termScreenMat);nu.position.set(-.05,.245,.106),bn.add(nu),bn.add(this.box(.082,.2,.042,Ul,.16,.245,.08,!1));for(let Y=0;Y<3;Y++){bn.add(this.box(.03,.042,.02,Ol,.16,.3-Y*.058,.1,!1));const Rt=this.box(.015,.024,.032,this.mat(10106414,{rough:.64}),.16,.3-Y*.058,.116,!1);Rt.rotation.x=.42,this.termSwitchMeshes.push(Rt),bn.add(Rt)}const iu=this.box(.42,.038,.15,Ol,0,.12,.14,!1);iu.rotation.x=.32,bn.add(iu);for(let Y=0;Y<3;Y++)for(let Rt=0;Rt<5;Rt++){const be=Rt===4&&Y===2?3562554:5525576,je=this.box(.04,.016,.026,this.mat(be,{rough:.82}),-.12+Rt*.06,.148-Y*.012,.11+Y*.036,!1);je.rotation.x=.32,bn.add(je)}bn.add(this.box(.2,.055,.13,Ul,-.05,.4,-.07,!1));const Fl=new N(new Dt(.032,.032,.13,10),this.mat(8287844,{rough:.92}));Fl.rotation.z=Math.PI/2,Fl.position.set(-.05,.42,-.07),bn.add(Fl);const su=this.box(.12,.058,.005,this.mat(8945774,{rough:.94}),-.05,.448,-.03,!1);su.rotation.x=.35,bn.add(su);const au=new Ne(14995622,13.8,7.5,1.08);au.position.set(Be-1.15,1.92,1.22),Wt.add(au),bn.position.set(Be-.34,.905,1.56),bn.rotation.y=-Math.PI/2,bn.scale.setScalar(.94),Wt.add(bn),this.registerInteractable("terminal","Lottery Terminal","An old countertop lottery terminal with three toggle switches beside the screen.",new A(Be-.44,1.14,1.56),new A(Be-1.26,1.24,1.56),new A(Be-.34,1,1.56),bn);const Fn=new fe,Ha=this.mat(6045226,{rough:.9,map:this.grimeMap("wood")});Fn.add(this.box(.04,.62,.68,Ha,.14,0,0,!1)),Fn.add(this.box(.28,.032,.68,Ha,0,-.16,0,!1)),Fn.add(this.box(.28,.032,.68,Ha,0,.18,0,!1)),Fn.add(this.box(.28,.62,.035,Ha,0,0,-.34,!1)),Fn.add(this.box(.28,.62,.035,Ha,0,0,.34,!1)),Fn.add(this.box(.18,.14,.24,this.mat(6574138,{rough:.94,map:$s}),.02,.265,-.18,!1)),Fn.add(this.box(.16,.11,.22,this.mat(4602410,{rough:.92,map:this.grimeMap("wood")}),.02,.25,.12,!1)),Fn.add(this.box(.14,.06,.16,this.mat(5648934,{rough:.9,map:this.grimeMap("wall")}),.02,.335,.12,!1)),Fn.add(this.box(.18,.16,.2,this.mat(6048310,{rough:.94,map:$s}),.02,-.065,-.2,!1)),Fn.add(this.box(.14,.24,.06,this.mat(3818042,{rough:.92,map:this.grimeMap("wall")}),.05,-.025,.04,!1)),Fn.add(this.box(.14,.22,.06,this.mat(5387302,{rough:.92,map:this.grimeMap("wall")}),.05,-.035,.11,!1)),Fn.add(this.box(.14,.23,.06,this.mat(4603442,{rough:.92,map:this.grimeMap("wall")}),.05,-.03,.18,!1)),Fn.add(this.box(.16,.12,.1,this.mat(6574138,{rough:.94,map:$s}),.02,-.085,.27,!1)),Fn.position.set(Be-.18,1.56,.9),Wt.add(Fn);const ws=this.makeOldTicketMesh("shelf","#8a7e64");this.oldTicketMeshes.shelf=ws.children[0],ws.position.set(Be-.22,1.495,.98),ws.rotation.order="YXZ",ws.rotation.y=-Math.PI/2,ws.rotation.x=1.24,Wt.add(ws),this.registerInteractable("ticket_shelf","Old Ticket (Shelf)","An old half-scratched ticket propped on the wooden shelf.",new A(Be-.22,1.5,.98),new A(Be-.92,1.5,.98),new A(Be-.2,1.39,.98),ws);const yi=new fe,Va=this.mat(5388836,{rough:.88,map:this.grimeMap("wood")}),qr=document.createElement("canvas");qr.width=256,qr.height=176;const nn=qr.getContext("2d");nn.fillStyle="#483e32",nn.fillRect(0,0,256,176);let Bl=91;const Zs=()=>(Bl=Bl*1664525+1013904223>>>0,Bl/4294967296);for(let Y=0;Y<1200;Y++)nn.fillStyle=Zs()>.5?"rgba(38,26,14,0.28)":"rgba(140,112,74,0.20)",nn.fillRect(Zs()*256,Zs()*176,2+Zs()*4,2+Zs()*3);nn.fillStyle="#867b64",nn.fillRect(70,10,116,20),nn.fillStyle="#261d14",nn.font="bold 11px monospace",nn.fillText("BOOTH RECEIPTS",80,24);for(const[Y,Rt,be,je]of[[18,42,54,86],[184,38,52,92],[26,134,62,28]]){nn.fillStyle="#8a806c",nn.fillRect(Y,Rt,be,je),nn.fillStyle="#342b20";for(let pn=Rt+10;pn<Rt+je-8;pn+=8)nn.fillRect(Y+6,pn,be-14-Math.floor(Zs()*12),2);nn.fillStyle="#7c221a",nn.beginPath(),nn.arc(Y+be/2,Rt+5,3.5,0,Math.PI*2),nn.fill()}nn.strokeStyle="rgba(32,22,12,0.60)",nn.setLineDash([4,4]),nn.strokeRect(92,46,72,96),nn.setLineDash([]);const Gl=new Te(qr);Gl.magFilter=se,Gl.colorSpace=Jt,yi.add(this.box(.03,.52,.68,Va,0,0,0,!1)),yi.add(this.box(.05,.038,.72,Va,-.01,.27,0,!1)),yi.add(this.box(.05,.038,.72,Va,-.01,-.27,0,!1)),yi.add(this.box(.05,.58,.038,Va,-.01,0,-.34,!1)),yi.add(this.box(.05,.58,.038,Va,-.01,0,.34,!1));const zl=new N(new Ae(.64,.48),this.mat(8418916,{rough:.96,map:Gl}));zl.rotation.y=-Math.PI/2,zl.position.set(-.018,0,0),yi.add(zl);const Xr=document.createElement("canvas");Xr.width=96,Xr.height=128;const Kn=Xr.getContext("2d");Kn.fillStyle="#c2b698",Kn.fillRect(0,0,96,128),Kn.fillStyle="#4c3e2b",Kn.font="bold 9px monospace",Kn.fillText("EXIT 44 · #2",14,18),Kn.fillStyle="#3a2d1e",Kn.font="bold 11px monospace",Kn.fillText("1",16,48),this.drawMarkOnCanvas(Kn,"window",54,44,11),Kn.fillText("2",16,79),this.drawMarkOnCanvas(Kn,"shelf",54,75,11),Kn.fillText("3",16,110),this.drawMarkOnCanvas(Kn,"door",54,106,11);const Hl=new Te(Xr);Hl.magFilter=se,Hl.colorSpace=Jt;const Wa=new N(new Ae(.2,.26),this.mat(12760728,{rough:.92,map:Hl}));Wa.rotation.y=-Math.PI/2,Wa.position.set(-.024,-.01,0),Wa.visible=!1,this.pinnedReceiptMesh=Wa,yi.add(Wa),yi.position.set(Be-.03,1.94,1.64),Wt.add(yi),this.registerInteractable("receipt_board","Receipt Board","A corkboard crowded with yellowed receipts. An empty pinned space sits in the middle.",new A(Be-.14,1.94,1.64),new A(Be-1.06,1.92,1.64),new A(Be-.04,1.8,1.64),yi);const is=new fe,Q0=new ls([new A(0,0,0),new A(-.18,.1,0),new A(-.32,.04,0),new A(-.34,-.08,0)]);is.add(new N(new fs(Q0,10,.015,6,!1),Ks)),is.add(this.box(.04,.1,.1,n,0,0,0,!1));const ru=new N(new Is(.16,.11,12,1,!0),new Ue({color:2506802,metalness:.35,roughness:.45,side:Dn}));ru.position.set(-.34,-.14,0),is.add(ru),this.rightWallBulbMat=new Ue({color:328964,emissive:16765562,emissiveIntensity:0,roughness:1,metalness:0});const ou=new N(new Je(.046,8,6),this.rightWallBulbMat);ou.position.set(-.34,-.17,0),is.add(ou),this.rightWallSpot=new Ne(16765572,0,6.2,1.15),this.rightWallSpot.position.set(-.34,-.24,0),is.add(this.rightWallSpot),is.add(this.box(.026,.56,.026,Ks,-.01,.3,0,!1)),is.position.set(Be-.02,2.48,1.64),Wt.add(is);const Vl=r(.42,.22);Vl.rotation.y=-Math.PI/2,Vl.position.set(Be-.03,2.4,.94),Wt.add(Vl);const Js=new fe,Yr=this.mat(2369064,{metal:.2,rough:.55});Js.add(this.box(.08,.24,.16,Yr,0,0,0,!1)),Js.add(this.box(.045,.26,.048,Yr,-.055,.01,0,!1)),Js.add(this.box(.06,.05,.055,Yr,-.045,.11,0,!1)),Js.add(this.box(.06,.05,.055,Yr,-.045,-.09,0,!1)),Js.position.set(Be-.05,1.44,2.85),Wt.add(Js),Wt.visible=!1,this.sideWallsGroup=Wt,this.scene.add(Wt)}syncState(){this.ticketTex.needsUpdate=!0}bindPointer(){}onStationPropSafe(){}placeCoin(t){this.coin.position.set(t.x,t.y+.045,t.z),this.coin.rotation.x=-.55,this.coin.rotation.z+=.15,this.coin.visible=!0,this.coinVisible=!0}hit(t,e=!1){const n=this.canvas.getBoundingClientRect();this.pointer.x=(t.clientX-n.left)/n.width*2-1,this.pointer.y=-((t.clientY-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const s=this.raycaster.intersectObjects(this.scene.children,!0);let a=null;for(const r of s){const o=r.object.name;if(o==="ticket"&&r.uv){const l=this.hooks.ticketSize();return{kind:"ticket",point:r.point.clone(),cx:r.uv.x*l.w,cy:(1-r.uv.y)*l.h}}if(!e&&(o==="safe"||o==="shelf"||o==="intercom")){let l=r.object.userData.relicId,c=r.object.parent;for(;!l&&c;)l=c.userData.relicId,c=c.parent;if(o==="shelf"&&!l){a??(a={kind:o,point:r.point.clone(),cx:0,cy:0});continue}return{kind:o,point:r.point.clone(),cx:0,cy:0,relicId:l}}}return a}projectTicketPoint(t,e){const n=this.hooks.ticketSize(),s=t/n.w,a=1-e/n.h,r=new A((s-.5)*1.28,(a-.5)*1.48,0),l=this.ticketMesh.localToWorld(r).project(this.camera),c=this.canvas.getBoundingClientRect();return{x:c.left+(l.x*.5+.5)*c.width,y:c.top+(-l.y*.5+.5)*c.height}}spawnShaving(t,e,n){if(this.shavings.length>140)return;const s=Math.random()<.35,a=new N(this.shavingGeo,new mn({color:s?16769162:15923195,side:Dn})),r=1.7+Math.random()*.8;a.scale.setScalar(r),a.position.set(t,e,n),a.rotation.set(Math.random(),Math.random(),Math.random()),this.scene.add(a),this.shavings.push({mesh:a,vx:(Math.random()-.5)*.7,vy:.12+Math.random()*.18,vz:(Math.random()-.5)*.55,life:1.4+Math.random()*.6,spin:(Math.random()-.5)*8})}resize(){const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),e=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.renderer.setSize(t,e,!1),this.camera.aspect=t/e;const n=e>t*1.15;this.camera.fov=n?72:46,this.camera.updateProjectionMatrix();const s=Math.max(160,Math.round(t*this.lowScale)),a=Math.max(160,Math.round(e*this.lowScale));this.rt.setSize(s,a),this.postMat.uniforms.uRes.value.set(s,a),this.standing?this.updateStandingTarget(!0):this.counterCam?this.applyCounterCamera():this.cinematic?this.applyTitleCamera():this.setStation(this.station)}frame(){var f,v;const t=Math.min(.05,this.clock.getDelta()),e=this.clock.elapsedTime;this.camPos.lerp(this.targetPos,1-Math.pow(.001,t)),this.camLook.lerp(this.targetLook,1-Math.pow(.001,t)),this.camera.position.copy(this.camPos),this.cinematic&&(this.camera.position.x+=Math.sin(e*.22)*.07,this.camera.position.y+=Math.sin(e*.31)*.03),this.punch>0&&(this.punch=Math.max(0,this.punch-t*2.2),this.camera.position.z-=Math.sin(this.punch*Math.PI)*.08,this.camera.position.y+=Math.sin(this.punch*Math.PI*2)*.015),this.camera.lookAt(this.camLook);const n=.78+.22*Math.sin(e*17)*Math.sin(e*3.1),s=Math.sin(e*.7)>.96?.35:1,a=this.counterCam||this.standing;this.fluoro.intensity=(a?7:16)*n*s,a?this.fluoro.color.setHex(15266e3):this.fluoro.color.setHex(13172696);const r=this.fluoroTube.material;r.emissiveIntensity=1.6+n*1.4*s,Math.sin(e*11)>.2?r.emissive.setHex(14081144):r.emissive.setHex(12108890);for(let _=0;_<this.rainPos.length;_+=6)this.rainPos[_+1]-=t*(.55+_%5*.08),this.rainPos[_+4]-=t*(.55+_%5*.08),this.rainPos[_+1]<.4&&(this.rainPos[_+1]=2.6,this.rainPos[_+4]=2.6-.18);this.rain.geometry.getAttribute("position").needsUpdate=!0;const o=e%11/11,l=o>.62&&o<.92,c=l?(o-.62)/.3:0,d=-5+c*10;this.headMesh.position.x=d,this.headL.position.x=d,this.headR.position.x=d;const h=l?Math.sin(c*Math.PI)*28:0;this.headL.intensity=h,this.headR.intensity=h*.85,this.intercomSpeaking?this.speakPulse=1:this.speakPulse>0&&(this.speakPulse=Math.max(0,this.speakPulse-t*.7));const u=this.intercomLamp.material;if(u.emissiveIntensity=this.standing?0:this.speakPulse*1.4,this.intercomGroup.position.x=-1.22+(this.speakPulse>0?Math.sin(e*40)*.006*this.speakPulse:0),this.introTicketGroup&&this.introTicketGroup.visible){this.introTicketSlide=Math.min(1,this.introTicketSlide+t*1.5);const _=1-Math.pow(1-this.introTicketSlide,3),p=-1.42+_*.56,m=_<.45?1.425:1.425-(_-.45)/.55*.032,x=_<.45?.04:.04*(1-(_-.45)/.55);this.introTicketGroup.position.set(0,m,p),this.introTicketGroup.rotation.set(x,-.035*_,0)}if(this.routeMan&&this.routeMan.visible){const _=this.collectorLean&&!this.standing&&this.endingMode==="none"?1:0;this.collectorLeanAmt+=(_-this.collectorLeanAmt)*Math.min(1,t*6.5),this.flinchAmt>0&&(this.flinchAmt=Math.max(0,this.flinchAmt-t*.55)),this.mockAmt>0&&(this.mockAmt=Math.max(0,this.mockAmt-t*.45));const p=this.mockAmt>0?Math.abs(Math.sin(e*13))*.018*this.mockAmt:0;this.routeMan.position.x=this.mockAmt*.11-this.flinchAmt*.07,this.routeMan.position.y=this.routeManBaseY+Math.sin(e*1.35)*.005-this.collectorLeanAmt*.055+p,this.routeMan.position.z=this.collectorBaseZ+this.collectorLeanAmt*.1-this.flinchAmt*.62+this.mockAmt*.08,this.routeMan.rotation.x=this.collectorLeanAmt*.06-this.flinchAmt*.28+this.mockAmt*.05,this.routeMan.rotation.y=.065+this.mockAmt*.22-this.flinchAmt*.16,this.routeMan.rotation.z=this.mockAmt*.24-this.flinchAmt*.15;const m=e*1.15%1.75,x=this.cheatTellOn&&this.flinchAmt<.05&&!this.standing&&this.endingMode==="none"&&m<.26?Math.sin(m*48)*.019:0,T=x!==0?Math.abs(Math.sin(m*32))*.014:0;for(const E of this.collectorHands){const M=this.standing?1.075:E.seatedY,g=this.standing?.56:E.seatedZ,w=E.side===1?this.mockAmt*.065:0;E.obj.position.y=M+this.flinchAmt*.11+w+(E.side===1?T:0),E.obj.position.z=g+this.collectorLeanAmt*.11-this.flinchAmt*.3+(E.side===1?this.mockAmt*.04:0),E.obj.position.x=E.seatedX+(E.side===1?x:0)}let y=0;if(this.lightningOverride!==null)y=Math.max(0,Math.min(1,this.lightningOverride));else{if(this.lightningAge>=0){this.lightningAge+=t;const E=this.lightningAge;E<.03?y=E/.03:E<.09?y=1-(E-.03)/.06*.72:E<.14?y=.28+(E-.09)/.05*.56:E<.32?y=.84*(1-(E-.14)/.18):(this.lightningAge=-1,y=0)}else this.lightningCooldown-=t,this.lightningCooldown<=0&&(this.lightningAge=0,this.thunderDelay=.3+Math.random()*.18,this.lightningCooldown=11.5+Math.random()*7.5);this.thunderDelay>=0&&(this.thunderDelay-=t,this.thunderDelay<=0&&(this.thunderDelay=-1,(v=(f=this.hooks).onThunder)==null||v.call(f)))}this.rimUniform.value=.44+y*.72,this.lightningKey&&(this.lightningKey.intensity=y*10.5),this.lightningBack&&(this.lightningBack.intensity=y*13),this.lightningSkyMat&&(this.lightningSkyMat.opacity=y*.58)}this.neonLight.intensity>0&&(this.neonLight.intensity=4.2+Math.sin(e*28)*.8),this.laserT>=0&&(this.laserT+=t*1.6,this.laser.visible=!0,this.laser.position.z=-.45+this.laserT*1.4,this.laserT>1.15&&(this.laserT=-1,this.laser.visible=!1)),!this.draggingTicket&&this.coinHold>0&&(this.coinHold-=t,this.coinHold<=0&&(this.coin.visible=!1,this.coinVisible=!1));for(let _=this.shavings.length-1;_>=0;_--){const p=this.shavings[_];p.life-=t,p.vy-=1.8*t,p.mesh.position.x+=p.vx*t,p.mesh.position.y+=p.vy*t,p.mesh.position.z+=p.vz*t,p.mesh.rotation.x+=p.spin*t,p.mesh.rotation.z+=p.spin*.6*t,p.mesh.position.y<.95&&(p.mesh.position.y=.95,p.vy*=-.25,p.vx*=.6),p.life<=0&&(this.scene.remove(p.mesh),this.shavings.splice(_,1))}this.ticketTex.needsUpdate=!0,this.postMat.uniforms.uTime.value=e,this.renderer.setRenderTarget(this.rt),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCam)}}const xa="The Collector",Zo=xa.toUpperCase();class YS{constructor(){$(this,"ctx",null);$(this,"muted",!1);$(this,"noiseBuffer",null);$(this,"scrapeSource",null);$(this,"scrapeFilter",null);$(this,"scrapeGain",null);$(this,"lastScrapeTime",0);$(this,"humOsc",null);$(this,"humGain",null);$(this,"ambientGain",null);$(this,"ambientDucked",!1);$(this,"tenseDropOn",!1);$(this,"tensePulseTimer",null)}isMuted(){return this.muted}setMuted(t){this.muted=t,t&&(this.stopScrape(),this.setTension(0))}toggleMute(){return this.setMuted(!this.muted),this.muted}duckAmbient(t){if(this.ambientDucked=t,!this.ctx||!this.ambientGain)return;const e=this.ctx.currentTime,n=.035;this.ambientGain.gain.setTargetAtTime(t?n*.562:n,e,.2)}startAmbientBed(){if(!this.ctx||this.ambientGain||!this.noiseBuffer)return;const t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer,t.loop=!0;const e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=700;const n=this.ctx.createGain();n.gain.value=this.ambientDucked?.035*.562:.035,t.connect(e),e.connect(n),n.connect(this.ctx.destination),t.start(),this.ambientGain=n}unlock(){if(!this.muted){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.buildNoiseBuffer()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.startAmbientBed()}}buildNoiseBuffer(){if(!this.ctx)return;const t=this.ctx.sampleRate*1.5,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);for(let s=0;s<t;s++){const a=Math.random()*2-1;n[s]=a*(.7+.3*Math.sin(s*.45))}this.noiseBuffer=e}updateScrape(t){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const e=this.ctx.currentTime;if(this.lastScrapeTime=e,!this.scrapeSource){const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer,r.loop=!0;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(2800,e),o.Q.setValueAtTime(2.6,e);const l=this.ctx.createGain();l.gain.setValueAtTime(.001,e),r.connect(o),o.connect(l),l.connect(this.ctx.destination),r.start(e),this.scrapeSource=r,this.scrapeFilter=o,this.scrapeGain=l}const n=Math.min(1,Math.max(.08,t/900)),s=1900+n*2800,a=.04+n*.11;this.scrapeFilter.frequency.setTargetAtTime(s,e,.025),this.scrapeGain.gain.setTargetAtTime(a,e,.02)}tickScrapeDecay(){if(!this.ctx||!this.scrapeGain)return;const t=this.ctx.currentTime;t-this.lastScrapeTime>.06&&this.scrapeGain.gain.setTargetAtTime(1e-4,t,.03)}stopScrape(){this.scrapeGain&&this.ctx&&this.scrapeGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.02)}setTension(t){if(this.muted||!this.ctx)return;const e=Math.max(0,Math.min(1,t)),n=this.ctx.currentTime;if(e<=.02){this.humGain&&this.humGain.gain.setTargetAtTime(1e-4,n,.12);return}if(!this.humOsc){const s=this.ctx.createOscillator();s.type="triangle",s.frequency.setValueAtTime(58,n);const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,n),s.connect(a),a.connect(this.ctx.destination),s.start(n),this.humOsc=s,this.humGain=a}this.humOsc.frequency.setTargetAtTime(55+e*22,n,.2),this.humGain.gain.setTargetAtTime(e*.045,n,.15)}playReveal(t,e){if(this.muted||(this.unlock(),!this.ctx))return;const n=this.ctx.currentTime,s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(360,n),s.frequency.exponentialRampToValueAtTime(110,n+.055),a.gain.setValueAtTime(.12,n),a.gain.exponentialRampToValueAtTime(.001,n+.06),s.connect(a),a.connect(this.ctx.destination),s.start(n),s.stop(n+.065);const r=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98],o=r[Math.min(r.length-1,Math.max(0,t-1))];(e==="jackpot"?[o,o*1.25,o*1.5,o*2]:e==="mult"?[o*1.25,o*1.5]:[o]).forEach((c,d)=>{const h=n+.02+d*.055,u=this.ctx.createOscillator(),f=this.ctx.createGain();u.type=e==="mult"||e==="jackpot"?"triangle":"sine",u.frequency.setValueAtTime(c,h),f.gain.setValueAtTime(.11,h),f.gain.exponentialRampToValueAtTime(.001,h+.22),u.connect(f),f.connect(this.ctx.destination),u.start(h),u.stop(h+.24)})}playCashRoll(t,e=!1){if(this.muted||(this.unlock(),!this.ctx))return;const n=this.ctx.currentTime,s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="triangle";const r=(e?520:420)*Math.pow(1.12,Math.max(0,t));s.frequency.setValueAtTime(r,n),a.gain.setValueAtTime(.07,n),a.gain.exponentialRampToValueAtTime(.001,n+.09),s.connect(a),a.connect(this.ctx.destination),s.start(n),s.stop(n+.1)}playCashOut(t=!1){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,n=s=>{const a=e+s,r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="square",r.frequency.setValueAtTime(190,a),r.frequency.exponentialRampToValueAtTime(70,a+.06),o.gain.setValueAtTime(.11,a),o.gain.exponentialRampToValueAtTime(.001,a+.065),r.connect(o),o.connect(this.ctx.destination),r.start(a),r.stop(a+.07),[1760,2637,3520].forEach((l,c)=>{const d=this.ctx.createOscillator(),h=this.ctx.createGain();d.type="sine",d.frequency.setValueAtTime(l,a+.045),h.gain.setValueAtTime(.1/(c+1),a+.045),h.gain.exponentialRampToValueAtTime(8e-4,a+.55),d.connect(h),h.connect(this.ctx.destination),d.start(a+.045),d.stop(a+.58)})};n(0),t&&([.14,.24].forEach(s=>{const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="square",a.frequency.setValueAtTime(2400,e+s),r.gain.setValueAtTime(.07,e+s),r.gain.exponentialRampToValueAtTime(.001,e+s+.07),a.connect(r),r.connect(this.ctx.destination),a.start(e+s),a.stop(e+s+.075)}),n(.32))}playStampSlam(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(145,t),e.frequency.exponentialRampToValueAtTime(38,t+.14),n.gain.setValueAtTime(.32,t),n.gain.exponentialRampToValueAtTime(.001,t+.16),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.17);const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(920,t),a.Q.setValueAtTime(1.4,t);const r=this.ctx.createGain();r.gain.setValueAtTime(.24,t),r.gain.exponentialRampToValueAtTime(.001,t+.085),s.connect(a),a.connect(r),r.connect(this.ctx.destination),s.start(t),s.stop(t+.09)}playVoidBust(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(1100,t),n.Q.setValueAtTime(.9,t);const s=this.ctx.createGain();s.gain.setValueAtTime(.24,t),s.gain.exponentialRampToValueAtTime(.001,t+.42),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+.45);const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sawtooth",a.frequency.setValueAtTime(120,t),a.frequency.exponentialRampToValueAtTime(42,t+.48),r.gain.setValueAtTime(.16,t),r.gain.exponentialRampToValueAtTime(.001,t+.5),a.connect(r),r.connect(this.ctx.destination),a.start(t),a.stop(t+.52)}playDeadbolt(){if(this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(90,t),e.frequency.exponentialRampToValueAtTime(32,t+.22),n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(.28,t+.012),n.gain.exponentialRampToValueAtTime(.001,t+.28),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.3);const s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(420,t+.16),s.frequency.exponentialRampToValueAtTime(140,t+.28),a.gain.setValueAtTime(1e-4,t+.16),a.gain.exponentialRampToValueAtTime(.09,t+.17),a.gain.exponentialRampToValueAtTime(.001,t+.3),s.connect(a),a.connect(this.ctx.destination),s.start(t+.16),s.stop(t+.32)}playRadioSquelch(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1800,n.Q.value=1.4;const s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(.12,t+.02),s.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+.24)}playSafeClunk(){if(this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(145,t),e.frequency.exponentialRampToValueAtTime(44,t+.14),n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.001,t+.16),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.17);const s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(620,t+.08),s.frequency.exponentialRampToValueAtTime(260,t+.12),a.gain.setValueAtTime(.08,t+.08),a.gain.exponentialRampToValueAtTime(.001,t+.13),s.connect(a),a.connect(this.ctx.destination),s.start(t+.08),s.stop(t+.14)}playComboChime(t){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain(),a=520*Math.pow(1.16,Math.min(8,Math.max(0,t)));n.type="triangle",n.frequency.setValueAtTime(a,e),n.frequency.exponentialRampToValueAtTime(a*1.25,e+.11),s.gain.setValueAtTime(.001,e),s.gain.linearRampToValueAtTime(.14,e+.015),s.gain.exponentialRampToValueAtTime(.001,e+.18),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.2)}playRelicSpark(){if(this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[987.77,1318.51,1567.98].forEach((e,n)=>{const s=t+n*.045,a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(e,s),r.gain.setValueAtTime(.09,s),r.gain.exponentialRampToValueAtTime(.001,s+.18),a.connect(r),r.connect(this.ctx.destination),a.start(s),a.stop(s+.2)})}playThunder(){if(this.muted||!this.ctx||this.ctx.state!=="running"||!this.noiseBuffer)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(360,t),n.frequency.exponentialRampToValueAtTime(140,t+.35),n.frequency.exponentialRampToValueAtTime(75,t+1.25),n.Q.setValueAtTime(1.4,t);const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.24,t+.045),s.gain.exponentialRampToValueAtTime(.11,t+.32),s.gain.exponentialRampToValueAtTime(.001,t+1.32),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+1.36);const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(62,t),a.frequency.exponentialRampToValueAtTime(28,t+.65),r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.16,t+.04),r.gain.exponentialRampToValueAtTime(.001,t+.72),a.connect(r),r.connect(this.ctx.destination),a.start(t),a.stop(t+.75)}setTenseDrop(t){if(this.tenseDropOn===t||(this.tenseDropOn=t,this.tensePulseTimer!==null&&(window.clearInterval(this.tensePulseTimer),this.tensePulseTimer=null),!this.ctx))return;const e=this.ctx.currentTime;if(this.ambientGain){const n=this.ambientDucked?.019670000000000003:.035;this.ambientGain.gain.setTargetAtTime(t?.0015:n,e,.14)}if(t&&!this.muted){this.setTension(.85);const n=()=>{if(!this.ctx||this.muted||!this.tenseDropOn)return;const s=this.ctx.currentTime,a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(52,s),a.frequency.exponentialRampToValueAtTime(34,s+.18),r.gain.setValueAtTime(.11,s),r.gain.exponentialRampToValueAtTime(.001,s+.2),a.connect(r),r.connect(this.ctx.destination),a.start(s),a.stop(s+.22)};n(),this.tensePulseTimer=window.setInterval(n,780)}else this.setTension(0)}playTenseWinPayoff(){if(this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(110,t),e.frequency.exponentialRampToValueAtTime(38,t+.28),n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.32),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.34),[523.25,659.25,783.99,1046.5].forEach((s,a)=>{const r=t+.03+a*.045,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(s,r),l.gain.setValueAtTime(.14,r),l.gain.exponentialRampToValueAtTime(.001,r+.42),o.connect(l),l.connect(this.ctx.destination),o.start(r),o.stop(r+.45)}),this.playCashOut(!0)}playTenseVoidSnap(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.setValueAtTime(1600,t);const s=this.ctx.createGain();s.gain.setValueAtTime(.32,t),s.gain.exponentialRampToValueAtTime(.001,t+.12),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+.14);const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sawtooth",a.frequency.setValueAtTime(180,t),a.frequency.exponentialRampToValueAtTime(28,t+.36),r.gain.setValueAtTime(.24,t),r.gain.exponentialRampToValueAtTime(.001,t+.4),a.connect(r),r.connect(this.ctx.destination),a.start(t),a.stop(t+.42)}playCounterSlam(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(34,t+.18),n.gain.setValueAtTime(.34,t),n.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.24);const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(650,t),a.Q.setValueAtTime(1.1,t);const r=this.ctx.createGain();r.gain.setValueAtTime(.26,t),r.gain.exponentialRampToValueAtTime(.001,t+.14),s.connect(a),a.connect(r),r.connect(this.ctx.destination),s.start(t),s.stop(t+.16)}playMockSting(){if(this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[310,232].forEach((e,n)=>{const s=t+n*.14,a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sawtooth",a.frequency.setValueAtTime(e,s),a.frequency.exponentialRampToValueAtTime(e*.92,s+.16);const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=900,r.gain.setValueAtTime(.11,s),r.gain.exponentialRampToValueAtTime(.001,s+.2),a.connect(o),o.connect(r),r.connect(this.ctx.destination),a.start(s),a.stop(s+.22)})}playRerollCrank(){if(this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const n=t+e*.055,s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(260+e*75,n),a.gain.setValueAtTime(.07,n),a.gain.exponentialRampToValueAtTime(.001,n+.045),s.connect(a),a.connect(this.ctx.destination),s.start(n),s.stop(n+.05)}}}const KS=.5,$S=7;class Mf{constructor(t){$(this,"host");$(this,"masks",new Map);$(this,"key","");$(this,"strokeId",null);$(this,"strokeActive",!1);$(this,"rubbing",!1);$(this,"downX",0);$(this,"downY",0);$(this,"lastX",0);$(this,"lastY",0);$(this,"checks",0);this.host=t,this.bind()}cells(){return Array.from(this.host.surface.querySelectorAll("[data-scratch]"))}cell(t){return this.host.surface.querySelector('[data-scratch="'+t+'"]')}syncKey(){const t=this.host.ticketKey();t!==this.key&&(this.masks.clear(),this.key=t)}clearMasks(){this.masks.clear()}coverageOf(t){const e=this.masks.get(t);return e?yf(e.canvas):0}isCommitted(t){var e;return!!((e=this.masks.get(t))!=null&&e.committed)}paintAll(){this.syncKey();for(const t of this.cells()){const e=t.querySelector("canvas.foil-layer");if(!e)continue;const n=t.dataset.scratch,s=t.getBoundingClientRect(),a=Math.min(2,window.devicePixelRatio||1);e.width=Math.max(2,Math.round(s.width*a)),e.height=Math.max(2,Math.round(s.height*a));const r=this.maskFor(n,e.width,e.height);if(r.canvas.width!==e.width||r.canvas.height!==e.height){const l=document.createElement("canvas");l.width=e.width,l.height=e.height,l.getContext("2d").drawImage(r.canvas,0,0,l.width,l.height),r.canvas=l}const o=e.getContext("2d");o.clearRect(0,0,e.width,e.height),o.drawImage(r.canvas,0,0,e.width,e.height)}}maskFor(t,e,n){let s=this.masks.get(t);if(!s){const a=document.createElement("canvas");a.width=Math.max(2,Math.round(e)),a.height=Math.max(2,Math.round(n)),ZS(a.getContext("2d"),a.width,a.height,t==="sq0"||t==="safe"?"SAFE":t==="sq1"?"2":t==="sq2"?"3":t==="sq3"?"4":t==="risky"?"RISK":""),s={canvas:a,committed:!1},this.masks.set(t,s)}return s}rubAt(t,e,n){const s=this.cell(t),a=s==null?void 0:s.querySelector("canvas.foil-layer");if(!s||!a)return;const r=a.getBoundingClientRect(),o=this.maskFor(t,a.width,a.height);if(!o.committed)return;const l=o.canvas.getContext("2d"),c=Math.min(o.canvas.width,Math.max(0,(e-r.left)/r.width*o.canvas.width)),d=Math.min(o.canvas.height,Math.max(0,(n-r.top)/r.height*o.canvas.height)),h=Math.max(8,o.canvas.width*.15);l.globalCompositeOperation="destination-out",l.fillStyle="#000",l.beginPath();const u=18;for(let v=0;v<=u;v++){const _=v/u*Math.PI*2,m=(v%2===0?1.15:.55)*(.86+.18*Math.abs(Math.sin(_*2.7+c*.11+d*.09))),x=c+Math.cos(_)*h*m,T=d+Math.sin(_)*h*m;v===0?l.moveTo(x,T):l.lineTo(x,T)}l.closePath(),l.fill(),l.globalCompositeOperation="source-over",JS(o.canvas);const f=a.getContext("2d");f.clearRect(0,0,a.width,a.height),f.drawImage(o.canvas,0,0,a.width,a.height),this.checks%4===0&&QS(e,n),this.checks++,yf(o.canvas)>=KS&&this.finish(t)}finish(t){const e=this.masks.get(t);!e||!e.committed||(e.committed=!1,this.masks.delete(t),this.strokeId=null,this.strokeActive=!1,this.rubbing=!1,this.host.finish(t))}bind(){const t=this.host.surface;t.addEventListener("pointerdown",n=>{var r,o;if(this.strokeActive)return;const s=(o=(r=n.target)==null?void 0:r.closest)==null?void 0:o.call(r,"[data-scratch]");if(!s)return;const a=s.dataset.scratch;if(this.host.canScratch(a)){this.strokeActive=!0,this.strokeId=a,this.rubbing=!1,this.downX=this.lastX=n.clientX,this.downY=this.lastY=n.clientY;try{t.setPointerCapture(n.pointerId)}catch{}}}),t.addEventListener("pointermove",n=>{var o,l;if(!this.strokeActive||this.strokeId==null)return;const s=this.strokeId;if(!this.rubbing){if(Math.hypot(n.clientX-this.downX,n.clientY-this.downY)<$S)return;if(this.syncKey(),!this.host.commit(s)){this.strokeActive=!1,this.strokeId=null;return}this.rubbing=!0;const c=this.cell(s),d=c==null?void 0:c.querySelector("canvas.foil-layer"),h=c==null?void 0:c.getBoundingClientRect();this.maskFor(s,(d==null?void 0:d.width)||(h==null?void 0:h.width)||100,(d==null?void 0:d.height)||(h==null?void 0:h.height)||100).committed=!0,c==null||c.classList.add("committed"),this.rubAt(s,this.downX,this.downY)}const a=Math.hypot(n.clientX-this.lastX,n.clientY-this.lastY),r=Math.max(1,Math.ceil(a/6));for(let c=1;c<=r&&this.strokeId!=null;c++)this.rubAt(s,this.lastX+(n.clientX-this.lastX)*c/r,this.lastY+(n.clientY-this.lastY)*c/r);(l=(o=this.host).onScrape)==null||l.call(o,Math.max(80,a*40)),this.lastX=n.clientX,this.lastY=n.clientY});const e=()=>{var a,r,o;if((r=(a=this.host).onScrapeEnd)==null||r.call(a),!this.strokeActive)return;this.strokeActive=!1;const n=this.strokeId;this.strokeId=null;const s=this.rubbing;this.rubbing=!1,!(n==null||!s)&&(o=this.masks.get(n))!=null&&o.committed&&this.finish(n)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}}function yf(i){const t=i.getContext("2d").getImageData(0,0,i.width,i.height).data;let e=0,n=0;for(let s=0;s<i.height;s+=3)for(let a=0;a<i.width;a+=3)n++,t[(s*i.width+a)*4+3]<40&&e++;return n?e/n:0}function ZS(i,t,e,n=""){const s=i.createLinearGradient(0,0,t,e);{s.addColorStop(0,"#8e8c84"),s.addColorStop(.22,"#c9c6ba"),s.addColorStop(.38,"#7d7b73"),s.addColorStop(.55,"#bdbab0"),s.addColorStop(.72,"#74726a"),s.addColorStop(.88,"#cfccc2"),s.addColorStop(1,"#85837a"),i.globalCompositeOperation="source-over",i.fillStyle=s,i.fillRect(0,0,t,e);const a=3;for(let l=0;l<Math.round(t*e/38);l++){const c=(l*131+l*l*17%89)%Math.max(1,t),d=(l*197+l*37%61*7)%Math.max(1,e);i.fillStyle=l%3===0?"rgba(30, 26, 20, 0.35)":l%3===1?"rgba(190, 186, 170, 0.18)":"rgba(70, 52, 28, 0.3)",i.fillRect(c-c%a,d-d%a,a*(1+l%2),a)}const r=n||"?",o=n?Math.max(13,Math.round(Math.min(t*.22,e*.36))):Math.round(Math.min(t,e)*.34);i.font="900 "+o+"px 'Courier New', monospace",i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(255, 250, 236, 0.45)",i.fillText(r,t/2+1,e/2+1),i.fillStyle="rgba(24, 18, 12, 0.84)",i.fillText(r,t/2,e/2);return}}function JS(i){const t=i.getContext("2d"),e=i.width,n=i.height,s=t.getImageData(0,0,e,n),a=s.data,r=new Uint8ClampedArray(e*n);for(let l=0;l<e*n;l++)r[l]=a[l*4+3];const o=(l,c)=>{let d=l*374761393+c*668265263|0;return d=(d^d>>13)*1274126177,((d^d>>16)>>>0)/4294967296};for(let l=1;l<n-1;l++)for(let c=1;c<e-1;c++){const d=l*e+c;if(r[d]>=40)continue;const h=(v,_)=>{const p=c+v,m=l+_;return p<0||m<0||p>=e||m>=n?!1:r[m*e+p]>80},u=h(-1,0)||h(1,0)||h(0,-1)||h(0,1)||h(-2,0)||h(2,0)||h(0,-2)||h(0,2),f=d*4;u&&o(c,l)>.3?(a[f]=176+Math.floor(o(c+3,l)*50),a[f+1]=182+Math.floor(o(c,l+5)*40),a[f+2]=188+Math.floor(o(c+7,l+2)*36),a[f+3]=255):o(c,l)>.93&&(a[f]=150,a[f+1]=154,a[f+2]=158,a[f+3]=120)}t.putImageData(s,0,0)}function QS(i,t){for(let e=0;e<3;e++){const n=document.createElement("i");n.className="foil-bit",n.style.left=i+"px",n.style.top=t+"px",n.style.setProperty("--dx",(Math.random()-.5)*46+"px"),n.style.setProperty("--dy",-8-Math.random()*36+"px"),document.body.appendChild(n),window.setTimeout(()=>n.remove(),480)}}const Tp=[38,78,126],wp=[37,49,64],Ep=[-2,-1,0,1,2,3],Ap=[-6,-5,-4,-3,-2],Rp=[20,34,52],Cp=[10,10,10],Pp=[8,10,12],Zi=3,Mr=3,sl=5,Lp=.6,kp=5,Ip=5,Dp=3,nr=5,Np=10,al=3,Up=3,Op=10,Fp=10,Qd=90,Bp=2,Gp=2,jd=["mug","pump","key","star"],Ji={mug:{id:"mug",name:"Mug",bonus:3},pump:{id:"pump",name:"Pump",bonus:4},key:{id:"key",name:"Key",bonus:4},star:{id:"star",name:"Star",bonus:5}},Ls=[{num:1,den:4},{num:1,den:3},{num:1,den:2}],ks=[{num:1,den:5},{num:1,den:4},{num:1,den:3}],bo=[{num:0,den:1}],jS=[{num:2,den:3}],t2=[{num:1,den:2}],Xe={coffee:{kind:"coffee",name:"Coffee Run",squareCount:4,highRisk:!1,sq1:4,sqValues:[3,5,10],sqOdds:Ls,sqCleanOdds:ks,sqSymbols:["mug","mug","pump","star"],featuredSymbol:"mug",safeMin:4,safeMax:4,risky:!0,riskyAdd:3,riskyOutOf:4,shortPower:"",power:""},night:{kind:"night",name:"Night Shift",squareCount:2,highRisk:!1,sq1:3,sqValues:[3],sqOdds:bo,sqCleanOdds:bo,sqSymbols:["mug","key"],featuredSymbol:"key",safeMin:3,safeMax:3,risky:!1,riskyAdd:0,riskyOutOf:1,shortPower:"",power:""},pump:{kind:"pump",name:"Double Pump",squareCount:4,highRisk:!1,sq1:2,sqValues:[1,3,6],sqOdds:Ls,sqCleanOdds:ks,sqSymbols:["pump","pump","key","star"],featuredSymbol:"pump",safeMin:2,safeMax:2,risky:!0,riskyAdd:2,riskyOutOf:4,shortPower:"2× next ticket",power:"Doubles the next ticket you play."},fuse:{kind:"fuse",name:"Spare Fuse",squareCount:4,highRisk:!1,sq1:2,sqValues:[2,3,7],sqOdds:Ls,sqCleanOdds:ks,sqSymbols:["mug","key","key","star"],featuredSymbol:"key",safeMin:2,safeMax:2,risky:!0,riskyAdd:2,riskyOutOf:4,shortPower:"Blocks next Void",power:"Blocks the next Void this round."},skim:{kind:"skim",name:"Skim",squareCount:4,highRisk:!1,sq1:2,sqValues:[1,3,6],sqOdds:Ls,sqCleanOdds:ks,sqSymbols:["key","pump","star","key"],featuredSymbol:"key",safeMin:2,safeMax:2,risky:!0,riskyAdd:2,riskyOutOf:4,shortPower:"His number −$4",power:"Lowers his number by $4 when banked."},carbon:{kind:"carbon",name:"Carbon Copy",squareCount:4,highRisk:!1,sq1:2,sqValues:[1,3,6],sqOdds:Ls,sqCleanOdds:ks,sqSymbols:["key","mug","key","star"],featuredSymbol:"key",safeMin:2,safeMax:2,risky:!0,riskyAdd:2,riskyOutOf:4,shortPower:"+Previous ticket",power:"Adds your previous ticket's value."},overtime:{kind:"overtime",name:"Overtime",squareCount:4,highRisk:!1,sq1:2,sqValues:[2,3,7],sqOdds:Ls,sqCleanOdds:ks,sqSymbols:["pump","mug","pump","star"],featuredSymbol:"pump",safeMin:2,safeMax:2,risky:!0,riskyAdd:2,riskyOutOf:4,shortPower:"+$4 / prior hit",power:"+$4 per non-Void ticket played before this."},backroom:{kind:"backroom",name:"Backroom Roll",squareCount:2,highRisk:!0,sq1:2,sqValues:[12],sqOdds:jS,sqCleanOdds:t2,sqSymbols:["key","star"],featuredSymbol:"star",safeMin:2,safeMax:2,risky:!0,riskyAdd:12,riskyOutOf:3,shortPower:"High-stakes roll",power:"2-square gamble: +$12 at 2 in 3 Void."},tab:{kind:"tab",name:"House Tab",squareCount:2,highRisk:!1,sq1:2,sqValues:[2],sqOdds:bo,sqCleanOdds:bo,sqSymbols:["mug","pump"],featuredSymbol:"pump",safeMin:2,safeMax:2,risky:!1,riskyAdd:0,riskyOutOf:1,shortPower:"+$3 rest of round",power:"+$3 to every remaining ticket this round."},hotroll:{kind:"hotroll",name:"Hot Roll",squareCount:4,highRisk:!1,sq1:1,sqValues:[3,5,9],sqOdds:Ls,sqCleanOdds:ks,sqSymbols:["star","pump","key","star"],featuredSymbol:"star",safeMin:1,safeMax:1,risky:!0,riskyAdd:4,riskyOutOf:4,shortPower:"Sq 2+ hit: his −$3",power:"If you scratch past Square 1 cleanly, lowers his number by $3."},lastRoll:{kind:"lastRoll",name:"Last Roll",squareCount:1,highRisk:!1,sq1:0,sqValues:[],sqOdds:[],sqCleanOdds:[],sqSymbols:[],featuredSymbol:null,safeMin:0,safeMax:0,risky:!1,riskyAdd:0,riskyOutOf:1,shortPower:"Voids the debt",power:"Voids The Collector's ticket and breaks the debt."}},e2=["coffee","night","pump","fuse","skim","carbon","overtime","backroom","tab","hotroll"],zp=["coffee","coffee","night","pump","fuse","skim","carbon","overtime","backroom","tab","hotroll"],Hp={plain:"Plain: no trick this round.",tax:"Tax: your first ticket pays half.",rush:"Rush: you may play only 2 tickets."},rl=["penny","mirror","purse","roll","ashtray","quarter","loupe","ink","chain","bell"],th={penny:{name:"Lucky Penny",desc:"Your first risky scratch each round can't be a Void.",price:14},mirror:{name:"Cracked Mirror",desc:"Makes his cheating tell obvious.",price:10},purse:{name:"Heavy Purse",desc:"Beating his number by $10 or more pays an extra $10.",price:16},roll:{name:"Spare Roll",desc:"Your hand holds 5 tickets.",price:14},ashtray:{name:"Void Ashtray",desc:"Every Void pays +$5 to your total and +$3 cash.",price:12},quarter:{name:"Weighted Quarter",desc:"Every clean risky square pays an extra +$2.",price:14},loupe:{name:"Scratched Loupe",desc:"Square 1 pays an extra +$1 on every ticket.",price:12},ink:{name:"Double Ink",desc:"Your final ticket each round gets +$5 if it doesn't Void.",price:16},chain:{name:"Chain Key",desc:"Playing 3 tickets in a round adds +$6 to your total.",price:14},bell:{name:"Counter Bell",desc:"Catching a cheat pays +$5 extra and drops his number $2 more.",price:12}},vd={safe:8,void:8};function Li(i){i.rngState=i.rngState+1831565813|0;let t=i.rngState;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ia(i,t){for(let e=t.length-1;e>0;e--){const n=Math.floor(Li(i)*(e+1));[t[e],t[n]]=[t[n],t[e]]}}function Vp(i){return(i<0?"-$":"$")+Math.abs(Math.round(i))}function xs(i){return Tp[Math.min(Math.max(i,1),Zi)-1]}function Wp(i){return i.trinkets.includes("roll")?5:4}function Da(i,t){return Array.isArray(i.activeUpgrades)&&i.activeUpgrades.includes(t)}function ol(i){return Da(i,"calm")?Dp:Ip}function yr(i){return kp+(i.trinkets.includes("bell")?5:0)}function eh(i,t){return i.markedTicketUid!==null&&i.markedTicketUid===t.uid}function Vs(i,t){if(t<=0)return{num:0,den:1};const e=Xe[i.kind];return e?(i.voidUpgrade?e.sqCleanOdds:e.sqOdds)[t-1]??{num:0,den:1}:{num:0,den:1}}function Ea(i,t,e){const n=Vs(i,t);return n.num<=0?!1:e.roll<n.num/n.den}function qp(i){if(i.kind==="lastRoll")return{text:"VOID DEBT",cls:"vc-two"};const t=Xe[i.kind];return t.risky?t.highRisk?{text:"HIGH RISK",cls:"vc-two"}:{text:"RISKY",cls:"vc-one"}:{text:"0 VOIDS",cls:"vc-safe"}}function Xp(i,t){if(t.ticket.kind==="lastRoll")return{text:"VOID DEBT",cls:"vc-two"};if(t.voided)return{text:"VOIDED",cls:"vc-two"};if(!Xe[t.ticket.kind].risky)return{text:"0 VOIDS",cls:"vc-safe"};const n=cl(t);if(!n)return{text:"ALL CLEAN",cls:"vc-safe"};const s=Na(n);if(s===0)return{text:"SQ 1 SAFE",cls:"vc-safe"};const a=ul(i);if(a==="penny")return{text:"SAFE · PENNY",cls:"vc-safe"};if(a==="fuse")return{text:"SAFE · FUSE",cls:"vc-safe"};const r=Vs(t.ticket,s);if(r.num<=0)return{text:"0 VOIDS",cls:"vc-safe"};const o=r.num/r.den;return{text:r.num+" IN "+r.den+" VOID",cls:o>=.5?"vc-two":"vc-one"}}function br(i,t,e,n){const s=Xe[i.kind];if(t<=0)return s.sq1+(i.safeBonus||0);const a=s.sqValues[t-1]??0,r=s.risky,o=e&&r?2:1,l=n&&r?Gp:0;return a*o+l}function nh(i){if(i.kind==="lastRoll")return"VOID DEBT";const t=Xe[i.kind],e=t.sq1+(i.safeBonus||0);if(!t.risky&&t.squareCount===2){const n=t.sqValues[0]??0;return"$"+e+" + $"+n}return"$"+e}function Yp(i,t=!1,e=!1){if(i.kind==="lastRoll")return"VOIDS HIS TICKET & DEBT";const n=Xe[i.kind],s=[];for(let a=0;a<n.squareCount;a++){const r=br(i,a,t,e);s.push(a===0?"$"+r:"+$"+r)}return s.join(" · ")}function Na(i){return i==="sq0"?0:i==="sq1"?1:i==="sq2"?2:i==="sq3"?3:-1}function ll(i){return"sq"+i}function Ua(i){if(i.voided)return 0;let t=0;for(const e of i.squares)e.state==="revealed"&&(!e.isVoid||e.blocked)&&(t+=e.value);return t}function n2(i){return i.squares.filter(t=>t.state==="revealed").length}function Ws(i){if(i.voided)return!1;for(let t=1;t<i.squares.length;t++)if(i.squares[t].state==="revealed"&&(!i.squares[t].isVoid||i.squares[t].blocked))return!0;return!1}function cl(i){if(i.done||i.voided)return null;for(let t=0;t<i.squares.length;t++){const e=i.squares[t].state;if(e==="committed")return null;if(e==="covered")return t===0||i.squares[t-1].state==="revealed"?ll(t):null}return null}function Jo(i){return i.squares.every(t=>t.state==="revealed")}function ih(i){var e;i.safe=((e=i.squares[0])==null?void 0:e.state)??"covered";const t=i.squares.slice(1);t.some(n=>n.state==="committed")?i.risky="committed":t.some(n=>n.state==="revealed")?i.risky="revealed":i.risky="covered"}function Kp(i,t){return{uid:++i.uidCounter,kind:t,safeBonus:0,voidUpgrade:!1}}function i2(i){for(i.hand=i.hand.filter(t=>t.kind!=="lastRoll");i.hand.length<Wp(i);){if(i.deck.length===0){if(i.discard.length===0)break;i.deck=i.discard.filter(e=>e.kind!=="lastRoll"),i.discard=[],Ia(i,i.deck)}const t=i.deck.pop();if(!t)break;i.hand.push(t)}}function Tr(i,t){if(!t){i.markedTicketUid=null;return}if(i.markedNightAssigned===i.night&&i.markedTicketUid!==null){const s=i.hand.some(r=>r.uid===i.markedTicketUid),a=i.played.some(r=>r.ticket.uid===i.markedTicketUid);if(s||a)return}if(i.markedNightAssigned===i.night)return;const e=i.hand.filter(s=>Xe[s.kind].risky);if(e.length===0)return;const n=e[Math.floor(Li(i)*e.length)];i.markedTicketUid=n.uid,i.markedNightAssigned=i.night}function dl(i,t){t&&(i.night!==Zi||i.round!==Mr||i.hand.some(e=>e.kind==="lastRoll")||i.played.some(e=>e.ticket.kind==="lastRoll")||i.hand.push(Kp(i,"lastRoll")))}function s2(i){const t=Li(i);return i.night===1?t<.5?"plain":t<.75?"tax":"rush":i.night===2?t<.34?"plain":t<.67?"tax":"rush":t<.25?"plain":t<.62?"tax":"rush"}function $p(i,t){i.round=1,i.markedTicketUid=null;const e=!!(t!=null&&t.forceCheat);i.cheatRound=e||Li(i)<Lp?1+Math.floor(Li(i)*Mr):0,Zp(i,t)}function sh(i){return!1}function Zp(i,t){const e=i.cheatRound===i.round,n=e?Ap:Ep,s=wp[i.night-1]+n[Math.floor(Li(i)*n.length)],a=s2(i);i.roundInfo={target:s+(e?sl:0),baseTarget:s,prize:Rp[i.night-1],move:a,cheated:e,cheatRemoved:!1,called:!1,callResult:null},i.played=[],i.current=-1,i.pennyUsedThisRound=!1,i.pendingCheatChoice=!1,i.phase="roundStart",i2(i),t!=null&&t.assignMarked&&Tr(i,!0),t!=null&&t.lastRollUnlocked&&dl(i,!0)}function ah(i=Math.random()*2**32>>>0,t){const e=((t==null?void 0:t.upgrades)??[]).slice(),n=e.includes("pocket")?3:0,s={version:1,seed:i,rngState:i|0,uidCounter:0,night:1,round:1,wallet:n,unpaidPenalty:0,collection:[],deck:[],hand:[],discard:[],trinkets:[],roundInfo:{target:0,baseTarget:0,prize:0,move:"plain",cheated:!1,cheatRemoved:!1,called:!1,callResult:null},cheatRound:0,played:[],current:-1,phase:"roundStart",pennyUsedThisRound:!1,lastRound:null,lastNight:null,shop:[],freePickOffers:[],freePickTaken:!1,pendingUpgrade:-1,introSaid:!1,activeUpgrades:e,markedTicketUid:null,markedNightAssigned:0,steadyUsedNight:0,secondLookUsedNight:0,pendingCheatChoice:!1,boughtAnythingInShop:!1,roundsWon:0,nightsCleared:0,stampsPaid:!1,lastStampBreakdown:null,endingOutcome:null,partFinishedThisRun:0,shutdownTarget:null,lastRollPlayed:!1,rerollsUsedThisShop:0,bigCombosThisRun:0,teachingRun:!1,teachStep:0};return s.collection=zp.map(a=>Kp(s,a)),s.deck=s.collection.slice(),Ia(s,s.deck),$p(s,{forceCheat:t==null?void 0:t.forceCheat,assignMarked:t==null?void 0:t.assignMarked,lastRollUnlocked:t==null?void 0:t.lastRollUnlocked}),s}function Oa(i){return i.roundInfo.move==="rush"?2:Up}function an(i){return i.current>=0?i.played[i.current]:null}function Jp(i){return(i.phase==="roundStart"||i.phase==="scratching")&&i.current===-1&&i.played.length<Oa(i)&&!i.pendingCheatChoice}function rh(i,t){return i.phase!=="roundStart"&&i.phase!=="scratching"||i.current!==-1||i.pendingCheatChoice?!1:t.kind==="lastRoll"?!0:i.played.length<Oa(i)}function oh(i){return Jp(i)&&Da(i,"second")&&i.secondLookUsedNight!==i.night&&i.hand.length>0&&(i.deck.length>0||i.discard.length>0)}function Qp(i,t){if(!oh(i))return!1;const e=i.hand[t];if(!e||e.kind==="lastRoll")return!1;i.deck.length===0&&(i.deck=i.discard.filter(s=>s.kind!=="lastRoll"),i.discard=[],Ia(i,i.deck));const n=i.deck.pop();return n?(i.hand[t]=n,i.discard.push(e),i.secondLookUsedNight=i.night,!0):!1}function jp(i,t){const e=i.hand[t];if(!e||!rh(i,e))return!1;i.hand.splice(t,1);const n=Xe[e.kind],s=eh(i,e),a=i.trinkets.includes("quarter");let r=n.sq1+(e.safeBonus||0);i.trinkets.includes("loupe")&&e.kind!=="lastRoll"&&(r+=1);let o=!1;Da(i,"steady")&&i.steadyUsedNight!==i.night&&!s&&e.kind!=="lastRoll"&&(r+=1,i.steadyUsedNight=i.night,o=!0);const l=[];for(let d=0;d<n.squareCount;d++){const h=d===0?r:br(e,d,s,a),u=d===0?1:Li(i),f=n.sqSymbols[d]??null,v={state:"covered",value:h,roll:u,isVoid:!1,blocked:!1,symbol:f};v.isVoid=Ea(e,d,v),l.push(v)}const c=e.kind!=="lastRoll"&&Er(i).score>i.roundInfo.target;return i.played.push({ticket:e,squares:l,voidCount:l.filter(d=>d.isVoid).length,safeValue:r,safe:"covered",risky:"covered",riskyVoid:!1,riskyBlocked:!1,voided:!1,done:!1,value:0,doubled:!1,halved:!1,marked:s,markedTriggered:!1,steadyApplied:o,note:"",openedWhileAhead:c}),i.current=i.played.length-1,i.phase="scratching",!0}function hl(i,t){const e=an(i);if(i.phase!=="scratching"||!e||e.done||e.voided||i.pendingCheatChoice||e.squares.some(s=>s.state==="committed"))return!1;const n=Na(t);return!(n<0||n>=e.squares.length||e.squares[n].state!=="covered"||n>0&&e.squares[n-1].state!=="revealed")}function t0(i,t){if(!hl(i,t))return!1;const e=an(i),n=Na(t);return e.squares[n].state="committed",ih(e),!0}function e0(i){const t=an(i);if(!t)return null;for(let e=0;e<t.squares.length;e++)if(t.squares[e].state==="committed")return ll(e);return null}function ul(i){if(i.trinkets.includes("penny")&&!i.pennyUsedThisRound)return"penny";const t=i.current>=0?i.current:i.played.length;return i.played.some((n,s)=>s<t&&n.ticket.kind==="fuse"&&!n.voided&&!n.fuseUsed)?"fuse":null}function Aa(i,t,e,n){const s=i.played[t];if(!s||s.ticket.kind==="lastRoll")return{value:0,targetDrop:0};let a=e,r=0;for(let l=0;l<t;l++)i.played[l].ticket.kind==="tab"&&!i.played[l].voided&&(r+=3);if(a+=r,s.ticket.kind==="overtime"){let l=0;for(let c=0;c<t;c++)i.played[c].done&&!i.played[c].voided&&l++;a+=l*4}if(s.ticket.kind==="carbon"&&t>0){const l=i.played[t-1];l.done&&!l.voided&&l.value>0&&(a+=l.value)}if(t===0&&i.roundInfo.move==="tax"&&(a=Math.floor(a/2)),t>0){const l=i.played[t-1];l.ticket.kind==="pump"&&!l.voided&&(a*=2)}if(i.trinkets.includes("ink")){const l=i.played.slice(0,t).filter(d=>d.done);l.length>0&&!l[l.length-1].voided&&l[l.length-1].ticket.kind!=="lastRoll"||(a+=5)}i.trinkets.includes("chain")&&t===2&&(a+=6);let o=0;return s.ticket.kind==="skim"&&(o+=4),s.ticket.kind==="hotroll"&&n&&(o+=3),{value:a,targetDrop:o}}function fl(i){if(i.phase!=="scratching"||i.current<0)return null;const t=i.played[i.current];if(!t||t.done||t.voided||t.ticket.kind==="lastRoll"||!Xe[t.ticket.kind].risky)return null;const n=cl(t);if(!n||n==="sq0")return null;const s=Na(n),a=Vs(t.ticket,s);if(a.num<=0)return null;const r=gr(i),o=Ba(i),l=wr(i),c={mug:o.mug+l.mug,pump:o.pump+l.pump,key:o.key+l.key,star:o.star+l.star},d=Ua(t),h=Aa(i,i.current,d,Ws(t)),u=i.roundInfo.target-h.targetDrop,f=ii(r+h.value,c).score,v=t.squares[s].value,_=Gs(t,s),p={...c};_&&p[_]++;const m=Aa(i,i.current,d+v,!0),x=i.roundInfo.target-m.targetDrop,T=ii(r+m.value,p).score,y=f<=u&&T>x,E=s===3&&a.num/a.den>=.5;if(!y&&!E)return null;const M=Math.max(0,T-f);return{tense:!0,reason:y?"beat-target":"big-sq4",shortBy:Math.max(0,u-f+1),nextGain:M,odds:a,protectedBy:ul(i),target:u}}function n0(i,t){const e=an(i);if(!e)return null;const n=Na(t);if(n<0||n>=e.squares.length)return null;const s=e.squares[n];if(s.state!=="committed")return null;if(s.state="revealed",s.isVoid=Ea(e.ticket,n,s),ih(e),n===0)return e.ticket.kind==="lastRoll"?(i.roundInfo.target=0,i.lastRollPlayed=!0,i.endingOutcome="void",e.note="The Collector's ticket is voided. The debt is broken.",{square:t,sqIndex:0,value:0,voided:!1,blocked:!1,markedLockOpened:!1,markedPenalty:0,lastRollTriggered:!0,ashtrayTriggered:!1,allDone:!0}):{square:t,sqIndex:0,value:s.value,voided:!1,blocked:!1,markedLockOpened:!1,markedPenalty:0,lastRollTriggered:!1,ashtrayTriggered:!1,allDone:Jo(e)};let a=s.isVoid,r=!1;const o=Xe[e.ticket.kind].risky;if(o&&(a&&i.trinkets.includes("penny")&&!i.pennyUsedThisRound&&(a=!1,r=!0,s.blocked=!0,e.riskyBlocked=!0,e.note="Lucky Penny blocked the Void."),i.pennyUsedThisRound=!0),a){const h=i.played.findIndex((u,f)=>f<i.current&&u.ticket.kind==="fuse"&&!u.voided&&!u.fuseUsed);h>=0&&(i.played[h].fuseUsed=!0,a=!1,r=!0,s.blocked=!0,e.riskyBlocked=!0,e.note="Spare Fuse blocked the Void.")}let l=!1,c=0,d=!1;if(e.marked&&!e.markedTriggered&&o&&(e.markedTriggered=!0,l=!0,i.markedTicketUid=null),a){if(e.riskyVoid=!0,e.voided=!0,i.trinkets.includes("ashtray")){d=!0;const h=Math.min(3,i.unpaidPenalty);i.unpaidPenalty-=h,i.wallet+=3-h}if(e.marked){const h=Math.min(i.wallet,nr),u=nr-h;i.wallet-=h,i.unpaidPenalty+=u,c=nr,u===0?e.note="Red Mark Void! Ticket wiped and −$"+nr+" from wallet. Something clicked on the left wall.":h===0?e.note="Red Mark Void! Ticket wiped. −$"+u+" owed from next cash earned. Something clicked on the left wall.":e.note="Red Mark Void! −$"+h+" taken, −$"+u+" owed from next cash earned. Something clicked on the left wall."}else d&&(e.note="Void Ashtray salvaged +$5 to your total and +$3 cash.")}else l&&(e.note=r?"Void blocked! Double marked bonus paid and breaker lock opened.":"Marked scratch! Double bonus paid and breaker lock opened.");return{square:t,sqIndex:n,value:a?0:s.value,voided:a,blocked:r,markedLockOpened:l,markedPenalty:c,lastRollTriggered:!1,ashtrayTriggered:d,allDone:a||Jo(e)}}function Fa(i){var e;const t=an(i);return i.phase!=="scratching"||!t||e0(i)?!1:((e=t.squares[0])==null?void 0:e.state)==="revealed"}function pl(i){if(!Fa(i))return!1;const t=i.current,e=i.played[t];if(e.done=!0,e.ticket.kind==="lastRoll")return e.value=0,i.current=-1,i.roundsWon++,i.nightsCleared=Zi,i.endingOutcome="void",i.phase="won",!0;if(e.voided){const n=[];let s=0;i.trinkets.includes("ashtray")?(s+=5,n.push("ASHTRAY +$5"),e.note||(e.note="Void Ashtray salvaged +$5 to your total and +$3 cash.")):e.note||(e.note="Void. This ticket is worth $0 and its power is lost."),i.trinkets.includes("chain")&&t===2&&(s+=6,n.push("CHAIN KEY +$6")),e.value=s,n.length&&(e.comboTag=n.join(" · "))}else{let n=Ua(e);const s=[];let a=0;for(let r=0;r<t;r++)i.played[r].ticket.kind==="tab"&&!i.played[r].voided&&(a+=3);if(a>0&&(n+=a,s.push("TAB +$"+a)),e.ticket.kind==="overtime"){let r=0;for(let o=0;o<t;o++)i.played[o].done&&!i.played[o].voided&&r++;r>0&&(n+=r*4,s.push("OVERTIME +$"+r*4))}if(e.ticket.kind==="carbon"&&t>0){const r=i.played[t-1];r.done&&!r.voided&&r.value>0&&(n+=r.value,e.copiedFrom=r.value,s.push("ADDED +$"+r.value))}if(t===0&&i.roundInfo.move==="tax"&&(n=Math.floor(n/2),e.halved=!0),t>0){const r=i.played[t-1];r.ticket.kind==="pump"&&!r.voided&&(n*=2,e.doubled=!0)}i.trinkets.includes("chain")&&t===2&&(n+=6,s.push("CHAIN KEY +$6")),e.value=n,s.length&&(e.comboTag=s.join(" · ")),e.ticket.kind==="skim"&&(i.roundInfo.target-=4),e.ticket.kind==="hotroll"&&Ws(e)&&(i.roundInfo.target-=3,e.comboTag=(e.comboTag?e.comboTag+" · ":"")+"HIS NUMBER -$3")}return i.current=-1,i.phase="roundStart",!0}function lh(i){if(!i.trinkets.includes("ink"))return-1;let t=-1;for(let n=0;n<i.played.length;n++)i.played[n].done&&(t=n);if(t<0)return-1;const e=i.played[t];return!e.voided&&e.ticket.kind!=="lastRoll"?t:-1}function ml(i){return lh(i)>=0?5:0}function gr(i){return i.played.reduce((t,e)=>t+(e.done?e.value:0),0)+ml(i)}function gl(){return{mug:0,pump:0,key:0,star:0}}function Gs(i,t){var n;const e=i.squares[t];return e&&e.symbol!==void 0?e.symbol:((n=Xe[i.ticket.kind])==null?void 0:n.sqSymbols[t])??null}function Ba(i){const t=gl();for(const e of i.played)if(!(!e.done||e.voided||e.ticket.kind==="lastRoll"))for(let n=0;n<e.squares.length;n++){const s=e.squares[n];if(s.state!=="revealed"||s.isVoid&&!s.blocked)continue;const a=Gs(e,n);a&&t[a]++}return t}function wr(i){const t=gl(),e=an(i);if(!e||e.done||e.voided||e.ticket.kind==="lastRoll")return t;for(let n=0;n<e.squares.length;n++){const s=e.squares[n];if(s.state!=="revealed"||s.isVoid&&!s.blocked)continue;const a=Gs(e,n);a&&t[a]++}return t}function vr(i){const t=Math.floor(i/2),e=i%2===1?".5":".0";return t+e+"×"}function ii(i,t){let e=2,n=0;const s=[];for(const o of jd){const l=t[o]||0,c=Ji[o].bonus;if(l>=4){const d=c*3;e+=4,n+=d,s.push({symbol:o,tier:"strip",count:l,bonus:d,multHalves:4})}else if(l===3){const d=c*2;e+=2,n+=d,s.push({symbol:o,tier:"triple",count:l,bonus:d,multHalves:2})}else if(l===2){const d=c;e+=1,n+=d,s.push({symbol:o,tier:"pair",count:l,bonus:d,multHalves:1})}}const a=t.mug>=1&&t.pump>=1&&t.key>=1&&t.star>=1;a&&(e+=1);const r=Math.floor((i+n)*e/2);return{bankedCash:i,matchBonus:n,multHalves:e,multiplier:e/2,matches:s,fullShift:a,counts:{...t},score:r}}function Er(i){return ii(gr(i),Ba(i))}function ch(i){var o;const t=Ba(i),e=an(i);if(!e||e.done||e.voided||e.ticket.kind==="lastRoll"||((o=e.squares[0])==null?void 0:o.state)!=="revealed")return{...ii(gr(i),t),effectiveTarget:i.roundInfo.target,openCashAdd:0};const n=Aa(i,i.current,Ua(e),Ws(e)),s=wr(i),a={mug:t.mug+s.mug,pump:t.pump+s.pump,key:t.key+s.key,star:t.star+s.star};return{...ii(gr(i)+n.value,a),effectiveTarget:i.roundInfo.target-n.targetDrop,openCashAdd:n.value}}function dh(i,t,e){const n=Math.min(Math.max(e,1),Zi)-1,s=Cp[n],a=Pp[n];if(i<=t)return{overkill:0,capped:!1,cap:a,rate:s};const r=Math.floor((i-t)/s);return{overkill:Math.min(a,r),capped:r>=a,cap:a,rate:s}}function i0(i){const t=Xe[i.ticket.kind];if(!t||!t.risky)return!1;for(let e=1;e<i.squares.length;e++)if(i.squares[e].state==="revealed"&&Vs(i.ticket,e).num>0)return!0;return!1}function zs(i){return!i.openedWhileAhead||i.ticket.kind==="lastRoll"?!0:i0(i)}function xd(i){return!i||i.done||i.voided||i.ticket.kind==="lastRoll"||!i.openedWhileAhead||zs(i)?null:Xe[i.ticket.kind].risky?"SCRATCH A RISKY SQUARE FOR OVERKILL":"NO OVERKILL ON THIS TICKET"}function hh(i){return i.played.reduce((t,e)=>t+(e.done&&zs(e)?e.value:0),0)+ml(i)}function vl(i){const t=gl();for(const e of i.played)if(!(!e.done||e.voided||e.ticket.kind==="lastRoll"||!zs(e)))for(let n=0;n<e.squares.length;n++){const s=e.squares[n];if(s.state!=="revealed"||s.isVoid&&!s.blocked)continue;const a=Gs(e,n);a&&t[a]++}return t}function s0(i){return ii(hh(i),vl(i))}function a0(i){var l;const t=hh(i),e=vl(i),n=an(i);if(!n||n.done||n.voided||n.ticket.kind==="lastRoll"||((l=n.squares[0])==null?void 0:l.state)!=="revealed")return{...ii(t,e),effectiveTarget:i.roundInfo.target};const s=Aa(i,i.current,Ua(n),Ws(n)),a=i.roundInfo.target-s.targetDrop;if(!zs(n))return{...ii(t,e),effectiveTarget:a};const r=wr(i),o={mug:e.mug+r.mug,pump:e.pump+r.pump,key:e.key+r.key,star:e.star+r.star};return{...ii(t+s.value,o),effectiveTarget:a}}function uh(i){if(i.phase!=="roundStart"&&i.phase!=="scratching"||i.pendingCheatChoice)return!1;if(i.current===-1)return!0;const t=an(i);return!!t&&t.ticket.kind!=="lastRoll"&&Fa(i)}function r0(i){if(!uh(i)||i.current>=0&&!pl(i))return!1;const t=ml(i);if(t>0){const p=i.played.filter(x=>x.done),m=p[p.length-1];m&&(m.value+=t,m.comboTag=(m.comboTag?m.comboTag+" · ":"")+"DOUBLE INK +$5")}const e=i.played.reduce((p,m)=>p+(m.done?m.value:0),0),n=ii(e,Ba(i)),s=n.score,a=i.played.filter(p=>p.done),r=a[a.length-1],o=i.played.reduce((p,m)=>p+(m.done&&zs(m)?m.value:0),0)+(t>0&&r&&!zs(r)?t:0),l=ii(o,vl(i)).score,c=i.roundInfo.target,d=s>c,h=d&&s-c>=Qd;h&&(i.bigCombosThisRun=(i.bigCombosThisRun||0)+1);let u=0,f=0,v=!1,_=0;if(d){i.roundsWon++,u=i.roundInfo.prize;const p=dh(l,c,i.night);f=p.overkill,v=p.capped,i.trinkets.includes("purse")&&s-c>=Op&&(_=Fp);const m=u+f+_,x=Math.min(m,i.unpaidPenalty);i.unpaidPenalty-=x,i.wallet+=m-x,i.lastRound={won:d,total:s,bankedCash:n.bankedCash,matchBonus:n.matchBonus,multHalves:n.multHalves,matches:n.matches,fullShift:n.fullShift,counts:n.counts,target:c,paid:u,overkill:f,overkillCapped:v,bonus:_,tabDeducted:x,bigCombo:h}}else i.lastRound={won:d,total:s,bankedCash:n.bankedCash,matchBonus:n.matchBonus,multHalves:n.multHalves,matches:n.matches,fullShift:n.fullShift,counts:n.counts,target:c,paid:u,overkill:0,overkillCapped:!1,bonus:_,tabDeducted:0,bigCombo:!1};for(const p of i.played)p.ticket.kind!=="lastRoll"&&i.discard.push(p.ticket);return i.phase="roundResult",!0}function fh(i){return(i.phase==="roundStart"||i.phase==="scratching")&&!i.roundInfo.called&&!i.pendingCheatChoice}const o0=fh;function l0(i,t=!1){if(!fh(i))return null;const e=i.roundInfo;if(e.called=!0,e.cheated)if(e.target-=sl,i.trinkets.includes("bell")&&(e.target-=2),e.cheatRemoved=!0,e.callResult="caught",t)i.pendingCheatChoice=!0;else{const n=yr(i),s=Math.min(n,i.unpaidPenalty);i.unpaidPenalty-=s,i.wallet+=n-s}else{const n=ol(i),s=Math.min(i.wallet,n),a=n-s;i.wallet-=s,i.unpaidPenalty+=a,e.callResult="wrong"}return e.callResult}function _d(i,t){if(!i.pendingCheatChoice)return!1;if(i.pendingCheatChoice=!1,t==="cash"){const e=yr(i),n=Math.min(e,i.unpaidPenalty);i.unpaidPenalty-=n,i.wallet+=e-n}return!0}function c0(i,t){if(i.phase!=="roundResult")return"round";if(i.round<Mr)return i.round++,Zp(i,t),"round";const e=xs(i.night);return i.wallet<e?(i.endingOutcome="dawn",i.phase="lost","lost"):(i.wallet-=e,i.nightsCleared++,i.lastNight={paid:e,carried:i.wallet},i.night>=Zi?(i.endingOutcome=i.lastRollPlayed?"void":"paid",i.phase="won","won"):(i.phase="nightClear","nightClear"))}function d0(i,t){const e=Da(i,"fair")?2:0,n=[];for(const s of rl){if(i.trinkets.includes(s))continue;const a=th[s];n.push({id:s,kind:"trinket",trinket:s,name:a.name,desc:a.desc,price:Math.max(1,a.price-e),sold:!1})}if(n.push({id:"up_safe",kind:"upgrade",upgrade:"safe",name:"Bigger Print",desc:"+$2 to Square 1 of one ticket you pick.",price:Math.max(1,vd.safe-e),sold:!1}),n.push({id:"up_void",kind:"upgrade",upgrade:"void",name:"Clean Roll",desc:"Lowers Void risk one step on every risky square of one ticket.",price:Math.max(1,vd.void-e),sold:!1}),Ia(i,n),t&&t.size>0){const s=n.filter(r=>!t.has(r.id)),a=n.filter(r=>t.has(r.id));return[...s,...a].slice(0,3)}return n.slice(0,3)}function h0(i,t){const e=d0(i);return t&&e.push({id:"clerks_seal",kind:"seal",name:"Clerk's Seal",desc:"Heavy tarnished brass stamp. Does nothing for the duel.",price:Np,sold:!1}),e}function u0(i,t=!1){if(i.phase!=="nightClear"||i.night>=Zi)return!1;const e=rl.filter(n=>!i.trinkets.includes(n));return e.length===0?(i.freePickOffers=[],i.freePickTaken=!0,p0(i,t)):(Ia(i,e),i.freePickOffers=e.slice(0,3),i.freePickTaken=!1,i.phase="freePick",!0)}function f0(i,t,e=!1){return i.phase!=="freePick"||i.freePickTaken||!(i.freePickOffers||[]).includes(t)?!1:(i.trinkets.includes(t)||i.trinkets.push(t),i.freePickTaken=!0,i.freePickOffers=[],i.shop=h0(i,e),i.rerollsUsedThisShop=0,i.pendingUpgrade=-1,i.phase="shop",!0)}function p0(i,t=!1){return i.phase!=="nightClear"?!1:(i.freePickOffers=[],i.freePickTaken=!0,i.shop=h0(i,t),i.rerollsUsedThisShop=0,i.pendingUpgrade=-1,i.phase="shop",!0)}function ph(i){return i.phase==="shop"&&i.pendingUpgrade===-1&&i.wallet>=al}function m0(i){if(!ph(i))return!1;i.wallet-=al,i.boughtAnythingInShop=!0,i.rerollsUsedThisShop=(i.rerollsUsedThisShop||0)+1;const t=i.shop.find(s=>s.kind==="seal"),e=new Set(i.shop.filter(s=>s.kind!=="seal").map(s=>s.id)),n=d0(i,e);return t&&n.push(t),i.shop=n,!0}function Sd(i,t,e){if(i.phase!=="shop")return{ok:!1};const n=i.shop[t];if(!n||n.sold||i.wallet<n.price)return{ok:!1};if(n.kind==="seal")return i.wallet-=n.price,n.sold=!0,i.boughtAnythingInShop=!0,{ok:!0,kind:"seal"};if(n.kind==="trinket"&&n.trinket)return i.wallet-=n.price,i.trinkets.push(n.trinket),n.sold=!0,i.boughtAnythingInShop=!0,{ok:!0,kind:"trinket",trinket:n.trinket};if(n.kind==="upgrade"){if(e===void 0)return i.pendingUpgrade=t,{ok:!0,kind:"upgrade"};const s=i.collection.find(a=>a.uid===e);if(!s)return{ok:!1};if(n.upgrade==="void"&&(!Xe[s.kind].risky||s.voidUpgrade))return{ok:!1};if(i.wallet-=n.price,n.upgrade==="safe")s.safeBonus=(s.safeBonus||0)+Bp;else{s.voidUpgrade=!0;for(const a of i.played)a.ticket.uid===s.uid&&(a.ticket.voidUpgrade=!0,a.squares.forEach((r,o)=>{r.isVoid=Ea(a.ticket,o,r)}))}return n.sold=!0,i.pendingUpgrade=-1,i.boughtAnythingInShop=!0,{ok:!0,kind:"upgrade"}}return{ok:!1}}function a2(i){i.pendingUpgrade=-1}function g0(i,t){return i.phase!=="shop"?!1:(i.pendingUpgrade=-1,i.night++,i.hand=[],i.discard=[],i.deck=i.collection.slice(),Ia(i,i.deck),$p(i,t),!0)}function Ar(i){return i.phase==="won"||i.phase==="lost"}function v0(i){return x0(i)}function x0(i){const t=i.roundsWon||0,e=i.nightsCleared||0,n=i.phase==="won"?1:0;return{rounds:t,nights:e,winBonus:n,total:t+e+n}}function mh(i){return!i.roundInfo.cheated||i.roundInfo.cheatRemoved?"none":i.trinkets.includes("mirror")?"obvious":"subtle"}function gh(i){return JSON.stringify(i)}function r2(i,t){const e=Xe[t.ticket.kind]??Xe.coffee,n=Array.isArray(i.trinkets)&&i.trinkets.includes("quarter");if(!Array.isArray(t.squares)||t.squares.length===0){const s=t.safe==="revealed"?"revealed":t.safe==="committed"?"committed":"covered",a=t.risky==="revealed"?"revealed":t.risky==="committed"?"committed":"covered",r=[{state:s,value:typeof t.safeValue=="number"?t.safeValue:e.sq1,roll:1,isVoid:!1,blocked:!1,symbol:e.sqSymbols[0]??null}];for(let o=1;o<e.squareCount;o++){const l=Vs(t.ticket,o),c=o===1&&t.riskyVoid?.01:o===1&&a==="revealed"&&!t.riskyVoid?.99:Li(i),d={state:o===1?a:"covered",value:br(t.ticket,o,!!t.marked,n),roll:c,isVoid:l.num>0&&c<l.num/l.den,blocked:o===1&&!!t.riskyBlocked,symbol:e.sqSymbols[o]??null};r.push(d)}t.squares=r;return}t.squares.length>e.squareCount&&(t.squares=t.squares.slice(0,e.squareCount));for(let s=0;s<t.squares.length;s++){const a=t.squares[s];typeof a.roll!="number"?s===0?(a.roll=1,a.isVoid=!1):a.state==="revealed"?a.roll=a.isVoid?.001:.999:(a.roll=Li(i),a.isVoid=Ea(t.ticket,s,a)):a.state!=="revealed"&&(a.isVoid=Ea(t.ticket,s,a)),a.symbol===void 0&&(a.symbol=e.sqSymbols[s]??null)}}function _0(i){if(!i)return null;try{const t=JSON.parse(i);if(!t||t.version!==1||!Array.isArray(t.hand)||!Array.isArray(t.collection))return null;typeof t.unpaidPenalty!="number"&&(t.unpaidPenalty=0),Array.isArray(t.activeUpgrades)||(t.activeUpgrades=[]),typeof t.rerollsUsedThisShop!="number"&&(t.rerollsUsedThisShop=0),typeof t.bigCombosThisRun!="number"&&(t.bigCombosThisRun=0),Array.isArray(t.freePickOffers)||(t.freePickOffers=[]),typeof t.freePickTaken!="boolean"&&(t.freePickTaken=t.phase==="shop"),Array.isArray(t.played)||(t.played=[]),t.teachingRun=!1;for(const e of t.played)r2(t,e);for(const e of t.played)if(!e.done){for(const n of e.squares)n.state==="committed"&&(n.state="covered");ih(e)}return t}catch{return null}}const o2=Object.freeze(Object.defineProperty({__proto__:null,BIG_COMBO_MARGIN:Qd,CALL_PENALTY:Ip,CALL_PENALTY_CALM:Dp,CALL_REWARD:kp,CHEAT_AMOUNT:sl,CHEAT_BASE_SPREAD:Ap,CHEAT_CHANCE:Lp,DEBTS:Tp,HEAVY_PURSE_BONUS:Fp,HEAVY_PURSE_MARGIN:Op,MARKED_VOID_PENALTY:nr,MAX_PLAYS:Up,MOVE_TEXT:Hp,OVERKILL_CAPS:Pp,OVERKILL_RATES:Cp,PRIZES:Rp,QUARTER_SQUARE_BONUS:Gp,REGULAR_TICKET_KINDS:e2,REROLL_PRICE:al,ROUNDS_PER_NIGHT:Mr,SEAL_PRICE:Np,STARTING_DECK:zp,SYMBOLS:Ji,SYMBOL_IDS:jd,TARGETS:wp,TARGET_SPREAD:Ep,TICKETS:Xe,TOTAL_NIGHTS:Zi,TRINKETS:th,TRINKET_IDS:rl,UPGRADE_PRICE:vd,UPGRADE_SAFE_BONUS:Bp,afterRound:c0,allSquaresRevealed:Jo,bankedSymbolCounts:Ba,buyItem:Sd,calculateStamps:v0,callIt:l0,callPenaltyFor:ol,callRewardFor:yr,canCall:o0,canCallIt:fh,canFinishTicket:Fa,canLockIn:uh,canPlay:Jp,canPlayTicket:rh,canRerollShop:ph,canScratchSquare:hl,canSecondLook:oh,cancelUpgradePick:a2,commitSquare:t0,committedSquare:e0,computeOverkill:dh,computeRoundScore:ii,computeStamps:x0,currentCleanValue:Ua,currentTicket:an,debtFor:xs,doubleInkBonus:ml,doubleInkIndex:lh,emptySymbolCounts:gl,ensureLastRollInHand:dl,ensureMarkedTicket:Tr,finishTicket:pl,formatMultiplier:vr,getTenseRiskyInfo:fl,handRiskBadge:qp,handSize:Wp,hasRevealedBeyondSq1:Ws,hasUpgrade:Da,isMarkedTicket:eh,isRiskyProtected:ul,isRunOver:Ar,isSquareVoid:Ea,isTeachingRound1:sh,leaveShop:g0,liveTicketBadge:Xp,lockIn:r0,maxPlays:Oa,money:Vp,newRun:ah,nextScratchableSquare:cl,openFreePick:u0,openShop:p0,openSymbolCounts:wr,overkillBankedCash:hh,overkillBankedSymbolCounts:vl,overkillHintFor:xd,overkillScoreRound:s0,parseRun:_0,playTicket:jp,projectedOverkillScore:a0,projectedRoundScore:ch,projectedTicketOutcome:Aa,rand:Li,rerollShop:m0,resolveCheatChoice:_d,revealSquare:n0,revealedCount:n2,rowPreviewText:Yp,safeRangeText:nh,scoreRound:Er,secondLookSwap:Qp,serializeRun:gh,squareBonusFor:br,squareIdFor:ll,squareIndex:Na,squareSymbolFor:Gs,squareVoidOdds:Vs,takeFreePick:f0,tellLevel:mh,ticketCountsForOverkill:zs,ticketHasScratchedRiskySquare:i0,yourTotal:gr},Symbol.toStringTag,{value:"Module"})),vh="void_ticket_duel_meta_v1",xl=[{id:"pocket",name:"Pocket Change",cost:4,desc:"Start each run with $3."},{id:"steady",name:"Steady Hand",cost:6,desc:"First ticket each night gets +$1 on its safe square. Not the marked ticket."},{id:"second",name:"Second Look",cost:6,desc:"Once per night, swap one ticket in hand for the next in the deck."},{id:"fair",name:"Fair Price",cost:8,desc:"Trinkets and ticket upgrades cost $2 less. Not the Clerk's Seal."},{id:"calm",name:"Calm Call",cost:5,desc:"A wrong cheat call costs $3 instead of $5."}],S0=Object.fromEntries(xl.map(i=>[i.id,i])),_l=["window","shelf","door"];function ir(){return{version:1,part:1,jacketRead:!1,markedScratched:!1,breakerFlipped:!1,receiptInDrawer:!1,receiptTaken:!1,receiptPinned:!1,oldTicketsScratched:{window:!1,shelf:!1,door:!1},safeDigits:{window:4,shelf:7,door:2},safeUnlocked:!1,terminalPattern:[!0,!1,!0],sealOwned:!1,lastRollUnlocked:!1,standDotPending:!1,cheatTipSeen:!1,introSeen:!1,tutorialDone:!1,stamps:0,upgrades:[],endings:[],trinketsOwned:[],wonNoShop:!1}}function xh(){try{const i=localStorage.getItem(vh);if(!i)return ir();const t=JSON.parse(i);if(!t||t.version!==1)return ir();const e=ir(),n=t.part!==void 0&&t.part>1||!!t.jacketRead||!!t.markedScratched||!!t.breakerFlipped||!!t.cheatTipSeen||(t.stamps??0)>0||Array.isArray(t.upgrades)&&t.upgrades.length>0||Array.isArray(t.endings)&&t.endings.length>0||Array.isArray(t.trinketsOwned)&&t.trinketsOwned.length>0;return{...e,...t,introSeen:t.introSeen!==void 0?!!t.introSeen:n,tutorialDone:t.tutorialDone!==void 0?!!t.tutorialDone:n,oldTicketsScratched:{...e.oldTicketsScratched,...t.oldTicketsScratched??{}},safeDigits:{...e.safeDigits,...t.safeDigits??{}},terminalPattern:Array.isArray(t.terminalPattern)&&t.terminalPattern.length===3?[!!t.terminalPattern[0],!!t.terminalPattern[1],!!t.terminalPattern[2]]:e.terminalPattern,upgrades:Array.isArray(t.upgrades)?t.upgrades:[],endings:Array.isArray(t.endings)?t.endings:[],trinketsOwned:Array.isArray(t.trinketsOwned)?t.trinketsOwned:[]}}catch{return ir()}}function vn(i){try{localStorage.setItem(vh,JSON.stringify(i))}catch{}}function _a(i){return i.oldTicketsScratched.window&&i.oldTicketsScratched.shelf&&i.oldTicketsScratched.door}function M0(i){return _l.map(t=>String(i.safeDigits[t])).join("")}function Md(i){return i.map(t=>t?"UP":"DOWN").join(" · ")}function y0(i,t){const e=S0[t];return!e||i.upgrades.includes(t)||i.stamps<e.cost?!1:(i.stamps-=e.cost,i.upgrades.push(t),!0)}function yd(i,t){i.trinketsOwned.includes(t)||i.trinketsOwned.push(t)}function bd(i,t){i.endings.includes(t)||i.endings.push(t)}function l2(i,t){return i.part===1?i.jacketRead?i.markedScratched?i.breakerFlipped?null:"breaker":null:"jacket":i.part===2?t==="receipt_board"||!i.receiptInDrawer&&!i.receiptTaken&&!i.receiptPinned?null:i.receiptInDrawer?"drawer":i.receiptTaken&&!i.receiptPinned?"receipt_board":_a(i)?i.safeUnlocked?null:"safe":i.oldTicketsScratched.window?i.oldTicketsScratched.shelf?"ticket_door":"ticket_shelf":"ticket_window":i.part===3?t==="terminal"||!i.sealOwned||i.lastRollUnlocked?null:"terminal":null}function c2(i,t,e){if(i==="jacket")return t.markedScratched?t.breakerFlipped?"Power is back on the right wall.":"Flip the breaker on the left wall.":"Look for my red mark on a ticket at the counter.";if(i==="breaker")return t.jacketRead?t.markedScratched?t.breakerFlipped?e==="receipt_board"?"He locked the board. Wait until next shift.":"Catch him cheating at the counter and take his receipt.":"Throw the main handle to light the right wall.":"Scratch my red-marked ticket at the counter first.":"Check the jacket on the stool first.";if(i==="drawer")return t.receiptInDrawer?"Take his torn receipt and pin it to the receipt board.":t.part===2&&!t.receiptTaken&&!t.receiptPinned?"Catch him cheating at the counter to make him slide his receipt.":"Empty steel tray.";if(i==="receipt_board")return e==="receipt_board"?"Shut down by The Collector until your next run.":t.breakerFlipped?t.receiptTaken&&!t.receiptPinned?"Pin the torn receipt here.":t.receiptPinned?_a(t)?t.safeUnlocked?"Order matched: window, shelf, door.":"Enter window, shelf, door on the safe keypad.":"Scratch the three old tickets: window, shelf, door.":"Catch him cheating at the counter and take his receipt.":"Too dark to read. Cut the lock on the breaker first.";if(i==="ticket_window"||i==="ticket_shelf"||i==="ticket_door"){const n=i.replace("ticket_","");return t.receiptPinned?t.oldTicketsScratched[n]?_a(t)?t.safeUnlocked?"Digit logged: "+t.safeDigits[n]+".":"Enter window, shelf, door on the safe keypad.":"Scratch the remaining old ticket: "+_l.filter(a=>!t.oldTicketsScratched[a]).join(", ")+".":"Rub off the foil to reveal the hidden digit.":"Pin his torn receipt to the right-wall board first."}return i==="safe"?t.receiptPinned?_a(t)?t.safeUnlocked?e==="terminal"?"He locked the terminal. Buy the Clerk's Seal next shift.":t.sealOwned?t.lastRollUnlocked?"Ledger pattern: "+Md(t.terminalPattern)+".":"Take the seal to the lottery terminal on the right wall.":"Buy the Clerk's Seal in the shop ($10).":"Enter window, shelf, door on the keypad.":"Scratch all three old tickets first.":"Find the ticket order on the receipt board first.":i==="terminal"?e==="terminal"?"Shut down by The Collector until your next run.":t.safeUnlocked?t.sealOwned?t.lastRollUnlocked?"Last Roll printed. Play it on Night 3, Round 3.":"Match the ledger switches ("+Md(t.terminalPattern)+") to print Last Roll.":"Needs the Clerk's Seal from the shop ($10).":"Locked. Find the switch pattern in the drop safe.":i==="shift_log"?"Spend stamps on permanent upgrades, or check your progress.":i==="door"?t.lastRollUnlocked?"Play Last Roll on Night 3, Round 3 to break the debt.":"Bolted shut. Paying him won't unlock it.":""}function b0(i){const e=[...[["Read the clerk's jacket note",i.jacketRead],["Scratch the red-marked ticket",i.markedScratched],["Flip the left-wall breaker",i.breakerFlipped],["Take the torn receipt",i.receiptTaken||i.receiptPinned],["Pin the receipt to the board",i.receiptPinned],["Scratch all three old tickets",_a(i)],["Unlock the drop safe",i.safeUnlocked],["Acquire the Clerk's Seal",i.sealOwned],["Print Last Roll on the terminal",i.lastRollUnlocked]].map(([s,a])=>({group:"PUZZLE",label:a?s:"???",done:a})),{group:"ENDINGS",label:"Paid in Full (normal win)",done:i.endings.includes("paid")},{group:"ENDINGS",label:"Void the Debt (real ending)",done:i.endings.includes("void")},{group:"ENDINGS",label:"Dawn Never Comes (loss)",done:i.endings.includes("dawn")},{group:"TRINKETS",label:"Lucky Penny",done:i.trinketsOwned.includes("penny")},{group:"TRINKETS",label:"Cracked Mirror",done:i.trinketsOwned.includes("mirror")},{group:"TRINKETS",label:"Heavy Purse",done:i.trinketsOwned.includes("purse")},{group:"TRINKETS",label:"Spare Roll",done:i.trinketsOwned.includes("roll")},{group:"TRINKETS",label:"Void Ashtray",done:i.trinketsOwned.includes("ashtray")},{group:"TRINKETS",label:"Weighted Quarter",done:i.trinketsOwned.includes("quarter")},{group:"TRINKETS",label:"Scratched Loupe",done:i.trinketsOwned.includes("loupe")},{group:"TRINKETS",label:"Double Ink",done:i.trinketsOwned.includes("ink")},{group:"TRINKETS",label:"Chain Key",done:i.trinketsOwned.includes("chain")},{group:"TRINKETS",label:"Counter Bell",done:i.trinketsOwned.includes("bell")},...xl.map(s=>({group:"UPGRADES",label:s.name,done:i.upgrades.includes(s.id)})),{group:"CHALLENGE",label:"Win a run without buying anything",done:i.wonNoShop}],n=e.filter(s=>s.done).length;return{items:e,done:n,total:e.length}}const d2=Object.freeze(Object.defineProperty({__proto__:null,META_KEY:vh,SAFE_ORDER:_l,UPGRADES:xl,UPGRADE_BY_ID:S0,allOldTicketsScratched:_a,buildChecklist:b0,buyPermanentUpgrade:y0,clerkHintForObject:c2,defaultMeta:ir,getNextPuzzleMarker:l2,loadMeta:xh,patternText:Md,recordEnding:bd,recordTrinket:yd,safeCodeString:M0,saveMeta:vn},Symbol.toStringTag,{value:"Module"}));function T0(i){const t=(i*73856093^369609)>>>0;return String(1e5+t%9e5)}function w0(i){return'<img class="tart ticket-img" src="./art/tickets/'+i+'.png" alt="" decoding="async" />'}function wc(i){return i==="seal"||i.kind==="seal"||i.id==="seal"?'<img class="shop-obj-img" src="./art/trinkets/seal.png" alt="" decoding="async" />':i.kind==="trinket"&&i.trinket?u2(i.trinket):'<img class="shop-obj-img" src="./art/trinkets/upgrade.png" alt="" decoding="async" />'}function h2(){return'<img class="shop-obj-img" src="./art/trinkets/reroll.png" alt="" decoding="async" />'}function u2(i){return'<img class="shop-obj-img" src="./art/trinkets/'+i+'.png" alt="" decoding="async" />'}const Td="void_ticket_duel_run_v1",E0="void_ticket_duel_settings_v1",A0="Beat my number with your tickets. Lock in when you're done.",It=new YS;let V=null,tn=null,Do=null,at=xh(),L=ah(),cn=!0;const or=[{kicker:"EXIT 44 · 3:00 AM",speaker:"",text:"Your first night shift at Exit 44.",durationMs:5e3,cta:"TAP TO CONTINUE"},{kicker:"CLUNK",speaker:"",text:"The back door locks behind you.",durationMs:4500,cta:"TAP TO CONTINUE"},{kicker:"PASS-THROUGH DRAWER",speaker:"THE COLLECTOR",text:'"You owe me. Three nights to pay. Beat my number and you get paid."',quote:!0,showTicket:!0,showDebt:!0,durationMs:8500,cta:"TAP TO PLAY"}];let We=null,Ds=!1,lr=0,gi=null,ze=!1,ke=null,xi=0,Wn=!1,Sa=!1,To="upgrades",ps="",pa="",cs=[!1,!1,!1],ma="",zn=null,Ri=null,vs=null,No=0,Ns=!1,wd=0,cr=0;function Sl(){cr&&(window.clearTimeout(cr),cr=0)}function Ec(i,t){Sl(),cr=window.setTimeout(()=>{cr=0;const e=an(L);e&&e.ticket.uid===t&&Fa(L)&&C0()},i)}let Qo=null,Uo=null,Oo=null,Qa=0,wo=0,bf=0,Tf=0;const wf=[i=>"Nice try, clerk. My ink's dry. That'll be $"+i+".",i=>"Seeing smudges where there aren't any? Pay up — $"+i+".",i=>"Clean print. Sloppy eyes. Hand over $"+i+".",i=>"You're jumpy tonight, clerk. That guess costs $"+i+"."],qi={sound:!0},dt=i=>document.getElementById(i),Qt=Vp,oe=i=>i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function f2(){try{const i=localStorage.getItem(E0);i&&Object.assign(qi,JSON.parse(i))}catch{}It.setMuted(!qi.sound)}function p2(){try{localStorage.setItem(E0,JSON.stringify(qi))}catch{}}function R0(){try{const i=_0(localStorage.getItem(Td));return i&&!Ar(i)?i:null}catch{return null}}function si(){try{Ar(L)?localStorage.removeItem(Td):localStorage.setItem(Td,gh(L))}catch{}}function Rn(){vn(at),si()}function Ra(){return at.part===1&&at.jacketRead&&!at.markedScratched}function _h(){return at.part===2&&!at.receiptInDrawer&&!at.receiptTaken&&!at.receiptPinned&&L.shutdownTarget!=="receipt_board"}function Ef(){return at.part===3&&!at.sealOwned&&L.shutdownTarget!=="terminal"}function Gn(i,t,e){vs={title:i,sub:t,tone:e},No&&window.clearTimeout(No),Ed(),No=window.setTimeout(()=>{vs=null,Ed()},3200)}function Ed(){const i=dt("punch-banner");if(!i)return;const t=!!vs&&!cn&&We===null;if(document.body.classList.toggle("has-punch",t),!t||!vs){i.hidden=!0;return}i.hidden=!1,i.className="punch-banner tone-"+vs.tone,i.innerHTML='<div class="pb-title">'+oe(vs.title)+'</div><div class="pb-sub">'+oe(vs.sub)+"</div>"}function Nn(){if(!V)return;const i={};for(const e of _l)at.oldTicketsScratched[e]&&(i[e]=String(at.safeDigits[e]));const t={breakerOn:at.breakerFlipped,rightLampOn:at.breakerFlipped,receiptInDrawer:at.receiptInDrawer,receiptPinned:at.receiptPinned,safeUnlocked:at.safeUnlocked,terminalSwitches:at.lastRollUnlocked?at.terminalPattern:cs,terminalDark:L.endingOutcome==="void",doorUnlocked:L.endingOutcome==="void",scratchedTickets:i,activeMarker:null};V.setRoomState(t)}function Ad(){if(!Ar(L)||L.stampsPaid)return;Ri=L.phase==="lost"?"dawn":L.endingOutcome==="void"?"void":"paid";const i=v0(L);if(at.stamps+=i.total,L.stampsPaid=!0,L.lastStampBreakdown=i,L.phase==="lost")L.endingOutcome="dawn",bd(at,"dawn");else if(L.phase==="won"){const t=L.endingOutcome==="void"?"void":"paid";L.endingOutcome=t,bd(at,t),L.boughtAnythingInShop||(at.wonNoShop=!0)}Rn(),Nn()}let mi="",Fo=!0,dr="";function sn(i,t=!0){mi=i,Fo=t,dr=L.phase;const e=dt("intercom-text");if(e){if(dt("intercom").hidden=!mi,e.innerHTML="",t){const n=document.createElement("b");n.textContent=Zo+": ",e.appendChild(n)}e.appendChild(document.createTextNode(t?'"'+i+'"':i)),t&&i&&qi.sound&&(It.playRadioSquelch(),V==null||V.pulseIntercom())}}function _s(){mi="",dr="";const i=dt("intercom");i&&(i.hidden=!0)}function Sh(i){return null}function m2(){const i=L.phase,t=Sh();if(t!==null)mi=t,Fo=!0,dr=i;else if(i==="shop"||i==="freePick"||i==="nightClear"||i==="lost"||i==="won"||i==="roundResult")dr!==i&&(mi="");else{const s=a=>a==="scratching"?"roundStart":a;mi&&s(dr)!==s(i)&&(mi="")}const e=dt("intercom-text"),n=cn||ze||We!==null||!mi;if(dt("intercom").hidden=n,e.innerHTML="",!n){if(Fo){const s=document.createElement("b");s.textContent=Zo+": ",e.appendChild(s)}e.appendChild(document.createTextNode(Fo?'"'+mi+'"':mi))}}function g2(){tn=new Mf({surface:dt("stage"),ticketKey:()=>{const i=an(L);return L.night+":"+L.round+":"+L.played.length+":"+(i?i.ticket.uid:-1)},canScratch:i=>!cn&&!ze&&!Ns&&hl(L,i),commit:i=>{const t=t0(L,i);return t&&si(),t},finish:i=>{const t=i,e=t!=="sq0",n=e?fl(L):null,s=a=>{Ns=!1;const r=n0(L,t);if(!r){ye();return}const o=an(L);if(r.lastRollTriggered){It.playThunder(),It.playVoidBust(),V==null||V.punchCamera(),Gn("LAST ROLL","The Collector's ticket is voided. The debt is broken.","void"),sn("What did you just print?",!0),Rn(),ye(),o&&Ec(1500,o.ticket.uid);return}if(r.markedLockOpened){Oo=o?o.ticket.uid:null,at.markedScratched=!0,vn(at),Nn(),It.playSafeClunk(),r.voided?(Qo=o?o.ticket.uid:null,a?It.playTenseVoidSnap():It.playVoidBust(),V==null||V.punchCamera(),Gn("SOMETHING CLICKED","Marked Void! -$5 wallet. Something clicked inside the booth.","red"),sn("Marked Void. -$5 from your wallet. Something clicked inside the booth.",!1)):(It.playRelicSpark(),a?It.playTenseWinPayoff():It.playReveal(1,"jackpot"),Gn("SOMETHING CLICKED","Double marked bonus! Something clicked inside the booth.","gold"),sn("Double marked bonus. Something clicked inside the booth.",!1)),Rn(),ye(),r.allDone&&o&&Ec(r.voided?1150:1500,o.ticket.uid);return}if(Uo=o?{uid:o.ticket.uid,idx:r.sqIndex}:null,r.voided)Qo=o?o.ticket.uid:null,It.playStampSlam(),a?(It.setTenseDrop(!1),It.playTenseVoidSnap()):It.playVoidBust(),V==null||V.punchCamera(),Gn("VOID · TICKET LOST",r.ashtrayTriggered?"Void Ashtray salvages +$5 total & +$3 cash.":"This ticket is wiped. Banked tickets stay safe.","void"),sn(r.ashtrayTriggered?"Void — Void Ashtray pays +$5 to your total and +$3 cash.":"Void. That ticket is worth nothing.",a);else if(a&&e)It.setTenseDrop(!1),It.playTenseWinPayoff(),V==null||V.punchCamera(),Gn("CLUTCH HIT! +$"+r.value,r.sqIndex===3?"Square 4 hits big!":"Clean scratch — you beat his number!","gold"),sn("...Lucky scratch.",!0);else{const l=r.sqIndex===0?1:r.sqIndex===1?2:r.sqIndex===2?4:6;It.playReveal(l,r.sqIndex===3?"jackpot":"cash"),r.blocked&&(o!=null&&o.note)?sn(o.note,!1):r.blocked&&sn("Lucky Penny kept that scratch safe.",!1)}if(Rn(),ye(),r.allDone&&o&&o.ticket.kind!=="lastRoll"){const l=r.voided?a?1150:900:1500;Ec(l,o.ticket.uid)}};if(e&&(n!=null&&n.tense)){Ns=!0,It.setTenseDrop(!0),V==null||V.setCollectorLean(!0),ye(),window.clearTimeout(wd),wd=window.setTimeout(()=>s(!0),800);return}s(!1)},onScrape:i=>It.updateScrape(i),onScrapeEnd:()=>It.stopScrape()}),Do=new Mf({surface:dt("stand-action"),ticketKey:()=>"old:"+(ke?ke.id:"none"),canScratch:i=>ze&&at.receiptPinned&&i.startsWith("old_")&&!at.oldTicketsScratched[i.replace("old_","")],commit:()=>!0,finish:i=>{const t=i.replace("old_","");!at.receiptPinned||at.oldTicketsScratched[t]||(at.oldTicketsScratched[t]=!0,vn(at),It.playReveal(1,"symbol"),Nn(),Gn("DIGIT REVEALED: "+at.safeDigits[t],"Old ticket ("+t.toUpperCase()+") scratched.","gold"),gn())},onScrape:i=>It.updateScrape(i),onScrapeEnd:()=>It.stopScrape()})}function C0(){Sl();const i=an(L),t=!!(i!=null&&i.voided),e=(i==null?void 0:i.ticket.kind)==="lastRoll";if(pl(L),e){_s(),It.playDeadbolt(),It.playRadioSquelch(),V==null||V.punchCamera(),Ad(),Rn(),ye();return}const n=Oo!==null&&!!i&&Oo===i.ticket.uid;if(Oo=null,t&&!n&&_s(),Qo=null,!t&&L.played.length){const s=L.played[L.played.length-1],a=Er(L),r=a.score,o=r-L.roundInfo.target;if(s.ticket.kind==="skim"?sn("Skim. My number drops by $4.",!1):s.ticket.kind==="hotroll"&&Ws(s)?sn("Hot Roll hits! His number drops by $3.",!1):s.ticket.kind==="carbon"&&s.copiedFrom&&sn("Carbon Copy! Added +$"+s.copiedFrom+" from your last ticket.",!1),!n&&o>=Qd){It.playCashOut(!0),V==null||V.punchCamera();const l=dt("stat-you");l==null||l.classList.remove("combo-surge"),l==null||l.offsetWidth,l==null||l.classList.add("combo-surge"),window.clearTimeout(bf),bf=window.setTimeout(()=>{var c;return(c=dt("stat-you"))==null?void 0:c.classList.remove("combo-surge")},1400),Gn("BIG COMBO!","Score "+Qt(r)+" ("+vr(a.multHalves)+") blows past "+Qt(L.roundInfo.target)+" ("+o+" OVER)!","gold")}}Rn(),ye()}function xr(i,t="sym-svg"){return i==="mug"?'<svg class="'+t+'" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9h10v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9z" fill="currentColor"/><path d="M15 10.5h2.2a2.3 2.3 0 0 1 0 4.6H15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><path d="M8.2 6.8c0-1.4 1.3-1.4 1.3-2.8M11.8 6.8c0-1.4 1.3-1.4 1.3-2.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>':i==="pump"?'<svg class="'+t+'" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h9a1.5 1.5 0 0 1 1.5 1.5V20h-12V5.5A1.5 1.5 0 0 1 5 4z" fill="currentColor"/><rect x="6.5" y="6.5" width="6" height="4.2" rx="0.6" fill="#e6d7b4"/><path d="M15.5 8.5h1.8a1.7 1.7 0 0 1 1.7 1.7v5.3a1.5 1.5 0 0 0 1.5 1.5h0.5v-5.5l-1.6-1.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><rect x="3" y="19.2" width="13" height="2" rx="0.6" fill="currentColor"/></svg>':i==="key"?'<svg class="'+t+'" viewBox="0 0 24 24" aria-hidden="true"><circle cx="7.8" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="7.2" cy="12" r="1.2" fill="currentColor"/><path d="M12 12h9.2M17.2 12v3.2M20.2 12v2.4" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>':'<svg class="'+t+'" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.8 5.9 6.5.8-4.8 4.5 1.2 6.4L12 17l-5.7 3.1 1.2-6.4-4.8-4.5 6.5-.8L12 2.5z" fill="currentColor"/><circle cx="12" cy="12.2" r="1.8" fill="#e6d7b4"/></svg>'}function v2(){var p;const i=Ba(L),t=wr(L),e=an(L),n=!!(e&&!e.done&&!e.voided&&e.ticket.kind!=="lastRoll"&&((p=e.squares[0])==null?void 0:p.state)==="revealed"),s=ch(L),a=Er(L),r=n?s:a,o=r.score>s.effectiveTarget,l=jd.map(m=>{const x=i[m],T=t[m],y=x+T,E=x>=4?" tier-strip":x===3?" tier-triple":x===2?" tier-pair":y>=2?" tier-pending":"";return'<div class="sym-cell sym-'+m+E+'" title="'+Ji[m].name+" ($"+Ji[m].bonus+' match)">'+xr(m,"sym-svg")+'<span class="sym-cnt">'+x+"</span>"+(T>0?'<span class="sym-open" title="On open ticket (not yet banked)">+'+T+"</span>":"")+"</div>"}).join(""),c=n?"IF BANKED":"SCORE",d=a0(L),h=s0(L),f=o?dh((n?d:h).score,d.effectiveTarget,L.night):null,v=f?'<span class="tally-overkill'+(f.capped?" is-max":"")+(f.overkill>0?" has-cash":"")+'" id="tally-overkill">OVERKILL +'+Qt(f.overkill)+(f.capped?" MAX":"")+"</span>":"";return'<div class="symbol-tally-bar'+(f?" has-overkill":"")+'" id="symbol-tally"><div class="tally-main"><div class="tally-syms">'+l+'</div><div class="tally-score'+(o?" beats":"")+(n?" is-proj":"")+(f?" has-ok":"")+'" id="tally-score"><span class="ts-top"><span class="ts-lbl">'+c+'</span><span class="ts-val" id="tally-score-val">'+Qt(r.score)+'</span><span class="ts-mult" id="tally-mult">'+vr(r.multHalves)+"</span></span>"+v+"</div></div>"+'<div class="tally-key" id="tally-match-key"><span class="tk-part">2 SAME +0.5x · 3 SAME +1x</span><span class="tk-sep"> · </span><span class="tk-part">4 SAME +2x · ALL 4 KINDS +0.5x</span></div>'+"</div>"}function P0(i){const t=[];return i.safeBonus&&t.push("+$"+i.safeBonus+" SQ 1"),i.voidUpgrade&&t.push("LOWER RISK"),t.join(" · ")}function x2(){var d,h;dt("stat-night").textContent="Night "+L.night+" · Round "+L.round;const i=L.phase==="scratching"?an(L):null,e=!!(i&&((d=i.squares[0])==null?void 0:d.state)==="revealed"&&!i.voided&&i.ticket.kind!=="lastRoll")?ch(L):null,n=L.phase==="roundResult"&&L.lastRound?L.lastRound.total:Er(L).score,s=document.getElementById("stat-open");s&&(e&&L.phase==="scratching"?(s.textContent="→"+Qt(e.score),s.classList.toggle("beats",e.score>e.effectiveTarget),s.hidden=!1):(s.textContent="",s.classList.remove("beats"),s.hidden=!0));const a=dt("stat-you");if(Qa>=0&&n>Qa&&(L.phase==="roundStart"||L.phase==="scratching")){const u=Qa,f=n-u,v=Math.min(620,Math.max(240,f*22)),_=performance.now();let p=u,m=0;cancelAnimationFrame(wo);const x=T=>{const y=Math.min(1,(T-_)/v),E=1-Math.pow(1-y,3),M=Math.round(u+f*E);M!==p&&(a.textContent=Qt(M),M-p>=Math.max(1,Math.floor(f/8))&&It.playCashRoll(m++,f>=16),p=M),y<1?wo=requestAnimationFrame(x):(Qa=n,a.textContent=Qt(n))};a.textContent=Qt(u),wo=requestAnimationFrame(x)}else cancelAnimationFrame(wo),Qa=n,a.textContent=Qt(n);const r=L.phase==="roundResult"&&L.lastRound?L.lastRound.target:L.roundInfo.target;dt("stat-his").textContent=Qt(r);const o=!L.teachingRun||L.roundsWon>0||L.phase==="roundResult"&&!!((h=L.lastRound)!=null&&h.won),l=dt("stat-wallet-box");l&&(l.hidden=!o);const c=Qt(L.wallet)+" of "+Qt(xs(L.night))+(L.unpaidPenalty>0?" (−$"+L.unpaidPenalty+")":"");dt("stat-wallet").textContent=c}function _2(){const i=L.roundInfo,t=mh(L);let e="rm-ticket";t==="subtle"&&(e+=" wet"),t==="obvious"&&(e+=" wet obvious");const n=i.cheatRemoved;return n&&(e+=" caught"),L.lastRollPlayed&&(e+=" voided-house"),'<div class="'+e+'" id="rm-ticket"><div class="t-edge">'+oe(Zo)+" · HOUSE TICKET · SERIAL "+T0(L.night*10+L.round)+'</div><div class="rm-head"><span>'+oe(Zo)+"'S TICKET</span><span>"+(L.lastRollPlayed?"VOIDED":n?"CHEAT CAUGHT":t==="obvious"?'<span class="tell-flag">WET INK · CHEATING</span>':"BEAT MY NUMBER")+'</span></div><div class="beat"><div class="lbl">BEAT THIS</div><div class="foilbox">'+(t!=="none"?'<span class="wet-ink-smear" aria-hidden="true"></span>':"")+'<div class="big">'+(L.lastRollPlayed?"VOID":Qt(i.target))+'</div></div></div><div class="prize"><div class="lbl">YOU WIN</div><div class="foilbox won"><div class="big">'+Qt(i.prize)+"</div></div></div>"+(i.move!=="plain"?'<div class="rm-move">'+oe(Hp[i.move])+"</div>":"")+"</div>"}function S2(i){const t=L.played[i],e=i>=Oa(L);if(!t)return'<div class="slot'+(e?" closed":"")+'">'+(e?"NO TICKET":"TICKET "+(i+1))+"</div>";const n=Xe[t.ticket.kind];if(!t.done)return'<div class="slot filled current'+(t.voided?" voided":"")+'"><span class="sn">'+oe(n.name.toUpperCase())+'</span><span class="sx">'+(t.voided?"VOID":"SCRATCHING")+"</span></div>";const s=lh(L)===i,a=t.value+(s?5:0),r=[t.doubled?"DOUBLED":"",t.halved?"HALVED":"",t.comboTag||"",s?"DOUBLE INK +$5":"",t.ticket.kind==="skim"&&!t.voided?"HIS NUMBER -$4":"",t.ticket.kind==="pump"&&!t.voided?"DOUBLES NEXT":"",t.ticket.kind==="fuse"&&!t.voided?"BLOCKS A VOID":"",t.ticket.kind==="tab"&&!t.voided?"NEXT +$3":""].filter(Boolean).join(" · ");return'<div class="slot filled'+(t.voided?" voided":"")+'"><span class="sn">'+oe(n.name.toUpperCase())+'</span><span class="sv">'+(t.voided?"VOID":Qt(a))+'</span><span class="sx">'+oe(r)+"</span></div>"}function M2(i,t){const e=ll(t),n=i.squares[t],s=n.state,a=Xe[i.ticket.kind],r=t>0&&a.risky,o=Uo&&Uo.uid===i.ticket.uid&&Uo.idx===t;let l="sq";r&&i.marked&&(l+=" marked-sq");let c="";if(s==="revealed"){if(i.ticket.kind==="lastRoll")l+=" lastroll-face",c='<span class="face"><span class="big">VOID DEBT</span><span class="small">LEDGER WIPED</span></span>';else if(n.isVoid&&!n.blocked)l+=" void",c='<span class="face"><span class="big">VOID</span>'+(i.marked?'<span class="small">−$5 MARK</span>':"")+"</span>";else if(t===0){l+=" safe-face"+(i.voided?" wiped":"")+(o&&!i.voided?" just-revealed":"");const f=Gs(i,t),v=f?'<span class="sq-sym sym-'+f+'" title="'+Ji[f].name+'">'+xr(f,"sym-svg")+"</span>":"";c='<span class="face"><span class="big">'+Qt(n.value)+'</span><span class="sq-sym-row">'+v+'<span class="small">'+(i.voided?"WIPED":i.steadyApplied?"SAFE +$1":"SAFE")+"</span></span></span>"}else{l+=" bonus"+(n.blocked?" blocked":"")+(i.voided?" wiped":"")+(o&&!i.voided?" just-revealed":"");const f=Gs(i,t),v=f?'<span class="sq-sym sym-'+f+'" title="'+Ji[f].name+'">'+xr(f,"sym-svg")+"</span>":"";c='<span class="face"><span class="big">+$'+n.value+'</span><span class="sq-sym-row">'+v+'<span class="small">'+(i.voided?"WIPED":n.blocked?"BLOCKED":i.marked?"2× MARK":"CLEAN")+"</span></span></span>"}return'<div class="sq-wrap"><div class="'+l+'">'+c+"</div>"+Af(i,t)+"</div>"}const d=hl(L,e)||s==="committed",h=!d;t===0?c=i.ticket.kind==="lastRoll"?'<span class="face"><span class="big">VOID</span><span class="small">LAST ROLL</span></span>':'<span class="face"><span class="big">'+Qt(n.value)+'</span><span class="small">SAFE</span></span>':n.isVoid&&!n.blocked?c='<span class="face"><span class="big">VOID</span></span>':c='<span class="face"><span class="big">+$'+n.value+"</span></span>";let u="";if(!h&&s==="covered"&&r){const f=ul(L);if(f==="penny")u='<span class="foil-odds safe" aria-hidden="true"><b>SAFE</b><span>PENNY</span></span>';else if(f==="fuse")u='<span class="foil-odds safe" aria-hidden="true"><b>SAFE</b><span>FUSE</span></span>';else{const v=Vs(i.ticket,t);v.num>0&&(u='<span class="foil-odds '+(v.num/v.den>=.5?"high":"mid")+'" aria-hidden="true"><b>'+v.num+" IN "+v.den+"</b><span>VOID</span></span>")}}return l+=(h?" locked":" next-up")+(s==="committed"?" committed":""),'<div class="sq-wrap"><div class="'+l+'"'+(d||h?' data-scratch="'+e+'"':"")+">"+c+(d||h?'<canvas class="foil-layer" aria-hidden="true"></canvas>':"")+u+(r&&i.marked&&d?'<span class="red-mark-ring" aria-hidden="true"></span>':"")+"</div>"+Af(i,t)+"</div>"}function Af(i,t){if(i.ticket.kind==="lastRoll")return'<div class="sq-label lastroll-lbl"><b>LAST ROLL</b><span>Voids debt</span></div>';const e=i.squares[t],n=Xe[i.ticket.kind];return t===0?'<div class="sq-label"><b>SAFE</b><span class="sq-cash">$'+e.value+"</span></div>":n.risky?'<div class="sq-label"><b>SQ '+(t+1)+'</b><span class="sq-cash">+$'+e.value+"</span></div>":'<div class="sq-label"><b>SAFE</b><span class="sq-cash">+$'+e.value+"</span></div>"}function y2(i){var y;const t=Xe[i.ticket.kind],e=Xp(L,i),n=i.squares.length,s=Ua(i),a=((y=i.squares[0])==null?void 0:y.state)==="revealed",r=a&&!i.voided&&i.ticket.kind!=="lastRoll"?Aa(L,L.current,s,Ws(i)).value:0;let o="";i.ticket.kind==="lastRoll"&&a?o='<div class="ticket-actions"><button type="button" class="btn lastroll-btn" id="done-btn">VOID THE DEBT</button></div>':i.voided?o='<div class="ticket-actions"><button type="button" class="btn alt" id="done-btn">SET IT DOWN ($0)</button></div>':Fa(L)&&(o='<div class="ticket-actions"><button type="button" class="btn bank-btn" id="done-btn"><span class="bank-kicker">STAMP &amp; KEEP</span><span class="bank-main">BANK TICKET ('+Qt(r)+")</span></button></div>");const l=fl(L),c=i.voided&&Qo===i.ticket.uid,d=(i.voided?" voided":"")+(c?" ticket-blackout":"")+(i.marked?" marked-ticket":"")+(l!=null&&l.tense?" tense-ticket":"")+(Ns?" tense-revealing":""),h=t.power||(i.ticket.kind==="lastRoll"?"Voids his ticket & wipes the entire debt.":"");let u="";if(l!=null&&l.tense){const E=l.protectedBy?"PROTECTED · "+(l.protectedBy==="penny"?"LUCKY PENNY":"SPARE FUSE"):l.odds.num+" IN "+l.odds.den+" VOID",M=l.reason==="beat-target"?"NEED +$"+l.shortBy+" TO BEAT $"+l.target:"FINAL SQUARE · BIG PAYOUT +$"+l.nextGain;u='<div class="tense-odds-banner'+(l.protectedBy?" safe-shield":"")+'"><div class="to-need">'+oe(M)+'</div><div class="to-big">'+oe(E)+'</div><div class="to-sub">'+(Ns?"HOLD YOUR BREATH...":"SCRATCH FOR +$"+l.nextGain+" OR BANK TICKET")+"</div></div>"}const f=n===1?"squares single":n===2?"squares two-sq":"squares four-sq",v=i.squares.map((E,M)=>M2(i,M)).join(""),_=i.ticket.kind==="lastRoll"||!i.voided&&(!t.risky||e.text==="ALL CLEAN"||e.text==="SAFE · PENNY"||e.text==="SAFE · FUSE"),p=u||(h?'<div class="power-line">'+oe(h)+"</div>":""),m=i.openedWhileAhead&&i.ticket.kind!=="lastRoll"&&!i.voided?xd(i)||"OVERKILL QUALIFIED":null,x=m?" overkill-hint "+(xd(i)?t.risky?"is-risky":"is-safe":"is-qualified"):"",T=m?oe(m):i.marked?"CLERK'S RED MARK · 2× RISKY SQUARES · VOID −$5":i.ticket.kind==="lastRoll"?"TERMINAL #04 · BLACK ROLL · VOID THE DEBT":"VOID TICKET · SCRATCH LEFT TO RIGHT · BANK ANYTIME";return'<div class="play-ticket k-'+i.ticket.kind+d+'" id="play-ticket"><div class="t-edge'+x+'"'+(m?' id="overkill-hint"':"")+">"+T+'</div><div class="play-head"><span class="t-art">'+w0(i.ticket.kind)+"</span><strong>"+oe(t.name.toUpperCase())+"</strong>"+(i.voided?'<span class="void-blackout-stamp" aria-hidden="true">VOID</span>':_?'<span class="t-badge '+e.cls+'">'+oe(e.text)+"</span>":"")+'</div><div class="t-sub"><span>TICKET '+L.played.length+" OF "+Oa(L)+(i.marked?" · RED MARK 2×":"")+"</span><span>ON THIS TICKET: "+Qt(r)+"</span></div>"+p+'<div class="'+f+'">'+v+"</div>"+o+"</div>"}function b2(i,t){const e=Xe[i.kind],n=P0(i),s=eh(L,i),a=Wn&&i.kind==="lastRoll",r=!rh(L,i)||a,o=L.trinkets.includes("quarter"),l=qp(i),c=e.power?' title="'+oe(e.name+": "+e.power)+'"':"",d=Array.from({length:e.squareCount},(h,u)=>'<i class="foil-mini'+(u>0&&s&&e.risky?" marked-foil":"")+'"></i>').join("");return'<button type="button" class="hand-card k-'+i.kind+(s?" marked-card":"")+(Wn&&!a?" swap-pick":"")+'" data-hand="'+t+'" data-kind="'+i.kind+'"'+c+(r?" disabled":"")+">"+(s?'<span class="marked-stamp">RED MARK</span>':"")+(e.power?'<span class="h-info" data-info-kind="'+i.kind+'" role="button" tabindex="-1" aria-label="Full power">i</span>':"")+'<span class="h-serial">No. '+T0(i.uid)+'</span><span class="hn">'+oe(e.name.toUpperCase())+'</span><span class="h-mid">'+w0(i.kind)+'<span class="h-mid-r"><span class="hv">'+oe(nh(i))+"</span>"+(e.sqSymbols.length?"":'<span class="h-foils n-'+e.squareCount+'">'+d+"</span>")+"</span></span>"+(e.sqSymbols.length?'<span class="h-syms n-'+e.sqSymbols.length+'" aria-label="Symbols: '+e.sqSymbols.map(h=>Ji[h].name).join(", ")+'">'+e.sqSymbols.map((h,u)=>{const f=br(i,u,s,o),v=u===0?"$"+f:"+$"+f;return'<span class="h-sq-col"><span class="h-sym-chip sym-'+h+'" title="'+Ji[h].name+'">'+xr(h,"sym-svg")+'</span><span class="h-sq-val'+(s?" marked-hr":"")+'">'+v+"</span></span>"}).join("")+"</span>":'<span class="hr'+(s?" marked-hr":"")+'">'+oe(Yp(i,s,o))+"</span>")+(e.shortPower?'<span class="hp">'+oe(e.shortPower)+"</span>":"")+(n?'<span class="hu">'+oe(n)+"</span>":"")+'<span class="h-badge '+l.cls+'">'+oe(l.text)+"</span></button>"}function T2(){var s;const i=dt("stage");if(!(L.phase==="roundStart"||L.phase==="scratching")){i.innerHTML="";return}let e=_2();e+=v2(),e+='<div class="played-row">'+[0,1,2].map(S2).join("")+"</div>";const n=an(L);n&&(e+=y2(n)),i.innerHTML=e,(s=dt("done-btn"))==null||s.addEventListener("click",()=>C0()),tn==null||tn.paintAll()}function L0(){var v,_;const i=dt("bottom"),t=L.phase==="roundStart"||L.phase==="scratching";if(i.hidden=!t,!t)return;const e=dt("hand");e.hidden=!1,e.style.gridTemplateColumns="repeat("+Math.max(1,L.hand.length)+", 1fr)",e.innerHTML=L.hand.map(b2).join(""),e.querySelectorAll("[data-info-kind]").forEach(p=>{p.addEventListener("click",m=>{m.stopPropagation();const x=p.dataset.infoKind;gi=gi===x?null:x,ja()})}),e.querySelectorAll("[data-hand]").forEach(p=>{p.addEventListener("mouseenter",()=>{var x;const m=p.dataset.kind;(x=Xe[m])!=null&&x.power&&(gi=m,ja())}),p.addEventListener("mouseleave",()=>{gi&&(gi=null,ja())}),p.addEventListener("click",()=>{gi=null,ja();const m=Number(p.dataset.hand);if(Wn){Qp(L,m)&&(Wn=!1,It.playSafeClunk(),Ra()&&Tr(L,!0),sn("Second Look: swapped for the next ticket in the deck.",!1),si(),ye());return}jp(L,m)&&(tn==null||tn.clearMasks(),It.playSafeClunk(),si(),ye())})});const n=dt("second-look-row");if(Da(L,"second")){n.hidden=!1;const p=oh(L),m=L.secondLookUsedNight===L.night;n.innerHTML='<button type="button" class="swap-btn'+(Wn?" active":"")+'" id="second-look-btn"'+(!p&&!Wn?" disabled":"")+">"+(Wn?"CANCEL SWAP":m?"SECOND LOOK USED TONIGHT":"SECOND LOOK · SWAP 1 TICKET")+"</button>",(v=dt("second-look-btn"))==null||v.addEventListener("click",()=>{Wn=!Wn,L0()})}else Wn=!1,n.hidden=!0,n.innerHTML="";ja();const s=sh();L.teachStep;const a=dt("lock-btn"),r=an(L),o=uh(L);if(a.disabled=!o,a.hidden=s,a.classList.toggle("teach-focus",s),!!(o&&r&&!r.done&&!r.voided&&((_=r.squares[0])==null?void 0:_.state)==="revealed"))a.innerHTML='<span class="bl bl-bank-lock">BANK &amp; END ROUND</span><span class="bs">BANK OPEN TICKET</span>';else{let p="END THE ROUND";!o&&r&&(p=r.ticket.kind==="lastRoll"?"SCRATCH LAST ROLL":"SCRATCH SAFE FIRST"),a.innerHTML='<span class="bl">LOCK IN</span><span class="bs">'+p+"</span>"}const c=dt("call-btn");c.hidden=s,c.disabled=!o0(L);const d=ol(L);c.innerHTML=L.roundInfo.called?'<span class="bl">CALLED</span><span class="bs">ONE CALL A ROUND</span>':'<span class="bl">CALL CHEAT</span><span class="bs">+$'+yr(L)+" IF RIGHT<br>−$"+d+" IF WRONG</span>";const h=document.querySelector(".action-row");h&&(h.hidden=a.hidden&&c.hidden);const u=an(L);let f="";if(!mi)if(Wn)f="Tap a ticket in your hand to swap it.";else if(u){const p=cl(u);p==="sq0"?f=u.ticket.kind==="lastRoll"?"Rub Last Roll to void his debt.":"Rub Square 1 (Safe).":u.voided?f="":p&&(f="Rub the next square, or press Bank Ticket.")}else L.played.length>=Oa(L)?f="No more tickets this round. Press Lock In.":f="Tap a ticket in your hand to play it.";dt("hint").textContent=f,dt("hint").hidden=!f}function ja(){var e;const i=document.getElementById("card-power-tip");if(!i)return;if(!gi||!((e=Xe[gi])!=null&&e.power)){i.hidden=!0,i.textContent="";return}const t=Xe[gi];i.innerHTML="<strong>"+oe(t.name.toUpperCase())+":</strong> "+oe(t.power),i.hidden=!1}function k0(i){let t='<div class="upg-header"><span>PERMANENT UPGRADES</span><span class="stamps-pill">STAMPS: '+at.stamps+"</span></div>";t+='<div class="upg-sub">Bought once, always active. New upgrades take effect next run.</div><div class="upg-list">';for(const e of xl){const n=at.upgrades.includes(e.id),s=at.stamps>=e.cost;t+='<div class="upg-row'+(n?" owned":"")+'"><div class="upg-info"><div class="upg-name">'+oe(e.name.toUpperCase())+'</div><div class="upg-desc">'+oe(e.desc)+'</div></div><button type="button" class="btn upg-buy" data-upg="'+e.id+'"'+(n||!s?" disabled":"")+">"+(n?"OWNED":e.cost+" STAMPS")+"</button></div>"}return t+="</div>",i&&(t+='<button type="button" class="btn alt" id="close-upg-btn">BACK</button>'),t}function w2(){const i=b0(at);let t='<div class="upg-header"><span>100% CHECKLIST</span><span class="stamps-pill">'+i.done+" / "+i.total+"</span></div>",e="";t+='<div class="chk-list">';for(const n of i.items)n.group!==e&&(e=n.group,t+='<div class="chk-group">'+e+"</div>"),t+='<div class="chk-row'+(n.done?" done":"")+'"><span class="chk-box">'+(n.done?"✓":"□")+"</span><span>"+oe(n.label)+"</span></div>";return t+="</div>",t}function I0(i,t){i.querySelectorAll("[data-upg]").forEach(e=>e.addEventListener("click",()=>{const n=e.dataset.upg;y0(at,n)&&(vn(at),It.playCashOut(),t())}))}function Ac(){return'<button type="button" class="btn alt stand-up-cta" id="stand-up-btn">STAND UP</button>'}function Ma(){var a,r,o,l,c,d,h,u,f,v,_,p,m;const i=dt("panel-overlay"),t=dt("panel"),e=L.phase;if(i.classList.remove("cheat-open"),!cn&&!ze&&L.pendingCheatChoice){i.hidden=!1,i.classList.add("cheat-open"),t.className="panel grimy-panel cheat-panel";const x=L.night>=Zi,T=x?"+$5 to your wallet. Final night — no second offer.":"+$5 to your wallet. He cheats again next night.";t.innerHTML='<div class="slip-head">PASS-THROUGH OFFER · NIGHT '+L.night+'</div><div class="cheat-stamp">HE BLINKED</div><h2>CHEAT CAUGHT</h2><p class="panel-lead">You caught '+oe(xa)+' padding his ticket. The extra $5 is off his number.</p><p class="panel-quote">"Keep quiet for $5 — or I slide this torn receipt into the tray."</p><div class="choice-stack"><button type="button" class="btn warn choice-btn" id="cheat-cash-btn"><span class="cb-title">TAKE $5</span><span class="cb-sub">'+T+'</span></button><button type="button" class="btn choice-btn" id="cheat-receipt-btn"><span class="cb-title">TAKE THE RECEIPT</span><span class="cb-sub">$0 cash. He slides a torn receipt into the drawer.</span></button></div>',(a=dt("cheat-cash-btn"))==null||a.addEventListener("click",()=>{_d(L,"cash"),It.playCashOut(),sn(x?"Smart clerk. Here's $5.":"Smart clerk. Here's $5. Same game tomorrow.",!0),Rn(),ye()}),(r=dt("cheat-receipt-btn"))==null||r.addEventListener("click",()=>{_d(L,"receipt"),at.receiptInDrawer=!0,vn(at),It.playSafeClunk(),Nn(),Gn("RECEIPT IN DRAWER","Stand up after the round and check the pass-through drawer.","gold"),sn("Suit yourself. It's in the drawer.",!0),Rn(),ye()});return}if(!cn&&!ze&&Sa){i.hidden=!1,t.className="panel grimy-panel upg-panel",t.innerHTML=k0(!0),I0(t,()=>Ma()),(o=dt("close-upg-btn"))==null||o.addEventListener("click",()=>{Sa=!1,Ma()});return}const n=!cn&&!ze&&e==="roundResult"&&!!L.lastRound&&!Ri;if(document.body.classList.toggle("has-result-slip",n),cn||e==="roundStart"||e==="scratching"){i.hidden=!0,jo();return}if(Ar(L)&&Ad(),jo(),Ri){document.body.classList.remove("has-result-slip"),i.hidden=!0;return}i.hidden=!1,t.className="panel grimy-panel";let s="";if(e==="roundResult"&&L.lastRound){const x=L.lastRound;t.classList.add("receipt-panel",x.won?"good":"bad"),s+='<div class="slip-head">REGISTER SLIP · NIGHT '+L.night+" · ROUND "+L.round+"</div>",s+="<h2>"+(x.won?"ROUND WON":"ROUND LOST")+"</h2>";const T=x.bankedCash??x.total,y=vr(x.multHalves??2),E=x.matches??[];if(s+='<div class="score-breakdown" id="score-breakdown">',s+='<div class="sb-row"><span>BANKED CASH</span><strong>'+Qt(T)+"</strong></div>",E.length===0&&!x.fullShift)s+='<div class="sb-row muted"><span>SYMBOL MATCHES</span><span>NONE</span></div>';else{for(const g of E){const w=g.tier==="strip"?"FULL STRIP":g.tier==="triple"?"TRIPLE":"PAIR";s+='<div class="sb-row match"><span class="sb-match-lbl">'+xr(g.symbol,"sym-svg")+" "+Ji[g.symbol].name.toUpperCase()+" "+w+" (×"+g.count+")</span><strong>+"+Qt(g.bonus)+" · +"+vr(g.multHalves)+"</strong></div>"}x.fullShift&&(s+='<div class="sb-row match"><span>FULL SHIFT (ALL 4)</span><strong>+0.5×</strong></div>')}if(s+='<div class="sb-row mult"><span>MULTIPLIER</span><strong>'+y+"</strong></div>",s+='<div class="sb-row final"><span>ROUND SCORE</span><strong>'+Qt(x.total)+" <small>vs BEAT "+Qt(x.target)+"</small></strong></div>",x.won){const g=x.overkill??0,w=!!x.overkillCapped;s+='<div class="sb-row prize"><span>PRIZE</span><strong>'+Qt(x.paid)+"</strong></div>",s+='<div class="sb-row overkill'+(w?" is-max":"")+(g>0?" has-cash":"")+'" id="res-overkill"><span>OVERKILL</span><strong>+'+Qt(g)+(w?" MAX":"")+"</strong></div>",x.bonus&&(s+='<div class="sb-row bonus"><span>HEAVY PURSE</span><strong>+'+Qt(x.bonus)+"</strong></div>")}if(s+="</div>",x.won){const g=x.overkill??0,w=g>0?" + "+Qt(g)+" overkill"+(x.overkillCapped?" (MAX)":""):"",k=x.tabDeducted?" (−$"+x.tabDeducted+" unpaid tab)":"";s+="<p>You win "+Qt(x.paid)+w+(x.bonus?" + "+Qt(x.bonus)+" Heavy Purse":"")+k+". Wallet: "+Qt(L.wallet)+" of "+Qt(xs(L.night))+".</p>"}else s+="<p>You needed more than "+Qt(x.target)+". You win nothing. Wallet: "+Qt(L.wallet)+(L.unpaidPenalty>0?" (−$"+L.unpaidPenalty+" tab)":"")+".</p>";const M=L.round>=Mr;s+='<button type="button" class="btn" id="after-round-btn">'+(M?"END THE NIGHT":"NEXT ROUND")+"</button>",L.teachingRun&&L.night===1&&L.round===1||(s+=Ac())}else if(e==="nightClear"){t.classList.add("receipt-panel","good"),s+='<div class="slip-head">NIGHTLY REGISTER · EXIT 44</div>',s+="<h2>NIGHT "+L.night+" CLEARED</h2>",s+="<p>You paid "+oe(xa)+"'s "+Qt(((l=L.lastNight)==null?void 0:l.paid)??0)+" debt.</p>",s+="<p>Leftover cash carries over. You keep "+Qt(L.wallet)+".</p>",s+='<div class="shop-debt">NIGHT '+(L.night+1)+" DEBT: "+Qt(xs(L.night+1))+"</div>";const x=rl.some(T=>!L.trinkets.includes(T));s+='<button type="button" class="btn" id="shop-btn">'+(x?"CLAIM FREE TRINKET":"SEE THE SHOP")+"</button>",s+=Ac()}else if(e==="freePick"){t.classList.add("receipt-panel","free-pick-board"),s+='<div class="slip-head">EXIT 44 · COUNTER REWARD · NIGHT '+L.night+"</div>",s+="<h2>FREE TRINKET PICK</h2>";const x=L.freePickOffers||[];s+='<p class="fp-lead">Night '+L.night+" cleared. Take 1 of "+x.length+" from the counter before the shop opens.</p>",s+='<div class="free-pick-list" id="free-pick-list">';for(const T of x){const y=th[T],E={id:T,kind:"trinket",trinket:T,name:y.name,desc:y.desc};s+='<button type="button" class="free-pick-card" data-freepick="'+T+'"><div class="fp-art">'+wc(E)+'</div><div class="fp-body"><div class="fp-head"><span class="iname">'+oe(y.name)+'</span></div><div class="idesc">'+oe(y.desc)+'</div></div><span class="fp-take-btn"><span class="fp-take-kicker">FREE</span><span class="fp-take-label">TAKE</span></span></button>'}s+="</div>"}else if(e==="shop")if(t.classList.add("shop-board"),s+='<div class="board-rivets"><span></span><span>BOOTH COUNTER · PRICE BOARD</span><span></span></div>',s+="<h2>NIGHT SHOP</h2>",s+='<div class="shop-bar"><span class="shop-wallet">WALLET '+Qt(L.wallet)+'</span><span class="shop-debt">NIGHT '+(L.night+1)+" DEBT: "+Qt(xs(L.night+1))+"</span></div>",L.pendingUpgrade>=0){const x=L.shop[L.pendingUpgrade];s+="<p>Pick a ticket for "+oe(x.name)+" ("+Qt(x.price)+').</p><div class="pick-list">';for(const T of L.collection){const y=Xe[T.kind],E=x.upgrade==="void"&&(!y.risky||T.voidUpgrade),M=P0(T);s+='<button type="button" class="pick-row" data-pick="'+T.uid+'"'+(E?" disabled":"")+"><strong>"+oe(y.name)+"</strong><span>"+oe(nh(T)+(M?" · "+M:""))+"</span></button>"}s+='</div><button type="button" class="btn alt" id="pick-cancel">CANCEL</button>'}else{s+='<div class="shop-counter-grid">';const x=L.shop.map((E,M)=>({it:E,i:M})).filter(({it:E})=>E.kind!=="seal"),T=L.shop.map((E,M)=>({it:E,i:M})).filter(({it:E})=>E.kind==="seal");for(const{it:E,i:M}of x){const g=!E.sold&&L.wallet>=E.price,w=E.kind==="trinket"?"TRINKET":"UPGRADE";s+='<div class="shop-item'+(E.sold?" sold-item":"")+'"><div class="shop-obj-stage">'+wc(E)+'<span class="ikind">'+w+'</span></div><div class="iname">'+oe(E.name)+'</div><div class="idesc">'+oe(E.desc)+'</div><button type="button" class="btn shop-buy-btn" data-buy="'+M+'"'+(g?"":" disabled")+">"+(E.sold?"SOLD":Qt(E.price))+"</button></div>"}const y=ph(L);s+='<div class="shop-item reroll-item"><div class="shop-obj-stage">'+h2()+'<span class="ikind">COUNTER</span></div><div class="iname">Reroll Stock</div><div class="idesc">Deal 3 fresh goods on the counter.</div><button type="button" class="btn shop-buy-btn reroll-btn" id="shop-reroll-btn"'+(y?"":" disabled")+">"+Qt(al)+"</button></div>";for(const{it:E,i:M}of T){const g=!E.sold&&L.wallet>=E.price;s+='<div class="shop-item seal-item'+(E.sold?" sold-item":"")+'"><div class="shop-obj-stage">'+wc(E)+'</div><div class="shop-seal-body"><span class="ikind">ODDITY</span><div class="iname">'+oe(E.name)+'</div><div class="idesc">'+oe(E.desc)+'</div></div><button type="button" class="btn shop-buy-btn" data-buy="'+M+'"'+(g?"":" disabled")+">"+(E.sold?"SOLD":Qt(E.price))+"</button></div>"}s+="</div>",s+='<button type="button" class="btn" id="leave-shop-btn">START NIGHT '+(L.night+1)+"</button>",s+=Ac()}else if(e==="lost"){if(t.classList.add("end-panel","receipt-panel","bad"),s+='<div class="slip-head">EXIT 44 · SHIFT CLOSEOUT · NIGHT '+L.night+"</div>",s+="<h2>DAWN NEVER COMES</h2>",s+="<p>Your wallet holds "+Qt(L.wallet)+", short of the "+Qt(xs(L.night))+" debt.</p>",L.partFinishedThisRun>0&&(s+='<div class="booth-changed-note">Something in the booth has changed.</div>'),L.lastStampBreakdown){const x=L.lastStampBreakdown;s+='<div class="stamp-box"><strong>+'+x.total+" STAMPS EARNED</strong><span>"+x.rounds+" rounds won · "+x.nights+" nights cleared · Total: "+at.stamps+"</span></div>"}s+='<button type="button" class="btn alt" id="end-upg-btn">UPGRADES ('+at.stamps+" STAMPS)</button>",s+='<button type="button" class="btn" id="again-btn">TRY AGAIN</button><button type="button" class="menu-btn" id="menu-btn">MAIN MENU</button>'}else if(e==="won"){t.classList.add("end-panel","receipt-panel","good");const x=L.endingOutcome==="void";if(s+='<div class="slip-head">EXIT 44 · SHIFT CLOSEOUT · NIGHT '+L.night+"</div>",s+="<h2>"+(x?"VOID THE DEBT":"PAID IN FULL")+"</h2>",x?s+="<p>Last Roll wiped the ledger. The terminal went dark and the back door unlocked.</p>":s+="<p>You paid "+oe(xa)+"'s debt on all "+Zi+" nights. Cash left: "+Qt(L.wallet)+".</p>",x&&at.standDotPending&&(at.standDotPending=!1,vn(at)),L.partFinishedThisRun>0&&!x&&(s+='<div class="booth-changed-note">Something in the booth has changed.</div>'),L.lastStampBreakdown){const T=L.lastStampBreakdown;s+='<div class="stamp-box"><strong>+'+T.total+" STAMPS EARNED</strong><span>"+T.rounds+" rounds · "+T.nights+" nights · +"+T.winBonus+" win · Total: "+at.stamps+"</span></div>"}s+='<button type="button" class="btn alt" id="end-upg-btn">UPGRADES ('+at.stamps+" STAMPS)</button>",s+='<button type="button" class="btn" id="again-btn">PLAY AGAIN</button><button type="button" class="menu-btn" id="menu-btn">MAIN MENU</button>'}t.innerHTML=s,(c=dt("after-round-btn"))==null||c.addEventListener("click",()=>{_s();const x=c0(L,{assignMarked:Ra(),lastRollUnlocked:at.lastRollUnlocked});(x==="lost"||x==="won")&&Ad(),Rn(),ye()}),(d=dt("shop-btn"))==null||d.addEventListener("click",()=>{_s(),u0(L,Ef()),si(),ye()}),t.querySelectorAll("[data-freepick]").forEach(x=>x.addEventListener("click",()=>{const T=x.dataset.freepick;f0(L,T,Ef())&&(It.playCashOut(),yd(at,T),vn(at),Rn(),ye())})),t.querySelectorAll("[data-buy]").forEach(x=>x.addEventListener("click",()=>{const T=Number(x.dataset.buy);if(L.shop[T].kind==="upgrade"){L.pendingUpgrade=T,ye();return}const E=Sd(L,T);E.ok&&(It.playCashOut(),E.kind==="seal"?(at.sealOwned=!0,vn(at),Nn(),Gn("CLERK'S SEAL","Heavy stamped brass. Fits an old lock in the booth.","gold")):E.kind==="trinket"&&E.trinket&&(yd(at,E.trinket),vn(at))),Rn(),ye()})),t.querySelectorAll("[data-pick]").forEach(x=>x.addEventListener("click",()=>{Sd(L,L.pendingUpgrade,Number(x.dataset.pick)).ok&&It.playCashOut(),Rn(),ye()})),(h=dt("pick-cancel"))==null||h.addEventListener("click",()=>{L.pendingUpgrade=-1,ye()}),(u=dt("shop-reroll-btn"))==null||u.addEventListener("click",()=>{m0(L)&&(It.playRerollCrank(),Rn(),ye())}),(f=dt("leave-shop-btn"))==null||f.addEventListener("click",()=>{_s(),g0(L,{forceCheat:_h(),assignMarked:Ra(),lastRollUnlocked:at.lastRollUnlocked}),tn==null||tn.clearMasks(),si(),ye()}),(v=dt("end-upg-btn"))==null||v.addEventListener("click",()=>{Sa=!0,Ma()}),(_=dt("again-btn"))==null||_.addEventListener("click",()=>F0()),(p=dt("menu-btn"))==null||p.addEventListener("click",()=>Ld()),(m=dt("stand-up-btn"))==null||m.addEventListener("click",()=>N0())}function E2(){const i=dt("top"),t=dt("bottom"),e=dt("stage");if(document.body.classList.contains("ps1-play")){e.style.top="",e.style.bottom="";return}const n=i.hidden?0:i.getBoundingClientRect().bottom;e.style.top=n+6+"px";const s=t.hidden?0:window.innerHeight-t.getBoundingClientRect().top;e.style.bottom=s+4+"px"}function Rf(i,t,e,n){L.shutdownTarget=i,at.standDotPending=!0,Rn(),Nn(),It.playDeadbolt(),It.playRadioSquelch(),ke=null,V==null||V.setStandingWall("window",!0),V==null||V.punchCamera(),gn(),zn={title:t,line:e,sub:n},Ml()}function D0(){zn&&(zn=null,ke=null,V==null||V.focusStandingObject(null),Ml(),gn())}function Ml(){const i=dt("shutdown-overlay");if(i){if(!zn){i.hidden=!0;return}i.hidden=!1,i.innerHTML='<div class="intercom-unit"><div class="ic-top"><span class="ic-led"></span><span class="ic-label">BOOTH INTERCOM · LIVE</span><span class="ic-grille"><span></span><span></span><span></span></span></div><div class="ic-status">'+oe(zn.title)+'</div><p class="ic-quote">"'+oe(zn.line)+'"</p><div class="ic-dismiss">TAP ANYWHERE</div></div>',i.onclick=()=>D0()}}function jo(){var a;const i=dt("ending-overlay");if(!i)return;if(document.body.classList.toggle("ending-open",!!(Ri&&!cn)),!Ri||cn){i.hidden=!0,V==null||V.setEndingMode("none");return}i.hidden=!1;const t=Ri;V==null||V.setEndingMode(t);let e="",n="",s=[];t==="paid"?(n="PAID IN FULL",s=["You count out the last dollar. The steel drawer slides shut.","Miles down the wet highway, every sign repeats the same number.","EXIT 44 · BOOTH 02. The clock clicks to 3:00 AM. Next shift."],e='<img class="ending-bg-img" src="./ending-paid-highway.jpg" alt="" />'):t==="void"?(n="VOID THE DEBT",s=["Last Roll hits the tray. The ledger wipes and the terminal goes dark.","Outside the rain-streaked glass, nobody is standing there anymore.","Behind you, the steel back door swings open onto a highway leading away."]):(n="DAWN NEVER COMES",s=["Short on the debt. The pass-through drawer bolts from the outside.","The rain never lets up. The clock on the wall never moves past three.","The work jacket on the stool fits you now. Someone knocks at the glass."]),i.className="ending-overlay ending-"+t,i.innerHTML=e+'<div class="ending-vignette"></div><div class="ending-bottom"><h1>'+n+'</h1><div class="ending-lines">'+s.map(r=>"<p>"+r+"</p>").join("")+'</div><button type="button" class="btn worn-continue-btn" id="ending-continue-btn">CONTINUE</button></div>',(a=dt("ending-continue-btn"))==null||a.addEventListener("click",()=>{Ri=null,V==null||V.setEndingMode("none"),jo(),Ma()})}function N0(){if(cn)return;const i=L.phase;i==="roundStart"||i==="scratching"||L.pendingCheatChoice||(ze=!0,ke=null,ps="",pa="",ma="",at.standDotPending&&(at.standDotPending=!1,vn(at)),Nn(),V==null||V.setStandingMode(!0),ye(),C2())}function Rc(){ze&&(ze=!1,ke=null,zn=null,Ml(),xi&&(cancelAnimationFrame(xi),xi=0),V==null||V.setStandingMode(!1),ye())}function Rd(i){ke=i,ps="",pa="",ma="",i.id==="jacket"&&!at.jacketRead&&(at.jacketRead=!0,vn(at),Tr(L,Ra()),si(),It.playReveal(0,"symbol"),Nn()),gn()}function Bo(i){return i==="window"?'<svg class="clue-mark scrawl" viewBox="0 0 38 38" aria-hidden="true"><path d="M21 5 C29 6 33 13 31 21 C29 29 22 33 14 31 C7 29 4 22 6 14 C8 8 15 4 23 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M19 7 C26 8 30 14 29 20 C27 27 21 30 15 29" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.55"/></svg>':i==="shelf"?'<svg class="clue-mark scrawl" viewBox="0 0 38 38" aria-hidden="true"><path d="M19 5 C23 13 28 22 32 30 C23 30 14 31 5 30 C9 21 14 13 19 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 14 C19 18 18 22 19 26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" opacity="0.62"/></svg>':'<svg class="clue-mark scrawl" viewBox="0 0 38 38" aria-hidden="true"><path d="M7 9 C14 15 22 22 30 30" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M31 7 C23 15 16 23 8 31" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M9 11 C15 17 21 23 28 28" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity="0.5"/></svg>'}function A2(i){return'<div class="ledger-sketch-row">'+i.map((e,n)=>{const s=n===0?-2.2:n===1?1.4:-1.5,a=e?'<path d="M23 31 C22 24 23 17 21 11" fill="none" stroke="#241a11" stroke-width="3" stroke-linecap="round"/><path d="M18 11 C19 8 25 8 25 12 C25 15 19 15 18 11 Z" fill="#241a11"/><path d="M14 17 C17 13 19 10 22 7 C25 10 27 14 30 17" fill="none" stroke="#742419" stroke-width="2.1" stroke-linecap="round"/>':'<path d="M21 15 C22 22 21 29 23 35" fill="none" stroke="#241a11" stroke-width="3" stroke-linecap="round"/><path d="M19 35 C20 32 26 32 26 36 C26 39 20 39 19 35 Z" fill="#241a11"/><path d="M14 29 C17 33 19 36 22 39 C25 36 27 32 30 29" fill="none" stroke="#742419" stroke-width="2.1" stroke-linecap="round"/>';return'<div class="ledger-sw-col" style="transform:rotate('+s+'deg)"><svg class="ledger-sw-svg" viewBox="0 0 44 46" aria-hidden="true"><path d="M8 6 C17 4 28 5 36 6 C37 18 36 30 35 41 C25 42 15 41 7 40 C6 29 7 17 8 6 Z" fill="rgba(40,30,18,0.05)" stroke="#3a2d1e" stroke-width="1.6" stroke-linecap="round"/><path d="M11 23 C18 22 26 24 33 23" fill="none" stroke="rgba(58,45,30,0.4)" stroke-width="1.1" stroke-dasharray="3 2"/>'+a+'</svg><span class="ledger-sw-num">'+(n+1)+"</span></div>"}).join("")+"</div>"}function R2(i){const t=at.receiptPinned&&at.oldTicketsScratched[i],e=at.safeDigits[i],n=at.receiptPinned?t?'<div class="old-sq revealed"><span class="face"><span class="big">'+e+"</span></span></div>":'<div class="old-sq" data-scratch="old_'+i+'"><span class="face"><span class="big">'+e+'</span></span><canvas class="foil-layer" aria-hidden="true"></canvas></div>':'<div class="old-sq stuck"><span class="face"><span class="stuck-lbl">FOIL STUCK</span></span></div>',s=at.receiptPinned?t?"FOIL SCRAPED CLEAN":"RUB SCUFFED FOIL":"CAKED SHUT · TOO WORN TO SCRATCH";return'<div class="old-ticket-closeup"><div class="otc-crease" aria-hidden="true"></div><div class="otc-head"><span class="otc-brand">CASH DROP · VOID</span><span class="otc-serial">NO. 0419-88</span></div><div class="otc-body">'+n+'<div class="otc-right"><div class="otc-mark-stamp" title="Scrawled ink mark">'+Bo(i)+'</div><div class="otc-meta"><span>WIN UP TO $50</span><div class="otc-barcode" aria-hidden="true"></div></div></div></div><div class="otc-foot">'+s+"</div></div>"}function ds(){var n,s,a,r;const i=dt("stand-action");if(!ze||!ke){i.hidden=!0,i.innerHTML="";return}const t=ke.id;let e="";if(t==="jacket")e=`<div class="stand-panel-card jacket-note-card"><div class="clerk-note-paper"><div class="cn-crease" aria-hidden="true"></div><p>"Don't pay him. Watch for the ticket that bleeds red."</p></div></div>`;else if(t==="breaker")at.breakerFlipped?e='<div class="stand-panel-card"><div class="sp-status good">MAIN BREAKER: ON</div><div class="sp-desc">Power hums along the right wall.</div></div>':at.markedScratched?e='<div class="stand-panel-card"><div class="sp-status">HANDLE LOOSE</div><div class="sp-desc">The steel throw handle shifts freely now.</div><button type="button" class="btn" id="flip-breaker-btn">FLIP BREAKER</button></div>':e='<div class="stand-panel-card"><div class="sp-status bad">LOCKED</div><div class="sp-desc">The throw handle will not budge.</div></div>';else if(t==="drawer")at.receiptInDrawer?e='<div class="stand-panel-card"><div class="sp-status">TORN RECEIPT IN TRAY</div><div class="sp-desc">A crumpled register slip sits in the steel tray.</div><button type="button" class="btn" id="take-receipt-btn">TAKE TORN RECEIPT</button></div>':e='<div class="stand-panel-card"><div class="sp-desc">Nothing sits in the steel tray right now.</div></div>';else if(t==="receipt_board")L.shutdownTarget==="receipt_board"?e='<div class="stand-panel-card"><div class="sp-status bad">SHUT DOWN</div><div class="sp-desc">'+oe(xa)+" barred the receipt board for the rest of this shift.</div></div>":at.receiptPinned?e='<div class="stand-panel-card receipt-slip-card"><div class="torn-receipt-paper"><div class="tr-head">EXIT 44 · REG #2 · VOID SLIP</div><div class="tr-seq"><div class="tr-step">'+Bo("window")+'<span>1</span></div><span class="tr-arrow">→</span><div class="tr-step">'+Bo("shelf")+'<span>2</span></div><span class="tr-arrow">→</span><div class="tr-step">'+Bo("door")+"<span>3</span></div></div></div></div>":at.receiptTaken?e='<div class="stand-panel-card"><div class="sp-desc">An empty spot sits in the middle of the corkboard.</div><button type="button" class="btn" id="pin-receipt-btn">PIN TORN RECEIPT</button></div>':e='<div class="stand-panel-card"><div class="sp-desc">'+(at.breakerFlipped?"Yellowed receipts with a blank space in the center.":"Too dim to make out the markings.")+"</div></div>";else if(t==="ticket_window"||t==="ticket_shelf"||t==="ticket_door"){const o=t.replace("ticket_","");e='<div class="stand-panel-card old-scratch-card">'+R2(o)+"</div>"}else t==="safe"?at.safeUnlocked?e='<div class="stand-panel-card ledger-card"><div class="ledger-paper"><div class="ledger-head">SHIFT LEDGER · PAGE 14</div>'+A2(at.terminalPattern)+'<div class="ledger-margin">"No key fits the terminal — only his old brass stamp, if it turns up between nights."</div></div></div>':e='<div class="stand-panel-card safe-pad-card"><div class="safe-screen">'+ps.padEnd(3,"_").split("").join(" ")+"</div>"+(pa?'<div class="safe-err">'+oe(pa)+"</div>":"")+'<div class="safe-grid">'+["1","2","3","4","5","6","7","8","9","CLR","0","OK"].map(o=>'<button type="button" class="kp-btn'+(o==="OK"?" ok":o==="CLR"?" clr":"")+'" data-kp="'+o+'">'+o+"</button>").join("")+"</div></div>":t==="terminal"?L.shutdownTarget==="terminal"?e='<div class="stand-panel-card"><div class="sp-status bad">SHUT DOWN</div><div class="sp-desc">'+oe(xa)+" cut the lottery terminal for the rest of this shift.</div></div>":at.lastRollUnlocked?e='<div class="stand-panel-card"><div class="sp-status good">LAST ROLL PRINTED</div><div class="sp-desc">The black ticket will be in your hand on Night 3, Round 3.</div></div>':at.safeUnlocked&&at.sealOwned?e='<div class="stand-panel-card term-card"><div class="sp-status good">BRASS SEAL ENGAGED</div><div class="sw-row">'+[0,1,2].map(o=>'<button type="button" class="sw-btn'+(cs[o]?" up":"")+'" data-sw="'+o+'"><span>SW '+(o+1)+"</span><strong>"+(cs[o]?"UP":"DOWN")+"</strong></button>").join("")+"</div>"+(ma?'<div class="safe-err">'+oe(ma)+"</div>":"")+'<button type="button" class="btn" id="print-roll-btn">PRINT LAST ROLL</button></div>':at.safeUnlocked?e='<div class="stand-panel-card"><div class="sp-status bad">LOCKED</div><div class="sp-desc">A brass-rimmed seal slot sits empty beside the three toggle switches.</div></div>':e='<div class="stand-panel-card"><div class="sp-status bad">LOCKED</div><div class="sp-desc">Three toggle switches and an empty brass-rimmed slot sit beside the CRT.</div></div>':t==="shift_log"&&(e='<div class="stand-panel-card shift-log-card"><div class="clip-hardware" aria-hidden="true"><span class="clip-base"></span><span class="clip-tongue"></span></div><div class="clip-paper"><div class="clip-paper-head"><span>EXIT 44 · SHIFT LOG</span><span>STAMPS: '+at.stamps+'</span></div><div class="tab-row"><button type="button" class="tab-btn'+(To==="upgrades"?" active":"")+'" data-tab="upgrades">UPGRADES</button><button type="button" class="tab-btn'+(To==="checklist"?" active":"")+'" data-tab="checklist">100% CHECKLIST</button></div>'+(To==="upgrades"?k0(!1):w2())+"</div></div>");i.hidden=!e,i.innerHTML=e,(n=dt("flip-breaker-btn"))==null||n.addEventListener("click",()=>{at.breakerFlipped=!0,at.part=2,L.partFinishedThisRun=1,It.playSafeClunk(),It.playRelicSpark(),Rf("receipt_board","RECEIPT BOARD SHUT DOWN","Touching my wiring? Stay off that board until next shift.","The right-wall lamp is on, but the receipt board is locked until your next run.")}),(s=dt("take-receipt-btn"))==null||s.addEventListener("click",()=>{at.receiptInDrawer=!1,at.receiptTaken=!0,vn(at),It.playReveal(0,"symbol"),Nn(),gn()}),(a=dt("pin-receipt-btn"))==null||a.addEventListener("click",()=>{at.receiptPinned=!0,vn(at),It.playSafeClunk(),Nn(),gn()}),i.querySelectorAll("[data-kp]").forEach(o=>o.addEventListener("click",()=>{const l=o.dataset.kp;if(pa="",l==="CLR"){ps="",ds();return}if(l==="OK"){at.receiptPinned&&ps===M0(at)?(at.safeUnlocked=!0,at.part=3,L.partFinishedThisRun=2,It.playCashOut(),Rf("terminal","TERMINAL SHUT DOWN","Rifling through my safe? Terminal's dead until your next shift.","The safe is open. The terminal reopens next shift.")):(It.playVoidBust(),pa=at.receiptPinned?"Wrong code.":"Bolt won't budge.",ps="",ds());return}ps.length<3&&(ps+=l,It.playSafeClunk(),ds())})),i.querySelectorAll("[data-sw]").forEach(o=>o.addEventListener("click",()=>{const l=Number(o.dataset.sw);cs[l]=!cs[l],ma="",It.playSafeClunk(),Nn(),ds()})),(r=dt("print-roll-btn"))==null||r.addEventListener("click",()=>{if(!(cs[0]===at.terminalPattern[0]&&cs[1]===at.terminalPattern[1]&&cs[2]===at.terminalPattern[2])){It.playVoidBust(),ma="The rollers jam. Nothing prints.",ds();return}at.lastRollUnlocked=!0,at.part=4,at.standDotPending=!0,L.partFinishedThisRun=3,dl(L,!0),Rn(),It.playThunder(),It.playRelicSpark(),Nn(),Gn("LAST ROLL PRINTED","The black ticket is yours on Night 3, Round 3 — on this run and every run after.","void"),gn()}),i.querySelectorAll("[data-tab]").forEach(o=>o.addEventListener("click",()=>{To=o.dataset.tab,ds()})),I0(i,()=>ds()),Do==null||Do.paintAll()}function gn(){const i=dt("stand-hud");if(i.hidden=!ze,!ze)return;const t=dt("stand-top"),e=dt("stand-title"),n=dt("stand-note"),s=dt("stand-clerk-hint"),a=dt("stand-back-btn"),r=dt("stand-left-btn"),o=dt("stand-right-btn");if(ke){t.hidden=ke.id==="shift_log",e.textContent=ke.label.toUpperCase();let l=ke.note;ke.id==="receipt_board"&&at.receiptPinned?l="A corkboard crowded with yellowed receipts. The torn slip is pinned in the center.":ke.id==="breaker"&&at.breakerFlipped?l="A heavy 240V breaker cabinet bolted to the left wall. The main throw handle is thrown up.":ke.id==="safe"&&at.safeUnlocked&&(l="A heavy steel drop safe bolted to the workbench. The latch is open and the keypad glows green."),n.textContent=l,s.textContent="",s.hidden=!0,a.hidden=!1,r.hidden=!0,o.hidden=!0}else t.hidden=!0,a.hidden=!0,r.hidden=!1,o.hidden=!1,r.classList.remove("has-dot"),o.classList.remove("has-dot");ds(),U0()}function U0(){const i=dt("stand-hotspots");if(!ze||ke||!V){i.innerHTML="";return}const t=V.getStandingHotspots(),e=new Map;i.querySelectorAll("[data-spot]").forEach(s=>e.set(s.dataset.spot,s));const n=new Set;for(const s of t){if(!s.visible)continue;n.add(s.id);let a=e.get(s.id);a||(a=document.createElement("button"),a.type="button",a.className="stand-dot",a.dataset.spot=s.id,a.setAttribute("aria-label",s.label),a.innerHTML='<span class="stand-ring"></span>',a.addEventListener("click",r=>{r.stopPropagation();const o=(V==null?void 0:V.focusStandingObject(s.id))??null;o&&Rd(o)}),i.appendChild(a)),a.style.transform="translate("+Math.round(s.x)+"px,"+Math.round(s.y)+"px)"}for(const[s,a]of e)n.has(s)||a.remove()}function C2(){xi&&cancelAnimationFrame(xi);const i=()=>{if(!ze){xi=0;return}U0(),xi=requestAnimationFrame(i)};xi=requestAnimationFrame(i)}function yl(){lr&&(window.clearTimeout(lr),lr=0)}function O0(){if(yl(),cn||We===null)return;const i=or[We];i&&(lr=window.setTimeout(()=>{lr=0,!cn&&We!==null&&Pd()},i.durationMs))}function P2(){var l,c;const i=dt("intro-overlay"),t=!cn&&We!==null;if(i.hidden=!t,document.body.classList.toggle("ps1-intro",t),!t||We===null){yl(),V==null||V.setIntroBeat(null);return}const e=or[We];i.classList.toggle("intro-fade-in",We===0),dt("intro-clock").textContent="3:00 AM",dt("intro-kicker").textContent=e.kicker;const n=dt("intro-speaker");n.hidden=!e.speaker,n.textContent=e.speaker;const s=dt("intro-text");s.textContent=e.text,s.classList.toggle("is-quote",!!e.quote);const a=dt("intro-drawer-row");a.hidden=!(e.showTicket||e.showDebt);const r=dt("intro-house-ticket");if(r.hidden=!0,e.showTicket){const d=!Ds&&((l=L==null?void 0:L.roundInfo)!=null&&l.target)?L.roundInfo.target:11,h=!Ds&&((c=L==null?void 0:L.roundInfo)!=null&&c.prize)?L.roundInfo.prize:20;dt("intro-ticket-beat").textContent=Qt(d),dt("intro-ticket-win").textContent=Qt(h),V==null||V.setIntroTicketValues(d,h)}const o=dt("intro-debt-badge");o.hidden=!e.showDebt,e.showDebt&&(dt("intro-debt-val").textContent=Qt(xs(1))),dt("intro-cta").textContent=Ds&&We===or.length-1?"TAP TO RETURN":e.cta,dt("intro-dots").innerHTML=or.map((d,h)=>'<span class="intro-dot'+(h===We?" active":h<We?" done":"")+'"></span>').join(""),V==null||V.setIntroBeat(We),V==null||V.setCollectorLean(!1)}function Cd(){if(We===null)return;yl();const i=Ds;if(We=null,Ds=!1,V==null||V.setIntroBeat(null),V==null||V.setCollectorLean(!1),It.playSafeClunk(),i){cn=!0,V==null||V.setTitleCamera(!0),G0(),ye();return}at.introSeen=!0,vn(at);const t=Sh();sn(t??A0),L.introSaid=!0,Rn(),ye()}function Pd(){We!==null&&(It.unlock(),We<or.length-1?(We+=1,We===1?(It.playSafeClunk(),V==null||V.punchCamera()):We===2?It.playReveal(0,"cash"):It.playSafeClunk(),ye(),O0()):Cd())}function L2(){It.unlock(),Ds=!0,cn=!1,We=0,V==null||V.setTitleCamera(!1),ye(),O0()}function ye(){var d;const i=!cn,t=i&&We!==null,e=i&&!ze&&!t;dt("title-screen").hidden=i,dt("top").hidden=!e;const n=sh(),s=e&&!n&&!at.cheatTipSeen&&L.night===1&&L.phase==="roundStart"&&L.current===-1&&!L.pendingCheatChoice&&!Ri&&!zn,a=document.getElementById("cheat-tip-note");a&&(a.hidden=!s),dt("stage").hidden=!e,e||(dt("bottom").hidden=!0),V==null||V.setTicketMeshVisible(!i);const r=L.phase;dt("stats").hidden=!(e&&(r==="roundStart"||r==="scratching"||r==="roundResult"));const o=e&&(r==="roundStart"||r==="scratching");document.body.classList.toggle("ps1-play",o),document.body.classList.toggle("ps1-hud",e&&(r==="roundStart"||r==="scratching"||r==="roundResult")),document.body.classList.toggle("ps1-scratch",o&&r==="scratching"&&!!an(L)),document.body.classList.toggle("has-played",o&&L.played.length>0&&L.current===-1),document.body.classList.toggle("ps1-stand",ze),document.body.classList.toggle("teach-r1",o&&n),document.body.dataset.teachStep="",e?(x2(),m2(),T2(),L0(),Ma()):dt("panel-overlay").hidden=!0,gn(),Ed(),Ml(),P2();const l=o&&!n&&!!((d=fl(L))!=null&&d.tense),c=o&&mh(L)!=="none";document.body.classList.toggle("tense-mode",l),t||V==null||V.setCollectorLean(l),V==null||V.setCheatTell(c),!l&&!Ns?It.setTenseDrop(!1):l&&It.setTenseDrop(!0),!ze&&!t&&(V==null||V.setCounterCamera(o)),E2(),e&&(tn==null||tn.paintAll())}function F0(){Sa=!1,Wn=!1,zn=null,gi=null,L=ah(void 0,{upgrades:at.upgrades,forceCheat:_h(),assignMarked:Ra(),lastRollUnlocked:at.lastRollUnlocked}),cn=!1,Ds=!1,We=null,tn==null||tn.clearMasks(),Nn(),sn(A0),L.introSaid=!0,Rn(),ye()}function B0(){const i=an(L);i&&(i.voided||Jo(i))&&Fa(L)&&pl(L)}function k2(){const i=R0();if(!i)return;Sa=!1,Wn=!1,zn=null,L=i,B0(),Ra()&&Tr(L,!0),at.lastRollUnlocked&&dl(L,!0),cn=!1,We=null,tn==null||tn.clearMasks(),Nn();const t=Sh();sn(t??"Welcome back.",t!==null),si(),ye()}function Ld(){Sl(),window.clearTimeout(wd),Ns=!1,It.setTenseDrop(!1),window.clearTimeout(No),vs=null,_s(),cn||(B0(),L&&si()),yl(),gi=null,cn=!0,We=null,V==null||V.setIntroBeat(null),Sa=!1,Wn=!1,zn=null,ze&&(ze=!1,ke=null,xi&&(cancelAnimationFrame(xi),xi=0),V==null||V.setStandingMode(!1)),V==null||V.setTitleCamera(!0),G0(),dt("settings-modal").hidden=!0,ye()}function G0(){const i=R0(),t=dt("continue-btn");t.disabled=!i,dt("continue-note").textContent=i?"NIGHT "+i.night+" · WALLET "+Qt(i.wallet):"NO SAVED RUN"}function Cf(){dt("settings-sfx").textContent="SOUND: "+(qi.sound?"ON":"OFF")}function I2(){dt("app").innerHTML=['<div id="gl-host" class="gl-host"></div>','<canvas id="ticket-canvas" class="ticket-source" width="8" height="8" aria-hidden="true"></canvas>','<div class="top" id="top" hidden>','<div class="hud-row">','<div class="stats" id="stats">','<div class="stat stat-score"><span class="val score-pair"><span class="sc-lbl">YOU</span> <span class="green" id="stat-you"></span><span class="stat-open" id="stat-open" hidden></span><span class="score-sep"> · </span><span class="sc-lbl">BEAT</span> <span class="red" id="stat-his"></span></span></div>','<div class="stat stat-wallet" id="stat-wallet-box"><span class="lbl">DEBT</span><span class="val amber" id="stat-wallet"></span></div>','<div class="stat stat-round"><span class="val cyan" id="stat-night"></span></div>','<button class="menu-icon-btn" id="to-menu-btn" type="button" aria-label="Menu" title="Menu">☰</button>',"</div>","</div></div>",'<div class="counter-cheat-note" id="cheat-tip-note" hidden><div class="ccn-row"><div><div class="ccn-head">COUNTER NOTE</div><div class="ccn-body">Watch for a drip of wet ink on his number or his hand twitching — then press CALL CHEAT.</div></div><button type="button" class="ccn-dismiss" id="cheat-tip-dismiss">GOT IT</button></div></div>','<div class="intercom" id="intercom" hidden><span class="intercom-lamp" aria-hidden="true"></span><span class="intercom-text" id="intercom-text"></span></div>','<div class="stage" id="stage" hidden></div>','<div class="punch-banner" id="punch-banner" hidden></div>','<div class="bottom" id="bottom" hidden>','<div class="card-power-tip" id="card-power-tip" hidden></div>','<div class="hint" id="hint"></div>','<div class="second-look-row" id="second-look-row" hidden></div>','<div class="hand" id="hand"></div>','<div class="action-row"><button type="button" class="btn warn" id="call-btn"><span class="bl">CALL CHEAT</span><span class="bs">+$5 IF RIGHT<br>−$5 IF WRONG</span></button><button type="button" class="btn" id="lock-btn"><span class="bl">LOCK IN</span><span class="bs">END THE ROUND</span></button></div>',"</div>",'<div class="panel-overlay" id="panel-overlay" hidden><div class="panel" id="panel"></div></div>','<div class="panel-overlay shutdown-overlay" id="shutdown-overlay" hidden></div>','<div class="ending-overlay" id="ending-overlay" hidden></div>','<div class="title-screen" id="title-screen">','<div><h1 class="title-logo">VOID TICKET</h1><div class="title-sub">3:00 AM · GRAVEYARD SHIFT</div></div>','<div class="title-actions">','<button class="menu-btn primary" id="start-btn" type="button">START GAME</button>','<button class="menu-btn" id="continue-btn" type="button" disabled>CONTINUE GAME<span class="menu-note" id="continue-note">NO SAVED RUN</span></button>','<div class="menu-secondary-row">','<button class="menu-sub-btn" id="replay-intro-btn" type="button" hidden>REPLAY INTRO</button>','<button class="menu-sub-btn" id="settings-btn" type="button">SETTINGS</button>',"</div>","</div></div>",'<div class="intro-overlay" id="intro-overlay" hidden>','<div class="intro-top"><span class="intro-clock" id="intro-clock">3:00 AM</span><button type="button" class="intro-skip-btn" id="intro-skip-btn">SKIP</button></div>','<div class="intro-lower">','<div class="intro-drawer-row" id="intro-drawer-row" hidden>','<div class="intro-house-ticket" id="intro-house-ticket" hidden>','<div class="iht-head"><span>HIS TICKET</span><span>DRAWER</span></div>','<div class="iht-boxes"><div class="iht-box"><span class="iht-lbl">BEAT THIS</span><span class="iht-num beat" id="intro-ticket-beat">$11</span></div><div class="iht-box"><span class="iht-lbl">YOU WIN</span><span class="iht-num win" id="intro-ticket-win">$22</span></div></div>',"</div>",'<div class="intro-debt-badge" id="intro-debt-badge" hidden><span class="idb-lbl">NIGHT 1 DEBT</span><span class="idb-val" id="intro-debt-val">$38</span><span class="idb-sub">3 NIGHTS TO PAY</span></div>',"</div>",'<div class="intro-card" id="intro-card">','<div class="intro-kicker" id="intro-kicker"></div>','<div class="intro-speaker" id="intro-speaker" hidden></div>','<p class="intro-text" id="intro-text"></p>','<div class="intro-foot"><div class="intro-dots" id="intro-dots"></div><span class="intro-cta" id="intro-cta"></span></div>',"</div></div></div>",'<div class="stand-hud" id="stand-hud" hidden>','<div class="stand-drag" id="stand-drag"></div>','<div class="stand-hotspots" id="stand-hotspots"></div>','<div class="stand-top" id="stand-top" hidden><div class="stand-card"><div class="stand-title" id="stand-title"></div><div class="stand-note" id="stand-note"></div><div class="stand-clerk-hint" id="stand-clerk-hint" hidden></div></div></div>','<div class="stand-action" id="stand-action" hidden></div>','<div class="stand-bottom"><button type="button" class="stand-arrow left" id="stand-left-btn" aria-label="Turn Left"><span>‹</span><i class="arrow-dot" aria-hidden="true"></i></button><button type="button" class="stand-btn alt" id="stand-back-btn" hidden>BACK</button><button type="button" class="stand-btn" id="stand-sit-btn">SIT DOWN</button><button type="button" class="stand-arrow right" id="stand-right-btn" aria-label="Turn Right"><span>›</span><i class="arrow-dot" aria-hidden="true"></i></button></div>',"</div>",'<div class="settings-modal" id="settings-modal" hidden><div class="settings-panel" role="dialog" aria-modal="true" aria-label="Settings">','<div class="settings-head"><strong>SETTINGS</strong><button type="button" id="settings-close">CLOSE</button></div>','<button class="menu-btn" id="settings-sfx" type="button">SOUND: ON</button>',"</div></div>"].join("")}function D2(){var c,d;f2(),at=xh(),I2();const i=dt("ticket-canvas");V=new XS(dt("gl-host"),{ticketCanvas:i,ticketSize:()=>({w:8,h:8}),onThunder:()=>{qi.sound&&It.playThunder()}}),V.setInputLocked(!0),V.setTitleCamera(!0),Nn(),g2(),window.addEventListener("pointerdown",()=>It.unlock(),{once:!0}),dt("start-btn").addEventListener("click",()=>{V==null||V.setTitleCamera(!0),F0()}),dt("replay-intro-btn").addEventListener("click",()=>{L2()}),dt("intro-skip-btn").addEventListener("click",h=>{h.stopPropagation(),Cd()}),dt("intro-overlay").addEventListener("click",()=>{Pd()}),dt("continue-btn").addEventListener("click",()=>{V==null||V.setTitleCamera(!0),k2()}),dt("settings-btn").addEventListener("click",()=>{Cf(),dt("settings-modal").hidden=!1}),dt("settings-close").addEventListener("click",()=>{dt("settings-modal").hidden=!0}),dt("settings-sfx").addEventListener("click",()=>{qi.sound=!qi.sound,It.setMuted(!qi.sound),p2(),Cf()}),dt("to-menu-btn").addEventListener("click",()=>{si(),Ld()}),(c=dt("cheat-tip-dismiss"))==null||c.addEventListener("click",()=>{at.cheatTipSeen=!0,vn(at),ye()}),dt("lock-btn").addEventListener("click",()=>{var h;Sl(),(()=>{var f;const u=r0(L);return u&&L.teachingRun&&L.night===1&&L.round===1&&((f=L.lastRound)!=null&&f.won)&&!at.tutorialDone&&(at.tutorialDone=!0,vn(at)),u})()&&((h=L.lastRound)!=null&&h.won&&It.playCashOut(),_s(),si(),ye())}),dt("call-btn").addEventListener("click",()=>{const h=_h(),u=L.wallet,f=l0(L,h);if(f&&!at.cheatTipSeen&&(at.cheatTipSeen=!0,vn(at)),!!f){if(f==="caught")if(It.playCounterSlam(),V==null||V.triggerCounterSlam(),document.body.classList.remove("counter-slam"),document.body.offsetWidth,document.body.classList.add("counter-slam"),window.setTimeout(()=>document.body.classList.remove("counter-slam"),420),h)It.playRelicSpark(),Gn("COUNTER SLAMMED!","Cheat caught! He flinches back from the glass.","gold"),sn("...You caught me. Name your price.",!0);else{It.playCashOut();const v=yr(L),_=sl+(L.trinkets.includes("bell")?2:0);Gn("COUNTER SLAMMED!","Cheat caught! −$"+_+" off his number · +$"+v+" cash.","gold"),sn("...Tch. Fine. −$"+_+" off my number, and here's $"+v+".",!0)}else{It.playMockSting(),V==null||V.triggerCollectorMock();const v=ol(L),_=Math.min(u,v),p=v-_;if(p===0){const m=wf[Tf%wf.length](v);Tf++,Gn("FALSE CALL · −$"+v,"He laughs behind the glass.","red"),sn(m,!0)}else _===0?(Gn("FALSE CALL · −$"+p+" OWED","Carried on your tab — deducted from your next cash.","red"),sn("Empty pockets, clerk? That $"+p+" comes out of your next win.",!0)):(Gn("FALSE CALL · −$"+_+" (−$"+p+" OWED)","$"+p+" carried on your tab from your next cash.","red"),sn("Short on cash? I'll take the other $"+p+" out of your next win.",!0))}si(),ye()}});const t=()=>{const h=window.visualViewport?window.visualViewport.height:window.innerHeight;document.documentElement.style.setProperty("--app-h",Math.round(h)+"px")};t(),window.addEventListener("resize",()=>{t(),ye()}),(d=window.visualViewport)==null||d.addEventListener("resize",()=>{t(),ye()}),Ld(),dt("stand-left-btn").addEventListener("click",()=>{!ze||ke||(V==null||V.stepStandingWall(-1),gn())}),dt("stand-right-btn").addEventListener("click",()=>{!ze||ke||(V==null||V.stepStandingWall(1),gn())});const e=dt("stand-drag");let n=null,s=0,a=0,r=0,o=!1;e.addEventListener("pointerdown",h=>{!ze||ke||zn||(n=h.pointerId,s=h.clientX,a=h.clientY,r=0,o=!1,e.setPointerCapture(h.pointerId))}),e.addEventListener("pointermove",h=>{if(!ze||ke||n!==h.pointerId)return;const u=h.clientX-s,f=h.clientY-a;r=Math.max(r,Math.hypot(u,f)),!o&&Math.abs(u)>=38&&Math.abs(u)>Math.abs(f)*1.15&&(o=!0,V==null||V.stepStandingWall(u<0?1:-1),gn())});const l=h=>{if(n===h.pointerId&&(n=null,ze&&!ke&&!zn&&!o&&r<12)){const u=(V==null?void 0:V.pickStandingObject(h.clientX,h.clientY))??null;u&&Rd(u)}};e.addEventListener("pointerup",l),e.addEventListener("pointercancel",l),dt("stand-back-btn").addEventListener("click",()=>{ze&&(ke=null,V==null||V.focusStandingObject(null),gn())}),dt("stand-sit-btn").addEventListener("click",()=>Rc()),window.addEventListener("keydown",h=>{if(zn&&(h.key==="Escape"||h.key==="Enter"||h.key===" ")){h.preventDefault(),D0();return}!ze||zn||(!ke&&h.key==="ArrowLeft"?(h.preventDefault(),V==null||V.stepStandingWall(-1),gn()):!ke&&h.key==="ArrowRight"?(h.preventDefault(),V==null||V.stepStandingWall(1),gn()):h.key==="Escape"&&(h.preventDefault(),ke?(ke=null,V==null||V.focusStandingObject(null),gn()):Rc()))}),window.__duel={getState:()=>JSON.parse(gh(L)),getMeta:()=>JSON.parse(JSON.stringify(at)),getIntroBeat:()=>We,skipIntro:()=>Cd(),advanceIntro:()=>Pd(),setMeta:h=>{Object.assign(at,h),vn(at),Nn(),ye()},coverage:h=>(tn==null?void 0:tn.coverageOf(h))??0,set:h=>{Object.assign(L,h),ye()},clearLine:()=>{_s()},getEndingScene:()=>Ri,dismissEndingScene:()=>{Ri=null,jo(),Ma()},setLightning:h=>V==null?void 0:V.setLightningOverride(h),standUp:()=>N0(),sitDown:()=>Rc(),getWall:()=>(V==null?void 0:V.getStandingWall())??"window",setWall:(h,u=!0)=>{V==null||V.setStandingWall(h,u),gn()},stepWall:h=>{const u=V==null?void 0:V.stepStandingWall(h);return gn(),u},setStandingLook:h=>{V==null||V.setStandingLook(h),gn()},focusObject:h=>{const u=(V==null?void 0:V.focusStandingObject(h))??null;return u?Rd(u):(ke=null,gn()),ke},isStanding:()=>ze,focusedObject:()=>ke,hotspots:()=>(V==null?void 0:V.getStandingHotspots())??[],setRoomState:h=>V==null?void 0:V.setRoomState(h),engine:o2,metaApi:d2}}D2();
